// Generación del HTML imprimible de los reportes (se convierte a PDF en el proceso principal).
// Expone window.PdfReports.build(app, kinds) → { html, title }.
(function () {
  const REPORTS = {
    mayor: { label: 'Libro Mayor', render: renderMayor },
    diario: { label: 'Libro Diario', render: renderDiario },
    comprobacion: { label: 'Balance de Comprobación', render: renderComprobacion },
    resultados: { label: 'Estado de Ganancias y Pérdidas', render: renderResultados },
    balance: { label: 'Balance General', render: renderBalance, ownHeader: true },
    ventas: { label: 'LIBRO DE VENTAS IVA', render: renderVentas, ownHeader: true, landscape: true },
    compras: { label: 'LIBRO DE COMPRAS IVA', render: renderCompras, ownHeader: true, landscape: true }
  };

  const esc = (str) => String(str ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const STYLES = `
    @page { size: A4; margin: 16mm 14mm; }
    @page fiscal { size: A4 landscape; margin: 7mm 7mm; }
    .report--landscape { page: fiscal; }
    .fiscal-block { margin-bottom: 12px; }
    .fiscal-block:last-child { margin-bottom: 0; }
    .fiscal-head { margin-bottom: 4px; color: #000000; font-family: Arial, 'Segoe UI', sans-serif; }
    .fiscal-head__top { display: flex; justify-content: space-between; align-items: flex-start; font-size: 7.5px; line-height: 1.3; }
    .fiscal-head__company { font-size: 8.5px; font-weight: 700; text-transform: uppercase; }
    .fiscal-head__title { text-align: center; margin: 3px 0 1px; font-size: 10px; font-weight: 700; text-transform: uppercase; }
    .fiscal-head__period { text-align: center; font-size: 7.5px; font-weight: 600; text-transform: uppercase; margin-bottom: 3px; }
    .fiscal-table { width: 100%; border-collapse: collapse; margin: 0 0 5px; font-family: Arial, 'Segoe UI', sans-serif; font-size: 6.5px; color: #000000; }
    .fiscal-table th, .fiscal-table td { border: 1px solid #000000; padding: 1.5px 2.5px; text-align: left; }
    .fiscal-table th { background: #d9d9d9; color: #000000; font-size: 6px; font-weight: 700; text-align: center; vertical-align: middle; line-height: 1.15; }
    .fiscal-table .num { text-align: right; white-space: nowrap; }
    .fiscal-table .ctr { text-align: center; white-space: nowrap; }
    .fiscal-table .tot td { font-weight: 700; background: #ffffff; border-top: 1.5px solid #000000; font-size: 6.5px; }
    .fiscal-summary-wrap { display: flex; justify-content: flex-start; margin-top: 4px; page-break-inside: avoid; }
    .fiscal-summary { width: 340px; margin: 0; font-family: Arial, 'Segoe UI', sans-serif; font-size: 6.5px; color: #000000; border-collapse: collapse; }
    .fiscal-summary th, .fiscal-summary td { border: 1px solid #000000; padding: 1.5px 4px; line-height: 1.2; }
    .fiscal-summary th { background: #d9d9d9; color: #000000; font-size: 6.3px; font-weight: 700; text-align: left; }
    .fiscal-summary th.num { text-align: right; }
    .fiscal-summary .num { text-align: right; white-space: nowrap; }
    .fiscal-summary .bold-row td { font-weight: 700; }
    * { box-sizing: border-box; }
    body { margin: 0; color: #1f2937; font: 11px/1.45 'Segoe UI', Arial, sans-serif; }
    .report { page-break-after: always; }
    .report:last-child { page-break-after: auto; }
    .head { padding-bottom: 8px; margin-bottom: 14px; border-bottom: 2px solid #4f6df5; }
    .head__company { font-size: 15px; font-weight: 700; }
    .head__title { margin-top: 2px; font-size: 13px; font-weight: 600; color: #4f6df5; text-transform: uppercase; letter-spacing: .04em; }
    .head__meta { margin-top: 2px; color: #6b7280; font-size: 10px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 14px; }
    th, td { padding: 5px 8px; text-align: left; border-bottom: 1px solid #e6e9f0; }
    th { color: #6b7280; font-size: 9.5px; text-transform: uppercase; letter-spacing: .05em; background: #f4f6fb; }
    .num { text-align: right; white-space: nowrap; }
    .ctr { text-align: center; }
    .mono { font-family: Consolas, monospace; }
    .card-title { margin: 12px 0 4px; padding: 5px 8px; font-weight: 700; background: #eef1fe; border-left: 3px solid #4f6df5; page-break-after: avoid; }
    .card-title span { font-weight: 500; color: #6b7280; }
    .group td { padding-top: 10px; color: #6b7280; font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; border-bottom: 0; }
    .sub td { font-weight: 600; color: #4f6df5; background: #f8f9fc; }
    .total td { font-weight: 700; font-size: 12px; background: #f4f6fb; border-top: 2px solid #cfd4e0; }
    .foot td { font-weight: 700; background: #f4f6fb; border-top: 1px solid #cfd4e0; }
    .empty { padding: 18px; text-align: center; color: #6b7280; border: 1px dashed #cfd4e0; }
    .entry { page-break-inside: avoid; margin-bottom: 10px; }
    .ledger { page-break-inside: avoid; }
    .bg { width: 100%; max-width: 560px; margin: 0 auto; border: 1px solid #cfd4e0; }
    .bg td { padding: 3px 8px; border-bottom: 0; }
    .bg .title td { padding: 8px; text-align: center; font-weight: 700; color: #ffffff; background: #4f6df5; }
    .bg .title .t1 { font-size: 15px; } .bg .title .t2 { font-size: 14px; } .bg .title .t3 { font-size: 12px; }
    .bg .sec td { text-align: center; font-weight: 700; background: #fff; border-top: 1px solid #cfd4e0; }
    .bg .grp td:first-child, .bg .item td:first-child, .bg .tot td:first-child { background: #eef1fe; }
    .bg .grp td { font-weight: 700; }
    .bg .sub { background: #dbe2fd; color: #3f5bd9; font-weight: 600; }
    .bg .tot td { font-weight: 700; }
    .bg .tot td:last-child { border-top: 1px solid #1f2937; }
    .bg .amt { width: 20%; text-align: right; white-space: nowrap; }
    .ok { color: #1bb99a; } .bad { color: #f0526f; }
    tr { page-break-inside: avoid; }
    thead { display: table-header-group; }
  `;

  function build(app, kinds) {
    const company = app.currentCompany || { id: '', name: '' };
    const now = new Date().toLocaleString('es-ES');
    const ctx = {
      app,
      money: (v) => app.formatCurrency(v),
      company,
      balances: app.calculateAccountBalances(),
      head(title) {
        return `<div class="head">
          <div class="head__company">${esc(company.name)}</div>
          <div class="head__title">${esc(title)}</div>
          <div class="head__meta">RIF: ${esc(company.id)} &bull; Generado: ${esc(now)}</div>
        </div>`;
      }
    };

    const validKinds = kinds.filter(k => REPORTS[k]);
    const combineFiscal = validKinds.includes('ventas') && validKinds.includes('compras');
    const sections = [];

    if (combineFiscal) {
      validKinds.filter(k => k !== 'ventas' && k !== 'compras').forEach(k => {
        sections.push(`<section class="report${REPORTS[k].landscape ? ' report--landscape' : ''}">${REPORTS[k].ownHeader ? '' : ctx.head(REPORTS[k].label)}${REPORTS[k].render(ctx)}</section>`);
      });
      sections.push(`<section class="report report--landscape">${renderVentas(ctx)}${renderCompras(ctx)}</section>`);
    } else {
      validKinds.forEach(k => {
        sections.push(`<section class="report${REPORTS[k].landscape ? ' report--landscape' : ''}">${REPORTS[k].ownHeader ? '' : ctx.head(REPORTS[k].label)}${REPORTS[k].render(ctx)}</section>`);
      });
    }

    const body = sections.join('');

    return {
      title: combineFiscal ? 'Libros de Ventas y Compras IVA' : (validKinds.length === 1 ? REPORTS[validKinds[0]].label : 'Reportes contables'),
      html: `<!doctype html><html lang="es"><head><meta charset="UTF-8"><title>Reportes</title><style>${STYLES}</style></head><body>${body}</body></html>`
    };
  }

  function renderMayor({ app, money }) {
    const ledger = app.buildLedger();
    if (ledger.length === 0) return '<div class="empty">Sin movimientos para mayorizar.</div>';
    const m = (v) => (v > 0 ? money(v) : '');
    return ledger.map(l => `
      <div class="ledger">
        <div class="card-title"><span class="mono">${esc(l.account.code)}</span> &bull; ${esc(l.account.name)} <span>(${esc(l.account.category)})</span></div>
        <table>
          <thead><tr><th style="width:14%">Fecha</th><th>Concepto</th><th class="num" style="width:16%">Debe</th><th class="num" style="width:16%">Haber</th><th class="num" style="width:16%">Saldo</th></tr></thead>
          <tbody>${l.rows.map(r => `<tr><td>${esc(r.date)}</td><td>${esc(r.concept)}</td><td class="num">${m(r.debit)}</td><td class="num">${m(r.credit)}</td><td class="num">${money(r.balance)}</td></tr>`).join('')}</tbody>
          <tfoot><tr class="foot"><td colspan="2">SUMAS</td><td class="num">${money(l.totalDebit)}</td><td class="num">${money(l.totalCredit)}</td><td class="num">${money(l.balance)}</td></tr></tfoot>
        </table>
      </div>`).join('');
  }

  function renderDiario({ app, money }) {
    if (app.entries.length === 0) return '<div class="empty">No hay asientos registrados.</div>';
    const sorted = [...app.entries].sort((a, b) =>
      String(a.date).localeCompare(String(b.date)) || a.number - b.number);
    let sumD = 0;
    let sumH = 0;
    const html = sorted.map(e => {
      e.lines.forEach(l => { sumD += l.debit; sumH += l.credit; });
      return `
      <div class="entry">
        <div class="card-title">Asiento ${esc(e.code || e.number)} &bull; ${esc(e.date)} <span>${esc(e.concept)}</span></div>
        <table>
          <thead><tr><th style="width:12%">Código</th><th>Cuenta</th><th class="num" style="width:16%">Debe</th><th class="num" style="width:16%">Haber</th></tr></thead>
          <tbody>${e.lines.map(l => `<tr><td class="mono">${esc(l.code)}</td><td>${esc(l.name)}</td><td class="num">${l.debit > 0 ? money(l.debit) : ''}</td><td class="num">${l.credit > 0 ? money(l.credit) : ''}</td></tr>`).join('')}</tbody>
        </table>
      </div>`;
    }).join('');
    return `${html}<table><tr class="total"><td>TOTAL LIBRO DIARIO (${sorted.length} asientos)</td><td class="num" style="width:16%">${money(sumD)}</td><td class="num" style="width:16%">${money(sumH)}</td></tr></table>`;
  }

  function renderComprobacion({ app, money, balances }) {
    let sD = 0, sH = 0, sDeu = 0, sAcr = 0, ingresos = 0, gastos = 0;
    const rows = app.accounts.map((acc, i) => {
      const b = balances[acc.code];
      const d = b ? b.totalDebit : 0;
      const h = b ? b.totalCredit : 0;
      const diff = d - h;
      const deu = diff > 0 ? diff : 0;
      const acr = diff < 0 ? -diff : 0;
      sD += d; sH += h; sDeu += deu; sAcr += acr;
      if (b && b.type === 'INGRESO') ingresos += b.netBalance;
      if (b && b.type === 'GASTO') gastos += b.netBalance;
      if (!d && !h) return '';
      return `<tr><td>${esc(acc.name)}</td><td class="ctr mono">${i + 1}</td><td class="num">${d > 0 ? money(d) : ''}</td><td class="num">${h > 0 ? money(h) : ''}</td><td class="num">${deu > 0 ? money(deu) : ''}</td><td class="num">${acr > 0 ? money(acr) : ''}</td></tr>`;
    }).join('');
    const util = ingresos - gastos;
    const cuadra = Math.abs(sD - sH) < 0.01 && Math.abs(sDeu - sAcr) < 0.01;
    return `
      <table>
        <thead>
          <tr><th rowspan="2">Nombre de las cuentas</th><th rowspan="2" class="ctr">Folio</th><th colspan="2" class="ctr">Movimientos</th><th colspan="2" class="ctr">Saldos</th></tr>
          <tr><th class="num">Debe</th><th class="num">Haber</th><th class="num">Deudor</th><th class="num">Acreedor</th></tr>
        </thead>
        <tbody>${rows || '<tr><td colspan="6" class="ctr">Sin movimientos</td></tr>'}</tbody>
        <tfoot>
          <tr class="foot"><td colspan="2">SUMAS</td><td class="num">${money(sD)}</td><td class="num">${money(sH)}</td><td class="num">${money(sDeu)}</td><td class="num">${money(sAcr)}</td></tr>
          <tr class="foot"><td colspan="2">UTILIDAD DEL EJERCICIO</td><td></td><td></td><td class="num">${util < 0 ? money(-util) : ''}</td><td class="num">${util > 0 ? money(util) : ''}</td></tr>
          <tr class="total"><td colspan="2">TOTALES</td><td class="num">${money(sD)}</td><td class="num">${money(sH)}</td><td class="num">${money(sDeu + (util < 0 ? -util : 0))}</td><td class="num">${money(sAcr + (util > 0 ? util : 0))}</td></tr>
        </tfoot>
      </table>
      <div class="${cuadra ? 'ok' : 'bad'}">${cuadra ? 'Balanza cuadrada: movimientos y saldos.' : 'Descuadre detectado en la balanza.'}</div>`;
  }

  // Filas de un grupo: título, cuentas con saldo y subtotal
  function group(title, list, money, subtotalLabel) {
    const total = list.reduce((s, b) => s + b.netBalance, 0);
    const rows = list.map(b => `<tr><td>${esc(b.name)}</td><td class="num">${money(b.netBalance)}</td></tr>`).join('');
    return { total, html: `<tr class="group"><td colspan="2">${esc(title)}</td></tr>${rows}${subtotalLabel ? `<tr class="sub"><td>${esc(subtotalLabel)}</td><td class="num">${money(total)}</td></tr>` : ''}` };
  }

  function result(balances) {
    const act = Object.values(balances).filter(b => b.netBalance !== 0);
    const ingresos = act.filter(b => b.type === 'INGRESO');
    const costos = act.filter(b => b.type === 'GASTO' && b.category.includes('Costos'));
    const gastos = act.filter(b => b.type === 'GASTO' && !b.category.includes('Costos'));
    const sum = (l) => l.reduce((s, b) => s + b.netBalance, 0);
    const bruta = sum(ingresos) - sum(costos);
    return { ingresos, costos, gastos, bruta, neta: bruta - sum(gastos) };
  }

  function renderResultados({ money, balances }) {
    const r = result(balances);
    const ing = group('(+) Ingresos Operacionales', r.ingresos, money, 'Total Ingresos');
    const cos = group('(-) Costo de Ventas', r.costos, money, 'Total Costo de Ventas');
    const gas = group('(-) Gastos Operativos y de Administración', r.gastos, money, 'Total Gastos Operativos');
    return `<table>
      <thead><tr><th>Concepto contable</th><th class="num" style="width:22%">Importe</th></tr></thead>
      <tbody>${ing.html}${cos.html}
        <tr class="sub"><td>UTILIDAD BRUTA</td><td class="num">${money(r.bruta)}</td></tr>
        ${gas.html}
        <tr class="total"><td>UTILIDAD NETA DEL EJERCICIO</td><td class="num ${r.neta >= 0 ? 'ok' : 'bad'}">${money(r.neta)}</td></tr>
      </tbody></table>`;
  }

  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  function longDate(iso, pad) {
    const [y, m, d] = String(iso).split('-').map(Number);
    if (!y || !m || !d) return '';
    return `${pad ? String(d).padStart(2, '0') : d} de ${MESES[m - 1]} de ${y}`;
  }

  // Estructura de hoja contable: cuentas en la 1.ª columna, subtotal de grupo en la 2.ª
  // y total de sección en la 3.ª.
  function renderBalance({ app, money, balances, company }) {
    const act = Object.values(balances).filter(b => b.netBalance !== 0);
    const pick = (type, pred) => act.filter(b => b.type === type && pred(b));
    const { neta } = result(balances);
    const sum = (l) => l.reduce((s, b) => s + b.netBalance, 0);

    const dates = app.entries.map(e => e.date).filter(Boolean).sort();
    const today = new Date().toISOString().split('T')[0];
    const period = `Del ${longDate(dates[0] || today, true)} al ${longDate(dates[dates.length - 1] || today, false)}`;

    // Grupo: cabecera, cuentas (col. 1) y subtotal en la última cuenta (col. 2)
    const grp = (title, list, extra) => {
      const items = list.map(b => [b.name, b.netBalance]).concat(extra || []);
      const total = items.reduce((s, [, v]) => s + v, 0);
      const rows = items.length
        ? items.map(([n, v], i) => `<tr class="item"><td>${esc(n)}</td><td class="amt">${money(v)}</td>${i === items.length - 1 ? `<td class="amt sub">${money(total)}</td>` : '<td></td>'}<td></td></tr>`).join('')
        : `<tr class="item"><td>Sin saldos</td><td></td><td class="amt sub">${money(0)}</td><td></td></tr>`;
      return { total, html: `<tr class="grp"><td colspan="4">${esc(title)}</td></tr>${rows}` };
    };

    const sectionHtml = (groups) => groups.map(g => g.html).join('');

    const ac = grp('ACTIVOS CIRCULANTES', pick('ACTIVO', b => b.category === 'Activo Corriente'));
    const anc = grp('ACTIVOS FIJOS', pick('ACTIVO', b => b.category !== 'Activo Corriente'));
    const pc = grp('PASIVOS CIRCULANTES', pick('PASIVO', b => b.category === 'Pasivo Corriente'));
    const pnc = grp('PASIVOS FIJOS', pick('PASIVO', b => b.category !== 'Pasivo Corriente'));
    const pat = grp('PATRIMONIO NETO', pick('PATRIMONIO', () => true), [['Utilidad neta del ejercicio', neta]]);

    const totalActivo = ac.total + anc.total;
    const totalPasivo = pc.total + pnc.total;
    const totalPasPat = totalPasivo + pat.total;
    const cuadra = Math.abs(totalActivo - totalPasPat) < 0.01;
    const total = (label, v) => `<tr class="tot"><td>${label}</td><td></td><td></td><td class="amt">${money(v)}</td></tr>`;

    return `<table class="bg">
      <tr class="title"><td colspan="4"><div class="t1">${esc(company.name)}</div><div class="t2">BALANCE GENERAL</div><div class="t3">${esc(period)}</div></td></tr>
      <tr class="sec"><td colspan="4">ACTIVOS</td></tr>
      ${sectionHtml([ac, anc])}
      ${total('Total de activos', totalActivo)}
      <tr class="sec"><td colspan="4">PASIVOS</td></tr>
      ${sectionHtml([pc, pnc])}
      ${total('Total de pasivos', totalPasivo)}
      <tr class="sec"><td colspan="4">PATRIMONIO</td></tr>
      ${sectionHtml([pat])}
      ${total('Total de pasivo y patrimonio', totalPasPat)}
    </table>
    <div class="${cuadra ? 'ok' : 'bad'}" style="text-align:center">${cuadra ? 'Balance cuadrado: Activo = Pasivo + Patrimonio.' : 'Descuadre detectado entre Activo y Pasivo + Patrimonio.'}</div>`;
  }

  const fmtNum = (val) => Number(val || 0).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  function docTypeLabel(code) {
    const map = {
      FAC: 'FACTURA',
      ND: 'NOTA DE DÉBITO',
      NC: 'NOTA DE CRÉDITO',
      'REP/Z': 'REPORTE Z',
      IMP: 'IMPORTACIÓN'
    };
    return map[String(code || 'FAC').toUpperCase()] || String(code || 'FACTURA').toUpperCase();
  }

  function formatFiscalPeriod(period) {
    if (!period) return 'TODOS LOS PERÍODOS';
    const [y, m] = String(period).split('-').map(Number);
    if (!y || !m || m < 1 || m > 12) return String(period).toUpperCase();
    return `${MESES[m - 1].toUpperCase()} ${y}`;
  }

  function getIvaRates(app) {
    const cfg = (app && app.accountantData && app.accountantData.iva) || {};
    return {
      general: Number(cfg.general) || 16,
      reducida: Number(cfg.reducida) || 8,
      adicional: Number(cfg.adicional) || 31
    };
  }

  function classifyRate(rate, rates) {
    const r = Number(rate) || 0;
    if (r <= 0) return 'none';
    if (Math.abs(r - rates.reducida) <= 1 || r <= 10) return 'reducida';
    if (r >= 25 || Math.abs(r - rates.adicional) <= 1) return 'adicional';
    return 'general';
  }

  function fiscalHeader(company, period, title) {
    return `<div class="fiscal-head">
      <div class="fiscal-head__top">
        <div>
          <div class="fiscal-head__company">RAZÓN SOCIAL: ${esc(company.name || '')}</div>
          <div><strong>RIF:</strong> ${esc(company.id || '')}</div>
          <div><strong>DOMICILIO FISCAL:</strong> ${esc(company.address || '')}</div>
        </div>
        <div>Página 1</div>
      </div>
      <div class="fiscal-head__title">${esc(title)}</div>
      <div class="fiscal-head__period">PERIODO: ${esc(formatFiscalPeriod(period))}</div>
    </div>`;
  }

  function renderVentas({ app, company }) {
    const period = app.getFiscalPeriodFilter ? app.getFiscalPeriodFilter() : '';
    const rows = app.getFilteredFiscalRows ? app.getFilteredFiscalRows('ventas') : [];
    const rates = getIvaRates(app);

    let sumRet = 0, sumExp = 0, sumTot = 0, sumEx = 0, sumBase = 0, sumIva = 0;
    const res = {
      noGrav: 0, exp: 0,
      genB: 0, genI: 0,
      adiB: 0, adiI: 0,
      redB: 0, redI: 0,
      ndI: 0, ncI: 0,
      ret: 0
    };

    const body = rows.length === 0
      ? `<tr><td class="ctr">01</td><td></td><td></td><td></td><td></td><td></td><td class="ctr">FACTURA</td><td class="ctr">-</td><td class="num">0.00</td><td class="num">0.00</td><td class="num">0.00</td><td class="num">0.00</td><td class="num">0.00</td><td class="ctr">${rates.general}</td><td class="num">0.00</td></tr>`
      : rows.map((r, i) => {
          const sign = r.docType === 'NC' ? -1 : 1;
          const opNum = String(i + 1).padStart(2, '0');
          const docNum = r.docTo ? `${r.docFrom}-${r.docTo}` : (r.docFrom || '');
          const totV = sign * (Number(r.total) || 0);
          const exV = sign * (Number(r.exempt) || 0);
          const expV = sign * (Number(r.exportAmount) || 0);
          const baseV = sign * (Number(r.taxableBase) || 0);
          const ivaV = sign * (Number(r.ivaAmount) || 0);
          const retV = sign * (Number(r.withheldAmount) || 0);
          const rateV = Number(r.rate) || 0;

          sumRet += retV; sumExp += expV; sumTot += totV; sumEx += exV; sumBase += baseV; sumIva += ivaV;

          if (r.docType === 'ND') {
            res.ndI += ivaV;
          } else if (r.docType === 'NC') {
            res.ncI += ivaV;
          } else {
            res.noGrav += exV;
            res.exp += expV;
            const bucket = classifyRate(rateV, rates);
            if (bucket === 'reducida') { res.redB += baseV; res.redI += ivaV; }
            else if (bucket === 'adicional') { res.adiB += baseV; res.adiI += ivaV; }
            else if (bucket === 'general') { res.genB += baseV; res.genI += ivaV; }
          }
          res.ret += retV;

          return `<tr>
            <td class="ctr">${opNum}</td>
            <td class="ctr">${esc(r.date || '')}</td>
            <td class="ctr">${esc(r.rif || '')}</td>
            <td>${esc(r.name || '')}</td>
            <td class="ctr">${esc(docNum)}</td>
            <td class="ctr">${esc(r.control || '')}</td>
            <td class="ctr">${esc(docTypeLabel(r.docType))}</td>
            <td class="ctr">${esc(r.affected || '-')}</td>
            <td class="num">${fmtNum(retV)}</td>
            <td class="num">${fmtNum(expV)}</td>
            <td class="num">${fmtNum(totV)}</td>
            <td class="num">${fmtNum(exV)}</td>
            <td class="num">${fmtNum(baseV)}</td>
            <td class="ctr">${rateV}</td>
            <td class="num">${fmtNum(ivaV)}</td>
          </tr>`;
        }).join('');

    const totResB = res.noGrav + res.exp + res.genB + res.adiB + res.redB;
    const totResI = res.genI + res.adiI + res.redI;
    const totAdjI = res.ndI + res.ncI;

    return `<div class="fiscal-block">
      ${fiscalHeader(company, period, 'LIBRO DE VENTAS IVA')}
      <table class="fiscal-table">
        <thead>
          <tr>
            <th rowspan="2">Ope.<br>N°</th>
            <th rowspan="2">Fecha</th>
            <th rowspan="2">Rif. Del<br>Comprador</th>
            <th rowspan="2">Nombre y Apellido, Denominación o Razón Social del<br>Comprador</th>
            <th rowspan="2">N° de Documento</th>
            <th rowspan="2">N° de Control</th>
            <th rowspan="2">Tipo de<br>Documento</th>
            <th rowspan="2">N° de Factura<br>Afectada</th>
            <th rowspan="2">IVA Retenido<br>por el<br>Comprador</th>
            <th rowspan="2">Ventas de<br>Exportación</th>
            <th colspan="5">VENTAS INTERNAS A OTROS CONTRIBUYENTES DEL IVA</th>
          </tr>
          <tr>
            <th>Ventas<br>Incluyendo<br>IVA</th>
            <th>Ventas No<br>Gravadas</th>
            <th>Base Imponible</th>
            <th>Alícuota<br>%</th>
            <th>Impuesto (IVA)<br>Débito Fiscal</th>
          </tr>
        </thead>
        <tbody>${body}</tbody>
        <tfoot>
          <tr class="tot">
            <td colspan="8" class="ctr">TOTAL VENTAS Y DEBITO FISCAL PAGINA N° 1</td>
            <td class="num">${fmtNum(sumRet)}</td>
            <td class="num">${fmtNum(sumExp)}</td>
            <td class="num">${fmtNum(sumTot)}</td>
            <td class="num">${fmtNum(sumEx)}</td>
            <td class="num">${fmtNum(sumBase)}</td>
            <td class="ctr">${rates.general}</td>
            <td class="num">${fmtNum(sumIva)}</td>
          </tr>
        </tfoot>
      </table>

      <div class="fiscal-summary-wrap">
        <table class="fiscal-summary">
          <thead>
            <tr>
              <th>RESUMEN LIBRO DE VENTAS</th>
              <th class="num">Base Imponible</th>
              <th class="num">Débito Fiscal</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Ventas internas no gravadas</td><td class="num">${fmtNum(res.noGrav)}</td><td class="num">0.00</td></tr>
            <tr><td>Ventas de exportación</td><td class="num">${fmtNum(res.exp)}</td><td class="num">0.00</td></tr>
            <tr><td>Ventas internas gravadas alícuota general</td><td class="num">${fmtNum(res.genB)}</td><td class="num">${fmtNum(res.genI)}</td></tr>
            <tr><td>Ventas internas alícuota general más adicional</td><td class="num">${fmtNum(res.adiB)}</td><td class="num">${fmtNum(res.adiI)}</td></tr>
            <tr><td>Ventas internas gravadas por alícuota reducida</td><td class="num">${fmtNum(res.redB)}</td><td class="num">${fmtNum(res.redI)}</td></tr>
            <tr><td>Menos: ventas a entes públicos no cobradas</td><td class="num">0.00</td><td class="num">0.00</td></tr>
            <tr><td>Más: ventas a entes públicos cobradas de períodos anteriores</td><td class="num">0.00</td><td class="num">0.00</td></tr>
            <tr class="bold-row"><td>Total Ventas y Débitos Fiscales</td><td class="num">${fmtNum(totResB)}</td><td class="num">${fmtNum(totResI)}</td></tr>
            <tr class="bold-row"><td colspan="2">Ajustes a los Débitos Fiscales períodos anteriores:</td><td class="num"></td></tr>
            <tr><td>Notas de Débito</td><td></td><td class="num">${fmtNum(res.ndI)}</td></tr>
            <tr><td>Notas de Crédito</td><td></td><td class="num">${fmtNum(res.ncI)}</td></tr>
            <tr class="bold-row"><td colspan="2">Total Ajustes Débitos Fiscales de períodos anteriores:</td><td class="num">${fmtNum(totAdjI)}</td></tr>
            <tr class="bold-row"><td colspan="2">Total Débitos Fiscales</td><td class="num">${fmtNum(totResI + totAdjI)}</td></tr>
            <tr class="bold-row"><td colspan="2">Total retenciones del período</td><td class="num">${fmtNum(res.ret)}</td></tr>
          </tbody>
        </table>
      </div>
    </div>`;
  }

  function renderCompras({ app, company }) {
    const period = app.getFiscalPeriodFilter ? app.getFiscalPeriodFilter() : '';
    const rows = app.getFilteredFiscalRows ? app.getFilteredFiscalRows('compras') : [];
    const rates = getIvaRates(app);

    let sumImpNo = 0, sumImpB = 0, sumImpI = 0;
    let sumIntTot = 0, sumIntNo = 0, sumIntB = 0, sumIntI = 0, sumRet = 0;
    const res = {
      noGrav: 0,
      impGenB: 0, impGenI: 0, impAdiB: 0, impAdiI: 0, impRedB: 0, impRedI: 0,
      intGenB: 0, intGenI: 0, intAdiB: 0, intAdiI: 0, intRedB: 0, intRedI: 0,
      ndI: 0, ncI: 0
    };

    const body = rows.length === 0
      ? `<tr><td class="ctr">01</td><td></td><td></td><td></td><td></td><td></td><td class="ctr">FACTURA</td><td class="ctr">-</td><td class="num">0.00</td><td class="num">0.00</td><td class="ctr">0</td><td class="num">0.00</td><td class="num">0.00</td><td class="num">0.00</td><td class="num">0.00</td><td class="ctr">${rates.general}</td><td class="num">0.00</td><td class="num">0.00</td><td></td></tr>`
      : rows.map((r, i) => {
          const sign = r.docType === 'NC' ? -1 : 1;
          const opNum = String(i + 1).padStart(2, '0');
          const isImp = r.opType === 'Importación' || r.docType === 'IMP';
          const exV = sign * (Number(r.exempt) || 0);
          const baseV = sign * (Number(r.taxableBase) || 0);
          const ivaV = sign * (Number(r.ivaAmount) || 0);
          const totV = sign * (Number(r.total) || 0);
          const retV = sign * (Number(r.withheldAmount) || 0);
          const rateV = Number(r.rate) || 0;

          const impNo = isImp ? exV : 0, impB = isImp ? baseV : 0, impR = isImp ? rateV : 0, impI = isImp ? ivaV : 0;
          const intTot = isImp ? 0 : totV, intNo = isImp ? 0 : exV, intB = isImp ? 0 : baseV, intR = isImp ? 0 : rateV, intI = isImp ? 0 : ivaV;

          sumImpNo += impNo; sumImpB += impB; sumImpI += impI;
          sumIntTot += intTot; sumIntNo += intNo; sumIntB += intB; sumIntI += intI; sumRet += retV;

          if (r.docType === 'ND') {
            res.ndI += ivaV;
          } else if (r.docType === 'NC') {
            res.ncI += ivaV;
          } else {
            res.noGrav += exV;
            const bucket = classifyRate(rateV, rates);
            if (isImp) {
              if (bucket === 'reducida') { res.impRedB += baseV; res.impRedI += ivaV; }
              else if (bucket === 'adicional') { res.impAdiB += baseV; res.impAdiI += ivaV; }
              else if (bucket === 'general') { res.impGenB += baseV; res.impGenI += ivaV; }
            } else {
              if (bucket === 'reducida') { res.intRedB += baseV; res.intRedI += ivaV; }
              else if (bucket === 'adicional') { res.intAdiB += baseV; res.intAdiI += ivaV; }
              else if (bucket === 'general') { res.intGenB += baseV; res.intGenI += ivaV; }
            }
          }

          return `<tr>
            <td class="ctr">${opNum}</td>
            <td class="ctr">${esc(r.date || '')}</td>
            <td class="ctr">${esc(r.rif || '')}</td>
            <td>${esc(r.name || '')}</td>
            <td class="ctr">${esc(r.docFrom || '')}</td>
            <td class="ctr">${esc(r.control || '')}</td>
            <td class="ctr">${esc(docTypeLabel(r.docType))}</td>
            <td class="ctr">${esc(r.affected || '-')}</td>
            <td class="num">${fmtNum(impNo)}</td>
            <td class="num">${fmtNum(impB)}</td>
            <td class="ctr">${impR}</td>
            <td class="num">${fmtNum(impI)}</td>
            <td class="num">${fmtNum(intTot)}</td>
            <td class="num">${fmtNum(intNo)}</td>
            <td class="num">${fmtNum(intB)}</td>
            <td class="ctr">${intR}</td>
            <td class="num">${fmtNum(intI)}</td>
            <td class="num">${fmtNum(retV)}</td>
            <td class="ctr">${esc(r.voucher || '')}</td>
          </tr>`;
        }).join('');

    const totResB = res.noGrav + res.impGenB + res.impAdiB + res.impRedB + res.intGenB + res.intAdiB + res.intRedB;
    const totResI = res.impGenI + res.impAdiI + res.impRedI + res.intGenI + res.intAdiI + res.intRedI;
    const totAdjI = res.ndI + res.ncI;

    return `<div class="fiscal-block">
      ${fiscalHeader(company, period, 'LIBRO DE COMPRAS IVA')}
      <table class="fiscal-table">
        <thead>
          <tr>
            <th rowspan="2">Ope.<br>N°</th>
            <th rowspan="2">Fecha</th>
            <th rowspan="2">N° de Rif. Del<br>Vendedor</th>
            <th rowspan="2">Nombre y Apellido, Denominación o Razón Social<br>del Vendedor</th>
            <th rowspan="2">N° de Documento</th>
            <th rowspan="2">N° de Control</th>
            <th rowspan="2">Tipo de<br>Documento</th>
            <th rowspan="2">N° de Factura<br>Afectada</th>
            <th colspan="4">COMPRAS IMPORTACIÓN</th>
            <th colspan="5">COMPRAS INTERNAS</th>
            <th rowspan="2">IVA Retenido al<br>Vendedor</th>
            <th rowspan="2">Nro. De<br>Comprobante de<br>Retención</th>
          </tr>
          <tr>
            <th>No Gravada</th>
            <th>Base<br>Imponible</th>
            <th>Alícuota<br>%</th>
            <th>Impuesto<br>IVA</th>
            <th>Compras Incluyendo<br>IVA</th>
            <th>Compras No<br>Gravadas o Sin<br>Derecho a C.F.</th>
            <th>Base Imponible</th>
            <th>Alícuota<br>%</th>
            <th>IVA</th>
          </tr>
        </thead>
        <tbody>${body}</tbody>
        <tfoot>
          <tr class="tot">
            <td colspan="8" class="ctr">TOTAL PAGINA NUMERO 1</td>
            <td class="num">${fmtNum(sumImpNo)}</td>
            <td class="num">${fmtNum(sumImpB)}</td>
            <td class="ctr">0</td>
            <td class="num">${fmtNum(sumImpI)}</td>
            <td class="num">${fmtNum(sumIntTot)}</td>
            <td class="num">${fmtNum(sumIntNo)}</td>
            <td class="num">${fmtNum(sumIntB)}</td>
            <td class="ctr">${rates.general}</td>
            <td class="num">${fmtNum(sumIntI)}</td>
            <td class="num">${fmtNum(sumRet)}</td>
            <td></td>
          </tr>
        </tfoot>
      </table>

      <div class="fiscal-summary-wrap">
        <table class="fiscal-summary">
          <thead>
            <tr>
              <th>RESUMEN LIBRO DE COMPRAS</th>
              <th class="num">Base Imponible</th>
              <th class="num">Crédito Fiscal</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Compras no gravadas o sin derecho a crédito fiscal</td><td class="num">${fmtNum(res.noGrav)}</td><td class="num">0.00</td></tr>
            <tr><td>Importaciones gravadas por alícuota general</td><td class="num">${fmtNum(res.impGenB)}</td><td class="num">${fmtNum(res.impGenI)}</td></tr>
            <tr><td>Importaciones alícuota general más adicional</td><td class="num">${fmtNum(res.impAdiB)}</td><td class="num">${fmtNum(res.impAdiI)}</td></tr>
            <tr><td>Importaciones gravadas por alícuota reducida</td><td class="num">${fmtNum(res.impRedB)}</td><td class="num">${fmtNum(res.impRedI)}</td></tr>
            <tr><td>Compras internas gravadas alícuota general</td><td class="num">${fmtNum(res.intGenB)}</td><td class="num">${fmtNum(res.intGenI)}</td></tr>
            <tr><td>Compras internas alícuota general más adicional</td><td class="num">${fmtNum(res.intAdiB)}</td><td class="num">${fmtNum(res.intAdiI)}</td></tr>
            <tr><td>Compras internas gravadas por alícuota reducida</td><td class="num">${fmtNum(res.intRedB)}</td><td class="num">${fmtNum(res.intRedI)}</td></tr>
            <tr class="bold-row"><td>Total Compras y Créditos Fiscales</td><td class="num">${fmtNum(totResB)}</td><td class="num">${fmtNum(totResI)}</td></tr>
            <tr class="bold-row"><td colspan="2">Créditos fiscales totalmente deducibles</td><td class="num">${fmtNum(totResI)}</td></tr>
            <tr><td colspan="2">Créditos fiscales aplicación % prorrata</td><td class="num">0.00</td></tr>
            <tr class="bold-row"><td colspan="2">Total Créditos Fiscales deducibles</td><td class="num">${fmtNum(totResI)}</td></tr>
            <tr class="bold-row"><td colspan="2">Ajustes a los Créditos Fiscales períodos anteriores:</td><td class="num">0.00</td></tr>
            <tr><td>Notas de Débito</td><td></td><td class="num">${fmtNum(res.ndI)}</td></tr>
            <tr><td>Notas de Crédito</td><td></td><td class="num">${fmtNum(res.ncI)}</td></tr>
            <tr class="bold-row"><td colspan="2">Total ajustes Créditos Fiscales de períodos anteriores:</td><td class="num">${fmtNum(totAdjI)}</td></tr>
            <tr class="bold-row"><td colspan="2">Total Créditos Fiscales deducibles</td><td class="num">${fmtNum(totResI + totAdjI)}</td></tr>
          </tbody>
        </table>
      </div>
    </div>`;
  }

  window.PdfReports = { build, REPORTS };
})();
