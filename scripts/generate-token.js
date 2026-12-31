const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const TOKEN_SALT = 'contapp-internal-token-v1';
const count = Math.max(1, parseInt(process.argv[2], 10) || 10);
const duracionDias = Math.max(1, parseInt(process.argv[3], 10) || 90);

function randomBlock() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(4);
  let out = '';
  for (let i = 0; i < 4; i++) {
    out += chars[bytes[i] % chars.length];
  }
  return out;
}

function generateKey() {
  const body = `${randomBlock()}-${randomBlock()}`;
  const checksum = crypto.createHash('sha256').update(`${TOKEN_SALT}|${body}`).digest('hex').slice(0, 4).toUpperCase();
  return `CTAP-${body}-${checksum}`;
}

function appendKeysToFile(filePath, newEntries) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  let data = { version: 1, claves: [] };
  if (fs.existsSync(filePath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      if (parsed && Array.isArray(parsed.claves)) data = parsed;
    } catch { }
  }
  const existing = new Set(data.claves.map(c => String(c.key || '').toUpperCase()));
  newEntries.forEach(entry => {
    if (!existing.has(entry.key)) {
      data.claves.push(entry);
      existing.add(entry.key);
    }
  });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

const generated = [];
for (let i = 0; i < count; i++) {
  const entry = {
    key: generateKey(),
    duracionDias,
    usada: false,
    usadaEn: null
  };
  generated.push(entry);
  console.log(entry.key);
}

const assetsFile = path.join(__dirname, '..', 'assets', 'claves.json');
appendKeysToFile(assetsFile, generated);
console.log(`\nGuardadas ${generated.length} clave(s) (${duracionDias} días) en assets/claves.json`);
