window.MACRO_PENDING = {
  "schemaVersion": 1,
  "status": "pending-human-review",
  "asOf": "2026-12-22",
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
      "value": 18440.0,
      "unit": "IDR/USD",
      "source": "Bank Indonesia JISDOR",
      "source_url": "https://www.bi.go.id/en/statistik/informasi-kurs/jisdor/Default.aspx",
      "released": "2026-12-22",
      "note": "2026-12-22 最近工作日官方 JISDOR；供宏观板块使用，不改变信贷行业固定 FX=15,000 口径。"
    },
    "cpi": {
      "indicator": "cpi",
      "label": "CPI 通胀",
      "period": "2026.11",
      "value": 3.01,
      "unit": "% YoY",
      "source": "BPS",
      "source_url": "https://webapi.bps.go.id/download.php?f=AQADh8-5xIbUALD7sEcsjo4w1-Af61m8f3CzH3F8oKdqlMKg9gCiFMA6OULEkLERSa_FADdEBs4xdRp9wRH8HlCinzw5e6XX6gs1ZdpTwDYhHrbvwG_XfTBFxG1yPaJnJFF0iQNfw0jPjq3sBDk3Gcj2zKFGQ5ZySQpEWA1rPndQ05nZQSPe3iiP6q0UDHejsqYsUIrxxmdjDjAIpIT6xC-_B8JmipkDxZSy1WX38dYn15KBG8z6p1lR_j4Y3PDMtLICiSmkwJB7GhAqw2e0lrQcy0PD1QUwOm-QBg",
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
      "source_url": "https://webapi.bps.go.id/download.php?f=AQAD7xeNlf4J27ZEWWA_Kgi-cBgltWVB3rhB-VTc8CI6KglvDX7tx06MumuDHwLHMQABoKaw-hqWNsFDP7L5djuO_QAFqtQV4a9-6oX8D5wGHLzpEAIKzq0dvgzQVVY9zN-751faHRUzRXx3sRCDsv3Ciw3rlZxNI2waaPpNQM10Je7lDhJSAjESE103x2Ms1-VNByXzy3BYrbrhv4AEKYfyitt5A7tUIjRqIhtm_PDGrb15wSegXkM-ylsOIBbQ1DpO0U4i5SESflc",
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
      "source_url": "https://webapi.bps.go.id/download.php?f=AQADTNVaxj5KHS6PBoQUfZKYciVCPoC_ZfOXoqx5RltNnMXK7XzZzqK2V3MmvP9oJFM7kw5-iSlm1k2Rw3mP3gMeHXke13ceIiBG9FCY8jRdwInbR00sMrZjbVqLEZxIq-zNRusxVB7xJEtzROAQlNa29wSHgRDMGhFPRC2WfgcealLzBydcgRP10UbB4E-3Z6BQE1kuwUM8GoyOywLo7NxNEcZv3wKOU_URFyDfrdgPQrlCKXm3F1U7jh-XWjkfv5oYCrfPNZym8uQe_bkBWTna5tw",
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
        "value": 18440.0,
        "unit": "IDR/USD",
        "source": "Bank Indonesia JISDOR",
        "source_url": "https://www.bi.go.id/en/statistik/informasi-kurs/jisdor/Default.aspx",
        "released": "2026-12-22",
        "note": "2026-12-22 最近工作日官方 JISDOR；供宏观板块使用，不改变信贷行业固定 FX=15,000 口径。"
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
        "source_url": "https://webapi.bps.go.id/download.php?f=AQADh8-5xIbUALD7sEcsjo4w1-Af61m8f3CzH3F8oKdqlMKg9gCiFMA6OULEkLERSa_FADdEBs4xdRp9wRH8HlCinzw5e6XX6gs1ZdpTwDYhHrbvwG_XfTBFxG1yPaJnJFF0iQNfw0jPjq3sBDk3Gcj2zKFGQ5ZySQpEWA1rPndQ05nZQSPe3iiP6q0UDHejsqYsUIrxxmdjDjAIpIT6xC-_B8JmipkDxZSy1WX38dYn15KBG8z6p1lR_j4Y3PDMtLICiSmkwJB7GhAqw2e0lrQcy0PD1QUwOm-QBg",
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
