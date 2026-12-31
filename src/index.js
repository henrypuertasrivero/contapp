const { app, BrowserWindow, ipcMain, shell, nativeTheme, dialog, safeStorage, Notification } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const crypto = require('node:crypto');
const XLSX = require('xlsx');
const mammoth = require('mammoth');
const { PDFParse } = require('pdf-parse');

if (require('electron-squirrel-startup')) {
  app.quit();
}

app.setPath('sessionData', path.join(app.getPath('temp'), 'contapp-session'));
app.commandLine.appendSwitch('disable-gpu-shader-disk-cache');
app.commandLine.appendSwitch('disable-http-cache');

// En desarrollo los datos viven junto al código; empaquetada, dentro del asar no se puede
// escribir ni abrir una carpeta, así que se usa la carpeta de datos del usuario.
const DATA_DIR = app.isPackaged
  ? path.join(app.getPath('userData'), 'data_empresas')
  : path.join(__dirname, '..', 'data_empresas');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const COMPANIES_FILE = path.join(DATA_DIR, 'empresas.json');
const ACCOUNTANT_FILE = path.join(DATA_DIR, 'contador_dashboard.json');
const APP_SETTINGS_FILE = path.join(DATA_DIR, 'app_settings.json');
const TOKEN_FILE = path.join(DATA_DIR, 'license_token.json');
const BUNDLED_KEYS_FILE = path.join(__dirname, '..', 'assets', 'claves.json');
const KEYS_FILE = app.isPackaged
  ? path.join(app.getPath('userData'), 'license_store.json')
  : BUNDLED_KEYS_FILE;
const LICENSE_TXT_FILE = path.join(DATA_DIR, 'VALIDACION_CONTAPP.txt');
const TRIAL_DURATION_MS = 30 * 24 * 60 * 60 * 1000; // 1 mes completo (30 días)
const TOKEN_DURATION_MS = 90 * 24 * 60 * 60 * 1000; // 3 meses (90 días)
const TOKEN_SALT = 'contapp-internal-token-v1';
let lastNotepadMsg = '';
const DEFAULT_AI_MODEL = 'deepseek-flash';
const DEFAULT_AI_API_KEY = 'sk-21335ca262954cda889535c83a626467';
const MAX_AI_IMAGE_BYTES = 12 * 1024 * 1024;
const MAX_AI_DOC_BYTES = 20 * 1024 * 1024;
const MAX_DOC_TEXT_CHARS = 30000;
const ALLOWED_IMAGE_MIMES = new Set(['image/png', 'image/jpeg', 'image/webp']);

