/**
 * ICCore — 18 Full-Stage Dissected Exemplars, 8 Official Archives & 6 Reflection Analyses
 * SPDX-License-Identifier: MIT
 */
(function (global) {
  'use strict';

  const EXEMPLARS = [
    {
      id: 'ex-math-aa-hl', curriculum: 'IB', type: 'IA', subject: 'Math AA HL', grade: '19 / 20 (7)',
      titleZh: '基于傅里叶级数量化不同乐器音色与谐波衰减',
      titleEn: 'Quantifying Musical Timbre via Fourier Series & Harmonic Decay',
      wbTab: 'code', wbPreset: 'ode',
      criteria: [
        { k: 'A Presentation', s: '4/4' }, { k: 'B Math Comm', s: '4/4' },
        { k: 'C Engagement', s: '3/3' }, { k: 'D Reflection', s: '3/3' },
        { k: 'E Use of Math', s: '5/6' }
      ],
      strengthsZh: '将真实乐器音频与正交函数积分推导结合，误差收敛曲线清晰，反思紧扣周期平稳性假设的数学边界。',
      strengthsEn: 'Connects original audio recordings to orthogonal-basis derivation, with convergence diagnostics tied directly to the stationarity assumption.',
      gapZh: 'Criterion E 扣 1 分：瞬态起音段未给出定量窗口宽度敏感性测试，仅定性提及 STFT 扩展。',
      gapEn: 'Criterion E (−1): Lacks quantitative sensitivity testing of window length on attack transients; STFT is only discussed qualitatively.',
      sections: [
        {
          stage: 'framing', hZh: '立意与问题界定', hEn: 'Framing & Aim',
          bodyZh: '本研究采集同一基频 A4 (440 Hz) 下小提琴空弦与三角钢琴的录音样本，旨在检验：截断阶数 N = 1…12 的傅里叶级数重构精度与前 12 阶谐波能量分布，能否定量区分二者音色差异。',
          bodyEn: 'Recording A4 (440 Hz) open-string violin and grand-piano samples, this exploration tests whether truncated Fourier series (N = 1…12) and harmonic energy spectra quantitatively distinguish timbre.',
          noteZh: '考官评析：未采用空泛个人叙述开篇，而是直接界定基频、截断阶数与量化指标，研究边界明确。',
          noteEn: 'Examiner Note: Opens with measurable parameters (pitch, truncation order, energy metric) rather than generic biographical prose.'
        },
        {
          stage: 'analysis', hZh: '方法与实证分析', hEn: 'Method & Analysis',
          bodyZh: '从正交基内积 ⟨cos(nx), cos(mx)⟩ = πδ_{nm} 出发推导系数 a_n 与 b_n，再利用数值梯形法计算真实采样点的谐波振幅 C_n = √(a_n² + b_n²)，以归一化均方根误差（NRMSE）度量阶数 N 的收敛趋势。',
          bodyEn: 'Deriving a_n and b_n from orthogonality ⟨cos(nx), cos(mx)⟩ = πδ_{nm}, numerical trapezoidal integration extracts harmonic amplitudes C_n = √(a_n² + b_n²); reconstruction fidelity is tracked via NRMSE across N.',
          noteZh: '考官评析：先完成解析推导再做数值实现，避免将软件计算视为黑箱，符合 Criterion E 对数学理解的要求。',
          noteEn: 'Examiner Note: Presenting analytic derivation prior to numerical integration satisfies Criterion E rigor beyond black-box plotting.'
        },
        {
          stage: 'critique', hZh: '批判评判与局限', hEn: 'Evaluation & Limits',
          bodyZh: '误差分解表明，稳态段在 N = 10 时 NRMSE 降至 0.041，而前 80 ms 瞬态起音段仍维持在 0.19 以上。由此判断周期展开的核心缺陷在于隐含时间平稳性假设，无法刻画高频泛音的快速衰减。',
          bodyEn: 'Decomposing error reveals NRMSE falls to 0.041 during sustain (N = 10) yet stays above 0.19 during the initial 80 ms attack. Classic Fourier series fails here because it assumes time-invariant periodicity.',
          noteZh: '考官评析：评判精确到时间区间与误差量级，直接指向模型假设本身而非泛泛归咎录音设备。',
          noteEn: 'Examiner Note: Pinpoints failure numerically across time segments and ties it directly to the stationarity assumption.'
        },
        {
          stage: 'reflection', hZh: '自我反思与延伸', hEn: 'Reflection & Extension',
          bodyZh: '若将分析对象从稳态泛音转向瞬态起音，下一步应采用短时傅里叶变换（STFT）或 Morlet 小波，并在时域分辨率与频域分辨率（Heisenberg-Gabor 权衡）之间重新选定窗宽。',
          bodyEn: 'Addressing transient attacks requires moving to STFT or Morlet wavelets and explicitly negotiating the time–frequency resolution trade-off when selecting window width.',
          noteZh: '考官评析：反思提出了可验证的方法替代方案及其内在数学权衡，达到 Criterion D 最高档要求。',
          noteEn: 'Examiner Note: Names a concrete methodological extension along with its governing mathematical trade-off.'
        }
      ]
    },
    {
      id: 'ex-math-ai-sl', curriculum: 'IB', type: 'IA', subject: 'Math AI SL', grade: '18 / 20 (7)',
      titleZh: '校园咖啡因摄入与视觉反应时间的非线性回归比较',
      titleEn: 'Caffeine Intake vs. Visual Reaction Time: Nonlinear Model Selection',
      wbTab: 'code', wbPreset: 'chisquare',
      criteria: [
        { k: 'A Presentation', s: '4/4' }, { k: 'B Math Comm', s: '3/4' },
        { k: 'C Engagement', s: '3/3' }, { k: 'D Reflection', s: '3/3' },
        { k: 'E Use of Math', s: '5/6' }
      ],
      strengthsZh: '多模型对比逻辑严密，不单凭 R² 选模，结合残差分布与生理合理性否证二次拟合。',
      strengthsEn: 'Disciplined multi-model comparison rejecting quadratic overfitting on both residual pattern and physiological grounds.',
      gapZh: 'Criterion B/E 各扣 1 分：样本内未按体重分段给出分层散点图，部分回归符号未在首次出现处定义。',
      gapEn: 'Criteria B & E (−1 each): Missing body-mass-stratified scatter plots and several regression symbols introduced prior to definition.',
      sections: [
        {
          stage: 'framing', hZh: '立意与问题界定', hEn: 'Framing & Aim',
          bodyZh: '招募 36 名年龄介于 16–18 岁的受试者，按 0–200 mg 五个咖啡因剂量梯度采集服药 45 分钟后的视觉反应时，检验剂量与反应时之间是否存在渐近下界效应。',
          bodyEn: 'Thirty-six participants aged 16–18 completed visual reaction-time trials 45 minutes post-ingestion across five doses (0–200 mg) to examine diminishing-returns asymptotes.',
          noteZh: '考官评析：样本筛选条件与测定时间窗口明确，避免将短期唤醒效应与长期耐受混为一谈。',
          noteEn: 'Examiner Note: Clear dosing window and inclusion criteria isolate acute effects from chronic tolerance.'
        },
        {
          stage: 'analysis', hZh: '方法与实证分析', hEn: 'Method & Analysis',
          bodyZh: '并列拟合线性、二次与带水平渐近线的指数衰减模型 y = c + a e^{−bx}。尽管二次拟合 R² 达到 0.79，但其极值点位于 162 mg，意味着更高剂量反而减慢反应，缺乏生理依据。',
          bodyEn: 'Linear, quadratic, and shifted exponential decay y = c + a e^{−bx} models were compared. Quadratic regression achieved R² = 0.79 yet turned upward at 162 mg, contradicting physiological expectations.',
          noteZh: '考官评析：结合残差形态与领域机理共同筛选模型，是 Math AI 7 分档的关键特征。',
          noteEn: 'Examiner Note: Integrating residual diagnostics with real-world domain plausibility exemplifies Band 7 modeling.'
        },
        {
          stage: 'critique', hZh: '批判评判与局限', hEn: 'Evaluation & Limits',
          bodyZh: '剔除前夜睡眠不足 6 小时的 4 份记录后残差离散度下降 18%，但样本量同时缩减至 32。此外，盲法控制仅依赖饮品外观一致，未完全排除苦味线索导致的安慰剂效应。',
          bodyEn: 'Excluding four participants with under 6 hours of sleep reduced residual spread by 18% but cut n to 32. Visual masking alone did not fully prevent taste-based expectancy cues.',
          noteZh: '考官评析：坦诚权衡“数据清洗收益”与“统计功效损失”，体现了审慎的量化判断力。',
          noteEn: 'Examiner Note: Balances outlier removal against reduced statistical power and identifies incomplete blinding.'
        },
        {
          stage: 'reflection', hZh: '自我反思与延伸', hEn: 'Reflection & Extension',
          bodyZh: '最初设想直接以总毫克数作为自变量，预实验发现个体差异极大；修订方案改按 mg/kg 体重标准化剂量，并建议后续采用组内交叉设计以控制基线反应速度差异。',
          bodyEn: 'Initial plans used absolute milligram doses until pilot variance proved too wide; standardizing by mg/kg body mass stabilized variance. A within-subject crossover design is recommended next.',
          noteZh: '考官评析：记录了“预实验暴露问题 → 调整自变量定义”的完整过程，反思具体且有操作性。',
          noteEn: 'Examiner Note: Documents a real pilot-driven revision to variable scaling and proposes a stronger experimental design.'
        }
      ]
    },
    {
      id: 'ex-phys-hl', curriculum: 'IB', type: 'IA', subject: 'Physics HL', grade: '23 / 24 (7)',
      titleZh: '铝板厚度对磁铁单摆涡流阻尼系数 γ 的定量研究',
      titleEn: 'Aluminium Thickness and Eddy-Current Damping Constant γ',
      wbTab: 'plot', wbPreset: 'damped',
      criteria: [
        { k: 'Research Design', s: '6/6' }, { k: 'Data Analysis', s: '6/6' },
        { k: 'Conclusion', s: '6/6' }, { k: 'Evaluation', s: '5/6' }
      ],
      strengthsZh: '变量控制误差范围清晰，完整呈现 ln(A) 线性化、误差棒传播与最大/最小斜率不确定度。',
      strengthsEn: 'Quantified control tolerances paired with ln(A) linearization, propagated error bars, and max/min-gradient bounds.',
      gapZh: 'Evaluation 扣 1 分：对铝板局部温升引起的电导率微变仅作口头估计，未给出红外测温读数。',
      gapEn: 'Evaluation (−1): Estimates conductivity drift from Joule heating without recording plate temperature changes.',
      sections: [
        {
          stage: 'framing', hZh: '立意与问题界定', hEn: 'Framing & Design',
          bodyZh: '控制磁铁底面与铝板气隙为 (3.0 ± 0.1) mm、初始释放角 12.0° ± 0.5°，使用 1.0–8.0 mm 共 7 组厚度铝板，每组重复 5 次，探究厚度对阻尼常数 γ 的影响及饱和趋势。',
          bodyEn: 'Maintaining air gap (3.0 ± 0.1) mm and release angle 12.0° ± 0.5° across seven plate thicknesses (1.0–8.0 mm, 5 trials each), this study quantifies how γ varies and saturates with thickness.',
          noteZh: '考官评析：新大纲 Research Design 要求量化控制变量并说明测量方法，此处气隙公差与重复次数设置规范。',
          noteEn: 'Examiner Note: Explicitly states tolerances and justification for trials, aligning with the revised IB Science criteria.'
        },
        {
          stage: 'analysis', hZh: '方法与实证分析', hEn: 'Method & Analysis',
          bodyZh: '对振幅包络 A(t) = A₀ e^{−γt} 取对数得 ln A = −γt + ln A₀，按 Δ(ln A) = ΔA / A 传播不确定度，利用最大与最小斜率线求得 4.0 mm 铝板下 γ = (0.175 ± 0.012) s⁻¹。',
          bodyEn: 'Taking logs of A(t) = A₀ e^{−γt} yields ln A = −γt + ln A₀. Propagating Δ(ln A) = ΔA/A with max/min gradient lines gives γ = (0.175 ± 0.012) s⁻¹ at 4.0 mm thickness.',
          noteZh: '考官评析：从原始读数到绝对不确定度的每一步推导闭环完整，符号与有效数字统一。',
          noteEn: 'Examiner Note: Full chain from raw envelope peaks through error propagation to final bounded slope.'
        },
        {
          stage: 'critique', hZh: '批判评判与局限', hEn: 'Evaluation & Limits',
          bodyZh: '对比无铝板空载本底阻尼 γ₀ = (0.018 ± 0.002) s⁻¹，确认空气阻力与轴承摩擦占总耗散约 10%；同时在 d > 6 mm 区间斜率趋缓，归因于磁场穿透深度有限与板内涡流路径自感约束。',
          bodyEn: 'Measuring the no-plate baseline γ₀ = (0.018 ± 0.002) s⁻¹ shows air drag and pivot friction account for ~10% of damping. Flattening above 6 mm reflects finite field penetration depth.',
          noteZh: '考官评析：主动剥离本底误差并给出物理机制解释，避免了“误差源自空气阻力”的空泛描述。',
          noteEn: 'Examiner Note: Quantifies parasitic damping instead of citing air resistance qualitatively.'
        },
        {
          stage: 'reflection', hZh: '自我反思与延伸', hEn: 'Reflection & Extension',
          bodyZh: '预实验中手动秒表与手机视频帧率（30 fps）造成峰值错位；改用 240 fps 追踪并结合磁铁底面垫片标定气隙后，组内离散度下降约 60%。后续可扩展至不同电导率金属以检验 σ 线性标度律。',
          bodyEn: 'Switching from 30 fps to 240 fps tracking and shim-calibrated air gaps cut intra-group variance by ~60%. Testing metals of different conductivity σ would directly verify theoretical scaling.',
          noteZh: '考官评析：清晰展示方法迭代带来的量化改进效果，并指出可证伪的下一步实验变量。',
          noteEn: 'Examiner Note: Demonstrates measurable improvement from pilot revisions and outlines a falsifiable extension.'
        }
      ]
    },
    {
      id: 'ex-chem-hl', curriculum: 'IB', type: 'IA', subject: 'Chemistry HL', grade: '22 / 24 (7)',
      titleZh: '分光光度法测结晶紫碱解反应活化能（Arrhenius 分析）',
      titleEn: 'Activation Energy of Crystal Violet Hydrolysis via Arrhenius Plot',
      wbTab: 'plot', wbPreset: 'arrhenius',
      criteria: [
        { k: 'Research Design', s: '6/6' }, { k: 'Data Analysis', s: '6/6' },
        { k: 'Conclusion', s: '5/6' }, { k: 'Evaluation', s: '5/6' }
      ],
      strengthsZh: '准一级条件与 Beer-Lambert 线性区间均提前验证，活化能结果附带相对误差与文献对比。',
      strengthsEn: 'Validates both pseudo-first-order kinetics and Beer–Lambert linearity prior to Arrhenius extraction.',
      gapZh: 'Conclusion 扣 1 分：文献参考值选取了略不同离子强度的实验条件，未讨论盐效应影响。',
      gapEn: 'Conclusion (−1): Compares against a literature value recorded at a slightly different ionic strength without commenting on salt effects.',
      sections: [
        {
          stage: 'framing', hZh: '立意与问题界定', hEn: 'Framing & Calibration',
          bodyZh: '配制 0.10 mol dm⁻³ NaOH 与 2.0×10⁻⁵ mol dm⁻³ 结晶紫（摩尔比 5000:1），确保 [OH⁻] 近似恒定；并于 λ_max = 590 nm 绘制标准曲线验证线性区间（R² = 0.9992）。',
          bodyEn: 'Using 0.10 mol dm⁻³ NaOH with 2.0×10⁻⁵ mol dm⁻³ crystal violet (5000:1 ratio) preserves pseudo-first-order kinetics. Calibration at λ_max = 590 nm confirms linearity (R² = 0.9992).',
          noteZh: '考官评析：实验前验证反应级数前提与仪器线性区间，体现了规范的化学动力学操作意识。',
          noteEn: 'Examiner Note: Checking assumptions before collecting kinetic runs marks strong experimental discipline.'
        },
        {
          stage: 'analysis', hZh: '方法与实证分析', hEn: 'Method & Analysis',
          bodyZh: '在 293–318 K 区间内绘制 ln k 对 1/T 图像，最小二乘拟合斜率为 −6410 ± 280 K，推得活化能 E_a = (53.3 ± 2.3) kJ mol⁻¹，相对总不确定度为 4.3%。',
          bodyEn: 'Plotting ln k versus 1/T across 293–318 K yields slope −6410 ± 280 K, giving activation energy E_a = (53.3 ± 2.3) kJ mol⁻¹ (±4.3% total uncertainty).',
          noteZh: '考官评析：将各温度点斜率不确定度完整传导至最终活化能，单位规范（kJ mol⁻¹）。',
          noteEn: 'Examiner Note: Propagates per-temperature rate uncertainty into the final Arrhenius slope with SI units.'
        },
        {
          stage: 'critique', hZh: '批判评判与局限', hEn: 'Evaluation & Limits',
          bodyZh: '高温端（318 K）的拟合点普遍略低于回归线，最可能原因在于比色皿移入分光光度计后暴露于室温（22 °C）导致溶液在 60 s 监测期内平均降温 1.4 °C，使表观 k 系统性偏低。',
          bodyEn: 'Points at 318 K systematically fall below the Arrhenius line, consistent with ~1.4 °C cooling during the 60 s cuvette measurement inside a 22 °C chamber, depressing apparent k.',
          noteZh: '考官评析：从残差方向反推具体物理冷却偏差，并指明偏差会使 E_a 偏低。',
          noteEn: 'Examiner Note: Uses systematic residual direction to diagnose cooling bias and predicts its directional effect on E_a.'
        },
        {
          stage: 'reflection', hZh: '自我反思与延伸', hEn: 'Reflection & Extension',
          bodyZh: '实验中发现初期混合 5 秒的吸光度受搅拌气泡干扰，改用预先恒温并在混合后静置 10 s 起算截距，曲线拟合度明显提升。改进方案建议配置夹套恒温比色皿架。',
          bodyEn: 'Discarding the first 10 s post-mixing removed bubble scattering noise without biasing the slope of ln A vs. t. A water-jacketed cuvette holder would eliminate high-temperature drift.',
          noteZh: '考官评析：合理利用动力学直线斜率不受起始零点偏移影响的性质，处理方式扎实。',
          noteEn: 'Examiner Note: Leverages invariance of first-order slopes to starting time to resolve bubble artifacts cleanly.'
        }
      ]
    },
    {
      id: 'ex-bio-hl', curriculum: 'IB', type: 'IA', subject: 'Biology HL', grade: '22 / 24 (7)',
      titleZh: '缓冲液 pH 对过氧化氢酶表观 Km 与 Vmax 的影响',
      titleEn: 'Effect of Buffer pH on Apparent Km and Vmax of Potato Catalase',
      wbTab: 'plot', wbPreset: 'enzyme',
      criteria: [
        { k: 'Research Design', s: '6/6' }, { k: 'Data Analysis', s: '5/6' },
        { k: 'Conclusion', s: '6/6' }, { k: 'Evaluation', s: '5/6' }
      ],
      strengthsZh: '采用气体压力传感器记录前 15 s 初速率，并用非线性 Michaelis-Menten 拟合替代误差放大的双倒数图。',
      strengthsEn: 'Captures true initial velocities via gas-pressure sensors and fits nonlinear Michaelis–Menten curves rather than error-prone double-reciprocal plots.',
      gapZh: 'Data Analysis 扣 1 分：未给出不同 pH 下残差方差齐性检验，部分高浓度点泡沫溢出处理规则交代过简。',
      gapEn: 'Data Analysis (−1): Omits homoscedasticity check across pH levels and briefly describes foam-overflow exclusion rules.',
      sections: [
        {
          stage: 'framing', hZh: '立意与问题界定', hEn: 'Framing & Design',
          bodyZh: '设置 pH 5.0、6.0、7.0、8.0、9.0 五个磷酸盐/柠檬酸盐缓冲梯度，各配制 6 组 [H₂O₂] 浓度并重复 5 次，探究 pH 偏移如何分别改变表观 Km（底物亲和力）与 Vmax（催化上限）。',
          bodyEn: 'Testing five buffer pH levels (5.0–9.0) across six [H₂O₂] concentrations (5 trials each) separates pH effects on apparent Km (affinity) versus Vmax (turnover ceiling).',
          noteZh: '考官评析：将“酶活性变化”拆解为 Km 与 Vmax 两个独立动力学参数，生物化学维度清晰。',
          noteEn: 'Examiner Note: Decomposing activity into Km and Vmax demonstrates strong biochemical specificity.'
        },
        {
          stage: 'analysis', hZh: '方法与实证分析', hEn: 'Method & Analysis',
          bodyZh: '以反应前 15 s 的 O₂ 压强变化斜率定义初速率 v₀，避开底物耗尽与产物抑制。对比非线性拟合与 Lineweaver-Burk 双倒数图，指出后者对低浓度点误差存在 1/v₀ 放大效应。',
          bodyEn: 'Initial rate v₀ is extracted from the first 15 s O₂ pressure slope. Comparing nonlinear fits against Lineweaver–Burk plots highlights severe 1/v₀ error amplification at low substrate concentrations.',
          noteZh: '考官评析：不仅算出结果，还说明为何摒弃传统双倒数线性化，体现了方法判断力。',
          noteEn: 'Examiner Note: Explains why direct nonlinear regression outperforms legacy linearization under experimental noise.'
        },
        {
          stage: 'critique', hZh: '批判评判与局限', hEn: 'Evaluation & Limits',
          bodyZh: 'pH 5.0 与 9.0 组均出现 Km 升高与 Vmax 下降，提示非纯竞争性抑制，而是活性位点组氨酸残基质子化改变及局部构象松动共同作用。但粗提马铃薯汁中含酚氧化酶等杂质，影响绝对速率标定。',
          bodyEn: 'Simultaneous Km rise and Vmax decline at pH 5.0/9.0 indicates mixed loss of affinity and catalytic turnover via active-site ionization, though crude potato extract contains confounding enzymes.',
          noteZh: '考官评析：结合分子机理阐释宏观参数变动，并指出粗提液纯度限制。',
          noteEn: 'Examiner Note: Links kinetic parameter shifts to active-site protonation while flagging crude-extract purity limits.'
        },
        {
          stage: 'reflection', hZh: '自我反思与延伸', hEn: 'Reflection & Extension',
          bodyZh: '预实验中发现反应瓶内温度在 30 s 内上升近 2 °C，随后改用冰水预调反应液并缩短采集窗口至 15 s，降低了放热干扰。若使用纯化冻干过氧化氢酶，可进一步降低批间差异。',
          bodyEn: 'Observing ~2 °C exothermic warming within 30 s prompted shortening the measurement window to 15 s. Purified lyophilized enzyme would further minimize batch-to-batch drift.',
          noteZh: '考官评析：基于实测温升调整协议，反思紧扣生化实验核心干扰源。',
          noteEn: 'Examiner Note: Directly addresses exothermic drift observed during pilot trials with a practical refinement.'
        }
      ]
    },
    {
      id: 'ex-econ-hl', curriculum: 'IB', type: 'IA', subject: 'Economics HL', grade: '14 / 14 (7)',
      titleZh: '航空生态税上调：外部性纠正与需求价格弹性评估',
      titleEn: 'Aviation Eco-Tax Commentary: Externalities & Equity',
      wbTab: 'plot', wbPreset: 'demand',
      criteria: [
        { k: 'A Diagrams', s: '3/3' }, { k: 'B Terminology', s: '2/2' },
        { k: 'C Application', s: '3/3' }, { k: 'D Key Concept', s: '3/3' },
        { k: 'E Evaluation', s: '3/3' }
      ],
      strengthsZh: '全文紧扣 Key Concept (Intervention)，精确标绘 MSC/MPC 与福利损失三角形，兼顾效率与分配公平。',
      strengthsEn: 'Sustained focus on Intervention with accurately labeled externality diagrams balancing efficiency and equity.',
      gapZh: '可进一步增强处：补充短期与长期需求价格弹性（PED）差异对税收归宿移动的具体比较。',
      gapEn: 'Potential polish: Contrast short-run versus long-run PED shifts on tax-incidence distribution explicitly.',
      sections: [
        {
          stage: 'framing', hZh: '立意与概念锚定', hEn: 'Framing & Key Concept',
          bodyZh: '文章以“政府干预（Intervention）”为核心概念，选取欧洲某国将短途航班生态税由 12 欧元提高至 35 欧元的真实新闻，界定市场失灵来源为航空碳排放产生的负外部性（MSB = MPB, MSC > MPC）。',
          bodyEn: 'Anchored in Intervention, this commentary examines a European short-haul eco-tax increase from €12 to €35, identifying market failure through negative carbon externalities (MSC > MPC).',
          noteZh: '考官评析：在首段即准确将新闻事件映射至微观经济模型，无冗余背景铺垫。',
          noteEn: 'Examiner Note: Maps the article immediately to economic theory and establishes the Key Concept lens early.'
        },
        {
          stage: 'analysis', hZh: '图示与机制分析', hEn: 'Diagram & Analysis',
          bodyZh: '绘制带税后供给线 MPC + Tax 的供需图，定量标注从市场均衡产量 Q_m 向社会最优 Q_opt 移动时缩减的福利损失三角形（DWL），并分析非弹性商务客流下消费者承担更高税负比例。',
          bodyEn: 'A labeled MSC/MPC diagram shows supply shifting to MPC + Tax, reducing deadweight loss as output falls from Q_m toward Q_opt, while inelastic business demand shifts greater incidence onto passengers.',
          noteZh: '考官评析：图表标注与正文推演严格一一对应，符合 Criterion A 与 C 的满分要求。',
          noteEn: 'Examiner Note: Every symbol in the diagram is explicitly referenced and analyzed in prose.'
        },
        {
          stage: 'critique', hZh: '批判评判与权衡', hEn: 'Evaluation & Trade-offs',
          bodyZh: '从量税在短途航线上存在累退性（Regressive），对低收入跨国探亲群体冲击高于高收入旅客；此外若邻国机场未同步征税，可能引发“碳泄漏”（旅客绕道跨境枢纽出发）。',
          bodyEn: 'A flat specific tax is regressive, hitting lower-income travelers proportionally harder. Unilateral adoption also risks carbon leakage as passengers route via untaxed neighboring hubs.',
          noteZh: '考官评析：同时覆盖分配公平、跨国外部性与政策执行成本，评估维度立体。',
          noteEn: 'Examiner Note: Evaluates equity, international leakage, and elasticity constraints rather than giving generic pros/cons.'
        },
        {
          stage: 'reflection', hZh: '政策延伸与判断', hEn: 'Policy Judgment',
          bodyZh: '综合而言，该干预短期内更偏重财政筹资而非显著减排；若将税收专款定向补贴高铁替代线路，方能在长期提高航空替代品交叉弹性（XED）并缓解累退效应。',
          bodyEn: 'In the short run the tax acts mainly as revenue generation; earmarking proceeds for rail alternatives raises cross-price elasticity (XED) over time while softening regressive impacts.',
          noteZh: '考官评析：基于前文弹性分析给出有条件的综合判断，结尾收束有力。',
          noteEn: 'Examiner Note: Closes with a nuanced, condition-dependent judgment grounded in elasticity theory.'
        }
      ]
    },
    {
      id: 'ex-cs-hl', curriculum: 'IB', type: 'IA', subject: 'Computer Science', grade: '31 / 34 (7)',
      titleZh: '校园食堂高峰期客流预测与窗口排班工具',
      titleEn: 'Campus Canteen Queue Forecasting Web Application',
      wbTab: 'code', wbPreset: 'montecarlo',
      criteria: [
        { k: 'A Planning', s: '6/6' }, { k: 'B Design', s: '5/6' },
        { k: 'C Development', s: '11/12' }, { k: 'D Video', s: '4/4' },
        { k: 'E Evaluation', s: '5/6' }
      ],
      strengthsZh: '客户需求明确，6 条成功标准均可量化检验并在 Criterion E 中逐项对照测试日志验收。',
      strengthsEn: 'Well-defined client problem with six testable success criteria mapped one-to-one against Criterion E verification logs.',
      gapZh: 'Design/Dev 各扣 1 分：异常节假日课表数据导入缺少前端字段边界校验测试截图。',
      gapEn: 'Design & Dev (−1 each): Missing boundary-case test evidence for malformed holiday timetable CSV imports.',
      sections: [
        {
          stage: 'framing', hZh: '需求界定与成功标准', hEn: 'Client & Criteria',
          bodyZh: '食堂经理指出周二与周四 12:15 窗口拥堵严重。项目据此设定 6 条可量化成功标准，包括 14 天滚动预测 MAPE < 12%、单次排班重算延迟 < 200 ms 及平板竖屏零横向溢出。',
          bodyEn: 'Targeting peak Tuesday/Thursday 12:15 congestion reported by the canteen manager, six measurable criteria were defined (e.g., MAPE < 12%, schedule recompute < 200 ms, zero mobile overflow).',
          noteZh: '考官评析：避开“界面美观易用”等不可测描述，每条标准均有清晰验收阈值。',
          noteEn: 'Examiner Note: Every criterion is empirically falsifiable rather than subjective.'
        },
        {
          stage: 'analysis', hZh: '算法实现与测试', hEn: 'Implementation & Testing',
          bodyZh: '结合加权移动平均与课表权重系数估计 15 分钟粒度的到达率 λ，再用 M/M/c 排队近似与蒙特卡洛模拟推荐窗口开放数，在 30 天回测中平均 MAPE 为 9.4%。',
          bodyEn: 'Weighted moving averages adjusted by timetable density estimate 15-minute arrival rate λ; M/M/c approximations and Monte Carlo runs recommend open counters, hitting 9.4% MAPE over 30 backtest days.',
          noteZh: '考官评析：算法复杂度匹配实际业务规模，且提供真实回测指标验证有效性。',
          noteEn: 'Examiner Note: Demonstrates algorithmic justification backed by concrete backtesting error rates.'
        },
        {
          stage: 'critique', hZh: '批判评判与局限', hEn: 'Evaluation & Limits',
          bodyZh: '下雨天外卖减少会导致预测值系统性偏低 16%–22%，说明模型缺少天气协变量；同时当前排班未考虑员工连续站立时长上限等现实约束。',
          bodyEn: 'Rainy days caused 16–22% under-prediction due to reduced off-campus dining, exposing a missing weather covariate. The optimizer also omits staff maximum-shift constraints.',
          noteZh: '考官评析：直接从业务现场异常反查模型特征缺失，评判极具工程真实感。',
          noteEn: 'Examiner Note: Ties numerical failure modes back to real operational covariates omitted in v1.'
        },
        {
          stage: 'reflection', hZh: '自我反思与迭代', hEn: 'Client Review & Roadmap',
          bodyZh: '客户试用两周后反馈手动录入每日人流过于繁琐，迭代版新增 CSV 批量导入与一键重置功能。后续版本建议接入校历与当日天气 API 自动调整 λ 权重。',
          bodyEn: 'Following a two-week pilot, manual daily entry proved burdensome; CSV batch import was added. Future iterations should ingest school-calendar and weather feeds automatically.',
          noteZh: '考官评析：体现完整的“交付—反馈—迭代”工程闭环，巩固 Criterion E 高分。',
          noteEn: 'Examiner Note: Documents direct client-driven iteration rather than hypothetical wish lists.'
        }
      ]
    },
    {
      id: 'ex-ee-phys', curriculum: 'IB', type: 'EE', subject: 'Physics EE', grade: '31 / 34 (A)',
      titleZh: '双摆混沌运动的最大李雅普诺夫指数：实验追踪与 RK4 模拟',
      titleEn: 'Maximal Lyapunov Exponent of a Double Pendulum: Experiment vs. RK4',
      wbTab: 'code', wbPreset: 'ode',
      criteria: [
        { k: 'A Focus & Method', s: '6/6' }, { k: 'B Knowledge', s: '6/6' },
        { k: 'C Critical Thinking', s: '10/12' }, { k: 'D Presentation', s: '4/4' },
        { k: 'E Engagement', s: '5/6' }
      ],
      strengthsZh: '理论（拉格朗日 + RK4）与实验（240 fps 双摆追踪）双轨交叉验证，明确量化阻力对发散率的影响。',
      strengthsEn: 'Pairs Lagrangian RK4 integration with 240 fps physical tracking, explicitly quantifying drag suppression of λ.',
      gapZh: 'Criterion C 扣 2 分：仅验证了单一能量区间下的 λ，若补一组低能近周期对照可更充分论证混沌阈值。',
      gapEn: 'Criterion C (−2): Evaluates λ at one energy band only; a low-energy near-periodic baseline would sharpen the chaos threshold.',
      sections: [
        {
          stage: 'framing', hZh: '立意与问题界定', hEn: 'Framing & RQ',
          bodyZh: '本文探究：在总机械能高于混沌阈值条件下，通过 4 阶龙格-库塔（RK4）数值积分预测的双摆最大李雅普诺夫指数 λ，与低摩擦物理双摆在 240 fps 视频追踪下的实测值相差多少？',
          bodyEn: 'This essay compares the maximal Lyapunov exponent λ predicted by RK4 integration of the double pendulum against values extracted from 240 fps video tracking of a low-friction apparatus.',
          noteZh: '考官评析：RQ 直接建立理论模拟与实验测量之间的定量比对关系，范围严谨。',
          noteEn: 'Examiner Note: Sets up a falsifiable quantitative comparison between simulation and experiment.'
        },
        {
          stage: 'analysis', hZh: '方法与实证分析', hEn: 'Method & Analysis',
          bodyZh: '基于拉格朗日方程推导四维状态空间 ODE，在 Δt = 0.001 s 步长下追踪初始角相差 Δθ₀ = 10⁻³ rad 的两条轨迹，在指数发散线性区拟合斜率得无阻尼理论 λ = (1.62 ± 0.08) s⁻¹。',
          bodyEn: 'Integrating coupled Lagrangian ODEs at Δt = 0.001 s for trajectories separated by Δθ₀ = 10⁻³ rad yields a linear-regime divergence slope λ = (1.62 ± 0.08) s⁻¹ (undamped).',
          noteZh: '考官评析：说明了步长收敛性检验与线性发散窗口选取规则，数值分析扎实。',
          noteEn: 'Examiner Note: Justifies step-size convergence and explicitly defines the linear fit window.'
        },
        {
          stage: 'critique', hZh: '批判评判与局限', hEn: 'Evaluation & Limits',
          bodyZh: '实测平均 λ = (1.34 ± 0.14) s⁻¹，较理想模拟偏低 17.3%。将空气阻力与轴承黏滞阻尼项加入模拟后，预测值下降至 1.41 s⁻¹，解释了约 75% 的理论-实验偏差。',
          bodyEn: 'Measured λ = (1.34 ± 0.14) s⁻¹ sits 17.3% below the ideal model. Adding air drag and pivot viscosity drops simulated λ to 1.41 s⁻¹, explaining roughly 75% of the discrepancy.',
          noteZh: '考官评析：通过引入修正模型定量解释偏差来源，展现了 A 档 EE 的研究深度。',
          noteEn: 'Examiner Note: Quantitatively closes the model–experiment gap instead of simply listing unmeasured errors.'
        },
        {
          stage: 'reflection', hZh: 'RPPF 反思摘录', hEn: 'RPPF Reflection Excerpt',
          bodyZh: '初次制作双摆时因金属连杆偏重导致轴承径向晃动，追踪轨迹出现非平面扭转。改用碳纤维轻杆与双排微轴承并重测释放重复性后，才真正观测到稳定的指数发散段。',
          bodyEn: 'Heavy aluminum arms initially induced bearing wobble and out-of-plane twist. Rebuilding with carbon-fiber rods and dual micro-bearings was necessary before clean exponential divergence emerged.',
          noteZh: '考官评析：RPPF 中记录了实质性的工程排障与方法调整过程，支撑 Criterion E 高分。',
          noteEn: 'Examiner Note: Authentic intellectual engagement shown through concrete troubleshooting documented in the RPPF.'
        }
      ]
    },
    {
      id: 'ex-ee-econ', curriculum: 'IB', type: 'EE', subject: 'Economics EE', grade: '29 / 34 (A)',
      titleZh: '城市最低工资上调对餐饮业定价与雇佣的实证传导',
      titleEn: 'Empirical Pass-Through of Municipal Minimum-Wage Increases',
      wbTab: 'code', wbPreset: 'econ',
      criteria: [
        { k: 'A Focus & Method', s: '6/6' }, { k: 'B Knowledge', s: '5/6' },
        { k: 'C Critical Thinking', s: '10/12' }, { k: 'D Presentation', s: '4/4' },
        { k: 'E Engagement', s: '4/6' }
      ],
      strengthsZh: '采用相邻行政区一手菜单追踪与双重差分（DiD）思路，方法论透明并主动讨论平行趋势假设。',
      strengthsEn: 'Original cross-border menu panel analyzed under a transparent DiD design with explicit parallel-trends checks.',
      gapZh: 'Criterion E 扣 2 分：RPPF 中对问卷拒答率偏差的反思偏简略，未充分记录访谈提纲修订细节。',
      gapEn: 'Criterion E (−2): Brief RPPF reflection on non-response bias and interview-guide iterations.',
      sections: [
        {
          stage: 'framing', hZh: '立意与问题界定', hEn: 'Framing & RQ',
          bodyZh: '选取两相邻城区（仅 A 区上调最低工资 8.4%），在调薪前 2 个月与后 4 个月连续采集 42 家独立餐厅的主食均价与兼职排班工时，考察成本传导率与短期就业弹性。',
          bodyEn: 'Tracking 42 independent restaurants across two adjacent districts (one raising minimum wage by 8.4%) from −2 to +4 months isolates price pass-through and short-run hours adjustment.',
          noteZh: '考官评析：准自然实验设计思路清晰，地域与时间窗口均具可操作性。',
          noteEn: 'Examiner Note: Well-bounded quasi-experimental framing suitable for a 4,000-word EE.'
        },
        {
          stage: 'analysis', hZh: '方法与实证分析', hEn: 'Method & Analysis',
          bodyZh: '通过基础双重差分（DiD）剥离同期食材通胀趋势后，处理组菜单均价相对上涨 2.3%（p = 0.031），而平均周排班工时仅微降 1.1%，未达统计显著（p = 0.42）。',
          bodyEn: 'Difference-in-differences estimation net of food inflation indicates a +2.3% relative menu-price rise (p = 0.031) alongside an insignificant −1.1% shift in scheduled hours (p = 0.42).',
          noteZh: '考官评析：同时报告效应量与 p 值，且对不显著结果保持克制解释。',
          noteEn: 'Examiner Note: Reports effect sizes and refrains from over-interpreting null employment changes.'
        },
        {
          stage: 'critique', hZh: '批判评判与局限', hEn: 'Evaluation & Limits',
          bodyZh: '需警惕两项识别威胁：其一，两区在调薪前一年租金增速存在细微差异，削弱平行趋势前提；其二，部分餐馆可能通过缩减分量或减少隐性福利消化成本，而非直接调价。',
          bodyEn: 'Two identification threats persist: mild divergence in pre-policy commercial rents challenges parallel trends, and restaurants may adjust portion sizes rather than headline menu prices.',
          noteZh: '考官评析：准确指出了实证经济研究中最关键的隐性调整渠道与前提假设风险。',
          noteEn: 'Examiner Note: Identifies unobservable adjustment margins and pre-trend vulnerabilities clearly.'
        },
        {
          stage: 'reflection', hZh: 'RPPF 反思摘录', hEn: 'RPPF Reflection Excerpt',
          bodyZh: '早期计划向店主直接索要完整财务报表，遭到普遍拒绝；在中期访谈后改为采集公开外卖平台菜单价格与匿名工时区间问卷，使有效样本回收率由 19% 提升至 74%。',
          bodyEn: 'After owners declined full financial-statement requests, pivoting to public menu tracking paired with anonymous hours-band surveys lifted response rate from 19% to 74%.',
          noteZh: '考官评析：真实的数据采集受挫与方案重构过程，远优于笼统陈述“学到了沟通技巧”。',
          noteEn: 'Examiner Note: Concrete pivot in data-collection strategy driven by real fieldwork resistance.'
        }
      ]
    },
    {
      id: 'ex-ee-hist', curriculum: 'IB', type: 'EE', subject: 'History EE', grade: '30 / 34 (A)',
      titleZh: '1929–1936 年地方市政债券违约对罗斯福新政财政授权的催化作用',
      titleEn: 'Municipal Bond Defaults (1929–1936) and Federal New Deal Authority',
      wbTab: 'doc', wbPreset: 'ee',
      criteria: [
        { k: 'A Focus & Method', s: '6/6' }, { k: 'B Knowledge', s: '5/6' },
        { k: 'C Critical Thinking', s: '11/12' }, { k: 'D Presentation', s: '4/4' },
        { k: 'E Engagement', s: '4/6' }
      ],
      strengthsZh: '将一手市政听证记录与现代经济史学派观点直接对质，论点清晰且反论扎实。',
      strengthsEn: 'Brings primary municipal hearing transcripts into direct dialogue with competing historiographical schools.',
      gapZh: 'Criterion E 扣 2 分：第三篇 RPPF 偏重总结研究结论，对档案筛选偏差的个人反思尚显不足。',
      gapEn: 'Criterion E (−2): Final RPPF summarizes historical findings rather than evaluating archival selection bias.',
      sections: [
        {
          stage: 'framing', hZh: '立意与史料界定', hEn: 'Thesis & Historiography',
          bodyZh: '本文论证：相较于宏观失业恐慌，底特律与芝加哥等核心城市的市政债违约才是迫使联邦政府在 1933–1935 年绕过州议会、直接介入地方公共财政的制度转折点。',
          bodyEn: 'This essay argues that municipal bond defaults in Detroit and Chicago, more than aggregate unemployment shocks alone, catalyzed direct federal bypass of state legislatures in 1933–1935.',
          noteZh: '考官评析：提出可被史料检验与反驳的因果优先级论点，避免编年史式复述。',
          noteEn: 'Examiner Note: Establishes a contestable causal hierarchy rather than chronological narration.'
        },
        {
          stage: 'analysis', hZh: '一手史料细读', hEn: 'Primary Source Analysis',
          bodyZh: '对照 1934 年国会《市政破产法》听证会证词与地方银行持仓台账，可见当市政债券占区域中小银行二级准备金逾 28% 时，地方财政危机迅速外溢为全国性银行业流动性约束。',
          bodyEn: 'Cross-reading 1934 Municipal Bankruptcy Act testimony against bank-ledger archives shows defaults spilled into systemic liquidity stress wherever municipal debt exceeded 28% of reserves.',
          noteZh: '考官评析：结合定性听证文本与定量持仓档案相互印证，论证扎实。',
          noteEn: 'Examiner Note: Triangulates qualitative testimony with quantitative archival balance sheets.'
        },
        {
          stage: 'critique', hZh: '史学争鸣与反论', hEn: 'Historiographical Critique',
          bodyZh: '修正派学者认为联邦扩权更多受大萧条选票重组驱动。诚然，选举压力决定了政策窗口，但对比未发生违约的农业州议案受阻记录，单靠选举政治难以解释财政工具的具体设计细节。',
          bodyEn: 'Revisionist historians foreground electoral realignment. While votes opened the political window, comparing stalled bills in non-defaulting agrarian states shows realignment alone fails to explain instrument design.',
          noteZh: '考官评析：正面回应最强反论并保留其合理成分，随后以比较证据划定适用边界。',
          noteEn: 'Examiner Note: Concedes the rival thesis’s explanatory power before sharpening its boundary using comparative cases.'
        },
        {
          stage: 'reflection', hZh: 'RPPF 反思摘录', hEn: 'RPPF Reflection Excerpt',
          bodyZh: '阅读早期国会证词时曾险些被地方市长夸大危机的游说辞令带偏；在引入联邦储备委员会同期内部备忘录交叉核对后，我重新收敛了“地方政府毫无财政冗余”的过激判断。',
          bodyEn: 'Cross-checking mayors’ dramatic Congressional testimony against cooler Federal Reserve memos forced me to temper an earlier overstatement regarding municipal insolvency.',
          noteZh: '考官评析：直接反映史料批评（OPVL）能力在实际写作中的运用。',
          noteEn: 'Examiner Note: Demonstrates genuine source-evaluation rigor changing the student’s own thesis.'
        }
      ]
    },
    {
      id: 'ex-tok-essay', curriculum: 'IB', type: 'TOK Essay', subject: 'TOK Essay', grade: '9 / 10 (A)',
      titleZh: '定量化是否会遮蔽真相？自然科学与艺术的认知边界',
      titleEn: 'Quantification vs. Insight in Natural Sciences and The Arts',
      wbTab: 'doc', wbPreset: 'tok',
      criteria: [
        { k: 'Knowledge Question', s: 'Focus Strong' }, { k: 'AOK Analysis', s: 'Nuanced' },
        { k: 'Counterclaims', s: 'Developed' }, { k: 'Implications', s: 'Explicit' }
      ],
      strengthsZh: '全文紧扣 Prescribed Title，未陷入字典定义或科学史堆砌，两个 AOK 之间形成实质性机制对照。',
      strengthsEn: 'Tight focus on the prescribed title with genuine cross-AOK comparison rather than two disconnected essays.',
      gapZh: '可进一步优化处：艺术 AOK 中拍卖估价案例偏经济视角，若补充乐谱量化记号与现场演绎的张力会更贴合艺术认识论。',
      gapEn: 'Potential polish: Replacing or supplementing the auction-price example with musical-notation fidelity would deepen artistic epistemology.',
      sections: [
        {
          stage: 'framing', hZh: '拆题与核心张力', hEn: 'Unpacking the Prompt',
          bodyZh: '本文摒弃词典式定义，将“可测量”界定为“可被通用标尺编码并接受重复检验的数值属性”，并提出核心张力：跨语境可比性的提升，往往以剥离个体体验与语义厚度为代价。',
          bodyEn: 'Setting aside dictionary definitions, “measurable” is framed as codable on a shared repeatable scale. The tension lies in trading contextual richness for cross-context comparability.',
          noteZh: '考官评析：首段即明确界定分析标尺与全文主旨，避免跑题。',
          noteEn: 'Examiner Note: Operationalizes key terms cleanly without resorting to dictionary openings.'
        },
        {
          stage: 'analysis', hZh: 'AOK 论证展开', hEn: 'AOK Analysis',
          bodyZh: '在自然科学中，热力学温度计将模糊的“冷热直觉”转化为跨实验室可核验的温标，从而使不同年代的数据得以累加证伪；然而在艺术中，拍卖价或点击量却只能映射市场偏好，无法度量审美共鸣。',
          bodyEn: 'In natural sciences, thermometry turns subjective warmth into repeatable scales enabling cumulative falsification. In the arts, market metrics record preference signals rather than aesthetic understanding.',
          noteZh: '考官评析：围绕“共同体如何检验可靠性”展开比较，紧扣认识论本质。',
          noteEn: 'Examiner Note: Contrasts epistemic validation standards across two genuinely distinct AOKs.'
        },
        {
          stage: 'critique', hZh: '反论与边界修正', hEn: 'Counterclaims',
          bodyZh: '反论指出：即便在自然科学内部，“选择测量什么、忽略什么”本身仍是非量化的价值判断（例如临床试验中以生存月数而非生活质量作为主终点），量化并不能自动消除研究者视角。',
          bodyEn: 'Yet even in science, deciding *what* to measure relies on non-quantitative value judgments—choosing survival months over quality of life in trials encodes priorities that numbers alone cannot justify.',
          noteZh: '考官评析：反论直指自然科学“客观中立”的前提假设，推进了整篇论文的论证深度。',
          noteEn: 'Examiner Note: Probes underlying value assumptions inside empirical methodology rather than offering a strawman.'
        },
        {
          stage: 'reflection', hZh: '认识论推论与反思', hEn: 'Implications for Knowers',
          bodyZh: '因此，问题不在于是否拒绝量化，而在于知识者能否辨识指标何时由“辅助理解的代理工具”滑向“定义真理的唯一裁判”——这要求在每次援引数值时同步追问其被舍弃的维度。',
          bodyEn: 'The real epistemic task is recognizing when a metric shifts from proxy to arbiter—requiring knowers to ask what dimension each measurement leaves out.',
          noteZh: '考官评析：收束于知识者应持有的判断方法，回应清晰且克制。',
          noteEn: 'Examiner Note: Delivers a disciplined epistemological implication without lapsing into relativism.'
        }
      ]
    },
    {
      id: 'ex-epq-ai', curriculum: 'A-Level', type: 'EPQ', subject: 'EPQ Dissertation', grade: '48 / 50 (A*)',
      titleZh: '可解释深度学习在基层糖尿病视网膜病变筛查中的公平性研究',
      titleEn: 'Explainable Deep Learning Fairness in Retinopathy Screening',
      wbTab: 'code', wbPreset: 'pca',
      criteria: [
        { k: 'AO1 Manage', s: '10/10' }, { k: 'AO2 Resources', s: '10/10' },
        { k: 'AO3 Develop', s: '19/20' }, { k: 'AO4 Review', s: '9/10' }
      ],
      strengthsZh: '文献评估矩阵交叉比对多篇医学论文局限性，Production Log 详尽记录从 ResNet-50 转向 MobileNetV3 的决策依据。',
      strengthsEn: 'Cross-evaluates methodological bias across 18 peer-reviewed papers and logs a quantitative mid-project model pivot.',
      gapZh: 'AO3/AO4 各扣 1 分：对基层诊所网络中断场景下的离线隐私合规（GDPR/本地存储）讨论可更深入。',
      gapEn: 'AO3 & AO4 (−1 each): Could examine offline regulatory compliance and patient-consent workflow more thoroughly.',
      sections: [
        {
          stage: 'framing', hZh: '立意与文献定位', hEn: 'Scope & Gap',
          bodyZh: '将宽泛议题“AI 医疗”收敛至资源受限诊所可部署的轻量 CNN 筛查系统，重点评估模型在不同肤色与年龄亚组之间的假阴性率（FNR）差异。',
          bodyEn: 'Narrows “AI in healthcare” to lightweight clinic-deployable CNNs, evaluating false-negative-rate disparities across skin-tone and age subgroups.',
          noteZh: '考官评析：问题可评估、范围适合 5000 词论文与 10 分钟答辩。',
          noteEn: 'Examiner Note: Tight clinical deployment framing with explicit fairness metrics.'
        },
        {
          stage: 'analysis', hZh: 'AO2 资源整合与对比', hEn: 'AO2 Source Synthesis',
          bodyZh: '横向比对 18 篇同行评议研究后发现：仅采用单中心医院训练集时 AUROC 常达 0.96，但迁至跨地域外部验证集时敏感度平均下降 7–11 个百分点。',
          bodyEn: 'Synthesizing 18 peer-reviewed studies reveals single-center models averaging 0.96 AUROC drop 7–11 percentage points in sensitivity during external multi-site validation.',
          noteZh: '考官评析：将多来源数据归纳为可比较的泛化缺口，体现 AO2 满分水准。',
          noteEn: 'Examiner Note: Synthesizes cross-study patterns rather than presenting annotated summaries one by one.'
        },
        {
          stage: 'critique', hZh: '评判与伦理权衡', hEn: 'Critical Evaluation',
          bodyZh: '虽然 Grad-CAM 热力图提升了医生信任度，但文献实验表明显著性图容易诱发“自动化偏见”——当模型误判时，展示热力图反而使初级医师更少推翻错误建议。',
          bodyEn: 'While Grad-CAM heatmaps appear to aid transparency, empirical user studies show they can trigger automation bias, lowering clinician override rates on erroneous predictions.',
          noteZh: '考官评析：未默认“可解释即安全”，而是用反例拆解技术假设。',
          noteEn: 'Examiner Note: Challenges the assumption that explainability automatically yields safer clinical decisions.'
        },
        {
          stage: 'reflection', hZh: 'Production Log 反思', hEn: 'Production Log & AO4',
          bodyZh: '中期基准测试发现 ResNet-50 在低端平板上单图推理耗时 3.8 s，不满足筛查流程需求。在日志中记录切换至量化 MobileNetV3（0.42 s，敏感度仅降 1.2 pp）的量化权衡过程，并在答辩中说明取舍标准。',
          bodyEn: 'Benchmarking showed ResNet-50 took 3.8 s per image on target tablets. Logging the pivot to quantized MobileNetV3 (0.42 s, −1.2 pp sensitivity) gave concrete AO1/AO4 evidence.',
          noteZh: '考官评析：EPQ 重视决策旅程的可追溯性，此处记录精准且有实测依据。',
          noteEn: 'Examiner Note: Transparent, metric-backed decision logs directly secure top AO1 and AO4 bands.'
        }
      ]
    },
    {
      id: 'ex-ap-research', curriculum: 'AP', type: 'AP Research', subject: 'AP Research', grade: '5 / 5',
      titleZh: '高密度城区冷屋面反照率对微气候热岛效应的定量缓解',
      titleEn: 'Cool-Roof Albedo Mitigation of Urban Heat Islands',
      wbTab: 'doc', wbPreset: 'apresearch',
      criteria: [
        { k: 'Understand & Analyze', s: 'High' }, { k: 'Synthesize', s: 'High' },
        { k: 'Method Alignment', s: 'High' }, { k: 'Academic Form', s: 'High' }
      ],
      strengthsZh: '精准定位亚热带高密度混杂街区的地面传感数据缺口，方法与 RQ 严密对齐，结论克制。',
      strengthsEn: 'Sharp research gap in dense subtropical districts, tightly aligned sensor protocol, and calibrated claims.',
      gapZh: '可进一步强化处：增加相邻街区阴影遮挡指数作为回归控制变量以进一步降低残差方差。',
      gapEn: 'Potential polish: Include sky-view factor / shading index as a covariate in regression modeling.',
      sections: [
        {
          stage: 'framing', hZh: '文献缺口声明', hEn: 'Research Gap Statement',
          bodyZh: '现有热岛缓解模型多基于温带低密度郊区遥感反演，对于亚热带高密度混杂屋顶街区的地面 2 m 气温实测验证依然稀缺。本研究据此布设配对传感器展开实地对照。',
          bodyEn: 'Prior heat-island models rely heavily on temperate suburban satellite data, leaving ground-level 2 m evidence scarce for dense subtropical mixed-roof blocks.',
          noteZh: '考官评析：AP Research 高分导论须以清晰语句表明研究如何衔接并填补既有文献空白。',
          noteEn: 'Examiner Note: Establishes a defensible gap statement directly motivating the field-sensor method.'
        },
        {
          stage: 'analysis', hZh: '实证结果与检验', hEn: 'Empirical Findings',
          bodyZh: '采用成对前后对照与 Welch t 检验，高反照率涂层街区在晴朗午后（13:00–16:00）峰值气温较对照街区平均低 1.8 °C（95% CI [−2.4, −1.2], p = 0.004）。',
          bodyEn: 'Matched sensor pairs analyzed via Welch’s t-test show high-albedo blocks averaged 1.8 °C cooler during peak hours (13:00–16:00; 95% CI [−2.4, −1.2], p = 0.004).',
          noteZh: '考官评析：同时汇报置信区间与时段边界，符合高阶学术报告规范。',
          noteEn: 'Examiner Note: Pairs significance testing with confidence intervals and exact diurnal windows.'
        },
        {
          stage: 'critique', hZh: '局限性与混淆因素', hEn: 'Limitations',
          bodyZh: '在风速超过 3.2 m/s 的观测日内，两街区温差迅速收敛至 0.4 °C 以下，表明水平对流交换会削弱局地屋面反射收益；结论不应外推至沿海强风城区。',
          bodyEn: 'On days with wind speeds above 3.2 m/s, the temperature gap narrowed below 0.4 °C, showing advection overrides local albedo gains and limiting transferability to windy coastal zones.',
          noteZh: '考官评析：精准划出结论失效的外部物理条件，而非空泛陈述“样本不够大”。',
          noteEn: 'Examiner Note: Specifies the exact physical threshold where the observed mitigation effect fades.'
        },
        {
          stage: 'reflection', hZh: '口头答辩（POD）反思', hEn: 'Oral Defense Reflection',
          bodyZh: '若重做本研究，将在建筑东西立面同步记录反射辐射以检验冷屋面是否反而加剧行人高度的眩光与热舒适度负担——这一盲点在 PREP 日志中被明确标注为后续研究课题。',
          bodyEn: 'If repeated, adding facade-level reflected irradiance sensors would check whether cool roofs worsen pedestrian glare or radiant load—flagged in the PREP journal as future work.',
          noteZh: '考官评析：体现了对研究副效应与方法局限的成熟自省，支撑答辩环节高分。',
          noteEn: 'Examiner Note: Evaluates unintended trade-offs honestly, matching top POD rubric descriptors.'
        }
      ]
    },
    {
      id: 'ex-ap-seminar', curriculum: 'AP', type: 'AP Seminar', subject: 'AP Seminar IWA', grade: 'High Band',
      titleZh: '医疗分诊算法偏差：多视角综合与可执行治理方案',
      titleEn: 'Algorithmic Bias in Healthcare Triage: Synthesis & Solution',
      wbTab: 'cite', wbPreset: 'tok',
      criteria: [
        { k: 'Understand Context', s: 'High' }, { k: 'Perspective Synthesis', s: 'High' },
        { k: 'Evidence Quality', s: 'High' }, { k: 'Solution Feasibility', s: 'High' }
      ],
      strengthsZh: '将临床伦理、卫生经济学与监管法学置于同一论证主线内对话，方案附带可行性与阻力评估。',
      strengthsEn: 'Integrates clinical, economic, and legal lenses inside shared paragraphs and evaluates implementation constraints.',
      gapZh: '可进一步强化处：对比外部审计成本对中小社区医院采纳意愿的具体财政压力。',
      gapEn: 'Potential polish: Quantify audit-compliance costs facing smaller rural hospitals.',
      sections: [
        {
          stage: 'framing', hZh: '问题界定与刺激材料关联', hEn: 'Context & Stimulus Link',
          bodyZh: '从 AP Seminar 刺激材料出发，锁定算法分诊中普遍存在的代理变量错位：将历史医疗支出等同于真实疾病严重度，导致就医受限群体被系统性低估风险。',
          bodyEn: 'Connecting stimulus texts to algorithmic triage, this paper exposes proxy-variable distortion where historical health spending underestimates clinical severity for underserved patients.',
          noteZh: '考官评析：紧扣材料核心张力并迅速聚焦至可论证的制度问题。',
          noteEn: 'Examiner Note: Establishes a thematic link to stimulus sources while narrowing to a concrete mechanism.'
        },
        {
          stage: 'analysis', hZh: '多视角交叉综合', hEn: 'Perspective Synthesis',
          bodyZh: '在同一段落内让临床研究（Obermeyer 等人的再校准结果）、经济学（保险风险池定价激励）与法学视角（举证责任分配）相互制约，说明单纯要求模型“去掉种族标签”无法消除偏差。',
          bodyEn: 'Putting clinical recalibration findings, insurer cost incentives, and liability law in direct conversation shows that simply removing demographic labels fails to erase proxy bias.',
          noteZh: '考官评析：真正的 Synthesis 是在段落内部建立观点互动，而非机械分段罗列。',
          noteEn: 'Examiner Note: Achieves synthesis by letting distinct scholarly lenses qualify one another within paragraphs.'
        },
        {
          stage: 'critique', hZh: '方案权衡与实施障碍', hEn: 'Solution Critique',
          bodyZh: '对比“全面禁用法”与“强制第三方分亚组审计”两种治理路径，指出前者放弃了急诊分流效率收益，而后者虽具可行性，却受制于商业黑箱知识产权壁垒与医院 IT 运维预算。',
          bodyEn: 'Comparing outright bans against mandatory subgroup audits shows bans forfeit triage efficiency, whereas audits face trade-secret barriers and limited hospital IT capacity.',
          noteZh: '考官评析：坦诚指出推荐方案本身的实施阻力，展现成熟政策判断。',
          noteEn: 'Examiner Note: Explicitly weighs trade-offs and barriers of the paper’s own recommended solution.'
        },
        {
          stage: 'reflection', hZh: '论证边界反思', hEn: 'Reflection on Limits',
          bodyZh: '若将审计门槛仅按单一公平指标（如人口均等）硬性执行，可能压低高风险患者的整体敏感度。本文据此将结论限定在“透明度披露与分阶段 recalibration”这一渐进策略之内。',
          bodyEn: 'Enforcing a single fairness metric rigidly can degrade sensitivity for high-risk groups; this essay therefore bounds its claim to staged recalibration and transparent disclosure.',
          noteZh: '考官评析：收束审慎，避免了过度简化复杂的伦理权衡。',
          noteEn: 'Examiner Note: Resists simplistic fixes by acknowledging competing mathematical definitions of fairness.'
        }
      ]
    },
    {
      id: 'ex-igcse-gp', curriculum: 'IGCSE', type: 'Global Perspectives', subject: 'GP 0457 Report', grade: 'A* (9)',
      titleZh: '城市一次性塑料限塑令：跨国政策效果与当地替代成本比较',
      titleEn: 'Single-Use Plastic Bans: Global Evidence vs. Local Compliance Costs',
      wbTab: 'plot', wbPreset: 'demand',
      criteria: [
        { k: 'Research & Analysis', s: 'High' }, { k: 'Evaluation', s: 'High' },
        { k: 'Reflection', s: 'High' }, { k: 'Communication', s: 'High' }
      ],
      strengthsZh: '全球（欧盟/肯尼亚）与本土社区视角对照鲜明，对来源立场倾向进行了具体评析。',
      strengthsEn: 'Sharp contrast between global policy benchmarks and local merchant costs, paired with explicit bias evaluation.',
      gapZh: '可进一步优化处：增加可降解包装全生命周期碳排放对比，防止“以纸代塑”视角单一。',
      gapEn: 'Potential polish: Incorporate lifecycle emissions comparing paper/bioplastic alternatives.',
      sections: [
        {
          stage: 'framing', hZh: '全球与本土议题锚定', hEn: 'Global & Local Framing',
          bodyZh: '围绕“强制禁塑是否比阶梯收费更能有效减少一次性塑料垃圾”展开，同时对比肯尼亚严格禁令与本市试行塑料袋收费后的商超执行差异。',
          bodyEn: 'Investigating whether outright bans outperform tiered fees in cutting single-use plastic waste by pairing global benchmarks with local retail compliance observations.',
          noteZh: '考官评析：问题兼具全球比较价值与可落地的本土调查空间。',
          noteEn: 'Examiner Note: Balances global policy evidence against grounded local perspective.'
        },
        {
          stage: 'analysis', hZh: '多视角证据呈现', hEn: 'Evidence & Perspectives',
          bodyZh: '环保署统计指出阶梯收费在首年使零售塑料袋消耗量下降 62%，而本地小摊贩访谈显示可降解袋单价为普通袋的 3.1 倍，导致低利润商户倾向规避监管。',
          bodyEn: 'Agency figures report a 62% drop in retail bag use following tiered fees, while local vendor interviews reveal compostable bags cost 3.1× more, incentivizing informal bypass.',
          noteZh: '考官评析：用定量政策统计与微观成本访谈形成张力，视角切换自然。',
          noteEn: 'Examiner Note: Grounds differing stakeholder perspectives in concrete cost and usage numbers.'
        },
        {
          stage: 'critique', hZh: '来源可信度评判', hEn: 'Source Evaluation',
          bodyZh: '对比某包装行业协会报告与同行评议环境期刊数据，指出前者仅引用“回收设施潜在产能”而非“实际回收率”，存在明显利益立场选择性呈现。',
          bodyEn: 'An industry-association brief cites theoretical recycling capacity rather than realized recovery rates, revealing advocacy framing when contrasted with peer-reviewed studies.',
          noteZh: '考官评析：直指统计口径偷换，体现高质量来源批判能力。',
          noteEn: 'Examiner Note: Diagnoses a concrete metric substitution bias rather than labeling a source “biased” generically.'
        },
        {
          stage: 'reflection', hZh: '观点演变反思', hEn: 'Personal Reflection',
          bodyZh: '研究前我原倾向支持全面一刀切禁塑；但在核查本地小商户成本与替代包装碳足迹后，我转而认为“阶梯收费 + 过渡期补贴”在执行合规性与公平性上更具可持续性。',
          bodyEn: 'Before researching, I favored immediate bans. Examining small-vendor cost burdens and substitute footprints shifted my view toward tiered fees paired with transition support.',
          noteZh: '考官评析：清晰展示证据如何改变个人初始立场，满足 GP 反思高分核心指标。',
          noteEn: 'Examiner Note: Articulates an evidence-driven shift in perspective rather than static confirmation.'
        }
      ]
    },
    {
      id: 'ex-myp-pp', curriculum: 'IGCSE', type: 'MYP Project', subject: 'MYP Personal Project', grade: '7 / 7',
      titleZh: '开源盲文闪卡触觉教具与 Web 语音辅助应用',
      titleEn: 'Open-Source Braille Flashcard Hardware & Web Audio Trainer',
      wbTab: 'doc', wbPreset: 'imrad',
      criteria: [
        { k: 'A Planning', s: '8/8' }, { k: 'B Applying Skills', s: '8/8' },
        { k: 'C Reflecting', s: '8/8' }
      ],
      strengthsZh: '清晰区分 Learning Goal 与 Product Goal，每条 Success Criteria 均对应真实用户测试表数据。',
      strengthsEn: 'Cleanly distinguishes Learning and Product Goals, mapping every success criterion to user-test data.',
      gapZh: '可进一步强化处：记录 3D 打印点阵磨损测试在 100 次触摸后的高度衰减数据。',
      gapEn: 'Potential polish: Log tactile dot-height wear measurements after repeated classroom handling.',
      sections: [
        {
          stage: 'framing', hZh: '双目标与成功标准', hEn: 'Goals & Success Criteria',
          bodyZh: '明确界定学习目标为“掌握基础无障碍软硬件设计规范”，产品目标为“交付 26 枚 3D 打印盲文点阵字块及离线语音 Web 应用”，并设定点距公差 ±0.1 mm 与屏幕阅读器兼容等验收线。',
          bodyEn: 'Separates Learning Goal (inclusive engineering principles) from Product Goal (26 3D-printed Braille tiles plus offline audio trainer) with ±0.1 mm dot-spacing tolerances.',
          noteZh: '考官评析：MYP 报告将个人学习与最终交付明确拆解，标准可量化测试。',
          noteEn: 'Examiner Note: Clear separation of learning and product goals underpins Criterion A.'
        },
        {
          stage: 'analysis', hZh: '技能应用与制作过程', hEn: 'ATL Skills in Action',
          bodyZh: '过程日志记录了 3 轮 CAD 建模迭代，依据 Marston Braille 国际标准修正点高参数；并在网页端运用 Web Speech API 实现无网络延迟朗读。',
          bodyEn: 'Process logs document three CAD iterations calibrated to international Braille height standards alongside offline Web Speech API audio feedback.',
          noteZh: '考官评析：具体展示研究技能与问题解决过程，非事后补写。',
          noteEn: 'Examiner Note: Concrete iteration evidence satisfies Criterion B application of ATL skills.'
        },
        {
          stage: 'critique', hZh: '产品测试与评估', hEn: 'Product Evaluation',
          bodyZh: '邀请社区视障协会 5 名测试者试用后，4/5 成功率超过 92%，但 2 名初学者反馈字块边角略锐利且字母 b/l 在高速滑读时易于混淆。',
          bodyEn: 'Five testers from a local accessibility group achieved >92% recognition accuracy (4/5 testers), while two novices noted sharp corner chamfers and b/l confusion.',
          noteZh: '考官评析：引用真实外部测试反馈并如实保留不足之处。',
          noteEn: 'Examiner Note: Objective user-testing outcomes directly evaluate initial success criteria.'
        },
        {
          stage: 'reflection', hZh: '学习反思与后续改进', hEn: 'Reflection & Growth',
          bodyZh: '本次项目让我意识到，无障碍设计不能由明眼开发者凭直觉假设；基于测试反馈添加 1.5 mm 圆角倒角与顶部防错缺口，显著提升了触觉辨向效率。',
          bodyEn: 'This project challenged my sighted assumptions about ergonomics. Adding 1.5 mm chamfers and top-orientation notches measurably improved tactile orientation speed.',
          noteZh: '考官评析：反思具体回到设计假设的修正与个人认知转变，达成 Criterion C 满分。',
          noteEn: 'Examiner Note: Ties personal growth directly to revised design decisions informed by user empathy.'
        }
      ]
    },
    {
      id: 'ex-psych-hl', curriculum: 'IB', type: 'IA', subject: 'Psychology HL', grade: '21 / 22 (7)',
      titleZh: '锚定效应对高中生公共预算估算数值的实验复现',
      titleEn: 'Anchoring Bias in Adolescent Public-Budget Estimates: Replication',
      wbTab: 'code', wbPreset: 'chisquare',
      criteria: [
        { k: 'A Introduction', s: '6/6' }, { k: 'B Exploration', s: '4/4' },
        { k: 'C Analysis', s: '6/6' }, { k: 'D Evaluation', s: '5/6' }
      ],
      strengthsZh: '忠实复现 Tversky & Kahneman 经典范式并适配校本伦理审查，完整汇报描述统计、Mann-Whitney U 与效应量 r。',
      strengthsEn: 'Clean conceptual replication under full ethical safeguards, reporting medians, IQR, Mann–Whitney U, and effect size r.',
      gapZh: 'Criterion D 扣 1 分：未进一步测试高/低锚定组之间的事前数字敏感度基线差异。',
      gapEn: 'Criterion D (−1): Could control for baseline numeracy variance across high- and low-anchor groups.',
      sections: [
        {
          stage: 'framing', hZh: '理论锚定与假设界定', hEn: 'Theory & Hypothesis',
          bodyZh: '基于双加工模型（System 1/2），本研究检验在估算“城市绿化人均年度支出”前呈现高锚点（800 元）与低锚点（40 元）随机数，是否显著拉偏最终估算中位数。',
          bodyEn: 'Drawing on dual-process theory (Tversky & Kahneman), this study tests whether presenting a high (800) or low (40) arbitrary anchor shifts median estimates of municipal green-space spending.',
          noteZh: '考官评析：明确写出零假设与单侧备择假设，变量操作化定义清晰。',
          noteEn: 'Examiner Note: States operationalized null and directional alternative hypotheses grounded in established theory.'
        },
        {
          stage: 'analysis', hZh: '统计选择与结果报告', hEn: 'Statistical Testing',
          bodyZh: '高锚组中位数为 260 元（IQR = 140），低锚组为 95 元（IQR = 75）。由于 Shapiro-Wilk 检验提示严重右偏（p < 0.01），改用非参数 Mann-Whitney U 检验得 U = 84.5, p < 0.001, r = 0.62。',
          bodyEn: 'High-anchor median was 260 (IQR = 140) versus 95 (IQR = 75). Because Shapiro–Wilk rejected normality (p < 0.01), Mann–Whitney U was applied: U = 84.5, p < 0.001, r = 0.62.',
          noteZh: '考官评析：先检正态性再选非参数检验并附带效应量 r，完全满足 Criterion C 高分标准。',
          noteEn: 'Examiner Note: Checking normality before switching to a non-parametric test exemplifies rigorous quantitative reasoning.'
        },
        {
          stage: 'critique', hZh: '方法局限与效度分析', hEn: 'Validity Evaluation',
          bodyZh: '虽然采用随机分组与双盲纸笔发卷抑制了需求特征，但便利抽样限于单一重点高中，且未测算锚定效应在 24 小时后的持续衰减。',
          bodyEn: 'Random assignment and standardized packets limited demand characteristics, yet single-school convenience sampling and lack of delayed follow-up constrain ecological validity.',
          noteZh: '考官评析：精确区分内部效度控制措施与外部效度局限，评判平衡。',
          noteEn: 'Examiner Note: Evaluates both internal controls and generalizability constraints proportionally.'
        },
        {
          stage: 'reflection', hZh: '伦理合规与改进方向', hEn: 'Ethics & Modifications',
          bodyZh: '预实验中发现口头引导易泄露预期方向，正式施测改用密封信封独立阅读并在结束后即刻完成 Debriefing 告知。后续可扩展为“领域专家 vs  novices”对照组。',
          bodyEn: 'Pilot testing revealed verbal cueing risk; formal trials switched to sealed booklets with immediate debriefing. Adding a domain-knowledge factor would test expertise moderation.',
          noteZh: '考官评析：体现伦理意识与预实验改进闭环。',
          noteEn: 'Examiner Note: Concrete procedural fix triggered by pilot observation plus theoretically motivated extension.'
        }
      ]
    },
    {
      id: 'ex-ee-chem', curriculum: 'IB', type: 'EE', subject: 'Chemistry EE', grade: '31 / 34 (A)',
      titleZh: '不同加热温度下橙汁中抗坏血酸热降解动力学与一级速率常数测定',
      titleEn: 'Thermal Degradation Kinetics of Ascorbic Acid in Orange Juice',
      wbTab: 'plot', wbPreset: 'arrhenius',
      criteria: [
        { k: 'A Focus & Method', s: '6/6' }, { k: 'B Knowledge', s: '6/6' },
        { k: 'C Critical Thinking', s: '10/12' }, { k: 'D Presentation', s: '4/4' },
        { k: 'E Engagement', s: '5/6' }
      ],
      strengthsZh: '将碘量滴定与 UV-Vis（265 nm）双法交叉校准，精确推导一级速率常数 k(T) 与 Arrhenius 活化能。',
      strengthsEn: 'Cross-validates redox iodometric titration against UV-Vis absorbance at 265 nm to extract k(T) and Arrhenius E_a.',
      gapZh: 'Criterion C 扣 2 分：未充分讨论果汁内天然多酚抗氧化剂对自由基氧化路径的竞争抑制作用。',
      gapEn: 'Criterion C (−2): Brief treatment of competing natural polyphenols buffering radical oxidation.',
      sections: [
        {
          stage: 'framing', hZh: '问题界定与研究价值', hEn: 'Framing & RQ',
          bodyZh: '比较鲜榨橙汁在 40–80 °C 五个恒温水浴梯度下的抗坏血酸残留浓度随时间变化，测定其表观反应级数、各温度一级速率常数 k 与降解活化能 E_a。',
          bodyEn: 'Tracking ascorbic acid retention in fresh orange juice across 40–80 °C determines apparent reaction order, rate constants k(T), and thermal degradation activation energy E_a.',
          noteZh: '考官评析：RQ 参数区间、测定对象与目标物理量清晰对应。',
          noteEn: 'Examiner Note: Clear temperature range, matrix specification, and kinetic deliverables.'
        },
        {
          stage: 'analysis', hZh: '双法校准与动力学拟合', hEn: 'Dual-Method Analysis',
          bodyZh: '分别以 265 nm 紫外吸光度与 2,6-二氯酚靛酚（DCPIP）滴定测算浓度，二者偏差在 3.8% 以内。对 ln[AA]–t 线性拟合得 R² ≥ 0.986，并据此在 Arrhenius 图中求得 E_a = (46.8 ± 3.1) kJ mol⁻¹。',
          bodyEn: 'UV-Vis (265 nm) and DCPIP titration agreed within 3.8%. First-order ln[AA] vs. t plots yielded R² ≥ 0.986 across temperatures, producing Arrhenius E_a = (46.8 ± 3.1) kJ mol⁻¹.',
          noteZh: '考官评析：引入独立方法交叉验证排除单仪器系统漂移，体现化学 EE 高档素养。',
          noteEn: 'Examiner Note: Cross-method verification guards against matrix absorbance interference.'
        },
        {
          stage: 'critique', hZh: '系统误差与机理评判', hEn: 'Evaluation & Mechanism',
          bodyZh: '80 °C 组后期残差轻微上翘，提示溶解氧耗尽后氧化速率转受氧气扩散控制，不再严格维持单一准一级反应；同时果汁自身酸性（pH ≈ 3.4）对还原型存在保护作用。',
          bodyEn: 'Late-stage 80 °C residuals curved slightly upward, consistent with dissolved-oxygen depletion shifting the regime away from strict pseudo-first-order kinetics.',
          noteZh: '考官评析：从动力学曲线偏离直接反推溶解氧传质限制，分析深入。',
          noteEn: 'Examiner Note: Connects residual curvature to mass-transfer oxygen limits rather than vague error statements.'
        },
        {
          stage: 'reflection', hZh: 'RPPF 反思摘录', hEn: 'RPPF Reflection Excerpt',
          bodyZh: '初期纯用淀粉-碘滴定时发现橙汁浑浊度干扰终点判定；与导师讨论后增加离心过滤步骤并引入 DCPIP 对比标定，彻底解决了主观变色误判问题。',
          bodyEn: 'Pulp turbidity obscured starch–iodine endpoints during preliminary runs. Adding centrifugation and DCPIP cross-calibration eliminated subjective endpoint drift.',
          noteZh: '考官评析：清晰展示实验室故障诊断与方案升级历程。',
          noteEn: 'Examiner Note: Documents a real analytical-chemistry bottleneck resolved via methodological rigor.'
        }
      ]
    }
  ];

  /* ---------------- 8 Official Exam-Board Specimen & Exemplar Archives ---------------- */
  const OFFICIAL_REPOS = [
    {
      board: 'College Board',
      curriculum: 'AP',
      nameZh: 'AP Research 官方历年真题与学生范文',
      nameEn: 'AP Research Past Exam Questions & Sample Responses',
      url: 'https://apcentral.collegeboard.org/courses/ap-research/exam/past-exam-questions',
      contentsZh: '公开释放的多年度高、中、低分学术论文（Academic Paper）全文与考官逐项打分评论。',
      contentsEn: 'Released high/mid/low student Academic Papers paired with official reader scoring commentaries.',
      howToUseZh: '重点对照高分与中分样卷在 Method Alignment 与 Gap Statement 段落上的写法差异。',
      howToUseEn: 'Compare high- vs. mid-band papers specifically on gap justification and method alignment.'
    },
    {
      board: 'College Board',
      curriculum: 'AP',
      nameZh: 'AP Seminar 官方历年 IWA / IRR 样卷',
      nameEn: 'AP Seminar Past Exam Questions & Sample Responses',
      url: 'https://apcentral.collegeboard.org/courses/ap-seminar/exam/past-exam-questions',
      contentsZh: '包含多份官方评分后的 IWA、IRR 学生答卷、评分细则（Rubric）及刺激材料说明。',
      contentsEn: 'Scored student IWA and IRR samples, official rubrics, and stimulus packet references.',
      howToUseZh: '重点观察高分样卷如何在同一自然段内交叉综合多视角证据而非分段堆砌。',
      howToUseEn: 'Study how top responses weave contrasting lenses within shared paragraphs rather than listing sources.'
    },
    {
      board: 'AQA',
      curriculum: 'A-Level',
      nameZh: 'AQA EPQ (7993) 官方评估资源与范例',
      nameEn: 'AQA EPQ (7993) Assessment Resources & Exemplars',
      url: 'https://www.aqa.org.uk/subjects/projects/project-qualification/EPQ-7993/assessment-resources',
      contentsZh: '提供官方评分标准、Production Log 填写规范、考官报告与部分示范材料。',
      contentsEn: 'Official specifications, Production Log forms, examiner reports, and exemplar guidance.',
      howToUseZh: '动笔前先通读近两年 Examiner Report，避开官方反复点名的 AO2/AO4 常见失分点。',
      howToUseEn: 'Read recent examiner reports before drafting to avoid recurring AO2 and AO4 pitfalls.'
    },
    {
      board: 'Pearson Edexcel',
      curriculum: 'A-Level',
      nameZh: 'Edexcel Level 3 EPQ 官方课程与样卷页面',
      nameEn: 'Pearson Edexcel Level 3 EPQ Qualification Hub',
      url: 'https://qualifications.pearson.com/en/qualifications/edexcel-project-qualification/level-3.html',
      contentsZh: '包含 Dissertation 与 Artefact 两类项目的官方大纲、评估网格与教学支持文件。',
      contentsEn: 'Official specifications, grading grids, and guidance for both Dissertation and Artefact routes.',
      howToUseZh: '若做工程或软件作品（Artefact），对照官方要求确保书面评估与设计迭代日志完整。',
      howToUseEn: 'Essential for Artefact projects to balance written evaluation against documented build iterations.'
    },
    {
      board: 'IBO',
      curriculum: 'IB',
      nameZh: 'IB DP 官方课程总览与学科简报',
      nameEn: 'IBO Diploma Programme Curriculum & Subject Briefs',
      url: 'https://www.ibo.org/programmes/diploma-programme/curriculum/',
      contentsZh: '覆盖六大学科组官方 Subject Brief、评估权重与最新大纲变化摘要（含数理化生新大纲）。',
      contentsEn: 'Official Subject Briefs across all six groups detailing assessment weights and syllabus updates.',
      howToUseZh: '立题前核对本学科最新 IA 评估标准与字数/页数硬性上限，避免误用旧版评分项。',
      howToUseEn: 'Verify current IA criteria weights and strict page/word limits before finalizing your topic.'
    },
    {
      board: 'IBO',
      curriculum: 'IB',
      nameZh: 'IB Extended Essay 官方框架与 RPPF 指南',
      nameEn: 'IBO Extended Essay Framework & RPPF Guide',
      url: 'https://www.ibo.org/programmes/diploma-programme/curriculum/dp-core/extended-essay/',
      contentsZh: '说明 EE 选题方向、三次强制反思（RPPF）以及 Criterion E 参与度评估核心框架。',
      contentsEn: 'Official overview of EE expectations, the three RPPF reflections, and Criterion E assessment.',
      howToUseZh: '对照三次反思（首次、中期、Viva Voce）的提问焦点，提前留存阶段性决策笔记。',
      howToUseEn: 'Keep dated decision notes from day one to substantiate all three RPPF reflection milestones.'
    },
    {
      board: 'Cambridge',
      curriculum: 'IGCSE',
      nameZh: 'IGCSE Global Perspectives (0457) 样卷与真题',
      nameEn: 'Cambridge IGCSE Global Perspectives (0457) Past Papers',
      url: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-global-perspectives-0457/past-papers/',
      contentsZh: '官方释放的历年试卷、评分标准（Mark Scheme）及 Examiner Reports。',
      contentsEn: 'Official past papers, mark schemes, and examiner reports for IGCSE Global Perspectives.',
      howToUseZh: '结合 Mark Scheme 核对 Individual Report 对来源评判与观点转变反思的评分等级。',
      howToUseEn: 'Align Individual Report source critiques and reflection paragraphs with mark-scheme bands.'
    },
    {
      board: 'Cambridge',
      curriculum: 'A-Level',
      nameZh: 'Cambridge International Project (IPQ 9980)',
      nameEn: 'Cambridge International Project Qualification (IPQ 9980)',
      url: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-project-qualification-9980/',
      contentsZh: '独立研究报告（≤5000 词）的官方大纲、研究日志（Research Log）规范与评分说明。',
      contentsEn: 'Syllabus, Research Log requirements, and assessment guidance for the 5,000-word IPQ report.',
      howToUseZh: '与 EPQ 高度互补，可参考其研究日志结构记录文献筛选与方法调整依据。',
      howToUseEn: 'Useful reference alongside EPQ for structuring auditable research-log decision entries.'
    }
  ];

  /* ---------------- 6 Critique & Reflection Comparison Cases ---------------- */
  const REFLECTION_CASES = [
    {
      curriculum: 'IB EE',
      criterion: 'Criterion E · RPPF',
      titleZh: '过程挫折与方案转向的记录深度',
      titleEn: 'Documenting Research Pivots in the RPPF',
      weakZh: '“在写论文过程中我遇到了很多困难，比如找数据很慢，也改了好几次大纲。通过导师帮助我坚持完成了写作，这段经历锻炼了我的时间管理能力。”',
      weakEn: '“I faced many difficulties finding data and changed my outline several times. With my supervisor’s help I persevered and improved my time-management skills.”',
      strongZh: '“初次采集餐厅财务报表遭普遍拒答后，我放弃直接询问利润率，改用公开菜单价格追踪配合匿名排班问卷，使有效样本回收率由 19% 升至 74%，并据此补充讨论了份量缩减这一隐性成本渠道。”',
      strongEn: '“After restaurant owners declined financial-statement requests, pivoting to public menu tracking and anonymous shift-band surveys lifted response from 19% to 74% and surfaced portion-size shrinkage as an unmeasured margin.”',
      diagnosisZh: '考官评分分界：左侧属泛泛而谈的情绪与自律总结；右侧展示了“证据阻滞 → 具体策略修正 → 可量化结果影响”，体现真正的学术决策过程。',
      diagnosisEn: 'Examiner Distinction: Descriptive diary prose earns low marks; top Criterion E reflections pair obstacles with concrete methodological pivots and measurable consequences.'
    },
    {
      curriculum: 'IB Math IA',
      criterion: 'Criterion D · Reflection',
      titleZh: '数学模型的适用边界而非感想堆砌',
      titleEn: 'Mathematical Boundary Reflection vs. Generic Praise',
      weakZh: '“拟合结果和真实数据非常接近，说明数学在现实生活中非常有用。通过这次探索我更喜欢微积分了，将来还想继续深入学习。”',
      weakEn: '“The curve fits the data very closely, proving math is useful in real life. I now enjoy calculus more and hope to study it further.”',
      strongZh: '“二次模型在 160 mg 以上呈现生理上不合理的回升，暴露了多项式外推的风险。改为带水平渐近线的指数衰减模型后，残差在全区间趋于随机，但仍未纳入个体耐受度这一随机效应。”',
      strongEn: '“The quadratic model turned upward above 160 mg—an unphysical artifact of polynomial extrapolation. Switching to a shifted exponential stabilized residuals, though individual tolerance remains unmodeled.”',
      diagnosisZh: '考官评分分界：高分 Criterion D 必须回扣特定方程、残差现象或假设失效区间，而非抒发个人兴趣。',
      diagnosisEn: 'Examiner Distinction: Effective Math IA reflection interrogates equation assumptions and extrapolation failure directly.'
    },
    {
      curriculum: 'IB Science IA',
      criterion: 'Evaluation',
      titleZh: '“系统误差 + 偏差方向 + 改进措施”闭环',
      titleEn: 'Directional Systematic Error vs. “Human Error”',
      weakZh: '“实验测得的活化能比文献低，可能是存在人为读数误差、环境干扰或仪器不够精确。以后应该多做几次实验、更仔细地操作来减小误差。”',
      weakEn: '“The measured activation energy is lower than literature due to human error and imprecise equipment. Doing more trials more carefully would improve accuracy.”',
      strongZh: '“318 K 高温点持续位于回归线下方，归因于比色皿移入室温腔体后约 1.4 °C 的自然降温，使表观速率常数 k 系统性偏低；增加重复次数无法消除此偏差，须改用恒温水浴夹套槽。”',
      strongEn: '“Points at 318 K fall consistently below the line, reflecting ~1.4 °C cooling inside the room-temperature chamber that systematically lowers apparent k. Extra trials cannot fix this; a jacketed cuvette holder is required.”',
      diagnosisZh: '考官评分分界：“多做几次”仅能抑制随机误差，无法修正系统误差。明确区分两类误差并给出方向性判断是满分关键。',
      diagnosisEn: 'Examiner Distinction: Repeating trials reduces random scatter, not directional bias. Pinpointing physical bias direction secures top Evaluation marks.'
    },
    {
      curriculum: 'A-Level EPQ',
      criterion: 'AO1 / AO4 · Production Log',
      titleZh: '以指标约束驱动的工程权衡记录',
      titleEn: 'Metric-Driven Engineering Trade-Offs',
      weakZh: '“我觉得 ResNet 模型太复杂了，跑起来有点慢，后来老师建议换一个更简单的模型，我觉得新模型效果挺好，界面也变流畅了。”',
      weakEn: '“ResNet felt too complex and slow, so my supervisor suggested a simpler model which worked nicely and felt smoother.”',
      strongZh: '“实测 ResNet-50 在目标平板单帧耗时 3.8 s，超出基层门诊单次筛查容忍阈值（<1 s）。改用 INT8 量化 MobileNetV3 后延迟降至 0.42 s，代价为敏感度微降 1.2 pp，经风险评估后予以采纳。”',
      strongEn: '“ResNet-50 averaged 3.8 s/image on target hardware, exceeding the <1 s clinic threshold. Quantized MobileNetV3 cut latency to 0.42 s at a 1.2 pp sensitivity cost—an explicit deployment trade-off.”',
      diagnosisZh: '考官评分分界：EPQ 的 AO1/AO4 核查学生是否自主依据证据做出决策，而非被动执行导师口头建议。',
      diagnosisEn: 'Examiner Distinction: Shows independent, threshold-backed decision ownership rather than passive deference to advice.'
    },
    {
      curriculum: 'AP Research',
      criterion: 'Limitations & POD',
      titleZh: '划定结论失效条件而非机械免责',
      titleEn: 'Bounding External Validity vs. Generic Caveats',
      weakZh: '“由于时间有限，我的样本只在本地采集，可能不能代表全世界所有城市，所以研究存在一定局限性，未来可以继续扩大样本范围。”',
      weakEn: '“Because of limited time, my sample covers only one local area and may not represent all cities worldwide. Future work should use a larger sample.”',
      strongZh: '“风速超过 3.2 m/s 时两街区温差骤降至 0.4 °C 以下，表明水平平流主导热交换并抵消冷屋面收益；因此本研究结论仅适用于静风/微风型内陆城区，不宜直接推广至强风沿海城市。”',
      strongEn: '“Above 3.2 m/s wind speed, inter-block cooling collapsed below 0.4 °C as advection dominated radiative reflection. Findings apply strictly to low-wind inland blocks, not breezy coastal cities.”',
      diagnosisZh: '考官评分分界：指出具体物理/环境阈值在何处削弱结论，远比模板化的“样本局限”具学术说服力。',
      diagnosisEn: 'Examiner Distinction: Replaces boilerplate disclaimers with the exact empirical condition bounding generalizability.'
    },
    {
      curriculum: 'IB TOK',
      criterion: 'Implications',
      titleZh: '认识论收束而非相对主义和稀泥',
      titleEn: 'Nuanced Synthesis vs. Relativist Hedges',
      weakZh: '“综上所述，定量化既有优点也有缺点，具体好不好取决于不同人的视角以及不同的学科领域，我们应该客观看待。”',
      weakEn: '“In conclusion, quantification has both pros and cons depending on personal perspective and discipline, so we should view it objectively.”',
      strongZh: '“定量指标本身并无善恶；风险出现在代理指标取代研究对象之时。知识者在使用数值论证时，应同步说明该指标压缩了哪一维度，并据此限定结论的确定性等级。”',
      strongEn: '“Quantitative metrics are neither inherently good nor flawed; risk arises when a proxy supplants the phenomenon. Responsible knowers state what each scale omits and calibrate certainty accordingly.”',
      diagnosisZh: '考官评分分界：左侧以“看情况”逃避判断；右侧给出清晰的条件性判据与知识者责任。',
      diagnosisEn: 'Examiner Distinction: Rejects empty relativism in favor of a clear, actionable epistemological criterion.'
    }
  ];

  global.ICExemplarsData = { EXEMPLARS, OFFICIAL_REPOS, REFLECTION_CASES };
  global.IBExemplarsData = global.ICExemplarsData;
})(window);
