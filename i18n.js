/**
 * ICCore — Bilingual Dictionary (ZH / EN)
 * SPDX-License-Identifier: MIT
 */
(function (global) {
  'use strict';

  const DICT = {
    zh: {
      brand_sub: 'IB · A-Level · AP · IGCSE',
      nav_topics: '选题',
      nav_research: '数据文献',
      nav_writing: '写作逻辑',
      nav_exemplars: '案例',
      nav_workbench: '工具台',
      nav_rubrics: '评分',
      mnav_topics: '选题',
      mnav_research: '数据',
      mnav_writing: '写作',
      mnav_exemplars: '案例',
      mnav_workbench: '工具',
      mnav_rubrics: '评分',
      lang_btn: 'EN',
      hero_kicker: 'International Curriculum Core',
      hero_title_pre: '把论文从“不知道写什么”，',
      hero_title_em: '一步步推到能交稿。',
      hero_sub: '给 IB、A-Level/EPQ、AP 和 IGCSE 同学准备的小巧研究桌。挑选题、扒公开数据、找靠谱文献、理清写作脉络、画误差棒拟合、顺手导出引用——打开浏览器就能开工，文件全留在你自己电脑里。',
      hero_cta_1: '先挑一个选题',
      hero_cta_2: '去拿示范数据集',
      hero_cta_3: '看看工具台',
      stat_topics: '选题灵感',
      stat_datasets: '现成示范数据',
      stat_exemplars: '拆解案例',
      stat_tools: '分析工具',
      sub_blueprints: '选题库',
      sub_evaluator: 'RQ 自检',
      sub_tok_prompts: 'TOK 35 题',
      sub_tok_matrix: 'AOK × 12 概念',
      search_ph: '搜课程、学科、关键词或工具…',
      type_all: '全部',
      open_wb: '扔进工具台',
      view_detail: '看详情',
      res_title: '数据集 & 找文献',
      res_sub: '不想对着空白表格发呆？先点一组示范数据丢进绘图台试试手感，再去靠谱的开源仓库和学术渠道里挖真材料。',
      rsub_demos: '示范数据集',
      rsub_sources: '数据采集地址',
      rsub_lit: '参考文献渠道',
      writ_title: '写作逻辑 & 打磨',
      writ_sub: '好论文很少是“文采多华丽”，更多是脉络顺、证据稳、读着不累。先搭骨架填要点，再按四遍节奏把初稿磨干净。',
      wsub_logic: '文章结构与大纲',
      wsub_polish: '润色与四遍自查',
      wsub_phrases: '学术衔接句库',
      ex_title: '高分案例拆解',
      ex_sub: '挑了 IB、EPQ、AP 和 MYP 的 14 份示范片段，点开就能对照评分点看考官到底在看什么。',
      ex_toggle_notes: '打开批注',
      ex_hide_notes: '收起批注',
      wb_code: 'Python / R',
      wb_plot: '绘图与误差棒',
      wb_doc: 'LaTeX / Typst',
      wb_uncert: '误差与统计',
      wb_cite: '引用生成',
      run_instant: '跑一下看看',
      run_pyodide: '用真实 Python 跑',
      copy_code: '复制代码',
      download: '下载',
      plot_data: '实验数据 (x, y, dx, dy)',
      plot_fit: '拟合方式',
      plot_minmax: '最大/最小斜率线',
      plot_resid: '残差图',
      exp_svg: '存为 SVG',
      exp_png: '存为 PNG',
      exp_pgf: 'PGFPlots',
      exp_typ: 'Typst 代码',
      doc_syntax: 'LaTeX ↔ Typst 速查',
      print_pdf: '打印 / 存 PDF',
      rub_predictor: '分数估算器',
      rub_matrix: 'IB EE × TOK 核心分',
      rub_conv: '国际课程成绩对照',
      rub_timeline: '交稿倒计时',
      exp_ics: '导出日历 .ics',
      footer_note: 'ICCore · 纯前端零上传，写着玩也行，赶 deadline 也能顶上。',
      close: '关掉'
    },
    en: {
      brand_sub: 'IB · A-Level · AP · IGCSE',
      nav_topics: 'Topics',
      nav_research: 'Data & Lit',
      nav_writing: 'Writing',
      nav_exemplars: 'Exemplars',
      nav_workbench: 'Workbench',
      nav_rubrics: 'Rubrics',
      mnav_topics: 'Topics',
      mnav_research: 'Data',
      mnav_writing: 'Write',
      mnav_exemplars: 'Cases',
      mnav_workbench: 'Tools',
      mnav_rubrics: 'Grades',
      lang_btn: '中文',
      hero_kicker: 'International Curriculum Core',
      hero_title_pre: 'From a blank page to a paper ',
      hero_title_em: 'that actually holds up.',
      hero_sub: 'A quiet research desk for IB, A-Level/EPQ, AP, and IGCSE students. Pick a topic, grab open datasets, track down real literature, sketch your argument, plot error bars, and tidy up citations—all locally in your browser.',
      hero_cta_1: 'Browse Topics',
      hero_cta_2: 'Grab Demo Datasets',
      hero_cta_3: 'Open Workbench',
      stat_topics: 'Topic Ideas',
      stat_datasets: 'Demo Datasets',
      stat_exemplars: 'Annotated Cases',
      stat_tools: 'Lab Tools',
      sub_blueprints: 'Blueprints',
      sub_evaluator: 'RQ Check',
      sub_tok_prompts: '35 TOK Prompts',
      sub_tok_matrix: 'AOK × 12 Concepts',
      search_ph: 'Search curriculum, subject, keyword, or tool…',
      type_all: 'All',
      open_wb: 'Send to Workbench',
      view_detail: 'Read More',
      res_title: 'Datasets & Literature',
      res_sub: 'Skip staring at an empty sheet. Test-drive a ready-made dataset in the plotter, then jump straight into trusted open data archives and paper search channels.',
      rsub_demos: 'Dataset Demos',
      rsub_sources: 'Data Portals',
      rsub_lit: 'Literature Channels',
      writ_title: 'Structure & Polish',
      writ_sub: 'Strong academic writing is rarely flashy—it’s clear, honest about limits, and easy to follow. Map your outline first, then revise in four calm passes.',
      wsub_logic: 'Argument & Outline',
      wsub_polish: '4-Pass Polish',
      wsub_phrases: 'Phrase Bank',
      ex_title: 'Annotated Exemplars',
      ex_sub: 'Fourteen bite-sized breakdowns across IB, EPQ, AP, and MYP so you can see exactly where marks are earned.',
      ex_toggle_notes: 'Show Notes',
      ex_hide_notes: 'Hide Notes',
      wb_code: 'Python / R',
      wb_plot: 'Error-Bar Plotter',
      wb_doc: 'LaTeX / Typst',
      wb_uncert: 'Stats & Error',
      wb_cite: 'Citations',
      run_instant: 'Run Demo',
      run_pyodide: 'Run Real Python',
      copy_code: 'Copy',
      download: 'Download',
      plot_data: 'Data Table (x, y, dx, dy)',
      plot_fit: 'Fit Model',
      plot_minmax: 'Max/Min Slopes',
      plot_resid: 'Residuals',
      exp_svg: 'Save SVG',
      exp_png: 'Save PNG',
      exp_pgf: 'PGFPlots',
      exp_typ: 'Typst Code',
      doc_syntax: 'LaTeX ↔ Typst Cheat Sheet',
      print_pdf: 'Print / PDF',
      rub_predictor: 'Grade Predictor',
      rub_matrix: 'IB EE × TOK Bonus',
      rub_conv: 'Grade & GPA Scale',
      rub_timeline: 'Deadline Planner',
      exp_ics: 'Export .ics',
      footer_note: 'ICCore · Runs locally in your browser with zero uploads.',
      close: 'Close'
    }
  };

  function getLang() {
    try {
      const v = localStorage.getItem('iccore_lang') || localStorage.getItem('ibstudio_lang');
      if (v === 'zh' || v === 'en') return v;
    } catch (_) {}
    return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'zh';
  }

  function t(key) {
    const lang = getLang();
    return (DICT[lang] && DICT[lang][key]) || DICT.zh[key] || key;
  }

  function applyDom() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      el.setAttribute('placeholder', t(el.dataset.i18nPh));
    });
  }

  function setLang(lang) {
    const next = lang === 'en' ? 'en' : 'zh';
    document.documentElement.setAttribute('data-lang', next);
    document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
    try { localStorage.setItem('iccore_lang', next); } catch (_) {}
    applyDom();
    return next;
  }

  global.ICI18n = { DICT, getLang, setLang, t, applyDom };
  global.IBI18n = global.ICI18n;
})(window);
