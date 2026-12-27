/**
 * ICStudio — 14 Annotated Cross-Curriculum High-Scoring Exemplars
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
      sections: [
        {
          hZh: '1. 引言与个人参与（Personal Engagement）', hEn: '1. Introduction & Engagement',
          bodyZh: '作者本身是校弦乐团小提琴手，用手机在消音室录制同一基频 A4 (440 Hz) 的小提琴空弦与三角钢琴音频，先提出直觉问题：“为什么耳朵能瞬间区分音高完全相同的两种声音？”随后将周期函数傅里叶展开与听觉感知建立定量桥梁。',
          noteZh: '考官批注：避免“我从小喜欢音乐”的空洞开头。这里直接把真实录音数据、物理问题与 HL 数学工具（正交函数积分）结合，立即锁定 Criterion C 满分。'
        },
        {
          hZh: '2. 数学建模与推导（Use of Mathematics）', hEn: '2. Fourier Derivation & Spectral Fitting',
          bodyZh: '从正交基 ⟨cos(nx), cos(mx)⟩ = πδ_{nm} 出发，独立推导周期函数系数 a_n 与 b_n，再利用数值梯形法计算真实采样点的前 12 阶谐波振幅 C_n = √(a_n² + b_n²)，并以归一化均方根误差（NRMSE）量化截断阶数 N 的重构精度。',
          noteZh: '考官批注：Criterion E 看重的是“理解与准确应用 HL 水平数学”。独立展示正交性证明与误差随 N 收敛曲线，比直接调用软件出图更有说服力。'
        },
        {
          hZh: '3. 反思与局限性（Reflection）', hEn: '3. Critical Reflection & Limitations',
          bodyZh: '发现重构波形在瞬态起音（Attack）阶段误差显著高于稳态段，指出周期傅里叶级数无法捕捉时变包络，并提出采用短时傅里叶变换（STFT）或小波分析作为后续延伸方向。',
          noteZh: '考官批注：高分 Reflection 必须回扣数学模型本身的假设失效点（平稳性假设），而非泛谈“仪器不够贵”。'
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
      sections: [
        {
          hZh: '1. 实验设计与变量控制', hEn: '1. Data Collection & Controls',
          bodyZh: '招募 36 名同龄志愿者按体重标准化饮用 0、50、100、150、200 mg 咖啡因饮品，记录 45 分钟后的 10 次随机延迟反应均值，并剔除昨晚睡眠低于 6 小时的异常记录。',
          noteZh: '考官批注：把采样偏误（睡眠、基线差异）提前交代，并给出标准化散点图，极大提升统计论证可信度。'
        },
        {
          hZh: '2. 模型对比与残差检验', hEn: '2. Residual Diagnostics & R²',
          bodyZh: '同时拟合线性、二次与指数衰减模型。尽管线性 R² = 0.71，但残差图呈明显 U 型分布；二次模型在 160 mg 后出现生理上不合理的“回升”，因此最终选取带渐近下界的指数模型并完成 Shapiro-Wilk 正态性验证。',
          noteZh: '考官批注：单看 R² 是 SL 常见失分点；结合残差模式与现实物理/生理意义做模型否证，是最典型的 7 分手法。'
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
      sections: [
        {
          hZh: '1. 理论线性化与变量控制', hEn: '1. Linearization & Control',
          bodyZh: '根据欠阻尼简谐振动解 A(t) = A₀ e^{−γt}，对振幅取自然对数得 ln A = −γt + ln A₀。控制气隙间距为 (3.0 ± 0.1) mm、初始释放角 12.0° ± 0.5°，铝板厚度覆盖 1.0–8.0 mm 共 7 组，每组重复 5 次。',
          noteZh: '考官批注：新大纲下 Research Design 强调“如何量化控制变量并给出误差范围”。气隙 0.1 mm 的测量方法被清晰标注。'
        },
        {
          hZh: '2. 误差传播与最大/最小斜率线', hEn: '2. Error Bars & Max/Min Gradient',
          bodyZh: '利用绝对误差传播 Δ(ln A) = ΔA / A 绘制误差棒，使用最大斜率线与最小斜率线求得阻尼常数 γ = (0.175 ± 0.012) s⁻¹，并验证随厚度 d 增加 γ 呈现趋向于饱和（受集肤深度与磁通穿透限制）的非线性趋势。',
          noteZh: '考官批注：完整呈现了“原始数据 → 误差传播公式 → 绘图拟合 → 最大最小斜率不确定度”，完全满足 IB 物理 Data Analysis 满分要求。'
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
      sections: [
        {
          hZh: '1. 准一级条件与 Beer-Lambert 校准', hEn: '1. Pseudo-First-Order Setup',
          bodyZh: '采用 0.10 mol dm⁻³ NaOH 与 2.0×10⁻⁵ mol dm⁻³ 结晶紫（浓度比 5000:1），确保 [OH⁻] 近似恒定。先在 λ_max = 590 nm 绘制标准曲线验证线性区间（R² = 0.9992）。',
          noteZh: '考官批注：先校准仪器与反应级数前提，是化学动力学 IA 最容易拉开分差的专业素养。'
        },
        {
          hZh: '2. Arrhenius 线性拟合与文献对比', hEn: '2. Arrhenius Regression',
          bodyZh: '在 293–318 K 下测得 ln k 对 1/T 斜率为 −6410 ± 280 K，得出活化能 E_a = (53.3 ± 2.3) kJ mol⁻¹。计算相对误差并将主要系统误差归因于高温段比色皿内溶液温降。',
          noteZh: '考官批注：把随机误差（≤ 4.3%）与系统偏差分开讨论，指出“误差区间是否覆盖文献值”是 Conclusion 拿高分的关键。'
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
      sections: [
        {
          hZh: '1. 初速率定义与生物学合理性', hEn: '1. Initial Velocity Protocol',
          bodyZh: '使用气体压力传感器记录前 15 s 的 O₂ 压强斜率作为初速率 v₀，避开底物耗尽与产物反馈抑制。每个 pH 梯度设置 6 个 [H₂O₂] 浓度并重复 5 次。',
          noteZh: '考官批注：用非线性 Michaelis-Menten 曲线直接拟合 Km，并补充讨论低浓度点在双倒数图中误差放大的数学缺陷，非常出彩。'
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
      sections: [
        {
          hZh: '1. 紧扣 Key Concept: Intervention', hEn: '1. Integrating Intervention',
          bodyZh: '从第一段起明确界定“政府干预（Intervention）”作为核心分析视角，利用带 MSC/MPC 与福利损失三角形（Welfare Loss Triangle）的精确供需图分析从量碳税对均衡产量 Q_m → Q_opt 的移动效果。',
          noteZh: '考官批注：IB 经济 IA 必须在正文各部分自然呼应 Key Concept，并在结尾评估政策对低收入旅客的累退性（Regressive）与跨国碳泄漏风险。'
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
      sections: [
        {
          hZh: '1. 明确客户痛点与可量化成功标准', hEn: '1. Client & Testable Criteria',
          bodyZh: '食堂经理提出“每周二、四 12:15 排队溢出”的具体问题，列出 6 条可量化测试的 Success Criteria（例如 MAPE < 12%、单次调度计算 < 200ms、移动端无滚动条）。',
          noteZh: '考官批注：避免笼统写“界面美观好用”。每条成功标准都要在 Criterion E 中逐一引用客户测试反馈与实测数值对应验证。'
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
      sections: [
        {
          hZh: '1. 理论与实验双轨闭环', hEn: '1. Dual Theoretical–Experimental Loop',
          bodyZh: '利用拉格朗日方程推导耦合二阶 ODE，在 Python 中实现 4 阶龙格-库塔（RK4）积分器并计算两条相差 Δθ₀ = 10⁻³ rad 轨迹的相空间距离对数增长率；同时用 240 fps 高速摄像追踪自制低摩擦双摆并对比发散斜率 λ。',
          noteZh: '考官批注：Physics EE 拿 A 的核心是“独立建立可证伪的定量模型并对比实验误差”。这里清晰量化了空气阻力对 λ 估计值的系统性压低。'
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
      sections: [
        {
          hZh: '1. 双重差分（DiD）与一手菜单追踪', hEn: '1. Difference-in-Differences Design',
          bodyZh: '收集调薪前后相邻行政区 42 家独立餐厅的菜单价格与兼职排班数据，采用基础 OLS 与双重差分框架剥离通胀趋势干扰，检验利润率压缩与价格转嫁比例。',
          noteZh: '考官批注：方法论透明且承认平行趋势假设的局限，展现了远超高中教材的实证经济素养。'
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
      sections: [
        {
          hZh: '1. 精准拆解命题与核心张力', hEn: '1. Unpacking the Prescribed Title',
          bodyZh: '文章开篇避免字典式定义，直接将“可测量”操作化为“可被通用标尺编码为数值”，并提出双重张力：精确度提升往往以剥离语境维度为代价。',
          noteZh: '考官批注：A 档 TOK 论文的显著特征是“持续回应命题而非跑题讲科学史”，每一段结尾都有清晰的“So what?（认识论推论）”。'
        },
        {
          hZh: '2. 跨领域互鉴与有力反论', hEn: '2. Cross-AOK Counterclaims',
          bodyZh: '在自然科学中对比热力学宏观测量与心理测量量表效度困境；在艺术中以博物馆拍卖价算法预测与现场观展情感冲击形成对照，指出量化本身依赖前期非量化的价值判断。',
          noteZh: '考官批注：反驳不是简单说“但是也有人不同意”，而是用真实案例动摇自己上一节主张的适用前提。'
        }
      ]
    }
,
    {
      id: 'ex-epq-ai', curriculum: 'A-Level', type: 'EPQ', subject: 'EPQ Dissertation', grade: '48 / 50 (A*)',
      titleZh: '可解释深度学习在基层糖尿病视网膜病变筛查中的公平性研究',
      titleEn: 'Explainable Deep Learning Fairness in Retinopathy Screening',
      wbTab: 'code', wbPreset: 'pca',
      criteria: [
        { k: 'AO1 Manage', s: '10/10' }, { k: 'AO2 Resources', s: '10/10' },
        { k: 'AO3 Develop', s: '19/20' }, { k: 'AO4 Review', s: '9/10' }
      ],
      sections: [
        {
          hZh: '1. 选题聚焦与文献评估矩阵', hEn: '1. Focused Question & Source Critique',
          bodyZh: '将宽泛的“AI 看病”收敛至农村诊所可部署的轻量 CNN 筛查，对比 18 篇同行评审医学文献中的敏感度、特异度与肤色亚组偏差数据。',
          bodyEn: 'Narrowed broad "AI in healthcare" into clinic-deployable lightweight CNNs, critiquing 18 peer-reviewed papers on sensitivity, specificity, and demographic parity.',
          noteZh: '考官批注：AO2 满分关键在于对来源局限性（训练集医院集中、缺少外部验证）的交叉对比，而非简单罗列引用。',
          noteEn: 'Examiner Note: Full AO2 marks require cross-evaluating source limitations (e.g., single-hospital bias) rather than summarizing studies sequentially.'
        },
        {
          hZh: '2. 过程日志（Production Log）与反思', hEn: '2. Production Log & Mid-Project Pivot',
          bodyZh: '中期发现高分辨率模型无法在低端平板运行，在 Production Log 中完整记录从 ResNet-50 转向 MobileNetV3 + Grad-CAM 的量化权衡与原因。',
          bodyEn: 'Logged the mid-project pivot from ResNet-50 to MobileNetV3 + Grad-CAM after profiling mobile latency, justifying each decision with evidence.',
          noteZh: '考官批注：EPQ 评估的是“研究旅程”而非仅终稿。透明展示迭代理由直接拉满 AO1 与 AO4。',
          noteEn: 'Examiner Note: EPQ rewards transparent decision-making across the research journey, securing top AO1 and AO4 marks.'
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
      sections: [
        {
          hZh: '1. 文献空白（Research Gap）定位', hEn: '1. Establishing the Research Gap',
          bodyZh: '指出既有城市气象研究多聚焦温带郊区模拟，而对亚热带高密度混杂屋顶街区的实测传感器数据存在显著缺口。',
          bodyEn: 'Identified that prior urban-climate models skew toward temperate suburbs, leaving a clear gap in ground-sensor evidence for dense subtropical blocks.',
          noteZh: '考官批注：AP Research 5 分论文必须在导论末尾用一句清晰陈述点明本研究填补了哪一具体缺口。',
          noteEn: 'Examiner Note: Top AP Research papers articulate a precise, evidence-backed gap statement linking directly to their method choice.'
        },
        {
          hZh: '2. 统计显著性与局限性讨论', hEn: '2. Statistical Rigor & Limitations',
          bodyZh: '采用成对前后对照设计与 Welch t 检验，发现高反照率屋面使午后峰值温度平均下降 1.8 °C (p = 0.004)，同时坦诚报告风速波动混杂因素。',
          bodyEn: 'Applied matched before-after sensor pairs with Welch t-tests showing −1.8 °C peak drop (p = 0.004), explicitly evaluating wind-speed confounding.',
          noteZh: '考官批注：将统计结果与建筑能效政策建议精准挂钩，兼顾科学严谨性与现实影响。',
          noteEn: 'Examiner Note: Connecting empirical findings to actionable policy while bounding generalizability elevates scholarly credibility.'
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
      sections: [
        {
          hZh: '1. 多视角透镜对话', hEn: '1. Multi-Lens Dialogue',
          bodyZh: '将医学伦理、卫生经济学与监管法学三个视角编织在同一论证主线中，指出“历史支出代理变量”会系统性低估弱势群体重症风险。',
          bodyEn: 'Wove clinical ethics, health economics, and regulatory law into a single cohesive argument exposing proxy-spending bias.',
          noteZh: '考官批注：避免分段堆砌视角；让不同作者的观点在同一段落中彼此回应与制约。',
          noteEn: 'Examiner Note: True synthesis puts multiple lenses in direct conversation inside paragraphs rather than isolating them.'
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
      sections: [
        {
          hZh: '1. 双目标设定与成功标准', hEn: '1. Learning & Product Goals',
          bodyZh: '明确区分“掌握无障碍软硬件设计原则”（Learning Goal）与“交付 26 枚 3D 打印盲文字块及伴随网页”（Product Goal），并附社区视障协会测试表。',
          bodyEn: 'Clearly separated Learning Goal (inclusive engineering) from Product Goal (26 3D-printed tiles + web audio app) with user-test rubrics.',
          noteZh: '考官批注：MYP 7 分报告必须给出具体时间线、ATL 技能应用实例与真实测试数据。',
          noteEn: 'Examiner Note: Level 7 MYP reports link concrete ATL skill evidence directly to measured product-testing outcomes.'
        }
      ]
    }
  ];

  global.ICExemplarsData = { EXEMPLARS };
  global.IBExemplarsData = global.ICExemplarsData;
})(window);
