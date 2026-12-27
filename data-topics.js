/**
 * ICStudio — Cross-Curriculum Topic Blueprints (IB · A-Level/EPQ · AP · IGCSE/MYP) & 35 Official TOK Prompts
 * SPDX-License-Identifier: MIT
 */
(function (global) {
  'use strict';

  const TOPICS = [
    // --- IA (16) ---
    {
      id: 'ia-math-aa-1', curriculum: 'IB', type: 'IA', subject: 'Math AA HL', group: 'Group 5', limit: '12–20 pp',
      titleZh: '基于傅里叶级数与相位频谱分析小提琴与钢琴的音色差异',
      titleEn: 'Distinguishing Violin and Piano Timbre via Fourier Series and Harmonic Spectra',
      rqZh: '在相同基频（A4 = 440 Hz）下，小提琴与钢琴声波的前 12 阶谐波振幅比例及傅里叶重构误差如何量化两者音色差异？',
      rqEn: 'To what extent do the first 12 harmonic amplitudes and Fourier reconstruction residuals quantify timbre differences between violin and piano at A4 (440 Hz)?',
      criteriaZh: ['C (Personal Engagement)', 'D (Reflection)', 'E (Use of Mathematics HL)'],
      pitfallsZh: '避免仅套用公式不解释吉布斯现象；建议对比窗函数（Hann）对频谱泄漏的影响。',
      tools: ['Python', 'LaTeX', 'Plotter'], wbTab: 'code', wbPreset: 'ode'
    },
    {
      id: 'ia-math-aa-2', curriculum: 'IB', type: 'IA', subject: 'Math AA SL', group: 'Group 5', limit: '12–20 pp',
      titleZh: '用旋转体与参数曲线建模花瓶容积与重心稳定性',
      titleEn: 'Modelling Ceramic Vase Volume and Centre-of-Mass Stability with Parametric Curves',
      rqZh: '分段三次样条拟合与高阶多项式拟合在估算非对称陶瓷花瓶容积及倾覆临界角上的误差差异有多大？',
      rqEn: 'How accurately do piecewise cubic splines versus high-degree polynomials model the volume and tipping angle of a ceramic vase?',
      criteriaZh: ['A (Presentation)', 'B (Math Comm)', 'E (Use of Math)'],
      pitfallsZh: '务必实测真实花瓶排水体积做误差验证，而非只停留在软件绘图标注。',
      tools: ['Python', 'LaTeX', 'Plotter'], wbTab: 'plot', wbPreset: 'damped'
    },
    {
      id: 'ia-math-ai-1', curriculum: 'IB', type: 'IA', subject: 'Math AI HL', group: 'Group 5', limit: '12–20 pp',
      titleZh: '马尔可夫链与蒙特卡洛模拟预测城市地铁早高峰拥挤度',
      titleEn: 'Predicting Metro Rush-Hour Congestion with Markov Chains and Monte Carlo Simulation',
      rqZh: '基于实际客流转移概率矩阵，引入随机扰动后地铁核心换乘站达到稳态拥堵的时间分布如何变化？',
      rqEn: 'How does stochastic perturbation in transition matrices affect steady-state congestion times at a major metro interchange?',
      criteriaZh: ['C (Engagement)', 'D (Reflection)', 'E (Math AI HL)'],
      pitfallsZh: '应检验马尔可夫无记忆假设是否合理，并做灵敏度分析。',
      tools: ['R', 'Python', 'Typst'], wbTab: 'code', wbPreset: 'montecarlo'
    },
    {
      id: 'ia-math-ai-2', curriculum: 'IB', type: 'IA', subject: 'Math AI SL', group: 'Group 5', limit: '12–20 pp',
      titleZh: '咖啡因摄入量与大学生反应速度的非线性回归与假设检验',
      titleEn: 'Nonlinear Regression and Hypothesis Testing of Caffeine Intake vs. Reaction Time',
      rqZh: '不同剂量咖啡因（0–200 mg）与视觉反应时间的关联更符合指数衰减还是二次极值模型？',
      rqEn: 'Does an exponential decay or quadratic model better capture the relationship between caffeine dose (0–200 mg) and visual reaction time?',
      criteriaZh: ['B (Comm)', 'D (Reflection)', 'E (Stats)'],
      pitfallsZh: '检查正态性与方差齐性前提，并讨论混杂变量（睡眠时长）。',
      tools: ['R', 'Plotter', 'Typst'], wbTab: 'code', wbPreset: 'chisquare'
    },
    {
      id: 'ia-phys-1', curriculum: 'IB', type: 'IA', subject: 'Physics HL', group: 'Group 4', limit: '≤ 3000 w',
      titleZh: '铝板厚度对涡流磁阻尼系数的影响规律探究',
      titleEn: 'Effect of Aluminium Plate Thickness on Eddy-Current Magnetic Damping Coefficient',
      rqZh: '在固定强磁铁释放高度与气隙下，铝板厚度（1.0–8.0 mm）如何影响单摆的指数阻尼衰减常数 γ？',
      rqEn: 'How does aluminium plate thickness (1.0–8.0 mm) affect the exponential damping constant γ of a swinging neodymium magnet pendulum?',
      criteriaZh: ['Research Design', 'Data Analysis', 'Conclusion & Evaluation'],
      pitfallsZh: '注意线性化 ln(A) vs t 时必须传播误差棒并绘出最大/最小斜率线。',
      tools: ['Plotter', 'Python', 'LaTeX'], wbTab: 'plot', wbPreset: 'damped'
    },
    {
      id: 'ia-phys-2', curriculum: 'IB', type: 'IA', subject: 'Physics SL', group: 'Group 4', limit: '≤ 3000 w',
      titleZh: '温度对蔗糖水溶液折射率与旋光率关系的定量研究',
      titleEn: 'Temperature Dependence of Refractive Index in Aqueous Sucrose Solutions',
      rqZh: '在 10 °C 至 55 °C 范围内，温度变化如何改变 40% w/w 蔗糖溶液对 635 nm 激光的折射率？',
      rqEn: 'How does solution temperature (10–55 °C) affect the refractive index of 40% w/w aqueous sucrose at 635 nm?',
      criteriaZh: ['Data Analysis', 'Evaluation'],
      pitfallsZh: '关注斯涅尔定律角度测量的绝对误差传播与热胀冷缩导致的浓度漂移。',
      tools: ['Plotter', 'LaTeX'], wbTab: 'plot', wbPreset: 'damped'
    },
    {
      id: 'ia-chem-1', curriculum: 'IB', type: 'IA', subject: 'Chemistry HL', group: 'Group 4', limit: '≤ 3000 w',
      titleZh: '基于阿伦尼乌斯方程测定结晶紫碱解反应的活化能',
      titleEn: 'Determining Activation Energy of Crystal Violet Alkaline Hydrolysis via Arrhenius Plot',
      rqZh: '在 20–45 °C 温度区间，采用分光光度法测得结晶紫与 NaOH 反应的活化能与文献值偏差是多少？',
      rqEn: 'How accurately does spectrophotometric tracking from 20–45 °C determine the activation energy of crystal violet fading in NaOH?',
      criteriaZh: ['Research Design', 'Data Analysis', 'Evaluation'],
      pitfallsZh: '需先验证准一级反应条件（[NaOH] 过量 ≥ 100 倍）及比尔-朗伯定律线性区。',
      tools: ['Plotter', 'Python', 'LaTeX'], wbTab: 'plot', wbPreset: 'arrhenius'
    },
    {
      id: 'ia-chem-2', curriculum: 'IB', type: 'IA', subject: 'Chemistry SL', group: 'Group 4', limit: '≤ 3000 w',
      titleZh: '不同冲泡温度与时间对绿茶维生素 C 降解速率的影响',
      titleEn: 'Effect of Brewing Temperature on Ascorbic Acid Degradation Kinetics in Green Tea',
      rqZh: '在 60–95 °C 冲泡温度下，碘量滴定法测得的绿茶抗坏血酸表观保留率如何随温度变化？',
      rqEn: 'How does brewing temperature (60–95 °C) influence ascorbic acid retention in green tea determined by iodometric titration?',
      criteriaZh: ['Research Design', 'Evaluation'],
      pitfallsZh: '必须设立空白对照排除多酚对碘滴定的干扰，并量化终点判色系统误差。',
      tools: ['Plotter', 'Typst'], wbTab: 'plot', wbPreset: 'arrhenius'
    },
    {
      id: 'ia-bio-1', curriculum: 'IB', type: 'IA', subject: 'Biology HL', group: 'Group 4', limit: '≤ 3000 w',
      titleZh: 'pH 与竞争性抑制剂对过氧化氢酶米氏常数 Km 的影响',
      titleEn: 'Effect of pH on Apparent Km and Vmax of Catalase Using Michaelis-Menten Kinetics',
      rqZh: '在 pH 5.0–9.0 梯度下，马铃薯过氧化氢酶分解 H₂O₂ 的初速率与表观 Km 如何演变？',
      rqEn: 'How does buffer pH (5.0–9.0) alter the initial reaction velocity and apparent Km of potato catalase?',
      criteriaZh: ['Data Analysis', 'Evaluation'],
      pitfallsZh: '优先用非线性米氏拟合，讨论双倒数（Lineweaver-Burk）放大低浓度误差的弊端。',
      tools: ['Plotter', 'R', 'LaTeX'], wbTab: 'plot', wbPreset: 'enzyme'
    },
    {
      id: 'ia-bio-2', curriculum: 'IB', type: 'IA', subject: 'Biology SL', group: 'Group 4', limit: '≤ 3000 w',
      titleZh: 'LED 光谱波长对小球藻光合释氧速率的影响',
      titleEn: 'Impact of Narrow-Band LED Wavelength on Photosynthetic Oxygen Evolution in Chlorella',
      rqZh: '在等光子通量密度（PPFD）下，蓝光、绿光、红光及白光 LED 对藻球释氧速率有何显著差异？',
      rqEn: 'To what extent does LED wavelength (450, 525, 660 nm) affect oxygen evolution rate in immobilized Chlorella under equal PPFD?',
      criteriaZh: ['Research Design', 'Data Analysis'],
      pitfallsZh: '强调“等光量子通量”而非“等电功率”，并运行单因素 ANOVA 与 Tukey 检验。',
      tools: ['R', 'Plotter'], wbTab: 'code', wbPreset: 'chisquare'
    },
    {
      id: 'ia-cs-1', curriculum: 'IB', type: 'IA', subject: 'Computer Science', group: 'Group 4', limit: 'Criterion A–E',
      titleZh: '面向校园食堂的动态排队预测与排班优化 Web 应用',
      titleEn: 'Dynamic Queue Forecasting and Shift-Scheduling Web App for a Campus Canteen',
      rqZh: '如何设计并实现轻量级预测引擎，结合历史刷卡记录与实时窗口负载降低午餐高峰平均等待时长？',
      rqEn: 'How can a lightweight client-server forecasting system reduce peak lunch queue times using rolling-average and Poisson arrival models?',
      criteriaZh: ['A (Planning)', 'C (Development)', 'E (Evaluation)'],
      pitfallsZh: 'CS IA 必须有真实客户（Client）访谈与可量化的成功标准（Success Criteria）。',
      tools: ['Python', 'Typst'], wbTab: 'code', wbPreset: 'montecarlo'
    },
    {
      id: 'ia-econ-1', curriculum: 'IB', type: 'IA', subject: 'Economics HL', group: 'Group 3', limit: '3× ≤ 800 w',
      titleZh: '碳税上调对欧洲航空短途票价与替代铁路需求的弹性评估',
      titleEn: 'Evaluating Short-Haul Flight Tax Policy and Cross-Price Elasticity with Rail',
      rqZh: '政府上调航空碳税（Key Concept: Intervention）能否有效纠正短途航空的负外部性？',
      rqEn: 'To what extent does raising short-haul aviation eco-taxes internalize negative externalities while preserving equity?',
      criteriaZh: ['Diagram', 'Evaluation', 'Key Concept'],
      pitfallsZh: '评论须紧密围绕选定的单一 Key Concept，并配准确标注坐标与阴影区的经济学图形。',
      tools: ['Plotter', 'Typst'], wbTab: 'plot', wbPreset: 'demand'
    },
    {
      id: 'ia-econ-2', curriculum: 'IB', type: 'IA', subject: 'Economics SL', group: 'Group 3', limit: '3× ≤ 800 w',
      titleZh: '美联储加息周期下的汇率传导与新兴市场输入性通胀',
      titleEn: 'US Rate-Hike Pass-Through, Exchange Rate Depreciation and Imported Inflation',
      rqZh: '央行紧缩性货币政策（Key Concept: Equilibrium）在应对成本推动型通胀时面临何种滞胀权衡？',
      rqEn: 'How effective is contractionary monetary policy in restoring price stability during supply-driven imported inflation?',
      criteriaZh: ['Terminology', 'Diagram', 'Evaluation'],
      pitfallsZh: '新闻文章发布时间必须在提交前 1 年内，且不可超过三篇来自同一领域。',
      tools: ['R', 'Typst'], wbTab: 'code', wbPreset: 'econ'
    },
    {
      id: 'ia-psych-1', curriculum: 'IB', type: 'IA', subject: 'Psychology HL', group: 'Group 3', limit: '≤ 2200 w',
      titleZh: 'Loftus & Palmer 车祸动词引导效应的数字化复现实验',
      titleEn: 'Digital Replication of Loftus & Palmer (1974) Leading-Question Memory Distortion',
      rqZh: '问题动词强度（“撞击” vs “碰触”）是否显著提高受试者对视频车辆速度的估计值？',
      rqEn: 'Does the verb intensity ("smashed" vs. "contacted") in a post-event question significantly raise estimated vehicle speed?',
      criteriaZh: ['Exploration', 'Analysis', 'Evaluation'],
      pitfallsZh: '伦理审查（知情同意、事后 debrief、撤回权）是硬性要求。',
      tools: ['R', 'Python', 'Typst'], wbTab: 'code', wbPreset: 'chisquare'
    },
    {
      id: 'ia-hist-1', curriculum: 'IB', type: 'IA', subject: 'History HL', group: 'Group 3', limit: '≤ 2200 w',
      titleZh: '史料辩伪：1971 年布雷顿森林体系解体中的法国立场与美方叙事',
      titleEn: 'Historiography of the 1971 Nixon Shock: French vs. US Archival Perspectives',
      rqZh: '在多大程度上法国的外汇黄金兑换政策加速了 1971 年美元与黄金脱钩？',
      rqEn: 'To what extent did French gold-conversion demands accelerate the 1971 collapse of the Bretton Woods system?',
      criteriaZh: ['Source Evaluation (OPVL)', 'Investigation', 'Reflection'],
      pitfallsZh: 'Section 1 必须严格评述两份核心史料的 Origin, Purpose, Value, Limitation。',
      tools: ['Typst', 'LaTeX'], wbTab: 'doc', wbPreset: 'ee'
    },
    {
      id: 'ia-ess-1', curriculum: 'IB', type: 'IA', subject: 'ESS SL', group: 'Group 4/3', limit: '≤ 2250 w',
      titleZh: '城市公园不透水面积比例对微型热岛温度梯度的影响',
      titleEn: 'Impervious Surface Ratio and Urban Micro-Heat-Island Temperature Gradients',
      rqZh: '距公园水体与林荫中心不同距离处，不透水铺装占比与午后地表温差的相关性如何？',
      rqEn: 'How does the impervious surface ratio correlate with afternoon air temperature across urban park-to-street transects?',
      criteriaZh: ['Context', 'Planning', 'Results & Discussion'],
      pitfallsZh: '需要明确把具体科学数据与更广义的环境议题（SDG 11/13）挂钩。',
      tools: ['Plotter', 'R'], wbTab: 'code', wbPreset: 'regression'
    },

    // --- EE (8) ---
    {
      id: 'ee-math-1', curriculum: 'IB', type: 'EE', subject: 'Mathematics', group: 'EE', limit: '≤ 4000 w',
      titleZh: 'RSA 与椭圆曲线密码学（ECC）的代数结构与量子脆弱性对比',
      titleEn: 'Comparing Algebraic Security and Efficiency of RSA versus Elliptic Curve Cryptography',
      rqZh: '在相同经典安全强度（128-bit）下，有限域椭圆曲线离散对数问题如何实现比 RSA 更短的密钥长度？',
      rqEn: 'To what extent does the elliptic curve discrete logarithm problem provide superior key-length efficiency over integer factorization at equivalent security?',
      criteriaZh: ['A (Focus)', 'B (Knowledge)', 'C (Critical Thinking)'],
      pitfallsZh: '确保自己独立推导群运算结合律与模幂复杂度，避免堆砌科普段落。',
      tools: ['Python', 'LaTeX'], wbTab: 'doc', wbPreset: 'math'
    },
    {
      id: 'ee-phys-1', curriculum: 'IB', type: 'EE', subject: 'Physics', group: 'EE', limit: '≤ 4000 w',
      titleZh: '双摆混沌系统李雅普诺夫指数的实验追踪与 RK4 数值比对',
      titleEn: 'Experimental vs. RK4 Numerical Estimation of Lyapunov Exponents in a Double Pendulum',
      rqZh: '初始释放角差异如何影响双摆运动相空间发散速率与实验最大李雅普诺夫指数？',
      rqEn: 'How closely does an experimental video-tracked double pendulum match RK4 simulations in predicting its maximal Lyapunov exponent?',
      criteriaZh: ['A (Focus)', 'C (Critical Thinking)', 'D (Presentation)'],
      pitfallsZh: '避免做纯理论文献综述；实验 + 数值模拟双轨验证是拿 A 的关键。',
      tools: ['Python', 'Plotter', 'LaTeX'], wbTab: 'code', wbPreset: 'ode'
    },
    {
      id: 'ee-chem-1', curriculum: 'IB', type: 'EE', subject: 'Chemistry', group: 'EE', limit: '≤ 4000 w',
      titleZh: '掺杂二氧化钛光催化降解亚甲基蓝溶液的动力学优化',
      titleEn: 'Photocatalytic Degradation Kinetics of Methylene Blue Using Doped TiO2',
      rqZh: '不同氮掺杂浓度对 TiO₂ 在模拟可见光下降解亚甲基蓝的一级反应速率常数 k 有何影响？',
      rqEn: 'How does nitrogen-doping concentration affect the pseudo-first-order degradation rate constant of methylene blue under visible light?',
      criteriaZh: ['B (Knowledge)', 'C (Analysis)', 'E (Engagement)'],
      pitfallsZh: '务必包含暗吸附平衡对照实验，并说明 UV-Vis 标准曲线误差。',
      tools: ['Plotter', 'Python', 'LaTeX'], wbTab: 'plot', wbPreset: 'arrhenius'
    },
    {
      id: 'ee-bio-1', curriculum: 'IB', type: 'EE', subject: 'Biology', group: 'EE', limit: '≤ 4000 w',
      titleZh: '益生菌培养上清液对大肠杆菌抑菌圈直径的协同效应研究',
      titleEn: 'Synergistic Antimicrobial Activity of Probiotic Supernatants Against E. coli',
      rqZh: '乳酸菌与双歧杆菌复合发酵滤液在不同 pH 中和前后的抑菌效果是否显著大于单一菌株？',
      rqEn: 'To what extent does combining Lactobacillus and Bifidobacterium supernatants produce synergistic inhibition of E. coli beyond pure acid effects?',
      criteriaZh: ['A (Focus)', 'C (Analysis)', 'E (RPPF)'],
      pitfallsZh: '严守 IB 生物实验安全政策（禁止培养人体致病菌，仅用 K-12 等安全菌株）。',
      tools: ['R', 'Plotter'], wbTab: 'code', wbPreset: 'chisquare'
    },
    {
      id: 'ee-econ-1', curriculum: 'IB', type: 'EE', subject: 'Economics', group: 'EE', limit: '≤ 4000 w',
      titleZh: '地方最低工资上调对餐饮小微企业用工数量与菜单定价的传导',
      titleEn: 'Impact of Municipal Minimum-Wage Increases on Restaurant Employment and Menu Pricing',
      rqZh: '过去三年内最低工资标准调整在多大程度上通过价格转嫁而非裁员被城市独立餐饮业吸收？',
      rqEn: 'To what extent did a municipal minimum-wage hike translate into menu-price pass-through rather than employment reductions among independent cafés?',
      criteriaZh: ['A (Focus)', 'B (Knowledge)', 'C (Evaluation)'],
      pitfallsZh: 'EE 不能只是访谈几家店，需要结合一手问卷与公开宏观面板数据。',
      tools: ['R', 'Python', 'Typst'], wbTab: 'code', wbPreset: 'econ'
    },
    {
      id: 'ee-cs-1', curriculum: 'IB', type: 'EE', subject: 'Computer Science', group: 'EE', limit: '≤ 4000 w',
      titleZh: 'Transformer 量化（INT8 / INT4）在边缘端推理精度与延迟的权衡',
      titleEn: 'Accuracy–Latency Trade-offs of Post-Training INT8/INT4 Quantization on Edge Devices',
      rqZh: '针对小型文本分类 Transformer，不同后训练量化位宽在 Raspberry Pi 5 上造成的 F1 损失与吞吐收益比如何？',
      rqEn: 'To what extent does post-training INT8 versus INT4 quantization preserve F1 accuracy while reducing inference latency on ARM edge hardware?',
      criteriaZh: ['C (Critical Thinking)', 'D (Presentation)'],
      pitfallsZh: 'CS EE 注重“计算机科学问题验证与基准测试”，而非软件工程功能堆叠。',
      tools: ['Python', 'Plotter', 'LaTeX'], wbTab: 'code', wbPreset: 'regression'
    },
    {
      id: 'ee-hist-1', curriculum: 'IB', type: 'EE', subject: 'History', group: 'EE', limit: '≤ 4000 w',
      titleZh: '1920 年代无线电广播普及如何重塑美国跨区域政治竞选动员',
      titleEn: 'How Radio Broadcasting Reshaped US Presidential Campaign Mobilization in the 1920s',
      rqZh: '1924–1932 年间商业广播网络的扩张如何改变主要政党的演说修辞与选民参与度？',
      rqEn: 'To what extent did commercial radio expansion between 1924 and 1932 transform presidential campaign rhetoric and regional voter turnout?',
      criteriaZh: ['A (Focus)', 'C (Evaluation)', 'D (Structure)'],
      pitfallsZh: '紧扣史料互证，避免写泛泛的“科技发展史”。',
      tools: ['Typst'], wbTab: 'doc', wbPreset: 'ee'
    },
    {
      id: 'ee-ws-1', curriculum: 'IB', type: 'EE', subject: 'World Studies', group: 'EE', limit: '≤ 4000 w',
      titleZh: '全球半导体供应链重塑与地区能源转型政策的交叉效应',
      titleEn: 'Interplay Between Semiconductor Supply-Chain Re-shoring and Regional Renewable Policy',
      rqZh: '晶圆厂高耗能扩张如何在经济学与环境科学视角下影响东亚及欧洲的碳中和路径？',
      rqEn: 'How do semiconductor fab expansions affect regional decarbonization targets through the lenses of Economics and ESS?',
      criteriaZh: ['Interdisciplinary Integration', 'C (Critical Thinking)'],
      pitfallsZh: 'World Studies 必须明确整合两个 DP 学科的理论工具，且具备全球-本地双重尺度。',
      tools: ['R', 'Typst'], wbTab: 'code', wbPreset: 'econ'
    },

    // --- TOK Essay (4) ---
    {
      id: 'tok-essay-1', curriculum: 'IB', type: 'TOK Essay', subject: 'TOK Essay', group: 'TOK', limit: '≤ 1600 w',
      titleZh: '“不可测量的事物就不具备知识价值吗？”——自然科学与艺术的双重视角',
      titleEn: 'Can knowledge that resists quantification hold equal validity? Natural Sciences & The Arts',
      rqZh: '以物理学中的熵/不确定性与当代艺术批评为例，探讨定量化在构建可靠知识中的边界。',
      rqEn: 'Evaluate the role and limits of quantification in producing reliable knowledge across Natural Sciences and The Arts.',
      criteriaZh: ['Focus on Title', 'AOK Comparison', 'Counterclaims'],
      pitfallsZh: '避免堆砌名言或百科案例；每个 RLS（现实案例）都要紧扣知识问题（KQ）展开。',
      tools: ['Typst', 'LaTeX'], wbTab: 'doc', wbPreset: 'tok'
    },
    {
      id: 'tok-essay-2', curriculum: 'IB', type: 'TOK Essay', subject: 'TOK Essay', group: 'TOK', limit: '≤ 1600 w',
      titleZh: '历史学与数学中“共识”是否必然等价于“真理”？',
      titleEn: 'Does consensus equate to truth in History and Mathematics?',
      rqZh: '剖析欧几里得第五公设与历史修正主义案例，论证公理共识与证据共识的认识论差异。',
      rqEn: 'Compare axiomatic consensus in Mathematics with evidentiary consensus in History using concrete RLS.',
      criteriaZh: ['Epistemic Depth', 'Counterclaims', 'Implications'],
      pitfallsZh: '不要把“数学”简单写成“绝对客观、永不出错”，可引入非欧几何或哥德尔不完备定理。',
      tools: ['Typst', 'LaTeX'], wbTab: 'doc', wbPreset: 'tok'
    },
    {
      id: 'tok-essay-3', curriculum: 'IB', type: 'TOK Essay', subject: 'TOK Essay', group: 'TOK', limit: '≤ 1600 w',
      titleZh: '方法论的演进：AI 辅助发现是否在重塑科学“理解”的定义？',
      titleEn: 'Is AI-assisted discovery redefining what it means to "understand" in Science?',
      rqZh: '以 AlphaFold 蛋白质结构预测为例，反思预测准确率与人类因果解释之间的张力。',
      rqEn: 'Using AlphaFold as an RLS, evaluate whether high predictive accuracy constitutes scientific understanding without causal transparency.',
      criteriaZh: ['Tools & Technology', 'Implications'],
      pitfallsZh: '避免写成纯技术科普，核心始终落在“我们如何知道（How do we know）”。',
      tools: ['Typst'], wbTab: 'doc', wbPreset: 'tok'
    },
    {
      id: 'tok-essay-4', curriculum: 'IB', type: 'TOK Essay', subject: 'TOK Essay', group: 'TOK', limit: '≤ 1600 w',
      titleZh: '人文科学中的观察者偏差是缺陷还是洞见的来源？',
      titleEn: 'In Human Sciences, is observer bias a flaw to eliminate or a source of insight?',
      rqZh: '比较双盲随机对照试验与人类学参与式观察，讨论价值中立与同理心理解的权衡。',
      rqEn: 'Contrast double-blind RCTs with participant observation to assess how subjectivity shapes human-science knowledge.',
      criteriaZh: ['Perspectives', 'Methods & Tools'],
      pitfallsZh: '务必给出有力的反方论点并回答其对研究伦理与可重复性的影响。',
      tools: ['Typst'], wbTab: 'doc', wbPreset: 'tok'
    },

    // --- TOK Exhibition (4) ---
    {
      id: 'tok-ex-1', curriculum: 'IB', type: 'TOK Exhibition', subject: 'TOK Exhibition', group: 'TOK', limit: '≤ 950 w',
      titleZh: '题目 #20：个人经验与知识之间的关系是什么？（3 件具体物品策展）',
      titleEn: 'Prompt #20: What is the relationship between personal experience and knowledge?',
      rqZh: '物品组合：祖父手写航海日志 / 自身视力验光处方单 / 双语家庭词典批注页。',
      rqEn: 'Objects: Grandfather’s handwritten logbook / Personal optometry prescription / Annotated bilingual family dictionary.',
      criteriaZh: ['Specificity of Objects', 'Link to Prompt', 'Justification'],
      pitfallsZh: '每件物品必须极度具体（带时间、地点、个人上下文），切忌泛指“一张地图”或“一本书”。',
      tools: ['Typst'], wbTab: 'doc', wbPreset: 'tok'
    },
    {
      id: 'tok-ex-2', curriculum: 'IB', type: 'TOK Exhibition', subject: 'TOK Exhibition', group: 'TOK', limit: '≤ 950 w',
      titleZh: '题目 #16：有些知识应该被拒绝获取吗？',
      titleEn: 'Prompt #16: Should some knowledge not be sought on ethical grounds?',
      rqZh: '物品组合：CRISPR-Cas9 科学伦理峰会声明打印件 / 博物馆战时解码器展品照片 / 个人社交媒体隐私导出包。',
      rqEn: 'Objects: CRISPR summit moratorium print / Museum Enigma artifact photo / Personal social-media data export archive.',
      criteriaZh: ['Ethics', 'Justification'],
      pitfallsZh: '清晰区分“技术可行”与“认识论/伦理正当性”，并解释物品为何缺一不可。',
      tools: ['Typst'], wbTab: 'doc', wbPreset: 'tok'
    },
    {
      id: 'tok-ex-3', curriculum: 'IB', type: 'TOK Exhibition', subject: 'TOK Exhibition', group: 'TOK', limit: '≤ 950 w',
      titleZh: '题目 #2：是什么构成了知识的“确凿证据”？',
      titleEn: 'Prompt #2: What counts as good evidence for a claim?',
      rqZh: '物品组合：校实验室滴定移液管与误差记录本 / 庭审指纹比对教具卡片 / 家族口述史录音转录稿。',
      rqEn: 'Objects: Lab burette with raw uncertainty log / Forensic fingerprint card / Transcribed oral-history recording.',
      criteriaZh: ['Evidence', 'Context Specificity'],
      pitfallsZh: '避免三件物品讲同一个意思；应展现不同领域（科学/法律/历史）对“好证据”的异质标准。',
      tools: ['Typst'], wbTab: 'doc', wbPreset: 'tok'
    },
    {
      id: 'tok-ex-4', curriculum: 'IB', type: 'TOK Exhibition', subject: 'TOK Exhibition', group: 'TOK', limit: '≤ 950 w',
      titleZh: '题目 #29：是谁拥有知识？',
      titleEn: 'Prompt #29: Who owns knowledge?',
      rqZh: '物品组合：个人开源 GitHub GPL-3.0 协议截图 / 一份制药专利文献首页 / 奶奶手写家传食谱卡片。',
      rqEn: 'Objects: Personal GPL-3.0 repo license / Pharmaceutical patent front page / Handwritten grandmother’s recipe card.',
      criteriaZh: ['Power & Knowledge', 'Justification'],
      pitfallsZh: '紧扣“所有权”的法律、道德与共享维度，控制在 950 词上限内。',
      tools: ['Typst'], wbTab: 'doc', wbPreset: 'tok'
    }
,
    // --- A-Level & EPQ (8) ---
    {
      id: 'epq-ai-med', curriculum: 'A-Level', type: 'EPQ', subject: 'EPQ Dissertation', group: 'A-Level & EPQ', limit: '≤ 5000 w',
      titleZh: '深度学习在早期糖尿病视网膜病变筛查中的可解释性与临床公平性评估',
      titleEn: 'Explainability and Fairness of Deep Learning in Diabetic Retinopathy Screening',
      rqZh: '在基层医疗场景下，Grad-CAM 可解释模型能在多大程度上兼顾诊断敏感度与不同肤色人群的公平性？',
      rqEn: 'To what extent can Grad-CAM-enhanced CNNs balance diagnostic sensitivity with demographic fairness in primary retinopathy screening?',
      criteriaZh: ['AO1 Manage', 'AO2 Use Resources', 'AO3 Develop & Realise', 'AO4 Review'],
      pitfallsZh: 'EPQ 务必持续记录 Production Log（反思过程与选题迭代），单纯交终稿会丢失 AO1 与 AO4 大量分数。',
      tools: ['Python', 'LaTeX', 'Plotter'], wbTab: 'code', wbPreset: 'pca'
    },
    {
      id: 'epq-econ-1', curriculum: 'A-Level', type: 'EPQ', subject: 'EPQ Economics', group: 'A-Level & EPQ', limit: '≤ 5000 w',
      titleZh: '英国央行量化紧缩（QT）对长期国债收益率与中小企业融资成本的传导',
      titleEn: 'Bank of England Quantitative Tightening, Gilt Yields, and SME Borrowing Costs',
      rqZh: '2022–2025 年英国被动与主动量化紧缩政策如何改变长期融资利差及区域投资信心？',
      rqEn: 'How effectively did the Bank of England’s quantitative tightening transmit to gilt yields and SME credit spreads (2022–2025)?',
      criteriaZh: ['AO2 Critical Sources', 'AO3 Argumentation', 'AO4 Evaluation'],
      pitfallsZh: '注意区分同步发生的基准利率上调效应与资产负债表缩减（QT）的独立作用。',
      tools: ['R', 'Typst'], wbTab: 'code', wbPreset: 'econ'
    },
    {
      id: 'epq-eng-1', curriculum: 'A-Level', type: 'EPQ', subject: 'EPQ Artefact', group: 'A-Level & EPQ', limit: 'Artefact + 1500 w',
      titleZh: '基于 ESP32 与气压传感的便携式低成本防跌倒辅助装置原型设计',
      titleEn: 'Design and Validation of a Low-Cost ESP32 Fall-Detection Wearable Prototype',
      rqZh: '如何利用三轴加速度与气压高度差融合算法将老年人误报率降低至 2% 以下？',
      rqEn: 'How can sensor fusion of IMU acceleration and barometric pressure cut false-positive fall alerts below 2%?',
      criteriaZh: ['AO1 Project Plan', 'AO3 Prototype Testing', 'AO4 Review'],
      pitfallsZh: 'Artefact 类 EPQ 必须附带 ≥1000–1500 词的研究性报告与真实用户测试日志。',
      tools: ['Python', 'Plotter'], wbTab: 'code', wbPreset: 'montecarlo'
    },
    {
      id: 'epq-hist-1', curriculum: 'A-Level', type: 'EPQ', subject: 'EPQ History', group: 'A-Level & EPQ', limit: '≤ 5000 w',
      titleZh: '从皇家海军日志重新评估 1805 年特拉法加海战后的地中海制海权演变',
      titleEn: 'Reassessing Post-Trafalgar Mediterranean Sea Control Through Royal Navy Logs',
      rqZh: '特拉法加海战究竟是彻底终结法西海上威胁，还是加速了大陆封锁下的经济耗战？',
      rqEn: 'To what extent did Trafalgar permanently secure British naval hegemony versus shifting Anglo-French conflict to economic warfare?',
      criteriaZh: ['AO2 Source Critique', 'AO3 Synthesis', 'AO4 Review'],
      pitfallsZh: '建立清晰的源材料可靠性评估矩阵，平衡正反历史学派观点。',
      tools: ['Typst'], wbTab: 'doc', wbPreset: 'epq'
    },
    {
      id: 'al-phys-1', curriculum: 'A-Level', type: 'Coursework', subject: 'A-Level Physics', group: 'A-Level & EPQ', limit: 'PAG 12',
      titleZh: '利用驻波与激光衍射精确测定声波及光波波长与合成不确定度',
      titleEn: 'Precision Wavelength Determination via Standing Waves and Diffraction Gratings',
      rqZh: '在不同狭缝密度与屏距配置下，系统视差误差与随机读数误差如何共同决定波长相对不确定度？',
      rqEn: 'How do grating line density and screen distance affect the combined percentage uncertainty in measured optical wavelength?',
      criteriaZh: ['CPAC 1–5', 'Uncertainty Propagation', 'Linearization'],
      pitfallsZh: '始终用百分比误差组合公式计算合成不确定度，并避免小角度近似未检验便套用。',
      tools: ['Plotter', 'Uncertainty'], wbTab: 'uncert', wbPreset: 'damped'
    },
    {
      id: 'al-chem-1', curriculum: 'A-Level', type: 'Coursework', subject: 'A-Level Chemistry', group: 'A-Level & EPQ', limit: 'PAG 9/10',
      titleZh: '碘钟反应初始速率法测定反应级数与活化能（Arrhenius 线性化）',
      titleEn: 'Iodine Clock Kinetics: Reaction Orders and Arrhenius Activation Energy',
      rqZh: '在恒定总体积条件下，[I⁻] 与 [S₂O₈²⁻] 浓度变化如何揭示速率控制步与表观活化能？',
      rqEn: 'How do varying [I⁻] and [S₂O₈²⁻] concentrations reveal rate orders and activation energy in the persulfate-iodide clock?',
      criteriaZh: ['Rate Equation', 'Error Bars', 'Evaluation'],
      pitfallsZh: '记录室温波动对反应速率常数的指数级放大影响，必要时使用恒温水浴。',
      tools: ['Plotter', 'LaTeX'], wbTab: 'plot', wbPreset: 'arrhenius'
    },
    {
      id: 'al-bio-1', curriculum: 'A-Level', type: 'Coursework', subject: 'A-Level Biology', group: 'A-Level & EPQ', limit: 'PAG 11',
      titleZh: '不同渗透势蔗糖溶液对植物薄壁组织质壁分离率的方差分析',
      titleEn: 'Osmotic Potential and Plasmolysis Rates Analyzed via One-Way ANOVA',
      rqZh: '在 0.0–0.8 mol dm⁻³ 蔗糖梯度下，洋葱表皮细胞的质壁分离比例是否存在显著组间差异？',
      rqEn: 'To what extent does sucrose molarity (0.0–0.8 M) produce statistically significant differences in plasmolysis rates (ANOVA)?',
      criteriaZh: ['ANOVA / Stats', 'Controls', 'Microscopy'],
      pitfallsZh: '确保每个视野随机抽样至少 30 个细胞，并报告效应量 η² 与事后比较。',
      tools: ['Python', 'R'], wbTab: 'code', wbPreset: 'anova'
    },
    {
      id: 'al-fm-1', curriculum: 'A-Level', type: 'Coursework', subject: 'Further Maths', group: 'A-Level & EPQ', limit: 'Modeling',
      titleZh: 'SIR 传染病微分方程组的数值解、基本再生数 R₀ 与疫苗接种阈值',
      titleEn: 'SIR Epidemic Differential Equations, R₀ Stability, and Herd-Immunity Thresholds',
      rqZh: '当恢复率 γ 与传播率 β 改变时，群体免疫临界接种率如何决定疫情峰值高度与持续时间？',
      rqEn: 'How do transmission (β) and recovery (γ) parameters shift epidemic peak timing and the herd-immunity vaccination threshold?',
      criteriaZh: ['ODE Modeling', 'Sensitivity', 'Communication'],
      pitfallsZh: '明确讨论同质混合与固定总人口假设对真实城市传播建模的限制。',
      tools: ['Python', 'LaTeX'], wbTab: 'code', wbPreset: 'sir'
    },

    // --- AP Capstone & AP (6) ---
    {
      id: 'ap-res-1', curriculum: 'AP', type: 'AP Research', subject: 'AP Research', group: 'AP Capstone', limit: '4000–5000 w',
      titleZh: '高密度城市冷却屋面反照率对社区午后热岛强度的缓解效果实证',
      titleEn: 'Mitigating Urban Heat Islands via Cool-Roof Albedo in High-Density Districts',
      rqZh: '高反照率涂层屋面在多大程度上降低夏季午后 2 米空气温度并减少周边建筑峰值制冷负荷？',
      rqEn: 'To what extent do high-albedo cool roofs reduce afternoon 2m air temperatures and peak cooling demand across urban blocks?',
      criteriaZh: ['Context & Gap', 'Method Alignment', 'Evidence Synthesis'],
      pitfallsZh: 'AP Research 最看重清晰的 Literature Gap 与方法论对齐（为什么选这种统计/实验设计）。',
      tools: ['Python', 'Plotter', 'Citation'], wbTab: 'doc', wbPreset: 'apresearch'
    },
    {
      id: 'ap-res-2', curriculum: 'AP', type: 'AP Research', subject: 'AP Research', group: 'AP Capstone', limit: '4000–5000 w',
      titleZh: '短时正念呼吸干预对高中生考前皮质醇代理指标与工作记忆表现的影响',
      titleEn: 'Brief Mindfulness Breathing and Working-Memory Performance Under Exam Stress',
      rqZh: '考前 5 分钟盒式呼吸干预相比静坐对照能否显著提升高中生的数字广度测试得分并降低心率变异性压力？',
      rqEn: 'Does a 5-minute box-breathing intervention significantly improve digit-span working memory under simulated exam stress?',
      criteriaZh: ['IRB Ethics', 'Power & Sample', 'Limitations'],
      pitfallsZh: '涉及人类受试者必须完成学校 IRB 伦理审批与匿名知情同意书，并报告 Welch t 与效应量。',
      tools: ['R', 'Stats', 'Citation'], wbTab: 'code', wbPreset: 'chisquare'
    },
    {
      id: 'ap-sem-1', curriculum: 'AP', type: 'AP Seminar', subject: 'AP Seminar IWA', group: 'AP Capstone', limit: '≤ 2000 w',
      titleZh: '医疗分诊算法偏差：如何在临床效率与健康公平之间建立监管护栏',
      titleEn: 'Algorithmic Bias in Healthcare Triage: Balancing Efficiency and Clinical Equity',
      rqZh: '当预测算法依赖历史医疗支出作为疾病严重度代理指标时，监管机构应如何纠正系统性偏差？',
      rqEn: 'How should hospitals audit proxy-variable bias in AI triage systems without forfeiting emergency-room throughput gains?',
      criteriaZh: ['Lenses Synthesis', 'Credibility', 'Solution Feasibility'],
      pitfallsZh: 'IWA 必须有机结合官方 Stimulus Material 并在结尾给出具可操作性且讨论局限性的解决方案。',
      tools: ['Citation', 'Typst'], wbTab: 'cite', wbPreset: 'tok'
    },
    {
      id: 'ap-stat-1', curriculum: 'AP', type: 'Coursework', subject: 'AP Statistics', group: 'AP Capstone', limit: 'Project',
      titleZh: '多因素校园通勤方式选择调查：卡方独立性检验与置信区间推断',
      titleEn: 'Campus Commute Mode Choices: Chi-Squared Inference and Confidence Intervals',
      rqZh: '住校距离与天气因素是否独立于高中生选择自行车、公交或私家车通勤的概率分布？',
      rqEn: 'Are residential distance and weather conditions independent of high-schoolers’ daily commute mode choices?',
      criteriaZh: ['State-Plan-Do-Conclude', 'Conditions Check', 'Inference'],
      pitfallsZh: '严格遵循 AP Stats 四步法并核验期望频数 ≥ 5 与随机抽样条件。',
      tools: ['Stats', 'R'], wbTab: 'uncert', wbPreset: 'chisquare'
    },
    {
      id: 'ap-physc-1', curriculum: 'AP', type: 'Coursework', subject: 'AP Physics C', group: 'AP Capstone', limit: 'Lab Report',
      titleZh: '含空气阻力二次项的抛体轨迹数值积分与高速视频追踪对比',
      titleEn: 'Quadratic Air-Drag Projectile Motion: Numerical ODE vs. High-Speed Video',
      rqZh: '不同半径球体在高速运动下，二次阻力模型 F_d = -cv² 相比理想抛物线模型能降低多少落点预测误差？',
      rqEn: 'How much does adding quadratic drag (−cv²) reduce horizontal-range prediction error across spheres of varying radius?',
      criteriaZh: ['Calculus Model', 'Residual Plot', 'Error Analysis'],
      pitfallsZh: '展示阻力系数测量与雷诺数范围的讨论，同时附上残差图验证系统偏差是否消失。',
      tools: ['Python', 'Plotter', 'LaTeX'], wbTab: 'doc', wbPreset: 'imrad'
    },
    {
      id: 'ap-csa-1', curriculum: 'AP', type: 'Coursework', subject: 'AP CS A', group: 'AP Capstone', limit: 'Capstone',
      titleZh: '图算法基准对比：Dijkstra 与 A* 启发式函数在城市网格寻路中的性能权衡',
      titleEn: 'Pathfinding Benchmark: Dijkstra vs. A* Heuristics on Weighted Urban Grids',
      rqZh: '在障碍物密度 10%–45% 的加权网格上，曼哈顿与欧几里得启发式函数分别减少多少节点扩展数？',
      rqEn: 'Across 10–45% obstacle density grids, how do Manhattan vs. Euclidean A* heuristics compare in expanded nodes and runtime?',
      criteriaZh: ['Big-O Analysis', 'Benchmarking', 'Data Viz'],
      pitfallsZh: '确保启发式函数可采纳（Admissible）以免丢失最优路径保证。',
      tools: ['Python', 'Plotter'], wbTab: 'code', wbPreset: 'montecarlo'
    },

    // --- IGCSE & MYP (4) ---
    {
      id: 'myp-pp-1', curriculum: 'IGCSE', type: 'MYP Project', group: 'IGCSE & MYP', limit: '≤ 15 pp',
      titleZh: '开源盲文闪卡学习工具与触觉教具的社区共创设计与测试',
      titleEn: 'Open-Source Braille Flashcard Hardware and Companion Web Trainer',
      rqZh: '如何运用 3D 打印触觉字块与 Web 语音反馈帮助视障初学者提高字母识别准确率？',
      rqEn: 'How can 3D-printed tactile tiles paired with Web Audio cues boost beginner Braille character recognition?',
      criteriaZh: ['A Planning', 'B Applying Skills', 'C Reflecting'],
      pitfallsZh: 'MYP Personal Project 强调明确 Learning Goal 与 Product Goal，并完整展示 ATL 技能成长证据。',
      tools: ['Typst', 'Citation'], wbTab: 'doc', wbPreset: 'imrad'
    },
    {
      id: 'igcse-gp-1', curriculum: 'IGCSE', type: 'Global Perspectives', group: 'IGCSE & MYP', limit: '1500–2000 w',
      titleZh: '电子垃圾跨境转移：发展中地区循环经济与发达国家生产者责任延伸',
      titleEn: 'Cross-Border E-Waste Flows: Circular Economy vs. Producer Responsibility',
      rqZh: '比较欧盟 WEEE 指令与东南亚非正规拆解社区，哪种政策路径更能兼顾环境治理与生计保障？',
      rqEn: 'Should e-waste policy prioritize strict export bans or formalizing informal recycling sectors through extended producer responsibility?',
      criteriaZh: ['Global/National Perspectives', 'Source Evaluation', 'Course of Action'],
      pitfallsZh: '必须对比全球、国家、个人三个层面的真实视角，并引用经过可信度验证的多元来源。',
      tools: ['Citation', 'Typst'], wbTab: 'cite', wbPreset: 'tok'
    },
    {
      id: 'igcse-phys-1', curriculum: 'IGCSE', type: 'Coursework', group: 'IGCSE & MYP', limit: 'Lab Report',
      titleZh: '不同保温材料厚度与颜色对热水瓶冷却曲线的影响探究',
      titleEn: 'Thermal Insulation Thickness and Surface Colour Impact on Cooling Curves',
      rqZh: '在相同初始温度与环境气流下，铝箔包裹层数与泡沫厚度如何降低牛顿冷却常数 k？',
      rqEn: 'How do foil layers and foam thickness affect the exponential cooling rate constant of hot water?',
      criteriaZh: ['Fair Test', 'Graphing', 'Safety & Errors'],
      pitfallsZh: '注意每组重复测量并排除蒸发散热干扰（统一使用密封盖）。',
      tools: ['Plotter', 'Uncertainty'], wbTab: 'plot', wbPreset: 'damped'
    },
    {
      id: 'igcse-chem-1', curriculum: 'IGCSE', type: 'Coursework', group: 'IGCSE & MYP', limit: 'Lab Report',
      titleZh: '反应物表面积与温度对碳酸钙和稀盐酸生成二氧化碳速率的影响',
      titleEn: 'Surface Area and Temperature Effects on CaCO₃ + HCl Gas-Evolution Rate',
      rqZh: '使用粉末、小颗粒与大理石块在 20–50 °C 下进行对比，如何量化碰撞频率对初速率的影响？',
      rqEn: 'How do marble chip size and temperature affect the initial CO₂ evolution rate via gas-syringe tracking?',
      criteriaZh: ['Fair Test', 'Collision Theory', 'Conclusion'],
      pitfallsZh: '避免只凭总产气量下结论，应比较曲线初始斜率（Initial Rate）。',
      tools: ['Plotter', 'Typst'], wbTab: 'plot', wbPreset: 'enzyme'
    }
  ];

  // All 35 Official IB TOK Exhibition IA Prompts
  const TOK_PROMPTS = [
    { n: 1, en: 'What counts as knowledge?', zh: '什么构成了知识？' },
    { n: 2, en: 'Are some types of knowledge more useful than others?', zh: '某些类型的知识是否比其他类型更有用？' },
    { n: 3, en: 'What features of knowledge have an impact on its reliability?', zh: '知识的哪些特征会影响其可靠性？' },
    { n: 4, en: 'On what grounds might we doubt a claim?', zh: '我们依据什么理由可以怀疑一个主张？' },
    { n: 5, en: 'What counts as good evidence for a claim?', zh: '什么才算是一个主张的良好证据？' },
    { n: 6, en: 'How does the way that we organize or classify knowledge affect what we know?', zh: '我们组织或分类知识的方式如何影响我们所知道的内容？' },
    { n: 7, en: 'What are the implications of having, or not having, knowledge?', zh: '拥有或不拥有知识会带来什么影响？' },
    { n: 8, en: 'To what extent is certainty attainable?', zh: '确定性在多大程度上是可以达到的？' },
    { n: 9, en: 'Are some types of knowledge less open to interpretation than others?', zh: '某些类型的知识是否比其他类型更不容许解读？' },
    { n: 10, en: 'What challenges are raised by the dissemination and/or communication of knowledge?', zh: '知识的传播与交流带来了哪些挑战？' },
    { n: 11, en: 'Can new knowledge change established values or beliefs?', zh: '新知识能否改变既有的价值观或信仰？' },
    { n: 12, en: 'Is bias inevitable in the production of knowledge?', zh: '偏差在知识的生产过程中是否不可避免？' },
    { n: 13, en: 'How can we know that current knowledge is an improvement upon past knowledge?', zh: '我们如何知道当前的知识是对过去知识的改进？' },
    { n: 14, en: 'Does some knowledge belong only to particular communities of knowers?', zh: '某些知识是否只属于特定的认知者群体？' },
    { n: 15, en: 'What constraints are there on the pursuit of knowledge?', zh: '追求知识存在哪些限制？' },
    { n: 16, en: 'Should some knowledge not be sought on ethical grounds?', zh: '出于伦理考虑，有些知识是否不应该被追求？' },
    { n: 17, en: 'Why do we seek knowledge?', zh: '我们为什么追求知识？' },
    { n: 18, en: 'Are some things unknowable?', zh: '有些事物是不可知的吗？' },
    { n: 19, en: 'What counts as a good justification for a claim?', zh: '什么才算是一个主张的充分辩护？' },
    { n: 20, en: 'What is the relationship between personal experience and knowledge?', zh: '个人经验与知识之间是什么关系？' },
    { n: 21, en: 'What is the relationship between knowledge and culture?', zh: '知识与文化之间是什么关系？' },
    { n: 22, en: 'What role do experts play in influencing our consumption or acquisition of knowledge?', zh: '专家在影响我们对知识的消费或获取方面扮演什么角色？' },
    { n: 23, en: 'How important are material tools in the production or acquisition of knowledge?', zh: '物质工具在知识的生产或获取中究竟有多重要？' },
    { n: 24, en: 'How might the context in which knowledge is presented influence whether it is accepted or rejected?', zh: '呈现知识的语境如何影响它被接受或拒绝？' },
    { n: 25, en: 'How can we distinguish between knowledge, belief and opinion?', zh: '我们如何区分知识、信念和观点？' },
    { n: 26, en: 'Does our knowledge depend on our interactions with other knowers?', zh: '我们的知识是否依赖于我们与其他认知者的互动？' },
    { n: 27, en: 'Does all knowledge impose ethical obligations on those who know it?', zh: '所有知识都会给拥有它的人施加伦理义务吗？' },
    { n: 28, en: 'To what extent is objectivity possible in the production or acquisition of knowledge?', zh: '客观性在知识生产或获取中在多大程度上是可能的？' },
    { n: 29, en: 'Who owns knowledge?', zh: '谁拥有知识？' },
    { n: 30, en: 'What role does imagination play in producing knowledge about the world?', zh: '想象力在生产关于世界的知识中扮演什么角色？' },
    { n: 31, en: 'How can we judge when evidence is adequate?', zh: '我们如何判断证据何时足够充分？' },
    { n: 32, en: 'What makes a good explanation?', zh: '什么构成了一个好的解释？' },
    { n: 33, en: 'How is current knowledge shaped by its historical development?', zh: '当前的知识如何被其历史发展所塑造？' },
    { n: 34, en: 'In what ways do our values affect our acquisition of knowledge?', zh: '我们的价值观以何种方式影响我们对知识的获取？' },
    { n: 35, en: 'In what ways do values affect the production of knowledge?', zh: '价值观以何种方式影响知识的生产？' }
  ];

  const TOK_CONCEPTS = [
    { key: 'Evidence', zh: '证据' }, { key: 'Certainty', zh: '确定性' }, { key: 'Truth', zh: '真理' },
    { key: 'Interpretation', zh: '解读' }, { key: 'Power', zh: '权力' }, { key: 'Justification', zh: '辩护' },
    { key: 'Explanation', zh: '解释' }, { key: 'Objectivity', zh: '客观性' }, { key: 'Perspective', zh: '视角' },
    { key: 'Culture', zh: '文化' }, { key: 'Values', zh: '价值观' }, { key: 'Responsibility', zh: '责任' }
  ];

  const TOK_AOKS = [
    { key: 'Natural Sciences', zh: '自然科学', noteZh: '实验重复性、证伪与模型近似' },
    { key: 'Human Sciences', zh: '人文科学', noteZh: '观察者效应、统计学显著性与伦理边界' },
    { key: 'History', zh: '历史学', noteZh: '一手史料互证、叙事选择与修正主义' },
    { key: 'Mathematics', zh: '数学', noteZh: '公理体系、演绎证明与现实映射' },
    { key: 'The Arts', zh: '艺术', noteZh: '审美解读、意图与受众共鸣' }
  ];

    const TOK_MATRIX_QUESTIONS = {
    'Natural Sciences': [
      'When do anomalies overturn a paradigm?',
      'Can inductive science ever achieve certainty?',
      'Is a useful approximation "true"?',
      'How do theory-laden instruments shape data?',
      'Who decides which research gets funded?',
      'Why does falsifiability justify claims?',
      'How does prediction differ from explanation?',
      'Can blind protocols eliminate observer bias?',
      'Do competing models reflect distinct scales?',
      'Does scientific method transcend local culture?',
      'Should climate urgency steer research topics?',
      'Do scientists owe safety warnings to society?'
    ],
    'Human Sciences': [
      'When are surveys reliable evidence?',
      'Why is human behaviour hard to predict?',
      'How do definitions of GDP shape truth?',
      'Does coding interviews distort meaning?',
      'How do economic metrics influence policy?',
      'When is correlation sufficient for action?',
      'Do rational-actor models explain choices?',
      'Can researchers stay neutral about poverty?',
      'Why do psychologists replicate cross-culturally?',
      'Are WEIRD samples universally valid?',
      'Do ethical norms limit social experiments?',
      'How should data privacy guide AI models?'
    ],
    'History': [
      'How do primary archives outweigh memory?',
      'Can historical causes ever be proven?',
      'Is there a single objective historical truth?',
      'Why do historians revise past verdicts?',
      'Do victors control national curricula?',
      'How does OPVL validate a biased diary?',
      'Are grand theories better than microhistory?',
      'Can hindsight ever avoid presentism?',
      'Whose voices are absent from state records?',
      'How do commemorations shape memory?',
      'Should moral standards judge past figures?',
      'Do historians owe empathy to marginalized groups?'
    ],
    'Mathematics': [
      'Does a simulation count as a proof?',
      'Why are axioms accepted without proof?',
      'Are theorems discovered or invented?',
      'Can different geometries share one truth?',
      'Why do statistics persuade policymakers?',
      'Is deductive rigor enough for real models?',
      'What makes an elegant proof explanatory?',
      'Does notation eliminate ambiguity?',
      'How do Bayesians differ from frequentists?',
      'Are counting systems universal across cultures?',
      'Should AI-assisted proofs be trusted?',
      'Is misusing p-values an ethical failure?'
    ],
    'The Arts': [
      'Is audience emotion valid evidence?',
      'Can beauty ever be objectively fixed?',
      'Can fiction convey deeper truth than fact?',
      'Does author intent bound interpretation?',
      'Who determines what enters a museum canon?',
      'What distinguishes art from mere craft?',
      'How do art theories explain breakthroughs?',
      'Should critics separate artist and artwork?',
      'Why does context transform a readymade?',
      'How does heritage frame aesthetic taste?',
      'Can censorship ever be morally defended?',
      'Do artists carry social responsibility?'
    ]
  };

  global.ICTopicsData = { TOPICS, TOK_PROMPTS, TOK_CONCEPTS, TOK_AOKS, TOK_MATRIX_QUESTIONS };
  global.IBTopicsData = global.ICTopicsData;
})(window);
