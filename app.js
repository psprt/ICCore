/**
 * ICCore — International Curriculum Core Controller
 * SPDX-License-Identifier: MIT
 */
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const { TOPICS, TOK_PROMPTS, TOK_CONCEPTS, TOK_AOKS, TOK_MATRIX_QUESTIONS } = window.ICTopicsData;
  const { EXEMPLARS, OFFICIAL_REPOS, REFLECTION_CASES } = window.ICExemplarsData;
  const RD = window.ICResearchData;
  const WB = window.ICWorkbench;
  const isZh = () => window.ICI18n.getLang() !== 'en';

  const currBadgeCls = (c) => {
    const s = String(c || '').toLowerCase();
    if (s.includes('a-level') || s === 'epq') return 'al';
    if (s === 'ap') return 'ap';
    if (s === 'igcse' || s === 'myp') return 'igcse';
    return 'ib';
  };
  const typeBadgeCls = (t) => {
    if (t === 'EE' || t === 'EPQ') return 'ee';
    if (String(t).startsWith('TOK') || t === 'AP Seminar') return 'tok';
    return 'ia';
  };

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

  /* ---------------- Primary Navigation ---------------- */
  let activeView = 'topics';
  function switchView(v) {
    activeView = v;
    document.querySelectorAll('.nav-tab, .m-tab').forEach((b) => b.classList.toggle('active', b.dataset.view === v));
    document.querySelectorAll('.view-pane').forEach((p) => p.classList.toggle('active', p.id === `view-${v}`));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('.nav-tab, .m-tab').forEach((b) => { b.onclick = () => switchView(b.dataset.view); });
  $('btn-home').onclick = () => switchView('topics');
  $('cta-explore').onclick = () => $('topics-anchor').scrollIntoView({ behavior: 'smooth' });
  if ($('cta-datasets')) $('cta-datasets').onclick = () => { switchView('research'); selectResearchSub('demos'); };
  $('cta-workbench').onclick = () => switchView('workbench');

  /* Theme & Language */
  $('btn-theme').onclick = () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    $('meta-theme').setAttribute('content', next === 'dark' ? '#0D0F14' : '#F6F3EC');
    try { localStorage.setItem('iccore_theme', next); } catch (_) {}
  };
  $('btn-lang').onclick = () => {
    window.ICI18n.setLang(isZh() ? 'en' : 'zh');
    renderTopics();
    evaluateRq();
    renderPrompts();
    renderTokMatrix();
    renderDatasetDemos();
    renderPortals();
    renderLitSection();
    renderCraap();
    renderStatMethods();
    renderWritingArchitect();
    renderRevisionPasses();
    renderRewrites();
    runParagraphDiag();
    renderPhraseBank();
    renderDefenseQa();
    renderExemplarList();
    renderExemplarDetail();
    renderOfficialRepos();
    renderReflectionCases();
    renderCodePresets();
    renderPlotPresets();
    renderRubricPredict();
    renderCoreMatrix();
    renderGradeConverter();
    renderTimeline();
  };

  /* ---------------- View 1: Topics Explorer ---------------- */
  let topicCurr = 'ALL';
  document.querySelectorAll('#topic-subtabs .sub-tab').forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll('#topic-subtabs .sub-tab').forEach((x) => x.classList.toggle('active', x === b));
      document.querySelectorAll('.tsub-pane').forEach((p) => { p.style.display = p.id === `tsub-${b.dataset.tsub}` ? 'block' : 'none'; });
    };
  });

  function openTopicWorkbench(topic) {
    switchView('workbench');
    const tab = topic.wbTab || 'code';
    selectWbTab(tab);
    if (tab === 'plot' && WB.PLOT_PRESETS[topic.wbPreset]) {
      $('plot-preset-sel').value = topic.wbPreset;
      applyPlotPreset(topic.wbPreset);
    } else if (tab === 'doc' && WB.DOC_TEMPLATES[topic.wbPreset]) {
      $('doc-tpl-sel').value = topic.wbPreset;
      applyDocTemplate(topic.wbPreset);
    } else if (tab === 'code' && WB.CODE_PRESETS[topic.wbPreset]) {
      $('code-preset-sel').value = topic.wbPreset;
      applyCodePreset(topic.wbPreset);
      runCodeInstant();
    } else if (tab === 'uncert') {
      refreshUncert();
      refreshStats();
    } else if (tab === 'cite') {
      refreshCitePreview();
    }
  }

  let modalTopic = null;
  function openTopicModal(tp) {
    modalTopic = tp;
    $('mt-badges').innerHTML = `<span class="badge ${currBadgeCls(tp.curriculum)}">${tp.curriculum}</span><span class="badge ${typeBadgeCls(tp.type)}">${tp.type}</span><span class="badge">${tp.subject}</span><span class="badge">${tp.limit}</span>`;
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
  if ($('mt-copy-rq')) {
    $('mt-copy-rq').onclick = () => {
      if (!modalTopic) return;
      const rq = isZh() ? modalTopic.rqZh : modalTopic.rqEn;
      navigator.clipboard?.writeText(rq).then(() => toast(isZh() ? '已复制研究问题' : 'RQ copied')).catch(() => {});
    };
  }
  if ($('mt-to-eval')) {
    $('mt-to-eval').onclick = () => {
      if (!modalTopic) return;
      $('modal-topic').classList.remove('open');
      document.querySelectorAll('#topic-subtabs .sub-tab').forEach((x) => x.classList.toggle('active', x.dataset.tsub === 'evaluator'));
      document.querySelectorAll('.tsub-pane').forEach((p) => { p.style.display = p.id === 'tsub-evaluator' ? 'block' : 'none'; });
      $('ev-subject').value = modalTopic.subject || '';
      $('ev-rq').value = modalTopic.rqEn || modalTopic.rqZh || '';
      evaluateRq();
      $('topics-anchor').scrollIntoView({ behavior: 'smooth' });
    };
  }
  if ($('mt-to-lit')) {
    $('mt-to-lit').onclick = () => {
      if (!modalTopic) return;
      $('modal-topic').classList.remove('open');
      const kw = String(modalTopic.titleEn || modalTopic.subject || '').replace(/[^\w\s-]/g, ' ').split(/\s+/).filter((w) => w.length > 3).slice(0, 6).join(' ');
      $('lit-query').value = kw;
      switchView('research');
      selectResearchSub('lit');
      renderLitLaunchers();
    };
  }

  function classifyDiscipline(tp) {
    const s = `${tp.subject || ''} ${tp.type || ''}`.toLowerCase();
    if (/tok|global perspectives|world studies|myp personal/.test(s)) return 'Core';
    if (/math|calculus|stat|computer science|cs\b|ai\b|further maths/.test(s)) return 'MathCS';
    if (/econ|business|finance|politics|geography|geo\b/.test(s)) return 'EconBiz';
    if (/history|lit|english|chinese|psych|law|visual arts|arch/.test(s)) return 'Humanities';
    return 'STEM';
  }

  function renderTopics() {
    const q = ($('topic-search').value || '').trim().toLowerCase();
    const tpType = $('topic-type-sel').value;
    const disc = $('topic-disc-sel') ? $('topic-disc-sel').value : 'ALL';
    const list = TOPICS.filter((tp) => {
      if (topicCurr !== 'ALL' && tp.curriculum !== topicCurr) return false;
      if (tpType !== 'ALL' && tp.type !== tpType) return false;
      if (disc !== 'ALL' && classifyDiscipline(tp) !== disc) return false;
      if (q) {
        const blob = `${tp.curriculum} ${tp.type} ${tp.titleZh} ${tp.titleEn} ${tp.subject} ${tp.rqZh} ${tp.rqEn} ${tp.tools.join(' ')}`.toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });
    $('topic-count').textContent = `${list.length} / ${TOPICS.length} items`;
    const grid = $('topics-grid');
    grid.innerHTML = list.map((tp) => `<article class="card">
      <div class="meta-row">
        <span class="badge ${currBadgeCls(tp.curriculum)}">${tp.curriculum}</span>
        <span class="badge ${typeBadgeCls(tp.type)}">${tp.type}</span>
        <span class="badge" style="margin-left:auto;font-family:var(--mono);">${tp.limit}</span>
      </div>
      <div style="font-size:11.5px;font-weight:700;color:var(--muted);">${tp.subject}</div>
      <h3 class="card-title">${isZh() ? tp.titleZh : tp.titleEn}</h3>
      <div class="card-rq">${isZh() ? tp.rqZh : tp.rqEn}</div>
      <div class="meta-row">${tp.tools.map((tl) => `<span class="badge tool">${tl}</span>`).join('')}</div>
      <div class="card-foot">
        <button type="button" class="btn sm" data-detail="${tp.id}">${window.ICI18n.t('view_detail')}</button>
        <button type="button" class="btn sm soft" data-wb="${tp.id}">${window.ICI18n.t('open_wb')}</button>
      </div>
    </article>`).join('');
    grid.querySelectorAll('[data-detail]').forEach((b) => { b.onclick = () => openTopicModal(TOPICS.find((x) => x.id === b.dataset.detail)); });
    grid.querySelectorAll('[data-wb]').forEach((b) => { b.onclick = () => openTopicWorkbench(TOPICS.find((x) => x.id === b.dataset.wb)); });
  }
  $('topic-search').oninput = renderTopics;
  $('topic-type-sel').onchange = renderTopics;
  if ($('topic-disc-sel')) $('topic-disc-sel').onchange = renderTopics;
  document.querySelectorAll('#topic-curr-chips .chip').forEach((c) => {
    c.onclick = () => {
      topicCurr = c.dataset.curr;
      document.querySelectorAll('#topic-curr-chips .chip').forEach((x) => x.classList.toggle('active', x === c));
      renderTopics();
    };
  });

  /* RQ Feasibility Evaluator */
  const RQ_SAMPLES = {
    phys: { type: 'IB IA', subject: 'Physics HL', rq: 'How does aluminium plate thickness (1.0–8.0 mm) affect the exponential damping constant γ of a swinging neodymium magnet pendulum?' },
    epq: { type: 'A-Level EPQ', subject: 'AI & Medicine', rq: 'To what extent can Grad-CAM-enhanced lightweight CNNs balance sensitivity and demographic fairness across skin-tone groups in 2020–2025 clinical datasets?' },
    ap: { type: 'AP Research', subject: 'Environmental Science', rq: 'To what extent do high-albedo cool roofs (SRI > 82) reduce afternoon 2m air temperatures across high-density subtropical city blocks?' }
  };
  document.querySelectorAll('#ev-samples [data-sample]').forEach((btn) => {
    btn.onclick = () => {
      const s = RQ_SAMPLES[btn.dataset.sample];
      if (!s) return;
      $('ev-type').value = s.type;
      $('ev-subject').value = s.subject;
      $('ev-rq').value = s.rq;
      evaluateRq();
    };
  });
  function evaluateRq() {
    const rq = ($('ev-rq').value || '').trim();
    const type = $('ev-type').value;
    const words = rq ? rq.split(/\s+/).length : 0;
    const checks = [
      { ok: rq.endsWith('?') || rq.endsWith('？'), msg: isZh() ? '以明确的疑问句结尾（符合 RQ 规范）' : 'Ends with a clear question mark' },
      { ok: /to what extent|how does|how can|how accurately|compare|effect of|在多大程度上|如何影响|差异/.test(rq.toLowerCase()), msg: isZh() ? '包含高阶分析指令词（How / To what extent）' : 'Contains analytical command phrasing' },
      { ok: /\d/.test(rq) || type === 'IB TOK', msg: isZh() ? (type === 'IB TOK' ? 'TOK 无需硬性数值范围' : '包含具体量化范围或参数区间（防止题目过大）') : 'Defines a bounded quantitative/temporal scope' },
      { ok: (rq.length >= 20 && words <= 42), msg: isZh() ? `长度适中（当前 ${words} 词 / ${rq.length} 字符）` : `Balanced length (${words} words)` },
      { ok: !/\b(everything|always|best|why is|最好|所有|一切)\b/i.test(rq), msg: isZh() ? '未出现过度绝对化或宽泛词汇' : 'Avoids overly broad/subjective wording' }
    ];
    const score = Math.round((checks.filter((c) => c.ok).length / checks.length) * 100);
    $('ev-score').textContent = String(score);
    $('ev-verdict').textContent = score >= 80
      ? (isZh() ? '高分潜力 · 范围清晰' : 'Strong Focus · High Potential')
      : score >= 60
        ? (isZh() ? '可用 · 建议进一步收敛变量' : 'Good Start · Narrow the Scope')
        : (isZh() ? '偏宽泛 · 请补充具体范围与比较维度' : 'Too Broad · Add Specific Scope');
    $('ev-sub').textContent = `${type} · ${$('ev-subject').value || 'Subject'}`;
    $('ev-checks').innerHTML = checks.map((c) => `<li class="${c.ok ? 'pass' : 'warn'}">${c.ok ? '✓' : '!'} <span>${c.msg}</span></li>`).join('');
  }
  $('btn-eval-run').onclick = evaluateRq;
  $('ev-rq').oninput = evaluateRq;
  $('ev-type').onchange = evaluateRq;
  $('btn-eval-export').onclick = () => {
    const md = `# ICCore Research Proposal\n\n- **Assessment:** ${$('ev-type').value}\n- **Subject:** ${$('ev-subject').value}\n- **Readiness Score:** ${$('ev-score').textContent}/100\n- **Research Question:** ${$('ev-rq').value.trim()}\n\n## Next Steps\n1. Finalize variables / primary sources & ethics check.\n2. Pilot data collection & uncertainty plan.\n3. Draft outline aligned with official criteria.\n`;
    dlText(md, 'iccore-rq-proposal.md', 'text/markdown;charset=utf-8');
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

  /* Full AOK × 12 Key Concepts Matrix */
  function renderTokMatrix() {
    const q = ($('matrix-search').value || '').trim().toLowerCase();
    const visibleIdx = TOK_CONCEPTS.map((c, i) => ({ c, i })).filter(({ c, i }) => {
      if (!q) return true;
      if (`${c.key} ${c.zh}`.toLowerCase().includes(q)) return true;
      return TOK_AOKS.some((a) => (TOK_MATRIX_QUESTIONS[a.key]?.[i] || '').toLowerCase().includes(q));
    });
    const head = `<tr><th>AOK</th>${visibleIdx.map(({ c }) => `<th>${isZh() ? c.zh : c.key}</th>`).join('')}</tr>`;
    const body = TOK_AOKS.map((a) => `<tr>
      <td style="min-width:130px;"><strong>${isZh() ? a.zh : a.key}</strong><div style="font-size:11px;color:var(--muted);">${a.noteZh}</div></td>
      ${visibleIdx.map(({ i }) => `<td style="min-width:165px;font-size:11.5px;color:var(--ink-2);">${TOK_MATRIX_QUESTIONS[a.key]?.[i] || '—'}</td>`).join('')}
    </tr>`).join('');
    $('tok-matrix-wrap').innerHTML = `<table class="ib-table"><thead>${head}</thead><tbody>${body}</tbody></table>`;
  }
  $('matrix-search').oninput = renderTokMatrix;

  /* ---------------- View 2: Data & Literature ---------------- */
  function selectResearchSub(sub) {
    document.querySelectorAll('#research-subtabs .sub-tab').forEach((x) => x.classList.toggle('active', x.dataset.rsub === sub));
    document.querySelectorAll('.rsub-pane').forEach((p) => { p.style.display = p.id === `rsub-${sub}` ? 'block' : 'none'; });
  }
  document.querySelectorAll('#research-subtabs .sub-tab').forEach((b) => {
    b.onclick = () => selectResearchSub(b.dataset.rsub);
  });

  let activeDsSub = 'ALL';
  function renderDatasetDemos() {
    const list = RD.DATASET_DEMOS.filter((d) => activeDsSub === 'ALL' || d.subject.toLowerCase().includes(activeDsSub.toLowerCase()));
    $('ds-count').textContent = `${list.length} / ${RD.DATASET_DEMOS.length}`;
    const grid = $('ds-demos-grid');
    grid.innerHTML = list.map((d) => {
      const lines = d.csv.trim().split('\n');
      const headCols = lines[0].split(',');
      const previewRows = lines.slice(1, 6).map((ln) => `<tr>${ln.split(',').map((c) => `<td>${c}</td>`).join('')}</tr>`).join('');
      const totalRows = lines.length - 1;
      return `<article class="card">
        <div class="meta-row">
          <span class="badge ee">${d.subject}</span>
          <span class="badge">${d.curriculum}</span>
          <span class="badge tool" style="margin-left:auto;">${totalRows} rows</span>
        </div>
        <h3 class="card-title">${isZh() ? d.titleZh : d.titleEn}</h3>
        <div style="font-size:12.8px;color:var(--muted);line-height:1.55;">${isZh() ? d.descZh : d.descEn}</div>
        <div class="card-rq" style="font-size:12.2px;">${isZh() ? d.rqIdeaZh : d.rqIdeaEn}</div>
        <table class="ds-table-mini"><thead><tr>${headCols.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${previewRows}</tbody></table>
        <div style="font-size:11px;color:var(--muted);">${isZh() ? d.sourceNoteZh : d.sourceNoteEn}</div>
        <div class="card-foot">
          <button type="button" class="btn sm accent" data-ds-plot="${d.id}">${isZh() ? '导入绘图台' : 'Send to Plotter'}</button>
          <button type="button" class="btn sm slate" data-ds-stat="${d.id}">${isZh() ? '导入统计' : 'Send to Stats'}</button>
          <button type="button" class="btn sm" data-ds-dl="${d.id}">CSV ↓</button>
          <button type="button" class="btn sm" data-ds-cp="${d.id}">${isZh() ? '复制' : 'Copy'}</button>
        </div>
      </article>`;
    }).join('');
    grid.querySelectorAll('[data-ds-plot]').forEach((b) => {
      b.onclick = () => {
        const d = RD.DATASET_DEMOS.find((x) => x.id === b.dataset.dsPlot);
        if (!d) return;
        $('plot-csv').value = d.csv;
        $('plot-xlbl').value = d.xLbl;
        $('plot-ylbl').value = d.yLbl;
        $('plot-fit-sel').value = d.fitModel || 'linear';
        activeLin = 'raw';
        document.querySelectorAll('#plot-lin-bar [data-lin]').forEach((c) => c.classList.toggle('active', c.dataset.lin === 'raw'));
        switchView('workbench');
        selectWbTab('plot');
        refreshPlot();
        toast(isZh() ? `已载入：${d.titleZh}` : `Loaded: ${d.titleEn}`);
      };
    });
    grid.querySelectorAll('[data-ds-stat]').forEach((b) => {
      b.onclick = () => {
        const d = RD.DATASET_DEMOS.find((x) => x.id === b.dataset.dsStat);
        if (!d) return;
        $('st-a').value = d.statsA;
        $('st-b').value = d.statsB;
        switchView('workbench');
        selectWbTab('uncert');
        refreshStats();
        toast(isZh() ? '已填入两组对比样本' : 'Loaded two groups into Stats');
      };
    });
    grid.querySelectorAll('[data-ds-dl]').forEach((b) => {
      b.onclick = () => {
        const d = RD.DATASET_DEMOS.find((x) => x.id === b.dataset.dsDl);
        if (d) { dlText(d.csv, `iccore-${d.id}.csv`, 'text/csv;charset=utf-8'); toast('CSV downloaded'); }
      };
    });
    grid.querySelectorAll('[data-ds-cp]').forEach((b) => {
      b.onclick = () => {
        const d = RD.DATASET_DEMOS.find((x) => x.id === b.dataset.dsCp);
        if (d) navigator.clipboard?.writeText(d.csv).then(() => toast(isZh() ? 'CSV 已复制' : 'CSV copied')).catch(() => {});
      };
    });
  }
  document.querySelectorAll('#ds-subj-chips .chip').forEach((c) => {
    c.onclick = () => {
      activeDsSub = c.dataset.dssub;
      document.querySelectorAll('#ds-subj-chips .chip').forEach((x) => x.classList.toggle('active', x === c));
      renderDatasetDemos();
    };
  });

  let activePortalCat = 'ALL';
  function renderPortals() {
    const q = ($('portal-search').value || '').trim().toLowerCase();
    const list = RD.DATA_PORTALS.filter((p) => {
      if (activePortalCat !== 'ALL' && p.cat !== activePortalCat) return false;
      if (q && !`${p.name} ${p.cat} ${p.curricula} ${p.tipZh} ${p.tipEn} ${p.format}`.toLowerCase().includes(q)) return false;
      return true;
    });
    $('portals-grid').innerHTML = list.map((p) => `<a class="card portal-card" href="${p.url}" target="_blank" rel="noopener noreferrer">
      <span class="ext-arrow" aria-hidden="true">↗</span>
      <div class="meta-row">
        <span class="badge ia">${p.format}</span>
        <span class="badge">${p.curricula}</span>
      </div>
      <h3 class="card-title" style="padding-right:18px;">${p.name}</h3>
      <div style="font-size:12.8px;color:var(--muted);line-height:1.56;">${isZh() ? p.tipZh : p.tipEn}</div>
    </a>`).join('');
  }
  $('portal-search').oninput = renderPortals;
  document.querySelectorAll('#portal-cat-chips .chip').forEach((c) => {
    c.onclick = () => {
      activePortalCat = c.dataset.pcat;
      document.querySelectorAll('#portal-cat-chips .chip').forEach((x) => x.classList.toggle('active', x === c));
      renderPortals();
    };
  });

  let activeLitRole = 'ALL';
  function renderLitLaunchers() {
    const rawQ = ($('lit-query').value || '').trim() || 'climate cooling urban canopy';
    const yr = ($('lit-year').value || '').trim();
    const qEnc = encodeURIComponent(yr ? `${rawQ}` : rawQ);
    const gsUrl = `https://scholar.google.com/scholar?q=${qEnc}${yr ? `&as_ylo=${encodeURIComponent(yr)}` : ''}`;
    const targets = [
      { name: 'Google Scholar', url: gsUrl },
      { name: 'Semantic Scholar', url: `https://www.semanticscholar.org/search?q=${qEnc}` },
      { name: 'OpenAlex', url: `https://openalex.org/works?page=1&filter=default.search%3A${qEnc}` },
      { name: 'arXiv', url: `https://arxiv.org/search/?query=${qEnc}&searchtype=all` },
      { name: 'PubMed Central', url: `https://pmc.ncbi.nlm.nih.gov/search/?term=${qEnc}` },
      { name: 'CORE', url: `https://core.ac.uk/search?q=${qEnc}` },
      { name: 'CrossRef', url: `https://search.crossref.org/?q=${qEnc}&from_ui=yes` }
    ];
    $('lit-launchers').innerHTML = targets.map((t) => `<a class="btn sm soft" href="${t.url}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">${t.name} ↗</a>`).join('');
  }
  function renderLitSection() {
    renderLitLaunchers();
    $('lit-qb-title').textContent = isZh() ? '学术文献检索构建' : 'Literature Search Builder';
    $('btn-lit-to-cite').textContent = isZh() ? '去生成引用 →' : 'Citation Tool →';
    const list = RD.LIT_CHANNELS.filter((c) => activeLitRole === 'ALL' || c.role === activeLitRole);
    const roleLbl = (r) => r === 'discover' ? (isZh() ? '发现脉络' : 'Discovery') : (r === 'open' ? (isZh() ? '开放全文' : 'Open PDF') : (isZh() ? '核验查真' : 'Verify'));
    const roleCls = (r) => r === 'discover' ? 'ia' : (r === 'open' ? 'ok' : 'tok');
    $('lit-channels-grid').innerHTML = list.map((c) => `<a class="card portal-card" href="${c.url}" target="_blank" rel="noopener noreferrer">
      <span class="ext-arrow" aria-hidden="true">↗</span>
      <div class="meta-row"><span class="badge ${roleCls(c.role)}">${roleLbl(c.role)}</span></div>
      <h3 class="card-title" style="padding-right:18px;">${c.name}</h3>
      <div style="font-size:12.8px;color:var(--ink-2);line-height:1.54;">${isZh() ? c.descZh : c.descEn}</div>
      <div style="font-size:11.8px;color:var(--muted);margin-top:auto;padding-top:4px;border-top:1px dashed var(--line);">${isZh() ? c.tipZh : c.tipEn}</div>
    </a>`).join('');
  }
  $('lit-query').oninput = renderLitLaunchers;
  $('lit-year').oninput = renderLitLaunchers;
  $('btn-lit-to-cite').onclick = () => { switchView('workbench'); selectWbTab('cite'); };
  document.querySelectorAll('#lit-role-chips .chip').forEach((c) => {
    c.onclick = () => {
      activeLitRole = c.dataset.lrole;
      document.querySelectorAll('#lit-role-chips .chip').forEach((x) => x.classList.toggle('active', x === c));
      renderLitSection();
    };
  });

  const craapState = {};
  function renderCraap() {
    $('craap-title').textContent = isZh() ? 'CRAAP 来源信度核查' : 'CRAAP Source Verification';
    const done = RD.CRAAP_CRITERIA.filter((c) => craapState[c.id]).length;
    $('craap-score').textContent = `${done} / ${RD.CRAAP_CRITERIA.length}`;
    $('craap-grid').innerHTML = RD.CRAAP_CRITERIA.map((c) => `<div class="craap-item ${craapState[c.id] ? 'checked' : ''}" data-craap="${c.id}">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="craap-letter">${c.letter}</span>
        <span style="font-size:12px;color:var(--muted);">${craapState[c.id] ? '✓' : '○'}</span>
      </div>
      <div style="font-weight:680;font-size:13px;">${isZh() ? c.titleZh : c.titleEn}</div>
      <div style="font-size:11.8px;color:var(--muted);line-height:1.48;">${isZh() ? c.qZh : c.qEn}</div>
    </div>`).join('');
    $('craap-grid').querySelectorAll('[data-craap]').forEach((el) => {
      el.onclick = () => { craapState[el.dataset.craap] = !craapState[el.dataset.craap]; renderCraap(); };
    });
  }

  /* ---------------- Sub 2D: Method & Statistical Test Selector ---------------- */
  let activeMethCat = 'ALL';
  function renderStatMethods() {
    const grid = $('methods-grid');
    if (!grid || !RD.STAT_METHODS) return;
    const list = RD.STAT_METHODS.filter((m) => activeMethCat === 'ALL' || m.cat === activeMethCat);
    grid.innerHTML = list.map((m) => `<article class="card">
      <div class="meta-row">
        <span class="badge ia">${m.cat}</span>
        <span class="badge">${isZh() ? m.fallbackZh : m.fallbackEn}</span>
      </div>
      <h3 class="card-title">${isZh() ? m.nameZh : m.nameEn}</h3>
      <div style="font-size:12.8px;color:var(--ink-2);line-height:1.56;">${isZh() ? m.whenZh : m.whenEn}</div>
      <div style="font-size:12px;color:var(--muted);line-height:1.52;"><strong>${isZh() ? '前提与规范：' : 'Assumptions: '}</strong>${isZh() ? m.assumptionsZh : m.assumptionsEn}</div>
      <div class="card-rq" style="font-family:var(--mono);font-size:11.6px;">${isZh() ? m.reportZh : m.reportEn}</div>
      <div class="card-foot">
        <button type="button" class="btn sm soft" data-mwb="${m.id}">${isZh() ? '在工具台打开' : 'Open in Workbench'}</button>
        <button type="button" class="btn sm" data-mcp="${m.id}">${isZh() ? '复制报告模板' : 'Copy Template'}</button>
      </div>
    </article>`).join('');
    grid.querySelectorAll('[data-mwb]').forEach((b) => {
      b.onclick = () => {
        const m = RD.STAT_METHODS.find((x) => x.id === b.dataset.mwb);
        if (!m) return;
        openTopicWorkbench({ wbTab: m.wbTab, wbPreset: m.wbPreset });
      };
    });
    grid.querySelectorAll('[data-mcp]').forEach((b) => {
      b.onclick = () => {
        const m = RD.STAT_METHODS.find((x) => x.id === b.dataset.mcp);
        if (m) navigator.clipboard?.writeText(isZh() ? m.reportZh : m.reportEn).then(() => toast(isZh() ? '已复制报告格式' : 'Template copied')).catch(() => {});
      };
    });
  }
  document.querySelectorAll('#meth-cat-chips .chip').forEach((c) => {
    c.onclick = () => {
      activeMethCat = c.dataset.mcat;
      document.querySelectorAll('#meth-cat-chips .chip').forEach((x) => x.classList.toggle('active', x === c));
      renderStatMethods();
    };
  });

  /* ---------------- View 3: Writing Logic, Polish & Phrases ---------------- */
  document.querySelectorAll('#writing-subtabs .sub-tab').forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll('#writing-subtabs .sub-tab').forEach((x) => x.classList.toggle('active', x === b));
      document.querySelectorAll('.wsub-pane').forEach((p) => { p.style.display = p.id === `wsub-${b.dataset.wsub}` ? 'block' : 'none'; });
    };
  });

  const WR_KEY = 'iccore_outlines_v1';
  let wrNotes = {};
  try { wrNotes = JSON.parse(localStorage.getItem(WR_KEY) || '{}') || {}; } catch (_) {}
  let activeWrType = 'imrad';
  let activeWrStep = 0;

  function renderWritingArchitect() {
    const keys = Object.keys(RD.WRITING_STRUCTURES);
    $('wr-type-chips').innerHTML = keys.map((k) => {
      const s = RD.WRITING_STRUCTURES[k];
      return `<button type="button" class="chip ${k === activeWrType ? 'active' : ''}" data-wrt="${k}">${isZh() ? s.nameZh : s.nameEn}</button>`;
    }).join('');
    $('wr-type-chips').querySelectorAll('[data-wrt]').forEach((b) => {
      b.onclick = () => { activeWrType = b.dataset.wrt; activeWrStep = 0; renderWritingArchitect(); };
    });

    const cur = RD.WRITING_STRUCTURES[activeWrType];
    $('wr-stage-track').innerHTML = cur.stages.map((st, idx) => `<button type="button" class="stage-pill ${idx === activeWrStep ? 'active' : ''}" data-wstep="${idx}">
      <div class="num"><span>${st.step}</span><span>${st.share}</span></div>
      <div class="lbl">${isZh() ? st.nameZh : st.nameEn}</div>
      <div class="stage-bar"><span style="width:${st.share};"></span></div>
    </button>`).join('');
    $('wr-stage-track').querySelectorAll('[data-wstep]').forEach((b) => {
      b.onclick = () => {
        activeWrStep = Number(b.dataset.wstep);
        renderWritingArchitect();
        const card = $('wr-outline-list').querySelector(`[data-ocard="${activeWrStep}"]`);
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
    });

    $('wr-outline-list').innerHTML = cur.stages.map((st, idx) => {
      const nk = `${activeWrType}_${st.step}`;
      const val = wrNotes[nk] || '';
      return `<div class="outline-card ${idx === activeWrStep ? 'active' : ''}" data-ocard="${idx}">
        <div style="display:flex;flex-direction:column;gap:8px;">
          <div class="meta-row">
            <span class="badge ee">${st.step}</span>
            <span class="badge tool">~${st.share}</span>
            <span class="badge">${isZh() ? cur.tagZh : cur.tagEn}</span>
          </div>
          <h3 class="card-title" style="font-size:18px;">${isZh() ? st.nameZh : st.nameEn}</h3>
          <div style="font-size:13px;color:var(--ink-2);">${isZh() ? st.goalZh : st.goalEn}</div>
          <div style="font-size:12.2px;color:var(--ok);"><strong>${isZh() ? '加分点：' : 'Looks for: '}</strong>${isZh() ? st.examinerLooksZh : st.examinerLooksEn}</div>
          <div style="font-size:12.2px;color:var(--warn);"><strong>${isZh() ? '少踩坑：' : 'Skip: '}</strong>${isZh() ? st.avoidZh : st.avoidEn}</div>
          <button type="button" class="starter-btn" data-starter="${nk}" data-stxt="${encodeURIComponent(isZh() ? st.starterZh : st.starterEn)}">
            + ${isZh() ? '插入起手句' : 'Use starter'}: “${(isZh() ? st.starterZh : st.starterEn).slice(0, 32)}…”
          </button>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <span style="font-size:11.5px;color:var(--muted);font-weight:600;">${isZh() ? '在这里写这一段的要点（自动保存在本地）' : 'Jot your section notes (auto-saved locally)'}</span>
          <textarea class="ta" rows="5" data-onote="${nk}" placeholder="${isZh() ? '写 2–3 个打算摆出来的证据、图表或关键判断…' : 'List 2–3 key points, figures, or claims for this section…'}">${val.replace(/</g, '&lt;')}</textarea>
        </div>
      </div>`;
    }).join('');

    $('wr-outline-list').querySelectorAll('[data-onote]').forEach((ta) => {
      ta.oninput = () => {
        wrNotes[ta.dataset.onote] = ta.value;
        try { localStorage.setItem(WR_KEY, JSON.stringify(wrNotes)); } catch (_) {}
      };
    });
    $('wr-outline-list').querySelectorAll('[data-starter]').forEach((btn) => {
      btn.onclick = () => {
        const nk = btn.dataset.starter;
        const txt = decodeURIComponent(btn.dataset.stxt);
        const ta = $('wr-outline-list').querySelector(`[data-onote="${nk}"]`);
        if (ta) {
          ta.value = ta.value ? `${ta.value}\n${txt}` : txt;
          wrNotes[nk] = ta.value;
          try { localStorage.setItem(WR_KEY, JSON.stringify(wrNotes)); } catch (_) {}
          toast(isZh() ? '已插入起手句' : 'Starter inserted');
        }
      };
    });
  }
  $('btn-wr-export-md').onclick = () => {
    const cur = RD.WRITING_STRUCTURES[activeWrType];
    const md = `# ${isZh() ? cur.nameZh : cur.nameEn}\n\n` + cur.stages.map((st) => {
      const note = wrNotes[`${activeWrType}_${st.step}`] || (isZh() ? st.goalZh : st.goalEn);
      return `## ${st.step} ${isZh() ? st.nameZh : st.nameEn} (${st.share})\n\n${note}\n`;
    }).join('\n');
    dlText(md, `iccore-outline-${activeWrType}.md`, 'text/markdown;charset=utf-8');
    toast(isZh() ? '已导出 Markdown 大纲' : 'Exported outline');
  };
  $('btn-wr-send-doc').onclick = () => {
    const cur = RD.WRITING_STRUCTURES[activeWrType];
    const isTyp = activeDocMode === 'typst';
    const doc = cur.stages.map((st) => {
      const heading = isTyp ? `= ${isZh() ? st.nameZh : st.nameEn}` : `\\section{${isZh() ? st.nameZh : st.nameEn}}`;
      const body = wrNotes[`${activeWrType}_${st.step}`] || (isZh() ? st.starterZh : st.starterEn);
      return `${heading}\n${body}\n`;
    }).join('\n');
    $('doc-editor').value = doc;
    switchView('workbench');
    selectWbTab('doc');
    refreshDocPreview();
    toast(isZh() ? '骨架已送入排版编辑器' : 'Outline sent to editor');
  };

  /* 3B: Paragraph Diagnostic */
  const DIAG_SAMPLE_ZH = '众所周知，随着科技的发展，我们通过这次实验非常清楚地看到，随着温度升高反应速率变得越来越快，这完美地证明了课本上的理论。当然实验里存在一些误差，后续如果能增加重复次数并注意操作细节结果应该会更好。';
  const DIAG_SAMPLE_EN = 'As everyone knows, in today\'s society our experiment clearly shows that higher temperature always speeds up reactions, which completely proves the textbook theory. Although there was a lot of human error, future studies should definitely run more trials in order to get much better results.';
  function runParagraphDiag() {
    const lang = isZh() ? 'zh' : 'en';
    const res = RD.analyzeDraft($('diag-input').value, lang);
    $('diag-title').textContent = isZh() ? '段落写作诊断' : 'Paragraph Diagnostic';
    $('diag-res-title').textContent = isZh() ? '诊断结果' : 'Diagnostic Output';
    $('diag-stats').innerHTML = `
      <div class="stat-pill"><div class="k">${isZh() ? '字/词数' : 'Words'}</div><div class="v">${res.words}</div></div>
      <div class="stat-pill"><div class="k">${isZh() ? '句数' : 'Sentences'}</div><div class="v">${res.sentences}</div></div>
      <div class="stat-pill"><div class="k">${isZh() ? '均句长' : 'Avg Len'}</div><div class="v">${res.avgLen}</div></div>
      <div class="stat-pill"><div class="k">${isZh() ? '读完约' : 'Read'}</div><div class="v">${res.readMin}m</div></div>
    `;
    $('diag-hits').innerHTML = res.hits.map((h) => `<div class="diag-hit ${h.kind}"><strong>${h.label}</strong><div style="font-size:11.6px;color:var(--muted);margin-top:2px;">${h.detail}</div></div>`).join('');
    $('diag-tips').innerHTML = res.tips.map((t) => `<li class="pass">→ <span>${t}</span></li>`).join('');
  }
  $('diag-input').oninput = runParagraphDiag;
  $('btn-diag-sample').onclick = () => { $('diag-input').value = isZh() ? DIAG_SAMPLE_ZH : DIAG_SAMPLE_EN; runParagraphDiag(); };
  $('btn-diag-clear').onclick = () => { $('diag-input').value = ''; runParagraphDiag(); };

  /* 3B: Four-Pass Revision Tracker */
  const REV_KEY = 'iccore_rev_done_v1';
  let revDone = {};
  try { revDone = JSON.parse(localStorage.getItem(REV_KEY) || '{}') || {}; } catch (_) {}
  function renderRevisionPasses() {
    $('rev-title').textContent = isZh() ? '四遍改稿清单' : 'Four-Pass Revision Checklist';
    const allItems = RD.REVISION_PASSES.flatMap((p) => p.items);
    const doneCnt = allItems.filter((it) => revDone[it.id]).length;
    const pct = Math.round((doneCnt / allItems.length) * 100);
    $('rev-progress-bar').style.width = `${pct}%`;
    $('rev-progress-lbl').textContent = `${doneCnt}/${allItems.length} (${pct}%)`;
    $('rev-grid').innerHTML = RD.REVISION_PASSES.map((p) => `<div class="card" style="padding:15px;background:var(--bg);">
      <div style="font-family:var(--serif);font-size:15.5px;font-weight:600;">${isZh() ? p.titleZh : p.titleEn}</div>
      <div style="font-size:12px;color:var(--muted);">${isZh() ? p.noteZh : p.noteEn}</div>
      <div style="display:flex;flex-direction:column;gap:6px;margin-top:4px;">
        ${p.items.map((it) => `<label style="display:flex;align-items:flex-start;gap:8px;font-size:12.6px;cursor:pointer;line-height:1.48;${revDone[it.id] ? 'opacity:0.55;text-decoration:line-through;' : ''}">
          <input type="checkbox" class="tl-chk" data-rev="${it.id}" ${revDone[it.id] ? 'checked' : ''} style="margin-top:2px;flex-shrink:0;" />
          <span>${isZh() ? it.zh : it.en}</span>
        </label>`).join('')}
      </div>
    </div>`).join('');
    $('rev-grid').querySelectorAll('[data-rev]').forEach((chk) => {
      chk.onchange = () => {
        revDone[chk.dataset.rev] = chk.checked;
        try { localStorage.setItem(REV_KEY, JSON.stringify(revDone)); } catch (_) {}
        renderRevisionPasses();
      };
    });
  }

  function renderRewrites() {
    $('rw-heading').textContent = isZh() ? '修订示例：初稿与修改稿对照' : 'Revision Samples: Before & After';
    $('rw-grid').innerHTML = RD.REWRITE_EXAMPLES.map((ex) => `<article class="rewrite-card">
      <div class="meta-row"><span class="badge ee">${isZh() ? ex.tagZh : ex.tagEn}</span></div>
      <div class="rw-box before">${isZh() ? ex.beforeZh : ex.beforeEn}</div>
      <div class="rw-box after">${isZh() ? ex.afterZh : ex.afterEn}</div>
      <div class="rw-why">${isZh() ? ex.whyZh : ex.whyEn}</div>
    </article>`).join('');
  }

  /* 3C: Academic Phrase Bank */
  let activePhraseCat = 'gap';
  function renderPhraseBank() {
    const keys = Object.keys(RD.PHRASE_BANK);
    $('phrase-hint').textContent = isZh() ? '点一下卡片就能复制' : 'Click any card to copy';
    $('phrase-cat-chips').innerHTML = keys.map((k) => {
      const cat = RD.PHRASE_BANK[k];
      return `<button type="button" class="chip ${k === activePhraseCat ? 'active' : ''}" data-phcat="${k}">${isZh() ? cat.labelZh : cat.labelEn}</button>`;
    }).join('');
    $('phrase-cat-chips').querySelectorAll('[data-phcat]').forEach((b) => {
      b.onclick = () => { activePhraseCat = b.dataset.phcat; renderPhraseBank(); };
    });
    const cur = RD.PHRASE_BANK[activePhraseCat];
    $('phrase-grid').innerHTML = cur.items.map((it, i) => `<button type="button" class="phrase-card" data-phcopy="${i}">
      <div>
        <div class="phrase-zh">${it.zh}</div>
        <div class="phrase-en">${it.en}</div>
      </div>
      <span style="font-size:11px;color:var(--muted);flex-shrink:0;">Copy</span>
    </button>`).join('');
    $('phrase-grid').querySelectorAll('[data-phcopy]').forEach((b) => {
      b.onclick = () => {
        const it = cur.items[Number(b.dataset.phcopy)];
        const txt = isZh() ? it.zh : it.en;
        navigator.clipboard?.writeText(txt).then(() => toast(isZh() ? '已复制句式' : 'Phrase copied')).catch(() => {});
      };
    });
  }

  /* ---------------- Sub 3D: Oral Defense & Viva Voce ---------------- */
  let activeDefCat = 'ALL';
  function renderDefenseQa() {
    const grid = $('defense-grid');
    if (!grid || !RD.DEFENSE_QA) return;
    const list = RD.DEFENSE_QA.filter((d) => activeDefCat === 'ALL' || d.cat === activeDefCat);
    grid.innerHTML = list.map((d) => `<article class="card">
      <div class="meta-row">
        <span class="badge ee">${d.curricula}</span>
        <span class="badge tool">${d.cat}</span>
      </div>
      <h3 class="card-title" style="font-size:15.5px;">${isZh() ? d.qZh : d.qEn}</h3>
      <div style="font-size:12.4px;color:var(--muted);"><strong>${isZh() ? '考察意图：' : 'Assesses: '}</strong>${isZh() ? d.intentZh : d.intentEn}</div>
      <div class="card-rq" style="font-size:12.4px;"><strong>${isZh() ? '作答框架：' : 'Response Framework: '}</strong>${isZh() ? d.frameworkZh : d.frameworkEn}</div>
      <div style="font-size:12px;color:var(--warn);"><strong>${isZh() ? '避免：' : 'Avoid: '}</strong>${isZh() ? d.avoidZh : d.avoidEn}</div>
    </article>`).join('');
  }
  document.querySelectorAll('#def-cat-chips .chip').forEach((c) => {
    c.onclick = () => {
      activeDefCat = c.dataset.dcat;
      document.querySelectorAll('#def-cat-chips .chip').forEach((x) => x.classList.toggle('active', x === c));
      renderDefenseQa();
    };
  });

  /* ---------------- View 4: Exemplars, Official Archives & Reflections ---------------- */
  function selectExSub(sub) {
    document.querySelectorAll('#ex-subtabs .sub-tab').forEach((x) => x.classList.toggle('active', x.dataset.exsub === sub));
    document.querySelectorAll('.exsub-pane').forEach((p) => { p.style.display = p.id === `exsub-${sub}` ? 'block' : 'none'; });
  }
  document.querySelectorAll('#ex-subtabs .sub-tab').forEach((b) => {
    b.onclick = () => selectExSub(b.dataset.exsub);
  });

  const EX_STAGE_META = {
    framing: { zh: '01 问题界定', en: '01 Framing' },
    analysis: { zh: '02 分析论证', en: '02 Analysis' },
    critique: { zh: '03 批判评判', en: '03 Critique' },
    reflection: { zh: '04 自我反思', en: '04 Reflection' }
  };
  let activeExCurr = 'ALL';
  let activeExId = EXEMPLARS[0].id;
  let activeExStage = 'ALL';
  let showNotes = true;
  function getFilteredExemplars() {
    return EXEMPLARS.filter((ex) => activeExCurr === 'ALL' || ex.curriculum === activeExCurr);
  }
  function renderExemplarList() {
    const list = getFilteredExemplars();
    if (!list.some((x) => x.id === activeExId) && list.length) activeExId = list[0].id;
    $('ex-list').innerHTML = list.map((ex) => `<button type="button" class="ex-item ${ex.id === activeExId ? 'active' : ''}" data-ex="${ex.id}">
      <div class="meta-row">
        <span class="badge ${currBadgeCls(ex.curriculum)}">${ex.curriculum}</span>
        <span class="badge ${typeBadgeCls(ex.type)}">${ex.type}</span>
        <span class="badge ok" style="margin-left:auto;font-family:var(--mono);">${ex.grade}</span>
      </div>
      <div style="font-weight:700;font-size:13.2px;line-height:1.38;">${isZh() ? ex.titleZh : ex.titleEn}</div>
      <div style="font-size:11.5px;color:var(--muted);">${ex.subject}</div>
    </button>`).join('');
    $('ex-list').querySelectorAll('[data-ex]').forEach((b) => {
      b.onclick = () => { activeExId = b.dataset.ex; activeExStage = 'ALL'; renderExemplarList(); renderExemplarDetail(); };
    });
  }
  function renderExemplarDetail() {
    const ex = EXEMPLARS.find((x) => x.id === activeExId) || EXEMPLARS[0];
    $('ex-detail').classList.toggle('hide-notes', !showNotes);
    const stageKeys = ['ALL', 'framing', 'analysis', 'critique', 'reflection'];
    const stageChips = stageKeys.map((sk) => {
      const lbl = sk === 'ALL' ? (isZh() ? '全部环节' : 'All Stages') : (isZh() ? EX_STAGE_META[sk].zh : EX_STAGE_META[sk].en);
      return `<button type="button" class="chip ${activeExStage === sk ? 'active' : ''}" data-exst="${sk}" style="height:26px;font-size:11.4px;">${lbl}</button>`;
    }).join('');
    const visibleSecs = ex.sections.filter((s) => activeExStage === 'ALL' || s.stage === activeExStage);
    $('ex-detail').innerHTML = `
      <div class="panel-head">
        <div>
          <div class="meta-row" style="margin-bottom:6px;">
            <span class="badge ${currBadgeCls(ex.curriculum)}">${ex.curriculum}</span>
            <span class="badge ${typeBadgeCls(ex.type)}">${ex.type}</span>
            <span class="badge">${ex.subject}</span>
            <span class="badge ok" style="font-family:var(--mono);">${ex.grade}</span>
          </div>
          <h3 style="margin:0;font-family:var(--serif);font-size:19px;">${isZh() ? ex.titleZh : ex.titleEn}</h3>
        </div>
        <button type="button" class="btn sm soft" id="ex-open-wb">${window.ICI18n.t('open_wb')}</button>
      </div>
      <div class="crit-grid">
        ${ex.criteria.map((c) => `<div class="crit-card"><div class="crit-score">${c.s}</div><div class="crit-name">${c.k}</div></div>`).join('')}
      </div>
      <div class="ex-audit-grid">
        <div class="ex-audit-box is-strength">
          <div class="ex-audit-label">${isZh() ? '得分依据' : 'Scoring Strengths'}</div>
          <div>${isZh() ? ex.strengthsZh : ex.strengthsEn}</div>
        </div>
        <div class="ex-audit-box is-gap">
          <div class="ex-audit-label">${isZh() ? '扣分点与提升空间' : 'Mark-Gap Analysis'}</div>
          <div>${isZh() ? ex.gapZh : ex.gapEn}</div>
        </div>
      </div>
      <div class="ex-stage-bar">${stageChips}</div>
      ${visibleSecs.map((s) => {
        const sm = EX_STAGE_META[s.stage] || { zh: s.stage || '', en: s.stage || '' };
        return `<div class="ex-section">
          <h4><span class="ex-stage-tag st-${s.stage || 'framing'}">${isZh() ? sm.zh : sm.en}</span><span>${isZh() ? s.hZh : s.hEn}</span></h4>
          <blockquote class="ex-excerpt-quote">${!isZh() && s.bodyEn ? s.bodyEn : s.bodyZh}</blockquote>
          <div class="ex-note">${!isZh() && s.noteEn ? s.noteEn : s.noteZh}</div>
        </div>`;
      }).join('')}
    `;
    $('ex-open-wb').onclick = () => openTopicWorkbench(ex);
    $('ex-detail').querySelectorAll('[data-exst]').forEach((b) => {
      b.onclick = () => { activeExStage = b.dataset.exst; renderExemplarDetail(); };
    });
  }
  function renderOfficialRepos() {
    const grid = $('ex-official-grid');
    if (!grid) return;
    grid.innerHTML = OFFICIAL_REPOS.map((r) => `<a class="card portal-card" href="${r.url}" target="_blank" rel="noopener noreferrer">
      <span class="ext-arrow" aria-hidden="true">↗</span>
      <div class="meta-row">
        <span class="badge ${currBadgeCls(r.curriculum)}">${r.curriculum}</span>
        <span class="badge">${r.board}</span>
      </div>
      <h3 class="card-title" style="padding-right:18px;">${isZh() ? r.nameZh : r.nameEn}</h3>
      <div style="font-size:12.8px;color:var(--ink-2);line-height:1.58;">${isZh() ? r.contentsZh : r.contentsEn}</div>
      <div style="font-size:12px;color:var(--muted);margin-top:auto;padding-top:6px;border-top:1px dashed var(--line);"><strong>${isZh() ? '用法：' : 'Usage: '}</strong>${isZh() ? r.howToUseZh : r.howToUseEn}</div>
    </a>`).join('');
  }
  function renderReflectionCases() {
    const grid = $('ex-reflect-grid');
    if (!grid) return;
    grid.innerHTML = REFLECTION_CASES.map((rc) => `<article class="refl-card">
      <div class="meta-row">
        <span class="badge ee">${rc.curriculum}</span>
        <span class="badge tool">${rc.criterion}</span>
      </div>
      <h3 class="card-title">${isZh() ? rc.titleZh : rc.titleEn}</h3>
      <div class="refl-grid">
        <div class="refl-box is-weak">
          <div class="refl-lbl">${isZh() ? '表面复述（低档）' : 'Descriptive (Low Band)'}</div>
          <div>${isZh() ? rc.weakZh : rc.weakEn}</div>
        </div>
        <div class="refl-box is-strong">
          <div class="refl-lbl">${isZh() ? '分析型反思（高档）' : 'Analytical (High Band)'}</div>
          <div>${isZh() ? rc.strongZh : rc.strongEn}</div>
        </div>
      </div>
      <div class="refl-diag">${isZh() ? rc.diagnosisZh : rc.diagnosisEn}</div>
    </article>`).join('');
  }
  document.querySelectorAll('#ex-curr-chips .chip').forEach((c) => {
    c.onclick = () => {
      activeExCurr = c.dataset.ecurr;
      document.querySelectorAll('#ex-curr-chips .chip').forEach((x) => x.classList.toggle('active', x === c));
      renderExemplarList();
      renderExemplarDetail();
    };
  });
  $('btn-toggle-notes').onclick = () => {
    showNotes = !showNotes;
    $('btn-toggle-notes').textContent = window.ICI18n.t(showNotes ? 'ex_hide_notes' : 'ex_toggle_notes');
    $('ex-detail').classList.toggle('hide-notes', !showNotes);
  };

  /* ---------------- View 3: 5-Engine Workbench ---------------- */
  let activeCodeLang = 'python';
  let activeDocMode = 'latex';
  function selectWbTab(tab) {
    document.querySelectorAll('#wb-tabs .sub-tab').forEach((b) => b.classList.toggle('active', b.dataset.wb === tab));
    document.querySelectorAll('.wb-pane').forEach((p) => p.classList.toggle('active', p.id === `wb-${tab}`));
    if (tab === 'plot') refreshPlot();
    if (tab === 'doc') refreshDocPreview();
    if (tab === 'uncert') { refreshUncert(); refreshStats(); }
    if (tab === 'cite') { refreshCitePreview(); renderCiteList(); }
  }
  document.querySelectorAll('#wb-tabs .sub-tab').forEach((b) => { b.onclick = () => selectWbTab(b.dataset.wb); });

  /* 3A. Python / R Code Lab + Live Parameters */
  const CODE_PARAM_DEFS = {
    ode: [{ key: 'damping', label: 'Damping b', min: 0.05, max: 1.2, step: 0.05, val: 0.32 }],
    fourier: [{ key: 'harmonics', label: 'Harmonics N', min: 1, max: 15, step: 1, val: 7 }],
    montecarlo: [
      { key: 'samples', label: 'Samples N', min: 500, max: 8000, step: 500, val: 4000 },
      { key: 'capacity', label: 'Capacity', min: 100, max: 170, step: 5, val: 140 }
    ],
    sir: [
      { key: 'beta', label: 'Transmission β', min: 0.1, max: 0.8, step: 0.02, val: 0.34 },
      { key: 'gamma', label: 'Recovery γ', min: 0.05, max: 0.4, step: 0.02, val: 0.12 }
    ]
  };
  let liveCodeParams = {};
  function renderCodeParams(key) {
    const defs = CODE_PARAM_DEFS[key];
    const bar = $('code-params');
    if (!defs) { bar.style.display = 'none'; bar.innerHTML = ''; liveCodeParams = {}; return; }
    liveCodeParams = {};
    defs.forEach((d) => { liveCodeParams[d.key] = d.val; });
    bar.style.display = 'grid';
    bar.innerHTML = defs.map((d) => `<div class="slider-item" style="padding:6px 9px;">
      <div class="top"><span>${d.label}</span><span id="cpv-${d.key}" style="font-family:var(--mono);">${d.val}</span></div>
      <input type="range" min="${d.min}" max="${d.max}" step="${d.step}" value="${d.val}" data-cp="${d.key}" />
    </div>`).join('');
    bar.querySelectorAll('[data-cp]').forEach((inp) => {
      inp.oninput = () => {
        const k = inp.dataset.cp;
        liveCodeParams[k] = Number(inp.value);
        $(`cpv-${k}`).textContent = inp.value;
        runCodeInstant();
      };
    });
  }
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
    renderCodeParams(k);
  }
  function runCodeInstant() {
    const key = $('code-preset-sel').value || 'regression';
    const res = WB.runInstantDemo(key, liveCodeParams);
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
    $('code-engine-badge').textContent = 'Pyodide WASM...';
    $('code-output').textContent = 'Loading Pyodide runtime (numpy/scipy)...';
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
  $('btn-code-dl').onclick = () => dlText($('code-editor').value, `ic-analysis.${activeCodeLang === 'r' ? 'R' : 'py'}`);

  /* 3B. Scientific Plotter + Linearization */
  let lastPlot = null;
  let activeLin = 'raw';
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
    const rawRows = WB.parseCsvRows($('plot-csv').value);
    const tx = WB.transformPlotRows(rawRows, activeLin);
    const xLbl = tx.xSuffix ? `${tx.xSuffix}${$('plot-xlbl').value}${tx.xSuffix.endsWith('(') ? ')' : ''}` : $('plot-xlbl').value;
    const yLbl = tx.ySuffix === '²' ? `(${$('plot-ylbl').value})²` : (tx.ySuffix ? `${tx.ySuffix}${$('plot-ylbl').value})` : $('plot-ylbl').value);
    const res = WB.renderSciPlot(tx.rows, $('plot-fit-sel').value, $('plot-chk-mm').checked, $('plot-chk-resid').checked, xLbl, yLbl);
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
  document.querySelectorAll('#plot-lin-bar [data-lin]').forEach((chip) => {
    chip.onclick = () => {
      activeLin = chip.dataset.lin;
      document.querySelectorAll('#plot-lin-bar [data-lin]').forEach((c) => c.classList.toggle('active', c === chip));
      if (activeLin !== 'raw') $('plot-fit-sel').value = 'linear';
      refreshPlot();
    };
  });
  $('plot-preset-sel').onchange = () => applyPlotPreset($('plot-preset-sel').value);
  ['plot-csv', 'plot-xlbl', 'plot-ylbl', 'plot-fit-sel', 'plot-chk-mm', 'plot-chk-resid'].forEach((id) => {
    $(id).addEventListener('input', refreshPlot);
    $(id).addEventListener('change', refreshPlot);
  });
  $('btn-plot-svg').onclick = () => { if (lastPlot?.svg) { dlText(lastPlot.svg, 'ic-plot.svg', 'image/svg+xml'); toast('SVG exported'); } };
  $('btn-plot-png').onclick = () => {
    if (!lastPlot?.svg) return;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = 1200; c.height = 700;
      const ctx = c.getContext('2d'); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob((blob) => {
        const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = 'ic-plot.png'; a.click();
        setTimeout(() => URL.revokeObjectURL(u), 4000);
      });
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(lastPlot.svg);
  };
  $('btn-plot-pgf').onclick = () => { $('plot-export-box').style.display = 'block'; $('plot-export-box').textContent = lastPlot?.pgf || ''; toast('LaTeX PGFPlots ready'); };
  $('btn-plot-typ').onclick = () => { $('plot-export-box').style.display = 'block'; $('plot-export-box').textContent = lastPlot?.typst || ''; toast('Typst snippet ready'); };
  $('btn-plot-copy-code').onclick = () => {
    const txt = $('plot-export-box').textContent || lastPlot?.pgf || '';
    if (!txt) return;
    navigator.clipboard?.writeText(txt).then(() => toast('Copied snippet')).catch(() => {});
  };

  /* 3C. LaTeX / Typst Editor + Quick-Insert + Converter + Auto-Save */
  const DOC_KEY = 'iccore_doc_draft';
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
    try { localStorage.setItem(DOC_KEY, JSON.stringify({ mode: activeDocMode, text: src })); } catch (_) {}
  }
  const DOC_SNIPPETS = {
    latex: {
      sec: '\n\\section{New Section}\n',
      eq: '\n$$y = mx + c$$\n',
      frac: '\\frac{a}{b}',
      sum: '\\sum_{i=1}^{n} x_i',
      pm: '\\pm 0.05',
      tbl: '\n| Col A | Col B |\n| 1.0 | 2.0 |\n'
    },
    typst: {
      sec: '\n= New Section\n',
      eq: '\n$ y = m x + c $\n',
      frac: 'a / b',
      sum: 'sum_(i=1)^n x_i',
      pm: 'plus.minus 0.05',
      tbl: '\n| Col A | Col B |\n| 1.0 | 2.0 |\n'
    }
  };
  document.querySelectorAll('#doc-quick-bar [data-ins]').forEach((b) => {
    b.onclick = () => {
      const ta = $('doc-editor');
      const snip = DOC_SNIPPETS[activeDocMode][b.dataset.ins] || '';
      const s = ta.selectionStart || ta.value.length;
      ta.value = ta.value.slice(0, s) + snip + ta.value.slice(ta.selectionEnd || s);
      ta.focus();
      refreshDocPreview();
    };
  });
  $('btn-doc-convert').onclick = () => {
    const nextMode = activeDocMode === 'latex' ? 'typst' : 'latex';
    $('doc-editor').value = WB.convertDocSyntax($('doc-editor').value, activeDocMode);
    activeDocMode = nextMode;
    document.querySelectorAll('#doc-mode-seg .sub-tab').forEach((x) => x.classList.toggle('active', x.dataset.dmode === nextMode));
    $('doc-mode-badge').textContent = nextMode === 'typst' ? 'Typst' : 'LaTeX';
    refreshDocPreview();
    toast(`Converted → ${nextMode === 'typst' ? 'Typst' : 'LaTeX'}`);
  };
  document.querySelectorAll('#doc-mode-seg .sub-tab').forEach((b) => {
    b.onclick = () => {
      activeDocMode = b.dataset.dmode;
      document.querySelectorAll('#doc-mode-seg .sub-tab').forEach((x) => x.classList.toggle('active', x === b));
      applyDocTemplate($('doc-tpl-sel').value);
    };
  });
  $('doc-tpl-sel').onchange = () => applyDocTemplate($('doc-tpl-sel').value);
  $('doc-editor').oninput = refreshDocPreview;
  $('btn-doc-dl').onclick = () => dlText($('doc-editor').value, `ic-draft.${activeDocMode === 'typst' ? 'typ' : 'tex'}`);
  $('btn-doc-print').onclick = () => window.print();

  /* 3D. Uncertainty Propagation & Quick Stats */
  let lastUnc = null;
  function refreshUncert() {
    const op = $('unc-op').value;
    const unary = op === 'ln' || op === 'exp' || op === 'sin';
    const isPow = op === 'pow';
    $('unc-b-wrap').style.display = (unary || isPow) ? 'none' : 'block';
    $('unc-db-wrap').style.display = (unary || isPow) ? 'none' : 'block';
    $('unc-n-wrap').style.display = isPow ? 'block' : 'none';
    const res = WB.computeUncertainty(op, $('unc-a').value, $('unc-da').value, $('unc-b').value, $('unc-db').value, $('unc-n').value);
    lastUnc = res;
    $('unc-res-strip').innerHTML = `
      <div class="stat-pill"><div class="k">Result y</div><div class="v">${Number.isFinite(res.val) ? res.val.toPrecision(5) : 'N/A'}</div></div>
      <div class="stat-pill"><div class="k">Abs ±Δy</div><div class="v">${Number.isFinite(res.absU) ? '± ' + res.absU.toPrecision(3) : 'N/A'}</div></div>
      <div class="stat-pill"><div class="k">Relative %</div><div class="v">${res.relPct.toFixed(2)}%</div></div>
    `;
    $('unc-deriv').textContent = `LaTeX: ${res.latex}\nTypst: ${res.typst}`;
  }
  ['unc-op', 'unc-a', 'unc-da', 'unc-b', 'unc-db', 'unc-n'].forEach((id) => {
    $(id).addEventListener('input', refreshUncert);
    $(id).addEventListener('change', refreshUncert);
  });
  $('btn-unc-copy-tex').onclick = () => { if (lastUnc) navigator.clipboard?.writeText(lastUnc.latex).then(() => toast('Copied LaTeX')).catch(() => {}); };
  $('btn-unc-copy-typ').onclick = () => { if (lastUnc) navigator.clipboard?.writeText(lastUnc.typst).then(() => toast('Copied Typst')).catch(() => {}); };

  function refreshStats() {
    const { sA, sB, welch } = WB.computeQuickStats($('st-a').value, $('st-b').value);
    const lines = [];
    const fmt = (lbl, s) => {
      lines.push(`${lbl} (n=${s.n}): Mean=${s.mean.toFixed(3)}, Median=${s.median.toFixed(3)}, SD=${s.sd.toFixed(3)}, SEM=${s.sem.toFixed(3)}`);
      lines.push(`  95% CI = [${(s.mean - s.ci95).toFixed(3)}, ${(s.mean + s.ci95).toFixed(3)}]   Q1=${s.q1.toFixed(2)}, Q3=${s.q3.toFixed(2)}, IQR=${s.iqr.toFixed(2)}`);
      lines.push(`  Outliers (1.5×IQR): ${s.outliers.length ? s.outliers.join(', ') : 'None'}`);
    };
    if (sA) fmt('Group A', sA);
    if (sB) fmt('Group B', sB);
    if (welch) lines.push(`\nWelch Two-Sample t-Test: Δ=${welch.diff.toFixed(3)}, t=${welch.t.toFixed(4)}, df≈${welch.df.toFixed(1)}`);
    $('st-out').textContent = lines.length ? lines.join('\n') : 'Enter numeric values above.';
  }
  $('st-a').addEventListener('input', refreshStats);
  $('st-b').addEventListener('input', refreshStats);
  $('btn-st-copy').onclick = () => navigator.clipboard?.writeText($('st-out').textContent).then(() => toast('Copied stats summary')).catch(() => {});

  /* 3E. Citation & Bibliography Generator */
  const CITE_KEY = 'iccore_citations';
  let citeLib = [];
  try { citeLib = JSON.parse(localStorage.getItem(CITE_KEY) || '[]'); if (!Array.isArray(citeLib)) citeLib = []; } catch (_) { citeLib = []; }
  const getCiteForm = () => ({
    type: $('cite-type').value, author: $('cite-author').value, year: $('cite-year').value,
    title: $('cite-title').value, source: $('cite-source').value, vol: $('cite-vol').value,
    pages: $('cite-pages').value, doi: $('cite-doi').value, url: $('cite-url').value
  });
  function refreshCitePreview() {
    $('cite-preview').textContent = WB.formatCitation(getCiteForm(), $('cite-style').value);
  }
  function saveCiteLib() {
    try { localStorage.setItem(CITE_KEY, JSON.stringify(citeLib)); } catch (_) {}
  }
  function renderCiteList() {
    const st = $('cite-style').value;
    $('cite-count').textContent = String(citeLib.length);
    const box = $('cite-list');
    if (!citeLib.length) {
      box.innerHTML = `<div style="font-size:12.5px;color:var(--muted);padding:16px;text-align:center;">No saved references yet. Click "Add to Library".</div>`;
      return;
    }
    box.innerHTML = citeLib.map((it, i) => {
      const txt = WB.formatCitation(it, st);
      return `<div class="cite-item">
        <div class="cite-text">${txt}</div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn sm" data-ccp="${i}">Copy</button>
          <button type="button" class="btn sm" data-cdel="${i}" style="color:var(--danger);">Remove</button>
        </div>
      </div>`;
    }).join('');
    box.querySelectorAll('[data-ccp]').forEach((b) => {
      b.onclick = () => {
        const txt = WB.formatCitation(citeLib[Number(b.dataset.ccp)], $('cite-style').value);
        navigator.clipboard?.writeText(txt).then(() => toast('Copied citation')).catch(() => {});
      };
    });
    box.querySelectorAll('[data-cdel]').forEach((b) => {
      b.onclick = () => { citeLib.splice(Number(b.dataset.cdel), 1); saveCiteLib(); renderCiteList(); };
    });
  }
  ['cite-type', 'cite-author', 'cite-year', 'cite-title', 'cite-source', 'cite-vol', 'cite-pages', 'cite-doi', 'cite-url', 'cite-style'].forEach((id) => {
    $(id).addEventListener('input', () => { refreshCitePreview(); if (id === 'cite-style') renderCiteList(); });
    $(id).addEventListener('change', () => { refreshCitePreview(); if (id === 'cite-style') renderCiteList(); });
  });
  $('btn-cite-add').onclick = () => { citeLib.push(getCiteForm()); saveCiteLib(); renderCiteList(); toast('Added to bibliography'); };
  $('btn-cite-copy').onclick = () => navigator.clipboard?.writeText($('cite-preview').textContent).then(() => toast('Copied citation')).catch(() => {});
  $('btn-cite-copy-all').onclick = () => {
    const all = citeLib.map((it) => WB.formatCitation(it, $('cite-style').value)).join('\n\n');
    navigator.clipboard?.writeText(all).then(() => toast('Copied all references')).catch(() => {});
  };
  $('btn-cite-bib').onclick = () => {
    const bib = citeLib.map((it) => WB.formatCitation(it, 'bibtex')).join('\n\n');
    dlText(bib || WB.formatCitation(getCiteForm(), 'bibtex'), 'iccore-refs.bib', 'application/x-bibtex');
    toast('Exported .bib');
  };

  /* ---------------- View 4: Multi-Curriculum Rubrics, Converter & Planner ---------------- */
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
    ],
    epq: [
      { k: 'AO1 Manage', max: 10, v: 9 }, { k: 'AO2 Use Resources', max: 10, v: 9 },
      { k: 'AO3 Develop & Realise', max: 20, v: 18 }, { k: 'AO4 Review', max: 10, v: 9 }
    ],
    'ap-res': [
      { k: 'Academic Paper (75%)', max: 5, v: 5 },
      { k: 'Presentation & Oral Defense (25%)', max: 5, v: 4 }
    ],
    'ap-sem': [
      { k: 'Team Project (20%)', max: 5, v: 4 },
      { k: 'Individual Research + IWA (35%)', max: 5, v: 5 },
      { k: 'End-of-Course Exam (45%)', max: 5, v: 4 }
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
      const pts = Math.round(defs[0].v + 2 * defs[1].v);
      band = pts >= 22 ? 'A' : pts >= 16 ? 'B' : pts >= 10 ? 'C' : pts >= 4 ? 'D' : 'E';
      $('rub-total').textContent = `${total}`;
      $('rub-grade').textContent = `${isZh() ? '预计等级' : 'Predicted Grade'}: ${band} (${pts}/30 weighted)`;
    } else if (key === 'ap-res') {
      const score = defs[0].v * 0.75 + defs[1].v * 0.25;
      total = score.toFixed(1);
      band = Math.max(1, Math.min(5, Math.round(score)));
      $('rub-total').textContent = `${band}`;
      $('rub-grade').textContent = `AP Research Score: ${band} / 5 (composite ${total})`;
    } else if (key === 'ap-sem') {
      const score = defs[0].v * 0.2 + defs[1].v * 0.35 + defs[2].v * 0.45;
      total = score.toFixed(1);
      band = Math.max(1, Math.min(5, Math.round(score)));
      $('rub-total').textContent = `${band}`;
      $('rub-grade').textContent = `AP Seminar Score: ${band} / 5 (composite ${total})`;
    } else {
      total = defs.reduce((s, d) => s + d.v, 0);
      const max = defs.reduce((s, d) => s + d.max, 0);
      const pct = total / max;
      if (key === 'ee') band = total >= 27 ? 'A' : total >= 21 ? 'B' : total >= 14 ? 'C' : total >= 7 ? 'D' : 'E';
      else if (key === 'epq') band = total >= 45 ? 'A* (28 UCAS)' : total >= 40 ? 'A (24 UCAS)' : total >= 35 ? 'B (20 UCAS)' : total >= 30 ? 'C (16 UCAS)' : total >= 25 ? 'D' : 'E';
      else band = pct >= 0.80 ? '7' : pct >= 0.68 ? '6' : pct >= 0.56 ? '5' : pct >= 0.44 ? '4' : '3';
      $('rub-total').textContent = `${total}`;
      $('rub-grade').textContent = `${isZh() ? '预计等级' : 'Predicted Band'}: ${band} (${total} / ${max})`;
    }
  }
  $('rub-sel').onchange = renderRubricSliders;

  /* Official IB Core Points Matrix */
  const GRADES = ['A', 'B', 'C', 'D', 'E'];
  const CORE_MAT = [
    [3, 3, 2, 2, 'F'], [3, 2, 2, 1, 'F'], [2, 2, 1, 0, 'F'], [2, 1, 0, 0, 'F'], ['F', 'F', 'F', 'F', 'F']
  ];
  function renderCoreMatrix() {
    const ti = GRADES.indexOf($('mat-tok').value);
    const ei = GRADES.indexOf($('mat-ee').value);
    const head = `<tr><th>TOK \\ EE</th>${GRADES.map((g) => `<th style="text-align:center;">${g}</th>`).join('')}</tr>`;
    const body = GRADES.map((tg, r) => `<tr><th>${tg}</th>${GRADES.map((eg, c) => {
      const val = CORE_MAT[r][c];
      return `<td class="matrix-cell ${val === 'F' ? 'pts-f' : `pts-${val}`} ${r === ti && c === ei ? 'selected' : ''}">${val === 'F' ? 'Fail' : `+${val}`}</td>`;
    }).join('')}</tr>`).join('');
    $('core-matrix-wrap').innerHTML = `<table class="ib-table"><thead>${head}</thead><tbody>${body}</tbody></table>`;
    const cur = CORE_MAT[ti][ei];
    $('core-matrix-note').textContent = cur === 'F'
      ? (isZh() ? '⚠️ 任一科目获得 E 等级将导致 IB 文凭不予授予' : '⚠️ Failing condition: grade E in TOK or EE prevents diploma award.')
      : (isZh() ? `当前组合（TOK ${GRADES[ti]} × EE ${GRADES[ei]}）可获 +${cur} 核心分` : `TOK ${GRADES[ti]} × EE ${GRADES[ei]} awards +${cur} / 3 Core Points`);
  }
  $('mat-tok').onchange = renderCoreMatrix;
  $('mat-ee').onchange = renderCoreMatrix;

  /* International Grade & GPA Equivalence Converter */
  function renderGradeConverter() {
    const ib = Number($('conv-ib-range').value || 40);
    $('conv-ib-lbl').textContent = `${ib} / 45`;
    let alevel, ucas, ap, igcse, gpa, tier;
    if (ib >= 42) { alevel = 'A*A*A*'; ucas = '168+'; ap = '5.0 avg (6+ APs)'; igcse = '8–9 / A*'; gpa = '3.95–4.00'; tier = 'Oxbridge / HYPSM Competitive'; }
    else if (ib >= 39) { alevel = 'A*A*A'; ucas = '160'; ap = '4.7–5.0 avg'; igcse = '7–9 / A*–A'; gpa = '3.85–3.95'; tier = 'Top-15 Global / G5 Competitive'; }
    else if (ib >= 36) { alevel = 'A*AA'; ucas = '152'; ap = '4.3–4.7 avg'; igcse = '7–8 / A'; gpa = '3.70–3.85'; tier = 'Russell Group / Top-30 US'; }
    else if (ib >= 33) { alevel = 'AAA'; ucas = '144'; ap = '4.0–4.3 avg'; igcse = '6–7 / B–A'; gpa = '3.50–3.70'; tier = 'Strong Global Research Univs'; }
    else if (ib >= 30) { alevel = 'AAB'; ucas = '136'; ap = '3.7–4.0 avg'; igcse = '6 / B'; gpa = '3.25–3.50'; tier = 'Solid Honors Entry'; }
    else if (ib >= 27) { alevel = 'ABB'; ucas = '128'; ap = '3.3–3.7 avg'; igcse = '5–6 / C–B'; gpa = '3.00–3.25'; tier = 'Standard Entry'; }
    else { alevel = 'BBB'; ucas = '120'; ap = '3.0–3.3 avg'; igcse = '4–5 / C'; gpa = '2.75–3.00'; tier = 'Foundation / Pathway Entry'; }
    $('conv-tier').textContent = tier;
    $('conv-grid').innerHTML = `
      <div class="conv-card"><div class="k">A-Level Equiv</div><div class="v">${alevel}</div><div class="sub">UCAS ≈ ${ucas} pts</div></div>
      <div class="conv-card"><div class="k">AP Benchmark</div><div class="v">${ap.split(' ')[0]}</div><div class="sub">${ap}</div></div>
      <div class="conv-card"><div class="k">IGCSE Scale</div><div class="v">${igcse}</div><div class="sub">Core achievement band</div></div>
      <div class="conv-card"><div class="k">US 4.0 GPA</div><div class="v">${gpa}</div><div class="sub">Unweighted estimate</div></div>
    `;
  }
  $('conv-ib-range').oninput = renderGradeConverter;

  /* Checkable Multi-Curriculum Milestone Timeline + .ics Export */
  const TL_KEY = 'iccore_tl_done';
  let tlDoneMap = {};
  try { tlDoneMap = JSON.parse(localStorage.getItem(TL_KEY) || '{}') || {}; } catch (_) {}
  const TL_TEMPLATES = {
    'ib-ia': [
      { d: -84, zh: '确定学科与初版 RQ', en: 'Finalize subject & draft RQ' },
      { d: -64, zh: '文献调研与预实验 / 误差设计', en: 'Literature review & pilot test' },
      { d: -42, zh: '正式数据采集与 Python/R 分析', en: 'Primary data collection & analysis' },
      { d: -21, zh: '初稿排版（LaTeX / Typst）', en: 'Full first draft' },
      { d: -10, zh: '导师反馈与评分标准自查', en: 'Supervisor feedback & rubric audit' },
      { d: -2, zh: '引用格式与学术诚信终审', en: 'Final citations & formatting' },
      { d: 0, zh: '正式提交终稿', en: 'Final submission' }
    ],
    'ib-ee': [
      { d: -140, zh: 'RPPF #1 首次反思与方向确认', en: 'RPPF #1 & topic proposal' },
      { d: -105, zh: '建立文献矩阵与研究框架', en: 'Literature matrix & outline' },
      { d: -65, zh: '完成实验/实证分析', en: 'Data collection & core analysis' },
      { d: -35, zh: '4000 词完整初稿 + RPPF #2', en: 'Full 4000w draft & RPPF #2' },
      { d: -14, zh: '论证打磨与参考文献核对', en: 'Revisions & bibliography check' },
      { d: 0, zh: '终稿提交与 Viva Voce', en: 'Submission & Viva Voce' }
    ],
    epq: [
      { d: -168, zh: '提交 EPQ Proposal 与初始 Production Log', en: 'Proposal & initial Production Log' },
      { d: -120, zh: '文献评估矩阵（AO2）完成', en: 'Source critique matrix (AO2)' },
      { d: -75, zh: 'Mid-Project Review & 原型/论文主干', en: 'Mid-Project Review & core build' },
      { d: -35, zh: '完整初稿 / 成品用户测试', en: 'Complete draft / user testing' },
      { d: -14, zh: '准备 10 分钟展示与答辩（AO4）', en: 'Presentation deck & Q&A prep' },
      { d: 0, zh: '提交终稿与完整 Log', en: 'Final submission' }
    ],
    'ap-res': [
      { d: -154, zh: 'PREP 文档与 Research Gap 定位', en: 'PREP journal & gap statement' },
      { d: -120, zh: 'IRB 伦理审批与方法论定稿', en: 'IRB approval & method design' },
      { d: -70, zh: '数据收集与统计分析完成', en: 'Data collection & analysis' },
      { d: -35, zh: '4000–5000 词学术论文初稿', en: 'Full academic paper draft' },
      { d: -14, zh: 'POD 展示排练与同辈评审', en: 'POD presentation rehearsal' },
      { d: 0, zh: 'Digital Portfolio 最终提交', en: 'Digital Portfolio deadline' }
    ],
    myp: [
      { d: -112, zh: '明确 Learning Goal 与 Product Goal', en: 'Define Learning & Product Goals' },
      { d: -80, zh: '制定 Success Criteria 与 ATL 计划', en: 'Success criteria & ATL plan' },
      { d: -42, zh: '完成作品制作与过程证据记录', en: 'Build product & log evidence' },
      { d: -18, zh: '测试评估与 ≤15 页报告初稿', en: 'User testing & report draft' },
      { d: 0, zh: '展示会与终稿提交', en: 'Exhibition & final report' }
    ]
  };
  const dlInput = $('tl-deadline');
  dlInput.value = new Date(Date.now() + 90 * 86400000).toISOString().slice(0, 10);
  function getActiveSteps() {
    const end = new Date(dlInput.value + 'T00:00:00');
    const tpl = $('tl-tpl').value || 'ib-ia';
    return (TL_TEMPLATES[tpl] || TL_TEMPLATES['ib-ia']).map((s, i) => ({
      ...s, id: `${tpl}-${i}`, date: new Date(end.getTime() + s.d * 86400000).toISOString().slice(0, 10)
    }));
  }
  function renderTimeline() {
    const steps = getActiveSteps();
    const doneCnt = steps.filter((s) => tlDoneMap[s.id]).length;
    const pct = Math.round((doneCnt / steps.length) * 100);
    $('tl-progress-bar').style.width = `${pct}%`;
    $('tl-progress-lbl').textContent = `${doneCnt}/${steps.length} (${pct}%)`;
    $('tl-wrap').innerHTML = `<table class="ib-table"><thead><tr><th style="width:40px;">Done</th><th>Date</th><th>Offset</th><th>Milestone</th></tr></thead><tbody>${
      steps.map((s) => {
        const checked = !!tlDoneMap[s.id];
        return `<tr class="${checked ? 'tl-done' : ''}">
          <td><input type="checkbox" class="tl-chk" data-tl="${s.id}" ${checked ? 'checked' : ''} /></td>
          <td style="font-family:var(--mono);">${s.date}</td>
          <td><span class="badge">${s.d === 0 ? 'D-Day' : `D${s.d}`}</span></td>
          <td>${isZh() ? s.zh : s.en}</td>
        </tr>`;
      }).join('')
    }</tbody></table>`;
    $('tl-wrap').querySelectorAll('[data-tl]').forEach((chk) => {
      chk.onchange = () => {
        tlDoneMap[chk.dataset.tl] = chk.checked;
        try { localStorage.setItem(TL_KEY, JSON.stringify(tlDoneMap)); } catch (_) {}
        renderTimeline();
      };
    });
  }
  $('tl-tpl').onchange = renderTimeline;
  dlInput.onchange = renderTimeline;
  $('btn-tl-ics').onclick = () => {
    const steps = getActiveSteps();
    const events = steps.map((s) => {
      const ds = s.date.replace(/-/g, '');
      return `BEGIN:VEVENT\r\nUID:${s.id}@iccore\r\nDTSTART;VALUE=DATE:${ds}\r\nSUMMARY:[ICCore] ${isZh() ? s.zh : s.en}\r\nEND:VEVENT`;
    }).join('\r\n');
    const ics = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//ICCore//Planner//EN\r\n${events}\r\nEND:VCALENDAR\r\n`;
    dlText(ics, `iccore-${$('tl-tpl').value}.ics`, 'text/calendar;charset=utf-8');
    toast('Exported .ics calendar');
  };

  /* Boot */
  window.ICI18n.applyDom();
  renderTopics();
  evaluateRq();
  renderPrompts();
  renderTokMatrix();
  renderDatasetDemos();
  renderPortals();
  renderLitSection();
  renderCraap();
  renderStatMethods();
  renderWritingArchitect();
  runParagraphDiag();
  renderRevisionPasses();
  renderRewrites();
  renderPhraseBank();
  renderDefenseQa();
  renderExemplarList();
  renderExemplarDetail();
  renderOfficialRepos();
  renderReflectionCases();
  renderCodePresets();
  applyCodePreset('regression');
  runCodeInstant();
  renderPlotPresets();
  applyPlotPreset('damped');
  try {
    const savedDoc = JSON.parse(localStorage.getItem(DOC_KEY) || 'null');
    if (savedDoc && savedDoc.text) {
      activeDocMode = savedDoc.mode === 'typst' ? 'typst' : 'latex';
      document.querySelectorAll('#doc-mode-seg .sub-tab').forEach((x) => x.classList.toggle('active', x.dataset.dmode === activeDocMode));
      $('doc-editor').value = savedDoc.text;
      $('doc-mode-badge').textContent = activeDocMode === 'typst' ? 'Typst' : 'LaTeX';
      refreshDocPreview();
    } else applyDocTemplate('math');
  } catch (_) { applyDocTemplate('math'); }
  refreshUncert();
  refreshStats();
  refreshCitePreview();
  renderCiteList();
  renderRubricSliders();
  renderCoreMatrix();
  renderGradeConverter();
  renderTimeline();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  window.icCoreDebug = { switchView, selectResearchSub, selectWbTab, evaluateRq, renderTopics, renderGradeConverter };
  window.ibStudioDebug = window.icCoreDebug;
})();
