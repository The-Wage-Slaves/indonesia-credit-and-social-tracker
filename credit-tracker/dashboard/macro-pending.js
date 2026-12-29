window.MACRO_PENDING = {
  "schemaVersion": 1,
  "status": "pending-human-review",
  "asOf": "2026-12-29",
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
    "cpi": {
      "indicator": "cpi",
      "label": "CPI 通胀",
      "period": "2026.11",
      "value": 3.01,
      "unit": "% YoY",
      "source": "BPS",
      "source_url": "https://webapi.bps.go.id/download.php?f=AQADHpZrUtxd0ovAQ-MyhCpvTbtsUq63OOV1FFZcyeEE2nF-0X3JhStiBUZARai6JMkaUVlWsXg2ZdDKV7cYIDIZzwjr1Wq6QR0HkbHbgHMG69Xd4u32tNxXhOm71DtDNwBubaTwZNYooZKJpF4bWD2U8WEzrNYj03nWzu7JcHdYbcsoFQiuVyJ5Maoet_MHliAH8oiQup0p7FDNyW1otirRM91rwu4LCoq4QQkjkYdi30mBVfIhDoKyrMpc1ekgNcBkdMuOEOw-C3VvdJKhEtUmU5tBh9AokPeY_w",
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
      "source_url": "https://webapi.bps.go.id/download.php?f=AQADaVfbGocnSejIx5ufZz_Em71R0iTpI-5opKbKYQxFBkcUU9AZPuONT0JAsQge6t3DHaxojj3VWN4Giuc5tJ_knUqWFGRJMJPK6fmDQ5sP2vDaKhJizumhuocyo8x-rxr_ubkw3pkJz7sIjrysUluXc-yLsa9TYop4uwyLC_iWznl4F6rWMYXrhJqg0DFJ9ljh29Jm7naSiQqNVBH23uZEWhQp25e8nMnFaRMM20WXJ7LLDnpZ4HzG2gI83xGim0KmUYwO1I3oFKA",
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
      "source_url": "https://webapi.bps.go.id/download.php?f=AQADPPNb9HLDZztvzb6GeSwsuIqxOV79REnCFAMiZ_rBhYwxtp886CAUui-QtFFX3LzdkAc4XhLoIK2fbCx24YIu9bas5IpLe3wGRlI-NbpqsPJUg2q3SD9DhnGyG4ejsYHm4yZhMKSuhm8nM5GAM03dfB4STviZaYndU5-ZjVpECNLRnO6ZOB1gWd6RmRLCzCb6id-XFZ5_D-0n41uNZZMTCqdm1TWEBiNHjFZqVe1EmRAMdWvzPrtv1GxgEtFLyJmDTnj_dsppFKUEk2gGhAkKTzE",
      "released": "2026-11-05",
      "note": "Sakernas 全国公开失业率。"
    }
  },
  "changes": [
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
        "source_url": "https://webapi.bps.go.id/download.php?f=AQADHpZrUtxd0ovAQ-MyhCpvTbtsUq63OOV1FFZcyeEE2nF-0X3JhStiBUZARai6JMkaUVlWsXg2ZdDKV7cYIDIZzwjr1Wq6QR0HkbHbgHMG69Xd4u32tNxXhOm71DtDNwBubaTwZNYooZKJpF4bWD2U8WEzrNYj03nWzu7JcHdYbcsoFQiuVyJ5Maoet_MHliAH8oiQup0p7FDNyW1otirRM91rwu4LCoq4QQkjkYdi30mBVfIhDoKyrMpc1ekgNcBkdMuOEOw-C3VvdJKhEtUmU5tBh9AokPeY_w",
        "released": "2026-12-01",
        "note": "全国 CPI 同比（year-on-year）。"
      },
      "reason": "new_period"
    }
  ],
  "sourceHealth": {
    "Bank Indonesia policy rate": {
      "status": "failed",
      "detail": "Bank Indonesia policy-rate table was not recognized"
    },
    "Bank Indonesia JISDOR": {
      "status": "failed",
      "detail": "Bank Indonesia JISDOR table was not recognized"
    },
    "BPS WebAPI": {
      "status": "ok",
      "detail": "28 official releases parsed"
    }
  }
};
