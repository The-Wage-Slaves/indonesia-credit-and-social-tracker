# -*- coding: utf-8 -*-
"""2026-12「总统要叫停网贷」政治攻势：观察名单与政策信号的召回/排序回归测试。

12-01 Cak Imin（统筹部长兼 PKB 主席）在 Instagram 宣称「按总统指示要叫停网贷」，
标题多写 lintah udara / rentenir，不一定出现 pinjol。判断它是政党借题发挥还是
总统真的拍板，要看总统本人/总统府/正式政策工具，所以这些稿件要优先送审。
"""
from __future__ import annotations

import pathlib
import sys
import unittest

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import event_intelligence as intel  # noqa: E402


def art(title: str, date: str = "2026-12-02") -> dict:
    return {"title": title, "summary": "", "date": date}


class PolicySignalSelectionTests(unittest.TestCase):
    def test_headline_without_pinjol_word_is_recalled(self):
        item = art("Cak Imin: Lintah Darat Saja Berat, Apalagi Lintah Udara")
        self.assertIn(item, intel.select_candidates([item]))

    def test_cak_imin_is_watched_and_prioritised(self):
        filler = [art(f"pinjol berita {i}", "2026-12-03") for i in range(60)]
        watched = art("Muhaimin surati menteri soal pinjaman online", "2026-11-30")
        picked = intel.select_candidates(filler + [watched])
        self.assertEqual(picked[0], watched)

    def test_palace_signal_ranks_after_watchlist_before_routine(self):
        routine = art("pinjol berita biasa", "2026-12-03")
        palace = art("Istana tanggapi isu pinjol", "2026-12-01")
        watched = art("Cak Imin soal pinjol", "2026-11-30")
        picked = intel.select_candidates([routine, palace, watched])
        self.assertEqual(picked, [watched, palace, routine])

    def test_policy_signal_does_not_set_watched_flag(self):
        self.assertFalse(intel.watched_hit("prabowo minta pinjol disetop"))
        self.assertTrue(intel.policy_signal_hit("prabowo minta pinjol disetop"))


class PolicySignalClassifyTests(unittest.TestCase):
    def _event(self, **kw):
        base = {"id": "p1", "eventType": "regulatory_action", "severity": 0.55,
                "independentSourceCount": 5, "hasPrimarySource": False,
                "social": {"mentionCount": 10}, "veracity": "unverified",
                "watchedEntity": True}
        base.update(kw)
        return base

    def test_minister_claim_of_presidential_order_is_recorded_not_pushed(self):
        buckets = intel.classify([self._event()], set())
        self.assertEqual(len(buckets["leads"]), 1)

    def test_palace_confirmed_restriction_is_pushed(self):
        buckets = intel.classify([self._event(severity=0.75, social={"mentionCount": 0})], set())
        self.assertEqual(len(buckets["pending"]), 1)

    def test_prompt_carries_policy_signal_scale(self):
        self.assertIn("arahan Presiden", intel.PROMPT_HEAD)
        self.assertIn("总统府未确认 = 0.55", intel.PROMPT_HEAD)


if __name__ == "__main__":
    unittest.main()
