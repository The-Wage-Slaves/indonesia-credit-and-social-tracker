window.MACRO_PENDING = {
  "schemaVersion": 1,
  "status": "pending-human-review",
  "asOf": "2026-12-01",
  "reviewRequired": true,
  "methodology": {
    "cadence": "monthly",
    "monthly": [
      "cpi",
      "bi_rate",
      "usd_idr"
    ],
    "quarterlyCheckedMonthly": [
      "gdp"
    ],
    "semiannualCheckedMonthly": [
      "unemployment"
    ],
    "humanInLoop": true,
    "industryFxUnchanged": 15000
  },
  "confirmed": {
    "gdp": {
      "period": "2026Q3",
      "value": 5.47
    },
    "cpi": {
      "period": "26.10",
      "value": 3.23
    },
    "bi_rate": {
      "period": "26.10",
      "value": 5.75
    },
    "usd_idr": {
      "period": "26.10",
      "value": 18138.0
    },
    "unemployment": {
      "period": "2026.08",
      "value": 4.75
    }
  },
  "observations": {
    "bi_rate": {
      "indicator": "bi_rate",
      "label": "BI 基准利率",
      "period": "2026.11",
      "value": 6.0,
      "unit": "%",
      "source": "Bank Indonesia",
      "source_url": "https://www.bi.go.id/id/statistik/indikator/bi-rate.aspx",
      "released": "2026-11-18",
      "note": "当月最新一次 BI 决议值；正式序列按月末生效值确认。"
    },
    "usd_idr": {
      "indicator": "usd_idr",
      "label": "USD/IDR（JISDOR）",
      "period": "2026.12",
      "value": 18392.0,
      "unit": "IDR/USD",
      "source": "Bank Indonesia JISDOR",
      "source_url": "https://www.bi.go.id/en/statistik/informasi-kurs/jisdor/Default.aspx",
      "released": "2026-12-01",
      "note": "2026-12-01 最近工作日官方 JISDOR；供宏观板块使用，不改变信贷行业固定 FX=15,000 口径。"
    },
    "cpi": {
      "indicator": "cpi",
      "label": "CPI 通胀",
      "period": "2026.11",
      "value": 3.01,
      "unit": "% YoY",
      "source": "BPS",
      "source_url": "https://webapi.bps.go.id/download.php?f=AQADbvKNvhBCnpkIMgRxlgArxd9iE_Z05UrPBgfQGWyIzOrUUjHzBGZBNLyN8vwu931p50SMK86AYS7UkTPDOK-PPiL3BzBfKYiBH9seAiaiCepEij030IJTGFjTcRZ1VyOXp285xONoBdzJccnkXx9EwNhl3k-soQFgLt-DRMc8qt0iERmIqwmFktqR6h_MJh-dyFpBSHFm2WqVcb50qJfHSkW6aHIpYPd_nFnlMkB0YN747wPsg_k59BeB2C632aPWnmeF66D9RPMohuFcCanuTJ-cLvdKSibtpw",
      "released": "2026-12-01",
      "note": "全国 CPI 同比（year-on-year）。"
    },
    "gdp": {
      "indicator": "gdp",
      "label": "GDP 增速",
      "period": "2026Q3",
      "value": 5.47,
      "unit": "% YoY",
      "source": "BPS",
      "source_url": "https://webapi.bps.go.id/download.php?f=AQADzSU8KawEmXAf0J_M1XToBKfBg1NFAWkPSvJlbgcCA4t0ik-t0k1yI92QM5bIvI0dIXidXd4yRh1jc2qa1uiQQ8IiVrJoV8vfvLfHOvKLgBPEmhIXOki4sH2POR-wY0Ihtfhv7ItCm6W4y_1PHM0rbKt_rl3_KooWrdjzi_4wRyJn2zF_gXUaShSRr6d4x7B3ZrO6d5o9I0wrvcMbhWIh4GDUfu4vMAb-o4xsbHcnFK2yZKCSzhDV8oiJi-Cb7CyQtcGag82PpJA",
      "released": "2026-11-05",
      "note": "全国实际 GDP 同比增速。"
    },
    "unemployment": {
      "indicator": "unemployment",
      "label": "失业率",
      "period": "2026.08",
      "value": 4.75,
      "unit": "%",
      "source": "BPS",
      "source_url": "https://webapi.bps.go.id/download.php?f=AQADslDSdgGXXpHdKbda9QbRNdM0CFd6OacLzEIWOv5nhtaFDZkS0tPwy5pXTHgOSuGpoGdQCgou-gDZch4VwIqX9swBYoTRUIkSGx82rXmWzXOusWHbcuVwx_JmqtR3D3DMAcgY-EM9kqYpujvs_snVoxBi85ElDHqeYap-Ynr0Inrw6x87RXf2hlHxNMT39HEnS009pkNfgqRrEG2JAN6WSyfHecv83NzY4WS4nmwsKOnUDq8qsuZ9KAVfwgrQafuKSW9TTgfCtTqQJvy1xtVB0Bg",
      "released": "2026-11-05",
      "note": "Sakernas 全国公开失业率。"
    }
  },
  "changes": [
    {
      "indicator": "bi_rate",
      "label": "BI 基准利率",
      "confirmed": {
        "period": "26.10",
        "value": 5.75
      },
      "candidate": {
        "indicator": "bi_rate",
        "label": "BI 基准利率",
        "period": "2026.11",
        "value": 6.0,
        "unit": "%",
        "source": "Bank Indonesia",
        "source_url": "https://www.bi.go.id/id/statistik/indikator/bi-rate.aspx",
        "released": "2026-11-18",
        "note": "当月最新一次 BI 决议值；正式序列按月末生效值确认。"
      },
      "reason": "new_period"
    },
    {
      "indicator": "usd_idr",
      "label": "USD/IDR（JISDOR）",
      "confirmed": {
        "period": "26.10",
        "value": 18138.0
      },
      "candidate": {
        "indicator": "usd_idr",
        "label": "USD/IDR（JISDOR）",
        "period": "2026.12",
        "value": 18392.0,
        "unit": "IDR/USD",
        "source": "Bank Indonesia JISDOR",
        "source_url": "https://www.bi.go.id/en/statistik/informasi-kurs/jisdor/Default.aspx",
        "released": "2026-12-01",
        "note": "2026-12-01 最近工作日官方 JISDOR；供宏观板块使用，不改变信贷行业固定 FX=15,000 口径。"
      },
      "reason": "new_period"
    },
    {
      "indicator": "cpi",
      "label": "CPI 通胀",
      "confirmed": {
        "period": "26.10",
        "value": 3.23
      },
      "candidate": {
        "indicator": "cpi",
        "label": "CPI 通胀",
        "period": "2026.11",
        "value": 3.01,
        "unit": "% YoY",
        "source": "BPS",
        "source_url": "https://webapi.bps.go.id/download.php?f=AQADbvKNvhBCnpkIMgRxlgArxd9iE_Z05UrPBgfQGWyIzOrUUjHzBGZBNLyN8vwu931p50SMK86AYS7UkTPDOK-PPiL3BzBfKYiBH9seAiaiCepEij030IJTGFjTcRZ1VyOXp285xONoBdzJccnkXx9EwNhl3k-soQFgLt-DRMc8qt0iERmIqwmFktqR6h_MJh-dyFpBSHFm2WqVcb50qJfHSkW6aHIpYPd_nFnlMkB0YN747wPsg_k59BeB2C632aPWnmeF66D9RPMohuFcCanuTJ-cLvdKSibtpw",
        "released": "2026-12-01",
        "note": "全国 CPI 同比（year-on-year）。"
      },
      "reason": "new_period"
    }
  ],
  "sourceHealth": {
    "Bank Indonesia policy rate": {
      "status": "ok",
      "detail": "official source parsed"
    },
    "Bank Indonesia JISDOR": {
      "status": "ok",
      "detail": "official source parsed"
    },
    "BPS WebAPI": {
      "status": "ok",
      "detail": "28 official releases parsed"
    }
  }
};
