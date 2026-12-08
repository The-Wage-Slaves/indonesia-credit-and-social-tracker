window.MACRO_PENDING = {
  "schemaVersion": 1,
  "status": "pending-human-review",
  "asOf": "2026-12-08",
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
      "value": 18380.0,
      "unit": "IDR/USD",
      "source": "Bank Indonesia JISDOR",
      "source_url": "https://www.bi.go.id/en/statistik/informasi-kurs/jisdor/Default.aspx",
      "released": "2026-12-08",
      "note": "2026-12-08 最近工作日官方 JISDOR；供宏观板块使用，不改变信贷行业固定 FX=15,000 口径。"
    },
    "cpi": {
      "indicator": "cpi",
      "label": "CPI 通胀",
      "period": "2026.11",
      "value": 3.01,
      "unit": "% YoY",
      "source": "BPS",
      "source_url": "https://webapi.bps.go.id/download.php?f=AQADEB36wO4_dWaxfUfuTzZd_xZDZPbkblcvrqnbQ7qzsCDbK-8AqU5YIYnEDvSzsFQCguH7FmMcWEc8ORDdm3hE13lS8BItiL-zidfy3tsJiWko0m-hOWK_Vk9RNNw_atZ8vuIqvw2zk_VmxidUaMp2plK2eHD6CMfi1FGn0TVhRH-QPzazBTSGjScunv7gWUiGlfwXm1Cf9YsCFtaXSxIb1icpxa_dGO_WKT-l6-QHugbrNVbP1RekxXFi-op_wrv0Bn_qWFx86gKoG_z-d3L_LchdJW8ziphi1w",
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
      "source_url": "https://webapi.bps.go.id/download.php?f=AQADwlsh7wYrDPJbQkpjUyjomF76C2Wy5RSTofWQKn8HS5CTNKjVBtMzx2oUBMLn365K5xtMCdKtD0q4kT8kT-WdTzkW6QW4mq7VhM4ZXehb08wwNAdKEAeFq0sN1Kx3sDG6Wjk5V2bMhJ31E3Eu_PD1Y-erVQdAxV9kjoeUbYgIFw8MO3M7dtzEzlzAfj1okckRd6pO73EDFXRdtLOY5V2VYOdUAqdlFJ0_CpB_h4EFB11TBYByLlPDIkwaXn-2r-A9-BZnxOYcrjk",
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
      "source_url": "https://webapi.bps.go.id/download.php?f=AQADuNxZKLN4JFKJRJx83baXyO06-4ZiBlfdPpnKScolc1mkpBHKrRxMqVxCilDx5zVlg6c-K2GtAIHQGvXxWKSlSVgykywqP2OtRrdxGLzNJT6_DDVuRuoe5LYaZQNYHyXFAFtNPt6e0FuWiBNNygDaHLrRH7G1z_Dg_9PLywWATwm4DRDzHcpcHuBNmYSK13_oUc_RhiEkWQSUn9vAKl1Hj2M-XM-WX9NAWv86iQtCDEzj6y4qxYdYNRdyGX-pATZCY7pRxTJ78pC7A6KnqDXfnTI",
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
        "value": 18380.0,
        "unit": "IDR/USD",
        "source": "Bank Indonesia JISDOR",
        "source_url": "https://www.bi.go.id/en/statistik/informasi-kurs/jisdor/Default.aspx",
        "released": "2026-12-08",
        "note": "2026-12-08 最近工作日官方 JISDOR；供宏观板块使用，不改变信贷行业固定 FX=15,000 口径。"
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
        "source_url": "https://webapi.bps.go.id/download.php?f=AQADEB36wO4_dWaxfUfuTzZd_xZDZPbkblcvrqnbQ7qzsCDbK-8AqU5YIYnEDvSzsFQCguH7FmMcWEc8ORDdm3hE13lS8BItiL-zidfy3tsJiWko0m-hOWK_Vk9RNNw_atZ8vuIqvw2zk_VmxidUaMp2plK2eHD6CMfi1FGn0TVhRH-QPzazBTSGjScunv7gWUiGlfwXm1Cf9YsCFtaXSxIb1icpxa_dGO_WKT-l6-QHugbrNVbP1RekxXFi-op_wrv0Bn_qWFx86gKoG_z-d3L_LchdJW8ziphi1w",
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
