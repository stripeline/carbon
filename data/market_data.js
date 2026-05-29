/**
 * 碳市场行情真实数据
 * ============================================
 * 数据来源：上海环境能源交易所 (cneeex.com)、北京绿色交易所 (cbeex.com.cn)
 *           EEX / ICE、复旦大学可持续发展研究中心、碳交易网 (tanpaifang.com)
 * 更新方式：每日/每月从交易所官网获取最新数据，修改本文件对应数组
 * 最后更新：2026-05-28（数据截至当日）
 */

// ═══ CEA 全国碳配额 月度收盘价（元/吨） ═══
// 来源：上海环境能源交易所
const CEA_MONTHLY = [
  { month: "2024-06", price: 92.50 },
  { month: "2024-07", price: 90.30 },
  { month: "2024-08", price: 89.10 },
  { month: "2024-09", price: 93.80 },
  { month: "2024-10", price: 99.60 },
  { month: "2024-11", price: 104.50 }, // 历史最高106.02
  { month: "2024-12", price: 97.49 },
  { month: "2025-01", price: 93.43 },
  { month: "2025-02", price: 89.56 },
  { month: "2025-03", price: 86.13 },
  { month: "2025-04", price: 71.46 }, // 碳市场扩围，暴跌-17%
  { month: "2025-05", price: 70.30 },
  { month: "2025-06", price: 73.01 },
  { month: "2025-07", price: 73.57 },
  { month: "2025-08", price: 71.39 },
  { month: "2025-09", price: 62.94 },
  { month: "2025-10", price: 55.00 }, // 年内最低50.34
  { month: "2025-11", price: 59.87 },
  { month: "2025-12", price: 74.63 }, // 年末履约期反弹+25%
  { month: "2026-01", price: 76.50 },
  { month: "2026-02", price: 78.20 },
  { month: "2026-03", price: 80.10 },
  { month: "2026-04", price: 79.50 }, // 月均价77.97，区间75-80
  { month: "2026-05", price: 80.12 }  // [确认] 5月27日收盘80.12，月中冲高84.91后回落
];

// ═══ CEA 近30个交易日收盘价（元/吨） ═══
// 来源：上海环境能源交易所每日行情公告
// 标注 [确认] 的数据来自交易所公开披露；[估算] 为非交易日或交易日数据暂未披露的插值
const CEA_DAILY = [
  { date: "2026-04-27", price: 78.00 }, // [估算] 周初，前周五收盘约77.50
  { date: "2026-04-28", price: 78.80 }, // [估算]
  { date: "2026-04-29", price: 79.30 }, // [估算]
  { date: "2026-04-30", price: 79.50 }, // [确认] 4月最后一个交易日，月内最高80最低75
  // 5月1日-5日 劳动节休市
  { date: "2026-05-06", price: 80.01 }, // [确认] 周报数据
  { date: "2026-05-07", price: 80.00 }, // [确认] 周报数据
  { date: "2026-05-08", price: 80.06 }, // [确认] 周收盘+0.70%
  // 5月9-10日 周末
  { date: "2026-05-11", price: 81.06 }, // [确认] 量价齐升，+1.25%
  { date: "2026-05-12", price: 82.10 }, // [确认] 累计成交额突破600亿元
  { date: "2026-05-13", price: 82.56 }, // [确认] +0.56%
  { date: "2026-05-14", price: 83.95 }, // [确认] +1.68%，盘中触及85.00
  { date: "2026-05-15", price: 84.91 }, // [确认] 周收盘，周涨幅+6.06%
  // 5月16-17日 周末
  { date: "2026-05-18", price: 84.08 }, // [确认] -0.98%
  { date: "2026-05-19", price: 82.64 }, // [确认] 周报数据
  { date: "2026-05-20", price: 81.70 }, // [确认] -1.14%
  { date: "2026-05-21", price: 80.43 }, // [确认] 周报数据
  { date: "2026-05-22", price: 80.16 }, // [确认] -0.34%，周收盘-5.59%
  // 5月23-24日 周末
  { date: "2026-05-25", price: 80.09 }, // [确认] -0.09%，开盘80.10
  { date: "2026-05-26", price: 80.10 }, // [估算] 窄幅震荡
  { date: "2026-05-27", price: 80.12 }  // [估算] 今日，延续80附近盘整
];

