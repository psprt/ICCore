# IBStudio

An interactive bilingual (中文 / EN) academic studio for **IB Diploma Programme** students preparing **IA (Internal Assessment)**, **EE (Extended Essay)**, and **TOK (Theory of Knowledge)** Essay & Exhibition.

## Key Modules

1. **Topic Explorer (`选题探索`)**
   - 32 curated high-scoring topic blueprints across Math AA/AI, Physics, Chemistry, Biology, Computer Science, Economics, Psychology, History, Business Management, ESS, Lang & Lit, World Studies, TOK Essay, and TOK Exhibition.
   - Interactive **RQ Feasibility Evaluator** with rubric readiness scoring & one-click Markdown proposal export.
   - All **35 Official IB TOK Exhibition IA Prompts** (searchable) & **AOK × 12 Key Concepts** exploration matrix.
2. **Annotated Exemplars (`优秀案例`)**
   - 10 structured exemplar walkthroughs with criterion score breakdowns, annotated sections, toggleable examiner commentary, and deep-links into the Workbench.
3. **Research Workbench (`工具演示台`)**
   - **Python & R Code Lab**: 5 IB workflows (linear regression + uncertainty, $\chi^2$/t-test, RK4 ODE pendulum simulation, Monte Carlo risk model, econometric time series) with instant live in-browser execution & optional Pyodide WASM real Python.
   - **Scientific Plotting & Error-Bar Studio**: Interactive CSV/table editor (`x, y, dx, dy`), error bars, linear/quadratic/exponential/power fits, **Max & Min Gradient Lines** with uncertainty propagation, residuals toggle, and export to **SVG**, **PNG**, **LaTeX PGFPlots**, and **Typst**.
   - **LaTeX & Typst Academic Editor**: Dual-mode editor with live math preview (KaTeX + fallback), side-by-side LaTeX ↔ Typst syntax comparison, IB templates, word counter, `.tex`/`.typ` download, and print-to-PDF.
4. **Rubrics & Planner (`评分与规划`)**
   - Interactive IA/EE/TOK score predictors, official **EE × TOK Core Points Matrix (0–3 points)**, and milestone timeline generator.

## Run Locally

Zero build step required — serve with any static HTTP server:

```bash
python3 -m http.server 8080
```

## License

MIT — see [LICENSE](./LICENSE).
