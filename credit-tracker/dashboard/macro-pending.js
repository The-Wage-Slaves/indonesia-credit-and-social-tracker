window.MACRO_PENDING = {
  "schemaVersion": 1,
  "status": "pending-human-review",
  "asOf": "2026-12-15",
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
      "period": "26.11",
      "value": 3.01
    },
    "bi_rate": {
      "period": "26.11",
      "value": 6.0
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
      "value": 18438.0,
      "unit": "IDR/USD",
      "source": "Bank Indonesia JISDOR",
      "source_url": "https://www.bi.go.id/en/statistik/informasi-kurs/jisdor/Default.aspx",
      "released": "2026-12-15",
      "note": "2026-12-15 最近工作日官方 JISDOR；供宏观板块使用，不改变信贷行业固定 FX=15,000 口径。"
    },
    "cpi": {
      "indicator": "cpi",
      "label": "CPI 通胀",
      "period": "2026.11",
      "value": 3.01,
      "unit": "% YoY",
      "source": "BPS",
      "source_url": "https://webapi.bps.go.id/download.php?f=AQADSHxMcs3VRa8emJhm7QbanXGDJ4ZjuDjapQtjdCLwNh_YaIsi7LQWKkDA4ZfazOjNAGc5xTRpT5VGGOMr-iw2f7CyClpSAXLukv_Vck9SCWoLV5l8-sjbYFsJVMuS6u5Mau7NYiuAnLbMMQW3mQcq39pH18QIkXXmHDTCZjs1sOXp7MrXFX_RawnBk36YSNthOsTMMOpJt6ovjWfu4I5cjqg8nXI6zuzxaacLPfwR8ajtLzWENTtY-8wyjM7cT-BcFjtxcTIc2U_MhOBB0jJ27iCUtQBI2nYPzQ",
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
      "source_url": "https://webapi.bps.go.id/download.php?f=AQADpJn8r71omrKcPbPFMyCsyAN_6J2MIgyXT183AL6dvzVvPEGeSNjQzmKv6B6JIUgEVerg0R_rktPXgsx1n40BhE7MPCtWgyx5hCh2aYbssb_LJBreKHmAF_YMsynTjT2xOP0o6dP4fxL2VGbNY8CD1hF7IEvBxLIXQdIqW089ZqvPOMhSfzcSKXzZ5p11apOxYkPbLEmizYaaCAH_2wtt0KQjY_4oOHE8TB37q8jjgnB9YKdLla6WNrwl39p_jpGuZotuBULkgXY",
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
      "source_url": "https://webapi.bps.go.id/download.php?f=AQAD6ytBWYKRF7jzkeTxVOdFlrIvJXVMR-ODLGuU6Mq5qzyNGom-xi9wcblY0FrDzP6rTnql_IQAFo8oB6xjPTSqSgz6M-stJAJTxlzyTzPBtG_zlttAbMmX8MQUhr1JpfKREg0cU4obP0JkK4yFfaamIU31iqcTCnLuHKjCrrNyv6c_5dIoLkSS_211OwHqGnwVQ5HVxW4ljkmcmh2n6S1hGjBG6pScmlXAPHD2co0xR8Tl71FEBquLef03OlzTW-SEUzaggwBdUU8Q8qC7gB63nos",
      "released": "2026-11-05",
      "note": "Sakernas 全国公开失业率。"
    }
  },
  "changes": [
    {
      "indicator": "bi_rate",
      "label": "BI 基准利率",
      "confirmed": {
        "period": "26.11",
        "value": 6.0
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
        "value": 18438.0,
        "unit": "IDR/USD",
        "source": "Bank Indonesia JISDOR",
        "source_url": "https://www.bi.go.id/en/statistik/informasi-kurs/jisdor/Default.aspx",
        "released": "2026-12-15",
        "note": "2026-12-15 最近工作日官方 JISDOR；供宏观板块使用，不改变信贷行业固定 FX=15,000 口径。"
      },
      "reason": "new_period"
    },
    {
      "indicator": "cpi",
      "label": "CPI 通胀",
      "confirmed": {
        "period": "26.11",
        "value": 3.01
      },
      "candidate": {
        "indicator": "cpi",
        "label": "CPI 通胀",
        "period": "2026.11",
        "value": 3.01,
        "unit": "% YoY",
        "source": "BPS",
        "source_url": "https://webapi.bps.go.id/download.php?f=AQADSHxMcs3VRa8emJhm7QbanXGDJ4ZjuDjapQtjdCLwNh_YaIsi7LQWKkDA4ZfazOjNAGc5xTRpT5VGGOMr-iw2f7CyClpSAXLukv_Vck9SCWoLV5l8-sjbYFsJVMuS6u5Mau7NYiuAnLbMMQW3mQcq39pH18QIkXXmHDTCZjs1sOXp7MrXFX_RawnBk36YSNthOsTMMOpJt6ovjWfu4I5cjqg8nXI6zuzxaacLPfwR8ajtLzWENTtY-8wyjM7cT-BcFjtxcTIc2U_MhOBB0jJ27iCUtQBI2nYPzQ",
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
