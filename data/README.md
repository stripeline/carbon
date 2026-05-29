# 📊 碳市场数据维护说明

## 数据文件

| 文件 | 内容 | 更新频率 |
|------|------|----------|
| `market_data.js` | CEA/CCER/EUA/CBAM/UKETS/KETS/CCA/RGGI/NZU/VCM 价格数据 | 每月更新 |
| `news.js` | 碳市场新闻摘要 | 每周更新 |

## 如何更新数据

### 1. 更新月度价格数据

打开 `market_data.js`，找到对应数组（如 `CEA_MONTHLY`），在末尾添加新月份的数据：

```javascript
// 添加 2026年6月 CEA 收盘价
{ month: "2026-06", price: 88.60 }
```

### 2. 更新每日价格数据

用于数据看板的 30 日走势图。打开 `CEA_DAILY` / `CCER_DAILY` 数组：

```javascript
// 删除最早一天的记录，在末尾添加最新一天
{ date: "2026-05-28", price: 90.10 }
```

### 3. 更新新闻

打开 `news.js`，在 `CARBON_NEWS` 数组最前面插入新条目：

```javascript
{
  date: "2026-05-28",
  time: "09:30",
  source: "来源",
  title: "新闻标题",
  summary: "新闻摘要内容"
}
```

## 数据来源

- **CEA 价格**: [上海环境能源交易所](https://www.cneeex.com) → 全国碳市场每日行情
- **CCER 价格**: [北京绿色交易所](https://www.cbeex.com.cn) → 自愿减排交易
- **EUA 价格**: [EEX](https://www.eex.com) / [ICE](https://www.theice.com)
- **CBAM 碳价**: 基于 EUA 周均价计算
- **试点碳市**: 各地方碳交易所官网
- **UK ETS (英国)**: [ICE UKA Futures](https://www.theice.com) / [UK Gov](https://www.gov.uk/government/collections/functioning-of-the-uk-carbon-market)
- **K-ETS (韩国)**: [韩国交易所 KRX](http://www.krx.co.kr) / [OPIS Carbon](https://www.opisnet.com)
- **California WCI (加州)**: [CARB Auction Results](https://ww2.arb.ca.gov/our-work/programs/cap-and-trade-program/auction-information)
- **RGGI (美国东北部)**: [RGGI Auction Results](https://www.rggi.org/auctions)
- **NZ ETS (新西兰)**: [NZ Ministry for Environment](https://environment.govt.nz)
- **VCM 自愿碳市场**: [Xpansiv CBL](https://xpansiv.com) / [Sylvera](https://www.sylvera.com) / [OPIS](https://www.opisnet.com)
- **新闻**: 碳索先机/碳索未来 TL CARBON 公众号、生态环境部官网

## 数据格式约定

- 价格保留 2 位小数
- 日期格式：`YYYY-MM-DD`
- 月份格式：`YYYY-MM`
- 涨跌幅带 `+`/`-` 符号