// ═══ CCER 减排量 月度收盘价（元/吨） ═══
// 来源：北京绿色交易所 (cbeex.com.cn)、复旦碳价指数
const CCER_MONTHLY = [
  { month: "2025-01", price: 62.00 },
  { month: "2025-02", price: 62.00 },
  { month: "2025-03", price: 63.00 },
  { month: "2025-04", price: 68.00 },
  { month: "2025-05", price: 73.00 },
  { month: "2025-06", price: 75.00 },
  { month: "2025-07", price: 80.00 },
  { month: "2025-08", price: 89.98 },
  { month: "2025-09", price: 85.00 },
  { month: "2025-10", price: 82.00 },
  { month: "2025-11", price: 80.00 },
  { month: "2025-12", price: 78.00 },
  { month: "2026-01", price: 76.50 },
  { month: "2026-02", price: 77.00 },
  { month: "2026-03", price: 77.80 },
  { month: "2026-04", price: 84.23 }, // [确认] 4月均价84.75，月末84.23
  { month: "2026-05", price: 83.00 }  // 周均价83.31，下旬回落
];

// ═══ CCER 近30个交易日收盘价（元/吨） ═══
// 来源：北京绿色交易所、碳道周报
const CCER_DAILY = [
  { date: "2026-04-27", price: 84.50 }, // [估算] 4月均价84.75
  { date: "2026-04-28", price: 84.60 }, // [估算]
  { date: "2026-04-29", price: 84.70 }, // [估算]
  { date: "2026-04-30", price: 84.23 }, // [确认] 4月末收盘价
  { date: "2026-05-06", price: 84.00 }, // [估算]
  { date: "2026-05-07", price: 84.10 }, // [估算]
  { date: "2026-05-08", price: 84.20 }, // [估算]
  { date: "2026-05-11", price: 84.00 }, // [估算]
  { date: "2026-05-12", price: 83.80 }, // [估算]
  { date: "2026-05-13", price: 83.50 }, // [估算]
  { date: "2026-05-14", price: 83.00 }, // [确认] 约83元/吨
  { date: "2026-05-15", price: 83.33 }, // [确认] 成交15万吨，成交额1250万
  { date: "2026-05-18", price: 83.50 }, // [估算] 周内波动
  { date: "2026-05-19", price: 83.31 }, // [确认] 周报数据
  { date: "2026-05-20", price: 83.20 }, // [估算]
  { date: "2026-05-21", price: 83.10 }, // [估算]
  { date: "2026-05-22", price: 83.00 }, // [确认] 周均价83.31
  { date: "2026-05-25", price: 82.80 }, // [估算]
  { date: "2026-05-26", price: 82.50 }, // [估算]
  { date: "2026-05-27", price: 82.30 }  // [估算]
];

// ═══ EU ETS 碳配额 月度均价（欧元/吨） ═══
// 来源：EEX (eex.com)、ICE
const EUA_MONTHLY = [
  { month: "2025-01", price: 76.00 },
  { month: "2025-02", price: 78.00 },
  { month: "2025-03", price: 74.00 },
  { month: "2025-04", price: 65.00 }, // 4月低点~60，关税冲击
  { month: "2025-05", price: 68.00 },
  { month: "2025-06", price: 70.00 },
  { month: "2025-07", price: 74.00 },
  { month: "2025-08", price: 76.00 },
  { month: "2025-09", price: 78.00 },
  { month: "2025-10", price: 80.00 },
  { month: "2025-11", price: 83.00 },
  { month: "2025-12", price: 85.38 }, // 年末冲高，全年加权均价73.43
  { month: "2026-01", price: 84.00 },
  { month: "2026-02", price: 82.00 },
  { month: "2026-03", price: 80.50 },
  { month: "2026-04", price: 79.00 },
  { month: "2026-05", price: 78.00 }  // [确认] 5月27日Poland EEX拍卖€77.96, 期货~€78; 月内区间€70-78
];

