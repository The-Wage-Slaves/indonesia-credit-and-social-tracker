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
      "source_url": "https://webapi.bps.go.id/download.php?f=AQAD3anG8g--pE8QjyXwTxqhHUCy_suV60W7LDwLQkNndbr2IyNE83vZtzc_AhPPQanidztEyrWmLx2TuJj_g_Q_D__pdBNjPdEZaIAWaJUQ4Wp42f1RhxDN7_H__1Diy7zRAGa2_FvQYTGHMR6bzeBuw6faWb1PNGllsxJP4_MhSHcJZphA8Etn72S-XEE2JC0gk6LP3tBkEoTzQ26HT4XQqYL6eTlrBemNjwQAWLwenfIcb2WzeMUEEdsG8626GnXh-5MAOJmfSZCENmLM6fLG7MBSgvTz66BGKA",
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
      "source_url": "https://webapi.bps.go.id/download.php?f=AQAD87U3C7JQxCBrB-J3rR7M77Ez_rNyRkfrZPLlVuDO561G-bVwq0hZ-pBbjSBi6hKPpA0JDsYgPelOMmnSdW8Ui3QyQw9cpRVGK3X9IMuSRskG1QctDuv2teNpFT5VXzfXtpzdeu7OsLtWk0f-efBl4mb9-HscDMo7iz0qN2wifmUwpnDhYDeio7BXpq4onX_xKt00IoalbKDILW0mkUOr8PeAUzkVubf3_g7HFMX4N7VD3S3-lcMCME3PROwv5xDtOUtT1BPWJ8s",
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
      "source_url": "https://webapi.bps.go.id/download.php?f=AQADNUmqfbtIenN9lmYXRfwOh9GD0ARqU_5DNUmHcWVAHB7kid1lJMXyOfWlYozIOZ6TJ_fnz-4Y4me2QCGcEWju1_l0HwIwTeJOviS0Ue8bBukK7EMonbwslSlbGimC_SgUxo4lBcXVcWEek9u_7v3rtapOJLKwMW_gRThvgtFPlMDGVcc19y5a0cotJgYyL8C-QxJv9FLOG0E-dj1WOi9B41EHmT3ou4I0rxhLghCPe3gK1Iw7FaKptQyuaVOq_T8MVA8EK7aR4PCk7qBZoN8_Se8",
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
        "source_url": "https://webapi.bps.go.id/download.php?f=AQAD3anG8g--pE8QjyXwTxqhHUCy_suV60W7LDwLQkNndbr2IyNE83vZtzc_AhPPQanidztEyrWmLx2TuJj_g_Q_D__pdBNjPdEZaIAWaJUQ4Wp42f1RhxDN7_H__1Diy7zRAGa2_FvQYTGHMR6bzeBuw6faWb1PNGllsxJP4_MhSHcJZphA8Etn72S-XEE2JC0gk6LP3tBkEoTzQ26HT4XQqYL6eTlrBemNjwQAWLwenfIcb2WzeMUEEdsG8626GnXh-5MAOJmfSZCENmLM6fLG7MBSgvTz66BGKA",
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