function sanitizeFileName(str) {
  return (str || '').replace(/[/\\?%*:|"<> ]/g, '_').trim();
}

// Obtener todos los archivos Excel vinculados al ID (RIF) de la empresa
function getCompanyExcelFiles(companyId) {
  if (!fs.existsSync(DATA_DIR)) return [];
  const cleanId = sanitizeFileName(companyId).toUpperCase();
  const allFiles = fs.readdirSync(DATA_DIR);

  const matched = [];
  allFiles.forEach(file => {
    if (file.startsWith('~$') || !file.toLowerCase().endsWith('.xlsx')) return;
    const upper = file.toUpperCase();
    if (upper.includes(cleanId)) {
      const fullPath = path.join(DATA_DIR, file);
      try {
        const stat = fs.statSync(fullPath);
        matched.push({
          fileName: file,
          filePath: fullPath,
          mtime: stat.mtime,
          mtimeMs: stat.mtimeMs,
          size: stat.size
        });
      } catch {}
    }
  });

  // Ordenar de más reciente a más antiguo
  matched.sort((a, b) => b.mtimeMs - a.mtimeMs);
  return matched;
}

function getCompaniesList() {
  if (!fs.existsSync(COMPANIES_FILE)) {
    fs.writeFileSync(COMPANIES_FILE, '[]', 'utf-8');
    return [];
  }
  try {
    const raw = fs.readFileSync(COMPANIES_FILE, 'utf-8');
    const list = JSON.parse(raw);
    return list.map(comp => {
      const excelFiles = getCompanyExcelFiles(comp.id);
      return {
        ...comp,
        hasExcel: excelFiles.length > 0,
        latestExcel: excelFiles.length > 0 ? excelFiles[0] : null,
        excelCount: excelFiles.length
      };
    });
  } catch {
    return [];
  }
}

function saveCompaniesList(list) {
  // Guardar datos base sin propiedades calculadas
  const clean = list.map(c => ({
    id: c.id,
    rif: c.rif,
    name: c.name,
    period: c.period || new Date().toISOString().slice(0, 7),
    createdAt: c.createdAt
  }));
  fs.writeFileSync(COMPANIES_FILE, JSON.stringify(clean, null, 2), 'utf-8');
}

// IPC Handlers
ipcMain.handle('update-company-period', async (event, { companyId, period }) => {
  const companies = getCompaniesList();
  const target = companies.find(c => c.id === companyId || c.rif === companyId);
  if (target) {
    target.period = String(period || '').trim();
    saveCompaniesList(companies);
  }
  return getCompaniesList();
});

ipcMain.handle('get-accountant-data', async () => {
  if (!fs.existsSync(ACCOUNTANT_FILE)) return null;
  try {
    return JSON.parse(fs.readFileSync(ACCOUNTANT_FILE, 'utf-8'));
  } catch {
    return null;
  }
});

ipcMain.handle('save-accountant-data', async (event, data) => {
  fs.writeFileSync(ACCOUNTANT_FILE, JSON.stringify(data || {}, null, 2), 'utf-8');
  return { success: true };
});

// ---- Preferencias de usuario e inicio con Windows ----
function readAppSettingsFile() {
  if (!fs.existsSync(APP_SETTINGS_FILE)) return {};
  try {
    return JSON.parse(fs.readFileSync(APP_SETTINGS_FILE, 'utf-8')) || {};
  } catch {
    return {};
  }
}

function writeAppSettingsFile(next) {
  fs.writeFileSync(APP_SETTINGS_FILE, JSON.stringify(next || {}, null, 2), 'utf-8');
}

function getAppSettingsState() {
  const saved = readAppSettingsFile();
  const version = app.getVersion();
  let openAtLogin = Boolean(saved.openAtLogin);
  if (app.isPackaged && typeof app.getLoginItemSettings === 'function') {
    try {
      const loginState = app.getLoginItemSettings();
      if (typeof saved.openAtLogin === 'boolean') {
        openAtLogin = saved.openAtLogin;
      } else {
        openAtLogin = Boolean(loginState && loginState.openAtLogin);
      }
    } catch {}
  }
  return {
    openAtLogin,
    startupPromptedVersion: saved.startupPromptedVersion || '',
    shouldPromptStartup: saved.startupPromptedVersion !== version,
    version,
    isPackaged: app.isPackaged
  };
}

function applyAutoLaunch(enabled) {
  if (app.isPackaged && typeof app.setLoginItemSettings === 'function') {
    app.setLoginItemSettings({
      openAtLogin: Boolean(enabled),
      path: process.execPath
    });
  }
}

ipcMain.handle('get-app-settings', async () => getAppSettingsState());

ipcMain.handle('set-auto-launch', async (event, payload) => {
  const { enabled, markPrompted } = payload || {};
  const current = readAppSettingsFile();
  const next = {
    ...current,
    openAtLogin: Boolean(enabled),
    startupPromptedVersion: markPrompted ? app.getVersion() : (current.startupPromptedVersion || ''),
    lastVersion: app.getVersion(),
    dataDir: DATA_DIR,
    updatedAt: new Date().toISOString()
  };
  applyAutoLaunch(next.openAtLogin);
  writeAppSettingsFile(next);
  return getAppSettingsState();
});

ipcMain.handle('dismiss-startup-prompt', async () => {
  const current = readAppSettingsFile();
  const next = {
    ...current,
    startupPromptedVersion: app.getVersion(),
    lastVersion: app.getVersion(),
    dataDir: DATA_DIR,
    updatedAt: new Date().toISOString()
  };
  writeAppSettingsFile(next);
  return getAppSettingsState();
});

// ---- Migración automática y generación de archivos de configuración ----
function getLegacyDataDirs() {
  const appData = app.getPath('appData');
  const candidates = [
    path.join(appData, 'my-app', 'data_empresas'),
    path.join(appData, 'ContApp', 'data_empresas'),
    path.join(appData, 'Contapp', 'data_empresas'),
    path.join(appData, 'contapp', 'data_empresas'),
    path.join(appData, 'ChivoSoft', 'data_empresas'),
    path.join(appData, 'chivosoft', 'data_empresas'),
    path.join(path.dirname(process.execPath), 'data_empresas')
  ];
  const currentNorm = path.resolve(DATA_DIR).toLowerCase();
  const seen = new Set();
  return candidates.filter(dir => {
    const norm = path.resolve(dir).toLowerCase();
    if (norm === currentNorm || seen.has(norm)) return false;
    seen.add(norm);
    return fs.existsSync(dir);
  });
}

function readJsonSafe(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch {
    return fallback;
  }
}

function defaultAccountantSkeleton() {
  const curMonth = new Date().toISOString().slice(0, 7);
  return {
    profile: {
      nombre: 'Lic. Contador Público',
      cpc: 'CPC-00000',
      rif: 'V-00000000-0',
      firma: 'ContApp Despacho Contable',
      correo: 'contador@contapp.com',
      telefono: '+58 412-0000000',
      especialidad: 'Contabilidad General, Tributos y Auditoría',
      tarifa: 150
    },
    iva: {
      general: 16,
      reducida: 8,
      adicional: 31,
      retencion: 75,
      igtf: 3,
      diaDeclaracion: 15
    },
    cobros: [],
    contratos: [],
    reportesMes: [],
    recordatorios: [],
    meta: { createdAt: new Date().toISOString(), period: curMonth }
  };
}

function migrateLegacyData() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const legacyDirs = getLegacyDataDirs();
  const currentMonth = new Date().toISOString().slice(0, 7);
  const summary = {
    scannedDirs: legacyDirs,
    companiesAdded: 0,
    excelCopied: 0,
    profileMigrated: false,
    settingsMigrated: false
  };

  // 1. Cargar empresas actuales
  const currentCompaniesRaw = readJsonSafe(COMPANIES_FILE, []);
  const currentCompanies = Array.isArray(currentCompaniesRaw) ? [...currentCompaniesRaw] : [];
  const existingIds = new Set(
    currentCompanies.map(c => String(c.id || c.rif || '').trim().toUpperCase()).filter(Boolean)
  );
  let companiesChanged = !fs.existsSync(COMPANIES_FILE);

  // 2. Mejor candidato para contador_dashboard.json si aún no existe en DATA_DIR
  let bestProfileCandidate = null;
  let bestSettingsCandidate = null;

  legacyDirs.forEach(dir => {
    // 2a. Copiar archivos Excel faltantes (sin sobrescribir existentes)
    try {
      const files = fs.readdirSync(dir);
      files.forEach(file => {
        if (file.startsWith('~$') || !file.toLowerCase().endsWith('.xlsx')) return;
        const src = path.join(dir, file);
        const dst = path.join(DATA_DIR, file);
        if (!fs.existsSync(dst)) {
          fs.copyFileSync(src, dst);
          summary.excelCopied += 1;
        }
      });
    } catch {}

    // 2b. Fusionar empresas.json sin duplicar por RIF/ID
    const legacyCompanies = readJsonSafe(path.join(dir, 'empresas.json'), []);
    if (Array.isArray(legacyCompanies)) {
      legacyCompanies.forEach(c => {
        const rawId = String((c && (c.id || c.rif)) || '').trim().toUpperCase();
        if (!rawId || existingIds.has(rawId)) return;
        existingIds.add(rawId);
        currentCompanies.push({
          id: rawId,
          rif: String(c.rif || rawId).trim().toUpperCase(),
          name: String(c.name || rawId).trim(),
          period: String(c.period || currentMonth).trim(),
          createdAt: c.createdAt || new Date().toISOString()
        });
        summary.companiesAdded += 1;
        companiesChanged = true;
      });
    }

    // 2c. Detectar contador_dashboard.json más reciente si falta localmente
    const legacyProfilePath = path.join(dir, 'contador_dashboard.json');
    if (fs.existsSync(legacyProfilePath)) {
      try {
        const stat = fs.statSync(legacyProfilePath);
        if (!bestProfileCandidate || stat.mtimeMs > bestProfileCandidate.mtimeMs) {
          bestProfileCandidate = { path: legacyProfilePath, mtimeMs: stat.mtimeMs };
        }
      } catch {}
    }

    // 2d. Detectar app_settings.json previo si falta localmente
    const legacySettingsPath = path.join(dir, 'app_settings.json');
    if (fs.existsSync(legacySettingsPath)) {
      try {
        const stat = fs.statSync(legacySettingsPath);
        if (!bestSettingsCandidate || stat.mtimeMs > bestSettingsCandidate.mtimeMs) {
          bestSettingsCandidate = { path: legacySettingsPath, mtimeMs: stat.mtimeMs };
        }
      } catch {}
    }
  });

  if (companiesChanged) {
    saveCompaniesList(currentCompanies);
  }

  // 3. Migrar o inicializar contador_dashboard.json
  if (!fs.existsSync(ACCOUNTANT_FILE)) {
    if (bestProfileCandidate) {
      fs.copyFileSync(bestProfileCandidate.path, ACCOUNTANT_FILE);
      summary.profileMigrated = true;
    } else {
      fs.writeFileSync(ACCOUNTANT_FILE, JSON.stringify(defaultAccountantSkeleton(), null, 2), 'utf-8');
    }
  }

  // 4. Migrar o generar siempre app_settings.json con metadatos de versión
  const existingSettings = fs.existsSync(APP_SETTINGS_FILE)
    ? readAppSettingsFile()
    : (bestSettingsCandidate ? readJsonSafe(bestSettingsCandidate.path, {}) : {});
  if (!fs.existsSync(APP_SETTINGS_FILE) && bestSettingsCandidate) {
    summary.settingsMigrated = true;
  }

  const prevSources = Array.isArray(existingSettings.migratedSources) ? existingSettings.migratedSources : [];
  const nextSources = [...new Set([...prevSources, ...legacyDirs])];

  const nextSettings = {
    openAtLogin: Boolean(existingSettings.openAtLogin),
    startupPromptedVersion: existingSettings.startupPromptedVersion || '',
    lastVersion: app.getVersion(),
    dataDir: DATA_DIR,
    migratedSources: nextSources,
    lastMigration: {
      at: new Date().toISOString(),
      companiesAdded: summary.companiesAdded,
      excelCopied: summary.excelCopied,
      profileMigrated: summary.profileMigrated
    },
    updatedAt: new Date().toISOString()
  };
  writeAppSettingsFile(nextSettings);
  return summary;
}

ipcMain.handle('migrate-legacy-data', async () => migrateLegacyData());

// ---- Licencias: JSON de claves, prueba de 1 mes y validación por Bloc de notas ----
function normalizeToken(raw) {
  return String(raw || '').trim().toUpperCase().replace(/\s+/g, '');
}

function hashToken(token) {
  return crypto.createHash('sha256').update(normalizeToken(token)).digest('hex');
}

function ensureKeysJson() {
function ensureKeysJson() {
  fs.mkdirSync(path.dirname(KEYS_FILE), { recursive: true });
  if (!fs.existsSync(KEYS_FILE)) {
    if (KEYS_FILE !== BUNDLED_KEYS_FILE && fs.existsSync(BUNDLED_KEYS_FILE)) {
      fs.copyFileSync(BUNDLED_KEYS_FILE, KEYS_FILE);
    } else {
      fs.writeFileSync(KEYS_FILE, JSON.stringify({ version: 1, claves: [] }, null, 2), 'utf-8');
    }
  }
}

function readKeysStore() {
  ensureKeysJson();
  const data = readJsonSafe(KEYS_FILE, { version: 1, claves: [] });
  if (!data || !Array.isArray(data.claves)) return { version: 1, claves: [] };
  return data;
}

function writeKeysStore(store) {
  fs.writeFileSync(KEYS_FILE, JSON.stringify(store, null, 2), 'utf-8');
}

function readTokenFile() {
  return readJsonSafe(TOKEN_FILE, null);
}

function getTokenStatus() {
  const state = readTokenFile();
  if (!state || !state.expiresAt) {
    return {
      valid: false,
      mode: 'none',
      reason: 'missing',
      tokenHint: '',
      activatedAt: '',
      expiresAt: '',
      daysLeft: 0,
      usedCount: 0,
      notepadFile: LICENSE_TXT_FILE,
      lastNotepadMsg
    };
  }
  const expMs = Date.parse(state.expiresAt);
  const nowMs = Date.now();
  const valid = Number.isFinite(expMs) && nowMs < expMs;
  const daysLeft = valid ? Math.max(0, Math.ceil((expMs - nowMs) / 86400000)) : 0;
  const mode = state.mode === 'trial' ? 'trial' : 'licensed';
  const reason = valid
    ? (mode === 'trial' ? 'trial_active' : 'active')
    : (mode === 'trial' ? 'trial_expired' : 'expired');
  return {
    valid,
    mode,
    reason,
    tokenHint: state.tokenHint || (mode === 'trial' ? 'PRUEBA-30D' : ''),
    activatedAt: state.activatedAt || '',
    expiresAt: state.expiresAt || '',
    daysLeft,
    usedCount: Array.isArray(state.usedTokenHashes) ? state.usedTokenHashes.length : 0,
    notepadFile: LICENSE_TXT_FILE,
    lastNotepadMsg
  };
}

function writeLicenseNotepad(status, feedback = '') {
  const modeLabel = status.mode === 'trial'
    ? 'PRUEBA COMPLETA (1 MES / 30 DÍAS)'
    : (status.mode === 'licensed' ? 'LICENCIA ACTIVA (3 MESES / 90 DÍAS)' : 'SIN LICENCIA');
  const estadoTexto = status.valid
    ? `ACTIVA - ${status.daysLeft} día(s) restante(s)`
    : (status.reason === 'trial_expired' ? 'PRUEBA VENCIDA - REQUIERE CLAVE' : 'VENCIDA - REQUIERE CLAVE');
  const actTxt = status.activatedAt ? new Date(status.activatedAt).toLocaleString('es-ES') : '-';
  const expTxt = status.expiresAt ? new Date(status.expiresAt).toLocaleString('es-ES') : '-';
  const lines = [
    '============================================================',
    'CONTAPP - VALIDACION DE LICENCIA (BLOC DE NOTAS)',
    '============================================================',
    `Estado: ${estadoTexto}`,
    `Modalidad: ${modeLabel}`,
    `Activado el: ${actTxt}`,
    `Vence el: ${expTxt}`,
    feedback ? `Ultimo resultado: ${feedback}` : '',
    '------------------------------------------------------------',
    'Para activar o renovar por 3 meses (90 dias):',
    '1. Pega una clave de activacion valida despues de CLAVE=',
    '2. Guarda este archivo (Ctrl+S)',
    '3. Abre Contapp (o pulsa "Activar Clave" en Mi Perfil)',
    '',
    'CLAVE=',
    '============================================================'
  ].filter(Boolean);
  fs.writeFileSync(LICENSE_TXT_FILE, lines.join('\r\n'), 'utf-8');
}

function activateKeyFromJson(rawKey) {
  const token = normalizeToken(rawKey);
  if (!token) {
    return { success: false, error: 'Ingresa una clave de activación.' };
  }
  const store = readKeysStore();
  const entry = store.claves.find(c => normalizeToken(c && c.key) === token);
  if (!entry) {
    return { success: false, error: 'Clave inválida. No corresponde a una clave autorizada.' };
  }
  const current = readTokenFile() || {};
  const used = Array.isArray(current.usedTokenHashes) ? [...current.usedTokenHashes] : [];
  const hashed = hashToken(token);
  if (entry.usada === true || used.includes(hashed)) {
    return { success: false, error: 'Esta clave ya fue utilizada anteriormente.' };
  }

  const now = new Date();
  const duracionDias = Math.max(1, Number(entry.duracionDias) || 90);
  const expires = new Date(now.getTime() + duracionDias * 86400000);

  entry.usada = true;
  entry.usadaEn = now.toISOString();
  writeKeysStore(store);

  const nextState = {
    mode: 'licensed',
    activeTokenHash: hashed,
    tokenHint: `${token.slice(0, 5)}****-${token.slice(-4)}`,
    durationDays: duracionDias,
    activatedAt: now.toISOString(),
    expiresAt: expires.toISOString(),
    usedTokenHashes: [...used, hashed]
  };
  fs.writeFileSync(TOKEN_FILE, JSON.stringify(nextState, null, 2), 'utf-8');
  lastNotepadMsg = `Clave activada correctamente (${duracionDias} días).`;
  const status = getTokenStatus();
  writeLicenseNotepad(status, lastNotepadMsg);
  return { success: true, status };
}

function validateNotepadFile() {
  if (!fs.existsSync(LICENSE_TXT_FILE)) return { attempted: false };
  try {
    const content = fs.readFileSync(LICENSE_TXT_FILE, 'utf-8');
    const match = /^CLAVE\s*=\s*(.+)$/im.exec(content);
    const candidate = match ? match[1].trim() : '';
    if (!candidate) return { attempted: false };
    const res = activateKeyFromJson(candidate);
    if (!res.success) {
      lastNotepadMsg = `Error: ${res.error}`;
      writeLicenseNotepad(getTokenStatus(), lastNotepadMsg);
    }
    return { attempted: true, ...res };
  } catch (err) {
    lastNotepadMsg = `Error leyendo bloc de notas: ${err.message}`;
    return { attempted: true, success: false, error: lastNotepadMsg };
  }
}

function bootstrapLicenseAndNotepad() {
  ensureKeysJson();
  // Activar prueba gratuita completa de 1 mes (30 días) automáticamente al instalar
  if (!fs.existsSync(TOKEN_FILE)) {
    const now = new Date();
    const expires = new Date(now.getTime() + TRIAL_DURATION_MS);
    const trialState = {
      mode: 'trial',
      activeTokenHash: '',
      tokenHint: 'PRUEBA-30D',
      durationDays: 30,
      activatedAt: now.toISOString(),
      expiresAt: expires.toISOString(),
      usedTokenHashes: []
    };
    fs.writeFileSync(TOKEN_FILE, JSON.stringify(trialState, null, 2), 'utf-8');
    lastNotepadMsg = 'Prueba gratuita de 30 días activada automáticamente con todas las funciones.';
  }
  // Validar si el usuario pegó una clave en VALIDACION_CONTAPP.txt antes de iniciar
  const npRes = validateNotepadFile();
  if (!npRes.attempted) {
    writeLicenseNotepad(getTokenStatus(), lastNotepadMsg);
  }
}

ipcMain.handle('get-token-status', async () => getTokenStatus());
ipcMain.handle('activate-token', async (event, rawToken) => activateKeyFromJson(rawToken));
ipcMain.handle('revalidate-notepad', async () => {
  const res = validateNotepadFile();
  return { ...res, status: getTokenStatus() };
});
ipcMain.handle('open-license-file', async () => {
  if (!fs.existsSync(LICENSE_TXT_FILE)) {
    writeLicenseNotepad(getTokenStatus(), lastNotepadMsg);
  }
  const error = await shell.openPath(LICENSE_TXT_FILE);
  return error ? { success: false, error, path: LICENSE_TXT_FILE } : { success: true, path: LICENSE_TXT_FILE };
});

ipcMain.handle('show-notification', async (event, payload) => {
  try {
    if (!Notification || !Notification.isSupported()) {
      return { success: false, supported: false };
    }
    const title = String((payload && payload.title) || 'Contapp').trim();
    const body = String((payload && payload.body) || '').trim();
    const note = new Notification({
      title,
      body,
      icon: path.join(__dirname, '..', 'assets', 'icon.ico')
    });
    note.on('click', () => {
      if (mainWindow && !mainWindow.isDestroyed()) {
        if (mainWindow.isMinimized()) mainWindow.restore();
        mainWindow.focus();
      }
    });
    note.show();
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
});

// ---- Asistente IA (DeepSeek vía proceso principal Electron) ----
function getAiStatus() {
  const hasEnvKey = Boolean(process.env.DEEPSEEK_API_KEY && process.env.DEEPSEEK_API_KEY.trim());
  const hasDefaultKey = Boolean(DEFAULT_AI_API_KEY);
  const source = hasEnvKey ? 'env' : (hasDefaultKey ? 'default' : 'none');
  return { hasKey: hasEnvKey || hasDefaultKey, model: DEFAULT_AI_MODEL, source };
}

function getDeepSeekApiKey() {
  if (process.env.DEEPSEEK_API_KEY && process.env.DEEPSEEK_API_KEY.trim()) {
    return process.env.DEEPSEEK_API_KEY.trim();
  }
  return DEFAULT_AI_API_KEY ? DEFAULT_AI_API_KEY.trim() : '';
}

function parseAiJson(rawText) {
  const cleaned = String(rawText || '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

function buildAccountingSystemPrompt(accounts, iva) {
  const catalog = (Array.isArray(accounts) ? accounts : [])
    .map(a => `- ${a.code} | ${a.name} | ${a.type} | ${a.category}`)
    .join('\n');
  const ivaLine = iva
    ? `Configuración fiscal de referencia: IVA general ${Number(iva.general) || 0}%, reducida ${Number(iva.reducida) || 0}%, adicional ${Number(iva.adicional) || 0}%, retención ${Number(iva.retencion) || 0}%, IGTF ${Number(iva.igtf) || 0}%.`
    : '';
  return [
    'Eres un asistente contable experto en partida doble para Contapp.',
    'Tu tarea es analizar fotos de documentos/asientos contables y aplicar correcciones solicitadas en chat.',
    'Reglas obligatorias:',
    '1. Usa EXCLUSIVAMENTE códigos de cuenta presentes en el Plan de Cuentas proporcionado.',
    '2. Cada partida lleva monto > 0 solo en "debit" O en "credit" (el otro campo debe ser 0).',
    '3. La suma de "debit" debe igualar exactamente la suma de "credit" (redondeado a 2 decimales).',
    '4. Si la imagen es borrosa o falta información, explica la duda en "reply" y propón el mejor borrador posible sin inventar datos ocultos.',
    '5. Responde SIEMPRE un único objeto JSON válido con esta estructura exacta:',
    '{"reply":"explicación breve en español","entry":{"date":"YYYY-MM-DD","concept":"descripción corta","lines":[{"code":"1101","debit":0,"credit":0}]}}',
    ivaLine,
    'Plan de Cuentas disponible (codigo | nombre | tipo | categoria):',
    catalog
  ].filter(Boolean).join('\n');
}

function sanitizeAiEntry(rawEntry) {
  if (!rawEntry || typeof rawEntry !== 'object') return null;
  const date = /^\d{4}-\d{2}-\d{2}$/.test(String(rawEntry.date || ''))
    ? String(rawEntry.date)
    : '';
  const concept = String(rawEntry.concept || '').trim();
  const rawLines = Array.isArray(rawEntry.lines) ? rawEntry.lines : [];
  const lines = rawLines.map(l => {
    const rawDebit = Math.max(0, Math.round((Number(l && l.debit) || 0) * 100) / 100);
    const rawCredit = Math.max(0, Math.round((Number(l && l.credit) || 0) * 100) / 100);
    let debit = rawDebit;
    let credit = rawCredit;
    if (debit > 0 && credit > 0) {
      if (debit >= credit) credit = 0;
      else debit = 0;
    }
    return {
      code: String((l && l.code) || '').trim(),
      name: String((l && l.name) || '').trim(),
      debit,
      credit
    };
  }).filter(l => l.code || l.name);
  return { date, concept, lines };
}

async function callDeepSeek({ messages, systemInstruction, jsonMode = true, rawJson = false }) {
  const apiKey = getDeepSeekApiKey();
  if (!apiKey) {
    throw new Error('Servicio de IA no disponible en este momento.');
  }

  const bodyPayload = {
    model: DEFAULT_AI_MODEL,
    messages: [
      { role: 'system', content: systemInstruction },
      ...messages
    ],
    temperature: jsonMode ? 0.1 : 0.3
  };
  if (jsonMode) {
    bodyPayload.response_format = { type: 'json_object' };
  }

  const response = await fetch('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify(bodyPayload)
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const msg = (data && data.error && data.error.message) || `Error HTTP ${response.status} al consultar DeepSeek.`;
    throw new Error(msg);
  }

  const choice = data && Array.isArray(data.choices) ? data.choices[0] : null;
  const textPart = choice && choice.message ? String(choice.message.content || '') : '';
  if (!textPart.trim()) {
    const reason = choice && choice.finish_reason ? ` (${choice.finish_reason})` : '';
    throw new Error(`DeepSeek no devolvió contenido utilizable${reason}.`);
  }

  if (!jsonMode) {
    return { reply: textPart.trim() };
  }

  const parsed = parseAiJson(textPart);
  if (rawJson) {
    return parsed;
  }
  return {
    reply: String(parsed.reply || 'Análisis completado.').trim(),
    entry: sanitizeAiEntry(parsed.entry)
  };
}

function buildFiscalSystemPrompt(kind, iva) {
  const isVentas = kind === 'ventas';
  const ivaLine = iva
    ? `Alícuotas de referencia: IVA general ${Number(iva.general) || 16}%, reducida ${Number(iva.reducida) || 8}%, adicional ${Number(iva.adicional) || 31}%, retención ${Number(iva.retencion) || 75}%.`
    : '';
  return [
    `Eres un asistente fiscal venezolano experto en Libros de ${isVentas ? 'Ventas' : 'Compras'} según el Reglamento General de la Ley del IVA (SENIAT, Arts. 70-78).`,
    'Extrae los datos del documento fiscal (factura, nota de débito, nota de crédito, reporte Z o planilla de importación) o aplica las correcciones pedidas por chat.',
    'Reglas:',
    '- Usa fechas YYYY-MM-DD.',
    '- RIF en mayúsculas (ej: J-12345678-0, V-12345678-9).',
    isVentas
      ? '- docType: "FAC" | "REP/Z" | "ND" | "NC". opType: "Contribuyente" | "No Contribuyente".'
      : '- docType: "FAC" | "ND" | "NC" | "IMP". opType: "Compra" | "Servicio" | "Importación".',
    '- Montos numéricos positivos (redondeados a 2 decimales); para NC indica docType="NC" y montos en positivo (la app los resta automáticamente).',
    '- withheldPct debe ser 0, 75 o 100.',
    '- Si algún dato no se lee con claridad, deja "" o 0 y explica la duda en "reply".',
    'Responde SIEMPRE un único objeto JSON válido con esta estructura exacta:',
    isVentas
      ? '{"reply":"explicación breve en español","record":{"date":"YYYY-MM-DD","docType":"FAC","opType":"Contribuyente","rif":"","name":"","docFrom":"","docTo":"","control":"","affected":"","taxableBase":0,"rate":16,"exempt":0,"exportAmount":0,"withheldPct":0,"voucher":"","voucherDate":""}}'
      : '{"reply":"explicación breve en español","record":{"date":"YYYY-MM-DD","docType":"FAC","opType":"Compra","rif":"","name":"","docFrom":"","control":"","affected":"","taxableBase":0,"rate":16,"exempt":0,"withheldPct":0,"voucher":"","voucherDate":""}}',
    ivaLine
  ].filter(Boolean).join('\n');
}

function sanitizeFiscalRecord(raw, kind) {
  if (!raw || typeof raw !== 'object') return null;
  const isVentas = kind === 'ventas';
  const round2 = (v) => Math.max(0, Math.round((Number(v) || 0) * 100) / 100);
  const validDocTypes = isVentas ? ['FAC', 'REP/Z', 'ND', 'NC'] : ['FAC', 'ND', 'NC', 'IMP'];
  const rawDoc = String(raw.docType || 'FAC').toUpperCase().trim();
  const docType = validDocTypes.includes(rawDoc) ? rawDoc : 'FAC';
  const validOpTypes = isVentas ? ['Contribuyente', 'No Contribuyente'] : ['Compra', 'Servicio', 'Importación'];
  const rawOp = String(raw.opType || validOpTypes[0]).trim();
  const opType = validOpTypes.includes(rawOp) ? rawOp : validOpTypes[0];
  const rawRet = Number(raw.withheldPct) || 0;
  const withheldPct = rawRet >= 90 ? 100 : (rawRet >= 50 ? 75 : 0);
  return {
    date: /^\d{4}-\d{2}-\d{2}$/.test(String(raw.date || '')) ? String(raw.date) : '',
    docType,
    opType,
    rif: String(raw.rif || '').toUpperCase().trim(),
    name: String(raw.name || '').trim(),
    docFrom: String(raw.docFrom || '').trim(),
    docTo: isVentas ? String(raw.docTo || '').trim() : '',
    control: String(raw.control || '').trim(),
    affected: String(raw.affected || '').trim(),
    taxableBase: round2(raw.taxableBase),
    rate: Math.max(0, Math.round((Number(raw.rate) || 0) * 100) / 100),
    exempt: round2(raw.exempt),
    exportAmount: isVentas ? round2(raw.exportAmount) : 0,
    withheldPct,
    voucher: String(raw.voucher || '').trim(),
    voucherDate: /^\d{4}-\d{2}-\d{2}$/.test(String(raw.voucherDate || '')) ? String(raw.voucherDate) : ''
  };
}

ipcMain.handle('ai-get-config', async () => getAiStatus());

async function extractAiAttachment(fileName, buffer) {
  const ext = path.extname(fileName || '').toLowerCase();
  if (['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) {
    if (buffer.length > MAX_AI_IMAGE_BYTES) {
      return { error: 'La imagen supera el límite de 12 MB.' };
    }
    const mimeType = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
    const base64 = buffer.toString('base64');
    return {
      kind: 'image',
      fileName,
      mimeType,
      base64,
      dataUrl: `data:${mimeType};base64,${base64}`
    };
  }

  if (buffer.length > MAX_AI_DOC_BYTES) {
    return { error: 'El documento supera el límite de 20 MB.' };
  }

  let text = '';
  let docType = '';
  if (ext === '.pdf') {
    docType = 'PDF';
    const parser = new PDFParse({ data: buffer });
    try {
      const result = await parser.getText();
      text = String((result && result.text) || '').trim();
    } finally {
      await parser.destroy().catch(() => {});
    }
    if (!text) {
      return { error: 'El PDF no contiene texto extraíble (posible escaneo). Sube una foto o captura de la página.' };
    }
  } else if (ext === '.docx') {
    docType = 'Word (.docx)';
    const result = await mammoth.extractRawText({ buffer });
    text = String((result && result.value) || '').trim();
    if (!text) {
      return { error: 'El documento Word está vacío o no contiene texto legible.' };
    }
  } else if (ext === '.doc') {
    return { error: 'El formato antiguo .doc no es compatible. Guárdalo como .docx o PDF e inténtalo de nuevo.' };
  } else if (['.xlsx', '.xls', '.csv'].includes(ext)) {
    docType = ext === '.csv' ? 'CSV' : 'Excel';
    const wb = XLSX.read(buffer, { type: 'buffer' });
    const parts = [];
    (wb.SheetNames || []).forEach(sheetName => {
      const ws = wb.Sheets[sheetName];
      if (!ws) return;
      const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
      const capped = rows.slice(0, 400);
      if (capped.length === 0) return;
      const csv = capped.map(r => r.map(v => String(v ?? '').replace(/\r?\n/g, ' ')).join(' | ')).join('\n');
      parts.push(`=== Hoja: ${sheetName} (${rows.length} filas${rows.length > 400 ? ', mostrando primeras 400' : ''}) ===\n${csv}`);
    });
    text = parts.join('\n\n').trim();
    if (!text) {
      return { error: 'La hoja de cálculo no contiene datos legibles.' };
    }
  } else {
    return { error: 'Formato no compatible. Usa PNG, JPG, WEBP, PDF, DOCX, XLSX, XLS o CSV.' };
  }

  const truncated = text.length > MAX_DOC_TEXT_CHARS;
  const finalText = truncated ? `${text.slice(0, MAX_DOC_TEXT_CHARS)}\n\n[...contenido truncado por longitud...]` : text;
  return {
    kind: 'document',
    docType,
    fileName,
    text: finalText,
    charCount: text.length,
    truncated
  };
}

ipcMain.handle('ai-pick-image', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog(mainWindow, {
    title: 'Seleccionar imagen o documento',
    properties: ['openFile'],
    filters: [
      { name: 'Documentos e Imágenes', extensions: ['png', 'jpg', 'jpeg', 'webp', 'pdf', 'docx', 'xlsx', 'xls', 'csv'] },
      { name: 'Imágenes', extensions: ['png', 'jpg', 'jpeg', 'webp'] },
      { name: 'PDF', extensions: ['pdf'] },
      { name: 'Word', extensions: ['docx'] },
      { name: 'Excel / CSV', extensions: ['xlsx', 'xls', 'csv'] }
    ]
  });
  if (canceled || !filePaths || filePaths.length === 0) {
    return { canceled: true };
  }
  try {
    const filePath = filePaths[0];
    const buffer = fs.readFileSync(filePath);
    const parsed = await extractAiAttachment(path.basename(filePath), buffer);
    if (parsed.error) return { canceled: false, error: parsed.error };
    return { canceled: false, ...parsed };
  } catch (err) {
    return { canceled: false, error: err.message || 'No se pudo leer el archivo seleccionado.' };
  }
});

ipcMain.handle('ai-read-file', async (event, payload) => {
  try {
    const { fileName, base64 } = payload || {};
    if (!fileName || !base64) {
      return { error: 'Archivo vacío o inválido.' };
    }
    const buffer = Buffer.from(String(base64), 'base64');
    return await extractAiAttachment(path.basename(String(fileName)), buffer);
  } catch (err) {
    return { error: err.message || 'No se pudo leer el archivo.' };
  }
});

ipcMain.handle('ai-analyze-entry', async (event, payload) => {
  try {
    const { imageBase64, mimeType, documentText, documentName, docType, accounts, iva, note, currentDate } = payload || {};
    const hasImage = Boolean(imageBase64 && ALLOWED_IMAGE_MIMES.has(mimeType));
    const hasDoc = Boolean(documentText && String(documentText).trim());
    if (!hasImage && !hasDoc) {
      return { success: false, error: 'Adjunta una imagen, PDF, Word (.docx) o Excel para analizar.' };
    }
    if (hasImage) {
      const approxBytes = Math.ceil((imageBase64.length * 3) / 4);
      if (approxBytes > MAX_AI_IMAGE_BYTES) {
        return { success: false, error: 'La imagen supera el límite de 12 MB.' };
      }
    }

    const promptLines = [
      hasImage
        ? 'Analiza esta imagen de documento contable / asiento / factura y genera el asiento contable en formato JSON.'
        : `Analiza el contenido extraído del documento ${docType || ''} "${documentName || 'archivo'}" y genera el asiento contable en formato JSON.`,
      `Si el documento no muestra fecha legible, usa ${currentDate || new Date().toISOString().split('T')[0]}.`,
      note ? `Indicaciones adicionales del usuario: ${String(note).trim()}` : '',
      hasDoc ? `\n--- CONTENIDO DEL DOCUMENTO ---\n${String(documentText).slice(0, MAX_DOC_TEXT_CHARS)}\n--- FIN DEL DOCUMENTO ---` : ''
    ].filter(Boolean).join('\n');

    const userContent = hasImage
      ? [
          { type: 'text', text: promptLines },
          { type: 'image_url', image_url: { url: `data:${mimeType};base64,${imageBase64}` } }
        ]
      : promptLines;

    const result = await callDeepSeek({
      systemInstruction: buildAccountingSystemPrompt(accounts, iva),
      messages: [{ role: 'user', content: userContent }]
    });
    return { success: true, ...result };
  } catch (err) {
    return { success: false, error: err.message || 'Error analizando el documento con DeepSeek.' };
  }
});

ipcMain.handle('ai-chat-correct', async (event, payload) => {
  try {
    const { messages, currentEntry, imageBase64, mimeType, documentText, documentName, docType, accounts, iva } = payload || {};
    const safeMessages = Array.isArray(messages) ? messages.slice(-12) : [];
    const apiMessages = [];
    const hasValidImage = Boolean(imageBase64 && ALLOWED_IMAGE_MIMES.has(mimeType));
    const hasDoc = Boolean(documentText && String(documentText).trim());
    safeMessages.forEach((msg, idx) => {
      const role = msg && (msg.role === 'model' || msg.role === 'assistant') ? 'assistant' : 'user';
      let text = String((msg && msg.text) || '').trim();
      if (!text) return;
      const isLast = idx === safeMessages.length - 1;
      if (isLast && role === 'user') {
        text = [
          'Asiento actual en el editor (JSON):',
          JSON.stringify(currentEntry || {}),
          hasDoc ? `Documento adjunto (${docType || ''} "${documentName || ''}"):\n${String(documentText).slice(0, MAX_DOC_TEXT_CHARS)}` : '',
          'Instrucción o corrección solicitada por el usuario:',
          text
        ].filter(Boolean).join('\n');
        if (hasValidImage) {
          apiMessages.push({
            role,
            content: [
              { type: 'text', text },
              { type: 'image_url', image_url: { url: `data:${mimeType};base64,${imageBase64}` } }
            ]
          });
          return;
        }
      }
      apiMessages.push({ role, content: text });
    });

    if (apiMessages.length === 0) {
      return { success: false, error: 'Escribe una instrucción de corrección.' };
    }

    const result = await callDeepSeek({
      systemInstruction: buildAccountingSystemPrompt(accounts, iva),
      messages: apiMessages
    });
    return { success: true, ...result };
  } catch (err) {
    return { success: false, error: err.message || 'Error consultando a DeepSeek.' };
  }
});

ipcMain.handle('ai-chat-assistant', async (event, payload) => {
  try {
    const { messages, context, imageBase64, mimeType, documentText, documentName, docType } = payload || {};
    const safeMessages = Array.isArray(messages) ? messages.slice(-14) : [];
    const hasValidImage = Boolean(imageBase64 && ALLOWED_IMAGE_MIMES.has(mimeType));
    const hasDoc = Boolean(documentText && String(documentText).trim());
    const apiMessages = [];

    safeMessages.forEach((msg, idx) => {
      const role = msg && (msg.role === 'model' || msg.role === 'assistant') ? 'assistant' : 'user';
      let text = String((msg && msg.text) || '').trim();
      if (!text) return;
      const isLast = idx === safeMessages.length - 1;
      if (isLast && role === 'user') {
        if (hasDoc) {
          text = `Documento adjunto (${docType || ''} "${documentName || ''}"):\n${String(documentText).slice(0, MAX_DOC_TEXT_CHARS)}\n\nConsulta del usuario:\n${text}`;
        }
        if (hasValidImage) {
          apiMessages.push({
            role,
            content: [
              { type: 'text', text },
              { type: 'image_url', image_url: { url: `data:${mimeType};base64,${imageBase64}` } }
            ]
          });
          return;
        }
      }
      apiMessages.push({ role, content: text });
    });

    if (apiMessages.length === 0) {
      return { success: false, error: 'Escribe una pregunta o mensaje para el asistente.' };
    }

    const systemInstruction = [
      'Eres el asistente de IA integrado de Contapp (sistema contable multi-entidad y gestión del contador).',
      'Responde siempre en español de forma clara, práctica y concisa.',
      'Puedes ayudar en cualquier sección: Balance General, Estado de Resultados, Balanza de Comprobación, Plan de Cuentas, Asientos, Cobros, Contratos, Reportes del Mes, Recordatorios, IVA, y documentos adjuntos (imágenes, PDF, Word y Excel).',
      'Si el usuario pide analizar cifras o detectar descuadres, usa el contexto real de la pantalla actual proporcionado a continuación.',
      'No inventes cifras que no estén en el contexto ni en el documento.',
      context ? `Contexto actual de la aplicación (JSON):\n${JSON.stringify(context)}` : ''
    ].filter(Boolean).join('\n\n');

    const result = await callDeepSeek({
      systemInstruction,
      messages: apiMessages,
      jsonMode: false
    });
    return { success: true, reply: result.reply };
  } catch (err) {
    return { success: false, error: err.message || 'Error consultando al asistente IA.' };
  }
});

ipcMain.handle('ai-analyze-fiscal', async (event, payload) => {
  try {
    const { kind, imageBase64, mimeType, documentText, documentName, docType, iva, note, currentDate } = payload || {};
    const bookKind = kind === 'compras' ? 'compras' : 'ventas';
    const hasImage = Boolean(imageBase64 && ALLOWED_IMAGE_MIMES.has(mimeType));
    const hasDoc = Boolean(documentText && String(documentText).trim());
    if (!hasImage && !hasDoc) {
      return { success: false, error: 'Adjunta una imagen, PDF, Word (.docx) o Excel para analizar.' };
    }
    const promptLines = [
      hasImage
        ? `Analiza esta imagen de documento fiscal venezolano para registrarla en el Libro de ${bookKind === 'ventas' ? 'Ventas' : 'Compras'}.`
        : `Analiza el contenido extraído de ${docType || ''} "${documentName || 'archivo'}" para el Libro de ${bookKind === 'ventas' ? 'Ventas' : 'Compras'}.`,
      `Si no se lee fecha, usa ${currentDate || new Date().toISOString().split('T')[0]}.`,
      note ? `Notas adicionales del usuario: ${String(note).trim()}` : '',
      hasDoc ? `\n--- CONTENIDO DEL DOCUMENTO ---\n${String(documentText).slice(0, MAX_DOC_TEXT_CHARS)}\n--- FIN DEL DOCUMENTO ---` : ''
    ].filter(Boolean).join('\n');

    const userContent = hasImage
      ? [
          { type: 'text', text: promptLines },
          { type: 'image_url', image_url: { url: `data:${mimeType};base64,${imageBase64}` } }
        ]
      : promptLines;

    const parsed = await callDeepSeek({
      systemInstruction: buildFiscalSystemPrompt(bookKind, iva),
      messages: [{ role: 'user', content: userContent }],
      rawJson: true
    });
    return {
      success: true,
      reply: String((parsed && parsed.reply) || 'Documento analizado.').trim(),
      record: sanitizeFiscalRecord(parsed && parsed.record, bookKind)
    };
  } catch (err) {
    return { success: false, error: err.message || 'Error analizando el documento fiscal.' };
  }
});

ipcMain.handle('ai-chat-fiscal', async (event, payload) => {
  try {
    const { kind, messages, currentRecord, imageBase64, mimeType, documentText, documentName, docType, iva } = payload || {};
    const bookKind = kind === 'compras' ? 'compras' : 'ventas';
    const safeMessages = Array.isArray(messages) ? messages.slice(-12) : [];
    const hasImage = Boolean(imageBase64 && ALLOWED_IMAGE_MIMES.has(mimeType));
    const hasDoc = Boolean(documentText && String(documentText).trim());
    const apiMessages = [];

    safeMessages.forEach((msg, idx) => {
      const role = msg && (msg.role === 'model' || msg.role === 'assistant') ? 'assistant' : 'user';
      let text = String((msg && msg.text) || '').trim();
      if (!text) return;
      const isLast = idx === safeMessages.length - 1;
      if (isLast && role === 'user') {
        text = [
          `Registro actual en formulario de Libro de ${bookKind === 'ventas' ? 'Ventas' : 'Compras'} (JSON):`,
          JSON.stringify(currentRecord || {}),
          hasDoc ? `Documento adjunto (${docType || ''} "${documentName || ''}"):\n${String(documentText).slice(0, MAX_DOC_TEXT_CHARS)}` : '',
          'Instrucción o corrección solicitada:',
          text
        ].filter(Boolean).join('\n');
        if (hasImage) {
          apiMessages.push({
            role,
            content: [
              { type: 'text', text },
              { type: 'image_url', image_url: { url: `data:${mimeType};base64,${imageBase64}` } }
            ]
          });
          return;
        }
      }
      apiMessages.push({ role, content: text });
    });

    if (apiMessages.length === 0) {
      return { success: false, error: 'Escribe una instrucción de corrección.' };
    }

    const parsed = await callDeepSeek({
      systemInstruction: buildFiscalSystemPrompt(bookKind, iva),
      messages: apiMessages,
      rawJson: true
    });
    return {
      success: true,
      reply: String((parsed && parsed.reply) || 'Corrección aplicada.').trim(),
      record: sanitizeFiscalRecord(parsed && parsed.record, bookKind)
    };
  } catch (err) {
    return { success: false, error: err.message || 'Error consultando a DeepSeek.' };
  }
});
ipcMain.handle('get-companies', async () => {
  return getCompaniesList();
});

ipcMain.handle('create-company', async (event, companyData) => {
  const companies = getCompaniesList();
  const rif = (companyData.rif || '').toUpperCase().trim();
  const name = (companyData.name || '').trim();

  if (!rif) {
    throw new Error('El RIF es obligatorio para registrar la empresa.');
  }
  if (!name) {
    throw new Error('La razón social o nombre de la empresa es obligatorio.');
  }

  // El ID de la empresa es el RIF
  const id = rif;
  const existing = companies.find(c => c.id.toUpperCase() === id || (c.rif && c.rif.toUpperCase() === id));
  if (existing) {
    throw new Error(`Ya existe una empresa registrada con el RIF: ${rif}`);
  }

  const newCompany = {
    id,
    rif,
    name,
    createdAt: new Date().toISOString()
  };

  companies.push(newCompany);
  saveCompaniesList(companies);

  const excelFiles = getCompanyExcelFiles(newCompany.id);
  return {
    ...newCompany,
    hasExcel: excelFiles.length > 0,
    latestExcel: excelFiles.length > 0 ? excelFiles[0] : null
  };
});

ipcMain.handle('delete-company', async (event, companyId) => {
  let companies = getCompaniesList();
  companies = companies.filter(c => c.id !== companyId && c.rif !== companyId);
  saveCompaniesList(companies);
  return { success: true };
});

ipcMain.handle('load-company-excel', async (event, company) => {
  const excelFiles = getCompanyExcelFiles(company.id);

  if (excelFiles.length === 0) {
    return { exists: false, entries: [] };
  }

  // Siempre elegir el más nuevo
  const newestExcel = excelFiles[0];

  try {
    const wb = XLSX.readFile(newestExcel.filePath);

    let entries = [];
    if (wb.Sheets['Asientos_Contables']) {
      const rows = XLSX.utils.sheet_to_json(wb.Sheets['Asientos_Contables']);
      const entriesMap = {};

      rows.forEach(r => {
        if (!r || (!r.Nombre_Cuenta && !r.Cuenta && !r.Codigo_Cuenta && !r.Debe && !r.Haber)) return;
        const codeOrNum = r.Codigo_Asiento || r.Numero_Asiento || '1';
        const entryId = r.ID_Asiento || `asiento-${codeOrNum}`;
        if (!entriesMap[entryId]) {
          entriesMap[entryId] = {
            id: entryId,
            code: String(codeOrNum),
            number: Number(r.Numero_Asiento) || 1,
            date: String(r.Fecha || ''),
            concept: String(r.Descripcion || r.Concepto || ''),
            lines: []
          };
        }
        entriesMap[entryId].lines.push({
          code: String(r.Codigo_Cuenta || ''),
          name: String(r.Nombre_Cuenta || r.Cuenta || ''),
          debit: Number(r.Debe) || 0,
          credit: Number(r.Haber) || 0
        });
      });

      entries = Object.values(entriesMap);
    }

    let accounts = null;
    if (wb.Sheets['Plan_Cuentas']) {
      const rawAccounts = XLSX.utils.sheet_to_json(wb.Sheets['Plan_Cuentas']);
      if (rawAccounts && rawAccounts.length > 0 && rawAccounts[0].Nombre_Cuenta) {
        accounts = rawAccounts.map(a => ({
          code: String(a.Codigo || ''),
          name: String(a.Nombre_Cuenta || ''),
          type: String(a.Tipo || 'ACTIVO'),
          category: String(a.Categoria || 'Activo Corriente')
        }));
      }
    }

    const readFiscalSheet = (sheetName, kind) => {
      if (!wb.Sheets[sheetName]) return [];
      const raw = XLSX.utils.sheet_to_json(wb.Sheets[sheetName]);
      return raw
        .filter(r => r && r.ID && !r.Estado && String(r.Fecha || '').trim() !== '' && String(r.Nombre || '').trim() !== '')
        .map(r => ({
          id: String(r.ID),
          date: String(r.Fecha || ''),
          rif: String(r.RIF || '').toUpperCase(),
          name: String(r.Nombre || ''),
          docType: String(r.Tipo_Doc || 'FAC'),
          opType: String(r.Tipo_Operacion || (kind === 'ventas' ? 'Contribuyente' : 'Compra')),
          docFrom: String(r.Nro_Factura_Del || ''),
          docTo: String(r.Nro_Al || ''),
          control: String(r.Nro_Control || ''),
          affected: String(r.Nro_Doc_Afectado || ''),
          exempt: Number(r.Exento_No_Gravado) || 0,
          exportAmount: Number(r.Exportaciones) || 0,
          taxableBase: Number(r.Base_Imponible) || 0,
          rate: Number(r.Alicuota_Pct) || 0,
          ivaAmount: Number(r.IVA) || 0,
          total: Number(r.Total_Con_IVA) || 0,
          withheldPct: Number(r.Retencion_Pct) || 0,
          withheldAmount: Number(r.IVA_Retenido) || 0,
          voucher: String(r.Comprobante_Retencion || ''),
          voucherDate: String(r.Fecha_Comprobante || '')
        }));
    };

    const libroVentas = readFiscalSheet('Libro_Ventas', 'ventas');
    const libroCompras = readFiscalSheet('Libro_Compras', 'compras');

    return {
      exists: true,
      fileName: newestExcel.fileName,
      filePath: newestExcel.filePath,
      modifiedAt: newestExcel.mtime,
      entries,
      accounts,
      libroVentas,
      libroCompras
    };
  } catch (err) {
    console.error('Error leyendo Excel más reciente:', err);
    return { exists: false, error: err.message, entries: [] };
  }
});

ipcMain.handle('save-company-excel', async (event, payload) => {
  const { company, entries, reportBG, reportER, reportComp, reportMayor, accounts, libroVentas, libroCompras } = payload;
  const todayStr = new Date().toISOString().split('T')[0];

  // Documento nombrado con ID (RIF) y fecha
  const cleanId = sanitizeFileName(company.id);
  const fileName = `${cleanId}_${todayStr}.xlsx`;
  const filePath = path.join(DATA_DIR, fileName);

  const wb = XLSX.utils.book_new();

  // 1. Hoja Empresa
  const wsInfo = XLSX.utils.json_to_sheet([
    {
      RIF_ID: company.rif || company.id,
      Nombre_Empresa: company.name,
      Archivo_Excel: fileName,
      Fecha_Generacion: todayStr,
      Total_Asientos: entries.length,
      Ultima_Actualizacion: new Date().toLocaleString()
    }
  ]);
  XLSX.utils.book_append_sheet(wb, wsInfo, 'Empresa');

  // 2. Hoja Asientos Contables
  const rowsAsientos = [];
  entries.forEach((entry, idx) => {
    entry.lines.forEach(line => {
      rowsAsientos.push({
        Codigo_Asiento: entry.code || String(idx + 1),
        Numero_Asiento: entry.number || idx + 1,
        ID_Asiento: entry.id,
        Fecha: entry.date,
        Descripcion: entry.concept,
        Codigo_Cuenta: line.code,
        Nombre_Cuenta: line.name,
        Debe: line.debit,
        Haber: line.credit
      });
    });
  });
  const wsAsientos = XLSX.utils.json_to_sheet(rowsAsientos.length > 0 ? rowsAsientos : [{ Estado: 'Sin asientos registrados' }]);
  XLSX.utils.book_append_sheet(wb, wsAsientos, 'Asientos_Contables');

  // 3. Hoja Balance General
  const wsBG = XLSX.utils.json_to_sheet(reportBG && reportBG.length > 0 ? reportBG : [{ Estado: 'Sin datos' }]);
  XLSX.utils.book_append_sheet(wb, wsBG, 'Balance_General');

  // 4. Hoja Estado de Resultados
  const wsER = XLSX.utils.json_to_sheet(reportER && reportER.length > 0 ? reportER : [{ Estado: 'Sin datos' }]);
  XLSX.utils.book_append_sheet(wb, wsER, 'Estado_Resultados');

  // 5. Hoja Balance de Comprobacion (Estructura formal con Folio del Mayor)
  const wsComp = XLSX.utils.json_to_sheet(reportComp && reportComp.length > 0 ? reportComp : [{ Estado: 'Sin datos' }]);
  wsComp['!cols'] = [
    { wch: 45 }, // Nombre de las cuentas
    { wch: 15 }, // Folio del Mayor
    { wch: 18 }, // Movimientos Debe
    { wch: 18 }, // Movimientos Haber
    { wch: 18 }, // Saldos Deudor
    { wch: 18 }  // Saldos Acreedor
  ];
  XLSX.utils.book_append_sheet(wb, wsComp, 'Balance_Comprobacion');

  // 6. Hoja Libro Mayor
  const wsMayor = XLSX.utils.json_to_sheet(reportMayor && reportMayor.length > 0 ? reportMayor : [{ Estado: 'Sin movimientos' }]);
  XLSX.utils.book_append_sheet(wb, wsMayor, 'Libro_Mayor');

  // 7. Hoja Plan de Cuentas
  const rowsPlan = (accounts || []).map(a => ({
    Codigo: a.code,
    Nombre_Cuenta: a.name,
    Tipo: a.type,
    Categoria: a.category
  }));
  const wsPlan = XLSX.utils.json_to_sheet(rowsPlan.length > 0 ? rowsPlan : [{ Estado: 'Sin cuentas' }]);
  XLSX.utils.book_append_sheet(wb, wsPlan, 'Plan_Cuentas');

  // 8. Hoja Libro de Ventas (Ley del IVA Venezuela / SENIAT)
  const mapFiscalRows = (list, kind) => (Array.isArray(list) ? list : []).map((r, i) => ({
    ID: r.id,
    Nro_Op: i + 1,
    Fecha: r.date,
    RIF: r.rif,
    Nombre: r.name,
    Tipo_Doc: r.docType,
    Tipo_Operacion: r.opType,
    Nro_Factura_Del: r.docFrom,
    Nro_Al: r.docTo || '',
    Nro_Control: r.control || '',
    Nro_Doc_Afectado: r.affected || '',
    Total_Con_IVA: Number(r.total) || 0,
    Exento_No_Gravado: Number(r.exempt) || 0,
    ...(kind === 'ventas' ? { Exportaciones: Number(r.exportAmount) || 0 } : {}),
    Base_Imponible: Number(r.taxableBase) || 0,
    Alicuota_Pct: Number(r.rate) || 0,
    IVA: Number(r.ivaAmount) || 0,
    Retencion_Pct: Number(r.withheldPct) || 0,
    IVA_Retenido: Number(r.withheldAmount) || 0,
    Comprobante_Retencion: r.voucher || '',
    Fecha_Comprobante: r.voucherDate || ''
  }));

  const rowsVentas = mapFiscalRows(libroVentas, 'ventas');
  const wsVentas = XLSX.utils.json_to_sheet(rowsVentas.length > 0 ? rowsVentas : [{ Estado: 'Sin registros en Libro de Ventas' }]);
  XLSX.utils.book_append_sheet(wb, wsVentas, 'Libro_Ventas');

  // 9. Hoja Libro de Compras (Ley del IVA Venezuela / SENIAT)
  const rowsCompras = mapFiscalRows(libroCompras, 'compras');
  const wsCompras = XLSX.utils.json_to_sheet(rowsCompras.length > 0 ? rowsCompras : [{ Estado: 'Sin registros en Libro de Compras' }]);
  XLSX.utils.book_append_sheet(wb, wsCompras, 'Libro_Compras');

  XLSX.writeFile(wb, filePath);
  return { success: true, fileName, filePath };
});

ipcMain.handle('open-data-folder', async () => {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  // shell.openPath no lanza: devuelve '' si abrió bien o el mensaje de error
  const error = await shell.openPath(DATA_DIR);
  return error ? { success: false, error, path: DATA_DIR } : { success: true, path: DATA_DIR };
});

// Convierte el HTML de los reportes a PDF (A4) y lo guarda donde elija el usuario
ipcMain.handle('export-pdf', async (event, { html, defaultName }) => {
  const tmpFile = path.join(app.getPath('temp'), `reporte-${Date.now()}.html`);
  let printWin = null;
  try {
    fs.writeFileSync(tmpFile, html, 'utf-8');
    printWin = new BrowserWindow({
      show: false,
      webPreferences: { javascript: false, sandbox: true, contextIsolation: true }
    });
    await printWin.loadFile(tmpFile);
    const pdf = await printWin.webContents.printToPDF({
      pageSize: 'A4',
      printBackground: true,
      preferCSSPageSize: true
    });

    const { canceled, filePath } = await dialog.showSaveDialog(mainWindow, {
      title: 'Guardar reporte PDF',
      defaultPath: path.join(app.getPath('documents'), `${sanitizeFileName(defaultName) || 'reporte'}.pdf`),
      filters: [{ name: 'PDF', extensions: ['pdf'] }]
    });
    if (canceled || !filePath) return { success: false, canceled: true };

    fs.writeFileSync(filePath, pdf);
    shell.showItemInFolder(filePath);
    return { success: true, filePath };
  } catch (err) {
    return { success: false, error: err.message };
  } finally {
    if (printWin && !printWin.isDestroyed()) printWin.destroy();
    fs.rmSync(tmpFile, { force: true });
  }
});

let mainWindow = null;

const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 850,
    minWidth: 1024,
    minHeight: 700,
    frame: false,
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#0f131c' : '#f4f6fb',
    title: 'ContApp · Sistema Contable Multi-Entidad',
    icon: path.join(__dirname, '..', 'assets', 'icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    },
  });

  mainWindow.on('maximize', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send('window-maximize-changed', true);
    }
  });

  mainWindow.on('unmaximize', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send('window-maximize-changed', false);
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));
};

ipcMain.handle('window-minimize', () => {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.minimize();
  }
});

ipcMain.handle('window-maximize', () => {
  if (!mainWindow || mainWindow.isDestroyed()) return false;
  if (mainWindow.isMaximized()) {
    mainWindow.unmaximize();
    return false;
  } else {
    mainWindow.maximize();
    return true;
  }
});

ipcMain.handle('window-close', () => {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.close();
  }
});

ipcMain.handle('window-is-maximized', () => {
  return mainWindow && !mainWindow.isDestroyed() ? mainWindow.isMaximized() : false;
});

app.whenReady().then(() => {
  migrateLegacyData();
  bootstrapLicenseAndNotepad();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