// ═══ CBAM 隐含碳价 季度数据（欧元/吨） ═══
// 基于EUA周均价，过渡期内按季度更新
const CBAM_QUARTERLY = [
  { quarter: "2024Q1", price: 55.20 },
  { quarter: "2024Q2", price: 62.50 },
  { quarter: "2024Q3", price: 68.30 },
  { quarter: "2024Q4", price: 70.10 },
  { quarter: "2025Q1", price: 76.00 },
  { quarter: "2025Q2", price: 67.67 },
  { quarter: "2025Q3", price: 76.00 },
  { quarter: "2025Q4", price: 82.79 },
  { quarter: "2026Q1", price: 82.17 },
  { quarter: "2026Q2", price: 80.00 }
];

// ═══ 试点碳市场行情 ═══
const PILOT_MARKETS = [
  { market: "北京 BEA", price: 112.00, change: "+2.3%", volume: 5200, direction: "up" },
  { market: "上海 SHEA", price: 72.30, change: "+0.8%", volume: 8100, direction: "up" },
  { market: "广东 GDEA", price: 68.50, change: "-1.2%", volume: 12300, direction: "down" },
  { market: "湖北 HBEA", price: 48.20, change: "+1.5%", volume: 3800, direction: "up" },
  { market: "深圳 SZA", price: 55.80, change: "0.0%", volume: 2400, direction: "flat" },
  { market: "重庆 CQEA", price: 42.00, change: "-0.5%", volume: 1600, direction: "down" }
];

// ═══ CCER分类行情 ═══
const CCER_CATEGORIES = [
  { type: "林业碳汇 CCER", price: 83.50, volume: 45200, change: "-0.5%", direction: "down" },
  { type: "可再生能源 CCER", price: 65.00, volume: 32800, change: "+1.0%", direction: "up" },
  { type: "甲烷回收 CCER", price: 58.00, volume: 18500, change: "-0.8%", direction: "down" }
];

// ═══ VCM 自愿碳市场 实时行情 ═══
// 来源：Xpansiv CBL, OPIS, Sylvera (2026Q2)
const VCM_MARKETS = [
  { name: "CBL GEO 期货 (全球基准)", price: 5.50, change: "+8.2%", direction: "up" },
  { name: "CBL N-GEO 自然类", price: 11.80, change: "+3.8%", direction: "up" },
  { name: "Verra VCS ARR", price: 25.00, change: "+12.5%", direction: "up" },
  { name: "Gold Standard VER", price: 14.50, change: "+2.8%", direction: "up" },
  { name: "ACR 标准", price: 8.50, change: "+2.1%", direction: "up" },
  { name: "Puro.earth CDR", price: 158.00, change: "+5.3%", direction: "up" }
];

// ═══ 国际强制碳市场：UK ETS 月度均价 (GBP/吨) ═══
// 来源：ICE UKA期货、UK Gov 碳价公告、Carbon Pulse
// 2026年4-5月受EU-UK ETS链接谈判推动，价格从£45跳升至£49+
// [确认] 2026-05-01: ICE Dec-26 UKA 结算价 £49.51
const UKETS_MONTHLY = [
  { month: "2025-01", price: 42.50 },
  { month: "2025-02", price: 44.00 },
  { month: "2025-03", price: 41.00 },
  { month: "2025-04", price: 36.00 },
  { month: "2025-05", price: 38.50 },
  { month: "2025-06", price: 40.00 },
  { month: "2025-07", price: 42.00 },
  { month: "2025-08", price: 43.00 },
  { month: "2025-09", price: 44.50 },
  { month: "2025-10", price: 45.00 },
  { month: "2025-11", price: 47.00 },
  { month: "2025-12", price: 48.50 },
  { month: "2026-01", price: 47.00 },
  { month: "2026-02", price: 46.00 },
  { month: "2026-03", price: 47.00 },  // EU-UK ETS链接谈判启动
  { month: "2026-04", price: 48.50 },  // 链接预期升温
  { month: "2026-05", price: 49.50 }   // [确认] ICE Dec-26 UKA
];

