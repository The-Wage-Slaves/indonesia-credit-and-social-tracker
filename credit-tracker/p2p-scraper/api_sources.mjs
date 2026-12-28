/**
 * 走官网 JSON 接口的 P2P 平台：接口响应 → scraper 的 raw 字段。
 *
 * 单独成模块是为了能测：scraper.mjs 一 import 就启动浏览器跑 main()。
 * raw 字段与 scraper.mjs 里 EXTRACTORS 的输出同名：
 *   disbCumul / disbYTD / outstanding（印尼盾原值）、totalBorrowers / activeBorrowersYTD（人数）、
 *   dataDate、note。拿不到的字段一律 null，不填 0。
 */

const num = (v) => {
  if (v == null || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

// KrediOne(原360Kredi)：GET；数据在 result 下，title 是官网标注的数据日期。无 outstanding 披露。
export function parseKrediOne(json) {
  const j = (json && json.result) || {};
  return {
    disbCumul: num(j.fullLoanAmount),
    disbYTD: num(j.yearLoanAmount),
    outstanding: null,
    totalBorrowers: num(j.fullLoanNumber),
    activeBorrowersYTD: num(j.yearLoanNumber),
    dataDate: j.title || null,
    note: '官网JSON接口；无outstanding披露；LoanNumber按借款人口径对齐(与Excel序列连续,判断)',
  };
}

// Findaya(GoPay Pinjam, PT Mapan Global Reksa)：官网首页「Lancar: xx%」悬浮框的数据源。
// 接口不带数据日期，dataDate 留 null（由 scraper 的 TODAY 标采集日）。
// 活跃借款人：官网未注明是否为当年累计，按时点口径记（判断，2026-12-28）。
export function parseFindaya(json) {
  if (!json || json.success !== true || !json.data) {
    throw new Error('Findaya API: success!=true 或缺 data');
  }
  const d = json.data;
  return {
    disbCumul: num(d.totalLoanDisbursed),
    disbYTD: num(d.totalLoanDisbursedYTD),
    outstanding: num(d.totalOutstanding),
    totalBorrowers: num(d.uniqueBorrowers && d.uniqueBorrowers.totalBorrower),
    activeBorrowersYTD: num(d.activeBorrowers && d.activeBorrowers.totalActiveBorrower),
    dataDate: null,
    note: '官网首页悬浮框(接口 public/gtf/tkb，不带数据日期)；活跃借款人为时点口径，官网未注明是否当年(判断)',
    // 资产质量五档(%)：只进 results/scrape_*.json 留档，不进看板
    quality: {
      lancar: num(d.current), dalamPerhatianKhusus: num(d.specialMention),
      kurangLancar: num(d.subStandard), diragukan: num(d.doubtful), macet: num(d.default),
    },
  };
}
