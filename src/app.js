// Catálogo de Cuentas Contables Estándar (Especializado en Transporte y Comercio)
const CHART_OF_ACCOUNTS = [
  // Activos (Naturaleza Deudora)
  { code: '1101', name: 'Caja General', type: 'ACTIVO', category: 'Activo Corriente' },
  { code: '1102', name: 'Bancos / Cuentas Corrientes', type: 'ACTIVO', category: 'Activo Corriente' },
  { code: '1103', name: 'Cuentas por Cobrar Clientes / Fletes', type: 'ACTIVO', category: 'Activo Corriente' },
  { code: '1104', name: 'Inventario de Mercaderías', type: 'ACTIVO', category: 'Activo Corriente' },
  { code: '1105', name: 'Inventario de Repuestos, Filtros y Neumáticos', type: 'ACTIVO', category: 'Activo Corriente' },
  { code: '1106', name: 'Anticipos de Viáticos a Choferes', type: 'ACTIVO', category: 'Activo Corriente' },
  { code: '1201', name: 'Mobiliario y Equipos de Oficina', type: 'ACTIVO', category: 'Activo No Corriente' },
  { code: '1202', name: 'Equipo de Cómputo y Software', type: 'ACTIVO', category: 'Activo No Corriente' },
  { code: '1203', name: 'Flota de Camiones y Unidades de Carga', type: 'ACTIVO', category: 'Activo No Corriente' },
  { code: '1204', name: 'Remolques, Semirremolques y Bateas', type: 'ACTIVO', category: 'Activo No Corriente' },
  { code: '1205', name: 'Vehículos Utilitarios y de Apoyo', type: 'ACTIVO', category: 'Activo No Corriente' },

  // Pasivos (Naturaleza Acreedora)
  { code: '2101', name: 'Cuentas por Pagar Proveedores y Repuestos', type: 'PASIVO', category: 'Pasivo Corriente' },
  { code: '2102', name: 'Sueldos de Choferes y Personal por Pagar', type: 'PASIVO', category: 'Pasivo Corriente' },
  { code: '2103', name: 'Impuestos y Tasas Viales por Pagar', type: 'PASIVO', category: 'Pasivo Corriente' },
  { code: '2104', name: 'Cuentas por Pagar Talleres Mecánicos', type: 'PASIVO', category: 'Pasivo Corriente' },
  { code: '2201', name: 'Préstamos Bancarios para Adquisición de Flota', type: 'PASIVO', category: 'Pasivo No Corriente' },

  // Patrimonio (Naturaleza Acreedora)
  { code: '3101', name: 'Capital Social', type: 'PATRIMONIO', category: 'Patrimonio Neto' },
  { code: '3201', name: 'Reservas Legales', type: 'PATRIMONIO', category: 'Patrimonio Neto' },
  { code: '3301', name: 'Resultados Acumulados', type: 'PATRIMONIO', category: 'Patrimonio Neto' },

  // Ingresos (Naturaleza Acreedora)
  { code: '4101', name: 'Ingresos por Servicios de Fletes y Transporte', type: 'INGRESO', category: 'Ingresos Operacionales' },
  { code: '4102', name: 'Ingresos por Logística, Carga y Descarga', type: 'INGRESO', category: 'Ingresos Operacionales' },
  { code: '4103', name: 'Ingresos por Venta', type: 'INGRESO', category: 'Ingresos Operacionales' },
  { code: '4201', name: 'Ingresos por Alquiler de Unidades de Carga', type: 'INGRESO', category: 'Ingresos No Operacionales' },
  { code: '4202', name: 'Otros Ingresos Operativos', type: 'INGRESO', category: 'Ingresos No Operacionales' },

  // Costos y Gastos (Naturaleza Deudora)
  { code: '5101', name: 'Combustibles, Gasoil y Lubricantes', type: 'GASTO', category: 'Costos de Venta' },
  { code: '5102', name: 'Sueldos y Comisiones de Choferes', type: 'GASTO', category: 'Costos de Venta' },
  { code: '5103', name: 'Peajes, Balanzas y Estacionamientos en Ruta', type: 'GASTO', category: 'Costos de Venta' },
  { code: '5104', name: 'Viáticos y Hospedaje de Conductores', type: 'GASTO', category: 'Costos de Venta' },
  { code: '5201', name: 'Mantenimiento Preventivo y Mecánico de Flota', type: 'GASTO', category: 'Gastos de Operación' },
  { code: '5202', name: 'Gastos de Neumáticos, Cauchos y Baterías', type: 'GASTO', category: 'Gastos de Operación' },
  { code: '5203', name: 'Seguros de Vehículos y Carga Transportada', type: 'GASTO', category: 'Gastos de Operación' },
  { code: '5204', name: 'Monitoreo Satelital GPS y Rastreo de Unidades', type: 'GASTO', category: 'Gastos de Operación' },
  { code: '5205', name: 'Permisos de Transporte, Guías y Revisiones Técnicas', type: 'GASTO', category: 'Gastos de Operación' },
  { code: '5206', name: 'Gastos de Alquiler de Galpón / Patio de Flota', type: 'GASTO', category: 'Gastos de Operación' },
  { code: '5207', name: 'Gastos de Sueldos Administrativos y Logística', type: 'GASTO', category: 'Gastos de Operación' },
  { code: '5208', name: 'Servicios Básicos (Luz, Agua, Comunicaciones)', type: 'GASTO', category: 'Gastos de Operación' },
  { code: '5301', name: 'Gastos Financieros e Intereses de Flota', type: 'GASTO', category: 'Gastos Financieros' }
];

// Tema: preferencia guardada o, en su defecto, la del sistema operativo
// Prefijo de código por clasificación contable (4 dígitos: prefijo + correlativo)
const ACCOUNT_CODE_PREFIX = {
  'Activo Corriente': '11',
  'Activo No Corriente': '12',
  'Pasivo Corriente': '21',
  'Pasivo No Corriente': '22',
  'Patrimonio Neto': '3',
  'Ingresos Operacionales': '41',
  'Ingresos No Operacionales': '42',
  'Costos de Venta': '51',
  'Gastos de Operación': '52',
  'Gastos Financieros': '53'
};

const THEME_KEY = 'contapp-theme';

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const icon = document.getElementById('theme-icon');
  if (icon) icon.setAttribute('href', theme === 'dark' ? '#i-sun' : '#i-moon');
  document.querySelectorAll('.theme-icon-ref').forEach(el => el.setAttribute('href', theme === 'dark' ? '#i-sun' : '#i-moon'));
}

function initialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {}
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

document.documentElement.dataset.theme = initialTheme();

const escapeHtml =(str) => String(str ?? '').replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

class AccountingApp {
  constructor() {
    this.currentCompany = null;
    this.companies = [];
    this.entries = [];
    this.libroVentas = [];
    this.libroCompras = [];
    this.fiscalActiveTab = 'ventas';
    this.accounts = JSON.parse(JSON.stringify(CHART_OF_ACCOUNTS));
    this.currentLines = [];
    this.editingEntryId = null;
    this.aiImage = null;
    this.aiMessages = [];
    this.aiBusy = false;
    this.aiConfigured = false;
    this.docPreviewMode = false;
    this.docDraftHtml = '';
    this.docActiveTplId = '';
    this.docSavedRange = null;
    this.globalAiMessages = [];
    this.globalAiImage = null;
    this.globalAiBusy = false;
    this.appSettings = null;
    this.startupRemNotified = false;
    this.remIntervalId = null;
    this.fiscalAiFile = null;
    this.fiscalAiMessages = [];
    this.fiscalAiBusy = false;
    this.tokenStatus = null;

    this.initDOM();
    this.bindEvents();
    this.initCompaniesFlow();
  }

  initDOM() {
    this.tabs = document.querySelectorAll('#screen-companies .nav-item');
    this.views = document.querySelectorAll('#screen-companies .view');
    this.screenHome = document.getElementById('screen-home');
    this.screenCompanies = document.getElementById('screen-companies');
    this.screenDashboard = document.getElementById('screen-dashboard');
    this.screenFiscal = document.getElementById('screen-fiscal');
    this.dashTabs = document.querySelectorAll('.dash-nav-item');
    this.dashViews = document.querySelectorAll('.dash-view');
    this.topbarTitle = document.getElementById('topbar-title');
    this.topbarCompany = document.getElementById('topbar-company');
    this.entryLinesBody = document.getElementById('entry-lines-body');
    this.entryCode = document.getElementById('entry-code');
    this.entryDate = document.getElementById('entry-date');
    this.entryConcept = document.getElementById('entry-concept');
    this.btnAddLine = document.getElementById('btn-add-line');
    this.btnSaveEntry = document.getElementById('btn-save-entry');
    this.totalDebitEl = document.getElementById('form-total-debit');
    this.totalCreditEl = document.getElementById('form-total-credit');
    this.diffAmountEl = document.getElementById('form-diff-amount');
    this.balanceBadgeEl = document.getElementById('form-balance-badge');
    this.excelStatusEl = document.getElementById('excel-status-tag');
    this.activeCompanyEl = document.getElementById('active-company-name');
    this.btnChangeCompany = document.getElementById('btn-change-company');
    this.btnOpenFolder = document.getElementById('btn-open-folder');
    this.sidebar = document.getElementById('sidebar');
    this.btnToggleSidebar = document.getElementById('btn-toggle-sidebar');
    this.btnGoToEntry = document.getElementById('btn-go-to-entry');

    // Plan de Cuentas
    this.cuentasTableBody = document.getElementById('cuentas-table-body');
    this.cuentasCountBadge = document.getElementById('cuentas-count-badge');
    this.newAccountName = document.getElementById('new-account-name');
    this.newAccountCategory = document.getElementById('new-account-category');
    this.btnAddAccount = document.getElementById('btn-add-account');
    this.searchAccounts = document.getElementById('search-accounts');
    this.btnResetAccounts = document.getElementById('btn-reset-accounts');

    // Libro Mayor
    this.ledgerList = document.getElementById('ledger-list');
    this.ledgerFilter = document.getElementById('ledger-filter');
    this.ledgerCountBadge = document.getElementById('ledger-count-badge');

    // Modal
    this.companyModal = document.getElementById('company-modal');
    this.modalCompanyList = document.getElementById('modal-company-list');
    this.inputNewCompanyRif = document.getElementById('new-company-rif');
    this.inputNewCompanyName = document.getElementById('new-company-name');
    this.btnCreateCompany = document.getElementById('btn-create-company');

    // Barra de título de la ventana
    this.titlebar = document.getElementById('titlebar');
    this.titlebarTitle = document.getElementById('titlebar-title');
    this.btnWinMin = document.getElementById('btn-win-minimize');
    this.btnWinMax = document.getElementById('btn-win-maximize');
    this.btnWinClose = document.getElementById('btn-win-close');
    this.winMaxIcon = document.getElementById('win-maximize-icon');

    // Editor de asiento (modo edición)
    this.entryFormTitle = document.getElementById('entry-form-title');
    this.entryFormMode = document.getElementById('entry-form-mode');
    this.btnCancelEditEntry = document.getElementById('btn-cancel-edit-entry');

    // Asistente IA (DeepSeek)
    this.aiStatusBadge = document.getElementById('ai-status-badge');
    this.aiDropzone = document.getElementById('ai-dropzone');
    this.aiDropzoneEmpty = document.getElementById('ai-dropzone-empty');
    this.aiPreview = document.getElementById('ai-preview');
    this.aiDocPreview = document.getElementById('ai-doc-preview');
    this.aiDocBadge = document.getElementById('ai-doc-badge');
    this.aiDocMeta = document.getElementById('ai-doc-meta');
    this.aiImageName = document.getElementById('ai-image-name');
    this.aiAnalyzeNote = document.getElementById('ai-analyze-note');
    this.btnAiPick = document.getElementById('btn-ai-pick');
    this.btnAiClearImg = document.getElementById('btn-ai-clear-img');
    this.btnAiAnalyze = document.getElementById('btn-ai-analyze');
    this.aiChatMessages = document.getElementById('ai-chat-messages');
    this.aiChatForm = document.getElementById('ai-chat-form');
    this.aiChatInput = document.getElementById('ai-chat-input');
    this.btnAiSend = document.getElementById('btn-ai-send');

    // Generador de Contratos (Editor tipo Word)
    this.docGeneratorCard = document.getElementById('doc-generator-card');
    this.docTemplateSelect = document.getElementById('doc-template-select');
    this.docCompanySelect = document.getElementById('doc-company-select');
    this.docContractSelect = document.getElementById('doc-contract-select');
    this.docModeBadge = document.getElementById('doc-mode-badge');
    this.btnDocTogglePreview = document.getElementById('btn-doc-toggle-preview');
    this.docToolbar = document.getElementById('doc-toolbar');
    this.docBlockFormat = document.getElementById('doc-block-format');
    this.docVariableSelect = document.getElementById('doc-variable-select');
    this.btnDocInsertVar = document.getElementById('btn-doc-insert-var');
    this.docEditor = document.getElementById('doc-editor');
    this.docTemplateName = document.getElementById('doc-template-name');
    this.btnDocSaveTpl = document.getElementById('btn-doc-save-tpl');
    this.btnDocNewTpl = document.getElementById('btn-doc-new-tpl');
    this.btnDocDeleteTpl = document.getElementById('btn-doc-delete-tpl');
    this.btnDocExportPdf = document.getElementById('btn-doc-export-pdf');

    // Asistente IA global (barra de herramientas)
    this.btnGlobalAi = document.getElementById('btn-global-ai');
    this.globalAiDrawer = document.getElementById('global-ai-drawer');
    this.globalAiContextLabel = document.getElementById('global-ai-context-label');
    this.btnGlobalAiClear = document.getElementById('btn-global-ai-clear');
    this.btnGlobalAiClose = document.getElementById('btn-global-ai-close');
    this.globalAiMessagesEl = document.getElementById('global-ai-messages');
    this.globalAiImageBar = document.getElementById('global-ai-image-bar');
    this.globalAiImageName = document.getElementById('global-ai-image-name');
    this.btnGlobalAiRemoveImg = document.getElementById('btn-global-ai-remove-img');
    this.globalAiForm = document.getElementById('global-ai-form');
    this.btnGlobalAiAttach = document.getElementById('btn-global-ai-attach');
    this.globalAiInput = document.getElementById('global-ai-input');
    this.btnGlobalAiSend = document.getElementById('btn-global-ai-send');

    // Inicio automático con Windows
    this.startupModal = document.getElementById('startup-modal');
    this.startupModalVersion = document.getElementById('startup-modal-version');
    this.btnStartupYes = document.getElementById('btn-startup-yes');
    this.btnStartupNo = document.getElementById('btn-startup-no');
    this.prefOpenAtLogin = document.getElementById('pref-open-at-login');
    this.autoLaunchBadge = document.getElementById('autolaunch-status-badge');
    this.autoLaunchNote = document.getElementById('autolaunch-note');
    this.btnMigrateLegacy = document.getElementById('btn-migrate-legacy');
    this.migrationNote = document.getElementById('migration-note');
  }

