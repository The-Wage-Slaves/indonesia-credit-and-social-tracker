// node --test credit-tracker/p2p-scraper/api_sources.test.mjs
// 夹具是 2026-12-28 两个接口的真实响应（KrediOne 截取了用到的字段）。
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseKrediOne, parseFindaya } from './api_sources.mjs';

const FINDAYA = {"success":true,"data":{"current":91.65,"specialMention":4.09,"subStandard":3.03,"doubtful":0.67,
  "totalLoanDisbursed":77426048857453,"totalLoanDisbursedYTD":25257112443393,"totalOutstanding":6616243750442,
  "uniqueBorrowers":{"totalBorrower":9528520,"individualBorrower":9528274,"companyBorrower":246},
  "activeBorrowers":{"totalActiveBorrower":1360485,"individualActive":1360485,"entityActive":0,"channelPartnerActive":3},
  "default":0.56}};

const KREDIONE = {"code":"200","result":{"title":"2026-09-20","fullLoanAmount":20321593612985.0,
  "yearLoanAmount":7751312366942.0,"fullLoanNumber":"2601986","yearLoanNumber":"813511"}};

test('Findaya: 五个量级字段取自对应键，含余额', () => {
  const r = parseFindaya(FINDAYA);
  assert.equal(r.disbCumul, 77426048857453);
  assert.equal(r.disbYTD, 25257112443393);
  assert.equal(r.outstanding, 6616243750442);
  assert.equal(r.totalBorrowers, 9528520);   // 不是 individualBorrower
  assert.equal(r.activeBorrowersYTD, 1360485);
  assert.equal(r.dataDate, null);            // 接口不带日期，不得编造
  assert.equal(r.quality.macet, 0.56);
});

test('Findaya: success!=true 时抛错，不产出全 null 的「成功」行', () => {
  assert.throws(() => parseFindaya({ success: false, data: null }));
  assert.throws(() => parseFindaya(null));
});

test('Findaya: 缺字段记 null 而不是 0', () => {
  const r = parseFindaya({ success: true, data: { totalLoanDisbursedYTD: 1 } });
  assert.equal(r.outstanding, null);
  assert.equal(r.totalBorrowers, null);
});

test('KrediOne: 字符串人数转数字，无余额，title 作数据日期（重构前后映射不变）', () => {
  const r = parseKrediOne(KREDIONE);
  assert.equal(r.disbYTD, 7751312366942);
  assert.equal(r.totalBorrowers, 2601986);
  assert.equal(r.activeBorrowersYTD, 813511);
  assert.equal(r.outstanding, null);
  assert.equal(r.dataDate, '2026-09-20');
});
