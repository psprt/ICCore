/**
 * ICStudio — International Curriculum Studio Bilingual Dictionary (ZH / EN)
 * SPDX-License-Identifier: MIT
 */
(function (global) {
  'use strict';

  const DICT = {
    zh: {
      brand_sub: 'IB · A-Level · AP · IGCSE',
      nav_topics: '选题探索',
      nav_exemplars: '优秀案例',
      nav_workbench: '工具演示台',
      nav_rubrics: '评分与规划',
      lang_btn: 'EN',
      hero_kicker: 'International Curriculum Studio',
      hero_title: '跨课程选题、案例剖析与 5 大科研引擎，装进同一个工作台',
      hero_sub: '面向 IB DP (IA/EE/TOK)、A-Level / EPQ、AP Capstone 与 IGCSE / MYP 的一站式学术研究平台：浏览 50 个高分选题蓝图、拆解 14 份精注案例，并在浏览器内直接运行 Python/R 分析、误差棒拟合、LaTeX/Typst 排版、误差传播计算与文献引用生成。',
      hero_cta_1: '探索 50 高分选题',
      hero_cta_2: '打开 5 大科研引擎',
      stat_topics: '跨课程选题蓝图',
      stat_prompts: 'TOK 官方展评题目',
      stat_exemplars: '精注优秀案例',
      stat_tools: '内置科研工具引擎',
      sub_blueprints: '选题蓝图',
      sub_evaluator: 'RQ 可行性评估',
      sub_tok_prompts: 'TOK 35 道题目',
      sub_tok_matrix: 'AOK × 12 概念矩阵',
      search_ph: '搜索课程、学科、主题、关键词或工具...',
      type_all: '全部课程',
      open_wb: '在工作台演示',
      view_detail: '查看详情',
      ex_title: '精注高分案例库',
      ex_sub: '覆盖 IB、A-Level EPQ、AP Research/Seminar 与 MYP，按官方评分标准拆解并支持切换考官批注。',
      ex_toggle_notes: '显示考官批注',
      ex_hide_notes: '隐藏考官批注',
      wb_code: 'Python / R 实验室',
      wb_plot: '科研绘图与误差棒',
      wb_doc: 'LaTeX / Typst 排版',
      wb_uncert: '误差传播与统计',
      wb_cite: '文献引用生成器',
      run_instant: '即时运行演示',
      run_pyodide: 'Pyodide 真实 Python',
      copy_code: '复制代码',
      download: '下载',
      plot_data: '实验数据表 (x, y, dx, dy)',
      plot_fit: '拟合模型',
      plot_minmax: '显示最大/最小斜率线 (误差传播)',
      plot_resid: '显示残差图',
      exp_svg: '导出 SVG',
      exp_png: '导出 PNG',
      exp_pgf: 'LaTeX PGFPlots',
      exp_typ: 'Typst 代码',
      doc_syntax: 'LaTeX ↔ Typst 语法对照',
      print_pdf: '打印 / 导出 PDF',
      rub_predictor: '多课程评分预测器',
      rub_matrix: 'IB EE × TOK 核心分矩阵',
      rub_conv: '国际课程成绩与 GPA 换算',
      rub_timeline: '多课程里程碑倒计时规划器',
      exp_ics: '导出 .ics 日历',
      footer_note: 'ICStudio · International Curriculum Studio · 纯前端零上传学术工具集 · 请遵循各课程学术诚信规范。',
      close: '关闭'
    },
    en: {
      brand_sub: 'IB · A-Level · AP · IGCSE',
      nav_topics: 'Topics',
      nav_exemplars: 'Exemplars',
      nav_workbench: 'Workbench',
      nav_rubrics: 'Rubrics',
      lang_btn: '中文',
      hero_kicker: 'International Curriculum Studio',
      hero_title: 'Cross-Curriculum Topics, Exemplars & 5 Research Engines',
      hero_sub: 'An end-to-end academic studio for IB DP (IA/EE/TOK), A-Level / EPQ, AP Capstone, and IGCSE / MYP: browse 50 blueprints, inspect 14 bilingual exemplars, and use live Python/R analysis, error-bar plotting, LaTeX/Typst editing, uncertainty propagation & citation generation right in your browser.',
      hero_cta_1: 'Explore 50 Blueprints',
      hero_cta_2: 'Launch 5 Engines',
      stat_topics: 'Topic Blueprints',
      stat_prompts: 'Official TOK Prompts',
      stat_exemplars: 'Annotated Exemplars',
      stat_tools: 'Research Engines',
      sub_blueprints: 'Topic Blueprints',
      sub_evaluator: 'RQ Evaluator',
      sub_tok_prompts: '35 TOK Prompts',
      sub_tok_matrix: 'AOK × 12 Concepts',
      search_ph: 'Search curriculum, subject, topic or tool...',
      type_all: 'All Curricula',
      open_wb: 'Open in Workbench',
      view_detail: 'Inspect',
      ex_title: 'Annotated High-Scoring Exemplars',
      ex_sub: 'Spanning IB, A-Level EPQ, AP Research/Seminar & MYP with bilingual excerpts and examiner notes.',
      ex_toggle_notes: 'Show Examiner Notes',
      ex_hide_notes: 'Hide Examiner Notes',
      wb_code: 'Python / R Lab',
      wb_plot: 'Error-Bar Plotter',
      wb_doc: 'LaTeX / Typst',
      wb_uncert: 'Uncertainty & Stats',
      wb_cite: 'Citation Generator',
      run_instant: 'Run Instant Demo',
      run_pyodide: 'Pyodide Real Python',
      copy_code: 'Copy Code',
      download: 'Download',
      plot_data: 'Data Table (x, y, dx, dy)',
      plot_fit: 'Fit Model',
      plot_minmax: 'Max/Min Gradient Lines (Uncertainty)',
      plot_resid: 'Show Residuals',
      exp_svg: 'Export SVG',
      exp_png: 'Export PNG',
      exp_pgf: 'LaTeX PGFPlots',
      exp_typ: 'Typst Snippet',
      doc_syntax: 'LaTeX ↔ Typst Syntax Guide',
      print_pdf: 'Print / PDF',
      rub_predictor: 'Multi-Curriculum Predictor',
      rub_matrix: 'IB EE × TOK Matrix',
      rub_conv: 'International Grade & GPA Converter',
      rub_timeline: 'Milestone Timeline Planner',
      exp_ics: 'Export .ics Calendar',
      footer_note: 'ICStudio · International Curriculum Studio · Zero-upload client-side academic studio.',
      close: 'Close'
    }
  };

  function getLang() {
    try {
      const v = localStorage.getItem('icstudio_lang') || localStorage.getItem('ibstudio_lang');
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
    try { localStorage.setItem('icstudio_lang', next); } catch (_) {}
    applyDom();
    return next;
  }

  global.ICI18n = { DICT, getLang, setLang, t, applyDom };
  global.IBI18n = global.ICI18n;
})(window);