  bindEvents() {
    this.ledgerFilter.addEventListener('change', () => this.renderLedger());

    // Tema claro/oscuro
    applyTheme(document.documentElement.dataset.theme);
    document.getElementById('btn-toggle-theme').addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch {}
    });

    // Toggle Sidebar
    this.bindDashboardAndNavigation();
    this.bindAiAssistant();
    this.bindContractGenerator();
    this.bindGlobalAiDrawer();
    this.bindStartupSettings();
    this.bindReminders();
    this.bindFiscalBooks();
    this.bindFiscalAi();
    this.bindTokenGate();
    if (this.btnToggleSidebar && this.sidebar) {
      this.btnToggleSidebar.addEventListener('click', () => {
        this.sidebar.classList.toggle('is-collapsed');
        const isCollapsed = this.sidebar.classList.contains('is-collapsed');
        this.btnToggleSidebar.title = isCollapsed ? 'Expandir menú' : 'Contraer menú';
      });
    }

    // Botón directo para ir a asientos desde el apartado de totales
    if (this.btnGoToEntry) {
      this.btnGoToEntry.addEventListener('click', () => {
        const tab = document.querySelector('.nav-item[data-view="view-asientos"]');
        if (tab) tab.click();
      });
    }

    // Plan de Cuentas: Agregar nueva cuenta
    if (this.btnAddAccount) {
      this.btnAddAccount.addEventListener('click', async () => {
        const name = (this.newAccountName.value || '').trim();
        if (!name) {
          alert('Debe ingresar el nombre de la cuenta.');
          return;
        }
        if (this.accounts.some(a => a.name.toLowerCase() === name.toLowerCase())) {
          alert('Ya existe una cuenta con este nombre.');
          return;
        }
        const [type, category] = this.newAccountCategory.value.split('|');
        const code = this.nextAccountCode(category);
        this.accounts.push({ code, name, type, category });
        this.sortAccounts();
        this.newAccountName.value = '';
        this.renderAccountsTable();
        this.renderEntryFormRows();
        await this.persistToExcel();
      });
    }

    // Plan de Cuentas: Búsqueda
    if (this.searchAccounts) {
      this.searchAccounts.addEventListener('input', (e) => {
        this.renderAccountsTable(e.target.value);
      });
    }

    // Plan de Cuentas: Restaurar cuentas base
    if (this.btnResetAccounts) {
      this.btnResetAccounts.addEventListener('click', async () => {
        if (confirm('¿Restablecer el plan de cuentas al catálogo estándar?')) {
          this.accounts = JSON.parse(JSON.stringify(CHART_OF_ACCOUNTS));
          this.renderAccountsTable();
          this.renderEntryFormRows();
          await this.persistToExcel();
        }
      });
    }

    // Tabs
    this.tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        this.tabs.forEach(t => t.classList.remove('is-active'));
        this.views.forEach(v => v.classList.remove('is-active'));
        tab.classList.add('is-active');
        const view = document.getElementById(tab.dataset.view);
        view.classList.add('is-active');
        this.topbarTitle.textContent = view.dataset.title || '';
        this.updateGlobalAiContextLabel();
        this.renderReports();
      });
    });

    this.btnAddLine.addEventListener('click', () => this.addEntryLine());
    this.btnSaveEntry.addEventListener('click', () => this.saveCurrentEntry());

    this.btnChangeCompany.addEventListener('click', () => {
      this.openCompanyModal();
    });

    this.btnOpenFolder.addEventListener('click', async () => {
      if (!window.electronAPI) return;
      const res = await window.electronAPI.openDataFolder();
      if (res && !res.success) {
        alert(`No se pudo abrir la carpeta de datos:\n${res.path}\n\n${res.error}`);
      }
    });

    // Reportes PDF
    const pdfModal = document.getElementById('pdf-modal');
    const pdfChecks = () => pdfModal.querySelectorAll('input[type="checkbox"]');
    document.getElementById('btn-export-pdf').addEventListener('click', () => {
      if (!this.currentCompany) {
        alert('Seleccione una entidad antes de generar reportes.');
        return;
      }
      pdfModal.classList.add('is-open');
    });
    document.getElementById('btn-pdf-close').addEventListener('click', () => pdfModal.classList.remove('is-open'));
    document.getElementById('btn-pdf-all').addEventListener('click', () => {
      const all = [...pdfChecks()].every(c => c.checked);
      pdfChecks().forEach(c => { c.checked = !all; });
    });
    document.getElementById('btn-pdf-generate').addEventListener('click', async (e) => {
      const kinds = [...pdfChecks()].filter(c => c.checked).map(c => c.value);
      if (kinds.length === 0) {
        alert('Seleccione al menos un reporte.');
        return;
      }
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.textContent = 'Generando...';
      try {
        const { html, title } = window.PdfReports.build(this, kinds);
        const res = await window.electronAPI.exportPdf({
          html,
          defaultName: `${this.currentCompany.id}_${title}_${new Date().toISOString().split('T')[0]}`
        });
        if (res.success) {
          pdfModal.classList.remove('is-open');
        } else if (!res.canceled) {
          alert(`No se pudo generar el PDF: ${res.error}`);
        }
      } finally {
        btn.disabled = false;
        btn.textContent = 'Generar PDF';
      }
    });

    this.btnCreateCompany.addEventListener('click', async () => {
      const rif = this.inputNewCompanyRif.value.trim().toUpperCase();
      const name = this.inputNewCompanyName.value.trim();
      if (!rif) {
        alert('Debe ingresar el RIF (Identificador único de la empresa).');
        return;
      }
      if (!name) {
        alert('Debe ingresar la razón social o nombre de la empresa.');
        return;
      }
      if (window.electronAPI) {
        try {
          const newComp = await window.electronAPI.createCompany({ rif, name });
          this.inputNewCompanyRif.value = '';
          this.inputNewCompanyName.value = '';
          await this.loadCompanies();
          await this.selectCompany(newComp);
        } catch (err) {
          alert(err.message || 'Error registrando empresa.');
        }
      }
    });

    // Controles de ventana (Electron)
    if (window.electronAPI) {
      if (this.btnWinMin) {
        this.btnWinMin.addEventListener('click', () => window.electronAPI.minimizeWindow());
      }
      if (this.btnWinMax) {
        this.btnWinMax.addEventListener('click', async () => {
          const isMax = await window.electronAPI.maximizeWindow();
          this.updateMaximizeButton(isMax);
        });
      }
      if (this.btnWinClose) {
        this.btnWinClose.addEventListener('click', () => window.electronAPI.closeWindow());
      }
      if (window.electronAPI.onWindowMaximizeChanged) {
        window.electronAPI.onWindowMaximizeChanged((isMaximized) => {
          this.updateMaximizeButton(isMaximized);
        });
      }
      if (window.electronAPI.isWindowMaximized) {
        window.electronAPI.isWindowMaximized().then((isMax) => {
          this.updateMaximizeButton(isMax);
        });
      }
      if (this.titlebar) {
        this.titlebar.addEventListener('dblclick', async (e) => {
          if (e.target.closest('.titlebar__controls')) return;
          const isMax = await window.electronAPI.maximizeWindow();
          this.updateMaximizeButton(isMax);
        });
      }
    }
  }

  updateMaximizeButton(isMaximized) {
    if (this.winMaxIcon) {
      this.winMaxIcon.setAttribute('href', isMaximized ? '#i-copy' : '#i-square');
    }
    if (this.btnWinMax) {
      const label = isMaximized ? 'Restaurar' : 'Maximizar';
      this.btnWinMax.title = label;
      this.btnWinMax.setAttribute('aria-label', label);
    }
  }

  async initCompaniesFlow() {
    await this.loadCompanies();
    await this.loadAccountantData();
    await this.refreshAiStatus();
    this.updateHomeScreenBadges();
    await this.initAppSettings();
    this.startReminderWatcher();
  }

  async loadCompanies() {
    if (window.electronAPI) {
      this.companies = await window.electronAPI.getCompanies();
    } else {
      this.companies = [];
    }
    this.updateHomeScreenBadges();
    if (false) {
    }
  }

  openCompanyModal() {
    this.loadCompanies().then(() => {
      this.renderCompaniesList();
      this.companyModal.classList.add('is-open');
    });
  }

  closeCompanyModal() {
    this.companyModal.classList.remove('is-open');
  }

  renderCompaniesList() {
    this.modalCompanyList.innerHTML = '';
    if (this.companies.length === 0) {
      this.modalCompanyList.innerHTML = '<div class="empty-state">No hay empresas registradas. Registra una nueva a continuación con su RIF.</div>';
      return;
    }

    this.companies.forEach(comp => {
      const card = document.createElement('div');
      card.className = `company-item ${this.currentCompany && this.currentCompany.id === comp.id ? 'is-selected' : ''}`;

      let excelStatusHtml = '';
      if (comp.hasExcel && comp.latestExcel) {
        const modDate = new Date(comp.latestExcel.mtime).toLocaleString();
        excelStatusHtml = `
          <span class="badge badge--success">✓ Excel encontrado (${comp.excelCount} archivo${comp.excelCount > 1 ? 's' : ''})</span>
          <span class="u-text-primary">Más reciente: <strong>${escapeHtml(comp.latestExcel.fileName)}</strong> (${modDate})</span>
        `;
      } else {
        excelStatusHtml = '<span class="badge badge--danger">Sin documento Excel registrado</span>';
      }

      card.innerHTML = `
        <div>
          <div class="company-item__name">
            <span class="u-text-primary u-mono">[RIF: ${escapeHtml(comp.id)}]</span> ${escapeHtml(comp.name)}
          </div>
          <div class="company-item__meta">${excelStatusHtml}</div>
        </div>
        <div class="company-item__actions">
          <button class="btn btn--primary btn--sm" data-action="select" type="button">Cargar</button>
          <button class="btn btn--danger btn--sm" data-action="delete" title="Eliminar empresa" type="button">✕</button>
        </div>
      `;

      card.querySelector('[data-action="select"]').addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectCompany(comp);
      });

      card.querySelector('[data-action="delete"]').addEventListener('click', async (e) => {
        e.stopPropagation();
        if (confirm(`¿Eliminar la empresa "${comp.name}" (RIF: ${comp.id}) de la lista?`)) {
          if (window.electronAPI) {
            await window.electronAPI.deleteCompany(comp.id);
            if (this.currentCompany && this.currentCompany.id === comp.id) {
              this.currentCompany = null;
              this.activeCompanyEl.textContent = 'Ninguna seleccionada';
              this.topbarCompany.textContent = 'Sin entidad';
              if (this.titlebarTitle) {
                this.titlebarTitle.textContent = 'ContApp · Sistema Contable Multi-Entidad';
              }
              this.entries = [];
              this.libroVentas = [];
              this.libroCompras = [];
              this.render();
            }
            await this.loadCompanies();
            this.renderCompaniesList();
            this.syncFiscalCompanySelector(true);
          }
        }
      });

      card.addEventListener('click', () => {
        this.selectCompany(comp);
      });

      this.modalCompanyList.appendChild(card);
    });
  }

  async selectCompany(company) {
    this.currentCompany = company;
    this.topbarCompany.textContent = `${company.name} · ${company.id}`;
    if (this.titlebarTitle) {
      this.titlebarTitle.textContent = `ContApp · ${company.name} (${company.id})`;
    }
    this.closeCompanyModal();
    this.updateGlobalAiContextLabel();
    this.syncFiscalCompanySelector(true);

    // Cargar automáticamente el Excel más nuevo vinculado a este RIF (ID)
    if (window.electronAPI) {
      this.excelStatusEl.textContent = 'Excel: Buscando más reciente...';
      const result = await window.electronAPI.loadCompanyExcel(company);
      if (result.exists) {
        this.entries = result.entries || [];
        this.libroVentas = Array.isArray(result.libroVentas) ? result.libroVentas : [];
        this.libroCompras = Array.isArray(result.libroCompras) ? result.libroCompras : [];
        if (result.accounts && result.accounts.length > 0) {
          const existingNames = new Set(result.accounts.map(a => a.name.toLowerCase()));
          const missingBase = CHART_OF_ACCOUNTS.filter(b => !existingNames.has(b.name.toLowerCase()));
          this.accounts = [...result.accounts, ...missingBase];
          this.normalizeAccounts();
        } else {
          this.accounts = JSON.parse(JSON.stringify(CHART_OF_ACCOUNTS));
        }
        // Recupera el código de cuenta por nombre (Excel antiguos no lo guardaban)
        this.entries.forEach(e => e.lines.forEach(l => {
          if (!l.code) {
            const acc = this.accounts.find(a => a.name === l.name);
            if (acc) l.code = acc.code;
          }
        }));
        this.activeCompanyEl.textContent = `[${company.id}] ${company.name} (${result.fileName})`;
        this.activeCompanyEl.title = `[${company.id}] ${company.name} (${result.fileName})`;
        this.excelStatusEl.textContent = `Excel: ${result.fileName}`;
      } else {
        this.entries = [];
        this.libroVentas = [];
        this.libroCompras = [];
        this.accounts = JSON.parse(JSON.stringify(CHART_OF_ACCOUNTS));
        this.activeCompanyEl.textContent = `[${company.id}] ${company.name}`;
        this.excelStatusEl.textContent = 'Excel: Nuevo documento';
      }
    } else {
      this.entries = [];
      this.libroVentas = [];
      this.libroCompras = [];
      this.accounts = JSON.parse(JSON.stringify(CHART_OF_ACCOUNTS));
      this.activeCompanyEl.textContent = `[${company.id}] ${company.name}`;
    }
    this.activeCompanyEl.title = this.activeCompanyEl.textContent;
    this.updateFiscalHeaderCompany();

    const fiscalPeriodEl = document.getElementById('iva-book-period');
    if (fiscalPeriodEl) {
      fiscalPeriodEl.value = company.period || new Date().toISOString().slice(0, 7);
    }

    this.resetNewEntryForm();
    this.render();
  }

  resetNewEntryForm() {
    this.editingEntryId = null;
    if (this.entryFormTitle) this.entryFormTitle.textContent = 'Nuevo Asiento Contable';
    if (this.entryFormMode) this.entryFormMode.classList.add('u-hidden');
    if (this.btnCancelEditEntry) this.btnCancelEditEntry.classList.add('u-hidden');
    if (this.btnSaveEntry) this.btnSaveEntry.textContent = 'Guardar Asiento en Excel';
    const today = new Date().toISOString().split('T')[0];
    this.entryDate.value = today;
    this.entryConcept.value = '';
    const nextNum = this.entries.length + 1;
    this.entryCode.value = `AS-${String(nextNum).padStart(3, '0')}`;
    const defaultAcc1 = this.accounts[0] ? this.accounts[0].code : '1101';
    const defaultAcc2 = this.accounts[1] ? this.accounts[1].code : defaultAcc1;
    this.currentLines = [
      { code: defaultAcc1, debit: 0, credit: 0 },
      { code: defaultAcc2, debit: 0, credit: 0 }
    ];
    this.renderEntryFormRows();
  }

  addEntryLine() {
    const defaultAcc = this.accounts[0] ? this.accounts[0].code : '1101';
    this.currentLines.push({ code: defaultAcc, debit: 0, credit: 0 });
    this.renderEntryFormRows();
  }

  removeEntryLine(index) {
    if (this.currentLines.length <= 2) {
      alert('Un asiento contable requiere al menos 2 partidas (partida doble).');
      return;
    }
    this.currentLines.splice(index, 1);
    this.renderEntryFormRows();
  }

  renderEntryFormRows() {
    this.entryLinesBody.innerHTML = '';

    this.currentLines.forEach((line, index) => {
      const tr = document.createElement('tr');

      const tdAccount = document.createElement('td');
      const select = document.createElement('select');
      select.className = 'form-control';
      this.accounts.forEach(acc => {
        const opt = document.createElement('option');
        opt.value = acc.code;
        opt.textContent = `${acc.code} · ${acc.name}`;
        if (acc.code === line.code) opt.selected = true;
        select.appendChild(opt);
      });
      select.addEventListener('change', (e) => {
        line.code = e.target.value;
      });
      tdAccount.appendChild(select);

      const tdDebit = document.createElement('td');
      const inputDebit = document.createElement('input');
      inputDebit.className = 'form-control u-text-right';
      inputDebit.type = 'number';
      inputDebit.min = '0';
      inputDebit.step = '0.01';
      inputDebit.value = line.debit > 0 ? line.debit : '';
      inputDebit.placeholder = '0.00';
      inputDebit.addEventListener('input', (e) => {
        line.debit = parseFloat(e.target.value) || 0;
        if (line.debit > 0) {
          line.credit = 0;
          inputCredit.value = '';
        }
        this.updateFormTally();
      });
      tdDebit.appendChild(inputDebit);

      const tdCredit = document.createElement('td');
      const inputCredit = document.createElement('input');
      inputCredit.className = 'form-control u-text-right';
      inputCredit.type = 'number';
      inputCredit.min = '0';
      inputCredit.step = '0.01';
      inputCredit.value = line.credit > 0 ? line.credit : '';
      inputCredit.placeholder = '0.00';
      inputCredit.addEventListener('input', (e) => {
        line.credit = parseFloat(e.target.value) || 0;
        if (line.credit > 0) {
          line.debit = 0;
          inputDebit.value = '';
        }
        this.updateFormTally();
      });
      tdCredit.appendChild(inputCredit);

      const tdAction = document.createElement('td');
      tdAction.className = 'u-text-center';
      const btnDel = document.createElement('button');
      btnDel.type = 'button';
      btnDel.className = 'btn btn--danger btn--sm';
      btnDel.textContent = '✕';
      btnDel.addEventListener('click', () => this.removeEntryLine(index));
      tdAction.appendChild(btnDel);

      tr.appendChild(tdAccount);
      tr.appendChild(tdDebit);
      tr.appendChild(tdCredit);
      tr.appendChild(tdAction);

      this.entryLinesBody.appendChild(tr);
    });

    this.updateFormTally();
  }

  updateFormTally() {
    const totalDebit = this.currentLines.reduce((sum, l) => sum + (l.debit || 0), 0);
    const totalCredit = this.currentLines.reduce((sum, l) => sum + (l.credit || 0), 0);
    const diff = Math.abs(totalDebit - totalCredit);
    const isBalanced = diff < 0.005 && totalDebit > 0;

    this.totalDebitEl.textContent = this.formatCurrency(totalDebit);
    this.totalCreditEl.textContent = this.formatCurrency(totalCredit);
    this.diffAmountEl.textContent = this.formatCurrency(diff);

    if (isBalanced) {
      this.balanceBadgeEl.textContent = 'Cuadrado';
      this.balanceBadgeEl.className = 'badge badge--success';
      this.btnSaveEntry.disabled = false;
    } else {
      this.balanceBadgeEl.textContent = totalDebit === 0 ? 'Sin datos' : 'Descuadrado';
      this.balanceBadgeEl.className = 'badge badge--danger';
      this.btnSaveEntry.disabled = true;
    }
  }

  async saveCurrentEntry() {
    if (!this.currentCompany) {
      alert('Seleccione una empresa antes de registrar asientos.');
      return;
    }

    const code = this.entryCode.value.trim();
    if (!code) {
      alert('Debe ingresar un código para el asiento.');
      return;
    }

    const concept = this.entryConcept.value.trim();
    if (!concept) {
      alert('Debe ingresar un concepto o glosa.');
      return;
    }

    const lines = this.currentLines
      .filter(l => (l.debit > 0 || l.credit > 0))
      .map(l => {
        const acc = this.accounts.find(a => a.code === l.code);
        return {
          code: l.code,
          name: acc ? acc.name : l.code,
          debit: l.debit || 0,
          credit: l.credit || 0
        };
      });

    if (lines.length < 2) {
      alert('Debe ingresar al menos 2 partidas válidas.');
      return;
    }

    const newEntry = {
      id: 'asiento-' + Date.now(),
      code: code,
      number: this.entries.length + 1,
      date: this.entryDate.value,
      concept: concept,
      lines: lines
    };

    if (this.editingEntryId) {
      const idx = this.entries.findIndex(e => e.id === this.editingEntryId);
      if (idx !== -1) {
        this.entries[idx] = {
          ...this.entries[idx],
          code,
          date: this.entryDate.value,
          concept,
          lines
        };
      } else {
        this.entries.push(newEntry);
      }
    } else {
      this.entries.push(newEntry);
    }
    await this.persistToExcel();
    this.resetNewEntryForm();
    this.render();
  }

  async deleteEntry(id) {
    if (confirm('¿Eliminar este asiento contable del archivo Excel?')) {
      this.entries = this.entries.filter(e => e.id !== id);
      this.entries.forEach((e, idx) => e.number = idx + 1);
      await this.persistToExcel();
      this.render();
    }
  }

  async persistToExcel() {
    if (!this.currentCompany || !window.electronAPI) return;

    this.excelStatusEl.textContent = 'Excel: Guardando...';

    // Generar datos formateados para los reportes en las hojas Excel
    const balances = this.calculateAccountBalances();
    const reportBG = [];
    const reportER = [];
    const reportComp = [];
    const reportMayor = this.buildLedger().flatMap(l => l.rows.map(r => ({
      Codigo_Cuenta: l.account.code,
      Cuenta: l.account.name,
      Fecha: r.date,
      Concepto: r.concept,
      Debe: r.debit > 0 ? r.debit : '',
      Haber: r.credit > 0 ? r.credit : '',
      Saldo: r.balance
    })));

    // Llenar Balance General
    Object.values(balances).forEach(b => {
      if (b.type === 'ACTIVO' || b.type === 'PASIVO' || b.type === 'PATRIMONIO') {
        reportBG.push({
          Clase: b.type,
          Categoria: b.category,
          Codigo: b.code,
          Cuenta: b.name,
          Saldo: b.netBalance
        });
      }
    });

    // Llenar Estado de Resultados
    Object.values(balances).forEach(b => {
      if (b.type === 'INGRESO' || b.type === 'GASTO') {
        reportER.push({
          Tipo: b.type,
          Categoria: b.category,
          Codigo: b.code,
          Cuenta: b.name,
          Monto: b.netBalance
        });
      }
    });

    // Llenar Balance de Comprobación
    let compSumDebe = 0;
    let compSumHaber = 0;
    let compSumSaldoDeudor = 0;
    let compSumSaldoAcreedor = 0;
    let compTotalIngresos = 0;
    let compTotalGastos = 0;

    this.accounts.forEach((acc, idx) => {
      const b = balances[acc.code];
      const totalDebit = b ? b.totalDebit : 0;
      const totalCredit = b ? b.totalCredit : 0;
      const diff = totalDebit - totalCredit;
      const saldoDeudor = diff > 0 ? diff : 0;
      const saldoAcreedor = diff < 0 ? Math.abs(diff) : 0;

      compSumDebe += totalDebit;
      compSumHaber += totalCredit;
      compSumSaldoDeudor += saldoDeudor;
      compSumSaldoAcreedor += saldoAcreedor;

      if (b) {
        if (b.type === 'INGRESO') compTotalIngresos += b.netBalance;
        if (b.type === 'GASTO') compTotalGastos += b.netBalance;
      }

      reportComp.push({
        'Nombre de las cuentas': acc.name,
        'Folio del Mayor': idx + 1,
        'Movimientos Debe': totalDebit > 0 ? totalDebit : '',
        'Movimientos Haber': totalCredit > 0 ? totalCredit : '',
        'Saldos Deudor': saldoDeudor > 0 ? saldoDeudor : '',
        'Saldos Acreedor': saldoAcreedor > 0 ? saldoAcreedor : ''
      });
    });

    const compUtilidadNeta = compTotalIngresos - compTotalGastos;

    // Fila SUMAS
    reportComp.push({
      'Nombre de las cuentas': 'SUMAS',
      'Folio del Mayor': '',
      'Movimientos Debe': compSumDebe,
      'Movimientos Haber': compSumHaber,
      'Saldos Deudor': compSumSaldoDeudor,
      'Saldos Acreedor': compSumSaldoAcreedor
    });

    // Fila UTILIDAD DEL EJERCICIO
    reportComp.push({
      'Nombre de las cuentas': 'UTILIDAD DEL EJERCICIO',
      'Folio del Mayor': '',
      'Movimientos Debe': '',
      'Movimientos Haber': '',
      'Saldos Deudor': compUtilidadNeta < 0 ? Math.abs(compUtilidadNeta) : '',
      'Saldos Acreedor': compUtilidadNeta > 0 ? compUtilidadNeta : ''
    });

    // Fila TOTALES
    reportComp.push({
      'Nombre de las cuentas': 'TOTALES',
      'Folio del Mayor': '',
      'Movimientos Debe': compSumDebe,
      'Movimientos Haber': compSumHaber,
      'Saldos Deudor': compSumSaldoDeudor,
      'Saldos Acreedor': compSumSaldoAcreedor
    });

    const res = await window.electronAPI.saveCompanyExcel({
      company: this.currentCompany,
      entries: this.entries,
      reportBG,
      reportER,
      reportComp,
      reportMayor,
      accounts: this.accounts,
      libroVentas: this.libroVentas,
      libroCompras: this.libroCompras
    });

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    if (res && res.fileName) {
      this.excelStatusEl.textContent = `Excel: ${res.fileName} (${now})`;
      this.activeCompanyEl.textContent = `[${this.currentCompany.id}] ${this.currentCompany.name} (${res.fileName})`;
      this.updateFiscalHeaderCompany();
    } else {
      this.excelStatusEl.textContent = `Excel: Guardado (${now})`;
    }
  }

  calculateAccountBalances() {
    const balances = {};
    this.accounts.forEach(acc => {
      balances[acc.code] = {
        code: acc.code,
        name: acc.name,
        type: acc.type,
        category: acc.category,
        totalDebit: 0,
        totalCredit: 0,
        netBalance: 0
      };
    });

    this.entries.forEach(entry => {
      entry.lines.forEach(line => {
        if (balances[line.code]) {
          balances[line.code].totalDebit += line.debit;
          balances[line.code].totalCredit += line.credit;
        }
      });
    });

    Object.values(balances).forEach(b => {
      if (b.type === 'ACTIVO' || b.type === 'GASTO') {
        b.netBalance = b.totalDebit - b.totalCredit;
      } else {
        b.netBalance = b.totalCredit - b.totalDebit;
      }
    });

    return balances;
  }

  // Siguiente código libre dentro del rango de la clasificación (p. ej. 4103 → 4104)
  nextAccountCode(category) {
    const prefix = ACCOUNT_CODE_PREFIX[category] || '9';
    const used = this.accounts
      .filter(a => /^\d{4}$/.test(a.code) && a.code.startsWith(prefix))
      .map(a => Number(a.code));
    if (used.length > 0) return String(Math.max(...used) + 1);
    return prefix.length === 2 ? `${prefix}01` : `${prefix}101`.padEnd(4, '0');
  }

  sortAccounts() {
    this.accounts.sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }));
  }

  // Cuentas con código no estándar (p. ej. CTA-001) reciben uno de su rango;
  // los asientos existentes se actualizan para seguir apuntando a la cuenta.
  normalizeAccounts() {
    const remap = {};
    this.accounts.forEach(acc => {
      if (/^\d{4}$/.test(acc.code)) return;
      const newCode = this.nextAccountCode(acc.category);
      remap[acc.code] = newCode;
      acc.code = newCode;
    });
    if (Object.keys(remap).length > 0) {
      this.entries.forEach(e => e.lines.forEach(l => {
        if (remap[l.code]) l.code = remap[l.code];
      }));
    }
    this.sortAccounts();
  }

  renderAccountsTable(filterText = '') {
    if (!this.cuentasTableBody) return;
    this.cuentasTableBody.innerHTML = '';
    const q = (filterText || '').toLowerCase();
    const filtered = this.accounts.filter(a =>
      a.code.includes(q) || a.name.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)
    );

    if (this.cuentasCountBadge) {
      this.cuentasCountBadge.textContent = `${this.accounts.length} cuentas`;
    }

    if (filtered.length === 0) {
      this.cuentasTableBody.innerHTML = '<tr><td colspan="4" class="empty-state">No se encontraron cuentas contables.</td></tr>';
      return;
    }

    filtered.forEach(acc => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="u-mono u-text-primary">${escapeHtml(acc.code)}</td>
        <td class="u-fw-medium">${escapeHtml(acc.name)}</td>
        <td class="u-text-muted">${escapeHtml(acc.category)}</td>
        <td class="u-text-center">
          <button class="btn btn--danger btn--sm" title="Eliminar cuenta" type="button">✕ Eliminar</button>
        </td>
      `;

      tr.querySelector('button').addEventListener('click', async () => {
        const isUsed = this.entries.some(e => e.lines.some(l => l.code === acc.code || l.name === acc.name));
        if (isUsed) {
          alert(`La cuenta "${acc.name}" no se puede eliminar porque está siendo utilizada en asientos registrados.`);
          return;
        }
        if (confirm(`¿Eliminar la cuenta "${acc.name}" del plan de cuentas?`)) {
          this.accounts = this.accounts.filter(a => a.code !== acc.code);
          this.renderAccountsTable(this.searchAccounts ? this.searchAccounts.value : '');
          this.renderEntryFormRows();
          await this.persistToExcel();
        }
      });

      this.cuentasTableBody.appendChild(tr);
    });
  }

  render() {
    this.renderKPIs();
    this.renderHistory();
    this.renderLedger();
    this.renderReports();
    this.renderAccountsTable();
    this.renderFiscalBooks();
  }

  renderKPIs() {
    const balances = this.calculateAccountBalances();

    let totalActivos = 0;
    let totalPasivos = 0;
    let totalPatrimonio = 0;
    let totalIngresos = 0;
    let totalGastos = 0;

    Object.values(balances).forEach(b => {
      if (b.type === 'ACTIVO') totalActivos += b.netBalance;
      if (b.type === 'PASIVO') totalPasivos += b.netBalance;
      if (b.type === 'PATRIMONIO') totalPatrimonio += b.netBalance;
      if (b.type === 'INGRESO') totalIngresos += b.netBalance;
      if (b.type === 'GASTO') totalGastos += b.netBalance;
    });

    const utilidadNeta = totalIngresos - totalGastos;
    const patrimonioTotalConUtilidad = totalPatrimonio + utilidadNeta;

    document.getElementById('kpi-activos').textContent = this.formatCurrency(totalActivos);
    document.getElementById('kpi-pasivos').textContent = this.formatCurrency(totalPasivos);
    document.getElementById('kpi-patrimonio').textContent = this.formatCurrency(patrimonioTotalConUtilidad);
    document.getElementById('kpi-utilidad').textContent = this.formatCurrency(utilidadNeta);

    // Calcular totales de movimientos Debe y Haber
    let sumTotalDebe = 0;
    let sumTotalHaber = 0;
    this.entries.forEach(e => {
      e.lines.forEach(l => {
        sumTotalDebe += l.debit || 0;
        sumTotalHaber += l.credit || 0;
      });
    });

    // Actualizar apartado dedicado de totales
    const elResAct = document.getElementById('resumen-activos');
    if (elResAct) elResAct.textContent = this.formatCurrency(totalActivos);
    const elResPas = document.getElementById('resumen-pasivos');
    if (elResPas) elResPas.textContent = this.formatCurrency(totalPasivos);
    const elResPat = document.getElementById('resumen-patrimonio');
    if (elResPat) elResPat.textContent = this.formatCurrency(patrimonioTotalConUtilidad);
    const elResPasPat = document.getElementById('resumen-pasivo-patrimonio');
    if (elResPasPat) elResPasPat.textContent = this.formatCurrency(totalPasivos + patrimonioTotalConUtilidad);

    const elResDebe = document.getElementById('resumen-total-debe');
    if (elResDebe) elResDebe.textContent = this.formatCurrency(sumTotalDebe);
    const elResHaber = document.getElementById('resumen-total-haber');
    if (elResHaber) elResHaber.textContent = this.formatCurrency(sumTotalHaber);
    const elResCount = document.getElementById('resumen-total-asientos');
    if (elResCount) elResCount.textContent = `${this.entries.length} asiento${this.entries.length === 1 ? '' : 's'}`;

    const diffTotales = Math.abs(totalActivos - (totalPasivos + patrimonioTotalConUtilidad));
    const eqBadgeTotales = document.getElementById('totales-equation-badge');
    if (eqBadgeTotales) {
      if (diffTotales < 0.01) {
        eqBadgeTotales.textContent = 'Ecuación Cuadrada (A = P + PN)';
        eqBadgeTotales.className = 'badge badge--success';
      } else {
        eqBadgeTotales.textContent = `Descuadre: ${this.formatCurrency(diffTotales)}`;
        eqBadgeTotales.className = 'badge badge--danger';
      }
    }

    const badgeAsientos = document.getElementById('entries-count-badge');
    if (badgeAsientos) badgeAsientos.textContent = `${this.entries.length} asientos`;
  }

  renderHistory() {
    const container = document.getElementById('entries-history-list');
    container.innerHTML = '';

    if (this.entries.length === 0) {
      container.innerHTML = '<div class="empty-state">No hay asientos registrados para esta entidad.</div>';
      return;
    }

    [...this.entries].reverse().forEach(entry => {
      const card = document.createElement('div');
      card.className = 'entry';

      const totalDebe = entry.lines.reduce((s, l) => s + l.debit, 0);

      card.innerHTML = `
        <div class="entry__header">
          <div>
            <strong>Asiento [${escapeHtml(entry.code || entry.number)}]</strong> &bull;
            <span class="u-text-muted">${escapeHtml(entry.date)}</span> &bull;
            <span class="u-text-primary u-fw-medium">${escapeHtml(entry.concept)}</span>
          </div>
          <div class="entry__actions">
            <span>Total: <strong>${this.formatCurrency(totalDebe)}</strong></span>
            <button class="btn btn--secondary btn--sm" data-edit-id="${escapeHtml(entry.id)}" type="button">Editar / IA</button>
            <button class="btn btn--danger btn--sm" data-id="${escapeHtml(entry.id)}" type="button">Eliminar</button>
          </div>
        </div>
        <div class="table-wrap">
          <table class="table">
            <thead>
              <tr>
                <th>Cuenta Contable</th>
                <th class="u-text-right u-w-25">Debe</th>
                <th class="u-text-right u-w-25">Haber</th>
              </tr>
            </thead>
            <tbody>
              ${entry.lines.map(line => `
                <tr>
                  <td>${escapeHtml(line.name)}</td>
                  <td class="u-text-right">${line.debit > 0 ? this.formatCurrency(line.debit) : '-'}</td>
                  <td class="u-text-right">${line.credit > 0 ? this.formatCurrency(line.credit) : '-'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;

      const btnEdit = card.querySelector('button[data-edit-id]');
      if (btnEdit) {
        btnEdit.addEventListener('click', () => this.loadEntryForEdit(entry));
      }
      card.querySelector('button[data-id]').addEventListener('click', () => {
        this.deleteEntry(entry.id);
      });

      container.appendChild(card);
    });
  }

  // Mayoriza los asientos: por cuenta, movimientos ordenados por fecha con saldo acumulado.
  // Saldo deudor (Debe - Haber) en ACTIVO/GASTO; acreedor (Haber - Debe) en el resto.
  buildLedger() {
    const sorted = [...this.entries].sort((a, b) =>
      String(a.date).localeCompare(String(b.date)) || a.number - b.number);

    return this.accounts.map(account => {
      const debitNature = account.type === 'ACTIVO' || account.type === 'GASTO';
      let balance = 0;
      let totalDebit = 0;
      let totalCredit = 0;
      const rows = [];

      sorted.forEach(entry => {
        entry.lines.forEach(line => {
          if (line.code !== account.code) return;
          totalDebit += line.debit;
          totalCredit += line.credit;
          balance += debitNature ? line.debit - line.credit : line.credit - line.debit;
          rows.push({
            date: entry.date,
            concept: entry.concept,
            debit: line.debit,
            credit: line.credit,
            balance
          });
        });
      });

      return { account, rows, totalDebit, totalCredit, balance };
    }).filter(l => l.rows.length > 0);
  }

  renderLedger() {
    if (!this.ledgerList) return;
    const ledger = this.buildLedger();

    // Selector de cuenta (conserva la selección si sigue existiendo)
    const previous = this.ledgerFilter.value;
    this.ledgerFilter.innerHTML = '<option value="">Todas las cuentas</option>' + ledger.map(l =>
      `<option value="${escapeHtml(l.account.code)}">${escapeHtml(l.account.code)} · ${escapeHtml(l.account.name)}</option>`
    ).join('');
    this.ledgerFilter.value = ledger.some(l => l.account.code === previous) ? previous : '';

    const visible = this.ledgerFilter.value
      ? ledger.filter(l => l.account.code === this.ledgerFilter.value)
      : ledger;
    this.ledgerCountBadge.textContent = `${ledger.length} cuenta${ledger.length === 1 ? '' : 's'}`;

    if (visible.length === 0) {
      this.ledgerList.innerHTML = '<div class="empty-state">Sin movimientos para mayorizar.</div>';
      return;
    }

    const money = (v) => (v > 0 ? this.formatCurrency(v) : '');
    this.ledgerList.innerHTML = visible.map(l => `
      <div class="ledger">
        <div class="ledger__header">
          <div>
            <strong class="u-text-primary u-mono">${escapeHtml(l.account.code)}</strong> &bull;
            <strong>${escapeHtml(l.account.name)}</strong>
          </div>
          <span class="badge badge--info">${escapeHtml(l.account.category)}</span>
        </div>
        <div class="table-wrap">
          <table class="table">
            <thead>
              <tr>
                <th class="u-w-15">Fecha</th>
                <th>Concepto</th>
                <th class="u-text-right u-w-15">Debe</th>
                <th class="u-text-right u-w-15">Haber</th>
                <th class="u-text-right u-w-15">Saldo</th>
              </tr>
            </thead>
            <tbody>
              ${l.rows.map(r => `
                <tr>
                  <td>${escapeHtml(r.date)}</td>
                  <td>${escapeHtml(r.concept)}</td>
                  <td class="u-text-right">${money(r.debit)}</td>
                  <td class="u-text-right">${money(r.credit)}</td>
                  <td class="u-text-right u-fw-medium">${this.formatCurrency(r.balance)}</td>
                </tr>
              `).join('')}
            </tbody>
            <tfoot>
              <tr class="table__foot">
                <td colspan="2">SUMAS</td>
                <td class="u-text-right u-text-info">${this.formatCurrency(l.totalDebit)}</td>
                <td class="u-text-right u-text-success">${this.formatCurrency(l.totalCredit)}</td>
                <td class="u-text-right u-text-primary">${this.formatCurrency(l.balance)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    `).join('');
  }

  renderReports() {
    const balances = this.calculateAccountBalances();

    // 1. Estado de Resultados
    let totalIngresos = 0;
    let totalCostos = 0;
    let totalGastosOperativos = 0;

    const ingresosList = document.getElementById('report-ingresos-list');
    const costosList = document.getElementById('report-costos-list');
    const gastosList = document.getElementById('report-gastos-list');

    ingresosList.innerHTML = '';
    costosList.innerHTML = '';
    gastosList.innerHTML = '';

    Object.values(balances).forEach(b => {
      if (b.type === 'INGRESO' && b.netBalance !== 0) {
        totalIngresos += b.netBalance;
        ingresosList.appendChild(this.createReportRow(b.name, b.netBalance));
      } else if (b.type === 'GASTO' && b.netBalance !== 0) {
        if (b.category.includes('Costos')) {
          totalCostos += b.netBalance;
          costosList.appendChild(this.createReportRow(b.name, b.netBalance));
        } else {
          totalGastosOperativos += b.netBalance;
          gastosList.appendChild(this.createReportRow(b.name, b.netBalance));
        }
      }
    });

    const utilidadBruta = totalIngresos - totalCostos;
    const utilidadNeta = utilidadBruta - totalGastosOperativos;

    document.getElementById('er-total-ingresos').textContent = this.formatCurrency(totalIngresos);
    document.getElementById('er-total-costos').textContent = this.formatCurrency(totalCostos);
    document.getElementById('er-utilidad-bruta').textContent = this.formatCurrency(utilidadBruta);
    document.getElementById('er-total-gastos').textContent = this.formatCurrency(totalGastosOperativos);

    const erNetoEl = document.getElementById('er-utilidad-neta');
    erNetoEl.textContent = this.formatCurrency(utilidadNeta);
    erNetoEl.classList.toggle('u-text-success', utilidadNeta >= 0);
    erNetoEl.classList.toggle('u-text-danger', utilidadNeta < 0);

    // 2. Balance General
    const activosCorrientesList = document.getElementById('bg-activos-corrientes');
    const activosNoCorrientesList = document.getElementById('bg-activos-nocorrientes');
    const pasivosCorrientesList = document.getElementById('bg-pasivos-corrientes');
    const pasivosNoCorrientesList = document.getElementById('bg-pasivos-nocorrientes');
    const patrimonioList = document.getElementById('bg-patrimonio-list');

    activosCorrientesList.innerHTML = '';
    activosNoCorrientesList.innerHTML = '';
    pasivosCorrientesList.innerHTML = '';
    pasivosNoCorrientesList.innerHTML = '';
    patrimonioList.innerHTML = '';

    let sumActivoCorr = 0;
    let sumActivoNoCorr = 0;
    let sumPasivoCorr = 0;
    let sumPasivoNoCorr = 0;
    let sumPatrimonio = 0;

    Object.values(balances).forEach(b => {
      if (b.type === 'ACTIVO' && b.netBalance !== 0) {
        if (b.category === 'Activo Corriente') {
          sumActivoCorr += b.netBalance;
          activosCorrientesList.appendChild(this.createReportRow(b.name, b.netBalance));
        } else {
          sumActivoNoCorr += b.netBalance;
          activosNoCorrientesList.appendChild(this.createReportRow(b.name, b.netBalance));
        }
      } else if (b.type === 'PASIVO' && b.netBalance !== 0) {
        if (b.category === 'Pasivo Corriente') {
          sumPasivoCorr += b.netBalance;
          pasivosCorrientesList.appendChild(this.createReportRow(b.name, b.netBalance));
        } else {
          sumPasivoNoCorr += b.netBalance;
          pasivosNoCorrientesList.appendChild(this.createReportRow(b.name, b.netBalance));
        }
      } else if (b.type === 'PATRIMONIO' && b.netBalance !== 0) {
        sumPatrimonio += b.netBalance;
        patrimonioList.appendChild(this.createReportRow(b.name, b.netBalance));
      }
    });

    patrimonioList.appendChild(this.createReportRow('Utilidad / (Pérdida) del Ejercicio', utilidadNeta));
    const totalPatrimonioFinal = sumPatrimonio + utilidadNeta;

    const totalActivos = sumActivoCorr + sumActivoNoCorr;
    const totalPasivos = sumPasivoCorr + sumPasivoNoCorr;
    const totalPasivoMasPatrimonio = totalPasivos + totalPatrimonioFinal;

    document.getElementById('bg-subtotal-activo-corr').textContent = this.formatCurrency(sumActivoCorr);
    document.getElementById('bg-subtotal-activo-nocorr').textContent = this.formatCurrency(sumActivoNoCorr);
    document.getElementById('bg-total-activo').textContent = this.formatCurrency(totalActivos);

    document.getElementById('bg-subtotal-pasivo-corr').textContent = this.formatCurrency(sumPasivoCorr);
    document.getElementById('bg-subtotal-pasivo-nocorr').textContent = this.formatCurrency(sumPasivoNoCorr);
    document.getElementById('bg-total-pasivo').textContent = this.formatCurrency(totalPasivos);

    document.getElementById('bg-total-patrimonio').textContent = this.formatCurrency(totalPatrimonioFinal);
    document.getElementById('bg-total-pasivo-patrimonio').textContent = this.formatCurrency(totalPasivoMasPatrimonio);

    const diff = Math.abs(totalActivos - totalPasivoMasPatrimonio);
    const bgStatusBadge = document.getElementById('bg-balance-status-badge');
    if (diff < 0.01) {
      bgStatusBadge.textContent = 'Balance Cuadrado: Activo = Pasivo + Patrimonio';
      bgStatusBadge.className = 'badge badge--success';
    } else {
      bgStatusBadge.textContent = `Descuadre detectado: ${this.formatCurrency(diff)}`;
      bgStatusBadge.className = 'badge badge--danger';
    }

    this.renderComprobacion(balances, utilidadNeta);
  }

  renderComprobacion(balances, utilidadNeta = 0) {
    const tbody = document.getElementById('comprobacion-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    let sumDebe = 0;
    let sumHaber = 0;
    let sumSaldoDeudor = 0;
    let sumSaldoAcreedor = 0;

    // Listar todas las cuentas del catálogo en orden estándar
    this.accounts.forEach((acc, index) => {
      const folio = index + 1;
      const b = balances[acc.code];
      const totalDebit = b ? b.totalDebit : 0;
      const totalCredit = b ? b.totalCredit : 0;

      const diff = totalDebit - totalCredit;
      const saldoDeudor = diff > 0 ? diff : 0;
      const saldoAcreedor = diff < 0 ? Math.abs(diff) : 0;

      sumDebe += totalDebit;
      sumHaber += totalCredit;
      sumSaldoDeudor += saldoDeudor;
      sumSaldoAcreedor += saldoAcreedor;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="u-fw-medium">${escapeHtml(acc.name)}</td>
        <td class="u-text-center u-mono u-text-muted">${folio}</td>
        <td class="u-text-right">${totalDebit > 0 ? this.formatCurrency(totalDebit) : ''}</td>
        <td class="u-text-right">${totalCredit > 0 ? this.formatCurrency(totalCredit) : ''}</td>
        <td class="u-text-right u-text-info">${saldoDeudor > 0 ? this.formatCurrency(saldoDeudor) : ''}</td>
        <td class="u-text-right u-text-success">${saldoAcreedor > 0 ? this.formatCurrency(saldoAcreedor) : ''}</td>
      `;
      tbody.appendChild(tr);
    });

    // Fila SUMAS
    const elSumDebe = document.getElementById('comp-sum-debe');
    const elSumHaber = document.getElementById('comp-sum-haber');
    const elSumDeudor = document.getElementById('comp-sum-deudor');
    const elSumAcreedor = document.getElementById('comp-sum-acreedor');

    if (elSumDebe) elSumDebe.textContent = this.formatCurrency(sumDebe);
    if (elSumHaber) elSumHaber.textContent = this.formatCurrency(sumHaber);
    if (elSumDeudor) elSumDeudor.textContent = this.formatCurrency(sumSaldoDeudor);
    if (elSumAcreedor) elSumAcreedor.textContent = this.formatCurrency(sumSaldoAcreedor);

    // Fila UTILIDAD DEL EJERCICIO
    const elUtilDeudor = document.getElementById('comp-utilidad-deudor');
    const elUtilAcreedor = document.getElementById('comp-utilidad-acreedor');
    if (elUtilDeudor && elUtilAcreedor) {
      if (utilidadNeta > 0) {
        elUtilDeudor.textContent = '-';
        elUtilAcreedor.textContent = this.formatCurrency(utilidadNeta);
      } else if (utilidadNeta < 0) {
        elUtilDeudor.textContent = this.formatCurrency(Math.abs(utilidadNeta));
        elUtilAcreedor.textContent = '-';
      } else {
        elUtilDeudor.textContent = '-';
        elUtilAcreedor.textContent = '-';
      }
    }

    // Fila TOTALES
    const elTotDebe = document.getElementById('comp-tot-debe');
    const elTotHaber = document.getElementById('comp-tot-haber');
    const elTotDeudor = document.getElementById('comp-tot-deudor');
    const elTotAcreedor = document.getElementById('comp-tot-acreedor');

    if (elTotDebe) elTotDebe.textContent = this.formatCurrency(sumDebe);
    if (elTotHaber) elTotHaber.textContent = this.formatCurrency(sumHaber);
    if (elTotDeudor) elTotDeudor.textContent = this.formatCurrency(sumSaldoDeudor);
    if (elTotAcreedor) elTotAcreedor.textContent = this.formatCurrency(sumSaldoAcreedor);

    // Estado del balance
    const badge = document.getElementById('comp-balance-status-badge');
    if (badge) {
      const diffMov = Math.abs(sumDebe - sumHaber);
      const diffSaldos = Math.abs(sumSaldoDeudor - sumSaldoAcreedor);
      if (diffMov < 0.01 && diffSaldos < 0.01) {
        badge.textContent = 'Balanza Cuadrada: Movimientos y Saldos';
        badge.className = 'badge badge--success';
      } else {
        badge.textContent = `Descuadre: Movimientos ${this.formatCurrency(diffMov)} | Saldos ${this.formatCurrency(diffSaldos)}`;
        badge.className = 'badge badge--danger';
      }
    }
  }

  createReportRow(name, amount) {
    const div = document.createElement('div');
    div.className = 'report__row';
    div.innerHTML = `
      <span>${escapeHtml(name)}</span>
      <strong>${this.formatCurrency(amount)}</strong>
    `;
    return div;
  }

  defaultAccountantData() {
    const curMonth = new Date().toISOString().slice(0, 7);
    const today = new Date().toISOString().split('T')[0];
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
      cobros: [
        { id: 'cob-1', empresa: 'Cliente Ejemplo C.A.', concepto: `Iguala Contable (${curMonth})`, monto: 150, fecha: today, pagado: false }
      ],
      contratos: [
        { id: 'con-1', empresa: 'Cliente Ejemplo C.A.', servicio: 'Contabilidad Mensual + Declaraciones IVA/ISLR', honorario: 150, vigencia: `${curMonth.slice(0, 4)}-12-31`, activo: true }
      ],
      reportesMes: [
        { id: 'rep-1', empresa: 'General / Cartera', tipo: 'Declaración IVA', periodo: curMonth, limite: today, entregado: false }
      ],
      recordatorios: [],
      contractTemplates: this.defaultContractTemplates()
    };
  }

  async loadAccountantData() {
    let loaded = null;
    if (window.electronAPI && window.electronAPI.getAccountantData) {
      loaded = await window.electronAPI.getAccountantData();
    }
    if (!loaded) {
      try {
        const raw = localStorage.getItem('contapp-accountant-data');
        if (raw) loaded = JSON.parse(raw);
      } catch {}
    }
    const def = this.defaultAccountantData();
    this.accountantData = {
      profile: { ...def.profile, ...(loaded && loaded.profile ? loaded.profile : {}) },
      iva: { ...def.iva, ...(loaded && loaded.iva ? loaded.iva : {}) },
      cobros: Array.isArray(loaded && loaded.cobros) ? loaded.cobros : def.cobros,
      contratos: Array.isArray(loaded && loaded.contratos) ? loaded.contratos : def.contratos,
      reportesMes: Array.isArray(loaded && loaded.reportesMes) ? loaded.reportesMes : def.reportesMes,
      recordatorios: Array.isArray(loaded && loaded.recordatorios) ? loaded.recordatorios : def.recordatorios,
      contractTemplates: (Array.isArray(loaded && loaded.contractTemplates) && loaded.contractTemplates.length > 0)
        ? loaded.contractTemplates
        : def.contractTemplates
    };
  }

  async persistAccountantData() {
    try {
      localStorage.setItem('contapp-accountant-data', JSON.stringify(this.accountantData));
    } catch {}
    if (window.electronAPI && window.electronAPI.saveAccountantData) {
      await window.electronAPI.saveAccountantData(this.accountantData);
    }
    this.updateHomeScreenBadges();
  }

  updateHomeScreenBadges() {
    const compBadge = document.getElementById('home-companies-badge');
    if (compBadge) {
      compBadge.textContent = `${this.companies.length} empresa${this.companies.length === 1 ? '' : 's'}`;
    }
    const dashBadge = document.getElementById('home-dashboard-badge');
    if (dashBadge && this.accountantData) {
      const pName = this.accountantData.profile.nombre || 'Perfil del Contador';
      dashBadge.textContent = pName;
    }
  }

  showScreen(screenName) {
    this.screenHome.classList.toggle('u-hidden', screenName !== 'home');
    this.screenCompanies.classList.toggle('u-hidden', screenName !== 'companies');
    this.screenDashboard.classList.toggle('u-hidden', screenName !== 'dashboard');
    if (this.screenFiscal) this.screenFiscal.classList.toggle('u-hidden', screenName !== 'fiscal');
    this.updateGlobalAiContextLabel();

    if (screenName === 'home') {
      if (this.titlebarTitle) this.titlebarTitle.textContent = 'ContApp · Sistema Contable Multi-Entidad';
      this.loadCompanies().then(() => this.updateHomeScreenBadges());
    } else if (screenName === 'companies') {
      if (!this.currentCompany) {
        this.openCompanyModal();
      } else if (this.titlebarTitle) {
        this.titlebarTitle.textContent = `ContApp · ${this.currentCompany.name} (${this.currentCompany.id})`;
      }
    } else if (screenName === 'dashboard') {
      if (this.titlebarTitle) {
        this.titlebarTitle.textContent = 'ContApp · Mi Dashboard (Perfil del Contador)';
      }
      this.loadCompanies().then(() => this.renderDashboard());
    } else if (screenName === 'fiscal') {
      if (this.titlebarTitle) {
        const suffix = this.currentCompany ? ` · ${this.currentCompany.name}` : ' · IVA Venezuela';
        this.titlebarTitle.textContent = `ContApp · Libros Compra / Venta${suffix}`;
      }
      this.loadCompanies().then(() => this.syncFiscalCompanySelector());
    }
  }

  bindDashboardAndNavigation() {
    const toggleTheme = () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch {}
    };
    const btnHomeTheme = document.getElementById('btn-home-theme');
    if (btnHomeTheme) btnHomeTheme.addEventListener('click', toggleTheme);
    const btnDashTheme = document.getElementById('btn-dash-theme');
    if (btnDashTheme) btnDashTheme.addEventListener('click', toggleTheme);
    const btnFiscalTheme = document.getElementById('btn-fiscal-theme');
    if (btnFiscalTheme) btnFiscalTheme.addEventListener('click', toggleTheme);

    // Cerrar modal de empresa
    const btnCloseCompModal = document.getElementById('btn-company-modal-close');
    if (btnCloseCompModal) {
      btnCloseCompModal.addEventListener('click', () => this.closeCompanyModal());
    }

    // Navegación entre pantallas principales
    document.getElementById('btn-enter-companies').addEventListener('click', () => this.showScreen('companies'));
    document.getElementById('btn-enter-dashboard').addEventListener('click', () => this.showScreen('dashboard'));
    const btnEnterFiscal = document.getElementById('btn-enter-fiscal');
    if (btnEnterFiscal) btnEnterFiscal.addEventListener('click', () => this.showScreen('fiscal'));
    document.getElementById('btn-go-dashboard').addEventListener('click', () => this.showScreen('dashboard'));
    document.getElementById('btn-go-companies').addEventListener('click', () => this.showScreen('companies'));
    document.getElementById('btn-go-home-from-companies').addEventListener('click', () => this.showScreen('home'));
    document.getElementById('btn-go-home-from-dashboard').addEventListener('click', () => this.showScreen('home'));
    const btnFiscalFromComp = document.getElementById('btn-go-fiscal-from-companies');
    if (btnFiscalFromComp) btnFiscalFromComp.addEventListener('click', () => this.showScreen('fiscal'));
    const btnFiscalFromDash = document.getElementById('btn-go-fiscal-from-dashboard');
    if (btnFiscalFromDash) btnFiscalFromDash.addEventListener('click', () => this.showScreen('fiscal'));
    const btnCompFromFiscal = document.getElementById('btn-go-companies-from-fiscal');
    if (btnCompFromFiscal) btnCompFromFiscal.addEventListener('click', () => this.showScreen('companies'));
    const btnDashFromFiscal = document.getElementById('btn-go-dashboard-from-fiscal');
    if (btnDashFromFiscal) btnDashFromFiscal.addEventListener('click', () => this.showScreen('dashboard'));
    const btnHomeFromFiscal = document.getElementById('btn-go-home-from-fiscal');
    if (btnHomeFromFiscal) btnHomeFromFiscal.addEventListener('click', () => this.showScreen('home'));
    const sidebarFiscal = document.getElementById('sidebar-fiscal');
    const btnToggleFiscal = document.getElementById('btn-toggle-sidebar-fiscal');
    if (btnToggleFiscal && sidebarFiscal) {
      btnToggleFiscal.addEventListener('click', () => sidebarFiscal.classList.toggle('is-collapsed'));
    }

    // Sidebar de Mi Dashboard
    const sidebarDash = document.getElementById('sidebar-dashboard');
    const btnToggleDash = document.getElementById('btn-toggle-sidebar-dash');
    if (btnToggleDash && sidebarDash) {
      btnToggleDash.addEventListener('click', () => {
        sidebarDash.classList.toggle('is-collapsed');
      });
    }

    // Tabs dentro de Mi Dashboard
    const switchDashTab = (viewId) => {
      this.dashTabs.forEach(t => t.classList.toggle('is-active', t.dataset.dashView === viewId));
      this.dashViews.forEach(v => v.classList.toggle('is-active', v.id === viewId));
      const activeView = document.getElementById(viewId);
      const topbarTitle = document.getElementById('dash-topbar-title');
      if (activeView && topbarTitle) {
        topbarTitle.textContent = activeView.dataset.title || 'Mi Dashboard';
      }
      this.updateGlobalAiContextLabel();
    };

    this.dashTabs.forEach(tab => {
      tab.addEventListener('click', () => switchDashTab(tab.dataset.dashView));
    });

    document.querySelectorAll('[data-dash-jump]').forEach(btn => {
      btn.addEventListener('click', () => switchDashTab(btn.dataset.dashJump));
    });

    // Selector de empresa en Resumen General de Mi Dashboard
    const dashCompSel = document.getElementById('dash-company-selector');
    if (dashCompSel) {
      dashCompSel.addEventListener('change', () => this.renderDashboardSelectedCompany());
    }

    const btnOpenSelectedComp = document.getElementById('btn-dash-open-selected-company');
    if (btnOpenSelectedComp) {
      btnOpenSelectedComp.addEventListener('click', async () => {
        const compId = dashCompSel ? dashCompSel.value : '';
        const comp = this.companies.find(c => c.id === compId);
        if (!comp) {
          this.showScreen('companies');
          return;
        }
        await this.selectCompany(comp);
        this.showScreen('companies');
      });
    }

    // Formulario: Cobros
    const cobroFecha = document.getElementById('cobro-fecha');
    if (cobroFecha) cobroFecha.value = new Date().toISOString().split('T')[0];

    document.getElementById('btn-add-cobro').addEventListener('click', async () => {
      const empresa = document.getElementById('cobro-empresa').value.trim();
      const concepto = document.getElementById('cobro-concepto').value.trim();
      const monto = parseFloat(document.getElementById('cobro-monto').value) || 0;
      const fecha = document.getElementById('cobro-fecha').value;
      if (!empresa || !concepto || monto <= 0) {
        alert('Complete empresa, concepto y un monto válido mayor a 0.');
        return;
      }
      this.accountantData.cobros.unshift({
        id: 'cob-' + Date.now(),
        empresa,
        concepto,
        monto,
        fecha: fecha || new Date().toISOString().split('T')[0],
        pagado: false
      });
      document.getElementById('cobro-empresa').value = '';
      document.getElementById('cobro-concepto').value = '';
      document.getElementById('cobro-monto').value = '';
      await this.persistAccountantData();
      this.renderDashboard();
    });

    // Formulario: Contratos
    const contratoFin = document.getElementById('contrato-fin');
    if (contratoFin) contratoFin.value = `${new Date().getFullYear()}-12-31`;

    document.getElementById('btn-add-contrato').addEventListener('click', async () => {
      const empresa = document.getElementById('contrato-empresa').value.trim();
      const servicio = document.getElementById('contrato-servicio').value.trim();
      const honorario = parseFloat(document.getElementById('contrato-honorario').value) || 0;
      const vigencia = document.getElementById('contrato-fin').value;
      if (!empresa || !servicio || honorario <= 0) {
        alert('Complete empresa, plan/servicio y honorario mensual.');
        return;
      }
      this.accountantData.contratos.unshift({
        id: 'con-' + Date.now(),
        empresa,
        servicio,
        honorario,
        vigencia: vigencia || `${new Date().getFullYear()}-12-31`,
        activo: true
      });
      document.getElementById('contrato-empresa').value = '';
      document.getElementById('contrato-servicio').value = '';
      document.getElementById('contrato-honorario').value = '';
      await this.persistAccountantData();
      this.renderDashboard();
    });

    // Formulario: Reportes del Mes
    const repPeriodo = document.getElementById('rep-periodo');
    if (repPeriodo) repPeriodo.value = new Date().toISOString().slice(0, 7);
    const repLimite = document.getElementById('rep-limite');
    if (repLimite) repLimite.value = new Date().toISOString().split('T')[0];

    document.getElementById('btn-add-reporte-mes').addEventListener('click', async () => {
      const empresa = document.getElementById('rep-empresa').value.trim();
      const tipo = document.getElementById('rep-tipo').value;
      const periodo = document.getElementById('rep-periodo').value;
      const limite = document.getElementById('rep-limite').value;
      if (!empresa) {
        alert('Indique la empresa para el reporte del mes.');
        return;
      }
      this.accountantData.reportesMes.unshift({
        id: 'rep-' + Date.now(),
        empresa,
        tipo,
        periodo: periodo || new Date().toISOString().slice(0, 7),
        limite: limite || new Date().toISOString().split('T')[0],
        entregado: false
      });
      document.getElementById('rep-empresa').value = '';
      await this.persistAccountantData();
      this.renderDashboard();
    });

    // Configuración del IVA y calculadora
    const calcInput = document.getElementById('calc-base-amount');
    if (calcInput) {
      calcInput.addEventListener('input', () => this.renderIvaCalculator());
    }
    document.getElementById('btn-save-iva').addEventListener('click', async () => {
      this.accountantData.iva = {
        general: parseFloat(document.getElementById('iva-general').value) || 0,
        reducida: parseFloat(document.getElementById('iva-reducida').value) || 0,
        adicional: parseFloat(document.getElementById('iva-adicional').value) || 0,
        retencion: parseFloat(document.getElementById('iva-retencion').value) || 0,
        igtf: parseFloat(document.getElementById('iva-igtf').value) || 0,
        diaDeclaracion: parseInt(document.getElementById('iva-dia-declaracion').value, 10) || 15
      };
      await this.persistAccountantData();
      this.renderDashboard();
      const badge = document.getElementById('iva-saved-badge');
      if (badge) {
        badge.textContent = 'Guardado ✓';
        badge.className = 'badge badge--success';
      }
    });

    // Guardar Perfil del Contador
    document.getElementById('btn-save-perfil').addEventListener('click', async () => {
      this.accountantData.profile = {
        nombre: document.getElementById('perfil-nombre').value.trim() || 'Contador Público',
        cpc: document.getElementById('perfil-cpc').value.trim() || 'Sin definir',
        rif: document.getElementById('perfil-rif').value.trim().toUpperCase(),
        firma: document.getElementById('perfil-firma').value.trim(),
        correo: document.getElementById('perfil-correo').value.trim(),
        telefono: document.getElementById('perfil-telefono').value.trim(),
        especialidad: document.getElementById('perfil-especialidad').value.trim(),
        tarifa: parseFloat(document.getElementById('perfil-tarifa').value) || 0
      };
      await this.persistAccountantData();
      this.renderDashboard();
      const badge = document.getElementById('perfil-saved-badge');
      if (badge) {
        badge.textContent = 'Perfil Guardado ✓';
      }
    });
  }

  renderDashboard() {
    if (!this.accountantData) return;
    const { profile, iva, cobros, contratos, reportesMes } = this.accountantData;

    // Sidebar y badges
    document.getElementById('dash-sidebar-name').textContent = profile.nombre || 'Contador Público';
    document.getElementById('dash-sidebar-cpc').textContent = `CPC: ${profile.cpc || 'Sin definir'}`;
    document.getElementById('dash-iva-badge').textContent = `IVA: ${iva.general}% · Ret: ${iva.retencion}%`;

    // KPIs de Ganado
    const totalGanado = cobros.filter(c => c.pagado).reduce((s, c) => s + (Number(c.monto) || 0), 0);
    const totalPendiente = cobros.filter(c => !c.pagado).reduce((s, c) => s + (Number(c.monto) || 0), 0);
    const totalContratosMes = contratos.filter(c => c.activo).reduce((s, c) => s + (Number(c.honorario) || 0), 0);

    document.getElementById('dash-kpi-ganado').textContent = this.formatCurrency(totalGanado);
    document.getElementById('dash-kpi-pendiente').textContent = this.formatCurrency(totalPendiente);
    document.getElementById('dash-kpi-contratos').textContent = this.formatCurrency(totalContratosMes);
    document.getElementById('dash-kpi-empresas').textContent = String(this.companies.length);

    // Poblar selector de empresa en Resumen General
    const sel = document.getElementById('dash-company-selector');
    if (sel) {
      const prev = sel.value || (this.currentCompany ? this.currentCompany.id : '');
      if (this.companies.length === 0) {
        sel.innerHTML = '<option value="">Sin empresas registradas</option>';
      } else {
        sel.innerHTML = this.companies.map(c =>
          `<option value="${escapeHtml(c.id)}">[${escapeHtml(c.id)}] ${escapeHtml(c.name)}</option>`
        ).join('');
        if (this.companies.some(c => c.id === prev)) {
          sel.value = prev;
        }
      }
      this.renderDashboardSelectedCompany();
    }

    // Tabla: Empresas gestionadas y sus periodos
    this.renderDashboardCompaniesPeriods();

    // Tablas y vistas secundarias
    this.renderDashboardCobros();
    this.renderDashboardContratos();
    this.renderContractGeneratorControls();
    this.renderDashboardReportesMes();
    this.renderDashboardIvaForm();
    this.renderDashboardPerfilForm();
    this.renderDashboardReminders();
  }

  async renderDashboardSelectedCompany() {
    const sel = document.getElementById('dash-company-selector');
    const compId = sel ? sel.value : '';
    const comp = this.companies.find(c => c.id === compId);

    const setEl = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    if (!comp) {
      setEl('dash-comp-activos', '$0.00');
      setEl('dash-comp-pasivos', '$0.00');
      setEl('dash-comp-patrimonio', '$0.00');
      setEl('dash-comp-utilidad', '$0.00');
      setEl('dash-comp-rif', 'Sin seleccionar');
      setEl('dash-comp-periodo', '-');
      setEl('dash-comp-asientos', '0 asientos');
      setEl('dash-comp-excel', 'Sin archivo');
      return;
    }

    let entries = [];
    let accounts = JSON.parse(JSON.stringify(CHART_OF_ACCOUNTS));
    let fileName = comp.latestExcel ? comp.latestExcel.fileName : 'Sin archivo Excel';

    if (window.electronAPI) {
      const res = await window.electronAPI.loadCompanyExcel(comp);
      if (res && res.exists) {
        entries = res.entries || [];
        if (res.accounts && res.accounts.length > 0) accounts = res.accounts;
        if (res.fileName) fileName = res.fileName;
      }
    }

    const map = {};
    accounts.forEach(a => {
      map[a.code] = { type: a.type, debit: 0, credit: 0 };
    });
    entries.forEach(e => (e.lines || []).forEach(l => {
      let acc = map[l.code];
      if (!acc) {
        const found = accounts.find(a => a.name === l.name);
        if (found) acc = map[found.code];
      }
      if (acc) {
        acc.debit += Number(l.debit) || 0;
        acc.credit += Number(l.credit) || 0;
      }
    }));

    let activos = 0, pasivos = 0, patrimonio = 0, ingresos = 0, gastos = 0;
    Object.values(map).forEach(b => {
      const net = (b.type === 'ACTIVO' || b.type === 'GASTO') ? (b.debit - b.credit) : (b.credit - b.debit);
      if (b.type === 'ACTIVO') activos += net;
      if (b.type === 'PASIVO') pasivos += net;
      if (b.type === 'PATRIMONIO') patrimonio += net;
      if (b.type === 'INGRESO') ingresos += net;
      if (b.type === 'GASTO') gastos += net;
    });
    const utilidad = ingresos - gastos;

    setEl('dash-comp-activos', this.formatCurrency(activos));
    setEl('dash-comp-pasivos', this.formatCurrency(pasivos));
    setEl('dash-comp-patrimonio', this.formatCurrency(patrimonio + utilidad));
    setEl('dash-comp-utilidad', this.formatCurrency(utilidad));
    setEl('dash-comp-rif', comp.id);
    setEl('dash-comp-periodo', comp.period || new Date().toISOString().slice(0, 7));
    setEl('dash-comp-asientos', `${entries.length} asiento${entries.length === 1 ? '' : 's'}`);
    setEl('dash-comp-excel', fileName);
  }

  renderDashboardCompaniesPeriods() {
    const tbody = document.getElementById('dash-companies-periods-body');
    const badge = document.getElementById('dash-companies-count-badge');
    if (badge) badge.textContent = `${this.companies.length} empresa${this.companies.length === 1 ? '' : 's'}`;
    if (!tbody) return;
    tbody.innerHTML = '';

    if (this.companies.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="empty-state">No hay empresas registradas. Entra al módulo Empresas para registrar la primera.</td></tr>';
      return;
    }

    const defaultPeriod = new Date().toISOString().slice(0, 7);
    this.companies.forEach(comp => {
      const tr = document.createElement('tr');
      const curPeriod = comp.period || defaultPeriod;
      const excelText = comp.hasExcel && comp.latestExcel
        ? `${escapeHtml(comp.latestExcel.fileName)} (${comp.excelCount})`
        : 'Sin archivo .xlsx';

      tr.innerHTML = `
        <td class="u-mono u-text-primary">${escapeHtml(comp.id)}</td>
        <td class="u-fw-medium">${escapeHtml(comp.name)}</td>
        <td>
          <input type="month" class="form-control" value="${escapeHtml(curPeriod)}" aria-label="Periodo contable" />
        </td>
        <td class="u-text-muted">${excelText}</td>
        <td class="u-text-center">
          <button type="button" class="btn btn--primary btn--sm" data-open-comp="${escapeHtml(comp.id)}">Contabilidad</button>
        </td>
      `;

      tr.querySelector('input[type="month"]').addEventListener('change', async (e) => {
        const newPeriod = e.target.value;
        comp.period = newPeriod;
        if (window.electronAPI && window.electronAPI.updateCompanyPeriod) {
          this.companies = await window.electronAPI.updateCompanyPeriod({ companyId: comp.id, period: newPeriod });
        }
        this.renderDashboardSelectedCompany();
      });

      tr.querySelector('[data-open-comp]').addEventListener('click', async () => {
        await this.selectCompany(comp);
        this.showScreen('companies');
      });

      tbody.appendChild(tr);
    });
  }

  renderDashboardCobros() {
    const cobros = this.accountantData.cobros || [];
    const badge = document.getElementById('cobros-count-badge');
    if (badge) badge.textContent = `${cobros.length} registro${cobros.length === 1 ? '' : 's'}`;

    // Mini vista en Resumen
    const mini = document.getElementById('dash-upcoming-payments-mini');
    if (mini) {
      const pending = cobros.filter(c => !c.pagado).slice(0, 4);
      if (pending.length === 0) {
        mini.innerHTML = '<div class="empty-state">No tienes cobros pendientes por recibir.</div>';
      } else {
        mini.innerHTML = `<div class="report">${pending.map(c => `
          <div class="report__row">
            <span><strong>${escapeHtml(c.empresa)}</strong> &bull; ${escapeHtml(c.concepto)} (${escapeHtml(c.fecha)})</span>
            <strong class="u-text-warning">${this.formatCurrency(c.monto)}</strong>
          </div>
        `).join('')}</div>`;
      }
    }

    const tbody = document.getElementById('cobros-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (cobros.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="empty-state">Sin cobros registrados.</td></tr>';
      return;
    }

    cobros.forEach(c => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="u-fw-medium">${escapeHtml(c.empresa)}</td>
        <td>${escapeHtml(c.concepto)}</td>
        <td class="u-mono">${escapeHtml(c.fecha)}</td>
        <td class="u-text-right u-fw-medium">${this.formatCurrency(c.monto)}</td>
        <td class="u-text-center">
          <span class="badge ${c.pagado ? 'badge--success' : 'badge--warning'}">${c.pagado ? 'Cobrado' : 'Pendiente'}</span>
        </td>
        <td class="u-text-center">
          <button type="button" class="btn btn--secondary btn--sm" data-act="toggle">${c.pagado ? 'Marcar Pendiente' : 'Marcar Cobrado'}</button>
          <button type="button" class="btn btn--danger btn--sm" data-act="del">✕</button>
        </td>
      `;

      tr.querySelector('[data-act="toggle"]').addEventListener('click', async () => {
        c.pagado = !c.pagado;
        await this.persistAccountantData();
        this.renderDashboard();
      });
      tr.querySelector('[data-act="del"]').addEventListener('click', async () => {
        this.accountantData.cobros = this.accountantData.cobros.filter(x => x.id !== c.id);
        await this.persistAccountantData();
        this.renderDashboard();
      });

      tbody.appendChild(tr);
    });
  }

  renderDashboardContratos() {
    const contratos = this.accountantData.contratos || [];
    const badge = document.getElementById('contratos-count-badge');
    if (badge) badge.textContent = `${contratos.length} contrato${contratos.length === 1 ? '' : 's'}`;

    const tbody = document.getElementById('contratos-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (contratos.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No hay contratos registrados.</td></tr>';
      return;
    }

    contratos.forEach(con => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="u-fw-medium">${escapeHtml(con.empresa)}</td>
        <td>${escapeHtml(con.servicio)}</td>
        <td class="u-text-right u-text-primary u-fw-medium">${this.formatCurrency(con.honorario)}</td>
        <td class="u-mono">${escapeHtml(con.vigencia)}</td>
        <td class="u-text-center">
          <span class="badge ${con.activo ? 'badge--success' : 'badge--danger'}">${con.activo ? 'Activo' : 'Inactivo'}</span>
        </td>
        <td class="u-text-center">
          <button type="button" class="btn btn--secondary btn--sm" data-act="doc" title="Abrir en Generador de Contratos">PDF</button>
          <button type="button" class="btn btn--primary btn--sm" data-act="bill" title="Generar cobro del mes">+ Cobro</button>
          <button type="button" class="btn btn--secondary btn--sm" data-act="toggle">${con.activo ? 'Pausar' : 'Activar'}</button>
          <button type="button" class="btn btn--danger btn--sm" data-act="del">✕</button>
        </td>
      `;

      tr.querySelector('[data-act="doc"]').addEventListener('click', () => {
        this.openContractInGenerator(con);
      });

      tr.querySelector('[data-act="bill"]').addEventListener('click', async () => {
        const mes = new Date().toISOString().slice(0, 7);
        this.accountantData.cobros.unshift({
          id: 'cob-' + Date.now(),
          empresa: con.empresa,
          concepto: `${con.servicio} (${mes})`,
          monto: con.honorario,
          fecha: new Date().toISOString().split('T')[0],
          pagado: false
        });
        await this.persistAccountantData();
        this.renderDashboard();
      });

      tr.querySelector('[data-act="toggle"]').addEventListener('click', async () => {
        con.activo = !con.activo;
        await this.persistAccountantData();
        this.renderDashboard();
      });

      tr.querySelector('[data-act="del"]').addEventListener('click', async () => {
        this.accountantData.contratos = this.accountantData.contratos.filter(x => x.id !== con.id);
        await this.persistAccountantData();
        this.renderDashboard();
      });

      tbody.appendChild(tr);
    });
  }

  defaultContractTemplates() {
    return [
      {
        id: 'tpl-servicios-contables',
        name: 'Contrato de Servicios Contables',
        html: [
          '<h1 class="doc-align-center">CONTRATO DE PRESTACIÓN DE SERVICIOS CONTABLES</h1>',
          '<p class="doc-align-right">Fecha: {{fecha.hoy}}</p>',
          '<hr>',
          '<p class="doc-align-justify">Entre <strong>{{perfil.nombre}}</strong>, Contador Público Colegiado bajo el número <strong>{{perfil.cpc}}</strong>, RIF <strong>{{perfil.rif}}</strong>, en representación de <strong>{{perfil.firma}}</strong>, correo electrónico {{perfil.correo}}, teléfono {{perfil.telefono}} (en adelante <strong>EL CONTADOR</strong>); y por la otra parte la entidad <strong>{{empresa.nombre}}</strong>, identificada con el RIF <strong>{{empresa.rif}}</strong> (en adelante <strong>EL CLIENTE</strong>), se conviene en celebrar el presente contrato bajo las siguientes cláusulas:</p>',
          '<h2>PRIMERA · OBJETO DEL CONTRATO</h2>',
          '<p class="doc-align-justify">EL CONTADOR se obliga a prestar a EL CLIENTE los servicios profesionales de: <strong>{{contrato.servicio}}</strong>, con especialidad en {{perfil.especialidad}}, correspondientes al periodo contable <strong>{{empresa.periodo}}</strong> y sucesivos.</p>',
          '<h2>SEGUNDA · HONORARIOS Y FORMA DE PAGO</h2>',
          '<p class="doc-align-justify">Como contraprestación por los servicios prestados, EL CLIENTE pagará mensualmente a EL CONTADOR la cantidad de <strong>{{contrato.honorario}}</strong> dentro de los primeros cinco (5) días hábiles de cada mes ({{fecha.mes_actual}} en curso).</p>',
          '<h2>TERCERA · OBLIGACIONES DE LAS PARTES</h2>',
          '<ul>',
          '<li>EL CLIENTE entregará oportunamente facturas, estados de cuenta y soportes contables.</li>',
          '<li>EL CONTADOR mantendrá estricta confidencialidad sobre la información financiera y fiscal.</li>',
          '<li>Los informes y libros se entregarán en formato digital (Excel / PDF) al cierre de cada periodo.</li>',
          '</ul>',
          '<h2>CUARTA · VIGENCIA</h2>',
          '<p class="doc-align-justify">El presente contrato permanecerá vigente hasta el <strong>{{contrato.vigencia}}</strong>, pudiendo renovarse de mutuo acuerdo por escrito.</p>',
          '<hr>',
          '<p class="doc-align-center"><strong>Por EL CONTADOR</strong> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>Por EL CLIENTE</strong></p>',
          '<p class="doc-align-center">{{perfil.nombre}} ({{perfil.cpc}}) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {{empresa.nombre}} ({{empresa.rif}})</p>'
        ].join('')
      },
      {
        id: 'tpl-asesoria-tributaria',
        name: 'Asesoría Tributaria (IVA / ISLR)',
        html: [
          '<h1 class="doc-align-center">CONTRATO DE ASESORÍA TRIBUTARIA Y CUMPLIMIENTO FISCAL</h1>',
          '<p class="doc-align-right">Emitido el: {{fecha.hoy}}</p>',
          '<hr>',
          '<p class="doc-align-justify">Reunidos <strong>{{perfil.nombre}}</strong> ({{perfil.cpc}} · {{perfil.firma}}), RIF {{perfil.rif}}, y la empresa <strong>{{empresa.nombre}}</strong>, RIF <strong>{{empresa.rif}}</strong>, acuerdan el servicio tributario para el periodo <strong>{{empresa.periodo}}</strong>.</p>',
          '<h2>ALCANCE DEL SERVICIO</h2>',
          '<ol>',
          '<li>Revisión y elaboración de libros fiscales de compra y venta.</li>',
          '<li>Cálculo y presentación mensual de declaraciones de IVA y retenciones.</li>',
          '<li>Asesoramiento permanente en materia fiscal ({{contrato.servicio}}).</li>',
          '</ol>',
          '<h2>HONORARIOS Y VIGENCIA</h2>',
          '<p class="doc-align-justify">El honorario mensual acordado es de <strong>{{contrato.honorario}}</strong>, vigente hasta el <strong>{{contrato.vigencia}}</strong>.</p>',
          '<hr>',
          '<p class="doc-align-center">Contacto: {{perfil.correo}} · {{perfil.telefono}}</p>'
        ].join('')
      },
      {
        id: 'tpl-carta-compromiso',
        name: 'Carta de Compromiso Profesional',
        html: [
          '<h1 class="doc-align-center">CARTA DE COMPROMISO PROFESIONAL</h1>',
          '<p class="doc-align-right">{{fecha.hoy}}</p>',
          '<p>Señores:<br><strong>{{empresa.nombre}}</strong><br>RIF: {{empresa.rif}}</p>',
          '<p class="doc-align-justify">Por medio de la presente confirmamos la aceptación y términos del encargo profesional correspondiente a <strong>{{contrato.servicio}}</strong> para el periodo <strong>{{empresa.periodo}}</strong>.</p>',
          '<p class="doc-align-justify">Los honorarios mensuales ascienden a <strong>{{contrato.honorario}}</strong> (tarifa base de referencia: {{perfil.tarifa}}), con vigencia hasta el <strong>{{contrato.vigencia}}</strong>.</p>',
          '<p>Atentamente,</p>',
          '<p><strong>{{perfil.nombre}}</strong><br>{{perfil.cpc}} · {{perfil.firma}}<br>{{perfil.correo}} · {{perfil.telefono}}</p>'
        ].join('')
      }
    ];
  }

  sanitizeDocHtml(rawHtml) {
    const allowedTags = new Set([
      'P', 'DIV', 'BR', 'H1', 'H2', 'H3', 'H4', 'STRONG', 'B', 'EM', 'I', 'U', 'S',
      'STRIKE', 'UL', 'OL', 'LI', 'SPAN', 'BLOCKQUOTE', 'HR', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD'
    ]);
    const allowedClasses = new Set([
      'doc-align-left', 'doc-align-center', 'doc-align-right', 'doc-align-justify', 'doc-var'
    ]);
    const parser = new DOMParser();
    const parsed = parser.parseFromString(`<div>${String(rawHtml || '')}</div>`, 'text/html');
    const root = parsed.body.firstChild;

    const cleanNode = (node) => {
      [...node.childNodes].forEach(child => {
        if (child.nodeType === Node.TEXT_NODE) return;
        if (child.nodeType !== Node.ELEMENT_NODE) {
          child.remove();
          return;
        }
        if (!allowedTags.has(child.tagName)) {
          if (child.tagName === 'SCRIPT' || child.tagName === 'STYLE') {
            child.remove();
            return;
          }
          const frag = parsed.createDocumentFragment();
          while (child.firstChild) frag.appendChild(child.firstChild);
          child.replaceWith(frag);
          cleanNode(node);
          return;
        }
        [...child.attributes].forEach(attr => {
          const name = attr.name.toLowerCase();
          if (name === 'class') {
            const safeCls = attr.value.split(/\s+/).filter(c => allowedClasses.has(c)).join(' ');
            if (safeCls) child.setAttribute('class', safeCls);
            else child.removeAttribute('class');
          } else if (name === 'contenteditable' && child.classList.contains('doc-var')) {
            child.setAttribute('contenteditable', 'false');
          } else {
            child.removeAttribute(attr.name);
          }
        });
        cleanNode(child);
      });
    };
    cleanNode(root);
    return root.innerHTML;
  }

  bindContractGenerator() {
    if (!this.docEditor) return;

    const saveSelection = () => {
      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0) return;
      const range = sel.getRangeAt(0);
      if (this.docEditor.contains(range.commonAncestorContainer)) {
        this.docSavedRange = range.cloneRange();
      }
    };
    this.docEditor.addEventListener('mouseup', saveSelection);
    this.docEditor.addEventListener('keyup', saveSelection);
    this.docEditor.addEventListener('input', () => {
      if (!this.docPreviewMode) {
        this.docDraftHtml = this.docEditor.innerHTML;
      }
    });

    if (this.docTemplateSelect) {
      this.docTemplateSelect.addEventListener('change', () => {
        const tpl = (this.accountantData.contractTemplates || []).find(t => t.id === this.docTemplateSelect.value);
        if (!tpl) return;
        this.docActiveTplId = tpl.id;
        this.docDraftHtml = tpl.html;
        if (this.docTemplateName) this.docTemplateName.value = tpl.name;
        this.setDocPreviewMode(false);
      });
    }

    if (this.docCompanySelect) {
      this.docCompanySelect.addEventListener('change', () => {
        if (this.docPreviewMode) this.refreshDocPreview();
      });
    }

    if (this.docContractSelect) {
      this.docContractSelect.addEventListener('change', () => {
        const con = (this.accountantData.contratos || []).find(c => c.id === this.docContractSelect.value);
        if (con && this.docCompanySelect) {
          const match = this.companies.find(c => c.name.toLowerCase() === String(con.empresa || '').toLowerCase());
          if (match) this.docCompanySelect.value = match.id;
        }
        if (this.docPreviewMode) this.refreshDocPreview();
      });
    }

    if (this.btnDocTogglePreview) {
      this.btnDocTogglePreview.addEventListener('click', () => {
        this.setDocPreviewMode(!this.docPreviewMode);
      });
    }

    if (this.docBlockFormat) {
      this.docBlockFormat.addEventListener('change', () => {
        if (this.docPreviewMode) return;
        this.docEditor.focus();
        this.restoreDocSelection();
        document.execCommand('formatBlock', false, this.docBlockFormat.value);
        this.docDraftHtml = this.docEditor.innerHTML;
      });
    }

    if (this.docToolbar) {
      this.docToolbar.querySelectorAll('[data-doc-cmd]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (this.docPreviewMode) return;
          this.docEditor.focus();
          this.restoreDocSelection();
          document.execCommand(btn.dataset.docCmd, false, null);
          this.docDraftHtml = this.docEditor.innerHTML;
          saveSelection();
        });
      });

      this.docToolbar.querySelectorAll('[data-doc-align]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (this.docPreviewMode) return;
          this.applyDocAlignment(btn.dataset.docAlign);
        });
      });
    }

    if (this.btnDocInsertVar) {
      this.btnDocInsertVar.addEventListener('click', () => {
        if (this.docPreviewMode) {
          this.setDocPreviewMode(false);
        }
        const token = this.docVariableSelect ? this.docVariableSelect.value : '';
        if (!token) return;
        this.insertDocVariable(token);
      });
    }

    if (this.btnDocSaveTpl) {
      this.btnDocSaveTpl.addEventListener('click', async () => {
        const templates = this.accountantData.contractTemplates || [];
        const name = (this.docTemplateName.value || '').trim();
        if (!name) {
          alert('Ingresa un nombre para la plantilla.');
          return;
        }
        const html = this.sanitizeDocHtml(this.docPreviewMode ? this.docDraftHtml : this.docEditor.innerHTML);
        const existing = templates.find(t => t.id === this.docActiveTplId);
        if (existing) {
          existing.name = name;
          existing.html = html;
        } else {
          const newTpl = { id: 'tpl-' + Date.now(), name, html };
          templates.push(newTpl);
          this.docActiveTplId = newTpl.id;
        }
        this.accountantData.contractTemplates = templates;
        await this.persistAccountantData();
        this.renderContractGeneratorControls();
      });
    }

    if (this.btnDocNewTpl) {
      this.btnDocNewTpl.addEventListener('click', async () => {
        const name = (this.docTemplateName.value || '').trim();
        if (!name) {
          alert('Escribe un nombre para la nueva plantilla.');
          return;
        }
        const html = this.sanitizeDocHtml(this.docPreviewMode ? this.docDraftHtml : this.docEditor.innerHTML);
        const newTpl = { id: 'tpl-' + Date.now(), name, html };
        this.accountantData.contractTemplates = [...(this.accountantData.contractTemplates || []), newTpl];
        this.docActiveTplId = newTpl.id;
        await this.persistAccountantData();
        this.renderContractGeneratorControls();
      });
    }

    if (this.btnDocDeleteTpl) {
      this.btnDocDeleteTpl.addEventListener('click', async () => {
        const templates = this.accountantData.contractTemplates || [];
        if (templates.length <= 1) {
          alert('Debe permanecer al menos una plantilla disponible.');
          return;
        }
        const target = templates.find(t => t.id === this.docActiveTplId);
        if (!target) return;
        if (!confirm(`¿Eliminar la plantilla "${target.name}"?`)) return;
        this.accountantData.contractTemplates = templates.filter(t => t.id !== target.id);
        this.docActiveTplId = this.accountantData.contractTemplates[0].id;
        this.docDraftHtml = this.accountantData.contractTemplates[0].html;
        await this.persistAccountantData();
        this.setDocPreviewMode(false);
        this.renderContractGeneratorControls();
      });
    }

    if (this.btnDocExportPdf) {
      this.btnDocExportPdf.addEventListener('click', () => this.exportContractPdf());
    }
  }

  restoreDocSelection() {
    if (!this.docSavedRange) return;
    const sel = window.getSelection();
    if (!sel) return;
    sel.removeAllRanges();
    sel.addRange(this.docSavedRange);
  }

  applyDocAlignment(align) {
    const allowed = ['left', 'center', 'right', 'justify'];
    if (!allowed.includes(align)) return;
    this.docEditor.focus();
    this.restoreDocSelection();
    const sel = window.getSelection();
    let node = sel && sel.rangeCount > 0 ? sel.getRangeAt(0).startContainer : null;
    if (node && node.nodeType === Node.TEXT_NODE) node = node.parentElement;
    const blockTags = new Set(['P', 'DIV', 'H1', 'H2', 'H3', 'H4', 'LI', 'BLOCKQUOTE']);
    while (node && node !== this.docEditor && !blockTags.has(node.tagName)) {
      node = node.parentElement;
    }
    if (!node || node === this.docEditor) {
      node = this.docEditor.firstElementChild;
    }
    if (node && node !== this.docEditor) {
      allowed.forEach(a => node.classList.remove(`doc-align-${a}`));
      node.classList.add(`doc-align-${align}`);
      this.docDraftHtml = this.docEditor.innerHTML;
    }
  }

  insertDocVariable(token) {
    this.docEditor.focus();
    this.restoreDocSelection();
    const sel = window.getSelection();
    const span = document.createElement('span');
    span.className = 'doc-var';
    span.setAttribute('contenteditable', 'false');
    span.textContent = token;
    const space = document.createTextNode(' ');

    if (sel && sel.rangeCount > 0 && this.docEditor.contains(sel.getRangeAt(0).commonAncestorContainer)) {
      const range = sel.getRangeAt(0);
      range.deleteContents();
      range.insertNode(space);
      range.insertNode(span);
      range.setStartAfter(space);
      range.collapse(true);
      sel.removeAllRanges();
      sel.addRange(range);
      this.docSavedRange = range.cloneRange();
    } else {
      const p = document.createElement('p');
      p.appendChild(span);
      p.appendChild(space);
      this.docEditor.appendChild(p);
    }
    this.docDraftHtml = this.docEditor.innerHTML;
  }

  getContractVariablesMap() {
    const profile = (this.accountantData && this.accountantData.profile) || {};
    const compId = this.docCompanySelect ? this.docCompanySelect.value : '';
    const company = this.companies.find(c => c.id === compId) || null;
    const conId = this.docContractSelect ? this.docContractSelect.value : '';
    const contract = (this.accountantData.contratos || []).find(c => c.id === conId) || null;
    const now = new Date();
    const todayLong = now.toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' });
    const monthLong = now.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
    const defaultPeriod = now.toISOString().slice(0, 7);

    return {
      'empresa.nombre': company ? company.name : (contract ? contract.empresa : '[Empresa]'),
      'empresa.rif': company ? company.id : '[RIF Empresa]',
      'empresa.periodo': company ? (company.period || defaultPeriod) : defaultPeriod,
      'perfil.nombre': profile.nombre || '[Nombre del Contador]',
      'perfil.cpc': profile.cpc || '[N° CPC]',
      'perfil.rif': profile.rif || '[RIF Personal]',
      'perfil.firma': profile.firma || '[Firma / Despacho]',
      'perfil.correo': profile.correo || '[Correo]',
      'perfil.telefono': profile.telefono || '[Teléfono]',
      'perfil.especialidad': profile.especialidad || '[Especialidad]',
      'perfil.tarifa': this.formatCurrency(profile.tarifa || 0),
      'contrato.servicio': contract ? contract.servicio : '[Servicio contratado]',
      'contrato.honorario': contract ? this.formatCurrency(contract.honorario || 0) : this.formatCurrency(profile.tarifa || 0),
      'contrato.vigencia': contract ? contract.vigencia : `${now.getFullYear()}-12-31`,
      'fecha.hoy': todayLong,
      'fecha.mes_actual': monthLong
    };
  }

  resolveTemplateHtml(rawHtml) {
    const clean = this.sanitizeDocHtml(rawHtml);
    const vars = this.getContractVariablesMap();
    const parser = new DOMParser();
    const doc = parser.parseFromString(`<div>${clean}</div>`, 'text/html');
    const root = doc.body.firstChild;

    root.querySelectorAll('.doc-var').forEach(el => {
      el.replaceWith(doc.createTextNode(el.textContent || ''));
    });

    return root.innerHTML.replace(/\{\{([a-z0-9_.]+)\}\}/gi, (match, key) => {
      const k = key.toLowerCase();
      return Object.prototype.hasOwnProperty.call(vars, k) ? escapeHtml(vars[k]) : match;
    });
  }

  setDocPreviewMode(preview) {
    if (!this.docEditor) return;
    if (preview && !this.docPreviewMode) {
      this.docDraftHtml = this.docEditor.innerHTML;
      this.docPreviewMode = true;
      this.docEditor.setAttribute('contenteditable', 'false');
      this.docEditor.classList.add('is-preview');
      this.refreshDocPreview();
      if (this.btnDocTogglePreview) this.btnDocTogglePreview.textContent = 'Volver a editar';
      if (this.docModeBadge) {
        this.docModeBadge.textContent = 'Vista Previa';
        this.docModeBadge.className = 'badge badge--success';
      }
    } else {
      this.docPreviewMode = false;
      this.docEditor.setAttribute('contenteditable', 'true');
      this.docEditor.classList.remove('is-preview');
      this.docEditor.innerHTML = this.sanitizeDocHtml(this.docDraftHtml);
      if (this.btnDocTogglePreview) this.btnDocTogglePreview.textContent = 'Vista previa';
      if (this.docModeBadge) {
        this.docModeBadge.textContent = 'Modo Edición';
        this.docModeBadge.className = 'badge badge--info';
      }
    }
  }

  refreshDocPreview() {
    if (!this.docEditor) return;
    this.docEditor.innerHTML = this.resolveTemplateHtml(this.docDraftHtml);
  }

  renderContractGeneratorControls() {
    if (!this.docTemplateSelect || !this.accountantData) return;
    if (!Array.isArray(this.accountantData.contractTemplates) || this.accountantData.contractTemplates.length === 0) {
      this.accountantData.contractTemplates = this.defaultContractTemplates();
    }
    const templates = this.accountantData.contractTemplates;
    if (!this.docActiveTplId || !templates.some(t => t.id === this.docActiveTplId)) {
      this.docActiveTplId = templates[0].id;
      this.docDraftHtml = templates[0].html;
    }

    this.docTemplateSelect.innerHTML = templates.map(t =>
      `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)}</option>`
    ).join('');
    this.docTemplateSelect.value = this.docActiveTplId;

    const activeTpl = templates.find(t => t.id === this.docActiveTplId);
    if (this.docTemplateName && activeTpl) this.docTemplateName.value = activeTpl.name;

    if (this.docCompanySelect) {
      const prevComp = this.docCompanySelect.value || (this.currentCompany ? this.currentCompany.id : '');
      if (this.companies.length === 0) {
        this.docCompanySelect.innerHTML = '<option value="">Sin empresas registradas</option>';
      } else {
        this.docCompanySelect.innerHTML = this.companies.map(c =>
          `<option value="${escapeHtml(c.id)}">[${escapeHtml(c.id)}] ${escapeHtml(c.name)}</option>`
        ).join('');
        if (this.companies.some(c => c.id === prevComp)) this.docCompanySelect.value = prevComp;
      }
    }

    if (this.docContractSelect) {
      const prevCon = this.docContractSelect.value;
      const list = this.accountantData.contratos || [];
      this.docContractSelect.innerHTML = '<option value="">Sin contrato vinculado</option>' + list.map(con =>
        `<option value="${escapeHtml(con.id)}">${escapeHtml(con.empresa)} · ${escapeHtml(con.servicio)}</option>`
      ).join('');
      if (list.some(c => c.id === prevCon)) this.docContractSelect.value = prevCon;
    }

    if (this.docEditor && !this.docEditor.innerHTML.trim()) {
      this.docEditor.innerHTML = this.sanitizeDocHtml(this.docDraftHtml);
    } else if (this.docPreviewMode) {
      this.refreshDocPreview();
    }
  }

  openContractInGenerator(contract) {
    if (!contract) return;
    this.renderContractGeneratorControls();
    if (this.docContractSelect) this.docContractSelect.value = contract.id;
    if (this.docCompanySelect) {
      const match = this.companies.find(c => c.name.toLowerCase() === String(contract.empresa || '').toLowerCase());
      if (match) this.docCompanySelect.value = match.id;
    }
    this.setDocPreviewMode(true);
    if (this.docGeneratorCard && this.docGeneratorCard.scrollIntoView) {
      this.docGeneratorCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  async exportContractPdf() {
    if (!window.electronAPI || !window.electronAPI.exportPdf) return;
    const rawHtml = this.docPreviewMode ? this.docDraftHtml : this.docEditor.innerHTML;
    const resolvedBody = this.resolveTemplateHtml(rawHtml);
    const tplName = (this.docTemplateName && this.docTemplateName.value.trim()) || 'Contrato';
    const vars = this.getContractVariablesMap();
    const pdfHtml = `<!doctype html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>${escapeHtml(tplName)}</title>
<style>
  @page { size: A4; margin: 20mm 20mm; }
  * { box-sizing: border-box; }
  body { margin: 0; color: #1f2937; font-family: Georgia, 'Times New Roman', serif; font-size: 12.5px; line-height: 1.65; }
  h1 { font-size: 18px; margin: 0 0 12px; font-weight: 700; }
  h2 { font-size: 14px; margin: 16px 0 8px; font-weight: 700; }
  h3 { font-size: 12.5px; margin: 12px 0 6px; font-weight: 700; }
  p, div { margin: 0 0 10px; }
  ul, ol { margin: 0 0 12px 22px; }
  hr { border: 0; border-top: 1px solid #cfd4e0; margin: 16px 0; }
  .doc-align-left { text-align: left; }
  .doc-align-center { text-align: center; }
  .doc-align-right { text-align: right; }
  .doc-align-justify { text-align: justify; }
</style>
</head>
<body>${resolvedBody}</body>
</html>`;

    const res = await window.electronAPI.exportPdf({
      html: pdfHtml,
      defaultName: `${tplName}_${vars['empresa.rif']}_${new Date().toISOString().split('T')[0]}`
    });
    if (res && !res.success && !res.canceled) {
      alert(`No se pudo exportar el contrato a PDF: ${res.error}`);
    }
  }

  renderDashboardReportesMes() {
    const list = this.accountantData.reportesMes || [];
    const doneCount = list.filter(r => r.entregado).length;
    const badge = document.getElementById('reportes-mes-badge');
    if (badge) badge.textContent = `${doneCount} / ${list.length} entregados`;

    const mini = document.getElementById('dash-monthly-reports-mini');
    if (mini) {
      if (list.length === 0) {
        mini.innerHTML = '<div class="empty-state">Sin reportes programados este mes.</div>';
      } else {
        mini.innerHTML = `<div class="report">${list.slice(0, 4).map(r => `
          <div class="report__row">
            <span><strong>${escapeHtml(r.empresa)}</strong> &bull; ${escapeHtml(r.tipo)} (${escapeHtml(r.periodo)})</span>
            <span class="badge ${r.entregado ? 'badge--success' : 'badge--warning'}">${r.entregado ? 'Entregado' : 'Pendiente'}</span>
          </div>
        `).join('')}</div>`;
      }
    }

    const tbody = document.getElementById('reportes-mes-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (list.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No hay reportes mensuales registrados.</td></tr>';
      return;
    }

    list.forEach(r => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="u-fw-medium">${escapeHtml(r.empresa)}</td>
        <td>${escapeHtml(r.tipo)}</td>
        <td class="u-mono">${escapeHtml(r.periodo)}</td>
        <td class="u-mono">${escapeHtml(r.limite)}</td>
        <td class="u-text-center">
          <span class="badge ${r.entregado ? 'badge--success' : 'badge--warning'}">${r.entregado ? 'Entregado' : 'Pendiente'}</span>
        </td>
        <td class="u-text-center">
          <button type="button" class="btn btn--secondary btn--sm" data-act="toggle">${r.entregado ? 'Reabrir' : 'Marcar Entregado'}</button>
          <button type="button" class="btn btn--danger btn--sm" data-act="del">✕</button>
        </td>
      `;

      tr.querySelector('[data-act="toggle"]').addEventListener('click', async () => {
        r.entregado = !r.entregado;
        await this.persistAccountantData();
        this.renderDashboard();
      });

      tr.querySelector('[data-act="del"]').addEventListener('click', async () => {
        this.accountantData.reportesMes = this.accountantData.reportesMes.filter(x => x.id !== r.id);
        await this.persistAccountantData();
        this.renderDashboard();
      });

      tbody.appendChild(tr);
    });
  }

  renderDashboardIvaForm() {
    const { iva } = this.accountantData;
    document.getElementById('iva-general').value = iva.general;
    document.getElementById('iva-reducida').value = iva.reducida;
    document.getElementById('iva-adicional').value = iva.adicional;
    document.getElementById('iva-retencion').value = iva.retencion;
    document.getElementById('iva-igtf').value = iva.igtf;
    document.getElementById('iva-dia-declaracion').value = iva.diaDeclaracion;
    this.renderIvaCalculator();
  }

  renderIvaCalculator() {
    const { iva } = this.accountantData;
    const base = parseFloat(document.getElementById('calc-base-amount').value) || 0;
    const ivaMonto = base * ((Number(iva.general) || 0) / 100);
    const total = base + ivaMonto;
    const retMonto = ivaMonto * ((Number(iva.retencion) || 0) / 100);
    const neto = total - retMonto;

    document.getElementById('calc-lbl-iva').textContent = String(iva.general);
    document.getElementById('calc-lbl-ret').textContent = String(iva.retencion);
    document.getElementById('calc-res-base').textContent = this.formatCurrency(base);
    document.getElementById('calc-res-iva').textContent = this.formatCurrency(ivaMonto);
    document.getElementById('calc-res-total').textContent = this.formatCurrency(total);
    document.getElementById('calc-res-retencion').textContent = this.formatCurrency(retMonto);
    document.getElementById('calc-res-neto').textContent = this.formatCurrency(neto);
  }

  renderDashboardPerfilForm() {
    const { profile } = this.accountantData;
    document.getElementById('perfil-nombre').value = profile.nombre || '';
    document.getElementById('perfil-cpc').value = profile.cpc || '';
    document.getElementById('perfil-rif').value = profile.rif || '';
    document.getElementById('perfil-firma').value = profile.firma || '';
    document.getElementById('perfil-correo').value = profile.correo || '';
    document.getElementById('perfil-telefono').value = profile.telefono || '';
    document.getElementById('perfil-especialidad').value = profile.especialidad || '';
    document.getElementById('perfil-tarifa').value = profile.tarifa || 0;
  }

  loadEntryForEdit(entry) {
    if (!entry) return;
    this.editingEntryId = entry.id;
    this.entryCode.value = entry.code || String(entry.number || '');
    this.entryDate.value = entry.date || new Date().toISOString().split('T')[0];
    this.entryConcept.value = entry.concept || '';
    this.currentLines = (entry.lines || []).map(l => ({
      code: l.code || (this.accounts.find(a => a.name === l.name)?.code || (this.accounts[0] ? this.accounts[0].code : '1101')),
      debit: Number(l.debit) || 0,
      credit: Number(l.credit) || 0
    }));
    while (this.currentLines.length < 2) {
      this.currentLines.push({ code: this.accounts[0] ? this.accounts[0].code : '1101', debit: 0, credit: 0 });
    }
    if (this.entryFormTitle) this.entryFormTitle.textContent = `Editando Asiento [${entry.code || entry.number}]`;
    if (this.entryFormMode) this.entryFormMode.classList.remove('u-hidden');
    if (this.btnCancelEditEntry) this.btnCancelEditEntry.classList.remove('u-hidden');
    if (this.btnSaveEntry) this.btnSaveEntry.textContent = 'Actualizar Asiento en Excel';
    this.renderEntryFormRows();
    this.appendAiMessage('assistant', `Asiento [${entry.code || entry.number}] cargado. Indícame qué corrección deseas aplicar.`);
    if (this.entryCode && this.entryCode.scrollIntoView) {
      this.entryCode.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  bindAiAssistant() {
    if (this.btnCancelEditEntry) {
      this.btnCancelEditEntry.addEventListener('click', () => this.resetNewEntryForm());
    }
    const handlePick = async () => {
      if (!window.electronAPI || !window.electronAPI.aiPickImage) return;
      const res = await window.electronAPI.aiPickImage();
      if (res && res.canceled) return;
      if (res && res.error) {
        alert(res.error);
        return;
      }
      if (res && res.kind === 'document') {
        this.setAiAttachment(res);
      } else if (res && res.base64) {
        this.setAiAttachment({
          kind: 'image',
          fileName: res.fileName,
          mimeType: res.mimeType,
          base64: res.base64,
          dataUrl: res.dataUrl
        });
      }
    };

    if (this.btnAiPick) this.btnAiPick.addEventListener('click', handlePick);
    if (this.aiDropzone) {
      this.aiDropzone.addEventListener('click', handlePick);
      this.aiDropzone.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handlePick();
        }
      });
      this.aiDropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        this.aiDropzone.classList.add('is-dragover');
      });
      this.aiDropzone.addEventListener('dragleave', () => {
        this.aiDropzone.classList.remove('is-dragover');
      });
      this.aiDropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        this.aiDropzone.classList.remove('is-dragover');
        const file = e.dataTransfer && e.dataTransfer.files ? e.dataTransfer.files[0] : null;
        if (!file) return;
        const lower = (file.name || '').toLowerCase();
        const isImg = ['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || /\.(png|jpe?g|webp)$/.test(lower);
        const isDoc = /\.(pdf|docx|xlsx|xls|csv)$/.test(lower);
        if (!isImg && !isDoc) {
          alert('Formato no compatible. Usa PNG, JPG, WEBP, PDF, DOCX, XLSX, XLS o CSV.');
          return;
        }
        const maxBytes = isImg ? 12 * 1024 * 1024 : 20 * 1024 * 1024;
        if (file.size > maxBytes) {
          alert(`El archivo supera el límite de ${isImg ? 12 : 20} MB.`);
          return;
        }
        const reader = new FileReader();
        reader.onload = async () => {
          const dataUrl = String(reader.result || '');
          const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : '';
          if (!base64) return;
          if (isDoc && window.electronAPI && window.electronAPI.aiReadFile) {
            const parsed = await window.electronAPI.aiReadFile({ fileName: file.name, base64 });
            if (!parsed || parsed.error) {
              alert((parsed && parsed.error) || 'No se pudo leer el documento.');
              return;
            }
            this.setAiAttachment(parsed);
          } else {
            this.setAiAttachment({
              kind: 'image',
              fileName: file.name,
              mimeType: file.type || (lower.endsWith('.png') ? 'image/png' : lower.endsWith('.webp') ? 'image/webp' : 'image/jpeg'),
              base64,
              dataUrl
            });
          }
        };
        reader.readAsDataURL(file);
      });
    }

    if (this.btnAiClearImg) {
      this.btnAiClearImg.addEventListener('click', () => this.clearAiImage());
    }
    if (this.btnAiAnalyze) {
      this.btnAiAnalyze.addEventListener('click', () => this.analyzeAiImage());
    }
    if (this.aiChatForm) {
      this.aiChatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.sendAiCorrection();
      });
    }
  }

  async refreshAiStatus() {
    if (!window.electronAPI || !window.electronAPI.aiGetConfig) return;
    try {
      const status = await window.electronAPI.aiGetConfig();
      this.renderAiStatus(status);
    } catch {}
  }

  renderAiStatus(status) {
    if (!status) return;
    this.aiConfigured = Boolean(status.hasKey);
    if (this.aiStatusBadge) {
      if (status.hasKey) {
        this.aiStatusBadge.textContent = `Listo · ${status.model}`;
        this.aiStatusBadge.className = 'badge badge--success';
      } else {
        this.aiStatusBadge.textContent = 'No disponible';
        this.aiStatusBadge.className = 'badge badge--warning';
      }
    }
  }

  setAiAttachment(item) {
    this.aiImage = item;
    const isDoc = item && item.kind === 'document';
    if (this.aiPreview) {
      if (isDoc) {
        this.aiPreview.removeAttribute('src');
        this.aiPreview.classList.add('u-hidden');
      } else {
        this.aiPreview.src = item.dataUrl;
        this.aiPreview.classList.remove('u-hidden');
      }
    }
    if (this.aiDocPreview) {
      this.aiDocPreview.classList.toggle('u-hidden', !isDoc);
    }
    if (isDoc && this.aiDocBadge) {
      this.aiDocBadge.textContent = item.docType || 'Documento';
    }
    if (isDoc && this.aiDocMeta) {
      this.aiDocMeta.textContent = `${item.charCount || 0} caracteres extraídos${item.truncated ? ' (truncado)' : ''}`;
    }
    if (this.aiDropzoneEmpty) this.aiDropzoneEmpty.classList.add('u-hidden');
    if (this.aiImageName) {
      this.aiImageName.textContent = item.fileName;
      this.aiImageName.classList.remove('u-hidden');
    }
    if (this.btnAiClearImg) this.btnAiClearImg.classList.remove('u-hidden');
    if (this.btnAiAnalyze) this.btnAiAnalyze.disabled = this.aiBusy;
  }

  setAiImage(img) {
    this.setAiAttachment({ kind: 'image', ...img });
  }

  clearAiImage() {
    this.aiImage = null;
    if (this.aiPreview) {
      this.aiPreview.removeAttribute('src');
      this.aiPreview.classList.add('u-hidden');
    }
    if (this.aiDocPreview) this.aiDocPreview.classList.add('u-hidden');
    if (this.aiDocMeta) this.aiDocMeta.textContent = '';
    if (this.aiDropzoneEmpty) this.aiDropzoneEmpty.classList.remove('u-hidden');
    if (this.aiImageName) {
      this.aiImageName.textContent = '';
      this.aiImageName.classList.add('u-hidden');
    }
    if (this.btnAiClearImg) this.btnAiClearImg.classList.add('u-hidden');
    if (this.btnAiAnalyze) this.btnAiAnalyze.disabled = true;
  }

  setAiBusy(busy, label) {
    this.aiBusy = busy;
    if (this.btnAiAnalyze) this.btnAiAnalyze.disabled = busy || !this.aiImage;
    if (this.btnAiSend) this.btnAiSend.disabled = busy;
    if (this.aiChatInput) this.aiChatInput.disabled = busy;
    if (this.aiStatusBadge && busy) {
      this.aiStatusBadge.textContent = label || 'Procesando...';
      this.aiStatusBadge.className = 'badge badge--info';
    } else if (this.aiStatusBadge && !busy) {
      this.refreshAiStatus();
    }
  }

  appendAiMessage(kind, text) {
    if (!this.aiChatMessages) return;
    const div = document.createElement('div');
    const cls = kind === 'user' ? 'ai-msg--user' : (kind === 'error' ? 'ai-msg--error' : 'ai-msg--assistant');
    div.className = `ai-msg ${cls}`;
    div.textContent = text;
    this.aiChatMessages.appendChild(div);
    this.aiChatMessages.scrollTop = this.aiChatMessages.scrollHeight;
  }

  getCurrentEntrySnapshot() {
    return {
      code: this.entryCode ? this.entryCode.value.trim() : '',
      date: this.entryDate ? this.entryDate.value : '',
      concept: this.entryConcept ? this.entryConcept.value.trim() : '',
      lines: this.currentLines.map(l => {
        const acc = this.accounts.find(a => a.code === l.code);
        return {
          code: l.code,
          name: acc ? acc.name : l.code,
          debit: Number(l.debit) || 0,
          credit: Number(l.credit) || 0
        };
      })
    };
  }

  applyAiEntry(entry) {
    if (!entry) return '';
    const notes = [];
    if (entry.date && /^\d{4}-\d{2}-\d{2}$/.test(entry.date)) {
      this.entryDate.value = entry.date;
    }
    if (entry.concept) {
      this.entryConcept.value = entry.concept;
    }
    if (Array.isArray(entry.lines) && entry.lines.length > 0) {
      const mapped = [];
      const dropped = [];
      entry.lines.forEach(l => {
        let acc = this.accounts.find(a => a.code === l.code);
        if (!acc && l.name) {
          const target = l.name.toLowerCase();
          acc = this.accounts.find(a => a.name.toLowerCase() === target);
        }
        if (!acc) {
          dropped.push(l.code || l.name || 'desconocida');
          return;
        }
        mapped.push({
          code: acc.code,
          debit: Math.max(0, Math.round((Number(l.debit) || 0) * 100) / 100),
          credit: Math.max(0, Math.round((Number(l.credit) || 0) * 100) / 100)
        });
      });

      if (mapped.length > 0) {
        while (mapped.length < 2) {
          mapped.push({ code: this.accounts[0] ? this.accounts[0].code : '1101', debit: 0, credit: 0 });
        }
        this.currentLines = mapped;
        this.renderEntryFormRows();
      }
      if (dropped.length > 0) {
        notes.push(`Cuentas no encontradas en el plan (omitidas): ${dropped.join(', ')}.`);
      }
      const sumD = mapped.reduce((s, l) => s + l.debit, 0);
      const sumC = mapped.reduce((s, l) => s + l.credit, 0);
      if (Math.abs(sumD - sumC) >= 0.01) {
        notes.push(`Atención: borrador descuadrado (Debe ${this.formatCurrency(sumD)} vs Haber ${this.formatCurrency(sumC)}).`);
      }
    }
    return notes.join('\n');
  }

  async analyzeAiImage() {
    if (!this.aiImage || this.aiBusy) return;
    if (!window.electronAPI || !window.electronAPI.aiAnalyzeEntry) return;
    const isDoc = this.aiImage.kind === 'document';
    const note = this.aiAnalyzeNote ? this.aiAnalyzeNote.value.trim() : '';
    const tag = isDoc ? `${this.aiImage.docType || 'Doc'}: ${this.aiImage.fileName}` : `Foto: ${this.aiImage.fileName}`;
    this.appendAiMessage('user', `[${tag}]${note ? `\n${note}` : ''}`);
    this.setAiBusy(true, isDoc ? 'Analizando documento...' : 'Analizando foto...');
    try {
      const res = await window.electronAPI.aiAnalyzeEntry({
        imageBase64: isDoc ? '' : this.aiImage.base64,
        mimeType: isDoc ? '' : this.aiImage.mimeType,
        documentText: isDoc ? this.aiImage.text : '',
        documentName: isDoc ? this.aiImage.fileName : '',
        docType: isDoc ? this.aiImage.docType : '',
        accounts: this.accounts,
        iva: this.accountantData ? this.accountantData.iva : null,
        note,
        currentDate: this.entryDate ? this.entryDate.value : ''
      });
      if (!res || !res.success) {
        this.appendAiMessage('error', (res && res.error) || 'No se pudo analizar el archivo.');
        return;
      }
      const warn = this.applyAiEntry(res.entry);
      const reply = [res.reply, warn].filter(Boolean).join('\n');
      this.appendAiMessage('assistant', reply);
      this.aiMessages.push(
        { role: 'user', text: `Analiza el archivo "${this.aiImage.fileName}". ${note}`.trim() },
        { role: 'model', text: JSON.stringify({ reply: res.reply, entry: res.entry }) }
      );
    } finally {
      this.setAiBusy(false);
    }
  }

  async sendAiCorrection() {
    if (this.aiBusy) return;
    if (!window.electronAPI || !window.electronAPI.aiChatCorrect) return;
    const text = this.aiChatInput ? this.aiChatInput.value.trim() : '';
    if (!text) return;
    this.aiChatInput.value = '';
    this.appendAiMessage('user', text);
    const nextHistory = [...this.aiMessages, { role: 'user', text }];
    this.setAiBusy(true, 'Corrigiendo...');
    try {
      const isDoc = Boolean(this.aiImage && this.aiImage.kind === 'document');
      const res = await window.electronAPI.aiChatCorrect({
        messages: nextHistory,
        currentEntry: this.getCurrentEntrySnapshot(),
        imageBase64: (this.aiImage && !isDoc) ? this.aiImage.base64 : '',
        mimeType: (this.aiImage && !isDoc) ? this.aiImage.mimeType : '',
        documentText: isDoc ? this.aiImage.text : '',
        documentName: isDoc ? this.aiImage.fileName : '',
        docType: isDoc ? this.aiImage.docType : '',
        accounts: this.accounts,
        iva: this.accountantData ? this.accountantData.iva : null
      });
      if (!res || !res.success) {
        this.appendAiMessage('error', (res && res.error) || 'No se pudo aplicar la corrección.');
        return;
      }
      const warn = this.applyAiEntry(res.entry);
      const reply = [res.reply, warn].filter(Boolean).join('\n');
      this.appendAiMessage('assistant', reply);
      this.aiMessages = [
        ...nextHistory,
        { role: 'model', text: JSON.stringify({ reply: res.reply, entry: res.entry }) }
      ].slice(-12);
    } finally {
      this.setAiBusy(false);
    }
  }

  bindGlobalAiDrawer() {
    if (!this.btnGlobalAi || !this.globalAiDrawer) return;

    const toggleDrawer = (forceOpen) => {
      const open = typeof forceOpen === 'boolean'
        ? forceOpen
        : !this.globalAiDrawer.classList.contains('is-open');
      this.globalAiDrawer.classList.toggle('is-open', open);
      this.btnGlobalAi.classList.toggle('is-active', open);
      if (open) {
        this.updateGlobalAiContextLabel();
        if (this.globalAiInput) this.globalAiInput.focus();
      }
    };

    this.btnGlobalAi.addEventListener('click', () => toggleDrawer());
    if (this.btnGlobalAiClose) {
      this.btnGlobalAiClose.addEventListener('click', () => toggleDrawer(false));
    }
    if (this.btnGlobalAiClear) {
      this.btnGlobalAiClear.addEventListener('click', () => {
        this.globalAiMessages = [];
        this.clearGlobalAiImage();
        if (this.globalAiMessagesEl) {
          this.globalAiMessagesEl.innerHTML = '<div class="ai-msg ai-msg--assistant">Conversación reiniciada. ¿En qué puedo ayudarte?</div>';
        }
      });
    }
    if (this.btnGlobalAiAttach) {
      this.btnGlobalAiAttach.addEventListener('click', async () => {
        if (!window.electronAPI || !window.electronAPI.aiPickImage) return;
        const res = await window.electronAPI.aiPickImage();
        if (!res || res.canceled) return;
        if (res.error) {
          alert(res.error);
          return;
        }
        if (res.kind === 'document') {
          this.globalAiImage = {
            kind: 'document',
            fileName: res.fileName,
            docType: res.docType,
            text: res.text
          };
        } else {
          this.globalAiImage = {
            kind: 'image',
            fileName: res.fileName,
            mimeType: res.mimeType,
            base64: res.base64
          };
        }
        if (this.globalAiImageName) {
          this.globalAiImageName.textContent = res.kind === 'document'
            ? `${res.docType}: ${res.fileName}`
            : `Imagen: ${res.fileName}`;
        }
        if (this.globalAiImageBar) this.globalAiImageBar.classList.remove('u-hidden');
      });
    }
    if (this.btnGlobalAiRemoveImg) {
      this.btnGlobalAiRemoveImg.addEventListener('click', () => this.clearGlobalAiImage());
    }
    if (this.globalAiDrawer) {
      this.globalAiDrawer.addEventListener('dragover', (e) => {
        e.preventDefault();
        this.globalAiDrawer.classList.add('is-dragover');
      });
      this.globalAiDrawer.addEventListener('dragleave', () => {
        this.globalAiDrawer.classList.remove('is-dragover');
      });
      this.globalAiDrawer.addEventListener('drop', (e) => {
        e.preventDefault();
        this.globalAiDrawer.classList.remove('is-dragover');
        const file = e.dataTransfer && e.dataTransfer.files ? e.dataTransfer.files[0] : null;
        if (!file) return;
        const lower = (file.name || '').toLowerCase();
        const isImg = ['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || /\.(png|jpe?g|webp)$/.test(lower);
        const isDoc = /\.(pdf|docx|xlsx|xls|csv)$/.test(lower);
        if (!isImg && !isDoc) {
          alert('Formato no compatible. Usa PNG, JPG, WEBP, PDF, DOCX, XLSX, XLS o CSV.');
          return;
        }
        const reader = new FileReader();
        reader.onload = async () => {
          const dataUrl = String(reader.result || '');
          const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : '';
          if (!base64) return;
          if (isDoc && window.electronAPI && window.electronAPI.aiReadFile) {
            const parsed = await window.electronAPI.aiReadFile({ fileName: file.name, base64 });
            if (!parsed || parsed.error) {
              alert((parsed && parsed.error) || 'No se pudo leer el documento.');
              return;
            }
            this.globalAiImage = { kind: 'document', fileName: parsed.fileName, docType: parsed.docType, text: parsed.text };
            if (this.globalAiImageName) this.globalAiImageName.textContent = `${parsed.docType}: ${parsed.fileName}`;
          } else {
            this.globalAiImage = {
              kind: 'image',
              fileName: file.name,
              mimeType: file.type || (lower.endsWith('.png') ? 'image/png' : lower.endsWith('.webp') ? 'image/webp' : 'image/jpeg'),
              base64
            };
            if (this.globalAiImageName) this.globalAiImageName.textContent = `Imagen: ${file.name}`;
          }
          if (this.globalAiImageBar) this.globalAiImageBar.classList.remove('u-hidden');
        };
        reader.readAsDataURL(file);
      });
    }
    if (this.globalAiForm) {
      this.globalAiForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.sendGlobalAiMessage();
      });
    }
  }

  clearGlobalAiImage() {
    this.globalAiImage = null;
    if (this.globalAiImageName) this.globalAiImageName.textContent = '';
    if (this.globalAiImageBar) this.globalAiImageBar.classList.add('u-hidden');
  }

  getActiveScreenInfo() {
    if (this.screenCompanies && !this.screenCompanies.classList.contains('u-hidden')) {
      const view = document.querySelector('#screen-companies .view.is-active');
      return { screen: 'Empresas', view: view ? (view.dataset.title || view.id) : 'Empresas' };
    }
    if (this.screenDashboard && !this.screenDashboard.classList.contains('u-hidden')) {
      const view = document.querySelector('#screen-dashboard .dash-view.is-active');
      return { screen: 'Mi Dashboard', view: view ? (view.dataset.title || view.id) : 'Mi Dashboard' };
    }
    if (this.screenFiscal && !this.screenFiscal.classList.contains('u-hidden')) {
      const label = this.fiscalActiveTab === 'compras' ? 'Libro de Compras'
        : this.fiscalActiveTab === 'resumen' ? 'Resumen por Libro' : 'Libro de Ventas';
      return { screen: 'Libros Compra / Venta', view: label };
    }
    return { screen: 'Menú Principal', view: 'Inicio' };
  }

  updateGlobalAiContextLabel() {
    if (!this.globalAiContextLabel) return;
    const info = this.getActiveScreenInfo();
    const extra = info.screen === 'Empresas' && this.currentCompany
      ? ` · ${this.currentCompany.name}`
      : '';
    this.globalAiContextLabel.textContent = `Contexto: ${info.view}${extra}`;
  }

  buildGlobalAiContext() {
    const info = this.getActiveScreenInfo();
    const ctx = {
      pantalla: info.screen,
      seccion: info.view,
      empresasRegistradas: this.companies.length
    };
    if (this.currentCompany) {
      const balances = this.calculateAccountBalances();
      let activos = 0, pasivos = 0, patrimonio = 0, ingresos = 0, gastos = 0;
      Object.values(balances).forEach(b => {
        if (b.type === 'ACTIVO') activos += b.netBalance;
        if (b.type === 'PASIVO') pasivos += b.netBalance;
        if (b.type === 'PATRIMONIO') patrimonio += b.netBalance;
        if (b.type === 'INGRESO') ingresos += b.netBalance;
        if (b.type === 'GASTO') gastos += b.netBalance;
      });
      const utilidad = ingresos - gastos;
      ctx.empresaActiva = {
        rif: this.currentCompany.id,
        nombre: this.currentCompany.name,
        periodo: this.currentCompany.period || new Date().toISOString().slice(0, 7),
        asientos: this.entries.length,
        cuentas: this.accounts.length,
        activos: Math.round(activos * 100) / 100,
        pasivos: Math.round(pasivos * 100) / 100,
        patrimonioConUtilidad: Math.round((patrimonio + utilidad) * 100) / 100,
        utilidad: Math.round(utilidad * 100) / 100,
        ingresos: Math.round(ingresos * 100) / 100,
        gastos: Math.round(gastos * 100) / 100,
        libroVentasRegistros: this.libroVentas.length,
        libroComprasRegistros: this.libroCompras.length,
        debitoFiscalIVA: Math.round(this.computeFiscalTotals(this.getFilteredFiscalRows('ventas')).ivaAmount * 100) / 100,
        creditoFiscalIVA: Math.round(this.computeFiscalTotals(this.getFilteredFiscalRows('compras')).ivaAmount * 100) / 100
      };
    }
    if (this.accountantData) {
      const cobros = this.accountantData.cobros || [];
      const contratos = this.accountantData.contratos || [];
      const reportes = this.accountantData.reportesMes || [];
      ctx.dashboard = {
        perfil: {
          nombre: this.accountantData.profile.nombre,
          cpc: this.accountantData.profile.cpc
        },
        iva: this.accountantData.iva,
        totalCobrado: cobros.filter(c => c.pagado).reduce((s, c) => s + (Number(c.monto) || 0), 0),
        totalPendienteCobro: cobros.filter(c => !c.pagado).reduce((s, c) => s + (Number(c.monto) || 0), 0),
        contratosActivos: contratos.filter(c => c.activo).length,
        reportesPendientes: reportes.filter(r => !r.entregado).length
      };
    }
    return ctx;
  }

  appendGlobalAiMessage(kind, text) {
    if (!this.globalAiMessagesEl) return;
    const div = document.createElement('div');
    const cls = kind === 'user' ? 'ai-msg--user' : (kind === 'error' ? 'ai-msg--error' : 'ai-msg--assistant');
    div.className = `ai-msg ${cls}`;
    div.textContent = text;
    this.globalAiMessagesEl.appendChild(div);
    this.globalAiMessagesEl.scrollTop = this.globalAiMessagesEl.scrollHeight;
  }

  async sendGlobalAiMessage() {
    if (this.globalAiBusy) return;
    if (!window.electronAPI || !window.electronAPI.aiChatAssistant) return;
    const text = this.globalAiInput ? this.globalAiInput.value.trim() : '';
    if (!text) return;

    this.globalAiInput.value = '';
    const attached = this.globalAiImage;
    const isDoc = Boolean(attached && attached.kind === 'document');
    const attachLabel = attached ? `[${isDoc ? (attached.docType || 'Doc') : 'Imagen'}: ${attached.fileName}]\n` : '';
    this.appendGlobalAiMessage('user', `${attachLabel}${text}`);
    const nextHistory = [...this.globalAiMessages, { role: 'user', text }];

    this.globalAiBusy = true;
    if (this.btnGlobalAiSend) this.btnGlobalAiSend.disabled = true;
    if (this.globalAiInput) this.globalAiInput.disabled = true;
    try {
      const res = await window.electronAPI.aiChatAssistant({
        messages: nextHistory,
        context: this.buildGlobalAiContext(),
        imageBase64: (attached && !isDoc) ? attached.base64 : '',
        mimeType: (attached && !isDoc) ? attached.mimeType : '',
        documentText: isDoc ? attached.text : '',
        documentName: isDoc ? attached.fileName : '',
        docType: isDoc ? attached.docType : ''
      });
      if (!res || !res.success) {
        this.appendGlobalAiMessage('error', (res && res.error) || 'No se pudo obtener respuesta de la IA.');
        return;
      }
      this.appendGlobalAiMessage('assistant', res.reply);
      this.globalAiMessages = [
        ...nextHistory,
        { role: 'assistant', text: res.reply }
      ].slice(-14);
      if (attached) this.clearGlobalAiImage();
    } finally {
      this.globalAiBusy = false;
      if (this.btnGlobalAiSend) this.btnGlobalAiSend.disabled = false;
      if (this.globalAiInput) this.globalAiInput.disabled = false;
      if (this.globalAiInput) this.globalAiInput.focus();
    }
  }

  bindStartupSettings() {
    if (this.btnStartupYes) {
      this.btnStartupYes.addEventListener('click', async () => {
        await this.updateAutoLaunch(true, true);
        if (this.startupModal) this.startupModal.classList.remove('is-open');
      });
    }
    if (this.btnStartupNo) {
      this.btnStartupNo.addEventListener('click', async () => {
        await this.updateAutoLaunch(false, true);
        if (this.startupModal) this.startupModal.classList.remove('is-open');
      });
    }
    if (this.prefOpenAtLogin) {
      this.prefOpenAtLogin.addEventListener('change', async () => {
        await this.updateAutoLaunch(this.prefOpenAtLogin.checked, true);
      });
    }
    if (this.btnMigrateLegacy) {
      this.btnMigrateLegacy.addEventListener('click', async () => {
        if (!window.electronAPI || !window.electronAPI.migrateLegacyData) return;
        this.btnMigrateLegacy.disabled = true;
        try {
          const res = await window.electronAPI.migrateLegacyData();
          await this.loadCompanies();
          await this.loadAccountantData();
          this.renderDashboard();
          if (this.migrationNote) {
            const parts = [
              `Empresas añadidas: ${res.companiesAdded}`,
              `Excel copiados: ${res.excelCopied}`,
              res.profileMigrated ? 'perfil migrado' : 'perfil ya actualizado'
            ];
            this.migrationNote.textContent = parts.join(' · ');
          }
        } catch (err) {
          alert(err.message || 'Error buscando datos anteriores.');
        } finally {
          this.btnMigrateLegacy.disabled = false;
        }
      });
    }
  }

  async initAppSettings() {
    await this.initTokenStatus();
    if (!window.electronAPI || !window.electronAPI.getAppSettings) return;
    try {
      this.appSettings = await window.electronAPI.getAppSettings();
      this.renderAppSettings();
      if (this.tokenStatus && this.tokenStatus.valid && this.appSettings.shouldPromptStartup && this.startupModal) {
        if (this.startupModalVersion && this.appSettings.version) {
          this.startupModalVersion.textContent = `v${this.appSettings.version}`;
        }
        this.startupModal.classList.add('is-open');
      }
    } catch {}
  }

  async updateAutoLaunch(enabled, markPrompted) {
    if (!window.electronAPI || !window.electronAPI.setAutoLaunch) return;
    try {
      this.appSettings = await window.electronAPI.setAutoLaunch({ enabled, markPrompted });
      this.renderAppSettings();
    } catch (err) {
      alert(err.message || 'No se pudo actualizar el inicio automático.');
    }
  }

  renderAppSettings() {
    if (!this.appSettings) return;
    const active = Boolean(this.appSettings.openAtLogin);
    if (this.prefOpenAtLogin) this.prefOpenAtLogin.checked = active;
    if (this.autoLaunchBadge) {
      this.autoLaunchBadge.textContent = active ? 'Activado' : 'Desactivado';
      this.autoLaunchBadge.className = `badge ${active ? 'badge--success' : 'badge--warning'}`;
    }
    if (this.autoLaunchNote) {
      this.autoLaunchNote.textContent = this.appSettings.isPackaged
        ? 'Puedes activar o desactivar el inicio automático en cualquier momento.'
        : 'Preferencia guardada. El registro en el arranque de Windows se aplica en la versión instalada (.exe).';
    }
  }

  bindReminders() {
    const fechaInput = document.getElementById('rem-fecha');
    if (fechaInput) fechaInput.value = new Date().toISOString().split('T')[0];

    const btnAdd = document.getElementById('btn-add-rem');
    if (btnAdd) {
      btnAdd.addEventListener('click', async () => {
        const titulo = (document.getElementById('rem-titulo').value || '').trim();
        const tipo = document.getElementById('rem-tipo').value;
        const fecha = document.getElementById('rem-fecha').value || new Date().toISOString().split('T')[0];
        const hora = document.getElementById('rem-hora').value || '09:00';
        const empresa = (document.getElementById('rem-empresa').value || '').trim() || 'General';
        const prioridad = document.getElementById('rem-prioridad').value || 'media';
        if (!titulo) {
          alert('Ingresa un título o descripción para el recordatorio.');
          return;
        }
        if (!Array.isArray(this.accountantData.recordatorios)) {
          this.accountantData.recordatorios = [];
        }
        this.accountantData.recordatorios.unshift({
          id: 'rem-' + Date.now(),
          titulo,
          tipo,
          empresa,
          fecha,
          hora,
          prioridad,
          hecho: false,
          notified: false
        });
        document.getElementById('rem-titulo').value = '';
        document.getElementById('rem-empresa').value = '';
        await this.persistAccountantData();
        this.renderDashboardReminders();
        this.checkDueRemindersNotifications();
      });
    }

    const filter = document.getElementById('rem-filter');
    if (filter) {
      filter.addEventListener('change', () => this.renderDashboardReminders());
    }
  }

  startReminderWatcher() {
    this.renderDashboardReminders();
    this.checkDueRemindersNotifications(true);
    if (this.remIntervalId) clearInterval(this.remIntervalId);
    this.remIntervalId = setInterval(() => {
      this.checkDueRemindersNotifications(false);
    }, 60000);
  }

  getTodayIsoLocal() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  getReminderStatus(dateStr, done) {
    if (done) return 'completado';
    const today = this.getTodayIsoLocal();
    if (!dateStr) return 'proximo';
    if (dateStr < today) return 'vencido';
    if (dateStr === today) return 'hoy';
    const diffMs = new Date(`${dateStr}T00:00:00`).getTime() - new Date(`${today}T00:00:00`).getTime();
    const diffDays = Math.round(diffMs / 86400000);
    if (diffDays <= 7) return 'proximo';
    return 'programado';
  }

  buildUnifiedReminders() {
    if (!this.accountantData) return [];
    const items = [];
    const today = this.getTodayIsoLocal();

    // 1. Recordatorios programados manualmente por el usuario
    (this.accountantData.recordatorios || []).forEach(r => {
      items.push({
        id: r.id,
        source: 'manual',
        sourceLabel: 'Manual',
        tipo: r.tipo || 'PERSONAL',
        titulo: r.titulo,
        empresa: r.empresa || 'General',
        fecha: r.fecha || today,
        hora: r.hora || '09:00',
        prioridad: r.prioridad || 'media',
        hecho: Boolean(r.hecho),
        status: this.getReminderStatus(r.fecha, Boolean(r.hecho)),
        ref: r
      });
    });

    // 2. Cobros pendientes automáticos
    (this.accountantData.cobros || []).forEach(c => {
      if (c.pagado) return;
      items.push({
        id: `auto-cob-${c.id}`,
        source: 'cobro',
        sourceLabel: 'Cobro',
        tipo: 'COBRO',
        titulo: `${c.concepto} (${this.formatCurrency(c.monto)})`,
        empresa: c.empresa || 'Cliente',
        fecha: c.fecha || today,
        hora: '',
        prioridad: 'alta',
        hecho: false,
        status: this.getReminderStatus(c.fecha, false),
        jumpView: 'dash-view-cobros'
      });
    });

    // 3. Trabajos / reportes del mes sin terminar
    (this.accountantData.reportesMes || []).forEach(rep => {
      if (rep.entregado) return;
      items.push({
        id: `auto-rep-${rep.id}`,
        source: 'reporte',
        sourceLabel: 'Trabajo',
        tipo: 'TRABAJO',
        titulo: `${rep.tipo} (${rep.periodo})`,
        empresa: rep.empresa || 'General',
        fecha: rep.limite || today,
        hora: '',
        prioridad: 'media',
        hecho: false,
        status: this.getReminderStatus(rep.limite, false),
        jumpView: 'dash-view-reportes'
      });
    });

    // 4. Vencimiento mensual de declaración IVA (referencia fiscal)
    const ivaDay = parseInt(this.accountantData.iva && this.accountantData.iva.diaDeclaracion, 10) || 15;
    const now = new Date();
    const daysInCurMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    let targetDate = new Date(now.getFullYear(), now.getMonth(), Math.min(ivaDay, daysInCurMonth));
    if (targetDate.toISOString().split('T')[0] < today) {
      const nextDays = new Date(now.getFullYear(), now.getMonth() + 2, 0).getDate();
      targetDate = new Date(now.getFullYear(), now.getMonth() + 1, Math.min(ivaDay, nextDays));
    }
    const ivaIso = `${targetDate.getFullYear()}-${String(targetDate.getMonth() + 1).padStart(2, '0')}-${String(targetDate.getDate()).padStart(2, '0')}`;
    items.push({
      id: `auto-iva-${ivaIso}`,
      source: 'iva',
      sourceLabel: 'IVA',
      tipo: 'PAGO',
      titulo: `Fecha tope Declaración IVA (${this.accountantData.iva.general}%)`,
      empresa: 'Todas las empresas',
      fecha: ivaIso,
      hora: '',
      prioridad: 'alta',
      hecho: false,
      status: this.getReminderStatus(ivaIso, false),
      jumpView: 'dash-view-iva'
    });

    const rank = { vencido: 0, hoy: 1, proximo: 2, programado: 3, completado: 4 };
    items.sort((a, b) => (rank[a.status] - rank[b.status]) || String(a.fecha).localeCompare(String(b.fecha)) || String(a.hora).localeCompare(String(b.hora)));
    return items;
  }

  renderDashboardReminders() {
    if (!this.accountantData) return;
    const all = this.buildUnifiedReminders();
    const vencidos = all.filter(i => i.status === 'vencido').length;
    const proximos = all.filter(i => i.status === 'hoy' || i.status === 'proximo').length;
    const manualesPend = all.filter(i => i.source === 'manual' && !i.hecho).length;
    const completados = all.filter(i => i.hecho).length;
    const urgentes = all.filter(i => i.status === 'vencido' || i.status === 'hoy').length;

    const setEl = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(v);
    };
    setEl('rem-kpi-vencidos', vencidos);
    setEl('rem-kpi-proximos', proximos);
    setEl('rem-kpi-manuales', manualesPend);
    setEl('rem-kpi-completados', completados);

    // Badge en el menú lateral de Mi Dashboard
    const navBadge = document.getElementById('dash-reminders-nav-badge');
    if (navBadge) {
      if (urgentes > 0) {
        navBadge.textContent = String(urgentes);
        navBadge.className = `badge ${vencidos > 0 ? 'badge--danger' : 'badge--warning'} nav-badge`;
      } else {
        navBadge.classList.add('u-hidden');
      }
    }

    // Datalist de empresas
    const dl = document.getElementById('rem-companies-datalist');
    if (dl) {
      dl.innerHTML = this.companies.map(c => `<option value="${escapeHtml(c.name)}"></option>`).join('');
    }

    // Resumen compacto en Panel General
    const mini = document.getElementById('dash-reminders-mini');
    if (mini) {
      const activeTop = all.filter(i => !i.hecho).slice(0, 5);
      if (activeTop.length === 0) {
        mini.innerHTML = '<div class="empty-state">Todo al día: sin recordatorios pendientes.</div>';
      } else {
        mini.innerHTML = `<div class="report">${activeTop.map(i => {
          const bCls = i.status === 'vencido' ? 'badge--danger' : (i.status === 'hoy' ? 'badge--warning' : 'badge--info');
          const bTxt = i.status === 'vencido' ? 'Vencido' : (i.status === 'hoy' ? 'Hoy' : i.fecha);
          return `<div class="report__row">
            <span><span class="badge ${bCls}">${escapeHtml(i.sourceLabel)}</span> <strong>${escapeHtml(i.titulo)}</strong> &bull; <span class="u-text-muted">${escapeHtml(i.empresa)}</span></span>
            <span class="u-mono u-text-muted">${escapeHtml(bTxt)}</span>
          </div>`;
        }).join('')}</div>`;
      }
    }

    const filterEl = document.getElementById('rem-filter');
    const mode = filterEl ? filterEl.value : 'activos';
    const filtered = all.filter(i => {
      if (mode === 'activos') return !i.hecho;
      if (mode === 'completados') return i.hecho;
      if (mode === 'vencidos') return i.status === 'vencido';
      if (mode === 'hoy') return i.status === 'hoy';
      if (mode === 'proximos') return i.status === 'hoy' || i.status === 'proximo';
      return !i.hecho && i.tipo === mode;
    });

    const countBadge = document.getElementById('rem-count-badge');
    if (countBadge) countBadge.textContent = `${filtered.length} aviso${filtered.length === 1 ? '' : 's'}`;

    const tbody = document.getElementById('rem-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No hay recordatorios para este filtro.</td></tr>';
      return;
    }

    const statusBadgeMap = {
      vencido: ['badge--danger', 'Vencido'],
      hoy: ['badge--warning', 'Hoy'],
      proximo: ['badge--info', 'Próximo'],
      programado: ['badge--info', 'Programado'],
      completado: ['badge--success', 'Completado']
    };

    filtered.forEach(item => {
      const tr = document.createElement('tr');
      const [sCls, sTxt] = statusBadgeMap[item.status] || ['badge--info', item.status];
      const dateDisplay = item.hora ? `${item.fecha} ${item.hora}` : item.fecha;
      const actionsHtml = item.source === 'manual'
        ? `<button type="button" class="btn btn--secondary btn--sm" data-rem-act="toggle">${item.hecho ? 'Reabrir' : 'Completar'}</button>
           <button type="button" class="btn btn--danger btn--sm" data-rem-act="del">✕</button>`
        : `<button type="button" class="btn btn--primary btn--sm" data-rem-act="jump">Ir a sección</button>`;

      tr.innerHTML = `
        <td><span class="badge ${item.source === 'manual' ? 'badge--info' : 'badge--warning'}">${escapeHtml(item.sourceLabel)}</span></td>
        <td class="u-fw-medium">${escapeHtml(item.titulo)}</td>
        <td>${escapeHtml(item.empresa)}</td>
        <td class="u-mono">${escapeHtml(dateDisplay)}</td>
        <td class="u-text-center"><span class="badge ${sCls}">${sTxt}</span></td>
        <td class="u-text-center">${actionsHtml}</td>
      `;

      if (item.source === 'manual') {
        tr.querySelector('[data-rem-act="toggle"]').addEventListener('click', async () => {
          item.ref.hecho = !item.ref.hecho;
          await this.persistAccountantData();
          this.renderDashboardReminders();
        });
        tr.querySelector('[data-rem-act="del"]').addEventListener('click', async () => {
          this.accountantData.recordatorios = (this.accountantData.recordatorios || []).filter(r => r.id !== item.id);
          await this.persistAccountantData();
          this.renderDashboardReminders();
        });
      } else {
        tr.querySelector('[data-rem-act="jump"]').addEventListener('click', () => {
          const tab = document.querySelector(`.dash-nav-item[data-dash-view="${item.jumpView}"]`);
          if (tab) tab.click();
        });
      }

      tbody.appendChild(tr);
    });
  }

  async checkDueRemindersNotifications(isStartup = false) {
    if (!this.accountantData || !window.electronAPI || !window.electronAPI.showNotification) return;
    const now = new Date();
    const today = this.getTodayIsoLocal();
    const nowTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    let dirty = false;

    for (const r of (this.accountantData.recordatorios || [])) {
      if (r.hecho || r.notified) continue;
      const due = r.fecha < today || (r.fecha === today && (r.hora || '00:00') <= nowTime);
      if (due) {
        r.notified = true;
        dirty = true;
        await window.electronAPI.showNotification({
          title: `Recordatorio · ${r.empresa || 'Contapp'}`,
          body: r.titulo
        });
      }
    }
    if (dirty) {
      await this.persistAccountantData();
    }

    if (isStartup && !this.startupRemNotified) {
      this.startupRemNotified = true;
      const autoUrgent = this.buildUnifiedReminders().filter(i => i.source !== 'manual' && (i.status === 'vencido' || i.status === 'hoy'));
      if (autoUrgent.length > 0) {
        await window.electronAPI.showNotification({
          title: 'Contapp · Alertas pendientes',
          body: `Tienes ${autoUrgent.length} pendiente${autoUrgent.length === 1 ? '' : 's'} (cobros, trabajos o IVA) vencido${autoUrgent.length === 1 ? '' : 's'} o para hoy.`
        });
      }
    }
  }

  bindFiscalBooks() {
    const periodEl = document.getElementById('iva-book-period');
    if (periodEl && !periodEl.value) {
      periodEl.value = new Date().toISOString().slice(0, 7);
    }
    const today = new Date().toISOString().split('T')[0];
    const lvDate = document.getElementById('lv-date');
    const lcDate = document.getElementById('lc-date');
    if (lvDate) lvDate.value = today;
    if (lcDate) lcDate.value = today;

    // Sub-pestañas Ventas / Compras / Resumen por Libro (en página + sidebar fiscal)
    const switchFiscalTab = (target) => {
      this.fiscalActiveTab = target;
      document.querySelectorAll('.fiscal-tab').forEach(t => {
        const active = t.dataset.fiscalTab === target;
        t.classList.toggle('is-active', active);
        t.classList.toggle('btn--primary', active);
        t.classList.toggle('btn--secondary', !active);
      });
      document.querySelectorAll('.fiscal-nav-item').forEach(n => {
        n.classList.toggle('is-active', n.dataset.fiscalTab === target);
      });
      ['ventas', 'compras', 'resumen'].forEach(p => {
        const panel = document.getElementById(`fiscal-panel-${p}`);
        if (panel) panel.classList.toggle('is-active', p === target);
      });
      const titleEl = document.getElementById('fiscal-topbar-title');
      if (titleEl) {
        titleEl.textContent = target === 'compras'
          ? 'Libro de Compras · IVA Venezuela'
          : target === 'resumen'
            ? 'Resumen por Libro · IVA Venezuela'
            : 'Libro de Ventas · IVA Venezuela';
      }
      this.updateGlobalAiContextLabel();
      this.updateFiscalAiTargetBadge();
      this.renderFiscalBooks();
    };
    document.querySelectorAll('.fiscal-tab, .fiscal-nav-item').forEach(el => {
      el.addEventListener('click', () => switchFiscalTab(el.dataset.fiscalTab));
    });

    const btnManageFiscalComp = document.getElementById('btn-fiscal-manage-company');
    if (btnManageFiscalComp) {
      btnManageFiscalComp.addEventListener('click', () => this.openCompanyModal());
    }

    const btnExportAllFiscal = document.getElementById('btn-fiscal-export-all');
    if (btnExportAllFiscal) {
      btnExportAllFiscal.addEventListener('click', async () => {
        await this.exportFiscalPdf(['ventas', 'compras']);
      });
    }

    if (periodEl) {
      periodEl.addEventListener('change', () => this.renderFiscalBooks());
    }
    const btnAll = document.getElementById('btn-iva-book-all-periods');
    if (btnAll && periodEl) {
      btnAll.addEventListener('click', () => {
        periodEl.value = '';
        this.renderFiscalBooks();
      });
    }

    const btnPdf = document.getElementById('btn-iva-book-pdf');
    if (btnPdf) {
      btnPdf.addEventListener('click', async () => {
        const kinds = this.fiscalActiveTab === 'compras' ? ['compras']
          : this.fiscalActiveTab === 'ventas' ? ['ventas']
            : ['ventas', 'compras'];
        await this.exportFiscalPdf(kinds);
      });
    }

    // Cálculo previo en vivo
    const bindPreview = (prefix) => {
      const ids = prefix === 'lv'
        ? ['lv-base', 'lv-rate', 'lv-exempt', 'lv-export', 'lv-ret-pct', 'lv-doctype']
        : ['lc-base', 'lc-rate', 'lc-exempt', 'lc-ret-pct', 'lc-doctype'];
      ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('input', () => this.updateFiscalFormPreview(prefix));
          el.addEventListener('change', () => this.updateFiscalFormPreview(prefix));
        }
      });
    };
    bindPreview('lv');
    bindPreview('lc');

    const btnAddVenta = document.getElementById('btn-lv-add');
    if (btnAddVenta) btnAddVenta.addEventListener('click', () => this.addFiscalRow('ventas'));
    const btnAddCompra = document.getElementById('btn-lc-add');
    if (btnAddCompra) btnAddCompra.addEventListener('click', () => this.addFiscalRow('compras'));

    this.syncFiscalDefaultRates();
    this.updateFiscalFormPreview('lv');
    this.updateFiscalFormPreview('lc');
  }

  syncFiscalDefaultRates() {
    const rate = (this.accountantData && this.accountantData.iva && Number(this.accountantData.iva.general)) || 16;
    const lvRate = document.getElementById('lv-rate');
    const lcRate = document.getElementById('lc-rate');
    if (lvRate && (!lvRate.value || lvRate.value === '16')) lvRate.value = String(rate);
    if (lcRate && (!lcRate.value || lcRate.value === '16')) lcRate.value = String(rate);
  }

  readFiscalFormValues(prefix) {
    const val = (id) => (document.getElementById(`${prefix}-${id}`)?.value || '').trim();
    const num = (id) => Math.max(0, Math.round((parseFloat(val(id)) || 0) * 100) / 100);
    const taxableBase = num('base');
    const rate = Math.max(0, parseFloat(val('rate')) || 0);
    const exempt = num('exempt');
    const exportAmount = prefix === 'lv' ? num('export') : 0;
    const withheldPct = Math.max(0, parseFloat(val('ret-pct')) || 0);
    const ivaAmount = Math.round(taxableBase * (rate / 100) * 100) / 100;
    const total = Math.round((taxableBase + exempt + exportAmount + ivaAmount) * 100) / 100;
    const withheldAmount = Math.round(ivaAmount * (withheldPct / 100) * 100) / 100;
    return {
      date: val('date'),
      docType: val('doctype') || 'FAC',
      opType: val('optype') || (prefix === 'lv' ? 'Contribuyente' : 'Compra'),
      rif: val('rif').toUpperCase(),
      name: val('name'),
      docFrom: val('from'),
      docTo: prefix === 'lv' ? val('to') : '',
      control: val('control'),
      affected: val('affected'),
      taxableBase,
      rate,
      exempt,
      exportAmount,
      ivaAmount,
      total,
      withheldPct,
      withheldAmount,
      voucher: val('voucher'),
      voucherDate: val('voucher-date')
    };
  }

  updateFiscalFormPreview(prefix) {
    const f = this.readFiscalFormValues(prefix);
    const sign = f.docType === 'NC' ? -1 : 1;
    const setEl = (id, text) => {
      const el = document.getElementById(`${prefix}-preview-${id}`);
      if (el) el.textContent = text;
    };
    setEl('iva', this.formatCurrency(sign * f.ivaAmount));
    setEl('total', this.formatCurrency(sign * f.total));
    setEl('ret', this.formatCurrency(sign * f.withheldAmount));
  }

  async addFiscalRow(kind) {
    if (!this.currentCompany) {
      alert('Seleccione una empresa antes de registrar documentos fiscales.');
      return;
    }
    const prefix = kind === 'ventas' ? 'lv' : 'lc';
    const f = this.readFiscalFormValues(prefix);
    if (!f.date) {
      alert('Debe ingresar la fecha del documento.');
      return;
    }
    if (!f.rif) {
      alert(`Debe ingresar el RIF del ${kind === 'ventas' ? 'comprador' : 'proveedor'}.`);
      return;
    }
    if (!f.name) {
      alert('Debe ingresar el nombre o razón social.');
      return;
    }
    if (!f.docFrom) {
      alert('Debe ingresar el número de factura, planilla o reporte Z.');
      return;
    }
    if (f.total <= 0) {
      alert('Ingrese un monto válido en Base Imponible, Exentas o Exportaciones.');
      return;
    }
    if ((f.docType === 'ND' || f.docType === 'NC') && !f.affected) {
      alert('Para Notas de Débito o Crédito debe indicar el N° de Factura Afectada.');
      return;
    }

    const record = { id: `${prefix}-${Date.now()}`, ...f };
    if (kind === 'ventas') {
      this.libroVentas.push(record);
    } else {
      this.libroCompras.push(record);
    }

    // Limpiar campos variables para agilizar carga
    ['rif', 'name', 'from', 'to', 'control', 'affected', 'base', 'exempt', 'export', 'voucher', 'voucher-date'].forEach(id => {
      const el = document.getElementById(`${prefix}-${id}`);
      if (el) el.value = '';
    });
    const retSel = document.getElementById(`${prefix}-ret-pct`);
    if (retSel) retSel.value = '0';
    this.updateFiscalFormPreview(prefix);

    await this.persistToExcel();
    this.renderFiscalBooks();
  }

  getFiscalPeriodFilter() {
    const el = document.getElementById('iva-book-period');
    return el ? (el.value || '').trim() : '';
  }

  getFilteredFiscalRows(kind) {
    const list = kind === 'ventas' ? (this.libroVentas || []) : (this.libroCompras || []);
    const period = this.getFiscalPeriodFilter();
    const filtered = period ? list.filter(r => String(r.date || '').startsWith(period)) : [...list];
    return filtered.sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')) || String(a.docFrom || '').localeCompare(String(b.docFrom || '')));
  }

  computeFiscalTotals(rows) {
    return (rows || []).reduce((acc, r) => {
      const sign = r.docType === 'NC' ? -1 : 1;
      acc.total += sign * (Number(r.total) || 0);
      acc.exempt += sign * (Number(r.exempt) || 0);
      acc.exportAmount += sign * (Number(r.exportAmount) || 0);
      acc.taxableBase += sign * (Number(r.taxableBase) || 0);
      acc.ivaAmount += sign * (Number(r.ivaAmount) || 0);
      acc.withheldAmount += sign * (Number(r.withheldAmount) || 0);
      return acc;
    }, { total: 0, exempt: 0, exportAmount: 0, taxableBase: 0, ivaAmount: 0, withheldAmount: 0 });
  }

  async exportFiscalPdf(kinds) {
    if (!this.currentCompany) {
      alert('Seleccione una empresa antes de generar el reporte fiscal PDF.');
      return;
    }
    const { html, title } = window.PdfReports.build(this, kinds);
    const periodTag = this.getFiscalPeriodFilter() || 'todos';
    const res = await window.electronAPI.exportPdf({
      html,
      defaultName: `${this.currentCompany.id}_${title}_${periodTag}`
    });
    if (res && !res.success && !res.canceled) {
      alert(`No se pudo generar el PDF fiscal: ${res.error}`);
    }
  }

  async syncFiscalCompanySelector(skipAutoSelect = false) {
    if (this.companies.length === 0) {
      this.updateFiscalHeaderCompany();
      this.renderFiscalBooks();
      return;
    }
    if (!skipAutoSelect && (!this.currentCompany || !this.companies.some(c => c.id === this.currentCompany.id))) {
      await this.selectCompany(this.companies[0]);
    }
    this.updateFiscalHeaderCompany();
    this.syncFiscalDefaultRates();
    this.renderFiscalBooks();
  }

  updateFiscalHeaderCompany() {
    const nameEl = document.getElementById('fiscal-company-name');
    const badgeEl = document.getElementById('fiscal-topbar-company');
    if (this.currentCompany) {
      const displayText = (this.activeCompanyEl && this.activeCompanyEl.textContent && this.activeCompanyEl.textContent !== 'Ninguna seleccionada')
        ? this.activeCompanyEl.textContent
        : `[${this.currentCompany.id}] ${this.currentCompany.name}`;
      if (nameEl) {
        nameEl.textContent = displayText;
        nameEl.title = displayText;
      }
      if (badgeEl) {
        badgeEl.textContent = `${this.currentCompany.name} · ${this.currentCompany.id}`;
        badgeEl.className = 'badge badge--success';
      }
      if (this.titlebarTitle && this.screenFiscal && !this.screenFiscal.classList.contains('u-hidden')) {
        this.titlebarTitle.textContent = `ContApp · Libros Compra / Venta · ${this.currentCompany.name}`;
      }
    } else {
      if (nameEl) {
        nameEl.textContent = 'Ninguna seleccionada';
        nameEl.title = 'Ninguna seleccionada';
      }
      if (badgeEl) {
        badgeEl.textContent = 'Sin entidad';
        badgeEl.className = 'badge badge--warning';
      }
    }
  }

  renderFiscalBooks() {
    this.updateFiscalHeaderCompany();
    this.renderFiscalTable('ventas');
    this.renderFiscalTable('compras');
    this.renderFiscalResumen();
  }

  renderFiscalTable(kind) {
    const prefix = kind === 'ventas' ? 'lv' : 'lc';
    const tbody = document.getElementById(`${prefix}-table-body`);
    if (!tbody) return;
    const rows = this.getFilteredFiscalRows(kind);
    const totals = this.computeFiscalTotals(rows);

    const setEl = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setEl(`${prefix}-count-badge`, `${rows.length} documento${rows.length === 1 ? '' : 's'}`);
    setEl(`${prefix}-kpi-total`, this.formatCurrency(totals.total));
    setEl(`${prefix}-kpi-base`, this.formatCurrency(totals.taxableBase));
    setEl(`${prefix}-kpi-iva`, this.formatCurrency(totals.ivaAmount));
    setEl(`${prefix}-kpi-ret`, this.formatCurrency(totals.withheldAmount));
    setEl(`${prefix}-tot-total`, this.formatCurrency(totals.total));
    setEl(`${prefix}-tot-exempt`, this.formatCurrency(totals.exempt));
    if (kind === 'ventas') setEl('lv-tot-export', this.formatCurrency(totals.exportAmount));
    setEl(`${prefix}-tot-base`, this.formatCurrency(totals.taxableBase));
    setEl(`${prefix}-tot-iva`, this.formatCurrency(totals.ivaAmount));
    setEl(`${prefix}-tot-ret`, this.formatCurrency(totals.withheldAmount));

    tbody.innerHTML = '';
    if (rows.length === 0) {
      tbody.innerHTML = '<tr><td colspan="16" class="empty-state">Sin operaciones registradas en este período.</td></tr>';
      return;
    }

    rows.forEach((r, idx) => {
      const sign = r.docType === 'NC' ? -1 : 1;
      const tr = document.createElement('tr');
      const docNum = (kind === 'ventas' && r.docTo) ? `${r.docFrom}–${r.docTo}` : r.docFrom;
      const ctrlAfect = [r.control || '-', r.affected ? `Afect: ${r.affected}` : ''].filter(Boolean).join(' · ');
      const voucherInfo = r.voucher ? `${r.voucher}${r.voucherDate ? ` (${r.voucherDate})` : ''}` : '-';
      const midCell = kind === 'ventas'
        ? `<td class="u-text-right">${this.formatCurrency(sign * (Number(r.exportAmount) || 0))}</td>`
        : `<td>${escapeHtml(r.opType)}</td>`;

      tr.innerHTML = `
        <td class="u-text-center u-mono">${idx + 1}</td>
        <td class="u-mono">${escapeHtml(r.date)}</td>
        <td><span class="badge ${r.docType === 'NC' ? 'badge--danger' : 'badge--info'}">${escapeHtml(r.docType)}</span></td>
        <td class="u-mono">${escapeHtml(docNum)}</td>
        <td class="u-mono u-text-muted">${escapeHtml(ctrlAfect)}</td>
        <td class="u-mono">${escapeHtml(r.rif)}</td>
        <td>${escapeHtml(r.name)}</td>
        ${kind === 'compras' ? midCell : ''}
        <td class="u-text-right u-fw-medium">${this.formatCurrency(sign * (Number(r.total) || 0))}</td>
        <td class="u-text-right">${this.formatCurrency(sign * (Number(r.exempt) || 0))}</td>
        ${kind === 'ventas' ? midCell : ''}
        <td class="u-text-right">${this.formatCurrency(sign * (Number(r.taxableBase) || 0))}</td>
        <td class="u-text-right u-mono">${Number(r.rate) || 0}%</td>
        <td class="u-text-right u-text-warning">${this.formatCurrency(sign * (Number(r.ivaAmount) || 0))}</td>
        <td class="u-text-right u-text-success">${this.formatCurrency(sign * (Number(r.withheldAmount) || 0))}</td>
        <td class="u-mono u-text-muted">${escapeHtml(voucherInfo)}</td>
        <td class="u-text-center">
          <button type="button" class="btn btn--danger btn--sm" data-del-fiscal="${escapeHtml(r.id)}" title="Eliminar registro">✕</button>
        </td>
      `;

      tr.querySelector('[data-del-fiscal]').addEventListener('click', async () => {
        if (!confirm(`¿Eliminar este documento (${r.docType} ${r.docFrom}) del Libro de ${kind === 'ventas' ? 'Ventas' : 'Compras'}?`)) return;
        if (kind === 'ventas') {
          this.libroVentas = this.libroVentas.filter(x => x.id !== r.id);
        } else {
          this.libroCompras = this.libroCompras.filter(x => x.id !== r.id);
        }
        await this.persistToExcel();
        this.renderFiscalBooks();
      });

      tbody.appendChild(tr);
    });
  }

  renderFiscalResumen() {
    const ventas = this.getFilteredFiscalRows('ventas');
    const compras = this.getFilteredFiscalRows('compras');
    const vBody = document.getElementById('fiscal-res-ventas-body');
    const cBody = document.getElementById('fiscal-res-compras-body');
    const badge = document.getElementById('fiscal-res-status-badge');

    const cfg = (this.accountantData && this.accountantData.iva) || {};
    const rates = {
      general: Number(cfg.general) || 16,
      reducida: Number(cfg.reducida) || 8,
      adicional: Number(cfg.adicional) || 31
    };
    const classify = (rate) => {
      const r = Number(rate) || 0;
      if (r <= 0) return 'none';
      if (Math.abs(r - rates.reducida) <= 1 || r <= 10) return 'reducida';
      if (r >= 25 || Math.abs(r - rates.adicional) <= 1) return 'adicional';
      return 'general';
    };
    const fmt = (val) => Number(val || 0).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

    const rv = { noGrav: 0, exp: 0, genB: 0, genI: 0, adiB: 0, adiI: 0, redB: 0, redI: 0, ndI: 0, ncI: 0, ret: 0 };
    ventas.forEach(r => {
      const sign = r.docType === 'NC' ? -1 : 1;
      const exV = sign * (Number(r.exempt) || 0);
      const expV = sign * (Number(r.exportAmount) || 0);
      const baseV = sign * (Number(r.taxableBase) || 0);
      const ivaV = sign * (Number(r.ivaAmount) || 0);
      const retV = sign * (Number(r.withheldAmount) || 0);
      if (r.docType === 'ND') rv.ndI += ivaV;
      else if (r.docType === 'NC') rv.ncI += ivaV;
      else {
        rv.noGrav += exV;
        rv.exp += expV;
        const b = classify(r.rate);
        if (b === 'reducida') { rv.redB += baseV; rv.redI += ivaV; }
        else if (b === 'adicional') { rv.adiB += baseV; rv.adiI += ivaV; }
        else if (b === 'general') { rv.genB += baseV; rv.genI += ivaV; }
      }
      rv.ret += retV;
    });
    const totVB = rv.noGrav + rv.exp + rv.genB + rv.adiB + rv.redB;
    const totVI = rv.genI + rv.adiI + rv.redI;
    const totVAdj = rv.ndI + rv.ncI;

    if (vBody) {
      vBody.innerHTML = `
        <tr><td>Ventas internas no gravadas</td><td class="u-text-right">${fmt(rv.noGrav)}</td><td class="u-text-right">0.00</td></tr>
        <tr><td>Ventas de exportación</td><td class="u-text-right">${fmt(rv.exp)}</td><td class="u-text-right">0.00</td></tr>
        <tr><td>Ventas internas gravadas alícuota general</td><td class="u-text-right">${fmt(rv.genB)}</td><td class="u-text-right">${fmt(rv.genI)}</td></tr>
        <tr><td>Ventas internas alícuota general más adicional</td><td class="u-text-right">${fmt(rv.adiB)}</td><td class="u-text-right">${fmt(rv.adiI)}</td></tr>
        <tr><td>Ventas internas gravadas por alícuota reducida</td><td class="u-text-right">${fmt(rv.redB)}</td><td class="u-text-right">${fmt(rv.redI)}</td></tr>
        <tr><td>Menos: ventas a entes públicos no cobradas</td><td class="u-text-right">0.00</td><td class="u-text-right">0.00</td></tr>
        <tr><td>Más: ventas a entes públicos cobradas de períodos anteriores</td><td class="u-text-right">0.00</td><td class="u-text-right">0.00</td></tr>
        <tr class="table__total"><td><strong>Total Ventas y Débitos Fiscales</strong></td><td class="u-text-right"><strong>${fmt(totVB)}</strong></td><td class="u-text-right"><strong>${fmt(totVI)}</strong></td></tr>
        <tr><td colspan="2"><strong>Ajustes a los Débitos Fiscales períodos anteriores:</strong></td><td></td></tr>
        <tr><td>Notas de Débito</td><td></td><td class="u-text-right">${fmt(rv.ndI)}</td></tr>
        <tr><td>Notas de Crédito</td><td></td><td class="u-text-right">${fmt(rv.ncI)}</td></tr>
        <tr class="table__total"><td colspan="2"><strong>Total Ajustes Débitos Fiscales de períodos anteriores:</strong></td><td class="u-text-right"><strong>${fmt(totVAdj)}</strong></td></tr>
        <tr class="table__total"><td colspan="2"><strong>Total Débitos Fiscales</strong></td><td class="u-text-right"><strong>${fmt(totVI + totVAdj)}</strong></td></tr>
        <tr class="table__total"><td colspan="2"><strong>Total retenciones del período</strong></td><td class="u-text-right"><strong>${fmt(rv.ret)}</strong></td></tr>
      `;
    }

    const rc = { noGrav: 0, impGenB: 0, impGenI: 0, impAdiB: 0, impAdiI: 0, impRedB: 0, impRedI: 0, intGenB: 0, intGenI: 0, intAdiB: 0, intAdiI: 0, intRedB: 0, intRedI: 0, ndI: 0, ncI: 0 };
    compras.forEach(r => {
      const sign = r.docType === 'NC' ? -1 : 1;
      const isImp = r.opType === 'Importación' || r.docType === 'IMP';
      const exV = sign * (Number(r.exempt) || 0);
      const baseV = sign * (Number(r.taxableBase) || 0);
      const ivaV = sign * (Number(r.ivaAmount) || 0);
      if (r.docType === 'ND') rc.ndI += ivaV;
      else if (r.docType === 'NC') rc.ncI += ivaV;
      else {
        rc.noGrav += exV;
        const b = classify(r.rate);
        if (isImp) {
          if (b === 'reducida') { rc.impRedB += baseV; rc.impRedI += ivaV; }
          else if (b === 'adicional') { rc.impAdiB += baseV; rc.impAdiI += ivaV; }
          else if (b === 'general') { rc.impGenB += baseV; rc.impGenI += ivaV; }
        } else {
          if (b === 'reducida') { rc.intRedB += baseV; rc.intRedI += ivaV; }
          else if (b === 'adicional') { rc.intAdiB += baseV; rc.intAdiI += ivaV; }
          else if (b === 'general') { rc.intGenB += baseV; rc.intGenI += ivaV; }
        }
      }
    });
    const totCB = rc.noGrav + rc.impGenB + rc.impAdiB + rc.impRedB + rc.intGenB + rc.intAdiB + rc.intRedB;
    const totCI = rc.impGenI + rc.impAdiI + rc.impRedI + rc.intGenI + rc.intAdiI + rc.intRedI;
    const totCAdj = rc.ndI + rc.ncI;

    if (cBody) {
      cBody.innerHTML = `
        <tr><td>Compras no gravadas o sin derecho a crédito fiscal</td><td class="u-text-right">${fmt(rc.noGrav)}</td><td class="u-text-right">0.00</td></tr>
        <tr><td>Importaciones gravadas por alícuota general</td><td class="u-text-right">${fmt(rc.impGenB)}</td><td class="u-text-right">${fmt(rc.impGenI)}</td></tr>
        <tr><td>Importaciones alícuota general más adicional</td><td class="u-text-right">${fmt(rc.impAdiB)}</td><td class="u-text-right">${fmt(rc.impAdiI)}</td></tr>
        <tr><td>Importaciones gravadas por alícuota reducida</td><td class="u-text-right">${fmt(rc.impRedB)}</td><td class="u-text-right">${fmt(rc.impRedI)}</td></tr>
        <tr><td>Compras internas gravadas alícuota general</td><td class="u-text-right">${fmt(rc.intGenB)}</td><td class="u-text-right">${fmt(rc.intGenI)}</td></tr>
        <tr><td>Compras internas alícuota general más adicional</td><td class="u-text-right">${fmt(rc.intAdiB)}</td><td class="u-text-right">${fmt(rc.intAdiI)}</td></tr>
        <tr><td>Compras internas gravadas por alícuota reducida</td><td class="u-text-right">${fmt(rc.intRedB)}</td><td class="u-text-right">${fmt(rc.intRedI)}</td></tr>
        <tr class="table__total"><td><strong>Total Compras y Créditos Fiscales</strong></td><td class="u-text-right"><strong>${fmt(totCB)}</strong></td><td class="u-text-right"><strong>${fmt(totCI)}</strong></td></tr>
        <tr><td colspan="2"><strong>Créditos fiscales totalmente deducibles</strong></td><td class="u-text-right"><strong>${fmt(totCI)}</strong></td></tr>
        <tr><td colspan="2">Créditos fiscales aplicación % prorrata</td><td class="u-text-right">0.00</td></tr>
        <tr class="table__total"><td colspan="2"><strong>Total Créditos Fiscales deducibles</strong></td><td class="u-text-right"><strong>${fmt(totCI)}</strong></td></tr>
        <tr><td colspan="2"><strong>Ajustes a los Créditos Fiscales períodos anteriores:</strong></td><td class="u-text-right">0.00</td></tr>
        <tr><td>Notas de Débito</td><td></td><td class="u-text-right">${fmt(rc.ndI)}</td></tr>
        <tr><td>Notas de Crédito</td><td></td><td class="u-text-right">${fmt(rc.ncI)}</td></tr>
        <tr class="table__total"><td colspan="2"><strong>Total ajustes Créditos Fiscales de períodos anteriores:</strong></td><td class="u-text-right"><strong>${fmt(totCAdj)}</strong></td></tr>
        <tr class="table__total"><td colspan="2"><strong>Total Créditos Fiscales deducibles</strong></td><td class="u-text-right"><strong>${fmt(totCI + totCAdj)}</strong></td></tr>
      `;
    }

    if (badge) {
      const count = ventas.length + compras.length;
      badge.textContent = count === 0 ? 'Sin movimientos' : `${ventas.length} V · ${compras.length} C`;
      badge.className = count === 0 ? 'badge badge--info' : 'badge badge--success';
    }
  }

  getFiscalAiTargetKind() {
    return this.fiscalActiveTab === 'compras' ? 'compras' : 'ventas';
  }

  updateFiscalAiTargetBadge() {
    const badge = document.getElementById('fiscal-ai-target-badge');
    if (!badge) return;
    const isCompras = this.getFiscalAiTargetKind() === 'compras';
    badge.textContent = isCompras ? 'Destino: Libro de Compras' : 'Destino: Libro de Ventas';
    badge.className = `badge ${isCompras ? 'badge--warning' : 'badge--info'}`;
  }

  bindFiscalAi() {
    const dropzone = document.getElementById('fiscal-ai-dropzone');
    const btnPick = document.getElementById('btn-fiscal-ai-pick');
    const btnClear = document.getElementById('btn-fiscal-ai-clear');
    const btnAnalyze = document.getElementById('btn-fiscal-ai-analyze');
    const form = document.getElementById('fiscal-ai-form');
    if (!dropzone) return;

    const handlePick = async () => {
      if (!window.electronAPI || !window.electronAPI.aiPickImage) return;
      const res = await window.electronAPI.aiPickImage();
      if (!res || res.canceled) return;
      if (res.error) {
        alert(res.error);
        return;
      }
      this.setFiscalAiAttachment(res.kind === 'document' ? res : { kind: 'image', ...res });
    };

    if (btnPick) btnPick.addEventListener('click', handlePick);
    dropzone.addEventListener('click', handlePick);
    dropzone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handlePick();
      }
    });
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('is-dragover');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('is-dragover'));
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('is-dragover');
      const file = e.dataTransfer && e.dataTransfer.files ? e.dataTransfer.files[0] : null;
      if (!file) return;
      const lower = (file.name || '').toLowerCase();
      const isImg = ['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || /\.(png|jpe?g|webp)$/.test(lower);
      const isDoc = /\.(pdf|docx|xlsx|xls|csv)$/.test(lower);
      if (!isImg && !isDoc) {
        alert('Formato no compatible. Usa PNG, JPG, WEBP, PDF, DOCX, XLSX, XLS o CSV.');
        return;
      }
      const maxBytes = isImg ? 12 * 1024 * 1024 : 20 * 1024 * 1024;
      if (file.size > maxBytes) {
        alert(`El archivo supera el límite de ${isImg ? 12 : 20} MB.`);
        return;
      }
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = String(reader.result || '');
        const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : '';
        if (!base64) return;
        if (isDoc && window.electronAPI && window.electronAPI.aiReadFile) {
          const parsed = await window.electronAPI.aiReadFile({ fileName: file.name, base64 });
          if (!parsed || parsed.error) {
            alert((parsed && parsed.error) || 'No se pudo leer el documento.');
            return;
          }
          this.setFiscalAiAttachment(parsed);
        } else {
          this.setFiscalAiAttachment({
            kind: 'image',
            fileName: file.name,
            mimeType: file.type || (lower.endsWith('.png') ? 'image/png' : lower.endsWith('.webp') ? 'image/webp' : 'image/jpeg'),
            base64,
            dataUrl
          });
        }
      };
      reader.readAsDataURL(file);
    });

    if (btnClear) btnClear.addEventListener('click', () => this.clearFiscalAiAttachment());
    if (btnAnalyze) btnAnalyze.addEventListener('click', () => this.analyzeFiscalFile());
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.sendFiscalAiCorrection();
      });
    }
    this.updateFiscalAiTargetBadge();
  }

  setFiscalAiAttachment(item) {
    this.fiscalAiFile = item;
    const isDoc = item && item.kind === 'document';
    const preview = document.getElementById('fiscal-ai-preview');
    const docPreview = document.getElementById('fiscal-ai-doc-preview');
    const docBadge = document.getElementById('fiscal-ai-doc-badge');
    const docMeta = document.getElementById('fiscal-ai-doc-meta');
    const empty = document.getElementById('fiscal-ai-dropzone-empty');
    const nameEl = document.getElementById('fiscal-ai-file-name');
    const btnClear = document.getElementById('btn-fiscal-ai-clear');
    const btnAnalyze = document.getElementById('btn-fiscal-ai-analyze');

    if (preview) {
      if (isDoc) {
        preview.removeAttribute('src');
        preview.classList.add('u-hidden');
      } else {
        preview.src = item.dataUrl;
        preview.classList.remove('u-hidden');
      }
    }
    if (docPreview) docPreview.classList.toggle('u-hidden', !isDoc);
    if (isDoc && docBadge) docBadge.textContent = item.docType || 'Documento';
    if (isDoc && docMeta) docMeta.textContent = `${item.charCount || 0} caracteres extraídos${item.truncated ? ' (truncado)' : ''}`;
    if (empty) empty.classList.add('u-hidden');
    if (nameEl) {
      nameEl.textContent = item.fileName;
      nameEl.classList.remove('u-hidden');
    }
    if (btnClear) btnClear.classList.remove('u-hidden');
    if (btnAnalyze) btnAnalyze.disabled = this.fiscalAiBusy;
  }

  clearFiscalAiAttachment() {
    this.fiscalAiFile = null;
    const preview = document.getElementById('fiscal-ai-preview');
    const docPreview = document.getElementById('fiscal-ai-doc-preview');
    const docMeta = document.getElementById('fiscal-ai-doc-meta');
    const empty = document.getElementById('fiscal-ai-dropzone-empty');
    const nameEl = document.getElementById('fiscal-ai-file-name');
    const btnClear = document.getElementById('btn-fiscal-ai-clear');
    const btnAnalyze = document.getElementById('btn-fiscal-ai-analyze');
    if (preview) {
      preview.removeAttribute('src');
      preview.classList.add('u-hidden');
    }
    if (docPreview) docPreview.classList.add('u-hidden');
    if (docMeta) docMeta.textContent = '';
    if (empty) empty.classList.remove('u-hidden');
    if (nameEl) {
      nameEl.textContent = '';
      nameEl.classList.add('u-hidden');
    }
    if (btnClear) btnClear.classList.add('u-hidden');
    if (btnAnalyze) btnAnalyze.disabled = true;
  }

  appendFiscalAiMessage(kind, text) {
    const box = document.getElementById('fiscal-ai-messages');
    if (!box) return;
    const div = document.createElement('div');
    const cls = kind === 'user' ? 'ai-msg--user' : (kind === 'error' ? 'ai-msg--error' : 'ai-msg--assistant');
    div.className = `ai-msg ${cls}`;
    div.textContent = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  setFiscalAiBusy(busy) {
    this.fiscalAiBusy = busy;
    const btnAnalyze = document.getElementById('btn-fiscal-ai-analyze');
    const btnSend = document.getElementById('btn-fiscal-ai-send');
    const input = document.getElementById('fiscal-ai-input');
    if (btnAnalyze) btnAnalyze.disabled = busy || !this.fiscalAiFile;
    if (btnSend) btnSend.disabled = busy;
    if (input) input.disabled = busy;
  }

  applyFiscalRecord(record, kind) {
    if (!record) return;
    const prefix = kind === 'compras' ? 'lc' : 'lv';
    const setVal = (id, v) => {
      const el = document.getElementById(`${prefix}-${id}`);
      if (!el || v === undefined || v === null || v === '') return;
      el.value = String(v);
    };
    setVal('date', record.date);
    setVal('doctype', record.docType);
    setVal('optype', record.opType);
    setVal('rif', record.rif);
    setVal('name', record.name);
    setVal('from', record.docFrom);
    if (prefix === 'lv') setVal('to', record.docTo);
    setVal('control', record.control);
    setVal('affected', record.affected);
    setVal('base', record.taxableBase > 0 ? record.taxableBase : '');
    setVal('rate', record.rate >= 0 ? record.rate : 16);
    setVal('exempt', record.exempt > 0 ? record.exempt : '');
    if (prefix === 'lv') setVal('export', record.exportAmount > 0 ? record.exportAmount : '');
    setVal('ret-pct', String(record.withheldPct || 0));
    setVal('voucher', record.voucher);
    setVal('voucher-date', record.voucherDate);
    this.updateFiscalFormPreview(prefix);
  }

  async analyzeFiscalFile() {
    if (!this.fiscalAiFile || this.fiscalAiBusy) return;
    if (!window.electronAPI || !window.electronAPI.aiAnalyzeFiscal) return;
    const kind = this.getFiscalAiTargetKind();
    const isDoc = this.fiscalAiFile.kind === 'document';
    const noteEl = document.getElementById('fiscal-ai-note');
    const note = noteEl ? noteEl.value.trim() : '';
    const tag = isDoc ? `${this.fiscalAiFile.docType || 'Doc'}: ${this.fiscalAiFile.fileName}` : `Foto: ${this.fiscalAiFile.fileName}`;
    this.appendFiscalAiMessage('user', `[${tag} → ${kind === 'compras' ? 'Compras' : 'Ventas'}]${note ? `\n${note}` : ''}`);
    this.setFiscalAiBusy(true);
    try {
      const res = await window.electronAPI.aiAnalyzeFiscal({
        kind,
        imageBase64: isDoc ? '' : this.fiscalAiFile.base64,
        mimeType: isDoc ? '' : this.fiscalAiFile.mimeType,
        documentText: isDoc ? this.fiscalAiFile.text : '',
        documentName: isDoc ? this.fiscalAiFile.fileName : '',
        docType: isDoc ? this.fiscalAiFile.docType : '',
        iva: this.accountantData ? this.accountantData.iva : null,
        note,
        currentDate: document.getElementById(`${kind === 'compras' ? 'lc' : 'lv'}-date`)?.value || ''
      });
      if (!res || !res.success) {
        this.appendFiscalAiMessage('error', (res && res.error) || 'No se pudo analizar el documento.');
        return;
      }
      this.applyFiscalRecord(res.record, kind);
      this.appendFiscalAiMessage('assistant', res.reply);
      this.fiscalAiMessages.push(
        { role: 'user', text: `Analiza "${this.fiscalAiFile.fileName}" para Libro de ${kind}. ${note}`.trim() },
        { role: 'assistant', text: JSON.stringify({ reply: res.reply, record: res.record }) }
      );
    } finally {
      this.setFiscalAiBusy(false);
    }
  }

  async sendFiscalAiCorrection() {
    if (this.fiscalAiBusy) return;
    if (!window.electronAPI || !window.electronAPI.aiChatFiscal) return;
    const input = document.getElementById('fiscal-ai-input');
    const text = input ? input.value.trim() : '';
    if (!text) return;
    input.value = '';
    const kind = this.getFiscalAiTargetKind();
    const prefix = kind === 'compras' ? 'lc' : 'lv';
    this.appendFiscalAiMessage('user', text);
    const nextHistory = [...this.fiscalAiMessages, { role: 'user', text }];
    this.setFiscalAiBusy(true);
    try {
      const isDoc = Boolean(this.fiscalAiFile && this.fiscalAiFile.kind === 'document');
      const res = await window.electronAPI.aiChatFiscal({
        kind,
        messages: nextHistory,
        currentRecord: this.readFiscalFormValues(prefix),
        imageBase64: (this.fiscalAiFile && !isDoc) ? this.fiscalAiFile.base64 : '',
        mimeType: (this.fiscalAiFile && !isDoc) ? this.fiscalAiFile.mimeType : '',
        documentText: isDoc ? this.fiscalAiFile.text : '',
        documentName: isDoc ? this.fiscalAiFile.fileName : '',
        docType: isDoc ? this.fiscalAiFile.docType : '',
        iva: this.accountantData ? this.accountantData.iva : null
      });
      if (!res || !res.success) {
        this.appendFiscalAiMessage('error', (res && res.error) || 'No se pudo aplicar la corrección.');
        return;
      }
      this.applyFiscalRecord(res.record, kind);
      this.appendFiscalAiMessage('assistant', res.reply);
      this.fiscalAiMessages = [
        ...nextHistory,
        { role: 'assistant', text: JSON.stringify({ reply: res.reply, record: res.record }) }
      ].slice(-12);
    } finally {
      this.setFiscalAiBusy(false);
    }
  }

  bindTokenGate() {
    const btnOpen = document.getElementById('btn-open-token-modal');
    const btnClose = document.getElementById('btn-token-modal-close');
    const btnActivate = document.getElementById('btn-activate-token');
    const btnOpenNotepad = document.getElementById('btn-open-notepad-license');
    const btnModalOpenNotepad = document.getElementById('btn-modal-open-notepad');
    const modal = document.getElementById('token-modal');
    const input = document.getElementById('token-input');
    const errEl = document.getElementById('token-error-msg');

    const openNotepad = async () => {
      if (window.electronAPI && window.electronAPI.openLicenseFile) {
        const res = await window.electronAPI.openLicenseFile();
        if (res && !res.success) alert(`No se pudo abrir el archivo: ${res.error}`);
      }
    };
    if (btnOpenNotepad) btnOpenNotepad.addEventListener('click', openNotepad);
    if (btnModalOpenNotepad) btnModalOpenNotepad.addEventListener('click', openNotepad);

    if (btnOpen && modal) {
      btnOpen.addEventListener('click', () => {
        if (errEl) errEl.classList.add('u-hidden');
        if (input) input.value = '';
        if (btnClose && this.tokenStatus && this.tokenStatus.valid) {
          btnClose.classList.remove('u-hidden');
        }
        modal.classList.add('is-open');
      });
    }
    if (btnClose && modal) {
      btnClose.addEventListener('click', () => {
        if (this.tokenStatus && this.tokenStatus.valid) {
          modal.classList.remove('is-open');
        }
      });
    }
    if (btnActivate) {
      btnActivate.addEventListener('click', async () => {
        if (!window.electronAPI || !window.electronAPI.activateToken) return;
        const val = input ? input.value.trim() : '';
        let res;
        if (val) {
          res = await window.electronAPI.activateToken(val);
        } else if (window.electronAPI.revalidateNotepad) {
          const npRes = await window.electronAPI.revalidateNotepad();
          if (!npRes || !npRes.attempted) {
            if (errEl) {
              errEl.textContent = 'Ingresa una clave de activación o pégala tras "CLAVE=" en VALIDACION_CONTAPP.txt.';
              errEl.classList.remove('u-hidden');
            }
            return;
          }
          res = npRes;
        } else {
          res = await window.electronAPI.activateToken('');
        }
        if (!res || !res.success) {
          if (errEl) {
            errEl.textContent = (res && res.error) || 'Clave inválida. No corresponde a una clave autorizada.';
            errEl.classList.remove('u-hidden');
          }
          return;
        }
        if (errEl) errEl.classList.add('u-hidden');
        if (input) input.value = '';
        this.tokenStatus = res.status;
        this.renderTokenStatus();
        if (modal) modal.classList.remove('is-open');
        if (this.appSettings && this.appSettings.shouldPromptStartup && this.startupModal) {
          this.startupModal.classList.add('is-open');
        }
      });
    }
  }

  async initTokenStatus() {
    if (!window.electronAPI || !window.electronAPI.getTokenStatus) return;
    try {
      this.tokenStatus = await window.electronAPI.getTokenStatus();
      this.renderTokenStatus();
      if (!this.tokenStatus.valid) {
        const modal = document.getElementById('token-modal');
        const btnClose = document.getElementById('btn-token-modal-close');
        const msgEl = document.getElementById('token-modal-msg');
        if (btnClose) btnClose.classList.add('u-hidden');
        if (msgEl) {
          msgEl.textContent = this.tokenStatus.reason === 'trial_expired'
            ? 'Tu mes de prueba gratuita ha finalizado. Ingresa una clave válida (o guárdala en VALIDACION_CONTAPP.txt) para activar 3 meses más.'
            : this.tokenStatus.reason === 'expired'
              ? 'Tu licencia de 3 meses ha vencido. Ingresa una nueva clave válida para continuar.'
              : 'Ingresa una clave válida para activar Contapp por 3 meses (90 días).';
        }
        if (modal) modal.classList.add('is-open');
      }
    } catch {}
  }

  renderTokenStatus() {
    const st = this.tokenStatus;
    if (!st) return;
    const badge = document.getElementById('token-status-badge');
    const detail = document.getElementById('token-status-detail');
    if (st.valid) {
      const expDate = new Date(st.expiresAt).toLocaleDateString('es-ES');
      const isTrial = st.mode === 'trial';
      if (badge) {
        badge.textContent = isTrial
          ? `Prueba · ${st.daysLeft} día${st.daysLeft === 1 ? '' : 's'}`
          : `Activa · ${st.daysLeft} día${st.daysLeft === 1 ? '' : 's'}`;
        badge.className = `badge ${st.daysLeft <= 5 ? 'badge--warning' : (isTrial ? 'badge--info' : 'badge--success')}`;
      }
      if (detail) {
        detail.textContent = isTrial
          ? `Prueba completa de 1 mes activa (todas las funciones) · Vence el ${expDate}.`
          : `Clave ${st.tokenHint} · Vence el ${expDate} (${st.usedCount} usada${st.usedCount === 1 ? '' : 's'}).`;
      }
    } else {
      if (badge) {
        badge.textContent = st.reason === 'trial_expired' ? 'Prueba vencida' : (st.reason === 'expired' ? 'Vencida' : 'Sin activar');
        badge.className = 'badge badge--danger';
      }
      if (detail) {
        detail.textContent = st.reason === 'trial_expired'
          ? 'Tu mes de prueba finalizó. Pulsa Activar Clave o edita VALIDACION_CONTAPP.txt.'
          : 'Sin licencia activa. Pulsa Activar Clave para ingresar una licencia válida (90 días).';
      }
    }
  }

  formatCurrency(val) {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(val || 0);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.app = new AccountingApp();
});
