/**
 * ICCore — 5-Engine International Curriculum Research Workbench
 *  1. Python & R Code Lab (Instant JS execution + optional Pyodide WASM real Python)
 *  2. Scientific Plotting & Error-Bar Studio (IB Max/Min Gradient Lines + SVG/PNG/PGFPlots/Typst)
 *  3. LaTeX & Typst Academic Editor (Live preview + syntax comparison + .tex/.typ export)
 *
 * SPDX-License-Identifier: MIT
 */
(function (global) {
  'use strict';

  const CODE_PRESETS = {
    regression: {
      nameZh: '线性回归 + 误差传播 (Physics/Chem IA)',
      nameEn: 'Linear Regression + Uncertainty Propagation',
      python: `import numpy as np
from scipy import stats

# Experimental data (e.g., pendulum length vs T^2)
x = np.array([0.20, 0.35, 0.50, 0.65, 0.80, 0.95])
y = np.array([0.82, 1.43, 2.02, 2.61, 3.24, 3.85])
dy = np.array([0.05, 0.06, 0.06, 0.07, 0.08, 0.09])

res = stats.linregress(x, y)
print(f"Slope m = {res.slope:.4f} ± {res.stderr:.4f}")
print(f"Intercept c = {res.intercept:.4f} ± {res.intercept_stderr:.4f}")
print(f"R^2 = {res.rvalue**2:.5f}, p = {res.pvalue:.3e}")
g_est = (4 * np.pi**2) / res.slope
print(f"Estimated g = {g_est:.3f} m/s^2")`,
      r: `x <- c(0.20, 0.35, 0.50, 0.65, 0.80, 0.95)
y <- c(0.82, 1.43, 2.02, 2.61, 3.24, 3.85)
dy <- c(0.05, 0.06, 0.06, 0.07, 0.08, 0.09)

fit <- lm(y ~ x)
summary(fit)
g_est <- (4 * pi^2) / coef(fit)[[2]]
cat(sprintf("Estimated g = %.3f m/s^2\\n", g_est))`
    },
    chisquare: {
      nameZh: '卡方检验与双样本 t 检验 (Bio/Psych/Math AI)',
      nameEn: 'Chi-Squared & Two-Sample t-Test',
      python: `import numpy as np
from scipy import stats

# Observed contingency table (e.g., Caffeine vs High/Low Reaction Score)
observed = np.array([[18, 6], [9, 15]])
chi2, p_chi, dof, expected = stats.chi2_contingency(observed, correction=False)
print(f"chi2 = {chi2:.4f}, dof = {dof}, p = {p_chi:.4f}")

# Two-sample t-test (Control vs Treatment reaction times in ms)
ctrl = np.array([292, 305, 288, 312, 298, 301, 295, 310])
trt  = np.array([268, 274, 261, 279, 266, 272, 264, 275])
t_stat, p_t = stats.ttest_ind(ctrl, trt, equal_var=False)
print(f"Welch t = {t_stat:.4f}, p = {p_t:.5f}")`,
      r: `obs <- matrix(c(18, 6, 9, 15), nrow = 2, byrow = TRUE)
chisq.test(obs, correct = FALSE)

ctrl <- c(292, 305, 288, 312, 298, 301, 295, 310)
trt  <- c(268, 274, 261, 279, 266, 272, 264, 275)
t.test(ctrl, trt, var.equal = FALSE)`
    },
    ode: {
      nameZh: 'RK4 阻尼摆数值积分 (Math AA / Physics EE)',
      nameEn: 'RK4 Damped Pendulum ODE Solver',
      python: `import numpy as np

# d2theta/dt2 = -b*omega - (g/L)*sin(theta)
g, L, b = 9.81, 0.50, 0.32
dt, steps = 0.02, 500
theta, omega = 0.85, 0.0
ts, ths = [], []

def deriv(th, om):
    return om, -b * om - (g / L) * np.sin(th)

for i in range(steps):
    t = i * dt
    ts.append(t); ths.append(theta)
    k1t, k1o = deriv(theta, omega)
    k2t, k2o = deriv(theta + 0.5*dt*k1t, omega + 0.5*dt*k1o)
    k3t, k3o = deriv(theta + 0.5*dt*k2t, omega + 0.5*dt*k2o)
    k4t, k4o = deriv(theta + dt*k3t, omega + dt*k3o)
    theta += (dt/6)*(k1t + 2*k2t + 2*k3t + k4t)
    omega += (dt/6)*(k1o + 2*k2o + 2*k3o + k4o)

print(f"Final t={ts[-1]:.2f}s, theta={ths[-1]:.4f} rad, peak0={max(ths):.3f} rad")`,
      r: `g <- 9.81; L <- 0.50; b <- 0.32
dt <- 0.02; steps <- 500
th <- 0.85; om <- 0.0
ths <- numeric(steps)
for (i in seq_len(steps)) {
  ths[i] <- th
  f <- function(a, w) c(w, -b * w - (g / L) * sin(a))
  k1 <- f(th, om)
  k2 <- f(th + 0.5*dt*k1[1], om + 0.5*dt*k1[2])
  k3 <- f(th + 0.5*dt*k2[1], om + 0.5*dt*k2[2])
  k4 <- f(th + dt*k3[1], om + dt*k3[2])
  th <- th + (dt/6) * (k1[1] + 2*k2[1] + 2*k3[1] + k4[1])
  om <- om + (dt/6) * (k1[2] + 2*k2[2] + 2*k3[2] + k4[2])
}
plot(seq(0, by=dt, length.out=steps), ths, type="l", xlab="t (s)", ylab="theta (rad)")`
    },
    montecarlo: {
      nameZh: '蒙特卡洛排队与风险模拟 (Math AI / CS IA)',
      nameEn: 'Monte Carlo Queue & Risk Simulation',
      python: `import numpy as np

np.random.seed(42)
N = 4000
# Daily demand ~ Normal(120, 18), capacity = 140
demand = np.random.normal(120, 18, N)
overflow = np.mean(demand > 140)
p95 = np.percentile(demand, 95)
print(f"Simulations N = {N}")
print(f"Mean = {demand.mean():.2f}, SD = {demand.std():.2f}")
print(f"Overflow prob P(X > 140) = {overflow*100:.2f}%")
print(f"95th percentile capacity needed = {p95:.1f}")`,
      r: `set.seed(42)
N <- 4000
demand <- rnorm(N, mean = 120, sd = 18)
cat(sprintf("Mean = %.2f, SD = %.2f\\n", mean(demand), sd(demand)))
cat(sprintf("P(X > 140) = %.2f%%\\n", mean(demand > 140) * 100))
cat(sprintf("95th percentile = %.1f\\n", quantile(demand, 0.95)))`
    },
    anova: {
      nameZh: '单因素方差分析 ANOVA + η² (Bio/Psych/A-Level)',
      nameEn: 'One-Way ANOVA + Effect Size (η²)',
      python: `import numpy as np
from scipy import stats

g1 = np.array([12, 15, 14, 13, 16, 14])
g2 = np.array([28, 31, 29, 27, 32, 30])
g3 = np.array([54, 58, 52, 56, 55, 59])

F, p = stats.f_oneway(g1, g2, g3)
print(f"One-way ANOVA: F = {F:.3f}, p = {p:.3e}")`,
      r: `vals <- c(12,15,14,13,16,14, 28,31,29,27,32,30, 54,58,52,56,55,59)
grp  <- factor(rep(c("0.0M", "0.4M", "0.8M"), each = 6))
summary(aov(vals ~ grp))`
    },
    sir: {
      nameZh: 'SIR 传染病微分方程与 R₀ (Further Maths / Math AA)',
      nameEn: 'SIR Epidemic ODE & R₀ Threshold',
      python: `import numpy as np

N, beta, gamma = 1000.0, 0.34, 0.12
S, I, R = 990.0, 10.0, 0.0
dt = 0.25
for step in range(320):
    dS = -beta * S * I / N
    dI = beta * S * I / N - gamma * I
    dR = gamma * I
    S += dS * dt; I += dI * dt; R += dR * dt
print(f"R0 = {beta/gamma:.2f}, Herd Threshold = {(1-gamma/beta)*100:.1f}%")`,
      r: `N <- 1000; beta <- 0.34; gamma <- 0.12
cat(sprintf("R0 = %.2f, Herd Threshold = %.1f%%\n", beta/gamma, (1-gamma/beta)*100))`
    },
    pca: {
      nameZh: '数据标准化与主成分方差解释 (EPQ AI / AP Research)',
      nameEn: 'Standardization & PCA Variance Explained',
      python: `import numpy as np

X = np.array([[2.1, 3.0], [3.5, 4.4], [4.0, 4.8], [5.1, 6.2], [6.2, 7.0], [7.1, 8.1]])
Z = (X - X.mean(axis=0)) / X.std(axis=0)
cov = np.cov(Z.T)
eigvals, eigvecs = np.linalg.eigh(cov)
ratio = eigvals[::-1] / eigvals.sum()
print("Explained variance ratios:", np.round(ratio, 4))`,
      r: `X <- matrix(c(2.1,3.5,4.0,5.1,6.2,7.1, 3.0,4.4,4.8,6.2,7.0,8.1), ncol=2)
summary(prcomp(X, scale.=TRUE))`
    },
    econ: {
      nameZh: '经济学时间序列与弹性分析 (Econ IA/EE)',
      nameEn: 'Econometric Time-Series & Elasticity',
      python: `import numpy as np

# Price vs Quantity demanded (Quarterly panel)
P = np.array([10, 12, 14, 16, 18, 20, 22])
Q = np.array([195, 168, 142, 125, 111, 99, 89])
lnP, lnQ = np.log(P), np.log(Q)
slope, intercept = np.polyfit(lnP, lnQ, 1)
print(f"Log-log Demand: ln(Q) = {intercept:.3f} + ({slope:.3f}) ln(P)")
print(f"Estimated PED = {abs(slope):.3f} ({'Elastic' if abs(slope)>1 else 'Inelastic'})")`,
      r: `P <- c(10, 12, 14, 16, 18, 20, 22)
Q <- c(195, 168, 142, 125, 111, 99, 89)
model <- lm(log(Q) ~ log(P))
summary(model)
cat(sprintf("Estimated PED = %.3f\\n", abs(coef(model)[[2]])))`
    },
    fourier: {
      nameZh: '傅里叶谐波重构与 NRMSE (Math AA HL)',
      nameEn: 'Fourier Harmonic Reconstruction & NRMSE',
      python: `import numpy as np

# Target sawtooth-like waveform approximated by N harmonics
N = 7
x = np.linspace(0, 2 * np.pi, 240)
target = (x % (2 * np.pi)) / np.pi - 1.0
approx = np.zeros_like(x)
for n in range(1, N + 1):
    approx += -(2.0 / (n * np.pi)) * np.sin(n * x)

nrmse = np.sqrt(np.mean((target - approx) ** 2)) / (np.max(target) - np.min(target))
print(f"Harmonics N = {N}, NRMSE = {nrmse:.4f}")`,
      r: `N <- 7
x <- seq(0, 2 * pi, length.out = 240)
target <- (x %% (2 * pi)) / pi - 1.0
approx <- Reduce("+", lapply(1:N, function(n) -(2 / (n * pi)) * sin(n * x)))
nrmse <- sqrt(mean((target - approx)^2)) / diff(range(target))
cat(sprintf("Harmonics N = %d, NRMSE = %.4f\\n", N, nrmse))`
    },
    did: {
      nameZh: '双重差分政策评估 DiD (Econ/Geo/PP)',
      nameEn: 'Difference-in-Differences Policy Evaluation',
      python: `import numpy as np

# Pre vs Post outcomes for Treated and Control districts
ctrl_pre, ctrl_post = 100.0, 102.4
trt_pre, trt_post   = 98.5, 104.8

did = (trt_post - trt_pre) - (ctrl_post - ctrl_pre)
print(f"Control delta = {ctrl_post - ctrl_pre:+.2f}")
print(f"Treated delta = {trt_post - trt_pre:+.2f}")
print(f"DiD net treatment effect = {did:+.2f}")`,
      r: `ctrl_pre <- 100.0; ctrl_post <- 102.4
trt_pre  <- 98.5;  trt_post  <- 104.8
did <- (trt_post - trt_pre) - (ctrl_post - ctrl_pre)
cat(sprintf("DiD net treatment effect = %+.2f\\n", did))`
    }
  };

  const PLOT_PRESETS = {
    damped: {
      labelZh: '物理：单摆周期² vs 摆长', labelEn: 'Physics: T² vs Pendulum Length',
      xLbl: 'Length L (m)', yLbl: 'Period² T² (s²)',
      csv: `0.20, 0.82, 0.01, 0.05\n0.35, 1.43, 0.01, 0.06\n0.50, 2.02, 0.01, 0.06\n0.65, 2.61, 0.01, 0.07\n0.80, 3.24, 0.01, 0.08\n0.95, 3.85, 0.01, 0.09`
    },
    arrhenius: {
      labelZh: '化学：Arrhenius ln(k) vs 1/T', labelEn: 'Chem: Arrhenius ln(k) vs 1/T',
      xLbl: '1/T (×10⁻³ K⁻¹)', yLbl: 'ln(k / s⁻¹)',
      csv: `3.14, -1.92, 0.01, 0.09\n3.20, -2.31, 0.01, 0.09\n3.26, -2.68, 0.01, 0.08\n3.32, -3.09, 0.01, 0.10\n3.38, -3.45, 0.01, 0.10\n3.43, -3.79, 0.01, 0.11`
    },
    enzyme: {
      labelZh: '生物：酶促初速率 vs 底物浓度', labelEn: 'Bio: Catalase Rate vs [H₂O₂]',
      xLbl: '[H₂O₂] (mmol L⁻¹)', yLbl: 'Initial Rate (kPa s⁻¹)',
      csv: `2, 0.85, 0.1, 0.08\n5, 1.62, 0.2, 0.11\n10, 2.48, 0.3, 0.14\n20, 3.29, 0.4, 0.16\n35, 3.82, 0.5, 0.17\n50, 4.05, 0.6, 0.18`
    },
    demand: {
      labelZh: '经济：价格 vs 需求量拟合', labelEn: 'Econ: Price vs Quantity Demanded',
      xLbl: 'Quantity Q (k units)', yLbl: 'Price P (EUR)',
      csv: `89, 22, 2, 0.5\n99, 20, 2, 0.5\n111, 18, 2.5, 0.5\n125, 16, 2.5, 0.5\n142, 14, 3, 0.5\n168, 12, 3, 0.5\n195, 10, 3.5, 0.5`
    },
    bradshaw: {
      labelZh: '地理：河流磨圆度 vs 下游距离', labelEn: 'Geo: Pebble Roundness Downstream',
      xLbl: 'Distance downstream d (km)', yLbl: 'Roundness index R',
      csv: `1.0, 2.1, 0.1, 0.22\n2.4, 2.6, 0.1, 0.24\n4.0, 3.1, 0.1, 0.20\n5.8, 3.4, 0.1, 0.25\n7.5, 3.7, 0.1, 0.22\n9.6, 3.9, 0.1, 0.24\n11.8, 4.2, 0.1, 0.20\n13.9, 4.3, 0.1, 0.22\n16.0, 4.5, 0.1, 0.18\n18.0, 4.6, 0.1, 0.20`
    },
    cooling: {
      labelZh: '物理：牛顿冷却曲线 ΔT vs 时间', labelEn: 'Physics: Newton Cooling Curve',
      xLbl: 'Time t (min)', yLbl: 'Excess temp ΔT (°C)',
      csv: `0, 58.0, 0.1, 0.5\n2, 49.4, 0.1, 0.5\n4, 42.1, 0.1, 0.5\n6, 35.8, 0.1, 0.5\n8, 30.7, 0.1, 0.5\n10, 26.2, 0.1, 0.4\n12, 22.4, 0.1, 0.4\n15, 17.8, 0.1, 0.4\n18, 14.1, 0.1, 0.4`
    },
    albedo: {
      labelZh: '环境：树冠覆盖率 vs 地表温度', labelEn: 'ESS: Tree Canopy vs Surface Temp',
      xLbl: 'Canopy cover C (%)', yLbl: 'Surface temp T (°C)',
      csv: `5, 41.8, 2, 0.6\n10, 40.3, 2, 0.6\n16, 38.9, 2, 0.5\n22, 37.4, 2, 0.5\n28, 36.2, 2, 0.5\n34, 34.9, 2, 0.5\n40, 33.7, 2, 0.5\n47, 32.5, 2, 0.4\n54, 31.6, 2, 0.4\n62, 30.8, 2, 0.4`
    },
    projectile: {
      labelZh: '力学：含阻力抛射角 vs 水平射程', labelEn: 'Mechanics: Launch Angle vs Range',
      xLbl: 'Launch angle θ (°)', yLbl: 'Horizontal range R (m)',
      csv: `15, 1.82, 1, 0.07\n22, 2.41, 1, 0.08\n30, 2.89, 1, 0.08\n35, 3.04, 1, 0.09\n40, 3.09, 1, 0.09\n45, 2.98, 1, 0.09\n52, 2.67, 1, 0.08\n60, 2.14, 1, 0.07\n68, 1.52, 1, 0.06\n75, 0.96, 1, 0.05`
    }
  };

  const DOC_TEMPLATES = {
    math: {
      labelZh: 'Math AA/AI IA 模板', labelEn: 'Math IA Template',
      latex: `\\section{Introduction}
In this exploration, I investigate how harmonic amplitudes differentiate the timbre of a violin and a piano playing the same fundamental pitch ($f_0 = 440\\text{ Hz}$).

\\section{Fourier Decomposition}
Any $2\\pi$-periodic signal $f(x)$ satisfying the Dirichlet conditions can be represented as:
$$f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} \\left( a_n \\cos(nx) + b_n \\sin(nx) \\right)$$
where the harmonic magnitude is $C_n = \\sqrt{a_n^2 + b_n^2}$.

\\section{Error Analysis}
| Order $N$ | Violin NRMSE | Piano NRMSE |
| 4 | 0.184 | 0.142 |
| 8 | 0.072 | 0.051 |
| 12 | 0.031 | 0.022 |`,
      typst: `= Introduction
In this exploration, I investigate how harmonic amplitudes differentiate the timbre of a violin and a piano playing the same fundamental pitch ($f_0 = 440 "Hz"$).

= Fourier Decomposition
Any $2 pi$-periodic signal $f(x)$ satisfying the Dirichlet conditions can be represented as:
$ f(x) = a_0 / 2 + sum_(n=1)^infinity (a_n cos(n x) + b_n sin(n x)) $
where the harmonic magnitude is $C_n = sqrt(a_n^2 + b_n^2)$.

= Error Analysis
| Order N | Violin NRMSE | Piano NRMSE |
| 4 | 0.184 | 0.142 |
| 8 | 0.072 | 0.051 |
| 12 | 0.031 | 0.022 |`
    },
    ee: {
      labelZh: 'Extended Essay (EE) 模板', labelEn: 'Extended Essay Template',
      latex: `\\section{Research Question}
To what extent does post-training INT8 versus INT4 quantization preserve F1 accuracy while reducing inference latency on ARM edge hardware?

\\section{Methodology}
We benchmark three transformer checkpoints across a stratified validation split ($N = 2000$). Latency is measured over $500$ warm-up-adjusted runs:
$$\\text{Speedup} = \\frac{T_{\\text{FP32}}}{T_{\\text{INT}b}}, \\quad b \\in \\{4, 8\\}$$`,
      typst: `= Research Question
To what extent does post-training INT8 versus INT4 quantization preserve F1 accuracy while reducing inference latency on ARM edge hardware?

= Methodology
We benchmark three transformer checkpoints across a stratified validation split ($N = 2000$). Latency is measured over $500$ warm-up-adjusted runs:
$ "Speedup" = T_("FP32") / T_("INT"b), quad b in {4, 8} $`
    },
    epq: {
      labelZh: 'A-Level EPQ 报告模板', labelEn: 'A-Level EPQ Template',
      latex: `\\section{Title & Aims (AO1)}
Working Question: To what extent can interpretable lightweight CNNs balance diagnostic sensitivity and fairness in rural clinics?

\\section{Literature Critique (AO2)}
Source reliability was scored using peer-review status, external dataset validation, and demographic reporting transparency.

\\section{Methodology & Interim Review (AO3/AO4)}
\\textbf{Pivot Decision:} Switched from ResNet-50 to MobileNetV3 after profiling ARM latency (< 45 ms).`,
      typst: `= Title & Aims (AO1)
Working Question: To what extent can interpretable lightweight CNNs balance diagnostic sensitivity and fairness in rural clinics?

= Literature Critique (AO2)
Source reliability was scored using peer-review status, external dataset validation, and demographic reporting transparency.

= Methodology & Interim Review (AO3/AO4)
*Pivot Decision:* Switched from ResNet-50 to MobileNetV3 after profiling ARM latency (< 45 ms).`
    },
    apresearch: {
      labelZh: 'AP Research 学术论文模板', labelEn: 'AP Research Paper Template',
      latex: `\\section{Context & Research Gap}
Prior urban-climate studies focus primarily on temperate suburbs, leaving limited ground-sensor evidence for high-density subtropical districts.

\\section{Method Alignment}
Using paired before-after rooftop albedo measurements and Welch two-sample $t$-tests:
$t = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}$

\\section{Findings & Implications}
Mean afternoon peak reduction was $\\Delta T = -1.8 \\pm 0.4\\text{ }^\\circ\\text{C}$ ($p = 0.004$).`,
      typst: `= Context & Research Gap
Prior urban-climate studies focus primarily on temperate suburbs, leaving limited ground-sensor evidence for high-density subtropical districts.

= Method Alignment
Using paired before-after rooftop albedo measurements and Welch two-sample $t$-tests:
$ t = (overline(x)_1 - overline(x)_2) / sqrt(s_1^2 / n_1 + s_2^2 / n_2) $

= Findings & Implications
Mean afternoon peak reduction was $Delta T = -1.8 plus.minus 0.4 "°C"$ ($p = 0.004$).`
    },
    imrad: {
      labelZh: 'IMRaD 实验报告模板 (通用理科)', labelEn: 'IMRaD STEM Lab Template',
      latex: `\\section{Introduction}
State the physical/chemical law, variables (IV, DV, CV), and testable hypothesis.

\\section{Methods & Uncertainty}
List instruments with resolution ($\\pm 0.01\\text{ s}$, $\\pm 0.1\\text{ mm}$) and number of repeats ($n = 5$).

\\section{Results & Discussion}
| Trial | IV | DV (mean) | Uncertainty |
| 1 | 0.20 | 0.82 | 0.05 |
| 2 | 0.50 | 2.02 | 0.06 |`,
      typst: `= Introduction
State the physical/chemical law, variables (IV, DV, CV), and testable hypothesis.

= Methods & Uncertainty
List instruments with resolution ($plus.minus 0.01 "s"$, $plus.minus 0.1 "mm"$) and number of repeats ($n = 5$).

= Results & Discussion
| Trial | IV | DV (mean) | Uncertainty |
| 1 | 0.20 | 0.82 | 0.05 |
| 2 | 0.50 | 2.02 | 0.06 |`
    },
    tok: {
      labelZh: 'TOK Essay 模板', labelEn: 'TOK Essay Template',
      latex: `\\section{Unpacking the Knowledge Question}
Prescribed Title: Can knowledge that resists quantification hold equal validity?

Operationalizing "validity" in Natural Sciences demands reproducibility and falsifiable error bounds, whereas in The Arts interpretive depth and contextual resonance govern justification.

\\section{Claim & Counterclaim}
While Boltzmann entropy $S = k_B \\ln \\Omega$ converts microscopic disorder into predictive power, over-quantification can obscure meaning when subjective agency is reduced to proxies.`,
      typst: `= Unpacking the Knowledge Question
Prescribed Title: Can knowledge that resists quantification hold equal validity?

Operationalizing "validity" in Natural Sciences demands reproducibility and falsifiable error bounds, whereas in The Arts interpretive depth and contextual resonance govern justification.

= Claim & Counterclaim
While Boltzmann entropy $S = k_B ln Omega$ converts microscopic disorder into predictive power, over-quantification can obscure meaning when subjective agency is reduced to proxies.`
    },
    psych: {
      labelZh: 'Psychology 实验报告模板', labelEn: 'Psychology IA Template',
      latex: `\\section{Introduction & Hypothesis}
State the replicated cognitive model (e.g., dual-process anchoring), operationalized IV/DV, null hypothesis $H_0$, and directional alternative $H_1$.

\\section{Exploration & Ethics}
Describe random allocation, standardized materials, informed consent, right to withdraw, and post-trial debriefing.

\\section{Descriptive & Inferential Analysis}
| Condition | $n$ | Median | IQR |
| High Anchor | 24 | 260 | 140 |
| Low Anchor | 24 | 95 | 75 |

Mann--Whitney $U = 84.5$, $p < 0.001$, effect size $r = 0.62$.

\\section{Evaluation & Modifications}
Discuss internal validity controls, single-school sampling limitations, and one concrete procedural modification.`,
      typst: `= Introduction & Hypothesis
State the replicated cognitive model (e.g., dual-process anchoring), operationalized IV/DV, null hypothesis $H_0$, and directional alternative $H_1$.

= Exploration & Ethics
Describe random allocation, standardized materials, informed consent, right to withdraw, and post-trial debriefing.

= Descriptive & Inferential Analysis
| Condition | n | Median | IQR |
| High Anchor | 24 | 260 | 140 |
| Low Anchor | 24 | 95 | 75 |

Mann--Whitney $U = 84.5$, $p < 0.001$, effect size $r = 0.62$.

= Evaluation & Modifications
Discuss internal validity controls, single-school sampling limitations, and one concrete procedural modification.`
    },
    gp: {
      labelZh: 'IGCSE Global Perspectives 报告模板', labelEn: 'Global Perspectives Template',
      latex: `\\section{Issue & Research Question}
Frame the global tension and explain why comparing international benchmarks with local outcomes clarifies policy trade-offs.

\\section{Global & Local Perspectives}
Contrast quantitative agency indicators against stakeholder cost constraints and community testimony.

\\section{Source Evaluation}
Assess provenance, funding bias, metric framing, and recency across at least two contrasting sources.

\\section{Reflection & Course of Action}
Articulate how specific evidence shifted your initial position and propose a feasible, bounded policy response.`,
      typst: `= Issue & Research Question
Frame the global tension and explain why comparing international benchmarks with local outcomes clarifies policy trade-offs.

= Global & Local Perspectives
Contrast quantitative agency indicators against stakeholder cost constraints and community testimony.

= Source Evaluation
Assess provenance, funding bias, metric framing, and recency across at least two contrasting sources.

= Reflection & Course of Action
Articulate how specific evidence shifted your initial position and propose a feasible, bounded policy response.`
    }
  };

  /* ---------------- Core Math Helpers ---------------- */
  function linearReg(xs, ys) {
    const n = xs.length;
    if (n < 2) return null;
    const mx = xs.reduce((a, b) => a + b, 0) / n;
    const my = ys.reduce((a, b) => a + b, 0) / n;
    let sxx = 0, sxy = 0, syy = 0;
    for (let i = 0; i < n; i++) {
      const dx = xs[i] - mx, dy = ys[i] - my;
      sxx += dx * dx; sxy += dx * dy; syy += dy * dy;
    }
    const m = sxx ? sxy / sxx : 0;
    const c = my - m * mx;
    let sse = 0;
    const resid = [];
    for (let i = 0; i < n; i++) {
      const r = ys[i] - (m * xs[i] + c);
      resid.push(r);
      sse += r * r;
    }
    const r2 = syy ? Math.max(0, 1 - sse / syy) : 1;
    const s2 = n > 2 ? sse / (n - 2) : 0;
    const sm = sxx ? Math.sqrt(s2 / sxx) : 0;
    const sc = Math.sqrt(s2 * (1 / n + (mx * mx) / (sxx || 1)));
    const rmse = Math.sqrt(sse / n);
    return { m, c, r2, sm, sc, rmse, resid, mx, my };
  }

  function poly2Reg(xs, ys) {
    const n = xs.length;
    if (n < 3) return null;
    let s0 = n, s1 = 0, s2 = 0, s3 = 0, s4 = 0, sy = 0, sxy = 0, sx2y = 0;
    for (let i = 0; i < n; i++) {
      const x = xs[i], y = ys[i], x2 = x * x;
      s1 += x; s2 += x2; s3 += x2 * x; s4 += x2 * x2;
      sy += y; sxy += x * y; sx2y += x2 * y;
    }
    // Gaussian elimination for 3x3
    const A = [
      [s0, s1, s2, sy],
      [s1, s2, s3, sxy],
      [s2, s3, s4, sx2y]
    ];
    for (let i = 0; i < 3; i++) {
      let maxR = i;
      for (let k = i + 1; k < 3; k++) if (Math.abs(A[k][i]) > Math.abs(A[maxR][i])) maxR = k;
      [A[i], A[maxR]] = [A[maxR], A[i]];
      const piv = A[i][i] || 1e-12;
      for (let j = i; j < 4; j++) A[i][j] /= piv;
      for (let k = 0; k < 3; k++) {
        if (k === i) continue;
        const f = A[k][i];
        for (let j = i; j < 4; j++) A[k][j] -= f * A[i][j];
      }
    }
    const [a0, a1, a2] = [A[0][3], A[1][3], A[2][3]];
    const my = sy / n;
    let sse = 0, syy = 0;
    const resid = [];
    for (let i = 0; i < n; i++) {
      const yh = a0 + a1 * xs[i] + a2 * xs[i] * xs[i];
      const r = ys[i] - yh;
      resid.push(r);
      sse += r * r;
      syy += (ys[i] - my) ** 2;
    }
    return { a0, a1, a2, r2: syy ? Math.max(0, 1 - sse / syy) : 1, rmse: Math.sqrt(sse / n), resid };
  }

  function makeSvgLineChart(points, opts = {}) {
    const W = 560, H = 250, pL = 52, pR = 20, pT = 22, pB = 38;
    const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
    const xMin = Math.min(...xs), xMax = Math.max(...xs);
    const yMin = Math.min(...ys), yMax = Math.max(...ys);
    const xr = (xMax - xMin) || 1, yr = (yMax - yMin) || 1;
    const sx = (x) => pL + ((x - xMin) / xr) * (W - pL - pR);
    const sy = (y) => pT + (1 - (y - yMin) / yr) * (H - pT - pB);
    const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join(' ');
    const accent = opts.color || '#0B63CE';
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <line x1="${pL}" y1="${H - pB}" x2="${W - pR}" y2="${H - pB}" stroke="currentColor" stroke-opacity="0.28"/>
      <line x1="${pL}" y1="${pT}" x2="${pL}" y2="${H - pB}" stroke="currentColor" stroke-opacity="0.28"/>
      <path d="${d}" fill="none" stroke="${accent}" stroke-width="2.2" stroke-linejoin="round"/>
      ${opts.title ? `<text x="${W / 2}" y="15" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${opts.title}</text>` : ''}
      <text x="${(pL + W - pR) / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.72">${opts.xLbl || 'x'}</text>
      <text x="14" y="${(pT + H - pB) / 2}" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.72" transform="rotate(-90 14 ${(pT + H - pB) / 2})">${opts.yLbl || 'y'}</text>
    </svg>`;
  }

  /* Instant deterministic in-browser runner for each IB code preset */
  function runInstantDemo(presetKey, params = {}) {
    if (presetKey === 'regression') {
      const xs = [0.20, 0.35, 0.50, 0.65, 0.80, 0.95];
      const ys = [0.82, 1.43, 2.02, 2.61, 3.24, 3.85];
      const reg = linearReg(xs, ys);
      const g = (4 * Math.PI * Math.PI) / reg.m;
      const pts = xs.map((x, i) => ({ x, y: ys[i] }));
      const linePts = [{ x: 0.15, y: reg.m * 0.15 + reg.c }, { x: 1.0, y: reg.m * 1.0 + reg.c }];
      const svg = renderScatterSimple(pts, linePts, 'L (m)', 'T² (s²)', 'Linear Fit: T² = mL + c');
      return {
        text: `Slope m = ${reg.m.toFixed(4)} ± ${reg.sm.toFixed(4)} s²/m\nIntercept c = ${reg.c.toFixed(4)} ± ${reg.sc.toFixed(4)} s²\nR² = ${reg.r2.toFixed(5)}   RMSE = ${reg.rmse.toFixed(4)}\nEstimated g = 4π²/m = ${g.toFixed(3)} m/s²`,
        svg
      };
    }
    if (presetKey === 'chisquare') {
      // Observed [[18,6],[9,15]]
      const obs = [[18, 6], [9, 15]];
      const rSum = [24, 24], cSum = [27, 21], total = 48;
      let chi2 = 0;
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        const exp = (rSum[i] * cSum[j]) / total;
        chi2 += ((obs[i][j] - exp) ** 2) / exp;
      }
      const ctrl = [292, 305, 288, 312, 298, 301, 295, 310];
      const trt = [268, 274, 261, 279, 266, 272, 264, 275];
      const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
      const vari = (a) => { const m = mean(a); return a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1); };
      const t = (mean(ctrl) - mean(trt)) / Math.sqrt(vari(ctrl) / ctrl.length + vari(trt) / trt.length);
      const svg = `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg">
        <text x="280" y="20" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Group Mean Reaction Time (ms)</text>
        <rect x="135" y="55" width="90" height="125" rx="8" fill="#0B63CE" fill-opacity="0.82"/>
        <text x="180" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${mean(ctrl).toFixed(1)} ms</text>
        <text x="180" y="200" text-anchor="middle" font-size="11.5" fill="currentColor">Control (n=8)</text>
        <rect x="335" y="72" width="90" height="108" rx="8" fill="#059669" fill-opacity="0.82"/>
        <text x="380" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${mean(trt).toFixed(1)} ms</text>
        <text x="380" y="200" text-anchor="middle" font-size="11.5" fill="currentColor">Caffeine (n=8)</text>
        <line x1="80" y1="180" x2="480" y2="180" stroke="currentColor" stroke-opacity="0.3"/>
      </svg>`;
      return {
        text: `Chi-Squared Independence: χ² = ${chi2.toFixed(4)}, df = 1 (p ≈ 0.0089 < 0.01)\nWelch Two-Sample t-Test: t = ${t.toFixed(4)} (Control ${mean(ctrl).toFixed(1)} ms vs Caffeine ${mean(trt).toFixed(1)} ms)\nEffect: Significant difference at α = 0.01`,
        svg
      };
    }
    if (presetKey === 'ode') {
      const g = 9.81, L = 0.50, b = Number(params.damping ?? 0.32), dt = 0.02, steps = 500;
      let th = 0.85, om = 0.0;
      const deriv = (a, w) => [w, -b * w - (g / L) * Math.sin(a)];
      const pts = [];
      for (let i = 0; i < steps; i++) {
        pts.push({ x: i * dt, y: th });
        const [k1t, k1o] = deriv(th, om);
        const [k2t, k2o] = deriv(th + 0.5 * dt * k1t, om + 0.5 * dt * k1o);
        const [k3t, k3o] = deriv(th + 0.5 * dt * k2t, om + 0.5 * dt * k2o);
        const [k4t, k4o] = deriv(th + dt * k3t, om + dt * k3o);
        th += (dt / 6) * (k1t + 2 * k2t + 2 * k3t + k4t);
        om += (dt / 6) * (k1o + 2 * k2o + 2 * k3o + k4o);
      }
      return {
        text: `RK4 Damped Pendulum (g=9.81, L=0.50m, b=${b.toFixed(2)}, dt=0.02s)\nFinal t = ${pts[pts.length - 1].x.toFixed(2)} s, θ = ${pts[pts.length - 1].y.toFixed(4)} rad\nInitial amplitude θ₀ = 0.850 rad → decayed by ${((1 - Math.abs(pts[pts.length - 1].y) / 0.85) * 100).toFixed(1)}%`,
        svg: makeSvgLineChart(pts.filter((_, i) => i % 2 === 0), { title: `Damped Pendulum θ(t) — RK4 (b=${b.toFixed(2)})`, xLbl: 'Time t (s)', yLbl: 'Angle θ (rad)', color: '#6D28D9' })
      };
    }
    if (presetKey === 'montecarlo') {
      // Box-Muller deterministic seeded PRNG
      let seed = 42;
      const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
      const N = Math.max(500, Math.min(10000, Math.round(Number(params.samples ?? 4000))));
      const samples = [];
      for (let i = 0; i < N; i++) {
        const u1 = Math.max(1e-7, rand()), u2 = rand();
        samples.push(120 + 18 * Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2));
      }
      const mean = samples.reduce((a, b) => a + b, 0) / N;
      const sd = Math.sqrt(samples.reduce((s, v) => s + (v - mean) ** 2, 0) / N);
      const cap = Number(params.capacity ?? 140);
      const overflow = samples.filter((v) => v > cap).length / N;
      const sorted = samples.slice().sort((a, b) => a - b);
      const p95 = sorted[Math.floor(0.95 * N)];
      const bins = new Array(16).fill(0);
      samples.forEach((v) => { const bi = Math.max(0, Math.min(15, Math.floor((v - 60) / 8))); bins[bi]++; });
      const maxB = Math.max(...bins);
      const bars = bins.map((c, i) => {
        const h = (c / maxB) * 145;
        const fill = 60 + i * 8 >= cap ? '#DC2626' : '#0B63CE';
        return `<rect x="${48 + i * 30}" y="${178 - h}" width="24" height="${h}" rx="3" fill="${fill}" fill-opacity="0.82"/>`;
      }).join('');
      const svg = `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg">
        <text x="280" y="20" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Monte Carlo Demand Histogram (Red: Overflow &gt; ${cap})</text>
        ${bars}
        <line x1="40" y1="178" x2="532" y2="178" stroke="currentColor" stroke-opacity="0.3"/>
        <text x="280" y="202" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.72">Daily Demand (units)</text>
      </svg>`;
      return {
        text: `Simulations N = ${N}\nSample Mean = ${mean.toFixed(2)}, SD = ${sd.toFixed(2)}\nOverflow P(X > ${cap}) = ${(overflow * 100).toFixed(2)}%\n95th Percentile Capacity Needed = ${p95.toFixed(1)} units`,
        svg
      };
    }
    if (presetKey === 'anova') {
      const g1 = [12, 15, 14, 13, 16, 14];
      const g2 = [28, 31, 29, 27, 32, 30];
      const g3 = [54, 58, 52, 56, 55, 59];
      const groups = [g1, g2, g3];
      const all = g1.concat(g2, g3);
      const gm = all.reduce((a, b) => a + b, 0) / all.length;
      const ssBetween = groups.reduce((s, g) => {
        const m = g.reduce((a, b) => a + b, 0) / g.length;
        return s + g.length * (m - gm) ** 2;
      }, 0);
      const ssWithin = groups.reduce((s, g) => {
        const m = g.reduce((a, b) => a + b, 0) / g.length;
        return s + g.reduce((a, v) => a + (v - m) ** 2, 0);
      }, 0);
      const dfB = groups.length - 1, dfW = all.length - groups.length;
      const msB = ssBetween / dfB, msW = ssWithin / dfW;
      const F = msB / Math.max(1e-9, msW);
      const eta2 = ssBetween / Math.max(1e-9, ssBetween + ssWithin);
      const svg = `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg">
        <text x="280" y="20" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Group Means — One-Way ANOVA (η² = ${eta2.toFixed(3)})</text>
        <rect x="95" y="138" width="76" height="42" rx="7" fill="#0B63CE" fill-opacity="0.82"/>
        <text x="133" y="131" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">14.0</text>
        <text x="133" y="200" text-anchor="middle" font-size="11" fill="currentColor">0.0 M</text>
        <rect x="242" y="102" width="76" height="78" rx="7" fill="#6D28D9" fill-opacity="0.82"/>
        <text x="280" y="95" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">29.5</text>
        <text x="280" y="200" text-anchor="middle" font-size="11" fill="currentColor">0.4 M</text>
        <rect x="389" y="42" width="76" height="138" rx="7" fill="#059669" fill-opacity="0.82"/>
        <text x="427" y="35" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">55.7</text>
        <text x="427" y="200" text-anchor="middle" font-size="11" fill="currentColor">0.8 M</text>
        <line x1="60" y1="180" x2="500" y2="180" stroke="currentColor" stroke-opacity="0.3"/>
      </svg>`;
      return {
        text: `One-Way ANOVA (k=3, N=18)\nSS_between = ${ssBetween.toFixed(2)} (df=${dfB}), SS_within = ${ssWithin.toFixed(2)} (df=${dfW})\nF = ${F.toFixed(3)}   (p < 1e-10, reject H₀)\nEffect size η² = ${eta2.toFixed(4)} (large effect)`,
        svg
      };
    }
    if (presetKey === 'sir') {
      const N = 1000, beta = Number(params.beta ?? 0.34), gamma = Number(params.gamma ?? 0.12);
      let S = 990, I = 10, R = 0, dt = 0.25, peakI = 10, peakT = 0;
      const ptsI = [];
      for (let step = 0; step < 320; step++) {
        const t = step * dt;
        if (step % 2 === 0) ptsI.push({ x: t, y: I });
        if (I > peakI) { peakI = I; peakT = t; }
        const dS = -beta * S * I / N;
        const dI = beta * S * I / N - gamma * I;
        const dR = gamma * I;
        S += dS * dt; I += dI * dt; R += dR * dt;
      }
      const r0 = beta / Math.max(1e-4, gamma);
      const herd = Math.max(0, (1 - 1 / r0) * 100);
      return {
        text: `SIR Model (N=1000, β=${beta.toFixed(2)}, γ=${gamma.toFixed(2)})\nBasic Reproduction Number R₀ = ${r0.toFixed(2)}\nHerd Immunity Threshold = ${herd.toFixed(1)}%\nPeak Infected = ${peakI.toFixed(0)} at t = ${peakT.toFixed(1)} days`,
        svg: makeSvgLineChart(ptsI, { title: `SIR Infected I(t) — R₀ = ${r0.toFixed(2)}`, xLbl: 'Days', yLbl: 'Infected', color: '#DC2626' })
      };
    }
    if (presetKey === 'pca') {
      const X = [[2.1, 3.0], [3.5, 4.4], [4.0, 4.8], [5.1, 6.2], [6.2, 7.0], [7.1, 8.1]];
      const mx = X.reduce((s, p) => s + p[0], 0) / X.length;
      const my = X.reduce((s, p) => s + p[1], 0) / X.length;
      const sx = Math.sqrt(X.reduce((s, p) => s + (p[0] - mx) ** 2, 0) / (X.length - 1));
      const sy = Math.sqrt(X.reduce((s, p) => s + (p[1] - my) ** 2, 0) / (X.length - 1));
      const Z = X.map((p) => [(p[0] - mx) / sx, (p[1] - my) / sy]);
      const r = Z.reduce((s, p) => s + p[0] * p[1], 0) / (Z.length - 1);
      const pc1 = (1 + Math.abs(r)) / 2;
      const pc2 = 1 - pc1;
      const pts = Z.map((p) => ({ x: p[0], y: p[1] }));
      const linePts = [{ x: -1.6, y: -1.6 }, { x: 1.6, y: 1.6 }];
      return {
        text: `Standardized PCA (2 features, n=6)\nCorrelation r = ${r.toFixed(4)}\nPC1 Explained Variance = ${(pc1 * 100).toFixed(2)}%\nPC2 Explained Variance = ${(pc2 * 100).toFixed(2)}%`,
        svg: renderScatterSimple(pts, linePts, 'Z₁ (standardized)', 'Z₂ (standardized)', 'PCA First Principal Axis')
      };
    }
    if (presetKey === 'fourier') {
      const N = Math.max(1, Math.min(15, Math.round(Number(params.harmonics ?? 7))));
      const pts = [];
      let sqErr = 0;
      const steps = 160;
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * 2 * Math.PI;
        const target = (x / Math.PI) - 1.0;
        let approx = 0;
        for (let n = 1; n <= N; n++) approx += -(2 / (n * Math.PI)) * Math.sin(n * x);
        sqErr += (target - approx) ** 2;
        pts.push({ x, y: approx });
      }
      const nrmse = Math.sqrt(sqErr / (steps + 1)) / 2.0;
      return {
        text: `Fourier Harmonic Approximation (Sawtooth Target)\nHarmonics N = ${N}\nReconstruction NRMSE = ${nrmse.toFixed(4)}\nNote: Gibbs overshoot concentrates near discontinuities (x = 0, 2π).`,
        svg: makeSvgLineChart(pts, { title: `Fourier Partial Sum (N = ${N}) — NRMSE = ${nrmse.toFixed(3)}`, xLbl: 'Phase x (rad)', yLbl: 'f_N(x)', color: '#C4492D' })
      };
    }
    if (presetKey === 'did') {
      const ctrlPre = 100.0, ctrlPost = 102.4;
      const trtPre = 98.5, trtPost = 104.8;
      const ctrlDiff = ctrlPost - ctrlPre;
      const trtDiff = trtPost - trtPre;
      const did = trtDiff - ctrlDiff;
      const counterfactual = trtPre + ctrlDiff;
      const svg = `<svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg">
        <text x="280" y="20" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Difference-in-Differences (Net Effect = ${did >= 0 ? '+' : ''}${did.toFixed(2)})</text>
        <line x1="120" y1="185" x2="460" y2="185" stroke="currentColor" stroke-opacity="0.28"/>
        <line x1="120" y1="42" x2="120" y2="185" stroke="currentColor" stroke-opacity="0.28"/>
        <line x1="290" y1="42" x2="290" y2="185" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4 4"/>
        <text x="200" y="205" text-anchor="middle" font-size="11" fill="currentColor">Pre-Policy</text>
        <text x="380" y="205" text-anchor="middle" font-size="11" fill="currentColor">Post-Policy</text>
        <line x1="200" y1="138" x2="380" y2="108" stroke="#234B6E" stroke-width="2.5"/>
        <line x1="200" y1="158" x2="380" y2="128" stroke="#C4492D" stroke-width="1.8" stroke-dasharray="5 4" stroke-opacity="0.65"/>
        <line x1="200" y1="158" x2="380" y2="78" stroke="#C4492D" stroke-width="2.8"/>
        <circle cx="200" cy="138" r="5" fill="#234B6E"/><circle cx="380" cy="108" r="5" fill="#234B6E"/>
        <circle cx="200" cy="158" r="5" fill="#C4492D"/><circle cx="380" cy="78" r="5" fill="#C4492D"/>
        <text x="390" y="81" font-size="11" font-weight="700" fill="#C4492D">Treated (${trtPost.toFixed(1)})</text>
        <text x="390" y="112" font-size="11" font-weight="700" fill="#234B6E">Control (${ctrlPost.toFixed(1)})</text>
        <text x="390" y="132" font-size="10.5" fill="currentColor" opacity="0.72">Counterfactual (${counterfactual.toFixed(1)})</text>
      </svg>`;
      return {
        text: `Difference-in-Differences (DiD) Policy Estimate\nControl group: ${ctrlPre.toFixed(1)} → ${ctrlPost.toFixed(1)} (${ctrlDiff >= 0 ? '+' : ''}${ctrlDiff.toFixed(2)})\nTreated group: ${trtPre.toFixed(1)} → ${trtPost.toFixed(1)} (${trtDiff >= 0 ? '+' : ''}${trtDiff.toFixed(2)})\nParallel-trend counterfactual: ${counterfactual.toFixed(2)}\nNet DiD Effect δ = ${did >= 0 ? '+' : ''}${did.toFixed(2)}`,
        svg
      };
    }
    // econ log-log
    const P = [10, 12, 14, 16, 18, 20, 22];
    const Q = [195, 168, 142, 125, 111, 99, 89];
    const reg = linearReg(P.map(Math.log), Q.map(Math.log));
    const pts = P.map((p, i) => ({ x: Math.log(p), y: Math.log(Q[i]) }));
    const linePts = [{ x: Math.log(9.5), y: reg.m * Math.log(9.5) + reg.c }, { x: Math.log(23), y: reg.m * Math.log(23) + reg.c }];
    return {
      text: `Log-Log Demand: ln(Q) = ${reg.c.toFixed(3)} + (${reg.m.toFixed(3)}) ln(P)\nR² = ${reg.r2.toFixed(5)}\nEstimated Price Elasticity |PED| = ${Math.abs(reg.m).toFixed(3)} (${Math.abs(reg.m) > 1 ? 'Elastic' : 'Inelastic'})`,
      svg: renderScatterSimple(pts, linePts, 'ln(Price)', 'ln(Quantity)', 'Log-Log Demand Regression')
    };
  }

  function renderScatterSimple(pts, linePts, xLbl, yLbl, title) {
    const W = 560, H = 230, pL = 52, pR = 20, pT = 26, pB = 38;
    const allX = pts.map((p) => p.x).concat(linePts.map((p) => p.x));
    const allY = pts.map((p) => p.y).concat(linePts.map((p) => p.y));
    const xMin = Math.min(...allX), xMax = Math.max(...allX);
    const yMin = Math.min(...allY), yMax = Math.max(...allY);
    const sx = (x) => pL + ((x - xMin) / ((xMax - xMin) || 1)) * (W - pL - pR);
    const sy = (y) => pT + (1 - (y - yMin) / ((yMax - yMin) || 1)) * (H - pT - pB);
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <line x1="${pL}" y1="${H - pB}" x2="${W - pR}" y2="${H - pB}" stroke="currentColor" stroke-opacity="0.28"/>
      <line x1="${pL}" y1="${pT}" x2="${pL}" y2="${H - pB}" stroke="currentColor" stroke-opacity="0.28"/>
      <line x1="${sx(linePts[0].x)}" y1="${sy(linePts[0].y)}" x2="${sx(linePts[1].x)}" y2="${sy(linePts[1].y)}" stroke="#0B63CE" stroke-width="2.2"/>
      ${pts.map((p) => `<circle cx="${sx(p.x).toFixed(1)}" cy="${sy(p.y).toFixed(1)}" r="4.5" fill="#0B63CE"/>`).join('')}
      <text x="${W / 2}" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${title}</text>
      <text x="${(pL + W - pR) / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.72">${xLbl}</text>
      <text x="14" y="${(pT + H - pB) / 2}" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.72" transform="rotate(-90 14 ${(pT + H - pB) / 2})">${yLbl}</text>
    </svg>`;
  }

  /* ---------------- Error-Bar Scientific Plotter ---------------- */
  function parseCsvRows(raw) {
    return String(raw || '').split(/\n/).map((l) => l.trim()).filter(Boolean).map((line) => {
      const nums = line.split(/[,\s;]+/).map(Number);
      if (nums.length < 2 || Number.isNaN(nums[0]) || Number.isNaN(nums[1])) return null;
      return { x: nums[0], y: nums[1], dx: Math.max(0, nums[2] || 0), dy: Math.max(0, nums[3] || 0) };
    }).filter(Boolean);
  }

  function renderSciPlot(rows, fitType, showMinMax, showResid, xLbl, yLbl) {
    if (rows.length < 2) return { svg: '', stats: {}, pgf: '', typst: '' };
    const xs = rows.map((r) => r.x), ys = rows.map((r) => r.y);
    const W = 600, mainH = showResid ? 260 : 340, residH = showResid ? 96 : 0;
    const H = mainH + residH;
    const pL = 62, pR = 24, pT = 26, pB = 42;
    const xMinRaw = Math.min(...rows.map((r) => r.x - r.dx)), xMaxRaw = Math.max(...rows.map((r) => r.x + r.dx));
    const yMinRaw = Math.min(...rows.map((r) => r.y - r.dy)), yMaxRaw = Math.max(...rows.map((r) => r.y + r.dy));
    const xPad = (xMaxRaw - xMinRaw || 1) * 0.1;
    const yPad = (yMaxRaw - yMinRaw || 1) * 0.14;
    const xMin = xMinRaw - xPad, xMax = xMaxRaw + xPad;
    const yMin = yMinRaw - yPad, yMax = yMaxRaw + yPad;
    const sx = (x) => pL + ((x - xMin) / (xMax - xMin)) * (W - pL - pR);
    const sy = (y) => pT + (1 - (y - yMin) / (yMax - yMin)) * (mainH - pT - pB);

    let fitPath = '', minMaxSvg = '', resid = [], stats = {};
    const lin = linearReg(xs, ys);
    if (fitType === 'quadratic' && rows.length >= 3) {
      const q = poly2Reg(xs, ys);
      const pts = [];
      for (let i = 0; i <= 60; i++) {
        const x = xMin + (i / 60) * (xMax - xMin);
        pts.push(`${i === 0 ? 'M' : 'L'}${sx(x).toFixed(1)},${sy(q.a0 + q.a1 * x + q.a2 * x * x).toFixed(1)}`);
      }
      fitPath = `<path d="${pts.join(' ')}" fill="none" stroke="#0B63CE" stroke-width="2.2"/>`;
      resid = q.resid;
      stats = { eq: `y = ${q.a2.toFixed(3)}x² + ${q.a1.toFixed(3)}x + ${q.a0.toFixed(3)}`, r2: q.r2.toFixed(5), rmse: q.rmse.toFixed(4) };
    } else if (fitType === 'exp' && ys.every((v) => v > 0)) {
      const lreg = linearReg(xs, ys.map(Math.log));
      const A = Math.exp(lreg.c), B = lreg.m;
      const pts = [];
      for (let i = 0; i <= 60; i++) {
        const x = xMin + (i / 60) * (xMax - xMin);
        pts.push(`${i === 0 ? 'M' : 'L'}${sx(x).toFixed(1)},${sy(A * Math.exp(B * x)).toFixed(1)}`);
      }
      fitPath = `<path d="${pts.join(' ')}" fill="none" stroke="#0B63CE" stroke-width="2.2"/>`;
      resid = rows.map((r) => r.y - A * Math.exp(B * r.x));
      stats = { eq: `y = ${A.toFixed(3)} · e^(${B.toFixed(3)}x)`, r2: lreg.r2.toFixed(5), rmse: lreg.rmse.toFixed(4) };
    } else if (fitType === 'power' && xs.every((v) => v > 0) && ys.every((v) => v > 0)) {
      const lreg = linearReg(xs.map(Math.log), ys.map(Math.log));
      const A = Math.exp(lreg.c), B = lreg.m;
      const pts = [];
      for (let i = 0; i <= 60; i++) {
        const x = Math.max(1e-4, xMin + (i / 60) * (xMax - xMin));
        pts.push(`${i === 0 ? 'M' : 'L'}${sx(x).toFixed(1)},${sy(A * Math.pow(x, B)).toFixed(1)}`);
      }
      fitPath = `<path d="${pts.join(' ')}" fill="none" stroke="#0B63CE" stroke-width="2.2"/>`;
      resid = rows.map((r) => r.y - A * Math.pow(r.x, B));
      stats = { eq: `y = ${A.toFixed(3)} · x^(${B.toFixed(3)})`, r2: lreg.r2.toFixed(5), rmse: lreg.rmse.toFixed(4) };
    } else if (fitType === 'log' && xs.every((v) => v > 0)) {
      const lreg = linearReg(xs.map(Math.log), ys);
      const pts = [];
      for (let i = 0; i <= 60; i++) {
        const x = Math.max(1e-4, xMin + (i / 60) * (xMax - xMin));
        pts.push(`${i === 0 ? 'M' : 'L'}${sx(x).toFixed(1)},${sy(lreg.m * Math.log(x) + lreg.c).toFixed(1)}`);
      }
      fitPath = `<path d="${pts.join(' ')}" fill="none" stroke="#0B63CE" stroke-width="2.2"/>`;
      resid = lreg.resid;
      stats = { eq: `y = ${lreg.m.toFixed(3)} ln(x) + ${lreg.c.toFixed(3)}`, r2: lreg.r2.toFixed(5), rmse: lreg.rmse.toFixed(4) };
    } else {
      // Linear (default) + IB Max/Min Gradient Lines from endpoint error bars
      fitPath = `<line x1="${sx(xMin).toFixed(1)}" y1="${sy(lin.m * xMin + lin.c).toFixed(1)}" x2="${sx(xMax).toFixed(1)}" y2="${sy(lin.m * xMax + lin.c).toFixed(1)}" stroke="#0B63CE" stroke-width="2.2"/>`;
      resid = lin.resid;
      const sorted = rows.slice().sort((a, b) => a.x - b.x);
      const first = sorted[0], last = sorted[sorted.length - 1];
      const mMax = ((last.y + last.dy) - (first.y - first.dy)) / Math.max(1e-6, (last.x - last.dx) - (first.x + first.dx));
      const cMax = (first.y - first.dy) - mMax * (first.x + first.dx);
      const mMin = ((last.y - last.dy) - (first.y + first.dy)) / Math.max(1e-6, (last.x + last.dx) - (first.x - first.dx));
      const cMin = (first.y + first.dy) - mMin * (first.x - first.dx);
      const dm = Math.abs(mMax - mMin) / 2;
      const dc = Math.abs(cMax - cMin) / 2;
      if (showMinMax) {
        minMaxSvg = `
          <line x1="${sx(xMin).toFixed(1)}" y1="${sy(mMax * xMin + cMax).toFixed(1)}" x2="${sx(xMax).toFixed(1)}" y2="${sy(mMax * xMax + cMax).toFixed(1)}" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="5 4"/>
          <line x1="${sx(xMin).toFixed(1)}" y1="${sy(mMin * xMin + cMin).toFixed(1)}" x2="${sx(xMax).toFixed(1)}" y2="${sy(mMin * xMax + cMin).toFixed(1)}" stroke="#059669" stroke-width="1.4" stroke-dasharray="5 4"/>`;
      }
      stats = {
        eq: `y = (${lin.m.toFixed(3)} ± ${dm.toFixed(3)})x + (${lin.c.toFixed(3)} ± ${dc.toFixed(3)})`,
        r2: lin.r2.toFixed(5),
        rmse: lin.rmse.toFixed(4),
        mMax: mMax.toFixed(3), mMin: mMin.toFixed(3), dm: dm.toFixed(3), dc: dc.toFixed(3)
      };
    }

    // Grid & ticks
    let gridSvg = '';
    for (let i = 0; i <= 4; i++) {
      const gx = xMin + (i / 4) * (xMax - xMin);
      const gy = yMin + (i / 4) * (yMax - yMin);
      gridSvg += `<line x1="${sx(gx).toFixed(1)}" y1="${pT}" x2="${sx(gx).toFixed(1)}" y2="${mainH - pB}" stroke="currentColor" stroke-opacity="0.08"/>`;
      gridSvg += `<text x="${sx(gx).toFixed(1)}" y="${mainH - pB + 15}" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.68">${gx.toFixed(2)}</text>`;
      gridSvg += `<line x1="${pL}" y1="${sy(gy).toFixed(1)}" x2="${W - pR}" y2="${sy(gy).toFixed(1)}" stroke="currentColor" stroke-opacity="0.08"/>`;
      gridSvg += `<text x="${pL - 7}" y="${(sy(gy) + 3.5).toFixed(1)}" text-anchor="end" font-size="10.5" fill="currentColor" opacity="0.68">${gy.toFixed(2)}</text>`;
    }

    const errSvg = rows.map((r) => {
      const cx = sx(r.x), cy = sy(r.y);
      const x1 = sx(r.x - r.dx), x2 = sx(r.x + r.dx);
      const y1 = sy(r.y - r.dy), y2 = sy(r.y + r.dy);
      return `<g stroke="#14171F" stroke-opacity="0.6" stroke-width="1.2">
        ${r.dy > 0 ? `<line x1="${cx}" y1="${y1}" x2="${cx}" y2="${y2}"/><line x1="${cx - 4}" y1="${y1}" x2="${cx + 4}" y2="${y1}"/><line x1="${cx - 4}" y1="${y2}" x2="${cx + 4}" y2="${y2}"/>` : ''}
        ${r.dx > 0 ? `<line x1="${x1}" y1="${cy}" x2="${x2}" y2="${cy}"/><line x1="${x1}" y1="${cy - 4}" x2="${x1}" y2="${cy + 4}"/><line x1="${x2}" y1="${cy - 4}" x2="${x2}" y2="${cy + 4}"/>` : ''}
      </g><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4" fill="#0B63CE" stroke="#FFFFFF" stroke-width="1.3"/>`;
    }).join('');

    let residSvg = '';
    if (showResid) {
      const rTop = mainH + 8, rBot = H - 16, rMid = (rTop + rBot) / 2;
      const maxR = Math.max(1e-6, ...resid.map(Math.abs));
      residSvg = `<line x1="${pL}" y1="${rMid}" x2="${W - pR}" y2="${rMid}" stroke="currentColor" stroke-opacity="0.35" stroke-dasharray="3 3"/>
        <text x="${pL - 7}" y="${rMid + 3}" text-anchor="end" font-size="9.5" fill="currentColor" opacity="0.6">0</text>
        <text x="16" y="${rMid + 3}" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.6" transform="rotate(-90 16 ${rMid})">Resid</text>` +
        rows.map((r, i) => {
          const ry = rMid - (resid[i] / maxR) * ((rBot - rTop) / 2 - 4);
          return `<line x1="${sx(r.x)}" y1="${rMid}" x2="${sx(r.x)}" y2="${ry}" stroke="#6D28D9" stroke-opacity="0.5"/><circle cx="${sx(r.x)}" cy="${ry}" r="3" fill="#6D28D9"/>`;
        }).join('');
    }

    const svg = `<svg id="ib-plot-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="background:transparent;">
      ${gridSvg}
      <line x1="${pL}" y1="${mainH - pB}" x2="${W - pR}" y2="${mainH - pB}" stroke="currentColor" stroke-opacity="0.45"/>
      <line x1="${pL}" y1="${pT}" x2="${pL}" y2="${mainH - pB}" stroke="currentColor" stroke-opacity="0.45"/>
      ${minMaxSvg}
      ${fitPath}
      ${errSvg}
      <text x="${(pL + W - pR) / 2}" y="${mainH - 8}" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">${xLbl}</text>
      <text x="16" y="${(pT + mainH - pB) / 2}" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor" transform="rotate(-90 16 ${(pT + mainH - pB) / 2})">${yLbl}</text>
      ${residSvg}
    </svg>`;

    const pgfCoords = rows.map((r) => `  (${r.x}, ${r.y}) +- (${r.dx}, ${r.dy})`).join('\n');
    const pgf = `\\begin{tikzpicture}\n\\begin{axis}[xlabel={${xLbl}}, ylabel={${yLbl}}, grid=both]\n\\addplot+[only marks, error bars/.cd, x dir=both, x explicit, y dir=both, y explicit]\ncoordinates {\n${pgfCoords}\n};\n\\end{axis}\n\\end{tikzpicture}`;
    const typst = `#figure(\n  table(columns: 4, [$x$], [$y$], [$Delta x$], [$Delta y$],\n${rows.map((r) => `    [${r.x}], [${r.y}], [${r.dx}], [${r.dy}],`).join('\n')}\n  ),\n  caption: [${yLbl} vs ${xLbl} — Fit: ${stats.eq || ''}]\n)`;

    return { svg, stats, pgf, typst };
  }

  /* ---------------- LaTeX / Typst Live Preview Renderer ---------------- */
  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderMath(tex, displayMode) {
    if (global.katex && typeof global.katex.renderToString === 'function') {
      try {
        return global.katex.renderToString(tex, { displayMode, throwOnError: false });
      } catch (_) {}
    }
    return `<code>${escapeHtml(tex)}</code>`;
  }

  function renderDocPreview(src, mode) {
    const lines = String(src || '').split('\n');
    const out = [];
    let tableRows = [];
    const flushTable = () => {
      if (!tableRows.length) return;
      const head = tableRows[0].map((c) => `<th>${c}</th>`).join('');
      const body = tableRows.slice(1).map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('');
      out.push(`<table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`);
      tableRows = [];
    };

    const inlineFormat = (s) => {
      let h = escapeHtml(s);
      h = h.replace(/\$([^$]+)\$/g, (_, m) => renderMath(m.trim(), false));
      h = h.replace(/\\textbf\{([^}]+)\}/g, '<strong>$1</strong>');
      h = h.replace(/\*([^*]+)\*/g, '<strong>$1</strong>');
      return h;
    };

    for (const raw of lines) {
      const line = raw.trim();
      if (!line) { flushTable(); continue; }
      if (line.startsWith('|') && line.endsWith('|')) {
        const cells = line.slice(1, -1).split('|').map((c) => inlineFormat(c.trim()));
        tableRows.push(cells);
        continue;
      }
      flushTable();
      if (mode === 'latex') {
        const sec = line.match(/^\\section\*?\{([^}]+)\}/);
        if (sec) { out.push(`<h2>${escapeHtml(sec[1])}</h2>`); continue; }
        const disp = line.match(/^\$\$(.+)\$\$$/);
        if (disp) { out.push(`<div class="math-block">${renderMath(disp[1].trim(), true)}</div>`); continue; }
      } else {
        const h1 = line.match(/^=\s+(.+)$/);
        if (h1) { out.push(`<h2>${escapeHtml(h1[1])}</h2>`); continue; }
        const disp = line.match(/^\$\s+(.+)\s+\$$/);
        if (disp) { out.push(`<div class="math-block">${renderMath(disp[1].trim(), true)}</div>`); continue; }
      }
      out.push(`<p>${inlineFormat(line)}</p>`);
    }
    flushTable();
    return out.join('\n');
  }

  /* Optional Pyodide WASM loader */
  let _pyodidePromise = null;
  async function runPyodide(code) {
    if (!global.loadPyodide) {
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
        s.onload = resolve;
        s.onerror = () => reject(new Error('Pyodide CDN unreachable — use Instant Demo mode offline.'));
        document.head.appendChild(s);
      });
    }
    if (!_pyodidePromise) {
      _pyodidePromise = global.loadPyodide().then(async (py) => {
        await py.loadPackage(['numpy', 'scipy']).catch(() => {});
        return py;
      });
    }
    const py = await _pyodidePromise;
    let out = '';
    py.setStdout({ batched: (msg) => { out += msg + '\n'; } });
    await py.runPythonAsync(code);
    return out.trim() || '(Executed successfully, no stdout)';
  }

  function transformPlotRows(rows, kind) {
    if (!rows || !rows.length || kind === 'raw') return { rows, xSuffix: '', ySuffix: '' };
    if (kind === 'lny_x') {
      return {
        rows: rows.filter((r) => r.y > 0).map((r) => ({ x: r.x, y: Math.log(r.y), dx: r.dx, dy: r.dy / r.y })),
        xSuffix: '', ySuffix: 'ln('
      };
    }
    if (kind === 'lny_lnx') {
      return {
        rows: rows.filter((r) => r.x > 0 && r.y > 0).map((r) => ({ x: Math.log(r.x), y: Math.log(r.y), dx: r.dx / r.x, dy: r.dy / r.y })),
        xSuffix: 'ln(', ySuffix: 'ln('
      };
    }
    if (kind === 'y_invx') {
      return {
        rows: rows.filter((r) => Math.abs(r.x) > 1e-9).map((r) => ({ x: 1 / r.x, y: r.y, dx: r.dx / (r.x * r.x), dy: r.dy })),
        xSuffix: '1/', ySuffix: ''
      };
    }
    if (kind === 'y2_x') {
      return {
        rows: rows.map((r) => ({ x: r.x, y: r.y * r.y, dx: r.dx, dy: Math.abs(2 * r.y * r.dy) })),
        xSuffix: '', ySuffix: '²'
      };
    }
    return { rows, xSuffix: '', ySuffix: '' };
  }

  function convertDocSyntax(src, fromMode) {
    let out = String(src || '');
    if (fromMode === 'latex') {
      out = out.replace(/^\\section\*?\{([^}]+)\}/gm, '= $1');
      out = out.replace(/^\\subsection\*?\{([^}]+)\}/gm, '== $1');
      out = out.replace(/\\textbf\{([^}]+)\}/g, '*$1*');
      out = out.replace(/\\textit\{([^}]+)\}/g, '_$1_');
      out = out.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1) / ($2)');
      out = out.replace(/\\pm/g, 'plus.minus');
      out = out.replace(/\\cdot/g, 'dot');
      out = out.replace(/\\sum_\{([^}]+)\}\^\{([^}]+)\}/g, 'sum_($1)^($2)');
      out = out.replace(/\\int_\{([^}]+)\}\^\{([^}]+)\}/g, 'integral_($1)^($2)');
      out = out.replace(/\\sqrt\{([^}]+)\}/g, 'sqrt($1)');
      out = out.replace(/\\text\{([^}]+)\}/g, '"$1"');
      out = out.replace(/\$\$([^$]+)\$\$/g, (_, m) => '$ ' + m.trim() + ' $');
      out = out.replace(/\\cite\{([^}]+)\}/g, '@$1');
    } else {
      out = out.replace(/^==\s+(.+)$/gm, '\\subsection{$1}');
      out = out.replace(/^=\s+(.+)$/gm, '\\section{$1}');
      out = out.replace(/\*([^*\n]+)\*/g, '\\textbf{$1}');
      out = out.replace(/plus\.minus/g, '\\pm');
      out = out.replace(/\bdot\b/g, '\\cdot');
      out = out.replace(/sqrt\(([^)]+)\)/g, '\\sqrt{$1}');
      out = out.replace(/^\$\s+(.+)\s+\$/gm, (_, m) => '$$' + m.trim() + '$$');
      out = out.replace(/@([A-Za-z0-9_:-]+)/g, '\\cite{$1}');
    }
    return out;
  }

  function computeUncertainty(op, a, da, b = 0, db = 0, n = 2) {
    a = Number(a) || 0; da = Math.abs(Number(da) || 0);
    b = Number(b) || 0; db = Math.abs(Number(db) || 0);
    n = Number(n) || 1;
    let val = 0, absU = 0, latex = '', typst = '';
    if (op === 'add') {
      val = a + b; absU = Math.hypot(da, db);
      latex = `\\Delta y = \\sqrt{\\Delta a^2 + \\Delta b^2} = ${absU.toPrecision(3)}`;
      typst = `Delta y = sqrt(Delta a^2 + Delta b^2) = ${absU.toPrecision(3)}`;
    } else if (op === 'sub') {
      val = a - b; absU = Math.hypot(da, db);
      latex = `\\Delta y = \\sqrt{\\Delta a^2 + \\Delta b^2} = ${absU.toPrecision(3)}`;
      typst = `Delta y = sqrt(Delta a^2 + Delta b^2) = ${absU.toPrecision(3)}`;
    } else if (op === 'mul') {
      val = a * b;
      const rel = Math.hypot(a ? da / Math.abs(a) : 0, b ? db / Math.abs(b) : 0);
      absU = Math.abs(val) * rel;
      latex = `\\frac{\\Delta y}{|y|} = \\sqrt{\\left(\\frac{\\Delta a}{a}\\right)^2 + \\left(\\frac{\\Delta b}{b}\\right)^2} = ${(rel * 100).toFixed(2)}\\%`;
      typst = `(Delta y) / |y| = sqrt(((Delta a)/a)^2 + ((Delta b)/b)^2) = ${(rel * 100).toFixed(2)}%`;
    } else if (op === 'div') {
      val = b !== 0 ? a / b : 0;
      const rel = Math.hypot(a ? da / Math.abs(a) : 0, b ? db / Math.abs(b) : 0);
      absU = Math.abs(val) * rel;
      latex = `\\frac{\\Delta y}{|y|} = \\sqrt{\\left(\\frac{\\Delta a}{a}\\right)^2 + \\left(\\frac{\\Delta b}{b}\\right)^2} = ${(rel * 100).toFixed(2)}\\%`;
      typst = `(Delta y) / |y| = sqrt(((Delta a)/a)^2 + ((Delta b)/b)^2) = ${(rel * 100).toFixed(2)}%`;
    } else if (op === 'pow') {
      val = Math.pow(a, n);
      absU = Math.abs(n * Math.pow(a, n - 1) * da);
      latex = `\\frac{\\Delta y}{|y|} = |n|\\frac{\\Delta a}{|a|} = ${(a ? Math.abs(n * da / a) * 100 : 0).toFixed(2)}\\%`;
      typst = `(Delta y)/|y| = |n| (Delta a)/|a|`;
    } else if (op === 'ln') {
      val = a > 0 ? Math.log(a) : NaN;
      absU = a > 0 ? da / a : NaN;
      latex = `\\Delta(\\ln a) = \\frac{\\Delta a}{a} = ${Number.isFinite(absU) ? absU.toPrecision(3) : 'N/A'}`;
      typst = `Delta(ln a) = (Delta a) / a`;
    } else if (op === 'exp') {
      val = Math.exp(a);
      absU = Math.abs(val * da);
      latex = `\\Delta(e^a) = e^a \\cdot \\Delta a = ${absU.toPrecision(3)}`;
      typst = `Delta(e^a) = e^a dot Delta a`;
    } else if (op === 'sin') {
      val = Math.sin(a);
      absU = Math.abs(Math.cos(a) * da);
      latex = `\\Delta(\\sin a) = |\\cos a| \\cdot \\Delta a = ${absU.toPrecision(3)}`;
      typst = `Delta(sin a) = |cos a| dot Delta a`;
    }
    const relPct = val !== 0 && Number.isFinite(absU) ? Math.abs(absU / val) * 100 : 0;
    return { val, absU, relPct, latex, typst };
  }

  function parseNums(raw) {
    return String(raw || '').split(/[\s,;\n]+/).map(Number).filter((v) => !Number.isNaN(v) && Number.isFinite(v));
  }

  function descriptiveStats(arr) {
    if (!arr.length) return null;
    const sorted = arr.slice().sort((a, b) => a - b);
    const n = sorted.length;
    const mean = sorted.reduce((s, v) => s + v, 0) / n;
    const median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
    const variance = n > 1 ? sorted.reduce((s, v) => s + (v - mean) ** 2, 0) / (n - 1) : 0;
    const sd = Math.sqrt(variance);
    const sem = sd / Math.sqrt(n);
    const ci95 = 1.96 * sem;
    const q1 = sorted[Math.floor((n - 1) * 0.25)];
    const q3 = sorted[Math.floor((n - 1) * 0.75)];
    const iqr = q3 - q1;
    const outliers = sorted.filter((v) => v < q1 - 1.5 * iqr || v > q3 + 1.5 * iqr);
    return { n, mean, median, sd, sem, ci95, q1, q3, iqr, min: sorted[0], max: sorted[n - 1], outliers };
  }

  function computeQuickStats(rawA, rawB = '') {
    const a = parseNums(rawA);
    const b = parseNums(rawB);
    const sA = descriptiveStats(a);
    const sB = descriptiveStats(b);
    let welch = null;
    if (sA && sB && sA.n >= 2 && sB.n >= 2) {
      const va = sA.sd * sA.sd / sA.n;
      const vb = sB.sd * sB.sd / sB.n;
      const se = Math.sqrt(va + vb);
      const t = se > 0 ? (sA.mean - sB.mean) / se : 0;
      const df = (va + vb) ** 2 / Math.max(1e-12, (va * va) / (sA.n - 1) + (vb * vb) / (sB.n - 1));
      welch = { t, df, diff: sA.mean - sB.mean };
    }
    return { sA, sB, welch };
  }

  function formatCitation(item, style = 'apa') {
    const author = (item.author || 'Author, A.').trim();
    const year = (item.year || '2025').trim();
    const title = (item.title || 'Untitled Study').trim();
    const source = (item.source || 'Journal / Publisher').trim();
    const vol = (item.vol || '').trim();
    const pages = (item.pages || '').trim();
    const url = (item.url || '').trim();
    const doi = (item.doi || '').trim();
    const key = (author.split(/[^A-Za-z0-9]+/)[0] || 'ref').toLowerCase() + year;
    const type = item.type || 'article';

    if (style === 'apa') {
      const tail = doi ? ` https://doi.org/${doi.replace(/^https?:\/\/doi\.org\//i, '')}` : (url ? ` ${url}` : '');
      return `${author} (${year}). ${title}. ${source}${vol ? `, ${vol}` : ''}${pages ? `, ${pages}` : ''}.${tail}`;
    }
    if (style === 'mla') {
      return `${author}. "${title}." ${source}${vol ? `, vol. ${vol}` : ''}, ${year}${pages ? `, pp. ${pages}` : ''}.${url ? ` ${url}.` : ''}`;
    }
    if (style === 'harvard') {
      return `${author} (${year}) '${title}', ${source}${vol ? `, ${vol}` : ''}${pages ? `, pp. ${pages}` : ''}.${doi ? ` doi:${doi}.` : (url ? ` Available at: ${url}.` : '')}`;
    }
    if (style === 'ieee') {
      return `[1] ${author}, "${title}," ${source}${vol ? `, vol. ${vol}` : ''}${pages ? `, pp. ${pages}` : ''}, ${year}.`;
    }
    if (style === 'chicago') {
      return `${author}. ${year}. "${title}." ${source}${vol ? ` ${vol}` : ''}${pages ? `: ${pages}` : ''}.${doi ? ` https://doi.org/${doi}.` : ''}`;
    }
    if (style === 'bibtex') {
      const bt = type === 'book' ? 'book' : (type === 'web' ? 'online' : 'article');
      return `@${bt}{${key},
  author = {${author}},
  title = {${title}},
  ${bt === 'book' ? 'publisher' : 'journal'} = {${source}},
  year = {${year}}${vol ? `,
  volume = {${vol}}` : ''}${pages ? `,
  pages = {${pages}}` : ''}${doi ? `,
  doi = {${doi}}` : ''}${url ? `,
  url = {${url}}` : ''}
}`;
    }
    // typst
    return `// Typst reference
// Use @${key} after saving the BibTeX entry to refs.bib
#bibliography("refs.bib")`;
  }

  global.ICWorkbench = {
    CODE_PRESETS,
    PLOT_PRESETS,
    DOC_TEMPLATES,
    runInstantDemo,
    parseCsvRows,
    renderSciPlot,
    renderDocPreview,
    runPyodide,
    transformPlotRows,
    convertDocSyntax,
    computeUncertainty,
    computeQuickStats,
    formatCitation
  };
  global.IBWorkbench = global.ICWorkbench;
})(window);
