(() => {
  "use strict";

  const STORAGE_KEY = "shu899-study-dashboard-v1";
  const DAY_MS = 24 * 60 * 60 * 1000;
  const TOTAL_WEEKS = 52;

  const PHASES = [
    {
      id: "p1",
      name: "基础建构",
      range: "第 1—12 周",
      start: 1,
      end: 12,
      hours: "8—10 小时/周",
      goal: "完成第 1—6 章，建立能带、统计、输运与 pn 结的连续理解。"
    },
    {
      id: "p2",
      name: "界面与外场",
      range: "第 13—24 周",
      start: 13,
      end: 24,
      hours: "10—12 小时/周",
      goal: "完成第 6—13 章，把结、界面、光学、热电与磁效应接回主线。"
    },
    {
      id: "p3",
      name: "题型攻坚",
      range: "第 25—38 周",
      start: 25,
      end: 38,
      hours: "12—14 小时/周",
      goal: "第二轮闭卷输出：术语、简答、计算模板、八张图与跨章综合题。"
    },
    {
      id: "p4",
      name: "模考冲刺",
      range: "第 39—48 周",
      start: 39,
      end: 48,
      hours: "14—16 小时/周",
      goal: "整套限时训练，按错因修补薄弱章节，形成稳定答题节奏。"
    },
    {
      id: "p5",
      name: "考前封卷",
      range: "第 49—52 周",
      start: 49,
      end: 52,
      hours: "8—10 小时/周",
      goal: "只维护公式、图像、错题和手感，不再增加新资料。"
    }
  ];

  const WEEKS = [
    {
      week: 1,
      phase: "p1",
      title: "建立课程地图与起始诊断",
      objective: "先浏览全书目录，再用四道代表题确定起点。先从薄弱处开始，不必逐页抄写。",
      tasks: [
        ["concept", "通读主讲义目录，用自己的话写出全书四个核心问题。"],
        ["formula", "建立符号、单位和常数表：k₀T、q、ε₀、Si 的 εr、ni、Eg。"],
        ["practice", "完成诊断：载流子浓度、迁移率、pn 结 W/Cj、MIS VT 各一题。"],
        ["output", "做出一页 1—13 章知识地图，并用红色标出当前薄弱章节。"]
      ]
    },
    {
      week: 2,
      phase: "p1",
      title: "第 1 章：能带与有效质量",
      objective: "把晶格结构、E-k、有效质量、空穴和直接/间接带隙连成一条线。",
      tasks: [
        ["concept", "复述布洛赫定理、共有化运动、有效质量与空穴的物理意义。"],
        ["formula", "整理 m*、准动量、回旋共振和多谷电导有效质量公式。"],
        ["practice", "完成晶格常数/原子密度和回旋共振各一道计算。"],
        ["output", "手画 Si、GaAs 的 E-k 简图，标注导带极小与价带极大位置。"]
      ]
    },
    {
      week: 3,
      phase: "p1",
      title: "第 2 章：杂质、缺陷与补偿",
      objective: "理解掺杂工程如何改变载流子类型，并准确处理施主、受主和补偿。",
      tasks: [
        ["concept", "区分替位/间隙杂质、浅/深能级、复合中心与陷阱。"],
        ["formula", "整理类氢电离能、轨道半径、电中性条件与有效杂质公式。"],
        ["practice", "完成两道补偿后 n0、p0 与费米能级位置计算。"],
        ["output", "制作“Si 中施主/受主判断”与“深能级作用”两张速查卡。"]
      ]
    },
    {
      week: 4,
      phase: "p1",
      title: "第 3 章上：状态密度与载流子浓度",
      objective: "从量子态数量推到 Nc、Nv 和 ni，而不是只背最终公式。",
      tasks: [
        ["concept", "解释 g(E)、费米分布和玻尔兹曼近似各自解决什么问题。"],
        ["formula", "独立推出 n0、p0、ni² 以及 Nc、Nv 的温度与质量依赖。"],
        ["practice", "给定掺杂和温度，连续计算 n0、p0、Ec−EF 三道题。"],
        ["output", "写一页“状态密度 → 占据概率 → 载流子浓度”的推导链。"]
      ]
    },
    {
      week: 5,
      phase: "p1",
      title: "第 3 章中：费米能级移动规律",
      objective: "把掺杂、补偿、温度和简并判据统一到电中性条件上。",
      tasks: [
        ["concept", "解释掺杂越重、补偿越强、温度升高时 EF 分别如何移动。"],
        ["formula", "整理 Ei 表达式、EF 相对 Ei 的位置和简并判据。"],
        ["practice", "完成 N 型和 P 型各两道 EF 位置题，并检查数量级。"],
        ["output", "手画四组 EF 位置示意图：轻掺、重掺、简并、高温本征。"]
      ]
    },
    {
      week: 6,
      phase: "p1",
      title: "第 3 章下：四温区与综合计算",
      objective: "先判断温区，再决定使用杂质完全电离、弱电离还是本征公式。",
      tasks: [
        ["concept", "说清弱电离、饱和、过渡、本征四温区的物理判据。"],
        ["formula", "默写弱电离近似和本征区公式，并标明各自使用条件。"],
        ["practice", "完成 3 道温度变化综合题，其中至少 1 道在 500 K。"],
        ["output", "默画 n0 对 1/T 的四区图，并标出两段直线斜率含义。"]
      ]
    },
    {
      week: 7,
      phase: "p1",
      title: "第 4 章上：散射与迁移率",
      objective: "从微观散射理解迁移率为什么随温度和掺杂非单调变化。",
      tasks: [
        ["concept", "比较电离杂质、声学波、光学波和中性杂质散射。"],
        ["formula", "整理 μ=qτ/m*、马西森定则和两类主要散射的温度依赖。"],
        ["practice", "完成平均自由时间、平均自由程和电导率各一道基础题。"],
        ["output", "画 μ-T 曲线，解释低温上升、高温下降和峰值移动。"]
      ]
    },
    {
      week: 8,
      phase: "p1",
      title: "第 4 章中：电导率与电阻率温度曲线",
      objective: "把载流子浓度和迁移率两个随温度相反变化的效果合在一起。",
      tasks: [
        ["concept", "用“人口与速度拔河”解释 ρ-T 三段变化。"],
        ["formula", "默写混合电导率、本征电导率和电阻率换算关系。"],
        ["practice", "完成 N 型、P 型和本征样品各一道电导率/电阻率题。"],
        ["output", "画 lg ρ 对 1/T 三段图，并标明每段主导因素。"]
      ]
    },
    {
      week: 9,
      phase: "p1",
      title: "第 4 章下：强电场与霍尔效应",
      objective: "掌握霍尔符号、浓度与迁移率计算，并认识速度饱和和耿氏效应。",
      tasks: [
        ["concept", "解释霍尔效应、速度饱和、负微分电导的根本原因。"],
        ["formula", "整理 VH、RH、霍尔迁移率和单位换算关系。"],
        ["practice", "完成 2 道霍尔题，其中一道判断导电类型。"],
        ["output", "制作一张霍尔测量 SOP：方向、符号、单位、合理性检查。"]
      ]
    },
    {
      week: 10,
      phase: "p1",
      title: "第 5 章上：注入与复合",
      objective: "从平衡态进入非平衡态，建立“注入—复合—寿命”的物理图像。",
      tasks: [
        ["concept", "定义非平衡载流子、小注入、寿命、直接/间接/表面/俄歇复合。"],
        ["formula", "整理 Δp(t)=Δp0e⁻ᵗ/τ、净复合率和直接复合寿命。"],
        ["practice", "完成过剩载流子衰减与光电导各一道题。"],
        ["output", "画 SRH 四过程图，标明俘获、发射、复合与产生。"]
      ]
    },
    {
      week: 11,
      phase: "p1",
      title: "第 5 章中：寿命、扩散与准费米能级",
      objective: "把少子能活多久、能走多远、形成多大电流写成一条完整计算链。",
      tasks: [
        ["concept", "解释寿命为何是结构敏感参数，以及为何通常只讲少子寿命。"],
        ["formula", "整理 SRH 寿命、L=√(Dτ)、准费米能级和质量作用定律修正式。"],
        ["practice", "完成寿命—扩散长度—扩散电流三连题 2 组。"],
        ["output", "画出小注入时 n 型半导体的两条准费米能级相对位置。"]
      ]
    },
    {
      week: 12,
      phase: "p1",
      title: "第 5 章下与第一阶段验收",
      objective: "用爱因斯坦关系和连续性方程收束基础阶段，并进行第一次闭卷验收。",
      tasks: [
        ["concept", "逐项解释连续性方程：产生、复合、漂移、扩散各对应哪一项。"],
        ["formula", "独立写出爱因斯坦关系、稳态扩散方程与边界条件。"],
        ["practice", "完成 90 分钟阶段测试：覆盖第 1—5 章核心概念与计算。"],
        ["output", "整理基础阶段错题，列出进入 pn 结前必须修补的 3 个漏洞。"]
      ]
    },
    {
      week: 13,
      phase: "p2",
      title: "第 6 章上：pn 结形成与静电学",
      objective: "从扩散、离子电荷和内建电场推出平衡 pn 结的空间电荷区。",
      tasks: [
        ["concept", "解释扩散—漂移平衡、耗尽近似、内建电场与接触电势差。"],
        ["formula", "整理泊松方程、电荷平衡和耗尽层边界条件。"],
        ["practice", "根据给定 Na、Nd 判断轻掺杂侧与耗尽区宽度分配。"],
        ["output", "手画 ρ-E-V 三联图和平衡 pn 结能带图。"]
      ]
    },
    {
      week: 14,
      phase: "p2",
      title: "第 6 章中：pn 结核心公式链",
      objective: "形成 Vbi → W → xn/xp → Emax → Cj 的稳定计算顺序。",
      tasks: [
        ["concept", "解释 Vbi 为什么不能直接用电压表测量。"],
        ["formula", "默写突变结 Vbi、W、xn/xp、Emax 与 Cj 及适用条件。"],
        ["practice", "完成零偏和一个反偏电压下的整套 pn 结计算。"],
        ["output", "做一页“pn 结静电学 8 分钟 SOP”，只保留单位和检查点。"]
      ]
    },
    {
      week: 15,
      phase: "p2",
      title: "第 6 章下：少子注入、I-V 与电容",
      objective: "把能带弯曲、少子扩散、二极管方程和两种电容联系起来。",
      tasks: [
        ["concept", "比较正偏/反偏下的势垒、耗尽区、少子边界浓度和电流来源。"],
        ["formula", "整理 Js、完整 I-V、势垒电容与扩散电容公式。"],
        ["practice", "完成 Js、0.6 V 正向电流和反偏 Cj 各一道题。"],
        ["output", "画平衡、正偏、反偏三张能带图，标出准费米能级。"]
      ]
    },
    {
      week: 16,
      phase: "p2",
      title: "第 6 章综合：击穿与器件参数",
      objective: "把本章从公式训练提升为完整器件分析，处理温度系数和击穿机制。",
      tasks: [
        ["concept", "比较雪崩击穿、齐纳击穿和隧道二极管。"],
        ["formula", "整理击穿电压与临界场的关系，并复习理想因子的偏离来源。"],
        ["practice", "完成一套 15 分 pn 结综合题，限时 20 分钟。"],
        ["output", "制作 pn 结“概念、公式、图形、易错”四象限复盘页。"]
      ]
    },
    {
      week: 17,
      phase: "p2",
      title: "第 7 章：金属—半导体接触",
      objective: "从功函数差认识整流与欧姆接触，并把肖特基二极管和 pn 结区分开。",
      tasks: [
        ["concept", "解释肖特基势垒、反阻挡层、费米能级钉扎和欧姆接触。"],
        ["formula", "整理 φBn、VD、W 与热电子发射公式。"],
        ["practice", "完成 n 型肖特基势垒、耗尽宽度和接触类型判断各一题。"],
        ["output", "画 n 型金属—半导体能带图，完成肖特基/pn 结五项对比表。"]
      ]
    },
    {
      week: 18,
      phase: "p2",
      title: "第 8 章上：表面状态与空间电荷区",
      objective: "以 p 型 MIS 为主线，理解栅压如何控制表面势和能带弯曲。",
      tasks: [
        ["concept", "解释积累、平带、耗尽、反型四种状态及ψs范围。"],
        ["formula", "整理平带电压、体费米势和强反型判据。"],
        ["practice", "给定 NA、ni、T，计算 φB 与 2φB 各一次。"],
        ["output", "手画四状态能带与电荷示意图，标注 ψs 正负。"]
      ]
    },
    {
      week: 19,
      phase: "p2",
      title: "第 8 章中：阈值电压计算",
      objective: "把氧化层电容、最大耗尽电荷和阈值电压组成固定套路。",
      tasks: [
        ["concept", "解释阈值电压由哪三部分构成，以及各工艺参数如何改变 VT。"],
        ["formula", "默写 Cox、QB、Wm 与 VT，逐项写出单位和适用条件。"],
        ["practice", "完成两道 VT 计算，其中一道加入非零 φms 或 Qox。"],
        ["output", "做一页 MIS 计算模板，专查 cm/nm、电荷符号与面积单位。"]
      ]
    },
    {
      week: 20,
      phase: "p2",
      title: "第 8 章下：高/低频 C-V 与界面电荷",
      objective: "用少子响应时间解释 C-V 曲线，而不是机械背“高频低、低频高”。",
      tasks: [
        ["concept", "比较高频、低频、深耗尽及四类氧化层电荷对 C-V 的影响。"],
        ["formula", "整理 Cmin、总电容串联模型和 C-V 平移规律。"],
        ["practice", "完成 Cmin 与 VT 合并计算；判断三条 C-V 曲线的偏置。"],
        ["output", "手画 p 型 MIS 高/低频 C-V，标出 Cox、Cmin、VFB、VT。"]
      ]
    },
    {
      week: 21,
      phase: "p2",
      title: "第 9 章：半导体异质结",
      objective: "理解能带不连续如何产生量子限制、二维电子气和调制掺杂。",
      tasks: [
        ["concept", "解释异质结、带阶、二维电子气、调制掺杂、量子阱与超晶格。"],
        ["formula", "整理 ΔEc、ΔEv 与无限深量子阱能级公式。"],
        ["practice", "完成一道电子亲和能/带阶小计算。"],
        ["output", "画 AlGaAs/GaAs 异质结能带图并标出二维电子气位置。"]
      ]
    },
    {
      week: 22,
      phase: "p2",
      title: "第 10 章：光学性质",
      objective: "将能带结构、吸收边、光电导和发光器件联系起来。",
      tasks: [
        ["concept", "解释本征吸收、直接/间接跃迁、激子、光电导与光生伏特。"],
        ["formula", "整理光子能量、吸收边、吸收衰减和激光阈值公式。"],
        ["practice", "完成吸收边、波长和光子能量互相换算题 3 道。"],
        ["output", "画 Si/GaAs 吸收边对比，并写“为何 Si 不宜做 LED”。"]
      ]
    },
    {
      week: 23,
      phase: "p2",
      title: "第 11、12 章：热电与磁/压阻",
      objective: "把光、热、磁、应力四类外场响应放到同一张器件应用图中。",
      tasks: [
        ["concept", "比较 Seebeck、Peltier、磁阻和压阻效应的物理机制。"],
        ["formula", "整理 ZT、Π=ST、VH=RHIB/d 与霍尔迁移率。"],
        ["practice", "完成一处温差电动势和一道霍尔浓度/迁移率联算。"],
        ["output", "做四象限应用图：测温/制冷、磁传感器、压力传感器、光伏。"]
      ]
    },
    {
      week: 24,
      phase: "p2",
      title: "第 13 章与第二阶段验收",
      objective: "理解非晶态如何拆掉布洛赫定理、k 守恒和有效质量三根支柱。",
      tasks: [
        ["concept", "解释迁移率边/隙、Mott-CFO、负 U 中心和非晶硅为何难掺杂。"],
        ["formula", "整理扩展态、带尾跳跃、VRH 与 Tauc 公式。"],
        ["practice", "完成 90 分钟阶段测试：pn 结、金半、MIS 与异质结综合。"],
        ["output", "默画非晶 g(E)-E 图和 lgσ-1/T 三通道图。"]
      ]
    },
    {
      week: 25,
      phase: "p3",
      title: "第二轮：第 1—2 章压缩重建",
      objective: "第二遍不再逐页阅读，只重建能带、有效质量、杂质与补偿的判断链。",
      tasks: [
        ["concept", "闭卷说出第 1—2 章每个核心概念的“定义+条件+器件意义”。"],
        ["formula", "重写 m*、类氢模型、电中性条件和有效杂质公式。"],
        ["practice", "只做错题和代表性习题，正确率不到 80% 的题型重学。"],
        ["output", "把第 1—2 章压缩成一张 A4 双面卡片。"]
      ]
    },
    {
      week: 26,
      phase: "p3",
      title: "第二轮：第 3 章统计模块",
      objective: "把本章所有计算统一成“判温区—选公式—求 EF—查数量级”。",
      tasks: [
        ["concept", "用 3 分钟讲清四温区和 EF 移动规律。"],
        ["formula", "从 Nc、Nv 到 n0、p0、ni、EF 独立写完整公式树。"],
        ["practice", "做 5 道不同温度、不同补偿度的载流子浓度题。"],
        ["output", "更新四温区和 EF 位置两张核心图。"]
      ]
    },
    {
      week: 27,
      phase: "p3",
      title: "第二轮：第 4—5 章输运模块",
      objective: "把平衡输运与非平衡输运分开，再用连续性方程统一。",
      tasks: [
        ["concept", "闭卷比较平衡/非平衡、漂移/扩散、多子/少子寿命。"],
        ["formula", "默写迁移率、马西森、L、SRH、准费米与连续性方程。"],
        ["practice", "做霍尔、光电导、寿命—扩散—电流三组题。"],
        ["output", "把第 4—5 章压缩成“交通规则”一页因果图。"]
      ]
    },
    {
      week: 28,
      phase: "p3",
      title: "第二轮：第 6 章 pn 结主线",
      objective: "将 pn 结从概念、图像、公式到计算完整打通，做到一题全链路。",
      tasks: [
        ["concept", "用 5 分钟讲清 pn 结形成与正/反偏变化。"],
        ["formula", "闭卷默写 pn 结 10 个主公式及适用条件。"],
        ["practice", "做 3 道不同掺杂的 Vbi/W/Emax/Cj/I 综合题。"],
        ["output", "重画三张能带图、两张电容图和一张温度特性图。"]
      ]
    },
    {
      week: 29,
      phase: "p3",
      title: "第二轮：第 7—8 章界面模块",
      objective: "把金属接触、表面与 MIS 的能带和 C-V 计算变成固定答题模板。",
      tasks: [
        ["concept", "比较肖特基、欧姆、积累、耗尽和反型的判断依据。"],
        ["formula", "默写肖特基势垒、W、Cox、VT、Cmin 与平带电压。"],
        ["practice", "分别完成一道金属接触和一道 MIS 计算。"],
        ["output", "画金半能带图和高/低频 C-V，并写各自关键结论。"]
      ]
    },
    {
      week: 30,
      phase: "p3",
      title: "第二轮：第 9—13 章概念压缩",
      objective: "这部分以术语、比较和器件联系为主，压缩为可快速复述的结论卡。",
      tasks: [
        ["concept", "复述异质结、光吸收、热电、霍尔和非晶态五组核心概念。"],
        ["formula", "整理带阶、吸收边、ZT、霍尔参数和非晶导电公式。"],
        ["practice", "完成各章代表性小计算，每题不超过 10 分钟。"],
        ["output", "制作五张“原理—公式—器件”三栏卡。"]
      ]
    },
    {
      week: 31,
      phase: "p3",
      title: "47 条名词解释闭卷化",
      objective: "名词解释按“定义—机制—判据—用途”四点回答，避免一段话写到底。",
      tasks: [
        ["concept", "分三组复习 47 条名词，每组完成口头解释。"],
        ["formula", "为带公式的名词补上公式和适用条件。"],
        ["practice", "随机抽 15 条，限时 35 分钟闭卷书写。"],
        ["output", "把不能稳定复述的术语做成下一轮 10 张间隔复习卡。"]
      ]
    },
    {
      week: 32,
      phase: "p3",
      title: "45 道简答题结构化输出",
      objective: "把简答从“知道”变成“按点作答”，每题固定 3—5 个得分点。",
      tasks: [
        ["concept", "把 45 题按“形成机制、比较、图像解释、器件应用”分类。"],
        ["formula", "为涉及公式的问题补条件与单位。"],
        ["practice", "随机抽 12 题，每题限时 8 分钟闭卷作答。"],
        ["output", "整理重复率最高的 10 个答题骨架。"]
      ]
    },
    {
      week: 33,
      phase: "p3",
      title: "12 类计算模板：前六类",
      objective: "完成能带、统计、电导、寿命扩散、pn 结静电学等基础母题。",
      tasks: [
        ["concept", "对每一类先写题型识别标志，再写公式选择理由。"],
        ["formula", "默写前六类模板的公式、条件与单位。"],
        ["practice", "每类各做 2 题，限时完成后集中订正。"],
        ["output", "制作六页计算模板卡，每页只保留一页可复习的信息。"]
      ]
    },
    {
      week: 34,
      phase: "p3",
      title: "12 类计算模板：后六类",
      objective: "完成 pn I-V、金属接触、MIS、霍尔、光学与击穿等器件母题。",
      tasks: [
        ["concept", "说清每类题中哪些条件会改变公式，尤其是正偏/反偏和简并。"],
        ["formula", "默写后六类公式、典型数量级与合理性区间。"],
        ["practice", "每类各做 2 题，并执行单位链检查。"],
        ["output", "制作一张“答案数量级体检表”。"]
      ]
    },
    {
      week: 35,
      phase: "p3",
      title: "八张核心图专项",
      objective: "每张图必须满足“坐标、曲线、标签、结论”四要素。",
      tasks: [
        ["concept", "为八张图分别写出必须出现的元件和常见扣分点。"],
        ["formula", "把图上的关键拐点、斜率和电压与公式对应起来。"],
        ["practice", "八张图各限时 8 分钟绘制，完成两轮。"],
        ["output", "选出最差的 2 张图，隔 3 天再默画一次。"]
      ]
    },
    {
      week: 36,
      phase: "p3",
      title: "公式适用条件与量纲总审",
      objective: "解决“公式会写但题一换条件就错”的问题，建立条件意识。",
      tasks: [
        ["concept", "逐条判断公式属于平衡/非平衡、简并/非简并、突变/单边结。"],
        ["formula", "制作“物理量—公式—条件—单位—数量级”五列表。"],
        ["practice", "随机抽 20 个公式，只写条件和单位，不写数值。"],
        ["output", "把最容易混用的 10 组公式做成正误对照卡。"]
      ]
    },
    {
      week: 37,
      phase: "p3",
      title: "跨章综合题连接训练",
      objective: "练习一道题从载流子统计走到 pn 结、MIS 或光电器件的完整链路。",
      tasks: [
        ["concept", "画出“统计—输运—非平衡—器件”的跨章知识网络。"],
        ["formula", "整理每一步的输入量和输出量，检查公式衔接。"],
        ["practice", "完成 3 道跨章综合题，每道写清知识路径。"],
        ["output", "记录跨章题最常断掉的 3 个连接点。"]
      ]
    },
    {
      week: 38,
      phase: "p3",
      title: "题型攻坚阶段验收",
      objective: "用一套结构化测试验证术语、简答、计算和画图是否都能闭卷输出。",
      tasks: [
        ["concept", "完成 20 条名词与 8 道简答的闭卷抽测。"],
        ["formula", "限时默写全部公式条件卡。"],
        ["practice", "完成 4 道计算题，覆盖统计、非平衡、pn、MIS。"],
        ["output", "按失分原因重排下一阶段模考计划。"]
      ]
    },
    {
      week: 39,
      phase: "p4",
      title: "第一次整套限时模拟",
      objective: "按 150 分/180 分钟完成试卷，先测真实答题节奏和失分结构。",
      tasks: [
        ["concept", "考前用 15 分钟浏览公式和核心图，不临时学习新知识。"],
        ["formula", "模拟时单独记录每题使用的公式与条件，方便复盘中定位。"],
        ["practice", "180 分钟闭卷完成整套试卷，不查书、不超时。"],
        ["output", "记录总用时、空白题和每个大题的失分类型。"]
      ]
    },
    {
      week: 40,
      phase: "p4",
      title: "模拟一精修：从失分反推漏洞",
      objective: "不重刷整套卷，先把每题错误追到具体章节和具体条件。",
      tasks: [
        ["concept", "把错题按概念、条件、符号、单位、运算、画图六类归因。"],
        ["formula", "重写错题对应公式，并明确哪一个条件用错。"],
        ["practice", "重做错题及同型变式题各 2 道。"],
        ["output", "更新章节掌握度，挑出本周唯一优先修补章节。"]
      ]
    },
    {
      week: 41,
      phase: "p4",
      title: "第二次整套限时模拟",
      objective: "验证模拟一修补是否迁移到新题，重点控制计算题时间。",
      tasks: [
        ["concept", "开考前用 10 分钟复述 pn 结和 MIS 两个高频主线。"],
        ["formula", "检查计算器中 ln、eˣ、开方和括号运算是否熟练。"],
        ["practice", "180 分钟完成模拟二，并强制预留 20 分钟检查。"],
        ["output", "比较两次模拟的分数、用时和重复错误。"]
      ]
    },
    {
      week: 42,
      phase: "p4",
      title: "模拟二精修与外部题源筛选",
      objective: "优先使用教材课后题和同类院校题，只补充与899主线一致的题型。",
      tasks: [
        ["concept", "对照教材章节核对模拟卷是否覆盖主干，跳过偏难怪题。"],
        ["formula", "整理这次题目中出现的等价变形与新公式。"],
        ["practice", "从外部题源选 6 道代表性题，限时 70 分钟。"],
        ["output", "建立“保留/跳过”题源清单，防止继续收集新资料。"]
      ]
    },
    {
      week: 43,
      phase: "p4",
      title: "第三次整套限时模拟",
      objective: "把做题顺序固定为选择填空、简答画图、计算、检查四个区块。",
      tasks: [
        ["concept", "盲写 8 张核心图的图和结论要点。"],
        ["formula", "开考前默写 pn 结和 MIS 公式表。"],
        ["practice", "完成模拟三，严格执行时间分区。"],
        ["output", "检查是否有“会做但没时间”的题目，并调整顺序。"]
      ]
    },
    {
      week: 44,
      phase: "p4",
      title: "模拟三精修与错因统计",
      objective: "用多次模考的重复错误确定考前最值得投入的章节。",
      tasks: [
        ["concept", "把三次模拟错误按章节和原因二维统计。"],
        ["formula", "集中复习出现频率最高的 8 个公式条件。"],
        ["practice", "重做三套卷中的全部错题，并补同型题。"],
        ["output", "画一张个人失分热区图，确定前三个补强章节。"]
      ]
    },
    {
      week: 45,
      phase: "p4",
      title: "计算速度与单位链专项",
      objective: "把每道常规计算的前 3 分钟用于识别题型、条件与单位，减少低级失分。",
      tasks: [
        ["concept", "总结各类题的数量级检验标准。"],
        ["formula", "只写出最常出错的符号与单位，不重抄整本公式。"],
        ["practice", "做 12 道短计算，每题限时 8 分钟。"],
        ["output", "记录每道题从读题到选式的耗时，定位卡点。"]
      ]
    },
    {
      week: 46,
      phase: "p4",
      title: "概念、简答与画图速度专项",
      objective: "概念题快速列点，画图题先骨架后细节，避免长篇失焦。",
      tasks: [
        ["concept", "训练 20 条名词，每条 45 秒内说出四点。"],
        ["formula", "把问答中涉及的公式与结论写成固定句式。"],
        ["practice", "完成 8 道简答与 4 张图的限时组合训练。"],
        ["output", "选出可稳定复用的 6 个简答开头模板。"]
      ]
    },
    {
      week: 47,
      phase: "p4",
      title: "第四次整套限时模拟",
      objective: "验证时间控制和题型切换，目标是不出现大面积空白。",
      tasks: [
        ["concept", "模拟前只复习错题摘要和两张主图。"],
        ["formula", "按“先写公式再代数”的规范完成所有计算。"],
        ["practice", "完成模拟四，记录每个大题结束时间。"],
        ["output", "找到最容易被卡住的一道题，并规定跳题阈值。"]
      ]
    },
    {
      week: 48,
      phase: "p4",
      title: "模考阶段总整合",
      objective: "把四次模拟的重复错误合并，停止盲目刷新题。",
      tasks: [
        ["concept", "重述四套卷共同暴露的 5 个概念问题。"],
        ["formula", "制作最终版 A4 公式条件和数量级清单。"],
        ["practice", "重做全部高频错题，优先于再做新卷。"],
        ["output", "形成考前 14 天每日 30 分钟复习清单。"]
      ]
    },
    {
      week: 49,
      phase: "p5",
      title: "公式与适用条件最终封版",
      objective: "冻结公式材料，只维护正确版本，不再更换资料。",
      tasks: [
        ["concept", "逐条口述公式的物理含义与不能用的场景。"],
        ["formula", "默写最终版公式表，错项用红笔标注后重默。"],
        ["practice", "随机抽 6 道计算，只检查题型识别与首步公式。"],
        ["output", "把公式表控制在 6 页以内，保证一天可过一遍。"]
      ]
    },
    {
      week: 50,
      phase: "p5",
      title: "核心图与术语最后回炉",
      objective: "图像做到骨架完全正确，术语做到定义和物理机制准确。",
      tasks: [
        ["concept", "47 条术语按 3 组快速口述，只保留不熟的卡片。"],
        ["formula", "把八张图的拐点和公式一一对应。"],
        ["practice", "八张图各画一次，首次未画全的隔日重画。"],
        ["output", "做一张“图—公式—结论”三列总表。"]
      ]
    },
    {
      week: 51,
      phase: "p5",
      title: "最后一次模拟与错题清单",
      objective: "检验最终状态；模拟后只修正会影响得分的习惯性错误。",
      tasks: [
        ["concept", "模拟前闭卷复述全书主线与各章连接。"],
        ["formula", "默写 pn 结、MIS、霍尔三张高频公式卡。"],
        ["practice", "完成最后一次 180 分钟模拟。"],
        ["output", "停止新增题目，把错题压缩到不超过 20 个反复出错点。"]
      ]
    },
    {
      week: 52,
      phase: "p5",
      title: "考试就绪与轻复习",
      objective: "保持睡眠、计算器熟练度和答题规范，不在最后阶段推翻原有理解。",
      tasks: [
        ["concept", "只复习最终公式表、八张图和 20 个高频错点。"],
        ["formula", "用计算器完成一次 ln、eˣ、开方和单位换算检查。"],
        ["practice", "各做 2 道最熟悉的 pn 结与 MIS 题保持手感。"],
        ["output", "准备证件、计算器、文具和答题时间分配卡，提前休息。"]
      ]
    }
  ];

  const CHAPTERS = [
    {
      n: 1,
      title: "半导体中的电子状态",
      priority: "A",
      essence: "能带、E-k、有效质量、空穴、直接/间接带隙。",
      tasks: ["解释能带、空穴与有效质量", "写出 m* 与回旋共振条件", "画 Si/GaAs E-k 简图", "闭卷完成本章习题"]
    },
    {
      n: 2,
      title: "杂质和缺陷能级",
      priority: "B",
      essence: "施主/受主、类氢模型、补偿、深能级与复合中心。",
      tasks: ["判断施主、受主与补偿", "写出类氢与电中性公式", "画浅能级与深能级位置", "闭卷完成补偿计算"]
    },
    {
      n: 3,
      title: "热平衡载流子统计",
      priority: "S",
      essence: "状态密度、费米分布、n0/p0、ni、四温区与 EF。",
      tasks: ["解释四温区与 EF 移动", "默写 Nc/Nv、n0/p0、ni", "画 n0-1/T 四区图", "完成五种温度掺杂计算"]
    },
    {
      n: 4,
      title: "半导体的导电性",
      priority: "A",
      essence: "散射、迁移率、电导率、温度曲线、霍尔效应。",
      tasks: ["比较四种散射机制", "写出 μ、σ、马西森与 RH", "画 μ-T 与 ρ-T 曲线", "闭卷完成霍尔计算"]
    },
    {
      n: 5,
      title: "非平衡载流子",
      priority: "S",
      essence: "注入、复合、寿命、准费米能级、扩散与连续性方程。",
      tasks: ["解释复合与寿命", "写 SRH、L、D/μ 方程", "画准费米与 SRH 图", "完成寿命—扩散—电流链"]
    },
    {
      n: 6,
      title: "pn 结",
      priority: "S",
      essence: "耗尽层、能带、I-V、少子注入、势垒/扩散电容、击穿。",
      tasks: ["讲清 pn 结形成与偏置", "默写十条核心公式", "画三张能带与电容图", "完成整套 15 分题"]
    },
    {
      n: 7,
      title: "金属和半导体接触",
      priority: "A",
      essence: "功函数、电子亲和能、肖特基、费米钉扎与欧姆接触。",
      tasks: ["判断肖特基/欧姆", "写 φBn、VD、W 与 J", "画 n/p 型能带图", "完成五项器件对比"]
    },
    {
      n: 8,
      title: "半导体表面与 MIS",
      priority: "S",
      essence: "表面势、积累/耗尽/反型、VT、高频/低频 C-V、深耗尽。",
      tasks: ["解释四种表面状态", "写 Cox、VT、Cmin", "画高/低频 C-V", "完成 VT/Cmin 综合题"]
    },
    {
      n: 9,
      title: "半导体异质结",
      priority: "B",
      essence: "带阶、二维电子气、调制掺杂、量子阱与超晶格。",
      tasks: ["解释异质结与调制掺杂", "写 ΔEc、ΔEv、En", "画异质结能带图", "完成带阶小计算"]
    },
    {
      n: 10,
      title: "半导体的光学性质",
      priority: "B",
      essence: "本征吸收、吸收边、直接/间接跃迁、光电导与发光。",
      tasks: ["解释吸收与复合发光", "写 λ=1.24/Eg 等公式", "画吸收边对比", "完成光电计算"]
    },
    {
      n: 11,
      title: "半导体的热电性质",
      priority: "C",
      essence: "Seebeck、Peltier、Thomson 与热电优值。",
      tasks: ["比较三类热电效应", "写 ZT 与 Π=ST", "画热电器件示意", "记忆应用与趋势"]
    },
    {
      n: 12,
      title: "磁效应与压阻效应",
      priority: "A",
      essence: "霍尔系数、磁阻、压阻与传感器应用。",
      tasks: ["解释霍尔与磁阻", "写 VH、RH、μH", "画霍尔测量示意", "完成类型与浓度判断"]
    },
    {
      n: 13,
      title: "非晶态半导体",
      priority: "C",
      essence: "短程有序、迁移率边、Mott-CFO、非晶硅与 Tauc。",
      tasks: ["解释迁移率边和隙态", "写三段导电与 Tauc", "画 g(E) 与 lgσ 图", "完成选读章概念题"]
    }
  ];

  const DRAWINGS = [
    "直接带隙与间接带隙 E-k 图",
    "载流子浓度 n₀-1/T 四温区图",
    "pn 结 ρ-E-V 三联图",
    "pn 结平衡、正偏、反偏能带图",
    "pn 结正偏少子分布图",
    "金属—半导体肖特基能带图",
    "MIS 高频与低频 C-V 图",
    "迁移率随温度变化 μ-T 图"
  ];

  const REVIEW_TASKS = [
    "用 3 分钟闭卷复述本周知识因果链",
    "不看书写出本周主公式与适用条件",
    "合上资料完成一组练习题",
    "手画本周核心图并写结论",
    "口述或书写 5 道相关简答",
    "完成教材对应课后题",
    "做一次 30—90 分钟周测",
    "把本周错题压缩成不超过 5 条防错句"
  ];

  const WEEK_REASONS = ["概念混淆", "公式条件", "符号方向", "单位换算", "画图遗漏", "运算错误"];

  const WEEKDAY_NAMES = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];

  const DEFAULT_STATE = {
    version: 1,
    startDate: "2026-11-28",
    examDate: "2028-12-23",
    tasks: {},
    hours: {},
    ratings: {},
    notes: {},
    chapterTasks: {},
    drawingTasks: {},
    reviewTasks: {},
    reasons: {},
    logs: {
      mastered: "",
      repair: ""
    }
  };

  let state = loadState();
  let activeFilter = "all";

  function cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved || saved.version !== 1) return cloneDefaults();
      if (saved.startDate === "2026-11-28" && saved.examDate === "2027-12-18") {
        saved.examDate = "2028-12-23";
      }
      return {
        ...cloneDefaults(),
        ...saved,
        tasks: { ...(saved.tasks || {}) },
        hours: { ...(saved.hours || {}) },
        ratings: { ...(saved.ratings || {}) },
        notes: { ...(saved.notes || {}) },
        chapterTasks: { ...(saved.chapterTasks || {}) },
        drawingTasks: { ...(saved.drawingTasks || {}) },
        reviewTasks: { ...(saved.reviewTasks || {}) },
        reasons: { ...(saved.reasons || {}) },
        logs: { ...cloneDefaults().logs, ...(saved.logs || {}) }
      };
    } catch {
      return cloneDefaults();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // The page still works if storage is unavailable; progress simply will not persist.
    }
  }

  function escapeHTML(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function parseDate(value) {
    if (!value) return null;
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  function startOfToday() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function formatShortDate(date) {
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  }

  function formatRange(start, end) {
    if (start.getFullYear() === end.getFullYear()) {
      return `${start.getFullYear()}.${start.getMonth() + 1}.${start.getDate()}—${end.getMonth() + 1}.${end.getDate()}`;
    }
    return `${start.getFullYear()}.${start.getMonth() + 1}.${start.getDate()}—${end.getFullYear()}.${end.getMonth() + 1}.${end.getDate()}`;
  }

  function addDays(date, days) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
  }

  function weekStart(weekNumber) {
    return addDays(parseDate(state.startDate), (weekNumber - 1) * 7);
  }

  function weekEnd(weekNumber) {
    return addDays(weekStart(weekNumber), 6);
  }

  function phaseForWeek(weekNumber) {
    return PHASES.find((phase) => weekNumber >= phase.start && weekNumber <= phase.end) || PHASES[0];
  }

  function taskId(weekNumber, index) {
    return `w${weekNumber}-${index}`;
  }

  function chapterTaskId(chapter, index) {
    return `c${chapter}-${index}`;
  }

  function drawingTaskId(index) {
    return `d${index}`;
  }

  function reviewTaskId(index) {
    return `r${index}`;
  }

  function completed(map, id) {
    return Boolean(map[id]);
  }

  function weekDoneCount(week) {
    return week.tasks.reduce((count, _, index) => count + (completed(state.tasks, taskId(week.week, index)) ? 1 : 0), 0);
  }

  function currentWeekNumber() {
    const start = parseDate(state.startDate);
    if (!start) return 1;
    const diff = Math.floor((startOfToday() - start) / (DAY_MS * 7));
    return Math.max(1, Math.min(TOTAL_WEEKS, diff + 1));
  }

  function planWeekProgress() {
    const start = parseDate(state.startDate);
    if (!start) return 0;
    const now = startOfToday();
    const elapsed = (now - start) / (DAY_MS * 7);
    if (elapsed <= 0) return 0;
    if (elapsed >= TOTAL_WEEKS) return 100;
    return (elapsed / TOTAL_WEEKS) * 100;
  }

  function currentWeekElapsedFraction() {
    const start = weekStart(currentWeekNumber());
    const now = startOfToday();
    return Math.max(0, Math.min(1, (now - start) / (DAY_MS * 7)));
  }

  function plannedHoursToDate() {
    const current = currentWeekNumber();
    const fullHours = WEEKS
      .filter((week) => week.week < current)
      .reduce((sum, week) => sum + phaseForWeek(week.week).hoursNumber, 0);
    const currentHours = current <= TOTAL_WEEKS
      ? phaseForWeek(current).hoursNumber * currentWeekElapsedFraction()
      : 0;
    return fullHours + currentHours;
  }

  function loggedHours() {
    return Object.values(state.hours).reduce((sum, value) => {
      const parsed = Number(value);
      return sum + (Number.isFinite(parsed) ? parsed : 0);
    }, 0);
  }

  function totalWeekTasks() {
    return WEEKS.reduce((sum, week) => sum + week.tasks.length, 0);
  }

  function totalWeekTasksDone() {
    return WEEKS.reduce((sum, week) => sum + weekDoneCount(week), 0);
  }

  function chapterDoneCount(chapter) {
    return chapter.tasks.reduce(
      (count, _, index) => count + (completed(state.chapterTasks, chapterTaskId(chapter.n, index)) ? 1 : 0),
      0
    );
  }

  function drawingDoneCount() {
    return DRAWINGS.reduce((count, _, index) => count + (completed(state.drawingTasks, drawingTaskId(index)) ? 1 : 0), 0);
  }

  function reviewDoneCount() {
    return REVIEW_TASKS.reduce((count, _, index) => count + (completed(state.reviewTasks, reviewTaskId(index)) ? 1 : 0), 0);
  }

  function totalAllTasks() {
    const chapterTotal = CHAPTERS.reduce((sum, chapter) => sum + chapter.tasks.length, 0);
    return totalWeekTasks() + chapterTotal + DRAWINGS.length + REVIEW_TASKS.length;
  }

  function totalAllDone() {
    const chapterDone = CHAPTERS.reduce((sum, chapter) => sum + chapterDoneCount(chapter), 0);
    return totalWeekTasksDone() + chapterDone + drawingDoneCount() + reviewDoneCount();
  }

  function updatePhaseHours() {
    PHASES[0].hoursNumber = 9;
    PHASES[1].hoursNumber = 11;
    PHASES[2].hoursNumber = 13;
    PHASES[3].hoursNumber = 15;
    PHASES[4].hoursNumber = 9;
  }
  updatePhaseHours();

  function examDaysRemaining() {
    const exam = parseDate(state.examDate);
    if (!exam) return null;
    return Math.ceil((exam - startOfToday()) / DAY_MS);
  }

  function examYear() {
    const exam = parseDate(state.examDate);
    return exam ? exam.getFullYear() + 1 : null;
  }

  function renderHeroCountdown() {
    const days = examDaysRemaining();
    const node = document.getElementById("countdownDays");
    if (!node) return;
    node.textContent = days === null ? "—" : String(Math.max(0, days));
  }

  function dailyPlanForWeek(week) {
    const phase = phaseForWeek(week.week);
    const dailyMinutes = Math.round((phase.hoursNumber * 60) / 7 / 5) * 5;
    const minutesLabel = `约 ${dailyMinutes} 分钟`;
    return [
      {
        day: WEEKDAY_NAMES[0],
        focus: "概念",
        text: week.tasks[0][1]
      },
      {
        day: WEEKDAY_NAMES[1],
        focus: "推导",
        text: `${week.tasks[1][1]}；把公式条件写成单独一行。`
      },
      {
        day: WEEKDAY_NAMES[2],
        focus: "计算",
        text: `${week.tasks[2][1]}；先判题型，再统一单位。`
      },
      {
        day: WEEKDAY_NAMES[3],
        focus: "课后题",
        text: "完成教材对应小节基础题；错题只记错因和正确判据。"
      },
      {
        day: WEEKDAY_NAMES[4],
        focus: "整理",
        text: `${week.tasks[3][1]}；任选一处向自己口头讲清楚。`
      },
      {
        day: WEEKDAY_NAMES[5],
        focus: "周测",
        text: `闭卷完成本周测试与相关图、简答，记录做题时间和空白题。`
      },
      {
        day: WEEKDAY_NAMES[6],
        focus: "复盘",
        text: "重做本周错题，更新章节清单；只给下周留一个优先修补项。"
      }
    ].map((item) => ({ ...item, minutes: minutesLabel }));
  }

  function renderMetrics() {
    renderHeroCountdown();
    const allDone = totalAllDone();
    const allTotal = totalAllTasks();
    const overallPercent = allTotal ? Math.round((allDone / allTotal) * 100) : 0;
    const current = currentWeekNumber();
    const week = WEEKS[current - 1];
    const weekDone = week ? weekDoneCount(week) : 0;
    const actualHours = loggedHours();
    const plannedHours = plannedHoursToDate();
    const examDays = examDaysRemaining();
    const metrics = [
      {
        label: "任务完成",
        value: overallPercent,
        unit: "%",
        note: `${allDone} / ${allTotal} 项已勾选`,
        primary: true
      },
      {
        label: `第 ${current} 周`,
        value: weekDone,
        unit: `/ ${week ? week.tasks.length : 0}`,
        note: week ? week.title : "计划已完成",
        primary: false
      },
      {
        label: "实际 / 计划学时",
        value: Math.round(actualHours * 10) / 10,
        unit: "h",
        note: `按日期计划约 ${Math.round(plannedHours)} 小时`,
        primary: false
      },
      {
        label: examYear() ? `距 ${examYear()} 初试` : "距预计初试",
        value: examDays === null ? "—" : Math.max(0, examDays),
        unit: examDays === null ? "" : "天",
        note: examDays !== null && examDays < 0 ? "考试日期已经过去" : "大二提前准备 · 日期可调整",
        primary: false
      }
    ];

    document.getElementById("metrics").innerHTML = metrics
      .map(
        (metric) => `
      <article class="metric-card${metric.primary ? " primary" : ""}">
            <p class="metric-label">${escapeHTML(metric.label)}</p>
            <p class="metric-value">${escapeHTML(metric.value)}<span class="metric-unit">${escapeHTML(metric.unit)}</span></p>
            <p class="metric-note">${escapeHTML(metric.note)}</p>
          </article>
        `
      )
      .join("");
  }

  function renderOverview() {
    const current = currentWeekNumber();
    const week = WEEKS[current - 1];
    const start = parseDate(state.startDate);
    const now = startOfToday();
    const title = document.getElementById("currentWeekTitle");
    const status = document.getElementById("currentWeekStatus");
    const objective = document.getElementById("currentObjective");
    const nextAction = document.getElementById("nextAction");
    const facts = document.getElementById("currentWeekFacts");
    const daily = document.getElementById("currentDailyPlan");

    if (!week) {
      title.textContent = "52 周学习计划已经结束";
      status.textContent = "维护阶段";
      objective.textContent = "继续用公式、核心图和错题维持手感，等待考试日期。";
      daily.innerHTML = "";
    } else if (now < start) {
      title.textContent = `第 1 周 · ${week.title}`;
      status.textContent = "即将开始";
      objective.textContent = week.objective;
    } else {
      title.textContent = `第 ${week.week} 周 · ${week.title}`;
      status.textContent = `${weekDoneCount(week)} / ${week.tasks.length} 完成`;
      objective.textContent = week.objective;
    }

    const activeWeek = week || WEEKS[WEEKS.length - 1];
    if (activeWeek) {
      const dailyItems = dailyPlanForWeek(activeWeek);
      daily.innerHTML = `
        <div class="daily-plan-title">
          <strong>本周七日安排</strong>
          <span>${phaseForWeek(activeWeek.week).hours} · 每日 ${dailyItems[0].minutes}</span>
        </div>
        <div class="daily-plan-list">
          ${dailyItems
            .map(
              (item) => `
                <div class="daily-plan-item">
                  <span>${item.day}</span>
                  <strong>${item.focus}</strong>
                  <small>${escapeHTML(item.text)}</small>
                </div>
              `
            )
            .join("")}
        </div>
      `;
    }
    const nextTaskIndex = activeWeek.tasks.findIndex((_, index) => !completed(state.tasks, taskId(activeWeek.week, index)));
    if (nextTaskIndex >= 0) {
      const [type, text] = activeWeek.tasks[nextTaskIndex];
      nextAction.innerHTML = `<strong>下一项 · ${typeLabel(type)}</strong><span>${escapeHTML(text)}</span>`;
    } else {
      nextAction.innerHTML = `<strong>本周任务已完成</strong><span>到章节清单检查遗漏，周末只保留一个下周修补项。</span>`;
    }

    if (activeWeek) {
      facts.innerHTML = `
        <div><dt>日期</dt><dd>${formatRange(weekStart(activeWeek.week), weekEnd(activeWeek.week))}</dd></div>
        <div><dt>阶段</dt><dd>${phaseForWeek(activeWeek.week).name}</dd></div>
        <div><dt>建议投入</dt><dd>${phaseForWeek(activeWeek.week).hours}</dd></div>
      `;
    }
  }

  function renderPhaseProgress() {
    const currentPlan = planWeekProgress();
    const overall = (totalWeekTasksDone() / totalWeekTasks()) * 100;

    document.getElementById("phaseProgress").innerHTML = PHASES.map((phase) => {
      const phaseTasks = WEEKS.filter((week) => week.phase === phase.id);
      const phaseTaskCount = phaseTasks.reduce((sum, week) => sum + week.tasks.length, 0);
      const phaseDone = phaseTasks.reduce((sum, week) => sum + weekDoneCount(week), 0);
      const phaseActual = phaseTaskCount ? (phaseDone / phaseTaskCount) * 100 : 0;
      const phasePlanShare = (phase.end - phase.start + 1) / TOTAL_WEEKS;
      const phasePlan = Math.max(0, Math.min(1, (currentPlan / 100 - (phase.start - 1) / TOTAL_WEEKS) / phasePlanShare)) * 100;
      return `
        <div class="phase-item" data-phase="${phase.id}">
          <div class="phase-name">
            <strong>${phase.name}</strong>
            <small>${phase.range} · ${phase.hours}</small>
          </div>
          <div class="dual-progress">
            <div class="bar-row">
              <span class="bar-label">计划</span>
              <div class="bar-track" role="progressbar" aria-label="${phase.name}计划进度" aria-valuenow="${Math.round(phasePlan)}" aria-valuemin="0" aria-valuemax="100">
                <div class="bar-fill plan" style="width:${phasePlan}%"></div>
              </div>
            </div>
            <div class="bar-row">
              <span class="bar-label">实际</span>
              <div class="bar-track" role="progressbar" aria-label="${phase.name}实际完成" aria-valuenow="${Math.round(phaseActual)}" aria-valuemin="0" aria-valuemax="100">
                <div class="bar-fill" style="width:${phaseActual}%"></div>
              </div>
            </div>
          </div>
          <div class="phase-values">
            <strong>${phaseDone} / ${phaseTaskCount} 项</strong>
            <small>整个计划完成 ${Math.round(overall)}%</small>
          </div>
        </div>
      `;
    }).join("");
  }

  function typeLabel(type) {
    return {
      concept: "概念",
      formula: "公式",
      practice: "练习",
      output: "输出"
    }[type] || type;
  }

  function renderWeekFilters() {
    const buttons = [
      `<button class="filter-button${activeFilter === "all" ? " is-active" : ""}" type="button" data-filter="all">全部 52 周</button>`,
      ...PHASES.map(
        (phase) =>
          `<button class="filter-button${activeFilter === phase.id ? " is-active" : ""}" type="button" data-filter="${phase.id}">${phase.name}</button>`
      )
    ];
    document.getElementById("weekFilters").innerHTML = buttons.join("");
  }

  function renderWeekList() {
    const current = currentWeekNumber();
    const visibleWeeks = activeFilter === "all" ? WEEKS : WEEKS.filter((week) => week.phase === activeFilter);
    const list = document.getElementById("weekList");
    list.innerHTML = visibleWeeks
      .map((week) => {
        const done = weekDoneCount(week);
        const percent = Math.round((done / week.tasks.length) * 100);
        const phase = phaseForWeek(week.week);
        const open = week.week === current ? " open" : "";
        const hours = state.hours[week.week] ?? "";
        const rating = state.ratings[week.week] ?? "";
        const note = state.notes[week.week] ?? "";
        const dailyPlan = dailyPlanForWeek(week);
        return `
          <details class="week-card" data-week-card="${week.week}"${open}>
            <summary class="week-summary-row">
              <span class="week-number"><strong>${String(week.week).padStart(2, "0")}</strong><small>${formatRange(weekStart(week.week), weekEnd(week.week))}</small></span>
              <span class="week-main">
                <span class="week-kicker">${phase.name} · ${phase.hours}</span>
                <strong>${escapeHTML(week.title)}</strong>
                <small>${escapeHTML(week.objective)}</small>
              </span>
              <span class="week-progress">
                <span class="week-progress-label"><span>完成度</span><span data-week-count="${week.week}">${done}/${week.tasks.length} · ${percent}%</span></span>
                <span class="bar-track" role="progressbar" aria-label="第 ${week.week} 周完成度" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100">
                  <span class="bar-fill" data-week-fill="${week.week}" style="width:${percent}%"></span>
                </span>
              </span>
              <span class="chevron" aria-hidden="true">›</span>
            </summary>
            <div class="week-body">
              <p class="objective-line">${escapeHTML(week.objective)}</p>
              <div>
                <p class="section-subtitle">本周安排 · ${phase.hours} · 每日 ${dailyPlan[0].minutes}</p>
                <div class="week-days">
                  ${dailyPlan
                    .map(
                      (item) => `
                        <div class="week-day-row">
                          <span>${item.day}</span>
                          <span>${item.focus}</span>
                          <p>${escapeHTML(item.text)}</p>
                        </div>
                      `
                    )
                    .join("")}
                </div>
              </div>
              <div class="task-list">
                ${week.tasks
                  .map(([type, text], index) => {
                    const id = taskId(week.week, index);
                    return `
                      <label class="task-row">
                        <input class="task-checkbox" type="checkbox" data-task="${id}" data-week="${week.week}" ${completed(state.tasks, id) ? "checked" : ""}>
                        <span class="task-text">${escapeHTML(text)}</span>
                        <span class="type-tag ${type}">${typeLabel(type)}</span>
                      </label>
                    `;
                  })
                  .join("")}
              </div>
              <div class="deliverable">
                <strong>本周交付</strong>
                <span>${escapeHTML(week.tasks[week.tasks.length - 1][1])}</span>
              </div>
              <div class="week-fields">
                <label>
                  <span>实际投入（小时）</span>
                  <input class="week-hours" type="number" min="0" max="60" step="0.5" data-week-hours="${week.week}" value="${escapeHTML(hours)}" placeholder="${phase.hoursNumber}">
                </label>
                <label>
                  <span>闭卷自评（1—5）</span>
                  <select class="week-rating" data-week-rating="${week.week}">
                    <option value="">未评价</option>
                    ${[1, 2, 3, 4, 5]
                      .map((value) => `<option value="${value}"${String(rating) === String(value) ? " selected" : ""}>${value} · ${["尚不清楚", "需要重学", "基本理解", "可以独立作答", "可以教别人"][value - 1]}</option>`)
                      .join("")}
                  </select>
                </label>
                <label>
                  <span>本周备注 / 错题摘要</span>
                  <textarea class="week-note" data-week-note="${week.week}" placeholder="只写最有价值的一条：卡在哪里、为什么错、下次怎么做。">${escapeHTML(note)}</textarea>
                </label>
              </div>
            </div>
          </details>
        `;
      })
      .join("");
    updateWeekSummary();
  }

  function updateWeekSummary() {
    const visibleWeeks = activeFilter === "all" ? WEEKS : WEEKS.filter((week) => week.phase === activeFilter);
    const done = visibleWeeks.reduce((sum, week) => sum + weekDoneCount(week), 0);
    const total = visibleWeeks.reduce((sum, week) => sum + week.tasks.length, 0);
    const logged = visibleWeeks.reduce((sum, week) => sum + (Number(state.hours[week.week]) || 0), 0);
    const label = activeFilter === "all" ? "全部计划" : PHASES.find((phase) => phase.id === activeFilter).name;
    document.getElementById("weekSummary").textContent = `${label}：${done} / ${total} 项完成，已记录 ${Math.round(logged * 10) / 10} 小时。`;
  }

  function renderChapters() {
    document.getElementById("chapterGrid").innerHTML = CHAPTERS.map((chapter) => {
      const done = chapterDoneCount(chapter);
      const percent = Math.round((done / chapter.tasks.length) * 100);
      return `
        <article class="chapter-card ${chapter.priority === "S" ? "priority-s" : ""}" data-chapter-card="${chapter.n}">
          <div class="chapter-head">
            <span class="chapter-number">${String(chapter.n).padStart(2, "0")}</span>
            <span class="priority-badge">${chapter.priority} 级</span>
          </div>
          <h3>${escapeHTML(chapter.title)}</h3>
          <p class="chapter-essence">${escapeHTML(chapter.essence)}</p>
          <div class="mini-progress">
            <div class="mini-progress-label"><span>四证掌握</span><span data-chapter-count="${chapter.n}">${done}/${chapter.tasks.length} · ${percent}%</span></div>
            <div class="bar-track" role="progressbar" aria-label="${chapter.title}掌握度" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100">
              <div class="bar-fill" data-chapter-fill="${chapter.n}" style="width:${percent}%"></div>
            </div>
          </div>
          <div class="chapter-checks">
            ${chapter.tasks
              .map((task, index) => {
                const id = chapterTaskId(chapter.n, index);
                return `
                  <label class="chapter-check">
                    <input class="chapter-checkbox" type="checkbox" data-chapter="${chapter.n}" data-chapter-task="${id}" ${completed(state.chapterTasks, id) ? "checked" : ""}>
                    <span>${escapeHTML(task)}</span>
                  </label>
                `;
              })
              .join("")}
          </div>
        </article>
      `;
    }).join("");
  }

  function renderDrawings() {
    document.getElementById("drawingChecklist").innerHTML = DRAWINGS.map((drawing, index) => {
      const id = drawingTaskId(index);
      return `
        <label class="check-item">
          <input class="drawing-checkbox" type="checkbox" data-drawing="${id}" ${completed(state.drawingTasks, id) ? "checked" : ""}>
          <span>${escapeHTML(drawing)}</span>
        </label>
      `;
    }).join("");
    updateDrawingProgress();
  }

  function updateDrawingProgress() {
    document.getElementById("drawingProgress").textContent = `${drawingDoneCount()} / ${DRAWINGS.length}`;
  }

  function renderReview() {
    document.getElementById("reviewChecklist").innerHTML = REVIEW_TASKS.map((task, index) => {
      const id = reviewTaskId(index);
      return `
        <label class="check-item">
          <input class="review-checkbox" type="checkbox" data-review="${id}" ${completed(state.reviewTasks, id) ? "checked" : ""}>
          <span>${escapeHTML(task)}</span>
        </label>
      `;
    }).join("");

    const selectedReasons = new Set(state.reasons.current || []);
    document.querySelectorAll("#reasonGroup input").forEach((input) => {
      input.checked = selectedReasons.has(input.value);
    });
    document.getElementById("masteredLog").value = state.logs.mastered || "";
    document.getElementById("repairLog").value = state.logs.repair || "";
    updateReviewProgress();
  }

  function updateReviewProgress() {
    document.getElementById("reviewProgress").textContent = `固定交付物 ${reviewDoneCount()} / ${REVIEW_TASKS.length} 已完成。`;
  }

  function refreshComputedViews() {
    renderMetrics();
    renderOverview();
    renderPhaseProgress();
    updateWeekSummary();
  }

  function refreshWeekProgress(weekNumber) {
    const week = WEEKS[weekNumber - 1];
    if (!week) return;
    const done = weekDoneCount(week);
    const percent = Math.round((done / week.tasks.length) * 100);
    const count = document.querySelector(`[data-week-count="${weekNumber}"]`);
    const fill = document.querySelector(`[data-week-fill="${weekNumber}"]`);
    if (count) count.textContent = `${done}/${week.tasks.length} · ${percent}%`;
    if (fill) fill.style.width = `${percent}%`;
  }

  function refreshChapterProgress(chapterNumber) {
    const chapter = CHAPTERS[chapterNumber - 1];
    if (!chapter) return;
    const done = chapterDoneCount(chapter);
    const percent = Math.round((done / chapter.tasks.length) * 100);
    const count = document.querySelector(`[data-chapter-count="${chapterNumber}"]`);
    const fill = document.querySelector(`[data-chapter-fill="${chapterNumber}"]`);
    if (count) count.textContent = `${done}/${chapter.tasks.length} · ${percent}%`;
    if (fill) fill.style.width = `${percent}%`;
  }

  function switchTab(panelName) {
    document.querySelectorAll("[role='tab']").forEach((button) => {
      const active = button.dataset.panel === panelName;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });
    document.querySelectorAll("[role='tabpanel']").forEach((panel) => {
      panel.hidden = panel.id !== `panel-${panelName}`;
    });
  }

  function bindTabs() {
    const tabs = [...document.querySelectorAll("[role='tab']")];
    tabs.forEach((button, index) => {
      button.addEventListener("click", () => switchTab(button.dataset.panel));
      button.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        let nextIndex = index;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = tabs.length - 1;
        tabs[nextIndex].focus();
        switchTab(tabs[nextIndex].dataset.panel);
      });
    });
  }

  function bindDateControls() {
    const startInput = document.getElementById("startDate");
    const examInput = document.getElementById("examDate");
    startInput.value = state.startDate;
    examInput.value = state.examDate;
    startInput.addEventListener("change", () => {
      if (!startInput.value) return;
      state.startDate = startInput.value;
      saveState();
      renderWeekList();
      renderMetrics();
      renderOverview();
      renderPhaseProgress();
    });
    examInput.addEventListener("change", () => {
      if (!examInput.value) return;
      state.examDate = examInput.value;
      saveState();
      renderMetrics();
    });
  }

  function bindWeekInteractions() {
    const list = document.getElementById("weekList");
    list.addEventListener("change", (event) => {
      const target = event.target;
      if (target.matches(".task-checkbox")) {
        state.tasks[target.dataset.task] = target.checked;
        saveState();
        refreshWeekProgress(Number(target.dataset.week));
        refreshComputedViews();
      }
      if (target.matches(".week-rating")) {
        const week = target.dataset.weekRating;
        if (target.value) state.ratings[week] = Number(target.value);
        else delete state.ratings[week];
        saveState();
      }
    });
    list.addEventListener("input", (event) => {
      const target = event.target;
      if (target.matches(".week-hours")) {
        state.hours[target.dataset.weekHours] = target.value;
        saveState();
        renderMetrics();
        updateWeekSummary();
      }
      if (target.matches(".week-note")) {
        state.notes[target.dataset.weekNote] = target.value;
        saveState();
      }
    });
  }

  function bindWeekFilters() {
    document.getElementById("weekFilters").addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      activeFilter = button.dataset.filter;
      renderWeekFilters();
      renderWeekList();
    });

    document.getElementById("expandAllWeeks").addEventListener("click", (event) => {
      const details = [...document.querySelectorAll("#weekList details")];
      const allOpen = details.every((item) => item.open);
      details.forEach((item) => {
        item.open = !allOpen;
      });
      event.currentTarget.textContent = allOpen ? "展开全部" : "收起全部";
    });
  }

  function bindChapterInteractions() {
    document.getElementById("chapterGrid").addEventListener("change", (event) => {
      const target = event.target;
      if (!target.matches(".chapter-checkbox")) return;
      state.chapterTasks[target.dataset.chapterTask] = target.checked;
      saveState();
      refreshChapterProgress(Number(target.dataset.chapter));
      renderMetrics();
    });

    document.getElementById("drawingChecklist").addEventListener("change", (event) => {
      const target = event.target;
      if (!target.matches(".drawing-checkbox")) return;
      state.drawingTasks[target.dataset.drawing] = target.checked;
      saveState();
      updateDrawingProgress();
      renderMetrics();
    });
  }

  function bindReviewInteractions() {
    document.getElementById("reviewChecklist").addEventListener("change", (event) => {
      const target = event.target;
      if (!target.matches(".review-checkbox")) return;
      state.reviewTasks[target.dataset.review] = target.checked;
      saveState();
      updateReviewProgress();
      renderMetrics();
    });

    document.getElementById("reasonGroup").addEventListener("change", () => {
      state.reasons.current = [...document.querySelectorAll("#reasonGroup input:checked")].map((input) => input.value);
      saveState();
    });

    document.getElementById("masteredLog").addEventListener("input", (event) => {
      state.logs.mastered = event.target.value;
      saveState();
    });

    document.getElementById("repairLog").addEventListener("input", (event) => {
      state.logs.repair = event.target.value;
      saveState();
    });
  }

  function bindReset() {
    document.getElementById("resetProgress").addEventListener("click", () => {
      const confirmed = window.confirm("确定清空全部任务勾选、学时、自评和复盘记录吗？此操作无法撤销。");
      if (!confirmed) return;
      state = cloneDefaults();
      saveState();
      activeFilter = "all";
      document.getElementById("startDate").value = state.startDate;
      document.getElementById("examDate").value = state.examDate;
      renderAll();
    });
  }

  function bindProgressBackup() {
    document.getElementById("exportProgress").addEventListener("click", () => {
      const exportedAt = new Date();
      const payload = {
        exportedAt: exportedAt.toISOString(),
        app: "shu899-study-dashboard",
        data: state
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      const date = `${exportedAt.getFullYear()}-${String(exportedAt.getMonth() + 1).padStart(2, "0")}-${String(exportedAt.getDate()).padStart(2, "0")}`;
      anchor.href = url;
      anchor.download = `899-study-progress-${date}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
    });

    document.getElementById("importProgress").addEventListener("change", async (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      try {
        const payload = JSON.parse(await file.text());
        const imported = payload?.data || payload;
        if (!imported || imported.version !== 1) throw new Error("Unsupported progress file");
        const confirmed = window.confirm("导入会覆盖当前浏览器中的全部学习进度。是否继续？");
        if (!confirmed) return;
        state = {
          ...cloneDefaults(),
          ...imported,
          tasks: { ...(imported.tasks || {}) },
          hours: { ...(imported.hours || {}) },
          ratings: { ...(imported.ratings || {}) },
          notes: { ...(imported.notes || {}) },
          chapterTasks: { ...(imported.chapterTasks || {}) },
          drawingTasks: { ...(imported.drawingTasks || {}) },
          reviewTasks: { ...(imported.reviewTasks || {}) },
          reasons: { ...(imported.reasons || {}) },
          logs: { ...cloneDefaults().logs, ...(imported.logs || {}) }
        };
        saveState();
        document.getElementById("startDate").value = state.startDate;
        document.getElementById("examDate").value = state.examDate;
        activeFilter = "all";
        renderAll();
        window.alert("进度已导入。");
      } catch {
        window.alert("无法导入：请选择由本页面导出的 JSON 进度备份。");
      } finally {
        event.target.value = "";
      }
    });
  }

  function renderAll() {
    renderMetrics();
    renderOverview();
    renderPhaseProgress();
    renderWeekFilters();
    renderWeekList();
    renderChapters();
    renderDrawings();
    renderReview();
  }

  function init() {
    bindTabs();
    bindDateControls();
    bindWeekInteractions();
    bindWeekFilters();
    bindChapterInteractions();
    bindReviewInteractions();
    bindReset();
    bindProgressBackup();
    renderAll();
  }

  init();
})();