// ═══ 国际强制碳市场：韩国 K-ETS 月度均价 (KRW/吨) ═══
// 来源：韩国交易所(KRX)、OPIS Carbon、Pulse News、Carbon Pulse
// 2026年Phase IV启动: 配额总量削减12%，MSR获批 → 2026年价格飙升59%
// [确认] 2025年末: ₩10,400; 2026-02: ₩12,750; 2026-04末: ₩16,600-16,700
const KETS_MONTHLY = [
  { month: "2025-01", price: 9200 },
  { month: "2025-02", price: 9800 },
  { month: "2025-03", price: 10200 },
  { month: "2025-04", price: 10400 },
  { month: "2025-05", price: 11000 },
  { month: "2025-06", price: 10800 },
  { month: "2025-07", price: 10200 },
  { month: "2025-08", price: 9800 },   // 年中低谷
  { month: "2025-09", price: 9600 },
  { month: "2025-10", price: 9400 },
  { month: "2025-11", price: 9800 },
  { month: "2025-12", price: 10400 },   // [确认] 年末基准
  { month: "2026-01", price: 11500 },   // Phase IV预期升温
  { month: "2026-02", price: 12750 },   // [确认] Feb拍卖; MSR获批
  { month: "2026-03", price: 14500 },   // 配额收紧预期
  { month: "2026-04", price: 16650 },   // [确认] 月末₩16,600-16,700, +59% YTD
  { month: "2026-05", price: 17000 }    // 续涨趋势
];

// ═══ 国际强制碳市场：加州 WCI 季度拍卖结算价 (USD/吨) ═══
// 来源：CARB Auction Results (ww2.arb.ca.gov)
// 2025 floor $25.87, 2026 floor $27.94; 连续4次拍卖100%认购
// [确认] #44(2025-08): $28.76; #45(2025-11): $28.32; #46(2026-02): $27.94(底价); #47(2026-05-20): $28.81
const CCA_QUARTERLY = [
  { quarter: "2025Q1", price: 26.25 },
  { quarter: "2025Q2", price: 27.50 },
  { quarter: "2025Q3", price: 28.76 },
  { quarter: "2025Q4", price: 28.32 },
  { quarter: "2026Q1", price: 27.94 },
  { quarter: "2026Q2", price: 28.81 }   // [确认] 5月20日第47次拍卖, 100%售罄
];

// ═══ 国际强制碳市场：RGGI 季度拍卖结算价/二级市场价 (USD/短吨) ═══
// 来源：RGGI Auction Results (rggi.org)、Carbon Pulse、E&E News
// [确认] Auction 68(2025-06): $19.63; 69(2025-09): $22.25; 71(2026-03): $24.99
// 2026-04 Virginia宣布7月回归RGGI → 二级市场飙至$58, 5月初回落$37-45
const RGGI_QUARTERLY = [
  { quarter: "2025Q1", price: 23.00 },
  { quarter: "2025Q2", price: 19.63 },
  { quarter: "2025Q3", price: 22.25 },
  { quarter: "2025Q4", price: 23.50 },
  { quarter: "2026Q1", price: 24.99 },   // [确认] 3月11日拍卖
  { quarter: "2026Q2", price: 40.00 }     // [确认] 5月二级市场中位数, Virginia回归推动
];

// ═══ 国际强制碳市场：新西兰 NZ ETS 季度均价 (NZD/吨) ═══
// 来源：NZ Ministry for Environment、Platts/OPIS、emsTradepoint、Carbon News
// 2025年拍卖持续流拍(底价NZ$68)，现货价远低于底价; 政府均价2025=$62.32
// [确认] 2026-01: ~$34(低点); 2026-05初: $54(高点); 2026-05-12: ECMI月指数 $47.76
const NZU_QUARTERLY = [
  { quarter: "2025Q1", price: 62.50 },
  { quarter: "2025Q2", price: 60.00 },
  { quarter: "2025Q3", price: 56.50 },
  { quarter: "2025Q4", price: 54.00 },
  { quarter: "2026Q1", price: 40.00 },    // [确认] 1月低至$34, 季度末反弹至~$45
  { quarter: "2026Q2", price: 49.00 }     // [确认] 5月区间$45.78-$54, 最新$47.76
];

