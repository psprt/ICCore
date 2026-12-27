/**
 * IBStudio — Application Controller
 * SPDX-License-Identifier: MIT
 */
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const { TOPICS, TOK_PROMPTS, TOK_CONCEPTS, TOK_AOKS } = window.IBTopicsData;
  const { EXEMPLARS } = window.IBExemplarsData;
  const WB = window.IBWorkbench;
  const isZh = () => window.IBI18n.getLang() !== 'en';

  let toastTimer = 0;
  const toast = (msg) => {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2100);
  };
  const dlText = (content, name, mime = 'text/plain;charset=utf-8') => {
    const u = URL.createObjectURL(new Blob([content], { type: mime }));
    const a = document.createElement('a'); a.href = u; a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(u), 4000);
  };

  /* ---------------- Primary View Navigation ---------------- */
  let activeView = 'topics';
  function switchView(v) {
    activeView = v;
    document.querySelectorAll('.nav-tab').forEach((b) => b.classList.toggle('active', b.dataset.view === v));
    document.querySelectorAll('.view-pane').forEach((p) => p.classList.toggle('active', p.id === `view-${v}`));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('.nav-tab').forEach((b) => { b.onclick = () => switchView(b.dataset.view); });
  $('btn-home').onclick = () => switchView('topics');
  $('cta-explore').onclick = () => $('topics-anchor').scrollIntoView({ behavior: 'smooth' });
  $('cta-workbench').onclick = () => switchView('workbench');

  /* Theme & Language */
  $('btn-theme').onclick = () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    $('meta-theme').setAttribute('content', next === 'dark' ? '#0C0F16' : '#F8F7F4');
    try { localStorage.setItem('ibstudio_theme', next); } catch (_) {}
  };
  $('btn-lang').onclick = () => {
    window.IBI18n.setLang(isZh() ? 'en' : 'zh');
    renderTopics();
    renderPrompts();
    renderTokMatrix();
    renderExemplarList();
    renderExemplarDetail();
    renderCodePresets();
    renderPlotPresets();
    renderRubricPredict();
    renderCoreMatrix();
  };

  /* ---------------- View 1: Topics Subtabs ---------------- */
  let topicType = 'ALL';
  document.querySelectorAll('#topic-subtabs .sub-tab').forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll('#topic-subtabs .sub-tab').forEach((x) => x.classList.toggle('active', x === b));
      document.querySelectorAll('.tsub-pane').forEach((p) => { p.style.display = p.id === `tsub-${b.dataset.tsub}` ? 'block' : 'none'; });
    };
  });

  function openTopicWorkbench(topic) {
    switchView('workbench');
    selectWbTab(topic.wbTab || 'code');
    if (topic.wbTab === 'plot' && WB.PLOT_PRESETS[topic.wbPreset]) {
      $('plot-preset-sel').value = topic.wbPreset;
      applyPlotPreset(topic.wbPreset);
    } else if (topic.wbTab === 'doc' && WB.DOC_TEMPLATES[topic.wbPreset]) {
      $('doc-tpl-sel').value = topic.wbPreset;
      applyDocTemplate(topic.wbPreset);
    } else if (WB.CODE_PRESETS[topic.wbPreset]) {
      $('code-preset-sel').value = topic.wbPreset;
      applyCodePreset(topic.wbPreset);
      runCodeInstant();
    }
  }

  let modalTopic = null;
  function openTopicModal(tp) {
    modalTopic = tp;
    const typeCls = tp.type === 'EE' ? 'ee' : (tp.type.startsWith('TOK') ? 'tok' : 'ia');
    $('mt-badges').innerHTML = `<span class="badge ${typeCls}">${tp.type}</span><span class="badge">${tp.subject}</span><span class="badge">${tp.limit}</span>`;
    $('mt-title').textContent = isZh() ? tp.titleZh : tp.titleEn;
    $('mt-rq').textContent = isZh() ? tp.rqZh : tp.rqEn;
    $('mt-crit').textContent = tp.criteriaZh.join(' · ');
    $('mt-pit').textContent = tp.pitfallsZh;
    $('modal-topic').classList.add('open');
  }
  $('mt-close').onclick = () => $('modal-topic').classList.remove('open');
  $('modal-topic').addEventListener('click', (e) => { if (e.target === $('modal-topic')) $('modal-topic').classList.remove('open'); });
  $('mt-open-wb').onclick = () => {
    $('modal-topic').classList.remove('open');
    if (modalTopic) openTopicWorkbench(modalTopic);
  };

  function renderTopics() {
    const q = ($('topic-search').value || '').trim().toLowerCase();
    const grp = $('topic-group-sel').value;
    const list = TOPICS.filter((tp) => {
      if (topicType !== 'ALL' && tp.type !== topicType) return false;
      if (grp !== 'ALL' && tp.group !== grp) return false;
      if (q) {
        const blob = `${tp.titleZh} ${tp.titleEn} ${tp.subject} ${tp.rqZh} ${tp.rqEn} ${tp.tools.join(' ')}`.toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });
    $('topic-count').textContent = `${list.length} / ${TOPICS.length} items`;
    const grid = $('topics-grid');
    grid.innerHTML = list.map((tp) => {
      const typeCls = tp.type === 'EE' ? 'ee' : (tp.type.startsWith('TOK') ? 'tok' : 'ia');
      return `<article class="card">
        <div class="meta-row">
          <span class="badge ${typeCls}">${tp.type}</span>
          <span class="badge">${tp.subject}</span>
          <span class="badge" style="margin-left:auto;font-family:var(--mono);">${tp.limit}</span>
        </div>
        <h3 class="card-title">${isZh() ? tp.titleZh : tp.titleEn}</h3>
        <div class="card-rq">${isZh() ? tp.rqZh : tp.rqEn}</div>
        <div class="meta-row">${tp.tools.map((tl) => `<span class="badge tool">${tl}</span>`).join('')}</div>
        <div class="card-foot">
          <button type="button" class="btn sm" data-detail="${tp.id}">${window.IBI18n.t('view_detail')}</button>
          <button type="button" class="btn sm soft" data-wb="${tp.id}">${window.IBI18n.t('open_wb')}</button>
        </div>
      </article>`;
    }).join('');
    grid.querySelectorAll('[data-detail]').forEach((b) => {
      b.onclick = () => openTopicModal(TOPICS.find((x) => x.id === b.dataset.detail));
    });
    grid.querySelectorAll('[data-wb]').forEach((b) => {
      b.onclick = () => openTopicWorkbench(TOPICS.find((x) => x.id === b.dataset.wb));
    });
  }
  $('topic-search').oninput = renderTopics;
  $('topic-group-sel').onchange = renderTopics;
  document.querySelectorAll('#topic-type-chips .chip').forEach((c) => {
    c.onclick = () => {
      topicType = c.dataset.type;
      document.querySelectorAll('#topic-type-chips .chip').forEach((x) => x.classList.toggle('active', x === c));
      renderTopics();
    };
  });

  /* RQ Feasibility Evaluator */
  function evaluateRq() {
    const rq = ($('ev-rq').value || '').trim();
    const type = $('ev-type').value;
    const words = rq ? rq.split(/\s+/).length : 0;
    const checks = [
      { ok: rq.endsWith('?') || rq.endsWith('？'), msg: isZh() ? '以明确的疑问句结尾（符合 RQ 规范）' : 'Ends with a clear question mark' },
      { ok: /to what extent|how does|how accurately|compare|effect of|在多大程度上|如何影响|差异/.test(rq.toLowerCase()), msg: isZh() ? '包含 IB 高阶分析指令词（How / To what extent）' : 'Contains analytical IB command phrasing' },
      { ok: /\d/.test(rq) || type === 'TOK', msg: isZh() ? (type === 'TOK' ? 'TOK 无需硬性数值范围' : '包含具体量化范围或参数区间（防题目过大）') : 'Defines a bounded quantitative scope' },
      { ok: (rq.length >= 20 && words <= 40), msg: isZh() ? `长度适中（当前 ${words} 词 / ${rq.length} 字符，建议精炼聚焦）` : `Balanced length (${words} words)` },
      { ok: !/\b(everything|always|best|why is|最好|所有|一切)\b/i.test(rq), msg: isZh() ? '未出现过度绝对化或宽泛词汇' : 'Avoids overly broad/subjective terms' }
    ];
    const score = Math.round((checks.filter((c) => c.ok).length / checks.length) * 100);
    $('ev-score').textContent = String(score);
    $('ev-verdict').textContent = score >= 80
      ? (isZh() ? '高分潜力 · 范围清晰' : 'Strong Focus · High Potential')
      : score >= 60
        ? (isZh() ? '可用 · 建议进一步收敛变量' : 'Good Start · Narrow the Scope')
        : (isZh() ? '偏宽泛 · 请补充具体范围与比较维度' : 'Too Broad · Add Specific Scope');
    $('ev-sub').textContent = `${type} · ${$('ev-subject').value || 'Subject'}`;
    $('ev-checks').innerHTML = checks.map((c) => `<li class="${c.ok ? 'pass' : 'warn'}">${c.ok ? '✓' : '!' } <span>${c.msg}</span></li>`).join('');
  }
  $('btn-eval-run').onclick = evaluateRq;
  $('ev-rq').oninput = evaluateRq;
  $('btn-eval-export').onclick = () => {
    const md = `# IB ${$('ev-type').value} Proposal\n\n- **Subject:** ${$('ev-subject').value}\n- **Readiness Score:** ${$('ev-score').textContent}/100\n- **Research Question:** ${$('ev-rq').value.trim()}\n\n## Next Steps\n1. Finalize variables / primary sources & ethical approval.\n2. Pilot data collection & uncertainty plan.\n3. Draft outline aligned with official IB criteria.\n`;
    dlText(md, 'ib-rq-proposal.md', 'text/markdown;charset=utf-8');
    toast(isZh() ? '已导出 Markdown 选题提案' : 'Exported Markdown proposal');
  };

  /* 35 Official TOK Prompts */
  function renderPrompts() {
    const q = ($('prompt-search').value || '').trim().toLowerCase();
    const list = TOK_PROMPTS.filter((p) => !q || (`#${p.n} ${p.en} ${p.zh}`).toLowerCase().includes(q));
    $('prompts-grid').innerHTML = list.map((p) => `<div class="card" style="padding:14px 16px;">
      <div class="meta-row"><span class="badge tok">Prompt #${p.n}</span></div>
      <div style="font-weight:700;font-size:14px;">${p.en}</div>
      <div style="font-size:12.8px;color:var(--muted);">${p.zh}</div>
    </div>`).join('');
  }
  $('prompt-search').oninput = renderPrompts;

  /* AOK × 12 Key Concepts Matrix */
  function renderTokMatrix() {
    const head = `<tr><th>AOK / 知识领域</th>${TOK_CONCEPTS.slice(0, 6).map((c) => `<th>${isZh() ? c.zh : c.key}</th>`).join('')}</tr>`;
    const body = TOK_AOKS.map((a) => `<tr>
      <td><strong>${isZh() ? a.zh : a.key}</strong><div style="font-size:11px;color:var(--muted);">${a.noteZh}</div></td>
      ${TOK_CONCEPTS.slice(0, 6).map((c) => `<td style="font-size:11.5px;color:var(--ink-2);">${isZh() ? `${a.zh}中的${c.zh}` : `${c.key} in ${a.key}`}</td>`).join('')}
    </tr>`).join('');
    $('tok-matrix-wrap').innerHTML = `<table class="ib-table"><thead>${head}</thead><tbody>${body}</tbody></table>`;
  }

  /* ---------------- View 2: Exemplars ---------------- */
  let activeExId = EXEMPLARS[0].id;
  let showNotes = true;
  function renderExemplarList() {
    $('ex-list').innerHTML = EXEMPLARS.map((ex) => `<button type="button" class="ex-item ${ex.id === activeExId ? 'active' : ''}" data-ex="${ex.id}">
      <div class="meta-row">
        <span class="badge ${ex.type === 'EE' ? 'ee' : (ex.type.startsWith('TOK') ? 'tok' : 'ia')}">${ex.type}</span>
        <span class="badge ok" style="margin-left:auto;font-family:var(--mono);">${ex.grade}</span>
      </div>
      <div style="font-weight:740;font-size:13.3px;">${isZh() ? ex.titleZh : ex.titleEn}</div>
      <div style="font-size:11.5px;color:var(--muted);">${ex.subject}</div>
    </button>`).join('');
    $('ex-list').querySelectorAll('[data-ex]').forEach((b) => {
      b.onclick = () => { activeExId = b.dataset.ex; renderExemplarList(); renderExemplarDetail(); };
    });
  }
  function renderExemplarDetail() {
    const ex = EXEMPLARS.find((x) => x.id === activeExId) || EXEMPLARS[0];
    $('ex-detail').classList.toggle('hide-notes', !showNotes);
    $('ex-detail').innerHTML = `
      <div class="panel-head">
        <div>
          <div class="meta-row" style="margin-bottom:6px;">
            <span class="badge ${ex.type === 'EE' ? 'ee' : (ex.type.startsWith('TOK') ? 'tok' : 'ia')}">${ex.type}</span>
            <span class="badge">${ex.subject}</span>
            <span class="badge ok" style="font-family:var(--mono);">${ex.grade}</span>
          </div>
          <h3 style="margin:0;font-size:18px;">${isZh() ? ex.titleZh : ex.titleEn}</h3>
        </div>
        <button type="button" class="btn sm soft" id="ex-open-wb">${window.IBI18n.t('open_wb')}</button>
      </div>
      <div class="crit-grid">
        ${ex.criteria.map((c) => `<div class="crit-card"><div class="crit-score">${c.s}</div><div class="crit-name">${c.k}</div></div>`).join('')}
      </div>
      ${ex.sections.map((s) => `<div class="ex-section">
        <h4>${isZh() ? s.hZh : s.hEn}</h4>
        <p class="ex-excerpt">${s.bodyZh}</p>
        <div class="ex-note">${s.noteZh}</div>
      </div>`).join('')}
    `;
    $('ex-open-wb').onclick = () => openTopicWorkbench(ex);
  }
  $('btn-toggle-notes').onclick = () => {
    showNotes = !showNotes;
    $('btn-toggle-notes').textContent = window.IBI18n.t(showNotes ? 'ex_hide_notes' : 'ex_toggle_notes');
    $('ex-detail').classList.toggle('hide-notes', !showNotes);
  };

  /* ---------------- View 3: Workbench ---------------- */
  let activeCodeLang = 'python';
  let activeDocMode = 'latex';
  function selectWbTab(tab) {
    document.querySelectorAll('#wb-tabs .sub-tab').forEach((b) => b.classList.toggle('active', b.dataset.wb === tab));
    document.querySelectorAll('.wb-pane').forEach((p) => p.classList.toggle('active', p.id === `wb-${tab}`));
    if (tab === 'plot') refreshPlot();
    if (tab === 'doc') refreshDocPreview();
  }
  document.querySelectorAll('#wb-tabs .sub-tab').forEach((b) => { b.onclick = () => selectWbTab(b.dataset.wb); });

  /* 3A. Code Lab */
  function renderCodePresets() {
    const cur = $('code-preset-sel').value || 'regression';
    $('code-preset-sel').innerHTML = Object.keys(WB.CODE_PRESETS).map((k) => {
      const p = WB.CODE_PRESETS[k];
      return `<option value="${k}">${isZh() ? p.nameZh : p.nameEn}</option>`;
    }).join('');
    $('code-preset-sel').value = WB.CODE_PRESETS[cur] ? cur : 'regression';
  }
  function applyCodePreset(k) {
    const p = WB.CODE_PRESETS[k] || WB.CODE_PRESETS.regression;
    $('code-editor').value = activeCodeLang === 'r' ? p.r : p.python;
  }
  function runCodeInstant() {
    const key = $('code-preset-sel').value || 'regression';
    const res = WB.runInstantDemo(key);
    $('code-engine-badge').textContent = `Instant · ${activeCodeLang.toUpperCase()}`;
    $('code-output').textContent = res.text;
    $('code-chart').innerHTML = res.svg;
  }
  $('code-preset-sel').onchange = () => { applyCodePreset($('code-preset-sel').value); runCodeInstant(); };
  document.querySelectorAll('#code-lang-seg .sub-tab').forEach((b) => {
    b.onclick = () => {
      activeCodeLang = b.dataset.clang;
      document.querySelectorAll('#code-lang-seg .sub-tab').forEach((x) => x.classList.toggle('active', x === b));
      applyCodePreset($('code-preset-sel').value);
      runCodeInstant();
    };
  });
  $('btn-code-run').onclick = runCodeInstant;
  $('btn-code-pyodide').onclick = async () => {
    if (activeCodeLang !== 'python') { toast(isZh() ? '请先切换至 Python' : 'Switch to Python first'); return; }
    $('code-engine-badge').textContent = 'Pyodide WASM…';
    $('code-output').textContent = 'Loading Pyodide runtime (numpy/scipy)…';
    try {
      const out = await WB.runPyodide($('code-editor').value);
      $('code-output').textContent = out;
      $('code-engine-badge').textContent = 'Pyodide WASM';
    } catch (err) {
      $('code-output').textContent = String(err.message || err);
      $('code-engine-badge').textContent = 'Fallback Ready';
    }
  };
  $('btn-code-copy').onclick = () => {
    navigator.clipboard?.writeText($('code-editor').value).then(() => toast(isZh() ? '代码已复制' : 'Code copied')).catch(() => {});
  };
  $('btn-code-dl').onclick = () => {
    const ext = activeCodeLang === 'r' ? 'R' : 'py';
    dlText($('code-editor').value, `ib-analysis.${ext}`);
  };

  /* 3B. Scientific Plotter */
  let lastPlot = null;
  function renderPlotPresets() {
    const cur = $('plot-preset-sel').value || 'damped';
    $('plot-preset-sel').innerHTML = Object.keys(WB.PLOT_PRESETS).map((k) => {
      const p = WB.PLOT_PRESETS[k];
      return `<option value="${k}">${isZh() ? p.labelZh : p.labelEn}</option>`;
    }).join('');
    $('plot-preset-sel').value = WB.PLOT_PRESETS[cur] ? cur : 'damped';
  }
  function applyPlotPreset(k) {
    const p = WB.PLOT_PRESETS[k] || WB.PLOT_PRESETS.damped;
    $('plot-csv').value = p.csv;
    $('plot-xlbl').value = p.xLbl;
    $('plot-ylbl').value = p.yLbl;
    refreshPlot();
  }
  function refreshPlot() {
    const rows = WB.parseCsvRows($('plot-csv').value);
    const res = WB.renderSciPlot(rows, $('plot-fit-sel').value, $('plot-chk-mm').checked, $('plot-chk-resid').checked, $('plot-xlbl').value, $('plot-ylbl').value);
    lastPlot = res;
    $('plot-stage').innerHTML = res.svg;
    const st = res.stats || {};
    $('plot-stats').innerHTML = `
      <div class="stat-pill"><div class="k">Fit Equation</div><div class="v" style="font-size:11.5px;">${st.eq || '—'}</div></div>
      <div class="stat-pill"><div class="k">R²</div><div class="v">${st.r2 || '—'}</div></div>
      <div class="stat-pill"><div class="k">RMSE</div><div class="v">${st.rmse || '—'}</div></div>
      ${st.mMax ? `<div class="stat-pill"><div class="k">Max / Min Slope</div><div class="v" style="font-size:11.5px;">${st.mMax} / ${st.mMin}</div></div>` : ''}
    `;
  }
  $('plot-preset-sel').onchange = () => applyPlotPreset($('plot-preset-sel').value);
  ['plot-csv', 'plot-xlbl', 'plot-ylbl', 'plot-fit-sel', 'plot-chk-mm', 'plot-chk-resid'].forEach((id) => {
    $(id).addEventListener('input', refreshPlot);
    $(id).addEventListener('change', refreshPlot);
  });
  $('btn-plot-svg').onclick = () => { if (lastPlot?.svg) { dlText(lastPlot.svg, 'ib-plot.svg', 'image/svg+xml'); toast('SVG exported'); } };
  $('btn-plot-png').onclick = () => {
    if (!lastPlot?.svg) return;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = 1200; c.height = 700;
      const ctx = c.getContext('2d'); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob((blob) => {
        const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = 'ib-plot.png'; a.click();
        setTimeout(() => URL.revokeObjectURL(u), 4000);
      });
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(lastPlot.svg);
  };
  $('btn-plot-pgf').onclick = () => { $('plot-export-box').style.display = 'block'; $('plot-export-box').textContent = lastPlot?.pgf || ''; toast('LaTeX PGFPlots ready'); };
  $('btn-plot-typ').onclick = () => { $('plot-export-box').style.display = 'block'; $('plot-export-box').textContent = lastPlot?.typst || ''; toast('Typst snippet ready'); };

  /* 3C. LaTeX / Typst Editor */
  function applyDocTemplate(k) {
    const tpl = WB.DOC_TEMPLATES[k] || WB.DOC_TEMPLATES.math;
    $('doc-editor').value = activeDocMode === 'typst' ? tpl.typst : tpl.latex;
    $('doc-mode-badge').textContent = activeDocMode === 'typst' ? 'Typst' : 'LaTeX';
    refreshDocPreview();
  }
  function refreshDocPreview() {
    const src = $('doc-editor').value;
    $('doc-preview').innerHTML = WB.renderDocPreview(src, activeDocMode);
    const words = src.replace(/[\\${}=]/g, ' ').trim().split(/\s+/).filter(Boolean).length;
    $('doc-word-count').textContent = `${words} words · ~${Math.max(1, Math.ceil(words / 350))} page(s)`;
  }
  document.querySelectorAll('#doc-mode-seg .sub-tab').forEach((b) => {
    b.onclick = () => {
      activeDocMode = b.dataset.dmode;
      document.querySelectorAll('#doc-mode-seg .sub-tab').forEach((x) => x.classList.toggle('active', x === b));
      applyDocTemplate($('doc-tpl-sel').value);
    };
  });
  $('doc-tpl-sel').onchange = () => applyDocTemplate($('doc-tpl-sel').value);
  $('doc-editor').oninput = refreshDocPreview;
  $('btn-doc-dl').onclick = () => dlText($('doc-editor').value, `ib-draft.${activeDocMode === 'typst' ? 'typ' : 'tex'}`);
  $('btn-doc-print').onclick = () => window.print();

  /* ---------------- View 4: Rubrics, Core Matrix & Timeline ---------------- */
  const RUBRIC_DEFS = {
    'math-ia': [
      { k: 'A Presentation', max: 4, v: 4 }, { k: 'B Math Comm', max: 4, v: 3 },
      { k: 'C Engagement', max: 3, v: 3 }, { k: 'D Reflection', max: 3, v: 3 },
      { k: 'E Use of Math', max: 6, v: 5 }
    ],
    'sci-ia': [
      { k: 'Research Design', max: 6, v: 5 }, { k: 'Data Analysis', max: 6, v: 6 },
      { k: 'Conclusion', max: 6, v: 5 }, { k: 'Evaluation', max: 6, v: 5 }
    ],
    ee: [
      { k: 'A Focus & Method', max: 6, v: 5 }, { k: 'B Knowledge', max: 6, v: 5 },
      { k: 'C Critical Thinking', max: 12, v: 10 }, { k: 'D Presentation', max: 4, v: 4 },
      { k: 'E Engagement (RPPF)', max: 6, v: 5 }
    ],
    tok: [
      { k: 'TOK Exhibition (1/3)', max: 10, v: 8 },
      { k: 'TOK Essay (2/3)', max: 10, v: 8 }
    ]
  };
  function renderRubricSliders() {
    const key = $('rub-sel').value;
    const defs = RUBRIC_DEFS[key];
    $('rub-sliders').innerHTML = defs.map((d, i) => `<div class="slider-item">
      <div class="top"><span>${d.k}</span><span style="font-family:var(--mono);" id="rv-${i}">${d.v} / ${d.max}</span></div>
      <input type="range" min="0" max="${d.max}" value="${d.v}" data-ri="${i}" />
    </div>`).join('');
    $('rub-sliders').querySelectorAll('input[type="range"]').forEach((inp) => {
      inp.oninput = () => {
        defs[Number(inp.dataset.ri)].v = Number(inp.value);
        $(`rv-${inp.dataset.ri}`).textContent = `${inp.value} / ${defs[Number(inp.dataset.ri)].max}`;
        renderRubricPredict();
      };
    });
    renderRubricPredict();
  }
  function renderRubricPredict() {
    const key = $('rub-sel').value;
    const defs = RUBRIC_DEFS[key];
    let total, band;
    if (key === 'tok') {
      total = Math.round((defs[0].v + 2 * defs[1].v) / 3 * 10) / 10;
      const pts = Math.round((defs[0].v + 2 * defs[1].v)); // /30
      band = pts >= 22 ? 'A' : pts >= 16 ? 'B' : pts >= 10 ? 'C' : pts >= 4 ? 'D' : 'E';
      $('rub-total').textContent = `${total}`;
      $('rub-grade').textContent = `${isZh() ? '预计等级' : 'Predicted Grade'}: ${band} (${pts}/30 weighted)`;
    } else {
      total = defs.reduce((s, d) => s + d.v, 0);
      const max = defs.reduce((s, d) => s + d.max, 0);
      const pct = total / max;
      if (key === 'ee') band = total >= 27 ? 'A' : total >= 21 ? 'B' : total >= 14 ? 'C' : total >= 7 ? 'D' : 'E';
      else band = pct >= 0.80 ? '7' : pct >= 0.68 ? '6' : pct >= 0.56 ? '5' : pct >= 0.44 ? '4' : '3';
      $('rub-total').textContent = `${total}`;
      $('rub-grade').textContent = `${isZh() ? '预计等级' : 'Predicted Band'}: ${band} (${total} / ${max})`;
    }
  }
  $('rub-sel').onchange = renderRubricSliders;

  /* Official IB Core Points Matrix (TOK × EE) */
  const GRADES = ['A', 'B', 'C', 'D', 'E'];
  const CORE_MAT = [
    [3, 3, 2, 2, 'F'],
    [3, 2, 2, 1, 'F'],
    [2, 2, 1, 0, 'F'],
    [2, 1, 0, 0, 'F'],
    ['F', 'F', 'F', 'F', 'F']
  ];
  function renderCoreMatrix() {
    const ti = GRADES.indexOf($('mat-tok').value);
    const ei = GRADES.indexOf($('mat-ee').value);
    const head = `<tr><th>TOK \\ EE</th>${GRADES.map((g) => `<th style="text-align:center;">${g}</th>`).join('')}</tr>`;
    const body = GRADES.map((tg, r) => `<tr><th>${tg}</th>${GRADES.map((eg, c) => {
      const val = CORE_MAT[r][c];
      const cls = val === 'F' ? 'pts-f' : `pts-${val}`;
      return `<td class="matrix-cell ${cls} ${r === ti && c === ei ? 'selected' : ''}">${val === 'F' ? 'Fail' : `+${val}`}</td>`;
    }).join('')}</tr>`).join('');
    $('core-matrix-wrap').innerHTML = `<table class="ib-table"><thead>${head}</thead><tbody>${body}</tbody></table>`;
    const cur = CORE_MAT[ti][ei];
    $('core-matrix-note').textContent = cur === 'F'
      ? (isZh() ? '⚠️ 注意：任一科目获得 E 等级将导致 IB 文凭不予授予（Failing Condition）' : '⚠️ Failing condition: grade E in TOK or EE prevents diploma award.')
      : (isZh() ? `当前组合（TOK ${GRADES[ti]} × EE ${GRADES[ei]}）可获 +${cur} 核心附加分（满分 3 分）` : `TOK ${GRADES[ti]} × EE ${GRADES[ei]} awards +${cur} / 3 Core Points`);
  }
  $('mat-tok').onchange = renderCoreMatrix;
  $('mat-ee').onchange = renderCoreMatrix;

  /* Milestone Timeline Generator */
  const dlInput = $('tl-deadline');
  const defDate = new Date(Date.now() + 90 * 86400000);
  dlInput.value = defDate.toISOString().slice(0, 10);
  function renderTimeline() {
    const end = new Date(dlInput.value + 'T00:00:00');
    const steps = [
      { d: -84, zh: '确定学科与初版 RQ（使用可行性评估器）', en: 'Finalize subject & draft RQ' },
      { d: -68, zh: '文献调研 / 预实验与误差评估', en: 'Literature review / pilot experiment' },
      { d: -45, zh: '完成正式数据采集与 Python/R 分析', en: 'Primary data collection & analysis' },
      { d: -25, zh: '完成初稿排版（LaTeX / Typst）', en: 'Complete full first draft' },
      { d: -12, zh: '导师反馈修改与考官标准逐条自查', en: 'Supervisor feedback & rubric audit' },
      { d: -3, zh: '引用格式、字数限制与学术诚信终审', en: 'Final citations, word count & formatting' },
      { d: 0, zh: '正式提交终稿', en: 'Final submission' }
    ];
    $('tl-wrap').innerHTML = `<table class="ib-table"><thead><tr><th>Target Date</th><th>Offset</th><th>Milestone</th></tr></thead><tbody>${
      steps.map((s) => {
        const dt = new Date(end.getTime() + s.d * 86400000);
        return `<tr><td style="font-family:var(--mono);">${dt.toISOString().slice(0, 10)}</td><td><span class="badge">${s.d === 0 ? 'D-Day' : `D${s.d}`}</span></td><td>${isZh() ? s.zh : s.en}</td></tr>`;
      }).join('')
    }</tbody></table>`;
  }
  dlInput.onchange = renderTimeline;

  /* Boot */
  window.IBI18n.applyDom();
  renderTopics();
  evaluateRq();
  renderPrompts();
  renderTokMatrix();
  renderExemplarList();
  renderExemplarDetail();
  renderCodePresets();
  applyCodePreset('regression');
  runCodeInstant();
  renderPlotPresets();
  applyPlotPreset('damped');
  applyDocTemplate('math');
  renderRubricSliders();
  renderCoreMatrix();
  renderTimeline();

  window.ibStudioDebug = { switchView, selectWbTab, evaluateRq, renderTopics };
})();
