(function() {
  'use strict';

  /* ---------- HELPERS ---------- */
  const fmt = n => 'R$ ' + Math.round(n).toLocaleString('pt-BR');
  const fmtPct = n => n.toLocaleString('pt-BR', {minimumFractionDigits:1, maximumFractionDigits:1}) + '%';

  /* ---------- STATE ---------- */
  const state = {
    inicial: 0,
    aporte: 2000,
    taxa: 10,
    periodo: 20,
    renda: 10000,
    simA: null,
    simB: null
  };

  /* ---------- DOM ---------- */
  const $ = id => document.getElementById(id);
  const els = {
    inicial: $('inicial'), inicialNum: $('inicial-num'), dispInicial: $('disp-inicial'),
    aporte: $('aporte'), aporteNum: $('aporte-num'), dispAporte: $('disp-aporte'),
    taxa: $('taxa'), taxaNum: $('taxa-num'), dispTaxa: $('disp-taxa'),
    periodo: $('periodo'), periodoNum: $('periodo-num'), dispPeriodo: $('disp-periodo'),
    renda: $('renda'), rendaNum: $('renda-num'), dispRenda: $('disp-renda'),
    resTotal: $('res-total'), resAportes: $('res-aportes'), resJuros: $('res-juros'),
    resVirada: $('res-virada'), barProgresso: $('bar-progresso'), txtProgresso: $('txt-progresso'),
    metaLabel: $('meta-label'), hintPatrimonio: $('hint-patrimonio'),
    barProprio: $('bar-proprio'), barJuros: $('bar-juros'),
    pctProprio: $('pct-proprio'), pctJuros: $('pct-juros'),
    tabelaCorpo: $('tabela-corpo'),
    btnSaveA: $('btn-save-a'), btnSaveB: $('btn-save-b'), btnCompare: $('btn-compare'),
    comparadorPanel: $('comparador-panel'),
    comp: {
      aInicial: $('comp-a-inicial'), bInicial: $('comp-b-inicial'),
      aAporte: $('comp-a-aporte'), bAporte: $('comp-b-aporte'),
      aTaxa: $('comp-a-taxa'), bTaxa: $('comp-b-taxa'),
      aPeriodo: $('comp-a-periodo'), bPeriodo: $('comp-b-periodo'),
      aTotal: $('comp-a-total'), bTotal: $('comp-b-total'),
      aJuros: $('comp-a-juros'), bJuros: $('comp-b-juros'),
    }
  };

  /* ---------- BINDING ---------- */
  function bind(range, num, disp, prefix, suffix, key) {
    const update = (src) => {
      let v = parseFloat(src.value) || 0;
      const min = parseFloat(range.min), max = parseFloat(range.max);
      if (v < min) v = min; if (v > max) v = max;
      range.value = v; num.value = v;
      disp.textContent = prefix + v.toLocaleString('pt-BR') + suffix;
      state[key] = v;
      calcular();
    };
    range.addEventListener('input', () => update(range));
    num.addEventListener('input', () => update(num));
  }

  bind(els.inicial, els.inicialNum, els.dispInicial, 'R$ ', '', 'inicial');
  bind(els.aporte, els.aporteNum, els.dispAporte, 'R$ ', '', 'aporte');
  bind(els.taxa, els.taxaNum, els.dispTaxa, '', '% a.a.', 'taxa');
  bind(els.periodo, els.periodoNum, els.dispPeriodo, '', ' anos', 'periodo');
  bind(els.renda, els.rendaNum, els.dispRenda, 'R$ ', '', 'renda');

  /* ---------- CALCULATION ---------- */
  function calcular() {
    const { inicial, aporte, taxa, periodo, renda } = state;
    const taxaMes = Math.pow(1 + taxa / 100, 1 / 12) - 1;
    const meses = periodo * 12;

    let saldo = inicial;
    let totalAportes = inicial;
    let totalJuros = 0;
    let viradaMes = -1;
    let html = '';

    for (let m = 1; m <= meses; m++) {
      const jurosMes = saldo * taxaMes;
      saldo += jurosMes + aporte;
      totalAportes += aporte;
      totalJuros += jurosMes;

      if (viradaMes === -1 && jurosMes > aporte) viradaMes = m;

      // Render every 12 months + last month
      if (m % 12 === 0 || m === meses) {
        const ano = Math.ceil(m / 12);
        const mesStr = m % 12 === 0 ? '12m' : (m % 12) + 'm';
        html += `<tr>
          <td>${ano}a ${mesStr}</td>
          <td style="text-align:right;">${fmt(aporte)}</td>
          <td style="text-align:right;" class="positive">${fmt(jurosMes)}</td>
          <td style="text-align:right;" class="strong">${fmt(saldo)}</td>
        </tr>`;
      }
    }

    const patrimonioMeta = renda * 12 / 0.04;
    const progresso = Math.min(100, (saldo / patrimonioMeta) * 100);
    const pctProprio = saldo > 0 ? (totalAportes / saldo) * 100 : 0;
    const pctJuros = saldo > 0 ? (totalJuros / saldo) * 100 : 0;

    // Dashboard
    els.resTotal.textContent = fmt(saldo);
    els.resAportes.textContent = fmt(totalAportes);
    els.resJuros.textContent = fmt(totalJuros);
    els.resVirada.textContent = viradaMes > 0 ? Math.ceil(viradaMes / 12) + 'º ano' : 'Não atingido';
    els.metaLabel.textContent = `(meta: ${fmt(renda)}/mês)`;
    els.barProgresso.style.width = progresso + '%';
    els.txtProgresso.textContent = fmtPct(progresso);
    els.hintPatrimonio.textContent = `Patrimônio necessário (regra dos 4%): ${fmt(patrimonioMeta)}`;

    // Composition bar
    els.barProprio.style.width = pctProprio + '%';
    els.barProprio.textContent = pctProprio > 12 ? fmtPct(pctProprio) : '';
    els.barJuros.style.width = pctJuros + '%';
    els.barJuros.textContent = pctJuros > 12 ? fmtPct(pctJuros) : '';
    els.pctProprio.textContent = fmtPct(pctProprio);
    els.pctJuros.textContent = fmtPct(pctJuros);

    // Table
    els.tabelaCorpo.innerHTML = html;
  }

  /* ---------- COMPARADOR ---------- */
  function snapshot() {
    return { inicial: state.inicial, aporte: state.aporte, taxa: state.taxa, periodo: state.periodo };
  }

  function project(sim) {
    const taxaMes = Math.pow(1 + sim.taxa / 100, 1 / 12) - 1;
    const meses = sim.periodo * 12;
    let saldo = sim.inicial, totalJuros = 0;
    for (let m = 1; m <= meses; m++) {
      const jm = saldo * taxaMes;
      saldo += jm + sim.aporte;
      totalJuros += jm;
    }
    return { saldo, totalJuros };
  }

  els.btnSaveA.addEventListener('click', () => {
    state.simA = snapshot();
    els.btnSaveA.textContent = 'Simulação A salva ✓';
    setTimeout(() => els.btnSaveA.textContent = 'Salvar Simulação A', 1800);
  });

  els.btnSaveB.addEventListener('click', () => {
    state.simB = snapshot();
    els.btnSaveB.textContent = 'Simulação B salva ✓';
    setTimeout(() => els.btnSaveB.textContent = 'Salvar Simulação B', 1800);
  });

  els.btnCompare.addEventListener('click', () => {
    if (!state.simA || !state.simB) {
      alert('Salve as duas simulações antes de comparar.');
      return;
    }
    const a = project(state.simA), b = project(state.simB);
    const s = state.simA, t = state.simB;

    els.comp.aInicial.textContent = fmt(s.inicial);
    els.comp.bInicial.textContent = fmt(t.inicial);
    els.comp.aAporte.textContent = fmt(s.aporte) + '/mês';
    els.comp.bAporte.textContent = fmt(t.aporte) + '/mês';
    els.comp.aTaxa.textContent = s.taxa + '% a.a.';
    els.comp.bTaxa.textContent = t.taxa + '% a.a.';
    els.comp.aPeriodo.textContent = s.periodo + ' anos';
    els.comp.bPeriodo.textContent = t.periodo + ' anos';
    els.comp.aTotal.textContent = fmt(a.saldo);
    els.comp.bTotal.textContent = fmt(b.saldo);
    els.comp.aJuros.textContent = fmt(a.totalJuros);
    els.comp.bJuros.textContent = fmt(b.totalJuros);

    els.comparadorPanel.style.display = 'block';
    els.comparadorPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  /* ---------- INIT ---------- */
  calcular();
})();