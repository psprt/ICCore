/**
 * IBStudio — Bilingual Dictionary (ZH / EN)
 * SPDX-License-Identifier: MIT
 */
(function (global) {
  'use strict';

  const DICT = {
    zh: {
      brand_sub: 'IA · EE · TOK',
      nav_topics: '选题探索',
      nav_exemplars: '优秀案例',
      nav_workbench: '工具演示台',
      nav_rubrics: '评分与规划',
      lang_btn: 'EN',
      hero_kicker: 'IB DP Academic Studio',
      hero_title: '把选题、案例剖析与科研工具，装进同一个工作台',
      hero_sub: '面向 IB IA、EE 与 TOK 写作的一站式研究平台：筛选高分蓝图、拆解考官评分要点，并直接在浏览器里演示 Python / R 分析、误差棒拟合与 LaTeX / Typst 排版。',
      hero_cta_1: '探索 32+ 高分选题',
      hero_cta_2: '打开工具演示台',
      stat_topics: '高分选题蓝图',
      stat_prompts: 'TOK 官方展评题目',
      stat_exemplars: '精注优秀案例',
      stat_tools: '内置科研工具引擎',
      sub_blueprints: '选题蓝图',
      sub_evaluator: 'RQ 可行性评估',
      sub_tok_prompts: 'TOK 35 道题目',
      sub_tok_matrix: 'AOK × 概念矩阵',
      search_ph: '搜索学科、主题、关键词或工具…',
      type_all: '全部类型',
      open_wb: '在工作台演示',
      view_detail: '查看详情',
      ex_title: '精注高分案例库',
      ex_sub: '按官方评分标准拆解结构、论证与数据呈现，点击可切换显示/隐藏考官批注。',
      ex_toggle_notes: '显示考官批注',
      ex_hide_notes: '隐藏考官批注',
      wb_code: 'Python / R 代码实验室',
      wb_plot: '科研绘图与误差棒',
      wb_doc: 'LaTeX / Typst 排版',
      run_instant: '即时运行演示',
      run_pyodide: 'Pyodide 真实 Python',
      copy_code: '复制代码',
      download: '下载',
      plot_data: '实验数据表 (x, y, dx, dy)',
      plot_fit: '拟合模型',
      plot_minmax: '显示最大/最小斜率线 (IB 误差传播)',
      plot_resid: '显示残差图',
      exp_svg: '导出 SVG',
      exp_png: '导出 PNG',
      exp_pgf: 'LaTeX PGFPlots',
      exp_typ: 'Typst 代码',
      doc_syntax: 'LaTeX ↔ Typst 语法对照',
      print_pdf: '打印 / 导出 PDF',
      rub_predictor: '评分预测器',
      rub_matrix: 'EE × TOK 核心分矩阵',
      rub_timeline: '倒计时规划器',
      footer_note: 'IBStudio · 纯前端零上传学术工具集 · 仅供学习与方法示范，请遵循 IB 学术诚信规范。',
      close: '关闭'
    },
    en: {
      brand_sub: 'IA · EE · TOK',
      nav_topics: 'Topics',
      nav_exemplars: 'Exemplars',
      nav_workbench: 'Workbench',
      nav_rubrics: 'Rubrics',
      lang_btn: '中文',
      hero_kicker: 'IB DP Academic Studio',
      hero_title: 'Topics, Exemplars, and Research Tools in One Studio',
      hero_sub: 'An end-to-end academic workspace for IB IA, EE, and TOK: discover focused research questions, inspect annotated exemplars, and run Python/R analyses, error-bar plotting, and LaTeX/Typst previews directly in your browser.',
      hero_cta_1: 'Explore 32+ Blueprints',
      hero_cta_2: 'Launch Workbench',
      stat_topics: 'Topic Blueprints',
      stat_prompts: 'Official TOK Prompts',
      stat_exemplars: 'Annotated Exemplars',
      stat_tools: 'Research Engines',
      sub_blueprints: 'Topic Blueprints',
      sub_evaluator: 'RQ Evaluator',
      sub_tok_prompts: '35 TOK Prompts',
      sub_tok_matrix: 'AOK × Concepts',
      search_ph: 'Search subject, topic, keyword or tool…',
      type_all: 'All Types',
      open_wb: 'Open in Workbench',
      view_detail: 'Inspect',
      ex_title: 'Annotated High-Scoring Exemplars',
      ex_sub: 'Structured walkthroughs with official criterion breakdowns. Toggle examiner commentary anytime.',
      ex_toggle_notes: 'Show Examiner Notes',
      ex_hide_notes: 'Hide Examiner Notes',
      wb_code: 'Python / R Code Lab',
      wb_plot: 'Error-Bar Plotter',
      wb_doc: 'LaTeX / Typst Editor',
      run_instant: 'Run Instant Demo',
      run_pyodide: 'Pyodide Real Python',
      copy_code: 'Copy Code',
      download: 'Download',
      plot_data: 'Data Table (x, y, dx, dy)',
      plot_fit: 'Fit Model',
      plot_minmax: 'Max/Min Gradient Lines (IB Uncertainty)',
      plot_resid: 'Show Residuals',
      exp_svg: 'Export SVG',
      exp_png: 'Export PNG',
      exp_pgf: 'LaTeX PGFPlots',
      exp_typ: 'Typst Snippet',
      doc_syntax: 'LaTeX ↔ Typst Syntax Guide',
      print_pdf: 'Print / PDF',
      rub_predictor: 'Score Predictor',
      rub_matrix: 'EE × TOK Matrix',
      rub_timeline: 'Timeline Planner',
      footer_note: 'IBStudio · Zero-upload client-side academic studio · Follow IB Academic Integrity guidelines.',
      close: 'Close'
    }
  };

  function getLang() {
    try {
      const v = localStorage.getItem('ibstudio_lang');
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
    try { localStorage.setItem('ibstudio_lang', next); } catch (_) {}
    applyDom();
    return next;
  }

  global.IBI18n = { DICT, getLang, setLang, t, applyDom };
})(window);
