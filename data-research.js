/**
 * ICCore — Research Data Demos, Open Data Portals, Literature Channels & Writing Logic
 * SPDX-License-Identifier: MIT
 */
(function (global) {
  'use strict';

  /* ---------------- 1. Ready-to-Analyze Dataset Demos (8 subjects) ---------------- */
  const DATASET_DEMOS = [
    {
      id: 'eddy-damping',
      subject: 'Physics',
      curriculum: 'IB / A-Level',
      titleZh: '涡流磁阻尼系数与铝板厚度',
      titleEn: 'Eddy-Current Damping vs. Aluminium Plate Thickness',
      descZh: '钕磁铁单摆掠过不同厚度铝板时的指数衰减常数 γ，含测量不确定度，适合练习非线性拟合与误差传播。',
      descEn: 'Exponential damping constants γ of a neodymium pendulum swinging above aluminium plates of varying thickness, complete with uncertainties.',
      sourceNoteZh: '教学示范数据（可复现实验室测量）',
      sourceNoteEn: 'Illustrative lab dataset (reproducible bench experiment)',
      xLbl: 'Plate thickness d (mm)',
      yLbl: 'Damping constant γ (s⁻¹)',
      fitModel: 'linear',
      csv: [
        'x,y,dx,dy',
        '0.0,0.042,0.05,0.004',
        '1.0,0.118,0.05,0.008',
        '2.0,0.196,0.05,0.011',
        '3.0,0.268,0.05,0.013',
        '4.0,0.341,0.05,0.016',
        '5.0,0.409,0.05,0.019',
        '6.0,0.472,0.05,0.021',
        '7.0,0.529,0.05,0.024',
        '8.0,0.581,0.05,0.026',
        '9.0,0.628,0.05,0.029'
      ].join('\n'),
      statsA: '0.341, 0.352, 0.329, 0.348, 0.336, 0.344',
      statsB: '0.196, 0.205, 0.188, 0.201, 0.193, 0.199',
      rqIdeaZh: '铝板厚度（1–9 mm）如何影响磁单摆的阻尼常数，何时会出现趋肤饱和？',
      rqIdeaEn: 'How does aluminium plate thickness (1–9 mm) influence damping γ, and where does saturation begin?'
    },
    {
      id: 'catalase-temp',
      subject: 'Biology / Chem',
      curriculum: 'IB / AP',
      titleZh: '过氧化氢酶反应速率与温度',
      titleEn: 'Catalase Reaction Rate vs. Temperature',
      descZh: '马铃薯提取液在不同温度下的初期氧气释放速率，呈典型“上升—最适—热变性下降”曲线。',
      descEn: 'Initial oxygen evolution rate of potato catalase across 10–60 °C, capturing activation rise and thermal denaturation.',
      sourceNoteZh: '教学示范数据（水浴控温重复实验）',
      sourceNoteEn: 'Illustrative lab dataset (water-bath triplicate protocol)',
      xLbl: 'Temperature T (°C)',
      yLbl: 'Initial rate v (mL O₂ / s)',
      fitModel: 'quadratic',
      csv: [
        'x,y,dx,dy',
        '10,0.28,0.5,0.03',
        '15,0.41,0.5,0.04',
        '20,0.58,0.5,0.04',
        '25,0.79,0.5,0.05',
        '30,1.02,0.5,0.06',
        '35,1.21,0.5,0.07',
        '40,1.16,0.5,0.07',
        '45,0.89,0.5,0.06',
        '50,0.52,0.5,0.05',
        '55,0.24,0.5,0.04',
        '60,0.11,0.5,0.03'
      ].join('\n'),
      statsA: '1.21, 1.18, 1.24, 1.19, 1.25, 1.20',
      statsB: '0.52, 0.49, 0.56, 0.50, 0.55, 0.51',
      rqIdeaZh: '在 pH 7.0 条件下，温度对过氧化氢酶初期速率的 Q₁₀ 与失活拐点分别是多少？',
      rqIdeaEn: 'What are the Q₁₀ factor and thermal denaturation onset of catalase at pH 7.0?'
    },
    {
      id: 'urban-canopy',
      subject: 'ESS / Geography',
      curriculum: 'IB / AP / IGCSE',
      titleZh: '城市树冠覆盖率与午后地表温度',
      titleEn: 'Urban Tree Canopy Cover vs. Afternoon Surface Temp',
      descZh: '对比 12 个城区样方的树冠覆盖百分比与 14:00 地表温度，适合回归建模、残差分析与热岛讨论。',
      descEn: 'Twelve urban sampling plots comparing tree canopy percentage with 14:00 land surface temperature for heat-island regression.',
      sourceNoteZh: '教学示范数据（参考城市遥感观测区间）',
      sourceNoteEn: 'Illustrative dataset (realistic urban thermal range)',
      xLbl: 'Canopy cover C (%)',
      yLbl: 'Surface temp T (°C)',
      fitModel: 'linear',
      csv: [
        'x,y,dx,dy',
        '5,41.8,2,0.6',
        '10,40.3,2,0.6',
        '16,38.9,2,0.5',
        '22,37.4,2,0.5',
        '28,36.2,2,0.5',
        '34,34.9,2,0.5',
        '40,33.7,2,0.5',
        '47,32.5,2,0.4',
        '54,31.6,2,0.4',
        '62,30.8,2,0.4',
        '70,30.1,2,0.4'
      ].join('\n'),
      statsA: '41.8, 40.3, 38.9, 39.6, 40.9, 41.2',
      statsB: '31.6, 30.8, 30.1, 31.2, 30.5, 31.9',
      rqIdeaZh: '不同建筑密度街区中，树冠覆盖率每提升 10% 能带来多少地表降温？',
      rqIdeaEn: 'How much afternoon surface cooling is associated with each +10% gain in tree canopy?'
    },
    {
      id: 'min-wage',
      subject: 'Economics',
      curriculum: 'IB / A-Level / AP',
      titleZh: '最低工资指数与青年就业率变化',
      titleEn: 'Minimum Wage Index vs. Youth Employment Change',
      descZh: '用于检验最低工资上调幅度与 16–24 岁就业率同比变化之间是否存在线性负相关，适合讨论混淆变量。',
      descEn: 'Synthetic policy panel checking whether minimum-wage index increases correlate with youth employment delta—great for confounding critiques.',
      sourceNoteZh: '教学示范数据（可替换自 World Bank / OECD）',
      sourceNoteEn: 'Illustrative policy dataset (replace with World Bank / OECD)',
      xLbl: 'Wage hike ΔW (%)',
      yLbl: 'Employment ΔE (pp)',
      fitModel: 'linear',
      csv: [
        'x,y,dx,dy',
        '2.0,0.4,0.2,0.3',
        '3.5,0.1,0.2,0.3',
        '4.8,-0.2,0.2,0.35',
        '6.0,0.0,0.2,0.3',
        '7.2,-0.5,0.2,0.35',
        '8.5,-0.3,0.2,0.4',
        '9.8,-0.9,0.2,0.4',
        '11.0,-0.7,0.2,0.45',
        '12.4,-1.2,0.2,0.45',
        '14.0,-1.4,0.2,0.5'
      ].join('\n'),
      statsA: '0.4, 0.1, -0.2, 0.0, 0.2, -0.1',
      statsB: '-0.9, -0.7, -1.2, -1.4, -0.8, -1.1',
      rqIdeaZh: '在通胀调整后，最低工资变动幅度能否稳健预测青年短期就业率波动？',
      rqIdeaEn: 'After controlling for inflation, how strongly do minimum-wage shifts predict youth employment changes?'
    },
    {
      id: 'blue-light-stroop',
      subject: 'Psychology',
      curriculum: 'IB / AP',
      titleZh: '睡前蓝光时长与 Stroop 反应时',
      titleEn: 'Blue-Light Exposure vs. Stroop Reaction Time',
      descZh: '记录不同屏幕蓝光暴露时长后次日早晨的 Stroop 干扰反应时（ms），自带对照组可用于 Welch t 检验。',
      descEn: 'Morning Stroop interference reaction times (ms) after evening blue-light screen exposure, ideal for correlation and Welch t-tests.',
      sourceNoteZh: '教学示范数据（课堂伦理知情同意方案）',
      sourceNoteEn: 'Illustrative cognitive dataset (ethics-safe classroom protocol)',
      xLbl: 'Exposure t (min)',
      yLbl: 'Stroop RT (ms)',
      fitModel: 'linear',
      csv: [
        'x,y,dx,dy',
        '0,542,2,14',
        '15,551,2,15',
        '30,564,2,16',
        '45,579,2,16',
        '60,593,2,18',
        '75,612,2,19',
        '90,628,2,20',
        '105,647,2,21',
        '120,661,2,22',
        '150,688,2,24'
      ].join('\n'),
      statsA: '647, 661, 688, 635, 654, 672, 641',
      statsB: '542, 551, 564, 538, 548, 559, 545',
      rqIdeaZh: '睡前蓝光暴露时长对次日选择性注意干扰效应是否存在剂量—反应关系？',
      rqIdeaEn: 'Is there a dose-response relationship between evening blue-light exposure and next-day Stroop interference?'
    },
    {
      id: 'co2-temp',
      subject: 'Climate / Math',
      curriculum: 'IB Math / ESS',
      titleZh: '大气 CO₂ 浓度与全球温度距平',
      titleEn: 'Atmospheric CO₂ vs. Global Temperature Anomaly',
      descZh: '1965–2023 年代表性采样点，探索温室气体浓度与温度距平的线性/对数拟合（辐射强迫近似）。',
      descEn: 'Representative 1965–2023 checkpoints pairing CO₂ ppm with global surface temperature anomaly for linear vs. log forcing fits.',
      sourceNoteZh: '教学示范数据（可从 NOAA / NASA GISS 拉取完整年表）',
      sourceNoteEn: 'Illustrative summary (pull full series from NOAA / NASA GISS)',
      xLbl: 'CO₂ conc. (ppm)',
      yLbl: 'Temp anomaly (°C)',
      fitModel: 'log',
      csv: [
        'x,y,dx,dy',
        '320,-0.06,1,0.06',
        '331,0.02,1,0.06',
        '345,0.18,1,0.06',
        '355,0.31,1,0.06',
        '369,0.44,1,0.06',
        '380,0.58,1,0.06',
        '392,0.68,1,0.06',
        '404,0.88,1,0.06',
        '412,0.98,1,0.06',
        '421,1.18,1,0.06'
      ].join('\n'),
      statsA: '0.88, 0.98, 1.18, 1.02, 0.94, 1.15',
      statsB: '-0.06, 0.02, 0.18, 0.05, 0.11, -0.02',
      rqIdeaZh: '辐射强迫对数模型 ΔT ∝ ln(C/C₀) 是否比简单线性模型更能解释近 60 年升温趋势？',
      rqIdeaEn: 'Does logarithmic forcing ΔT ∝ ln(C/C₀) fit 60-year warming better than a simple linear trend?'
    },
    {
      id: 'llm-latency',
      subject: 'CS / EPQ',
      curriculum: 'A-Level / AP / IB CS',
      titleZh: '端侧模型参数量与首字延迟',
      titleEn: 'Edge Model Size vs. Time-to-First-Token Latency',
      descZh: '对比 0.5B–14B 量化模型在同一笔记本硬件上的推理延迟，练习幂律缩放拟合与硬件瓶颈分析。',
      descEn: 'Quantized 0.5B–14B local language model latency on consumer hardware—great for power-law scaling and CS/EPQ benchmarking.',
      sourceNoteZh: '教学示范数据（INT4 量化参考区间）',
      sourceNoteEn: 'Illustrative benchmark (INT4 local inference range)',
      xLbl: 'Parameters N (B)',
      yLbl: 'TTFT Latency (ms)',
      fitModel: 'power',
      csv: [
        'x,y,dx,dy',
        '0.5,48,0.05,6',
        '1.0,82,0.08,8',
        '1.5,116,0.1,10',
        '3.0,214,0.15,15',
        '4.0,289,0.2,19',
        '7.0,492,0.3,28',
        '8.0,564,0.35,32',
        '11.0,795,0.4,44',
        '14.0,1040,0.5,58'
      ].join('\n'),
      statsA: '492, 512, 478, 504, 485, 499',
      statsB: '214, 226, 205, 219, 209, 221',
      rqIdeaZh: '在固定内存带宽设备上，端侧模型参数量与推理延迟是否遵循超线性幂律？',
      rqIdeaEn: 'On bandwidth-bound laptops, does edge inference latency follow a super-linear power law with parameters?'
    },
    {
      id: 'projectile-drag',
      subject: 'Physics / Math',
      curriculum: 'IB / A-Level',
      titleZh: '空气阻力下的抛射角度与射程',
      titleEn: 'Projectile Launch Angle vs. Range (With Drag)',
      descZh: '轻质小球在不同仰角下的实测水平射程，与理想 45° 最大射程偏移明显，适合做残差与建模反思。',
      descEn: 'Measured horizontal range of a light sphere across launch angles, highlighting the drag-induced shift below 45°.',
      sourceNoteZh: '教学示范数据（发射器 + 视频追踪）',
      sourceNoteEn: 'Illustrative kinematics dataset (tracker video analysis)',
      xLbl: 'Launch angle θ (°)',
      yLbl: 'Horizontal range R (m)',
      fitModel: 'quadratic',
      csv: [
        'x,y,dx,dy',
        '15,1.82,1,0.07',
        '22,2.41,1,0.08',
        '30,2.89,1,0.08',
        '35,3.04,1,0.09',
        '40,3.09,1,0.09',
        '45,2.98,1,0.09',
        '52,2.67,1,0.08',
        '60,2.14,1,0.07',
        '68,1.52,1,0.06',
        '75,0.96,1,0.05'
      ].join('\n'),
      statsA: '3.09, 3.04, 3.14, 3.06, 3.12, 3.08',
      statsB: '2.98, 2.91, 3.02, 2.95, 3.00, 2.97',
      rqIdeaZh: '为什么空气阻力会使轻质抛射体的最佳射程角从 45° 降低至约 38°–40°？',
      rqIdeaEn: 'Why does aerodynamic drag shift the optimal launch angle below 45° for lightweight projectiles?'
    },
    {
      id: 'arrhenius-cv',
      subject: 'Chemistry',
      curriculum: 'IB / A-Level',
      titleZh: '结晶紫碱解 Arrhenius 线性化 (ln k vs 1/T)',
      titleEn: 'Crystal Violet Hydrolysis: Arrhenius Linearization',
      descZh: '不同绝对温度倒数（1000/T）对应的准一级速率常数对数 ln k，用于直接拟合斜率 −E_a/R 并估算活化能。',
      descEn: 'Inverse temperature (1000/T) paired with ln(k) for extracting activation energy E_a from the linear slope −E_a/R.',
      sourceNoteZh: '教学示范数据（分光光度动力学区间）',
      sourceNoteEn: 'Illustrative kinetics dataset (spectrophotometric range)',
      xLbl: '1000 / T (K⁻¹)',
      yLbl: 'ln(k / s⁻¹)',
      fitModel: 'linear',
      csv: [
        'x,y,dx,dy',
        '3.14,-3.84,0.01,0.09',
        '3.19,-4.16,0.01,0.08',
        '3.25,-4.53,0.01,0.08',
        '3.30,-4.86,0.01,0.09',
        '3.36,-5.22,0.01,0.10',
        '3.41,-5.59,0.01,0.11',
        '3.47,-5.96,0.01,0.11',
        '3.53,-6.32,0.01,0.12'
      ].join('\n'),
      statsA: '-3.84, -3.91, -3.77, -3.88, -3.81, -3.86',
      statsB: '-5.59, -5.66, -5.52, -5.62, -5.55, -5.60',
      rqIdeaZh: '在 283–318 K 区间内，结晶紫碱解反应的活化能测得值与文献区间是否一致？',
      rqIdeaEn: 'Does the measured activation energy of crystal violet hydrolysis align with literature values across 283–318 K?'
    },
    {
      id: 'bradshaw-river',
      subject: 'Geography / ESS',
      curriculum: 'IB / IGCSE',
      titleZh: '河流下游距离与卵石磨圆度（Bradshaw 模型检验）',
      titleEn: 'Downstream Distance vs. Pebble Roundness (Bradshaw Model)',
      descZh: '沿河流 1–18 km 采样 10 个断面的 Powers 磨圆度指数均值，验证水流搬运磨蚀规律与局部支流扰动。',
      descEn: 'Mean Powers pebble roundness across ten sites downstream (1–18 km) testing the Bradshaw fluvial erosion model.',
      sourceNoteZh: '教学示范数据（河流野外采样参考区间）',
      sourceNoteEn: 'Illustrative fieldwork dataset (fluvial survey range)',
      xLbl: 'Distance downstream d (km)',
      yLbl: 'Roundness index R',
      fitModel: 'log',
      csv: [
        'x,y,dx,dy',
        '1.0,2.1,0.1,0.22',
        '2.4,2.6,0.1,0.24',
        '4.0,3.1,0.1,0.20',
        '5.8,3.4,0.1,0.25',
        '7.5,3.7,0.1,0.22',
        '9.6,3.9,0.1,0.24',
        '11.8,4.2,0.1,0.20',
        '13.9,4.3,0.1,0.22',
        '16.0,4.5,0.1,0.18',
        '18.0,4.6,0.1,0.20'
      ].join('\n'),
      statsA: '4.2, 4.3, 4.5, 4.6, 4.1, 4.4',
      statsB: '2.1, 2.6, 2.4, 2.3, 2.8, 2.5',
      rqIdeaZh: '随着距河源距离增加，河床砾石磨圆度的上升速率是否在 10 km 后趋于收敛？',
      rqIdeaEn: 'Does pebble roundness increase logarithmically downstream and plateau beyond 10 km?'
    },
    {
      id: 'ad-diminishing',
      subject: 'Business / Econ',
      curriculum: 'IB / A-Level / AP',
      titleZh: '数字广告投入与月度边际转化率递减',
      titleEn: 'Digital Ad Spend vs. Diminishing Monthly Conversions',
      descZh: '用于拟合对数边际收益曲线，评估新增广告预算何时跨过盈亏平衡阈值。',
      descEn: 'Synthetic campaign data exhibiting diminishing marginal returns—suited for log regression and ROI break-even modeling.',
      sourceNoteZh: '教学示范数据（市场分析模拟）',
      sourceNoteEn: 'Illustrative marketing analytics dataset',
      xLbl: 'Ad spend S ($k)',
      yLbl: 'Conversions N',
      fitModel: 'log',
      csv: [
        'x,y,dx,dy',
        '2,140,0.1,16',
        '5,285,0.2,22',
        '10,418,0.3,28',
        '15,495,0.4,32',
        '22,572,0.5,35',
        '30,636,0.6,38',
        '40,688,0.8,42',
        '55,744,1.0,45',
        '75,798,1.2,48'
      ].join('\n'),
      statsA: '636, 652, 624, 648, 631, 642',
      statsB: '285, 298, 274, 292, 279, 288',
      rqIdeaZh: '当单客毛利固定时，月度广告预算在哪个区间内边际投资回报率转为负值？',
      rqIdeaEn: 'At fixed customer margin, beyond what monthly spend does marginal ad ROI turn negative?'
    },
    {
      id: 'voting-turnout',
      subject: 'Politics / Geo',
      curriculum: 'IB / AP / EPQ',
      titleZh: '青年选民登记便利度与大选投票率关联',
      titleEn: 'Voter Registration Ease vs. Youth Election Turnout',
      descZh: '对比 10 个行政区在自动登记/便利投票得分与 18–24 岁实际投票率之间的关系，适合讨论因果识别与人口学混淆因素。',
      descEn: 'Ten jurisdictions pairing registration-access index with youth turnout—useful for regression and confounding analysis.',
      sourceNoteZh: '教学示范数据（可替换自 IDEA / Pew）',
      sourceNoteEn: 'Illustrative civic dataset (replace with IDEA / Pew)',
      xLbl: 'Access index I (0–10)',
      yLbl: 'Youth turnout (%)',
      fitModel: 'linear',
      csv: [
        'x,y,dx,dy',
        '2.2,36.4,0.2,2.1',
        '3.1,41.2,0.2,2.0',
        '4.0,44.8,0.2,2.2',
        '4.8,47.5,0.2,1.9',
        '5.5,51.6,0.2,2.0',
        '6.4,54.9,0.2,2.1',
        '7.1,58.3,0.2,1.8',
        '8.0,61.7,0.2,1.9',
        '8.8,64.2,0.2,2.0',
        '9.4,67.8,0.2,1.7'
      ].join('\n'),
      statsA: '61.7, 64.2, 67.8, 60.4, 65.1, 63.6',
      statsB: '36.4, 41.2, 44.8, 39.1, 42.5, 40.3',
      rqIdeaZh: '在控制受教育年限后，自动选民登记制度对青年投票率提升是否仍然稳健？',
      rqIdeaEn: 'After controlling for educational attainment, how robust is the link between registration ease and youth turnout?'
    }
  ];

  /* ---------------- 2. Curated Open-Data Portals (24 real sites) ---------------- */
  const DATA_PORTALS = [
    { name: 'Our World in Data', url: 'https://ourworldindata.org/', cat: 'econ', format: 'CSV · Chart', curricula: 'IB · AP · EPQ', tipZh: '跨国长期趋势做得极干净，直接点 Download 就能拿 CSV。', tipEn: 'Clean longitudinal global indicators with one-click CSV downloads.' },
    { name: 'World Bank Open Data', url: 'https://data.worldbank.org/', cat: 'econ', format: 'CSV · API', curricula: 'Econ · Geo · ESS', tipZh: '各国 GDP、教育、基尼系数、碳排放的权威底表。', tipEn: 'Authoritative macro, development, inequality, and emissions panels.' },
    { name: 'FRED (St. Louis Fed)', url: 'https://fred.stlouisfed.org/', cat: 'econ', format: 'CSV · Excel', curricula: 'IB Econ · AP Macro', tipZh: '利率、通胀、失业率等时间序列，更新快、口径清楚。', tipEn: 'High-frequency macroeconomic series with crisp definitions.' },
    { name: 'OECD Data Explorer', url: 'https://data-explorer.oecd.org/', cat: 'econ', format: 'CSV · SDMX', curricula: 'Econ · Politics', tipZh: '适合做发达经济体政策对比、教育与公共卫生面板。', tipEn: 'Cross-country policy, education, and labor datasets.' },
    { name: 'Eurostat', url: 'https://ec.europa.eu/eurostat/data/database', cat: 'econ', format: 'CSV · TSV', curricula: 'Geo · Econ · EPQ', tipZh: '欧洲区域细分数据非常丰富，适合写地方政策案例。', tipEn: 'Granular regional European stats ideal for policy comparisons.' },
    { name: 'Gapminder Data', url: 'https://www.gapminder.org/data/', cat: 'humanities', format: 'CSV · XLSX', curricula: 'MYP · IGCSE · TOK', tipZh: '适合快速验证直觉、画气泡图讲故事，上手成本最低。', tipEn: 'Approachable historical indicators great for exploratory storytelling.' },
    { name: 'Kaggle Datasets', url: 'https://www.kaggle.com/datasets', cat: 'ai', format: 'CSV · JSON', curricula: 'CS · Math · EPQ', tipZh: '注意先看 License 与缺失值说明，尽量挑来源明确的 dataset。', tipEn: 'Huge community catalog—check source provenance and license first.' },
    { name: 'UCI ML Repository', url: 'https://archive.ics.uci.edu/', cat: 'ai', format: 'CSV · Data', curricula: 'CS · Stats · AP', tipZh: '经典学术基准数据集，字段解释规范，引用起来很省心。', tipEn: 'Classic peer-cited benchmarks with clean variable documentation.' },
    { name: 'Hugging Face Datasets', url: 'https://huggingface.co/datasets', cat: 'ai', format: 'Parquet · JSON', curricula: 'CS · Linguistics', tipZh: 'NLP、图像、多模态和评测集最全，适合做 AI 伦理与公平性课题。', tipEn: 'Go-to hub for text, vision, audio, and fairness evaluation corpora.' },
    { name: 'NASA POWER / Earthdata', url: 'https://power.larc.nasa.gov/', cat: 'climate', format: 'CSV · NetCDF', curricula: 'ESS · Physics · Geo', tipZh: '支持按经纬度导出日照辐射、气温与风速时间序列，适用于光伏与微气候研究。', tipEn: 'Point-level solar irradiance, temperature, and wind exports for climate and solar projects.' },
    { name: 'NOAA Climate Data', url: 'https://www.ncei.noaa.gov/cdo-web/', cat: 'climate', format: 'CSV · TXT', curricula: 'ESS · Math AA/AI', tipZh: '提供百年气象站观测与 CO₂ 记录，适用于时间序列建模与异常检验。', tipEn: 'Long-run weather station archives and atmospheric CO₂ records for time-series analysis.' },
    { name: 'GBIF Biodiversity', url: 'https://www.gbif.org/', cat: 'climate', format: 'CSV · Darwin', curricula: 'Bio · ESS · Geo', tipZh: '汇总全球物种分布观测记录，适用于生态学、栖息地与入侵物种研究。', tipEn: 'Global species occurrence records for ecology and biogeography.' },
    { name: 'WHO Global Health', url: 'https://www.who.int/data/gho', cat: 'health', format: 'CSV · API', curricula: 'Bio · Psych · ESS', tipZh: '涵盖疾病负担、疫苗覆盖率与预期寿命等公共卫生权威指标。', tipEn: 'Global epidemiology, immunization, and public-health indicators.' },
    { name: 'PubChem', url: 'https://pubchem.ncbi.nlm.nih.gov/', cat: 'stem', format: 'SDF · CSV', curricula: 'Chem · Bio', tipZh: '提供分子结构、溶解度、pKa 及毒性参数，适用于化学与药理建模。', tipEn: 'Molecular properties, solubility, pKa, and bioassay records.' },
    { name: 'RCSB Protein Data Bank', url: 'https://www.rcsb.org/', cat: 'stem', format: 'PDB · mmCIF', curricula: 'Bio · Chem · EE', tipZh: '收录蛋白质三维晶体结构，适用于酶活性位点与分子动力学分析。', tipEn: 'Open 3D macromolecular structures for biology and biochemistry.' },
    { name: 'Zenodo', url: 'https://zenodo.org/', cat: 'stem', format: 'CSV · ZIP · DOI', curricula: 'All Curricula', tipZh: '常见期刊论文原始数据托管平台，附带永久 DOI，便于规范引用。', tipEn: 'Research data repository issuing permanent DOIs for verifiable citation.' },
    { name: 'Harvard Dataverse', url: 'https://dataverse.harvard.edu/', cat: 'humanities', format: 'CSV · Stata · R', curricula: 'Psych · Econ · Pol', tipZh: '社会科学与政治学实证复现数据包，常附带编码手册及 R/Stata 脚本。', tipEn: 'Social-science replication packages with codebooks and R/Stata scripts.' },
    { name: 'Project Gutenberg', url: 'https://www.gutenberg.org/', cat: 'humanities', format: 'TXT · EPUB', curricula: 'Lit · Lang A · DH', tipZh: '公版文学全文语料库，适用于词频分布与计算人文研究。', tipEn: 'Public-domain literature corpora for quantitative text analysis.' },
    { name: 'IMF Data', url: 'https://www.imf.org/en/Data', cat: 'econ', format: 'CSV · XLSX', curricula: 'Econ · Politics', tipZh: '提供各国财政赤字、汇率、主权债务及宏观经济展望数据库。', tipEn: 'Fiscal balance, FX, sovereign debt, and World Economic Outlook series.' },
    { name: 'UNdata', url: 'https://data.un.org/', cat: 'econ', format: 'CSV · API', curricula: 'Geo · ESS · GP', tipZh: '汇总联合国系统人口、能源、贸易与可持续发展目标（SDG）统计表。', tipEn: 'UN demographic, energy, trade, and SDG monitoring tables.' },
    { name: 'Pew Research Datasets', url: 'https://www.pewresearch.org/tools-and-resources/', cat: 'humanities', format: 'SAV · CSV', curricula: 'Psych · Politics · AP', tipZh: '公开发布民意调查原始微观问卷数据，附带抽样权重与问题原文。', tipEn: 'Public-opinion survey microdata with sample weights and questionnaires.' },
    { name: 'IPUMS', url: 'https://www.ipums.org/', cat: 'humanities', format: 'CSV · Stata · R', curricula: 'Econ · Geo · Soc', tipZh: '跨年度人口普查与家庭微观调查标准化整合库，适合做长周期人口对比。', tipEn: 'Harmonized census and survey microdata for demographic and labor studies.' },
    { name: 'Dryad Digital Repository', url: 'https://datadryad.org/', cat: 'stem', format: 'CSV · ZIP · DOI', curricula: 'Bio · ESS · Chem', tipZh: '生态与演化生物学期刊常用原始数据平台，每组数据均可按 DOI 引用。', tipEn: 'Curated ecology and life-science publication datasets with permanent DOIs.' },
    { name: 'ICPSR', url: 'https://www.icpsr.umich.edu/', cat: 'health', format: 'CSV · SPSS · R', curricula: 'Psych · Health · Pol', tipZh: '密歇根大学社会与行为科学数据档案馆，覆盖公共卫生、犯罪学与教育研究。', tipEn: 'Major archive for social, behavioral, education, and public-health data.' }
  ];

  /* ---------------- 3. Literature Discovery & Verification Channels ---------------- */
  const LIT_CHANNELS = [
    {
      name: 'Semantic Scholar',
      url: 'https://www.semanticscholar.org/',
      searchTpl: 'https://www.semanticscholar.org/search?q={q}',
      role: 'discover',
      descZh: '按影响力与 TL;DR 摘要筛选论文，能一眼看清某篇文献被谁引用。',
      descEn: 'AI-trimmed TL;DR summaries, influential-citation flags, and fast filtering.',
      tipZh: '文献综述初期建议检索关键词，先选定 3 篇高引综述并追溯其核心参考文献。',
      tipEn: 'Grab 3 highly cited review papers first, then trace key primary studies.'
    },
    {
      name: 'Google Scholar',
      url: 'https://scholar.google.com/',
      searchTpl: 'https://scholar.google.com/scholar?q={q}',
      role: 'discover',
      descZh: '覆盖面最全，支持按年份过滤和 “Cited by” 追最新后续研究。',
      descEn: 'Broadest index with year filtering and “Cited by” snowballing.',
      tipZh: '搜时加引号锁定短语，再用 "filetype:pdf" 常能找到公开全文。',
      tipEn: 'Use quotes for exact phrases and filter by recent years to stay current.'
    },
    {
      name: 'OpenAlex',
      url: 'https://openalex.org/',
      searchTpl: 'https://openalex.org/works?page=1&filter=default.search%3A{q}',
      role: 'discover',
      descZh: '完全开放的学术图谱，能按机构、主题、开放获取状态精细筛选。',
      descEn: 'Fully open scholarly catalog with topic, OA, and institutional filters.',
      tipZh: '适合跨学科题目（如 AI + 环保）找交叉领域的代表学者。',
      tipEn: 'Great for interdisciplinary topics bridging STEM and humanities.'
    },
    {
      name: 'Connected Papers',
      url: 'https://www.connectedpapers.com/',
      searchTpl: 'https://www.connectedpapers.com/search?q={q}',
      role: 'discover',
      descZh: '输入一篇核心论文，直接画出相似文献星图与前后脉络。',
      descEn: 'Turns one seed paper into a visual map of prior and derivative work.',
      tipZh: '开题卡住时用它，10 分钟就能把一个领域的来龙去脉摸清楚。',
      tipEn: 'Turns a single anchor paper into a clear field map in minutes.'
    },
    {
      name: 'arXiv',
      url: 'https://arxiv.org/',
      searchTpl: 'https://arxiv.org/search/?query={q}&searchtype=all',
      role: 'open',
      descZh: '物理、数学、CS、定量生物最新预印本，全部免费下载 PDF。',
      descEn: 'Free preprints in physics, math, CS, and quantitative biology.',
      tipZh: '引用预印本时注明版本与年份，并留意是否已正式发表。',
      tipEn: 'Note preprint status and check if a peer-reviewed version followed.'
    },
    {
      name: 'PubMed Central',
      url: 'https://pmc.ncbi.nlm.nih.gov/',
      searchTpl: 'https://pmc.ncbi.nlm.nih.gov/search/?term={q}',
      role: 'open',
      descZh: '生物医学与心理学开放全文库，方法部分写得尤其详细。',
      descEn: 'Free full-text biomedical and psychology archive with rich methods.',
      tipZh: '设计 Bio/Psych 实验前先看别人怎么设对照组和样本量。',
      tipEn: 'Check methods sections for realistic controls and sample sizes.'
    },
    {
      name: 'CORE',
      url: 'https://core.ac.uk/',
      searchTpl: 'https://core.ac.uk/search?q={q}',
      role: 'open',
      descZh: '汇总全球高校机构知识库的开放全文，不少学位论文也能查到。',
      descEn: 'Aggregates open-access papers and theses from universities worldwide.',
      tipZh: '目标期刊受付费墙限制时，可在此检索标题以获取合法机构存档全文。',
      tipEn: 'Worth checking whenever a journal article sits behind a paywall.'
    },
    {
      name: 'DOAJ',
      url: 'https://doaj.org/',
      searchTpl: 'https://doaj.org/search/articles/%7B%22query%22%3A%7B%22query_string%22%3A%7B%22query%22%3A%22{q}%22%7D%7D%7D',
      role: 'open',
      descZh: '只收录经过同行评议的开放获取期刊，帮你的文献列表把好关。',
      descEn: 'Directory of vetted, peer-reviewed open-access journals.',
      tipZh: '挑小众期刊前扫一眼这里，能避开掠夺性水刊。',
      tipEn: 'Quick sanity check against questionable or predatory journals.'
    },
    {
      name: 'SSRN',
      url: 'https://www.ssrn.com/',
      searchTpl: 'https://papers.ssrn.com/sol3/results.cfm?txtKey_Words={q}',
      role: 'open',
      descZh: '经济、金融、法学、社会科学工作论文前沿阵地。',
      descEn: 'Working papers across economics, finance, law, and social science.',
      tipZh: '写当前政策或市场热点课题时，这里的讨论比教材新好几年。',
      tipEn: 'Great for recent policy debates not yet in textbooks.'
    },
    {
      name: 'ERIC',
      url: 'https://eric.ed.gov/',
      searchTpl: 'https://eric.ed.gov/?q={q}',
      role: 'open',
      descZh: '教育学与心理测量领域专业索引，大量可下载免费报告。',
      descEn: 'Education and learning-science index with generous full-text PDFs.',
      tipZh: '做学习方法、课堂干预或语言习得课题的首选入口。',
      tipEn: 'Best starting point for education, pedagogy, and assessment studies.'
    },
    {
      name: 'CrossRef Metadata',
      url: 'https://search.crossref.org/',
      searchTpl: 'https://search.crossref.org/?q={q}&from_ui=yes',
      role: 'verify',
      descZh: '核对 DOI、作者拼写、卷期页码与出版年份的权威源头。',
      descEn: 'Canonical lookup to verify DOIs, author initials, volumes, and pages.',
      tipZh: '交稿前把可疑引用贴进来查一遍，杜绝假文献和年份错位。',
      tipEn: 'Run any uncertain citation here before submission to prevent errors.'
    },
    {
      name: 'Unpaywall',
      url: 'https://unpaywall.org/',
      searchTpl: 'https://unpaywall.org/',
      role: 'verify',
      descZh: '浏览器小插件，打开付费期刊页时自动找合法免费的作者存档版。',
      descEn: 'Extension that locates legal green open-access versions via DOI.',
      tipZh: '安装浏览器扩展后，可在期刊页面自动定位合法的开放获取存档版本。',
      tipEn: 'Saves time by surfacing legal repository copies right beside paywalls.'
    }
  ];

  const CRAAP_CRITERIA = [
    { id: 'c', letter: 'C', titleZh: '时效性 Currency', titleEn: 'Currency', qZh: '发表时间是否足够新？该领域近 3–5 年有没有推翻旧结论的新研究？', qEn: 'Is it recent enough for your topic, or superseded by newer findings?' },
    { id: 'r', letter: 'R', titleZh: '相关性 Relevance', titleEn: 'Relevance', qZh: '它回答的样本、地区或条件，和你的研究问题真的对得上吗？', qEn: 'Does its scope, population, or context actually match your RQ?' },
    { id: 'a1', letter: 'A', titleZh: '权威性 Authority', titleEn: 'Authority', qZh: '作者和刊物是谁？是否经过同行评议，还是个人博客/新闻转述？', qEn: 'Who wrote and published it? Is it peer-reviewed or secondary commentary?' },
    { id: 'a2', letter: 'A', titleZh: '准确性 Accuracy', titleEn: 'Accuracy', qZh: '结论有没有给出样本量、不确定度、原始出处，能否被其他研究复现？', qEn: 'Are methods, sample sizes, uncertainties, and primary sources transparent?' },
    { id: 'p', letter: 'P', titleZh: '立场目的 Purpose', titleEn: 'Purpose', qZh: '它有没有资助方利益倾向、商业宣传目的，或只挑了有利的数据讲？', qEn: 'Could funding, advocacy, or cherry-picking bias its framing?' }
  ];

  /* ---------------- 4. Writing Logic Structures (5 blueprints) ---------------- */
  const WRITING_STRUCTURES = {
    imrad: {
      nameZh: '理科实验 (IA / Lab)',
      nameEn: 'STEM Lab / IA (IMRaD)',
      tagZh: 'IB Phys/Chem/Bio · AP Science',
      tagEn: 'IB Phys/Chem/Bio · AP Science',
      stages: [
        { step: '01', share: '12%', nameZh: '问题与背景', nameEn: 'Context & RQ', goalZh: '交代物理/生物机制，迅速收束到一个可测量的具体研究问题。', goalEn: 'Anchor the phenomenon in theory, then land on a sharp, measurable RQ.', examinerLooksZh: '变量边界清楚，能看出为什么选这个区间。', examinerLooksEn: 'Explicit IV/DV bounds and rationale for the chosen range.', avoidZh: '别从“人类自古以来就关注……”写起。', avoidEn: 'Skip sweeping textbook intros unrelated to your setup.', starterZh: '虽然理论预测……但在……条件下存在偏差，因此本文探究……', starterEn: 'While ideal models predict..., deviations arise under...; this study investigates...' },
        { step: '02', share: '18%', nameZh: '研究设计', nameEn: 'Methodology', goalZh: '讲清楚自变量、因变量、控制变量、仪器分辨率及安全/伦理考量。', goalEn: 'Detail IV, DV, controlled variables, instrument uncertainty, and safety.', examinerLooksZh: '别人照着你的步骤能直接复现，且预实验调整有交代。', examinerLooksEn: 'Reproducible protocol plus notes on pilot adjustments.', avoidZh: '不要把步骤写成食谱清单却漏掉“为什么要这样控制”。', avoidEn: 'Don’t list steps without justifying why key controls matter.', starterZh: '为抑制……干扰，实验采用……并将……固定在……（±……）。', starterEn: 'To suppress confounding from..., ... was held at ... (±...).' },
        { step: '03', share: '30%', nameZh: '数据与处理', nameEn: 'Data & Analysis', goalZh: '展示原始数据表、样本计算、误差传播，并用误差棒图表和拟合指标说话。', goalEn: 'Present raw data, one worked calculation, error propagation, and fitted plots.', examinerLooksZh: '有效数字一致、图表自洽、最大/最小斜率线或残差有分析。', examinerLooksEn: 'Consistent sig figs, clear error bars, and residual or max/min-slope checks.', avoidZh: '只贴一张默认 Excel 折线图、不标误差棒是大忌。', avoidEn: 'Avoid naked Excel line charts with no uncertainties or units.', starterZh: '对数据执行……变换后，加权线性拟合得到斜率 m = … ± …（R² = …）。', starterEn: 'After transforming the axes, regression yields slope m = ... ± ... (R² = ...).' },
        { step: '04', share: '18%', nameZh: '结论与对比', nameEn: 'Conclusion', goalZh: '直接回答 RQ，把你的测量值和文献/理论值放一起定量比较（算百分误差）。', goalEn: 'Answer the RQ directly and compare quantitatively against accepted values.', examinerLooksZh: '误差范围是否覆盖理论值？没覆盖的话敢不敢如实解释？', examinerLooksEn: 'Whether the theory value falls inside your uncertainty interval.', avoidZh: '不要说“实验证明了理论完全正确”。', avoidEn: 'Never claim your experiment “proved” a law.', starterZh: '实验测得……与文献值……相差 …%，小于/超出总相对不确定度（…%）。', starterEn: 'The measured value differs from the literature benchmark by ...%, compared with ...% uncertainty.' },
        { step: '05', share: '22%', nameZh: '评估与改进', nameEn: 'Evaluation', goalZh: '挑 2–3 个最致命的系统误差，按“误差来源 → 偏差方向 → 可操作改法”写透。', goalEn: 'Prioritize 2–3 real systematic errors: source → bias direction → realistic fix.', examinerLooksZh: '能区分随机误差与系统误差，改进建议具体到仪器/方法。', examinerLooksEn: 'Clear random vs. systematic distinction and feasible improvements.', avoidZh: '少写“人工读数误差”和“多做几次就好”这种万能空话。', avoidEn: 'Drop clichés like “human error” or “do more trials”.', starterZh: '……热耗散会使实测速率系统性偏低；若改用……可将此偏差降至……', starterEn: 'Thermal loss systematically lowers the measured rate; switching to ... would mitigate it by...' }
      ]
    },
    math_ia: {
      nameZh: '数学探究 (Math IA)',
      nameEn: 'Math Exploration (IA)',
      tagZh: 'IB Math AA / AI',
      tagEn: 'IB Math AA / AI',
      stages: [
        { step: '01', share: '12%', nameZh: '动机与切入', nameEn: 'Aim & Context', goalZh: '用一个真实情境或个人好奇心引出数学问题，交代本文要建什么模。', goalEn: 'Open with a genuine hook and state the mathematical aim clearly.', examinerLooksZh: '动机自然不尴尬，建模范围在 12–20 页内刚好讲透。', examinerLooksEn: 'Authentic rationale and manageable scope for 12–20 pages.', avoidZh: '别编“从小我就热爱微积分”。', avoidEn: 'Skip fabricated childhood passion stories.', starterZh: '在观察……时，一个自然的问题是：能否用……刻画其……规律？', starterEn: 'Observing ... raises a concrete question: can ... capture its ... behavior?' },
        { step: '02', share: '22%', nameZh: '数学建模', nameEn: 'Model Setup', goalZh: '明确变量假设、边界条件，自己从第一性原理推一遍核心方程。', goalEn: 'Define symbols, assumptions, and derive the governing equations step by step.', examinerLooksZh: '每个符号先定义再使用，每步变形都能让读者跟上。', examinerLooksEn: 'Every symbol defined before use; clear logical flow.', avoidZh: '避免直接丢出维基百科结论公式而不解释来源。', avoidEn: 'Never drop a formula un-derived from a website.', starterZh: '设 …… 表示 ……，在忽略 …… 的一阶近似下，系统满足……', starterEn: 'Let ... denote ...; under the first-order assumption that ..., we obtain...' },
        { step: '03', share: '36%', nameZh: '求解与验证', nameEn: 'Solution & Check', goalZh: '结合解析推导和数值/图像工具验证，对比至少两种模型（如线性 vs 指数）。', goalEn: 'Combine analytic work with numerical verification and compare alternative models.', examinerLooksZh: '数学难度匹配课程水平，且计算结果有交叉核对。', examinerLooksEn: 'Course-appropriate rigor with cross-checked calculations.', avoidZh: '别变成纯粹的软件截图堆砌，关键推导还是要自己算。', avoidEn: 'Don’t rely purely on black-box software output.', starterZh: '为检验上述解析解的稳健性，下面将其与……残差分布进行对比。', starterEn: 'To test robustness, we compare the analytic curve against residual diagnostics...' },
        { step: '04', share: '16%', nameZh: '反思与局限', nameEn: 'Reflection', goalZh: '在每节结尾就穿插短反思，结尾集中讨论假设失效区间与敏感性。', goalEn: 'Weave brief reflections throughout, then analyze assumption breakdown at the end.', examinerLooksZh: '反思紧贴具体公式或误差，不是结尾贴一段感想。', examinerLooksEn: 'Reflections tied to specific math results, not tacked-on prose.', avoidZh: '避免写“通过这次 IA 我学会了时间管理”。', avoidEn: 'Skip generic “I learned time management” lines.', starterZh: '当参数 k 超过 …… 时，该假设不再成立，误差主要集中在……', starterEn: 'When parameter k exceeds ..., the approximation breaks down, most notably around...' },
        { step: '05', share: '14%', nameZh: '延展与收束', nameEn: 'Extension', goalZh: '给出一个清晰可行的后续方向（如放宽某个假设、引入阻尼/高维项）。', goalEn: 'Close with one concrete extension—relaxing a key assumption or generalizing.', examinerLooksZh: '能看出你真的理解模型边界。', examinerLooksEn: 'Shows genuine grasp of how the model generalizes.', avoidZh: '不必强行拔高到解决世界难题。', avoidEn: 'No need to overpromise grand real-world impact.', starterZh: '若将常系数替换为随时间变化的……，模型可进一步推广至……', starterEn: 'Replacing the constant coefficient with time-varying ... extends the model to...' }
      ]
    },
    social_emp: {
      nameZh: '社科实证 (Econ / Psych / AP)',
      nameEn: 'Empirical Social Science',
      tagZh: 'AP Research · Econ · Psych · Geo',
      tagEn: 'AP Research · Econ · Psych · Geo',
      stages: [
        { step: '01', share: '16%', nameZh: '问题与缺口', nameEn: 'Gap & RQ', goalZh: '说明已有研究达成了什么共识、还漏掉了哪个条件或人群，引出你的 RQ。', goalEn: 'Map existing consensus, pinpoint the exact gap, and state your RQ.', examinerLooksZh: '文献不是流水账，而是把话题收束到你的“切口”。', examinerLooksEn: 'Synthesis rather than summary—clearly justifying the research gap.', avoidZh: '别把 10 篇文献写成 “A 说……B 说……C 说……”。', avoidEn: 'Avoid “Smith said X. Lee said Y.” laundry lists.', starterZh: '现有文献普遍证实了……，但针对……情境的经验证据仍存在分歧。', starterEn: 'Prior work broadly finds ..., yet evidence specific to ... remains mixed.' },
        { step: '02', share: '16%', nameZh: '概念与方法', nameEn: 'Operationalization', goalZh: '把抽象概念变成可量化的指标，交代抽样方式、伦理合规与局限。', goalEn: 'Operationalize abstract constructs and explain sampling and ethics.', examinerLooksZh: '读者能一眼看懂你是怎么“测”出来的，样本偏差有没有提前承认。', examinerLooksEn: 'Clear measurement definitions and transparent sampling trade-offs.', avoidZh: '不要忽视自选择偏差或相关不等于因果。', avoidEn: 'Flag selection bias and distinguish correlation from causation.', starterZh: '本文将……操作化定义为……，数据取自……（样本量 n = …）。', starterEn: 'Here, ... is operationalized as ..., drawn from ... (n = ...).' },
        { step: '03', share: '28%', nameZh: '实证结果', nameEn: 'Findings', goalZh: '先摆描述性统计，再呈现回归/检验结果与效应量，图表配合要点解读。', goalEn: 'Lead with descriptive stats, then inferential tests, effect sizes, and clean figures.', examinerLooksZh: '除了 p 值还报告置信区间/效应量，不强行解读不显著结果。', examinerLooksEn: 'Effect sizes and confidence intervals alongside p-values.', avoidZh: '别只甩一张原封不动的统计软件大表。', avoidEn: 'Never paste raw software dumps without interpretation.', starterZh: 'Welch 检验显示两组均值为 … 与 …（t = …，df ≈ …），差异表现为……', starterEn: 'Welch’s test indicates means of ... vs. ... (t = ..., df ≈ ...), pointing to...' },
        { step: '04', share: '24%', nameZh: '讨论与反驳', nameEn: 'Discussion', goalZh: '把发现放回文献语境，主动提出至少一个替代解释或混淆变量。', goalEn: 'Reconnect findings to prior literature and weigh alternative explanations.', examinerLooksZh: '敢于拆自己的台，讨论因果识别与外部效度。', examinerLooksEn: 'Balanced critique of confounders and external validity.', avoidZh: '忌讳在观察性数据里滥用“导致”“证明”。', avoidEn: 'Avoid causal verbs like “proves” or “causes” on observational data.', starterZh: '尽管回归斜率为负，但……混淆因素可能同样推动了该相关性。', starterEn: 'Although the slope is negative, ... could plausibly drive part of the association.' },
        { step: '05', share: '16%', nameZh: '结论与建议', nameEn: 'Implications', goalZh: '用克制的语言总结贡献，提出 1–2 条与数据力度匹配的实践建议。', goalEn: 'Deliver measured takeaways and proportionate recommendations.', examinerLooksZh: '建议不超出数据能支撑的范围。', examinerLooksEn: 'Claims strictly calibrated to the strength of evidence.', avoidZh: '不要突然呼吁“全球政府应当立刻……”。', avoidEn: 'Don’t jump from a small sample to sweeping policy mandates.', starterZh: '综合而言，本研究为……提供了初步证据；未来研究可借助……验证因果。', starterEn: 'Taken together, these results offer preliminary evidence for...; future work should...' }
      ]
    },
    humanities_ee: {
      nameZh: '人文长文 (EE / EPQ)',
      nameEn: 'Humanities Essay (EE / EPQ)',
      tagZh: 'IB EE · A-Level EPQ · History · Lit',
      tagEn: 'IB EE · A-Level EPQ · History · Lit',
      stages: [
        { step: '01', share: '12%', nameZh: '立论与界定', nameEn: 'Thesis & Framing', goalZh: '定义核心术语，亮出有张力的中心论点（Thesis），交代你的论证路线。', goalEn: 'Define key terms, present a contestable thesis, and map your argument.', examinerLooksZh: '论点可以被合理反驳，而不是人人都同意的常识。', examinerLooksEn: 'A nuanced, arguable claim—not a descriptive truism.', avoidZh: '避免把引言写成纯背景故事梗概。', avoidEn: 'Don’t summarize the plot or timeline at length.', starterZh: '与其将……简单视为……，本文论证其实际上在……之间形成了动态张力。', starterEn: 'Rather than viewing ... simply as ..., this essay argues it generates tension between...' },
        { step: '02', share: '24%', nameZh: '论证块 A', nameEn: 'Theme / Evidence A', goalZh: '围绕第一个子论点展开，紧扣一手文本/史料做细读（Close Reading）。', goalEn: 'Build the first sub-claim using close analysis of primary sources.', examinerLooksZh: '“观点 → 引文/史料 → 细读拆解 → 回扣论点”闭环清晰。', examinerLooksEn: 'Tight claim–evidence–analysis–link rhythm.', avoidZh: '大段直接引用却不做分析，等于把字数拱手让人。', avoidEn: 'Never drop long block quotes without unpacking them.', starterZh: '在……一段中，作者借……的并置有意消解了……', starterEn: 'In this passage, the juxtaposition of ... deliberately unsettles...' },
        { step: '03', share: '24%', nameZh: '论证块 B', nameEn: 'Theme / Evidence B', goalZh: '推进或转折到更深一层，把不同时期/学派的观点摆在一起对话。', goalEn: 'Escalate the argument by contrasting historiographical or critical views.', examinerLooksZh: '有学术对话意识，不是单线条罗列例子。', examinerLooksEn: 'Engages secondary scholarship in genuine dialogue.', avoidZh: '不要简单重复块 A 的套路换个例子再讲一遍。', avoidEn: 'Avoid repeating the same point with a second example.', starterZh: '然而，若将视线转向……，前述解读便暴露出……的盲点。', starterEn: 'Yet turning to ... reveals a blind spot in that earlier reading...' },
        { step: '04', share: '24%', nameZh: '反论与边界', nameEn: 'Counter-Argument', goalZh: '认真对待最强有力的反方观点，用证据回应或界定自己论点的适用边界。', goalEn: 'Steelman the strongest counter-view and refine the boundaries of your thesis.', examinerLooksZh: '反论不是“稻草人”，回应之后论点反而更扎实。', examinerLooksEn: 'Nuanced concession that strengthens rather than weakens the thesis.', avoidZh: '别写“有人反对，但他们显然错了”。', avoidEn: 'Don’t dismiss critics without engaging their best evidence.', starterZh: '诚然，……学派强调……并非毫无道理；不过这一视角难以解释……', starterEn: 'Critics rightly emphasize ...; still, that lens struggles to account for...' },
        { step: '05', share: '16%', nameZh: '回扣与余韵', nameEn: 'Synthesis', goalZh: '用全新的高度重申中心论点，回应“那又怎样（So what?）”。', goalEn: 'Synthesize the arc without repeating the intro verbatim; answer “so what?”.', examinerLooksZh: '结尾有推进感，和开篇形成呼应。', examinerLooksEn: 'Feels earned, forward-looking, and cohesive with the opening.', avoidZh: '不要在最后一段塞进全新的重磅证据。', avoidEn: 'Never introduce brand-new evidence in the conclusion.', starterZh: '归根结底，……之所以值得重审，正因为它揭示了……', starterEn: 'Ultimately, revisiting ... matters because it exposes...' }
      ]
    },
    tok_essay: {
      nameZh: '知识论论文 (TOK Essay)',
      nameEn: 'TOK Essay Blueprint',
      tagZh: 'IB TOK (1600 words)',
      tagEn: 'IB TOK (1600 words)',
      stages: [
        { step: '01', share: '13%', nameZh: '拆题与立场', nameEn: 'Unpack Prompt', goalZh: '精准界定题目里的关键概念，选定两个 AOK，亮出你的整体回应。', goalEn: 'Unpack tricky terms, select two AOKs, and offer a nuanced thesis.', examinerLooksZh: '整篇紧扣 Prescribed Title，没有偷换概念。', examinerLooksEn: 'Stays tightly anchored to the exact prescribed title.', avoidZh: '少用“Dictionary defines knowledge as...”起手。', avoidEn: 'Never open with a dictionary definition.', starterZh: '要回答这一问题，关键在于区分……；本文将对比……与……', starterEn: 'Answering this prompt turns on distinguishing ...; I examine ... alongside ...' },
        { step: '02', share: '22%', nameZh: 'AOK 1 主张', nameEn: 'AOK 1 · Claim', goalZh: '用具体真实的案例（非编造），阐释在第一个知识领域中题目命题如何成立。', goalEn: 'Use one sharp real-world example to argue how the prompt holds in AOK 1.', examinerLooksZh: '紧扣认识论（我们如何判断真伪/可靠），而不只是讲事件故事。', examinerLooksEn: 'Focuses on *how* knowledge is justified, not just retelling events.', avoidZh: '别用“比如牛顿苹果掉下来”这种陈词滥调。', avoidEn: 'Skip tired textbook tropes like Newton’s apple.', starterZh: '在……领域中，这一判断之所以站得住脚，是因为共同体依赖……', starterEn: 'Within ..., this claim holds because practitioners rely on...' },
        { step: '03', share: '20%', nameZh: 'AOK 1 反论', nameEn: 'AOK 1 · Counter', goalZh: '追问这个例子背后的方法局限、视角盲区或反例，做一次小收束。', goalEn: 'Interrogate assumptions, bias, or counter-evidence within AOK 1.', examinerLooksZh: '能看到视角差异与认识代价，而不是非黑即白。', examinerLooksEn: 'Weighs trade-offs rather than giving binary answers.', avoidZh: '不要刚说“是对的”转头又说“其实是错的”自相矛盾。', avoidEn: 'Refine the claim rather than contradicting yourself flatly.', starterZh: '然而，当标准从……转向……时，同样的程序却可能掩盖……', starterEn: 'Yet once criteria shift toward ..., the very same procedure can obscure...' },
        { step: '04', share: '32%', nameZh: 'AOK 2 对话', nameEn: 'AOK 2 · Claim & Counter', goalZh: '换一个机制迥异的 AOK，再走一遍“主张 → 反论”，最好顺手呼应 AOK 1。', goalEn: 'Run Claim → Counter in a contrasting AOK and explicitly compare mechanisms.', examinerLooksZh: '两个 AOK 之间有真正的对比，而不是两篇拼起来的短文。', examinerLooksEn: 'Genuine cross-AOK comparison rather than two bolted-on essays.', avoidZh: '两个 AOK 别选太像的（如物理 + 化学）。', avoidEn: 'Avoid pairing overly similar AOKs like physics and chemistry.', starterZh: '与……相比，……领域的知识检验更依赖……，这也解释了为何……', starterEn: 'Unlike ..., validation in ... leans more heavily on ..., explaining why...' },
        { step: '05', share: '13%', nameZh: '综合回应', nameEn: 'Synthesis & Implications', goalZh: '回答“在什么条件下成立、代价是什么”，点出这对真实知识者的启发。', goalEn: 'Give a crisp conditional answer and reflect on implications for knowers.', examinerLooksZh: '结尾有思考余地，收得干净利落。', examinerLooksEn: 'Decisive yet nuanced takeaway on what this means for knowers.', avoidZh: '别写成“两者都有道理，看个人怎么想”。', avoidEn: 'Avoid shrugging into “it depends on your perspective”.', starterZh: '因此，更恰当的判断或许不是“是否”，而是追问我们在何时应当……', starterEn: 'Thus the sharper question is less whether ..., than under what conditions we should...' }
      ]
    }
  };

  /* ---------------- 5. Four-Pass Revision Checklist ---------------- */
  const REVISION_PASSES = [
    {
      id: 'logic',
      titleZh: '第一遍：骨架与逻辑',
      titleEn: 'Pass 1 · Structure & Flow',
      noteZh: '先别抠措辞，只看每段是不是真的在往前推。',
      noteEn: 'Ignore polish for now—check if every paragraph moves the argument forward.',
      items: [
        { id: 'l1', zh: '把每段第一句单独抽出来读，能连成一条完整论证链吗？', en: 'Read only the first sentence of each paragraph—do they form a coherent arc?' },
        { id: 'l2', zh: '有没有哪一段删掉也不影响核心结论？果断砍或合并。', en: 'Can any paragraph be cut without hurting your core claim? Trim or merge it.' },
        { id: 'l3', zh: '开篇提出的问题和结尾给出的答案，口径是否前后一致？', en: 'Does your conclusion directly answer the exact RQ promised at the start?' },
        { id: 'l4', zh: '最重要的发现/论点有没有放到最显眼的位置，而不是埋在段尾？', en: 'Are key findings surfaced early rather than buried at paragraph ends?' }
      ]
    },
    {
      id: 'evidence',
      titleZh: '第二遍：证据与边界',
      titleEn: 'Pass 2 · Evidence & Claims',
      noteZh: '检查每一句强判断后面，是不是都站着够硬的证据。',
      noteEn: 'Make sure no bold claim outruns the data or sources behind it.',
      items: [
        { id: 'e1', zh: '圈出所有 “proves / 证明 / 显然 / 必然”，换成更克制的表达或补证据。', en: 'Flag every “proves / obviously / always”—soften or back with evidence.' },
        { id: 'e2', zh: '图表、表格、引文都在正文中被点名解读过吗（而非孤零零贴着）？', en: 'Is every figure, table, and quote explicitly analyzed in prose?' },
        { id: 'e3', zh: '数据单位、有效数字、误差棒和样本量 n 是否全部齐备一致？', en: 'Are units, sig figs, error bars, and sample sizes consistent throughout?' },
        { id: 'e4', zh: '是否认真讨论了至少 1 个反例、混淆变量或系统误差来源？', en: 'Have you addressed at least one counter-view, confounder, or systematic error?' }
      ]
    },
    {
      id: 'style',
      titleZh: '第三遍：句子与呼吸感',
      titleEn: 'Pass 3 · Clarity & Rhythm',
      noteZh: '删掉绕口套话，让读的人一眼抓住重点。',
      noteEn: 'Cut fluff and stiff filler so a tired examiner can read effortlessly.',
      items: [
        { id: 's1', zh: '拆分超过 35 词（中文 70 字）的长难句，一句只讲一件事。', en: 'Split sprawling sentences over ~35 words—one clear idea per sentence.' },
        { id: 's2', zh: '删掉 “It is widely known that / 众所周知 / 随着科技的发展” 等空起手。', en: 'Delete empty openers like “It is widely known that” or “In today’s society”.' },
        { id: 's3', zh: '少用虚词叠堆，尽量用具体动词替代“进行了……的分析”。', en: 'Swap weak nominalizations (“conducted an analysis of”) for crisp verbs (“analyzed”).' },
        { id: 's4', zh: '大声朗读最难的一段：哪里绊嘴，哪里就需要改。', en: 'Read one dense paragraph aloud—wherever you stumble, simplify.' }
      ]
    },
    {
      id: 'finish',
      titleZh: '第四遍：规范与终审',
      titleEn: 'Pass 4 · Proof & Citations',
      noteZh: '最后 10 分钟抓低级失误，往往能多守住 1–2 分。',
      noteEn: 'Ten calm minutes here protects easy formatting and citation marks.',
      items: [
        { id: 'f1', zh: '正文每一处引用都能在文末参考文献里一一对应吗？', en: 'Does every in-text citation match an entry in the bibliography (and vice versa)?' },
        { id: 'f2', zh: '参考文献格式（APA/MLA/IEEE）统一，可疑 DOI 已在 CrossRef 核过。', en: 'Consistent citation style; uncertain DOIs verified on CrossRef.' },
        { id: 'f3', zh: '图表编号连续、标题自带核心信息，页眉/字数符合要求。', en: 'Sequential figure captions, descriptive titles, and word count within limits.' },
        { id: 'f4', zh: '导出 PDF 后从头翻一遍，确认没有公式乱码、孤行或表格截断。', en: 'Inspect exported PDF page by page for clipped tables or stray headings.' }
      ]
    }
  ];

  /* ---------------- 6. Before → After Rewrite Examples ---------------- */
  const REWRITE_EXAMPLES = [
    {
      tagZh: '理科结论',
      tagEn: 'STEM Conclusion',
      beforeZh: '通过这次实验，我们可以非常清楚地看到，随着温度升高反应速率变得越来越快，这完美地证明了课本上的理论。当然，实验中有一些人为误差，下次如果多做几组数据就会更准确。',
      beforeEn: 'Through this experiment, we can clearly see that as temperature increases the reaction rate gets faster and faster, which completely proves the textbook theory. Of course, there was some human error, so doing more trials next time would make it more accurate.',
      afterZh: '在 10–35 °C 区间内，过氧化氢酶初期速率由 0.28 ± 0.03 升至 1.21 ± 0.07 mL O₂/s（Q₁₀ ≈ 1.85），随后在 40 °C 以上因热变性骤降；这一拐点与文献报道（35–38 °C）吻合。主要系统偏差来自移液过程中水浴短暂离温（约 −1.2 °C），改用恒温水浴夹套可有效收敛。',
      afterEn: 'Between 10–35 °C, initial catalase rate rose from 0.28 ± 0.03 to 1.21 ± 0.07 mL O₂/s (Q₁₀ ≈ 1.85), before dropping steeply above 40 °C due to denaturation—consistent with the reported 35–38 °C optimum. The main systematic bias stemmed from ~1.2 °C cooling during transfer; an insulated jacketed cell would reduce this drift.',
      whyZh: '改后直接上数字、区间、不确定度与文献对比，同时把“人为误差”换成具体可修的物理偏差。',
      whyEn: 'Replaces vague praise and “human error” with exact numbers, uncertainties, a literature range, and a concrete physical fix.'
    },
    {
      tagZh: '社科论证',
      tagEn: 'Social Science Claim',
      beforeZh: '众所周知，现代社会年轻人每天看手机的时间越来越长，这直接导致了他们注意力严重下降，所以我们一定要禁止学生睡前玩手机。',
      beforeEn: 'As everyone knows, young people in modern society spend more and more time on their phones, which directly causes a severe drop in attention, so we must ban phones before bedtime.',
      afterZh: '在本样本（n = 42）中，睡前屏幕时长与次日 Stroop 干扰反应时呈正相关（r = 0.64, 95% CI [0.42, 0.79]）。不过，由于未控制总睡眠时长与咖啡因摄入，该结果尚不足以确证因果；后续研究可结合客观睡眠手环开展交叉设计。',
      afterEn: 'In this sample (n = 42), evening screen duration correlated positively with next-day Stroop interference RT (r = 0.64, 95% CI [0.42, 0.79]). Still, because total sleep time and caffeine intake were uncontrolled, the design cannot establish causality; a crossover study with actigraphy would sharpen inference.',
      whyZh: '去掉“众所周知”和过度因果断言，补上样本量与混淆变量说明，读起来像真正的学者在说话。',
      whyEn: 'Strips empty framing and causal overreach, adding sample size, confidence intervals, and honest confounder limits.'
    },
    {
      tagZh: '人文分析',
      tagEn: 'Humanities Analysis',
      beforeZh: '作者在文章中用了很多比喻，说明他当时非常愤怒和失望，这很好地表达了文章的主题，让读者印象深刻。',
      beforeEn: 'The author uses many metaphors to show he was very angry and disappointed, which expresses the theme well and leaves a deep impression on readers.',
      afterZh: '作者反复将城市交通比作“淤塞的动脉”，将日常通勤生理化为一场慢性病变；这一隐喻把个体疲惫从个人习惯问题悄然转移到了市政规划的责任视野中。',
      afterEn: 'By likening traffic to “clogged arteries,” the passage recasts commuting as a chronic bodily ailment—quietly shifting frustration from private habit to municipal planning.',
      whyZh: '不再空夸“印象深刻”，而是拆出“这个意象具体干了什么工作”。',
      whyEn: 'Moves beyond praising “deep impressions” to pinpoint exactly what work the metaphor performs.'
    }
  ];

  /* ---------------- 7. Academic Phrase Bank (6 categories) ---------------- */
  const PHRASE_BANK = {
    gap: {
      labelZh: '引入缺口',
      labelEn: 'Framing a Gap',
      items: [
        { zh: '现有研究多聚焦于……，却较少检验在……条件下的边界。', en: 'Prior work largely focuses on..., leaving open how it behaves under...' },
        { zh: '尽管……已成为共识，但关于……的定量证据仍存分歧。', en: 'While ... is well established, quantitative evidence on ... remains mixed.' },
        { zh: '这为本文提供了一个具体的切入口：探究……', en: 'This opens a focused entry point for examining whether...' },
        { zh: '与跨国宏观汇总相比，针对……微观情境的追踪仍相对稀缺。', en: 'Compared with macro-level averages, localized evidence on ... is scarce.' },
        { zh: '要判断这一机制是否具有普遍性，需将其置于……中重新检验。', en: 'Testing the generality of this mechanism requires revisiting it in...' }
      ]
    },
    method: {
      labelZh: '说明方法',
      labelEn: 'Methods & Controls',
      items: [
        { zh: '为剥离……的潜在干扰，本文在所有试次中将……固定为……', en: 'To isolate the effect of ..., ... was held constant at ... across trials.' },
        { zh: '预实验表明……会导致读数漂移，因此正式采集前将……调整为……', en: 'Pilot runs revealed drift from ...; accordingly, ... was adjusted to...' },
        { zh: '之所以采用该测量区间，是因为……在此范围外会出现非线性饱和。', en: 'This range was chosen because saturation sets in beyond...' },
        { zh: '每个数据点均独立重复 3 次，以均值与标准误报告离散程度。', en: 'Each condition was measured in triplicate and summarized by mean ± SEM.' },
        { zh: '所有统计检验前均核查了正态性与方差齐性假设。', en: 'Normality and equal-variance assumptions were checked prior to testing.' }
      ]
    },
    data: {
      labelZh: '解读数据',
      labelEn: 'Reporting Results',
      items: [
        { zh: '图 X 显示……随……呈单调上升趋势，但在……附近出现明显拐点。', en: 'Figure X shows a steady rise in ... with ..., inflecting sharply near...' },
        { zh: '残差围绕零线呈随机散布，表明……模型未漏掉明显的高阶项。', en: 'Residuals scatter randomly around zero, suggesting no obvious missing trend.' },
        { zh: '与理论预期值……相比，实测结果偏低 …%，落入总不确定度区间内。', en: 'The measured value lies ...% below the theoretical ..., within total uncertainty.' },
        { zh: '最大与最小斜率线给出的参数范围分别为……与……', en: 'Max- and min-gradient lines bound the slope between ... and...' },
        { zh: '虽然整体拟合优度较高（R² = …），但高值端的误差棒明显放大。', en: 'Despite a high overall fit (R² = ...), uncertainty widens noticeably at high values.' }
      ]
    },
    hedge: {
      labelZh: '克制表达',
      labelEn: 'Measured Hedging',
      items: [
        { zh: '现有数据倾向于支持……，但尚不足以排除……', en: 'These findings are consistent with ..., though they do not yet rule out...' },
        { zh: '更准确地说，二者呈现……关系，而非简单的单向因果。', en: 'More precisely, the data suggest an association rather than direct causation.' },
        { zh: '在当前样本与观测窗口内，该效应表现为中等强度。', en: 'Within this sample and window, the observed effect appears modest.' },
        { zh: '这一模式至少可以用两种机制加以解释……', en: 'At least two plausible mechanisms could account for this pattern...' },
        { zh: '就目前证据力度而言，外推至……仍需格外谨慎。', en: 'Given the evidence available, extrapolating to ... warrants caution.' }
      ]
    },
    counter: {
      labelZh: '回应反论',
      labelEn: 'Counter-Arguments',
      items: [
        { zh: '诚然，……的观点准确指出了……；但若忽略……则难以解释……', en: 'Critics rightly highlight ...; still, overlooking ... leaves ... unexplained.' },
        { zh: '一个有力的替代解释是……，不过下述观测削弱了这种可能。', en: 'One strong alternative is ...; however, the pattern below weakens it.' },
        { zh: '这一张力并未否定前述结论，反而划清了它的适用前提。', en: 'This tension does not overturn the thesis; it sharpens its boundary conditions.' },
        { zh: '与……将二者视为非此即彼不同，本文认为它们在不同尺度上并存。', en: 'Rather than treating these views as mutually exclusive, they operate at different scales.' }
      ]
    },
    limit: {
      labelZh: '评估局限',
      labelEn: 'Limits & Next Steps',
      items: [
        { zh: '本研究最主要的系统偏差源于……，它倾向于使最终估计值偏高/偏低。', en: 'The primary systematic bias stems from ..., likely skewing estimates upward/downward.' },
        { zh: '样本覆盖范围受限，可能低估了……群体中的异质性。', en: 'The narrow sample likely underrepresents variation across...' },
        { zh: '若要直接验证该改进是否有效，可采用……对照设计并重复测量。', en: 'To test whether this adjustment helps, a controlled rerun using ... is ideal.' },
        { zh: '一个值得继续推进的方向，是将模型中的常数……替换为实测动态项。', en: 'A natural next step is replacing the constant ... with a measured dynamic term.' }
      ]
    }
  };

  /* ---------------- 8. Client-side Writing Diagnostic ---------------- */
  function analyzeDraft(rawText, lang) {
    const isEn = lang === 'en';
    const text = String(rawText || '').trim();
    if (!text) {
      return {
        empty: true,
        words: 0, sentences: 0, avgLen: 0, readMin: 0,
        hits: [],
        tips: [isEn ? 'Paste a draft paragraph above to check pacing, hedging, and evidence signals.' : '粘贴一段初稿，快速检查句子节奏、措辞克制感与证据信号。']
      };
    }
    const cjkCount = (text.match(/[\u4e00-\u9fff]/g) || []).length;
    const latinWords = (text.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length;
    const isMostlyZh = cjkCount > latinWords;
    const words = isMostlyZh ? cjkCount + latinWords : latinWords;
    const sentencesArr = text.split(/[。！？!?\n]+|(?<!\d)\.(?!\d)/).map((s) => s.trim()).filter((s) => s.length > 2);
    const sentences = Math.max(1, sentencesArr.length);
    const avgLen = Math.round(words / sentences);
    const readMin = Math.max(1, Math.round(words / (isMostlyZh ? 280 : 200)));

    const longSents = sentencesArr.filter((s) => (isMostlyZh ? s.length > 68 : s.split(/\s+/).length > 34)).length;
    const overstateRx = /\b(prove[sd]?|proving|obviously|clearly shows|always|never|undeniably|everyone knows|completely|perfectly)\b|完美地?证明|充分证明|直接导致|显然|必然|众所周知|毫无疑问|完全证明/gi;
    const fillerRx = /\b(in today's society|since the dawn of|it is widely known that|very interesting|a lot of|in order to|conducted an analysis|due to the fact that)\b|随着科技的发展|在当今社会|人类自古以来|进行了.*分析|非常清楚地|极其|众所周知|不难看出/gi;
    const hedgeRx = /\b(suggests?|indicates?|appears?|may|might|likely|consistent with|within|preliminary|plausibly|however|although|yet|nevertheless)\b|倾向于|可能|表明|或许|吻合|然而|不过|尽管|尚不足以|局限/gi;
    const citeRx = /\(\s*[A-Z][a-z]+[^)]*\d{4}\s*\)|\[\d+\]|±|\bR²|\bR\^2|\bp\s*[<=]|%\b|\b\d+\.\d+\b/g;

    const overMatches = [...new Set((text.match(overstateRx) || []).map((m) => m.trim()))];
    const fillerMatches = [...new Set((text.match(fillerRx) || []).map((m) => m.trim()))];
    const hedgeCount = (text.match(hedgeRx) || []).length;
    const evidenceCount = (text.match(citeRx) || []).length;

    const hits = [];
    if (overMatches.length) hits.push({ kind: 'warn', label: isEn ? `Strong claims (${overMatches.length})` : `偏绝对的表达 (${overMatches.length})`, detail: overMatches.slice(0, 6).join(', ') });
    if (fillerMatches.length) hits.push({ kind: 'warn', label: isEn ? `Filler / stiff phrasing (${fillerMatches.length})` : `可瘦身的套话 (${fillerMatches.length})`, detail: fillerMatches.slice(0, 6).join(', ') });
    if (longSents > 0) hits.push({ kind: 'info', label: isEn ? `Long sentences: ${longSents}` : `长句数量：${longSents} 句`, detail: isEn ? 'Consider splitting sentences over 34 words for clarity.' : '超过约 68 字的长句易降低可读性，建议拆分为独立分句。' });
    hits.push({ kind: evidenceCount >= 2 ? 'ok' : 'warn', label: isEn ? `Evidence signals: ${evidenceCount}` : `数据与引用信号：${evidenceCount} 处`, detail: evidenceCount >= 2 ? (isEn ? 'Paragraph contains quantitative, uncertainty, or citation anchors.' : '段落已包含数值、不确定度或文献引用支撑。') : (isEn ? 'Add a number, uncertainty, citation, or concrete quote.' : '建议补充数值、误差范围、文献引用或原文证据。') });
    hits.push({ kind: hedgeCount >= 1 ? 'ok' : 'info', label: isEn ? `Nuance / hedging markers: ${hedgeCount}` : `限定与转折词：${hedgeCount} 处`, detail: hedgeCount >= 1 ? (isEn ? 'Measured tone and logical transitions detected.' : '存在必要的限定词或转折推进。') : (isEn ? 'Consider qualifying absolute claims with measured verbs.' : '如涉及推断性结论，建议增加限定或转折表述。') });

    const tips = [];
    if (overMatches.length) tips.push(isEn ? 'Replace absolute verbs (“proves / clearly”) with calibrated phrasing (“suggests / aligns with”).' : '将“证明 / 必然 / 显然”调整为“表明 / 倾向于 / 与……一致”，保持推论边界严谨。');
    if (fillerMatches.length) tips.push(isEn ? 'Remove introductory filler and lead directly with the analytical claim.' : '删减“随着 / 众所周知 / 进行了……分析”等冗余表述，直接采用实义动词陈述。');
    if (longSents > 0) tips.push(isEn ? 'Split sentences exceeding ~34 words into focused clauses.' : '拆分超过约 68 字的长句，每句聚焦单一论点或观测事实。');
    if (evidenceCount < 2) tips.push(isEn ? 'Support claims with at least one numeric metric, uncertainty interval, or citation.' : '建议至少补充一项具体数值、± 不确定度、置信区间或文献引用。');
    if (!tips.length) tips.push(isEn ? 'Structure and register are consistent. Final step: verify every citation against CrossRef.' : '当前段落结构与措辞较为规范，建议终审前逐条核验参考文献与 DOI。');

    return { empty: false, words, sentences, avgLen, readMin, isMostlyZh, hits, tips };
  }

  /* ---------------- 9. Statistical Test & Research Method Selector ---------------- */
  const STAT_METHODS = [
    {
      id: 'welch-t', cat: 'compare2',
      nameZh: 'Welch 独立样本 t 检验', nameEn: "Welch's Independent t-Test",
      fallbackZh: '非参数替代：Mann-Whitney U 检验', fallbackEn: 'Non-parametric: Mann–Whitney U Test',
      whenZh: '比较两组相互独立的连续型观测均值（如对照组 vs 处理组），且不假定两组方差相等。',
      whenEn: 'Comparing means of two independent continuous groups without assuming equal variances.',
      assumptionsZh: '观测独立、分布近似正态（样本量 ≥ 30 可放宽）；须同时报告均值差与 95% 置信区间或 Cohen’s d。',
      assumptionsEn: 'Independent observations and approximate normality (relaxed for n ≥ 30); report effect size d or 95% CI.',
      reportZh: 't(df) = X.XX, p = .XXX, d = X.XX, 95% CI [L, U]', reportEn: 't(df) = X.XX, p = .XXX, d = X.XX, 95% CI [L, U]',
      wbTab: 'uncert', wbPreset: ''
    },
    {
      id: 'paired-t', cat: 'compare2',
      nameZh: '配对样本 t 检验', nameEn: 'Paired-Samples t-Test',
      fallbackZh: '非参数替代：Wilcoxon 符号秩检验', fallbackEn: 'Non-parametric: Wilcoxon Signed-Rank',
      whenZh: '同一受试者或配对样方在干预前后的连续指标变化（如冷屋面前后同点位气温差）。',
      whenEn: 'Within-subject or matched-pair continuous differences (e.g., pre- vs. post-intervention).',
      assumptionsZh: '仅要求“前后差值”近似正态分布，无须原始两组各自正态；留意顺序效应与练习效应。',
      assumptionsEn: 'Normality applies to pairwise differences, not raw scores; control for order effects.',
      reportZh: 'ΔM = X.XX, t(df) = X.XX, p = .XXX, d_z = X.XX', reportEn: 'ΔM = X.XX, t(df) = X.XX, p = .XXX, d_z = X.XX',
      wbTab: 'uncert', wbPreset: ''
    },
    {
      id: 'anova', cat: 'compare3',
      nameZh: '单因素方差分析 (One-Way ANOVA)', nameEn: 'One-Way ANOVA',
      fallbackZh: '非参数替代：Kruskal-Wallis H 检验', fallbackEn: 'Non-parametric: Kruskal–Wallis H Test',
      whenZh: '同时比较 3 组及以上独立处理条件的均值差异（如 5 组缓冲液 pH 梯度），避免多次 t 检验放大 I 类错误。',
      whenEn: 'Comparing means across 3+ independent groups while controlling family-wise Type I error.',
      assumptionsZh: '各组独立、残差正态、方差齐性（Levene 检验）；若显著须补 Tukey HSD 等事后多重比较。',
      assumptionsEn: 'Independence, residual normality, homoscedasticity (Levene’s test); follow significant F with Tukey HSD.',
      reportZh: 'F(k−1, N−k) = X.XX, p = .XXX, η² = X.XX', reportEn: 'F(k−1, N−k) = X.XX, p = .XXX, η² = X.XX',
      wbTab: 'code', wbPreset: 'chisquare'
    },
    {
      id: 'pearson', cat: 'corr',
      nameZh: 'Pearson 相关系数 r', nameEn: 'Pearson Correlation (r)',
      fallbackZh: '非参数替代：Spearman 等级相关 ρ', fallbackEn: 'Non-parametric: Spearman Rank (ρ)',
      whenZh: '检验两个连续型变量之间的线性关联强度与方向；若存在明显单调非线性或极端离群点，改用 Spearman ρ。',
      whenEn: 'Measuring linear association between two continuous variables; use Spearman ρ for monotonic nonlinear data.',
      assumptionsZh: '先绘制散点图核查线性趋势与离群值；注意 r 衡量相关性，绝不等同于因果关系。',
      assumptionsEn: 'Inspect scatterplots for linearity and outliers first; correlation never establishes causation.',
      reportZh: 'r(n−2) = .XX, p = .XXX, 95% CI [L, U]', reportEn: 'r(n−2) = .XX, p = .XXX, 95% CI [L, U]',
      wbTab: 'plot', wbPreset: 'damped'
    },
    {
      id: 'chi-sq', cat: 'cat',
      nameZh: '卡方独立性检验 (χ²)', nameEn: 'Chi-Squared Independence Test',
      fallbackZh: '小样本替代：Fisher 精确检验', fallbackEn: 'Small sample: Fisher’s Exact Test',
      whenZh: '检验两个分类变量列联表之间是否独立（如不同年级组对某项政策支持/反对频数）。',
      whenEn: 'Testing association between two categorical variables in a contingency table.',
      assumptionsZh: '频数须为原始计数而非百分比，且各单元格期望频数通常应 ≥ 5；报告 Cramér’s V 衡量关联强度。',
      assumptionsEn: 'Use raw counts (not percentages), expected cell counts ≥ 5, and report Cramér’s V.',
      reportZh: 'χ²(df, N = XX) = X.XX, p = .XXX, V = .XX', reportEn: 'χ²(df, N = XX) = X.XX, p = .XXX, V = .XX',
      wbTab: 'code', wbPreset: 'chisquare'
    },
    {
      id: 'reg-resid', cat: 'model',
      nameZh: '回归拟合与残差审计', nameEn: 'Linear / Nonlinear Regression & Residuals',
      fallbackZh: '模型失配时：先做对数/幂律线性化', fallbackEn: 'If curved: log or power-law linearization',
      whenZh: '定量刻画自变量对因变量的函数响应关系（斜率、截距、预测区间），适用于绝大部分理化生实验 IA。',
      whenEn: 'Quantifying functional dependence (slope, intercept, uncertainty) across STEM experiments.',
      assumptionsZh: '不可仅凭 R² 判断拟合优劣；必须检查残差是否围绕零线随机散布并报告最大/最小斜率线范围。',
      assumptionsEn: 'Never evaluate fit by R² alone—audit residual randomness and bound slope via max/min gradient lines.',
      reportZh: 'y = (m ± Δm)x + (c ± Δc), R² = .XXX, RMSE = X.XX', reportEn: 'y = (m ± Δm)x + (c ± Δc), R² = .XXX, RMSE = X.XX',
      wbTab: 'plot', wbPreset: 'damped'
    },
    {
      id: 'did', cat: 'model',
      nameZh: '双重差分准自然实验 (DiD)', nameEn: 'Difference-in-Differences (DiD)',
      fallbackZh: '控制组不足时：中断时间序列 (ITS)', fallbackEn: 'Without control group: Interrupted Time Series',
      whenZh: '评估某项地方政策在特定时间节点实施后的净效应（如对比相邻调薪区与未调薪区的餐饮价格变动）。',
      whenEn: 'Estimating causal policy impact by comparing treated and untreated groups before and after enactment.',
      assumptionsZh: '核心前提为平行趋势假设（处理前两组变化斜率相近），需主动讨论并发冲击与溢出效应。',
      assumptionsEn: 'Relies on parallel pre-policy trends; explicitly test pre-trends and discuss spillover threats.',
      reportZh: 'δ_DiD = X.XX (SE = X.XX), p = .XXX', reportEn: 'δ_DiD = X.XX (SE = X.XX), p = .XXX',
      wbTab: 'code', wbPreset: 'econ'
    },
    {
      id: 'thematic', cat: 'qual',
      nameZh: '主题编码与内容分析', nameEn: 'Thematic & Content Coding',
      fallbackZh: '交叉验证：三角互证与第二编码者核查', fallbackEn: 'Validation: triangulation & double-coding',
      whenZh: '适用于历史史料、访谈转录稿、媒体报道或文学文本等定性语料的归纳分类与频率统计。',
      whenEn: 'Systematic categorization of interviews, archival transcripts, media frames, or literary corpora.',
      assumptionsZh: '提前制定明确编码规则书（Codebook），保留反向例证以避免确认偏差。',
      assumptionsEn: 'Define an explicit codebook prior to extraction and log disconfirming passages systematically.',
      reportZh: '代码频次 + 代表性一手引文 + 编码边界说明', reportEn: 'Code counts + primary excerpts + boundary rules',
      wbTab: 'doc', wbPreset: 'ee'
    }
  ];

  /* ---------------- 10. Oral Defense & Viva Voce Question Bank (12 items) ---------------- */
  const DEFENSE_QA = [
    {
      curricula: 'IB EE · AP Research · EPQ', cat: 'method',
      qZh: '为什么你选择了当前研究方法，而不是该领域更常见的替代方案？',
      qEn: 'Why did you select this method over a more common alternative in your field?',
      intentZh: '核查方法选择是否由 RQ 与现实约束共同驱动，而非被动模仿教材或文献。',
      intentEn: 'Tests whether method choice aligns intentionally with your RQ and practical constraints.',
      frameworkZh: '① 简述常见替代方法；② 指出它在你的样本/条件下的具体缺陷；③ 说明当前方案如何在可行性与效度之间取得平衡。',
      frameworkEn: '1) Name the alternative; 2) cite its specific drawback for your data; 3) justify the trade-off gained by your method.',
      avoidZh: '避免回答“因为老师推荐”或“因为这个方法比较简单”。',
      avoidEn: 'Avoid “my teacher recommended it” or “it was easier.”'
    },
    {
      curricula: 'IB EE · AP Research', cat: 'method',
      qZh: '如果把样本量扩大三倍或延长观测周期，你的核心结论最可能发生什么变化？',
      qEn: 'If you tripled your sample size or duration, how would your primary conclusion shift?',
      intentZh: '检验你是否理解统计功效、长期漂移与外部效度边界。',
      intentEn: 'Assesses grasp of statistical power, drift, and external validity boundaries.',
      frameworkZh: '① 区分随机误差收窄（置信区间变窄）与系统偏差（是否仍存在）；② 指出最可能改变趋势的潜变量。',
      frameworkEn: '1) Distinguish narrower CIs from persistent systematic bias; 2) identify which latent factor could shift the slope.',
      avoidZh: '不要笼统说“结论一定会更准确、更完美”。',
      avoidEn: 'Avoid claiming results would automatically become “completely accurate.”'
    },
    {
      curricula: 'AP Research · IB EE', cat: 'method',
      qZh: '在你的实验中，哪一项假设一旦被推翻，整个分析框架将面临失效风险？',
      qEn: 'Which single assumption, if violated, would most threaten your entire analysis?',
      intentZh: '考察对模型前提（平行趋势、正态性、准一级近似、平稳性等）的敏感度意识。',
      intentEn: 'Probes awareness of core modeling assumptions (parallel trends, stationarity, pseudo-first-order, etc.).',
      frameworkZh: '① 点名最脆弱的一条假设；② 交代你已做的检验；③ 说明一旦违反会造成高估还是低估。',
      frameworkEn: '1) Name the key assumption; 2) cite checks performed; 3) state directional bias under violation.',
      avoidZh: '避免回避脆弱假设或声称“本实验没有任何假设”。',
      avoidEn: 'Never argue your design relies on zero simplifying assumptions.'
    },
    {
      curricula: 'IB EE · AP Research · EPQ', cat: 'evidence',
      qZh: '你的结论与某篇权威文献存在出入，你认为哪一方更可信？理由是什么？',
      qEn: 'Your findings diverge from a landmark study—how do you reconcile the discrepancy?',
      intentZh: '判断你是否能将自我发现客观置于学术语境中，而非盲从权威或固执己见。',
      intentEn: 'Evaluates scholarly humility and ability to compare contexts and methodologies rigorously.',
      frameworkZh: '① 给出定量差异幅度；② 比对样本、仪器、地域或年代差异；③ 判断差异是否落在不确定度区间内。',
      frameworkEn: '1) Quantify the gap; 2) compare population/instrument/era differences; 3) check overlap against error bars.',
      avoidZh: '不要说“可能那篇论文过时错了”或“可能全是我做错了”。',
      avoidEn: 'Avoid dismissing established work outright or attributing everything vaguely to error.'
    },
    {
      curricula: 'AP Research · IB Science', cat: 'evidence',
      qZh: '你凭什么排除最明显的混淆变量对结果的驱动作用？',
      qEn: 'What rules out the most obvious confounding variable as the real driver here?',
      intentZh: '核查因果推断边界是否严谨。',
      intentEn: 'Verifies disciplined causal inference and awareness of third-variable threats.',
      frameworkZh: '① 坦率承认是否已控制该变量；② 若未完全控制，将主张收敛为相关/趋势并指明后续控制设计。',
      frameworkEn: '1) State clearly whether it was controlled; 2) if not, bound claims to association and propose a control.',
      avoidZh: '不要强行辩解完全不可能存在干扰。',
      avoidEn: 'Do not insist confounding is impossible in observational setups.'
    },
    {
      curricula: 'IB TOK · AP Seminar', cat: 'evidence',
      qZh: '若反方学者拿着完全相同的一组数据，可能如何得出相反的解读？',
      qEn: 'How might a skeptic examine your exact same evidence and draw the opposite conclusion?',
      intentZh: '检验多元视角与证伪意识。',
      intentEn: 'Measures intellectual openness and awareness of interpretive framing.',
      frameworkZh: '① 复述一个最强的反方解读（Steelman）；② 指出分歧源于衡量指标选取还是权重偏好。',
      frameworkEn: '1) Steelman the rival reading; 2) isolate whether disagreement stems from metric choice or value weighting.',
      avoidZh: '不要构造轻易即可驳倒的稻草人反论。',
      avoidEn: 'Avoid caricaturing opposing views into easy strawmen.'
    },
    {
      curricula: 'IB EE · A-Level EPQ', cat: 'process',
      qZh: '回顾整个研究周期，哪一次失败或卡壳最彻底地改变了你的研究方向？',
      qEn: 'Which setback or dead end most substantially altered the direction of your project?',
      intentZh: 'RPPF / Production Log 的核心追问，确认研究是否为本人真实独立完成。',
      intentEn: 'Core viva question verifying genuine ownership and iterative problem solving.',
      frameworkZh: '① 还原具体受阻节点；② 展示替代方案对比；③ 用数据或文本变化证明转向有效。',
      frameworkEn: '1) Recall the concrete obstacle; 2) compare candidate pivots; 3) show measurable improvement after pivoting.',
      avoidZh: '不要说“全程非常顺利没有遇到任何问题”。',
      avoidEn: 'Avoid claiming everything went smoothly without a single hurdle.'
    },
    {
      curricula: 'IB EE · EPQ', cat: 'process',
      qZh: '从最初草拟的 RQ 到最终提交版本，你删掉或收敛了哪些内容？为什么？',
      qEn: 'What did you narrow or cut between your first proposal and your final submission?',
      intentZh: '考察范围管理能力与论证取舍逻辑。',
      intentEn: 'Checks scope discipline and judgment over what serves the central thesis.',
      frameworkZh: '① 举出被裁剪的子问题；② 解释若保留会导致篇幅失焦或数据失稳；③ 指出收敛后的深度收益。',
      frameworkEn: '1) Cite a cut sub-question; 2) note dilution or data-access risks; 3) highlight depth gained.',
      avoidZh: '避免回答“只是因为字数超了才随便删了两段”。',
      avoidEn: 'Avoid framing cuts purely as word-count trimming without analytical purpose.'
    },
    {
      curricula: 'AP Research · EPQ', cat: 'process',
      qZh: '如果明天将本项目的后续阶段交给另一位同学接手，你会提醒他先避开哪两个坑？',
      qEn: 'If another student inherited this project tomorrow, what two pitfalls would you warn them about first?',
      intentZh: '测试对研究细节与操作瓶颈的掌握程度。',
      intentEn: 'Reveals authentic hands-on mastery of technical and logistical details.',
      frameworkZh: '① 列出 1 个采集/实验细节坑；② 列出 1 个数据处理或文献筛选坑，各附一条可执行对策。',
      frameworkEn: '1) One collection/instrument pitfall; 2) one analysis/source pitfall, each with a practical countermeasure.',
      avoidZh: '避免泛泛而谈“不要拖延、多看文献”。',
      avoidEn: 'Skip generic study-habit advice like “don’t procrastinate.”'
    },
    {
      curricula: 'IB EE · AP Research · EPQ', cat: 'ethics',
      qZh: '你在筛查公开来源或处理受试者/版权材料时，采取了哪些具体合规步骤？',
      qEn: 'What specific ethical, privacy, or licensing checks governed your sources and participants?',
      intentZh: '评估学术规范、知情同意与数据溯源意识。',
      intentEn: 'Evaluates compliance with integrity, consent, anonymization, and attribution standards.',
      frameworkZh: '① 说明匿名化/知情同意/Debriefing 流程或开源协议（CC/MIT）；② 交代潜在利益冲突审查结果。',
      frameworkEn: '1) Detail consent/anonymization/licensing steps; 2) note any conflict-of-interest checks on sources.',
      avoidZh: '避免认为“网上能搜到的东西就可以直接拿来用”。',
      avoidEn: 'Do not assume publicly visible data requires no license or provenance review.'
    },
    {
      curricula: 'IB TOK · AP Seminar', cat: 'ethics',
      qZh: '如果你的建议被某机构直接采纳，可能会产生哪项未曾预料的负面副作用？',
      qEn: 'If an organization adopted your recommendation tomorrow, what unintended side effect could arise?',
      intentZh: '考察系统性思考与现实政策评估成熟度。',
      intentEn: 'Probes second-order systems thinking and proportionality of recommendations.',
      frameworkZh: '① 指出一个具体受影响群体或成本转移渠道；② 提出可同步配置的缓冲/监测指标。',
      frameworkEn: '1) Name an affected group or cost shift; 2) suggest a monitoring metric or safeguard.',
      avoidZh: '不要忽视执行成本、合规负担或分配公平。',
      avoidEn: 'Avoid presenting recommendations as costless universal fixes.'
    },
    {
      curricula: 'IB EE · AP Research', cat: 'ethics',
      qZh: '在数据解读中，你是如何避免“只挑选支持自己预期的结果”的？',
      qEn: 'How did you guard against confirmation bias when selecting and interpreting evidence?',
      intentZh: '检验研究透明度与学术诚信。',
      intentEn: 'Evaluates intellectual honesty and auditability of analytical choices.',
      frameworkZh: '① 事前设定异常值剔除标准；② 保留阴性/不显著结果；③ 主动纳入至少一篇与主假设相悖的权威文献。',
      frameworkEn: '1) Pre-define outlier rules; 2) report null findings; 3) engage at least one disconfirming study.',
      avoidZh: '不要将未显著的数据点悄悄隐藏不报。',
      avoidEn: 'Never imply unfavorable observations were simply omitted.'
    }
  ];

  global.ICResearchData = {
    DATASET_DEMOS,
    DATA_PORTALS,
    LIT_CHANNELS,
    CRAAP_CRITERIA,
    WRITING_STRUCTURES,
    REVISION_PASSES,
    REWRITE_EXAMPLES,
    PHRASE_BANK,
    STAT_METHODS,
    DEFENSE_QA,
    analyzeDraft
  };
})(window);
