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
      nav_research: '数据与文献',
      nav_writing: '写作与修订',
      nav_exemplars: '范文评析',
      nav_workbench: '分析工具',
      nav_rubrics: '评分',
      mnav_topics: '选题',
      mnav_research: '文献',
      mnav_writing: '写作',
      mnav_exemplars: '范文',
      mnav_workbench: '工具',
      mnav_rubrics: '评分',
      lang_btn: 'EN',
      hero_kicker: 'International Curriculum Core',
      hero_title_pre: '研究问题、实证分析与',
      hero_title_em: '规范写作',
      hero_sub: '面向 IB、A-Level/EPQ、AP 与 IGCSE 课程。整合选题框架、公开数据集、文献检索渠道、范文环节评析与本地计算排版工具，所有数据仅保存在浏览器本地。',
      hero_cta_1: '浏览选题库',
      hero_cta_2: '查看示范数据',
      hero_cta_3: '打开工具台',
      stat_topics: '选题框架',
      stat_datasets: '示范数据集',
      stat_exemplars: '范文评析',
      stat_tools: '分析引擎',
      sub_blueprints: '选题库',
      sub_evaluator: 'RQ 诊断',
      sub_tok_prompts: 'TOK 35 题',
      sub_tok_matrix: 'AOK × 12 概念',
      search_ph: '检索课程、学科、关键词或工具',
      type_all: '全部',
      open_wb: '载入工具台',
      view_detail: '详情',
      res_title: '数据集与文献检索',
      res_sub: '提供 12 组附带不确定度的学科示范数据集、24 个公开数据仓储、12 个文献检索渠道与 8 类统计方法选型指南。',
      rsub_demos: '示范数据集',
      rsub_sources: '公开数据源',
      rsub_lit: '文献渠道',
      rsub_methods: '方法与检验选型',
      writ_title: '写作结构与修订',
      writ_sub: '依据各课程考核标准梳理篇章结构、论据组织、修订流程与口试答辩应答框架。',
      wsub_logic: '结构与提纲',
      wsub_polish: '诊断与修订',
      wsub_phrases: '常用表述',
      wsub_defense: '答辩与口试准备',
      ex_title: '范文评析与反思对照',
      ex_sub: '涵盖 18 篇跨课程分环节范文片段（界定、分析、评判、反思）、8 个官方考试局公开样卷入口，以及 6 组低阶与高阶反思对照。',
      ex_sub_cases: '范文环节精析',
      ex_sub_official: '官方范文索引',
      ex_sub_reflect: '评判与反思解剖',
      ex_toggle_notes: '显示批注',
      ex_hide_notes: '隐藏批注',
      wb_code: 'Python / R',
      wb_plot: '绘图与误差棒',
      wb_doc: 'LaTeX / Typst',
      wb_uncert: '误差与统计',
      wb_cite: '引用格式',
      run_instant: '运行',
      run_pyodide: '运行 Pyodide',
      copy_code: '复制',
      download: '下载',
      plot_data: '实验数据 (x, y, dx, dy)',
      plot_fit: '拟合模型',
      plot_minmax: '最大/最小斜率线',
      plot_resid: '残差图',
      exp_svg: '导出 SVG',
      exp_png: '导出 PNG',
      exp_pgf: 'PGFPlots',
      exp_typ: 'Typst 代码',
      doc_syntax: 'LaTeX ↔ Typst 对照表',
      print_pdf: '打印 / PDF',
      rub_predictor: '分数估算',
      rub_matrix: 'IB EE × TOK 核心分',
      rub_conv: '国际课程成绩对照',
      rub_timeline: '进度规划',
      exp_ics: '导出 .ics',
      footer_note: 'ICCore · 纯前端本地运行，不上传任何用户文稿与数据。请遵守各课程学术诚信规范。',
      close: '关闭'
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
      hero_title_pre: 'Research design, analysis, and ',
      hero_title_em: 'disciplined writing',
      hero_sub: 'Built for IB, A-Level/EPQ, AP, and IGCSE research. Topic frameworks, open datasets, literature indices, annotated exemplars, and browser-based analysis tools running strictly locally.',
      hero_cta_1: 'Browse Topics',
      hero_cta_2: 'Demo Datasets',
      hero_cta_3: 'Open Workbench',
      stat_topics: 'Topic Frameworks',
      stat_datasets: 'Demo Datasets',
      stat_exemplars: 'Dissected Cases',
      stat_tools: 'Analysis Engines',
      sub_blueprints: 'Blueprints',
      sub_evaluator: 'RQ Check',
      sub_tok_prompts: '35 TOK Prompts',
      sub_tok_matrix: 'AOK × 12 Concepts',
      search_ph: 'Search curriculum, subject, keyword, or tool',
      type_all: 'All',
      open_wb: 'Open in Workbench',
      view_detail: 'Inspect',
      res_title: 'Datasets & Literature',
      res_sub: 'Twelve illustrative datasets with uncertainties, twenty-four open-data repositories, twelve literature channels, and eight statistical test selection guides.',
      rsub_demos: 'Dataset Demos',
      rsub_sources: 'Data Repositories',
      rsub_lit: 'Literature Channels',
      rsub_methods: 'Method & Test Guide',
      writ_title: 'Structure & Revision',
      writ_sub: 'Paper architectures, revision workflows, phrasing references, and viva/oral-defense preparation aligned with assessment criteria.',
      wsub_logic: 'Outline & Structure',
      wsub_polish: 'Diagnostics & Revision',
      wsub_phrases: 'Academic Phrasing',
      wsub_defense: 'Viva & Oral Defense',
      ex_title: 'Exemplars & Critical Reflection',
      ex_sub: 'Eighteen multi-stage exemplar breakdowns (framing, analysis, critique, reflection), eight official exam-board archives, and six reflection comparisons.',
      ex_sub_cases: 'Dissected Exemplars',
      ex_sub_official: 'Official Archives',
      ex_sub_reflect: 'Critique & Reflection',
      ex_toggle_notes: 'Show Notes',
      ex_hide_notes: 'Hide Notes',
      wb_code: 'Python / R',
      wb_plot: 'Error-Bar Plotter',
      wb_doc: 'LaTeX / Typst',
      wb_uncert: 'Stats & Error',
      wb_cite: 'Citations',
      run_instant: 'Run',
      run_pyodide: 'Run Pyodide',
      copy_code: 'Copy',
      download: 'Download',
      plot_data: 'Data Table (x, y, dx, dy)',
      plot_fit: 'Fit Model',
      plot_minmax: 'Max/Min Slopes',
      plot_resid: 'Residuals',
      exp_svg: 'Export SVG',
      exp_png: 'Export PNG',
      exp_pgf: 'PGFPlots',
      exp_typ: 'Typst Code',
      doc_syntax: 'LaTeX ↔ Typst Reference',
      print_pdf: 'Print / PDF',
      rub_predictor: 'Grade Predictor',
      rub_matrix: 'IB EE × TOK Bonus',
      rub_conv: 'Grade & GPA Scale',
      rub_timeline: 'Schedule Planner',
      exp_ics: 'Export .ics',
      footer_note: 'ICCore · Runs strictly locally with zero data uploads. Adhere to your institution’s academic integrity policy.',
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
