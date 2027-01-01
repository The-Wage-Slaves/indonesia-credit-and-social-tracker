window.MACRO_PENDING = {
  "schemaVersion": 1,
  "status": "pending-human-review",
  "asOf": "2027-01-01",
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
      "period": "2026.12",
      "value": 6.25,
      "unit": "%",
      "source": "Bank Indonesia",
      "source_url": "https://www.bi.go.id/id/statistik/indikator/bi-rate.aspx",
      "released": "2026-12-16",
      "note": "当月最新一次 BI 决议值；正式序列按月末生效值确认。"
    },
    "usd_idr": {
      "indicator": "usd_idr",
      "label": "USD/IDR（JISDOR）",
      "period": "2026.12",
      "value": 18491.0,
      "unit": "IDR/USD",
      "source": "Bank Indonesia JISDOR",
      "source_url": "https://www.bi.go.id/en/statistik/informasi-kurs/jisdor/Default.aspx",
      "released": "2026-12-31",
      "note": "2026-12-31 最近工作日官方 JISDOR；供宏观板块使用，不改变信贷行业固定 FX=15,000 口径。"
    },
    "cpi": {
      "indicator": "cpi",
      "label": "CPI 通胀",
      "period": "2026.11",
      "value": 3.01,
      "unit": "% YoY",
      "source": "BPS",
      "source_url": "https://webapi.bps.go.id/download.php?f=AQAD0UeHAs4URLRSqYta5yCBw7F215zTzmx2Y5QaVHTy4cELkmHu-Myamnf-zrSZHxUSQpPKC1F0l17zxR2t-YGWvDnEhRTlLrIj_7y0y4nVugAAMRa0Vxg0T_lw8eIxbU63FhJjns2VvRTyHODWilfkUFxycx3yIVpmPN3dYRIf5UbIMQq-5JqediKN391msSXj-CDn7mYy49DsHbfYyxXShJK4Q2uhwNcFB97QLskeAWaz-vV489wJzU1NViP3pSeko_-2hb6VN47sphZg_iOXCcbyWNUsvZuxjQ",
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
      "source_url": "https://webapi.bps.go.id/download.php?f=AQAD-1617CERAMC8a6aEJM33Mg2ih9U8P3YWnhC-LvWbez-CS-uqfxzd8t522Qyh3Bq2sBkK9i3UOZTjINfwbQYUG6lQ87NR7iU1YIjHwd_blmcQYENFUE3Fwxcjzn4FaH-jLD-Fz7HnqbogmjdAtNdniBxZYI_Hha6-5gya_fI8gf78M5H6MiK2JY5pVtc0GU3pr_QI2_spfdE0tK-6f4-QvF6Ey6yVGLqNQMlZxqI_YSYsqnMQoOfZy5es-Av0I2Eqt9XH0LT6mQE",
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
      "source_url": "https://webapi.bps.go.id/download.php?f=AQADzUD-VSTLbl3PKMHCeTGy11HeQcSa_95acCDOl5h9Ee7dA_jw7WqSAIPz41QCrwPTpYMGw5z12E4jpQfOcIcHXnePMrWWvS0hRc5K49zFAT68M5tC2Xlo3HyZv6BmHtu94crNB7F9STLij44JRHL5pstlgCgpLuC36mWlaf3nMfqaN0EI7NlFV80CQ9zh9RxRYwdwIkuHh0X9TibDFwwvXl0hfk6cwrvzNuln6zwWJxOAlCn1L_oeJqaJMYG3FEv7IVmWadS2j52eAJ9cUdkrfqI",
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
        "period": "2026.12",
        "value": 6.25,
        "unit": "%",
        "source": "Bank Indonesia",
        "source_url": "https://www.bi.go.id/id/statistik/indikator/bi-rate.aspx",
        "released": "2026-12-16",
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
        "value": 18491.0,
        "unit": "IDR/USD",
        "source": "Bank Indonesia JISDOR",
        "source_url": "https://www.bi.go.id/en/statistik/informasi-kurs/jisdor/Default.aspx",
        "released": "2026-12-31",
        "note": "2026-12-31 最近工作日官方 JISDOR；供宏观板块使用，不改变信贷行业固定 FX=15,000 口径。"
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
        "source_url": "https://webapi.bps.go.id/download.php?f=AQAD0UeHAs4URLRSqYta5yCBw7F215zTzmx2Y5QaVHTy4cELkmHu-Myamnf-zrSZHxUSQpPKC1F0l17zxR2t-YGWvDnEhRTlLrIj_7y0y4nVugAAMRa0Vxg0T_lw8eIxbU63FhJjns2VvRTyHODWilfkUFxycx3yIVpmPN3dYRIf5UbIMQq-5JqediKN391msSXj-CDn7mYy49DsHbfYyxXShJK4Q2uhwNcFB97QLskeAWaz-vV489wJzU1NViP3pSeko_-2hb6VN47sphZg_iOXCcbyWNUsvZuxjQ",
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
      "detail": "15 official releases parsed"
    }
  }
};