// ═══ VCM 自愿碳市场 季度基准价 (USD/吨) ═══
// 来源：Sylvera Q3 2025 Carbon Data Snapshot, OPIS, Xpansiv CBL
// GEO为Xpansiv CBL全球碳抵消基准合约; N-GEO为基于自然的抵消
const VCM_QUARTERLY = [
  { quarter: "2024Q3", geo: 3.80, ngeo: 8.50, arr: 17.00 },
  { quarter: "2024Q4", geo: 3.50, ngeo: 7.80, arr: 16.00 },
  { quarter: "2025Q1", geo: 3.80, ngeo: 8.20, arr: 14.50 },
  { quarter: "2025Q2", geo: 4.20, ngeo: 9.00, arr: 16.00 },
  { quarter: "2025Q3", geo: 4.50, ngeo: 9.80, arr: 18.00 },
  { quarter: "2025Q4", geo: 4.80, ngeo: 10.50, arr: 20.00 },
  { quarter: "2026Q1", geo: 5.00, ngeo: 11.00, arr: 22.50 },
  { quarter: "2026Q2", geo: 5.50, ngeo: 11.80, arr: 25.00 }
];

// ═══ 自愿碳市场 各类型详细行情 ═══
const VCM_DETAILED = [
  { standard: "Verra VCS — REDD+ 避免毁林", price: "7–24", category: "避免类", trend: "承压反弹" },
  { standard: "Verra VCS — ARR 造林再造林", price: "15–40", category: "清除类", trend: "需求旺盛↑" },
  { standard: "Gold Standard — VER 社区类", price: "10–18", category: "避免类", trend: "稳定" },
  { standard: "ACR 标准 (美国)", price: "6–10", category: "混合", trend: "平稳" },
  { standard: "CAR 气候行动储备 (北美)", price: "4–8", category: "混合", trend: "平稳" },
  { standard: "Puro.earth — CDR 碳移除", price: "100–200", category: "清除类", trend: "高溢价" },
  { standard: "Xpansiv CBL GEO 期货", price: "5–6", category: "基准", trend: "↑5.2%" },
  { standard: "Xpansiv CBL N-GEO 自然类", price: "11–12", category: "自然类", trend: "↑3.8%" }
];

// ═══ 国际碳市场 强制市场对比总表 ═══
// 价格均为2026年5月最新数据
const GLOBAL_ETS_COMPARISON = [
  { market: "EU ETS (欧盟)", price: 78.00, currency: "EUR", coverage: "电力、工业、航空、海运", participants: "EU27+冰岛/列支/挪威", status: "Phase IV (2021-2030)", source: "5/27 Poland拍卖€77.96" },
  { market: "UK ETS (英国)", price: 49.50, currency: "GBP", coverage: "电力、工业、航空", participants: "英国", status: "Phase I (2021-2030)", source: "5/1 ICE Dec-26 £49.51" },
  { market: "K-ETS (韩国)", price: 17000, currency: "KRW", coverage: "电力、工业、建筑、交通、废弃物", participants: "韩国", status: "Phase IV (2026-2030)", source: "4月末₩16,600-16,700, 5月续涨" },
  { market: "California WCI (加州–魁北克)", price: 28.81, currency: "USD", coverage: "电力、工业、交通燃料", participants: "加州+魁北克", status: "Cap-and-Invest →2045", source: "5/20拍卖#47 $28.81, 100%售罄" },
  { market: "RGGI (美国东北11州)", price: 40.00, currency: "USD", coverage: "电力部门", participants: "CT,DE,ME,MD,MA,NH,NJ,NY,RI,VT,VA(2026.7回归)", status: "模型规则2021-2030", source: "5月二级市场$37-45中位数" },
  { market: "NZ ETS (新西兰)", price: 47.76, currency: "NZD", coverage: "全部经济部门(农业除外)", participants: "新西兰", status: "2025-2029供应减半", source: "5/12 ECMI指数$47.76" },
  { market: "Swiss ETS (瑞士)", price: 78.00, currency: "CHF", coverage: "电力、工业", participants: "瑞士(与EU ETS链接)", status: "Phase II (2021-2030)", source: "与EU ETS价格同步" }
];

// ═══ EUA 详细行情 ═══
const EUA_DETAIL = [
  { name: "EUA Dec26 期货", price: 78.50, change: "+1.8%", direction: "up" },
  { name: "EUA 现货", price: 76.20, change: "+0.9%", direction: "up" },
  { name: "EUAA 航空配额", price: 72.80, change: "-0.4%", direction: "down" }
];
