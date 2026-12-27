# ICStudio — International Curriculum Studio

A bilingual (`中文 / EN`), local-first, zero-upload academic studio for **international curriculum** students preparing research papers, labs, coursework, and essays across:

- **IB Diploma Programme** (IA · EE · TOK Essay & Exhibition)
- **A-Level & EPQ** (Extended Project Qualification · Practical Endorsement · Further Maths)
- **AP Capstone & AP** (AP Research · AP Seminar IRR/IWA · AP Stats / Physics C / CS A)
- **IGCSE & MYP** (MYP Personal Project · IGCSE Global Perspectives · Coursework)

## Key Modules

1. **Topic Explorer (`选题探索`)**
   - **50 curated high-scoring topic blueprints** spanning IB DP, A-Level/EPQ, AP Capstone, and IGCSE/MYP.
   - Multi-curriculum filter + **RQ Feasibility Evaluator** with 1-click samples & Markdown proposal export.
   - All **35 Official IB TOK Exhibition Prompts** (searchable).
   - Full **AOK × 12 Key Concepts** epistemological inquiry matrix (authentic inquiry questions per cell).
2. **Annotated Exemplars (`优秀案例`)**
   - **14 structured bilingual exemplar walkthroughs** across IB, A-Level EPQ, AP Research/Seminar, and MYP Personal Project with full English & Chinese excerpts/examiner commentary.
3. **5-Engine Research Workbench (`工具演示台`)**
   - **Python & R Code Lab**: 8 scientific workflows (linear regression + uncertainty, $\chi^2$/t-test, RK4 damped pendulum, Monte Carlo risk, econometrics, One-Way ANOVA + $\eta^2$, SIR epidemic ODE, PCA standardization) with **interactive live parameter sliders** & optional Pyodide WASM.
   - **Scientific Plotting & Error-Bar Studio**: Linear, quadratic, exponential, **power-law**, and **logarithmic** fits, quick **linearization transforms** (`Raw`, `ln(y) vs x`, `ln(y) vs ln(x)`, `y vs 1/x`, `y² vs x`), IB **Max/Min Gradient Lines**, residuals, and export to SVG, PNG, LaTeX PGFPlots, & Typst.
   - **LaTeX & Typst Academic Editor**: 6 curriculum templates (Math IA, EE, TOK, EPQ, AP Research, IMRaD Lab Report), live KaTeX preview, quick-insert toolbar, **one-click LaTeX ↔ Typst converter**, auto-save draft, `.tex`/`.typ` download, & print-to-PDF.
   - **Uncertainty & Statistics Calculator**: Exact error propagation (`a±b`, `a×/÷b`, `a^n`, `ln`, `exp`, `sin`) with copyable LaTeX/Typst derivation + quick descriptive stats, IQR outliers, 95% CI, and Welch `t`-test.
   - **Citation & Bibliography Generator**: Instant APA 7th, MLA 9th, Harvard, IEEE, Chicago, BibTeX, & Typst citations with persistent library (`localStorage`) & `.bib` export.
4. **Rubrics, Grade Converter & Planner (`评分与规划`)**
   - Score predictors for **IB Math IA, Science IA, EE, TOK, A-Level EPQ (/50), AP Research (/5), and AP Seminar (/5)**.
   - Official **IB EE × TOK Core Points Matrix (0–3 points)**.
   - **International Grade & GPA Converter** (`IB /45` ↔ `A-Level & UCAS Tariff` ↔ `AP /5` ↔ `IGCSE` ↔ `US 4.0 GPA`).
   - Multi-curriculum **Milestone Timeline Planner** with checkable progress bar & **`.ics` calendar export**.

## Run Locally

Zero build step required — serve with any static HTTP server:

```bash
python3 -m http.server 8080
```

## License

MIT — see [LICENSE](./LICENSE).
