# -*- coding: utf-8 -*-
"""集体赖账号召与辟谣：2026-11 Manang Soebeti / PinjamanGo 事件复盘后的回归测试。

那次的真实情况：
* 11-20 Threads 帖称母亲遭网贷催收恐吓后去世，11-21 起 Manang Soebeti（Pak Bray）
  威胁发起「全国性赖账」（Gagal Bayar Nasional）。旧裁定链把死亡传闻推成红色，
  却把「全国性赖账」号召判成 0.55 的低证据线索、从未推送——对放贷方而言后者才是
  直接影响还款意愿的风险。
* 11-23 发帖人承认故事不实，11-25 AFPI 澄清；旧链路没有任何「已辟谣」的表达。
"""
from __future__ import annotations

import datetime as dt
import pathlib
import sys
import unittest
from unittest import mock

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import credit_sentiment as monitor  # noqa: E402
import event_intelligence as intel  # noqa: E402


def event(**kw) -> dict:
    base = {
        "id": kw.pop("id", "e1"), "eventType": "consumer_harm", "severity": 0.75,
        "independentSourceCount": 2, "hasPrimarySource": False,
        "social": {"mentionCount": 0}, "veracity": "unverified", "watchedEntity": False,
    }
    base.update(kw)
    return base


class CollectiveActionClassifyTests(unittest.TestCase):
    def test_influencer_default_call_is_pushed_even_without_social_echo(self):
        # 11-21 实况：单一来源，但出自观察名单人物、严重度 0.75
        buckets = intel.classify([event(eventType="collective_action", independentSourceCount=1,
                                        watchedEntity=True)], set())
        self.assertEqual(len(buckets["pending"]), 1)

    def test_corroborated_default_call_from_unknown_source_is_pending(self):
        buckets = intel.classify([event(eventType="collective_action", severity=0.55)], set())
        self.assertEqual(len(buckets["pending"]), 1)

    def test_single_source_unwatched_rant_stays_a_lead(self):
        buckets = intel.classify([event(eventType="collective_action", severity=0.55,
                                        independentSourceCount=1)], set())
        self.assertEqual(len(buckets["leads"]), 1)

    def test_low_severity_call_is_not_pushed(self):
        buckets = intel.classify([event(eventType="collective_action", severity=0.3,
                                        watchedEntity=True)], set())
        self.assertEqual(len(buckets["leads"]), 1)

    def test_echoed_severe_call_goes_red(self):
        buckets = intel.classify([event(eventType="collective_action",
                                        social={"mentionCount": 5})], set())
        self.assertEqual(len(buckets["verified"]), 1)

    def test_debunked_event_is_demoted_even_if_it_would_be_red(self):
        buckets = intel.classify([event(severity=0.9, independentSourceCount=8,
                                        social={"mentionCount": 20}, veracity="debunked")], set())
        self.assertEqual(buckets["verified"], [])
        self.assertEqual(buckets["leads"][0]["demotedReason"], "debunked")

    def test_existing_consumer_harm_rules_unchanged(self):
        buckets = intel.classify([event(social={"mentionCount": 3})], set())
        self.assertEqual(len(buckets["verified"]), 1)


class CandidateSelectionTests(unittest.TestCase):
    def test_watched_entity_is_never_crowded_out(self):
        filler = [{"title": f"pinjol berita {i}", "summary": "", "date": "2026-11-21"}
                  for i in range(60)]
        watched = {"title": "Pak Bray ultimatum debt collector", "summary": "",
                   "date": "2026-11-01"}  # 更旧，按日期排序会被挤掉
        picked = intel.select_candidates(filler + [watched])
        self.assertIn(watched, picked)
        self.assertEqual(len(picked), intel.MAX_CANDIDATES)


class AdjudicateParsingTests(unittest.TestCase):
    def test_debunk_wording_overrides_model_veracity(self):
        """11-25 回测：模型把 AFPI 澄清判成 industry_update / confirmed。"""
        cands = [{"id": "a1", "title": "Hoaks Penagihan Pinjol Viral, Ini Kata Asosiasi Fintech",
                  "summary": "", "domain": "kompas.com", "url": "https://kompas.com/a1"}]
        reply = {"choices": [{"message": {"content":
            '[{"memberIds":["A1"],"isEvent":true,"eventType":"industry_update","severity":0.3,'
            '"veracity":"confirmed","entities":["AFPI"],"headlineZh":"AFPI回应"}]'}}]}
        with mock.patch.object(intel, "_post_json", return_value=reply):
            events, diag = intel.adjudicate(cands, {"llm": {"api_key": "x"}})
        self.assertEqual(diag["status"], "ok")
        self.assertEqual(events[0]["veracity"], "debunked")

    def test_impersonation_wording_is_not_mistaken_for_debunk(self):
        cands = [{"id": "a1", "title": "Modus Scam, Mengaku Petugas Polri Lalu Paksa Utang Pinjol",
                  "summary": "", "domain": "cnbcindonesia.com", "url": "https://x/a1"}]
        reply = {"choices": [{"message": {"content":
            '[{"memberIds":["A1"],"isEvent":true,"eventType":"fraud_or_illegal_practice",'
            '"severity":0.75,"veracity":"unverified","entities":["Polri"]}]'}}]}
        with mock.patch.object(intel, "_post_json", return_value=reply):
            events, _ = intel.adjudicate(cands, {"llm": {"api_key": "x"}})
        self.assertEqual(events[0]["veracity"], "unverified")


class WeeklyCollectiveActionTests(unittest.TestCase):
    def test_keyword_profile_beats_generic_default_topic(self):
        etype, severity = monitor.event_profile(
            "Manang Soebeti ancam kampanyekan gagal bayar nasional jika penagihan intimidatif"
        )
        self.assertEqual(etype, "collective_action")
        self.assertGreaterEqual(severity, 0.8)
        self.assertEqual(monitor.event_profile("Rasio gagal bayar pindar naik")[0],
                         "credit_quality_stress")

    def _week(self, end: str, events=None, level="normal") -> dict:
        return {"weekEnd": end, "events": events or [],
                "alert": {"notificationLevel": level, "notificationReasons": []}}

    def test_standing_threat_carries_into_quiet_week(self):
        old = [self._week("2026-11-22", [{"id": "ca1", "eventType": "collective_action",
                                          "headline": "Gagal Bayar Nasional", "severity": 0.82}])]
        weeks = [self._week("2026-11-29")]
        with mock.patch.object(monitor, "load_acknowledged_events", return_value={}):
            monitor.apply_standing_threats(weeks, old)
        alert = weeks[0]["alert"]
        self.assertEqual([t["id"] for t in alert["standingThreats"]], ["ca1"])
        self.assertEqual(alert["notificationLevel"], "amber")

    def test_threat_expires_after_window_and_respects_acknowledgement(self):
        old = [self._week("2026-10-18", [{"id": "old", "eventType": "collective_action"}]),
               self._week("2026-11-22", [{"id": "ack", "eventType": "collective_action"}])]
        weeks = [self._week("2026-11-29")]
        with mock.patch.object(monitor, "load_acknowledged_events", return_value={"ack": {}}):
            monitor.apply_standing_threats(weeks, old)
        self.assertEqual(weeks[0]["alert"]["standingThreats"], [])
        self.assertEqual(weeks[0]["alert"]["notificationLevel"], "normal")


if __name__ == "__main__":
    unittest.main()
