const CREDIT_SENTIMENT = {
  "schemaVersion": 2,
  "status": "pilot-pending-human-review",
  "asOf": "2026-12-22",
  "cadence": "weekly-complete-weeks",
  "indexDirection": "0=calm; 100=acute attention/fear/event shock",
  "methodology": {
    "name": "Indonesia Digital Credit Fear Index v2",
    "formula": "25% news-density shock + 20% news negativity + 20% social-volume shock + 20% social negativity + 15% verified-event severity",
    "componentWeights": {
      "newsVolume": 0.25,
      "newsTone": 0.2,
      "socialVolume": 0.2,
      "socialNegativity": 0.2,
      "severeEvent": 0.15
    },
    "guardrails": [
      "High news density raises risk even before sentiment is considered.",
      "Confidence is shown separately and never reduces the risk score.",
      "Missing components are excluded and the score is labelled provisional.",
      "Syndicated articles and repeated posts are deduplicated; one event shares one eventId.",
      "Red alerts use independent evidence gates and do not silently modify the score.",
      "Volume uses an 8-week rolling median/MAD after enough reviewed history exists."
    ]
  },
  "sourceCatalog": {
    "google_news": {
      "family": "news",
      "label": "Google News RSS",
      "access": "public"
    },
    "media_rss": {
      "family": "news",
      "label": "Mainstream media RSS",
      "access": "public"
    },
    "gdelt": {
      "family": "news",
      "label": "GDELT volume + tone",
      "access": "public"
    },
    "google_trends": {
      "family": "social",
      "label": "Google Trends attention proxy",
      "access": "public"
    },
    "kaskus": {
      "family": "social",
      "label": "Kaskus hot threads",
      "access": "public"
    },
    "youtube": {
      "family": "social",
      "label": "YouTube videos + comments",
      "access": "api_key"
    },
    "reddit": {
      "family": "social",
      "label": "Reddit r/indonesia",
      "access": "public_or_oauth"
    },
    "x": {
      "family": "social",
      "label": "X recent search",
      "access": "bearer_token"
    }
  },
  "sourceHealth": {
    "google_news": {
      "family": "news",
      "label": "Google News RSS",
      "access": "public",
      "status": "ok",
      "detail": "Collected 369 relevant records/signals."
    },
    "media_rss": {
      "family": "news",
      "label": "Mainstream media RSS",
      "access": "public",
      "status": "ok",
      "detail": "Collected 1 relevant records/signals."
    },
    "gdelt": {
      "family": "news",
      "label": "GDELT volume + tone",
      "access": "public",
      "status": "failed",
      "detail": "'timeline'"
    },
    "google_trends": {
      "family": "social",
      "label": "Google Trends attention proxy",
      "access": "public",
      "status": "ok",
      "detail": "Collected 1 relevant records/signals."
    },
    "kaskus": {
      "family": "social",
      "label": "Kaskus hot threads",
      "access": "public",
      "status": "failed",
      "detail": "Kaskus hot_threads unavailable after retries: HTTP Error 429: Too Many Requests"
    },
    "youtube": {
      "family": "social",
      "label": "YouTube videos + comments",
      "access": "api_key",
      "status": "ok",
      "detail": "Collected 439 relevant records/signals."
    },
    "reddit": {
      "family": "social",
      "label": "Reddit r/indonesia",
      "access": "public_or_oauth",
      "status": "failed",
      "detail": "Reddit searches failed: indonesia: HTTP Error 403: Blocked | finansial: HTTP Error 403: Blocked"
    },
    "x": {
      "family": "social",
      "label": "X recent search",
      "access": "bearer_token",
      "status": "unconfigured",
      "detail": "X_BEARER_TOKEN is not configured"
    }
  },
  "latestAlert": {
    "level": "amber",
    "active": [
      {
        "id": "auto-689539b769b563e1",
        "eventType": "consumer_harm",
        "severity": 0.86,
        "articleIds": [
          "3d661c37c684910b"
        ],
        "socialItemIds": [],
        "independentSourceCount": 1,
        "domains": [
          "tribratanews.polri.go.id"
        ],
        "platforms": [],
        "hasPrimarySource": true,
        "headline": "Bareskrim Polri Pastikan WNA Aktor Teror Pinjol Ilegal Akan Diadili di Indonesia - Tribratanews",
        "headlineZh": null,
        "summaryZh": null,
        "reviewQuestionZh": null,
        "reviewedSourceCount": null,
        "requiresReview": true
      }
    ],
    "triggerReasons": [],
    "rule": "Red if a severe event has a primary source plus two independent sources; or fear>=75 with both news and social>=70; or a two-day, two-platform social spike with volume>=80 and negative share>=65%.",
    "reviewCandidates": [
      {
        "id": "auto-689539b769b563e1",
        "eventType": "consumer_harm",
        "severity": 0.86,
        "articleIds": [
          "3d661c37c684910b"
        ],
        "socialItemIds": [],
        "independentSourceCount": 1,
        "domains": [
          "tribratanews.polri.go.id"
        ],
        "platforms": [],
        "hasPrimarySource": true,
        "headline": "Bareskrim Polri Pastikan WNA Aktor Teror Pinjol Ilegal Akan Diadili di Indonesia - Tribratanews",
        "headlineZh": null,
        "summaryZh": null,
        "reviewQuestionZh": null,
        "reviewedSourceCount": null,
        "requiresReview": true
      }
    ],
    "actionableActive": [],
    "notificationLevel": "amber",
    "notificationReasons": [],
    "suppressedCandidateCount": 39,
    "acknowledgedRetained": [],
    "acknowledgedSuppressed": [],
    "pendingHighSeverity": [
      {
        "id": "auto-689539b769b563e1",
        "eventType": "consumer_harm",
        "severity": 0.86,
        "articleIds": [
          "3d661c37c684910b"
        ],
        "socialItemIds": [],
        "independentSourceCount": 1,
        "domains": [
          "tribratanews.polri.go.id"
        ],
        "platforms": [],
        "hasPrimarySource": true,
        "headline": "Bareskrim Polri Pastikan WNA Aktor Teror Pinjol Ilegal Akan Diadili di Indonesia - Tribratanews",
        "headlineZh": null,
        "summaryZh": null,
        "reviewQuestionZh": null,
        "reviewedSourceCount": null,
        "requiresReview": true
      }
    ],
    "standingThreats": []
  },
  "weeks": [
    {
      "weekStart": "2026-12-07",
      "weekEnd": "2026-12-13",
      "fearIndex": 74.6,
      "dataStatus": "complete",
      "availableFormulaWeight": 1.0,
      "engines": {
        "news": {
          "score": 71.8,
          "volume": 84.8,
          "negativity": 55.7,
          "itemCount": 138,
          "negativeShare": 16.0,
          "uniqueSources": 90
        },
        "social": {
          "score": 71.1,
          "volume": 85.0,
          "negativity": 57.2,
          "itemCount": 81,
          "negativeShare": 18.5,
          "platformCount": 1,
          "engagementUnits": 120.8
        }
      },
      "components": {
        "newsVolume": 84.8,
        "newsTone": 55.7,
        "socialVolume": 85.0,
        "socialNegativity": 57.2,
        "severeEvent": 92.0
      },
      "articleCount": 138,
      "socialPostCount": 81,
      "uniqueSourceCount": 90,
      "socialPlatformCount": 1,
      "negativeArticleShare": 16.0,
      "negativeSocialShare": 18.5,
      "confidence": 0.725,
      "coverage": {
        "successfulChannels": [
          "google_news",
          "media_rss",
          "google_trends",
          "youtube"
        ],
        "expectedChannels": [
          "google_news",
          "media_rss",
          "gdelt",
          "google_trends",
          "kaskus",
          "youtube",
          "reddit",
          "x"
        ],
        "newsChannels": 2,
        "socialChannels": 2
      },
      "volumeNotes": {
        "news": "Pilot week-on-week ratio: 17.38x; 2/8 baseline weeks.",
        "social": "Pilot week-on-week ratio: 121.82x; 2/8 baseline weeks."
      },
      "alert": {
        "level": "amber",
        "active": [],
        "triggerReasons": [],
        "rule": "Red if a severe event has a primary source plus two independent sources; or fear>=75 with both news and social>=70; or a two-day, two-platform social spike with volume>=80 and negative share>=65%.",
        "reviewCandidates": [],
        "actionableActive": [],
        "notificationLevel": "amber",
        "notificationReasons": [],
        "suppressedCandidateCount": 29,
        "acknowledgedRetained": [],
        "acknowledgedSuppressed": [],
        "pendingHighSeverity": [],
        "standingThreats": []
      },
      "events": [
        {
          "id": "auto-12a17689f49791e7",
          "eventType": "regulatory_action",
          "severity": 0.92,
          "articleIds": [
            "721fc540335d2263"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "pkb.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Gus Muhaimin Ajak Menkopolkam, Polri hingga OJK Bersatu Hentikan Jeratan Pinjol - PKB.ID",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-658ea5f5a7b66638",
          "eventType": "regulatory_action",
          "severity": 0.92,
          "articleIds": [
            "b049b01fb719169b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "money.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredit Macet Pinjol Naik Jadi 5,93 Persen, OJK Beri Sanksi 3 Penyelenggara - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0ce50d9d76d8bb95",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "c5171bde9d338538"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "konteks.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Teror Pinjol Ikut Bikin Trauma Anak, DPR Minta Tutup Seluruh Operasional Pinjol - Konteks.co.id - Konteks.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2a7eff37da37d00f",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "d7b1ed7ac75b25f0"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "carapandang.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Ngadu ke Rumah Aspirasi Kang Cucun, Ternyata Banyak Korban Pinjol Lewat Aplikasi Berizin OJK Diintimidasi - CaraPandang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-321d6a4305ab3e73",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "7a6a725563520b61"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "inews.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "PKB Tolak Bisnis Lintah Darat, Minta Polri Tindak Debt Collector yang Teror Peminjam - iNews.ID",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8256728c9810f477",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "157cd02b8faee389"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "rayatimes.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Polemik Pinjol: Teror Tagihan, Budaya Konsumtif, dan Desakan Penghentian Total - rayatimes.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-839ce2c1c2c9878b",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [],
          "socialItemIds": [
            "3fe663babc8e2a24"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Teror Pinjol Ilegal Atas Nama Ibu, Padahal HP Cuma SMS | KTP Ibu 1",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-908319945591c869",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [],
          "socialItemIds": [
            "e5b5256474fcaf55"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kak mau tanya , ini tbtb teror berhenti gak tlp gak wa, apa ni mau ke lokasi kak ? \nTolong jawab ya kak terima kasih 🙏🏻",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-aefbb03d207db9ea",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "936427b899d2d950"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tribunnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Korban Pinjol Curhat di DPR, Cucun Syamsurijal Siap Tindak Lanjuti Teror Debt Collector - Tribunnews.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b1d2e62a41c2637e",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [],
          "socialItemIds": [
            "35b15cebb931c284"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Foto KTP Ibu Disebar ke Grup RT, Teror Pinjol Ilegal | KTP Ibu 2",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b89e874146028c35",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "0010fb6663e22a5d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "indonesiainfo.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Iman Sukri DPR Minta Komdigi dan OJK Berantas Teror Pinjol - https://www.indonesiainfo.id/",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d4b534d789c5a1d7",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "b0798cbbd1888e8b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "ngawi.pikiran-rakyat.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Sebar Data ke Semua Kontak HP? Ini 5 Cara Melaporkannya - Jurnal Ngawi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-dffbee2df7cf6690",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "cc87d5970e59bdb6"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "aktual.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Korban Pinjol Legal Justru Terjerat Utang dan Intimidasi, Cucun Desak OJK Evaluasi Industri - Aktual.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1a73e6a2912b0caf",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "409b8e20e054440b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "money.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Legislator Minta Pindar Tak Ikut Disalahkan akibat Pinjol Ilegal - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1fc3bcf069d2877c",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "97cd7c8c1f605890"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "id.tradingview.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Satgas PASTI Stop 1.199 Entitas Pinjol Ilegal& 267 Investasi Ilegal per November 2026 - TradingView",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-29d1a09a0a999f6e",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "69f0d56ab9e0af11"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Ilegal Bikin Resah, Aduan ke OJK Tembus 43 Ribu - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-38729265bd71c009",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "2ff93f606c3a5950"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "jpnn.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pengamat Desak Pemerintah Basmi Pinjol Ilegal yang Menjerat Generasi Muda dan Guru - JPNN.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3dbccf821f836387",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "1687196fd8704c53"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "aktual.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Legislator Minta Wapres Amran Berantas Pinjol Ilegal, Lindungi Penerima Bansos dari Jeratan Utang Digital - Aktual.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4d48ee723720ac7f",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "63437764316ba16b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.sindonews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Anwar Abbas: Pinjol Ilegal Tak Lagi Bisa Dikategorikan Lintah Darat, tapi Perampok - SINDOnews Nasional",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5356b038fbfba811",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "bfef77de19a908cf"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kumparan.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Ilegal, Bencana bagi Rakyat - kumparan.com - Kumparan.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-59011d3be00ef97a",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "d950af79f2fb3fcc"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "metrontb.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK NTB Ungkap Modus Penipuan yang Mengatasnamakan Perusahaan Pindar - Metro NTB - Metro NTB",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6b68a84ac20dbcef",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "fec5ef97ed62180c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "ekbisntb.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK NTB Ingatkan Masyarakat Waspadai Penipuan Mengatasnamakan Perusahaan Pindar - EkbisNTB.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6fbcd0af3d2023bb",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "cd3d54dd22e3d533"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Darurat Pinjol Ilegal! Begini Cara Bedakan Pindar Resmi vs Abal-Abal - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-74ee20e0fbcf5056",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "921d3ea06eebe286"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "fraksipkb.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Hanif Dhakiri Desak Moratorium Pindar dan Pemberantasan Pinjol Ilegal - FPKB DPR RI",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8e396311e2b40b7c",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [],
          "socialItemIds": [
            "cac989a8abe653a2"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "terus kalo kejebak pinjol karena penipuan gimana kak?",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bc90585c813ca488",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [],
          "socialItemIds": [
            "4def0f0ccde2688e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Risiko Pinjol Ilegal\n\n• Bunga dan potongan tidak wajar: Pinjol ilegal sering menerapkan bunga jauh di atas aturan OJK se",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cd0336ed2cc16dec",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "976423abfe69b475"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Foto : Pimpinan Komisi XI Desak OJK Moratorium Pindar dan Berantas Pinjol Ilegal Halaman 1 - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ce81351649cdf39c",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "48948ac981cd1283"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pimpinan Komisi XI Desak OJK Moratorium Pindar dan Berantas Pinjol Ilegal - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f7483428a9c62c10",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "c9037cc6f3c1acb1"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "suaramuhammadiyah.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Ilegal Bencana Bagi Rakyat - Suara Muhammadiyah",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-04729a102d6bbb1f",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "3320317f8e402099"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "terkini.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Komisi XI DPR Desak OJK Moratorium Pindar, TWP90 Naik Jadi 5,93 Persen - Terkini.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-05966e37ec229dd1",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "6695dfd5f080032c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "YANG GALBAY SHOPEE!! HARAP SIAP-SIAP",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-07e6a5f395f565ae",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "196a68500e76578e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Assalamualaikum, bg mau nanya, wilayah jawa timur Kabupaten Banyuwangi, itu Ada DC Shopeenya enggk, soalnya saya pinjama",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-32992ad167566b6f",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "5748f73661756d80"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kak, area Gresik jawa timur untuk galbay spaylater. \nAman?\nAku udah ganti nomer dan semuanya sesuai tutorial kakak. \nTak",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-39fdb4fb7930083c",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "2d29e3bf789e44a3"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "pluang.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Rasio gagal bayar pinjol naik ke 5,93% pada Okt... - Pluang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3f54317aa3d90b79",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "752b508efebf277c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Waspada Joki Galbay Pinjol Menjamur, Risiko Ini Bisa Mengintai Anda - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-425a11cb16b9fe98",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "175f5197b2147baa"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "finance.detik.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Gagal Bayar Pinjol Melonjak 2 Kali Lipat, Utangnya Tembus Rp 106 T - detikFinance",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5b892a4921efa524",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "112b493c6077e7c3"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "inforiau.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Gagal Bayar Pinjol Melonjak Dua Kali Lipat, TWP90 Sentuh 5,93 Persen - Inforiau",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7061064630f12795",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "bad3df3e0326f88c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "sudutpandang.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK: Utang Pinjol Tembus Rp 106,16 Triliun, Tingkat Gagal Bayar Naik - Sudutpandang.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-88a867ec2dce636a",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "2a68b503e00c013e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Di banyuwangi ada DC nya g kak, saya sdh 4bulann galbay, skrg neror tlfn tmpat kerja dan orang tua",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8bd01ac7934548a0",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "fc613a6c1f40cee4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Nyimaks bang, saya sering dpt WA dari Blast & pinjaman Reminder terus. Sudah galbay 4bln di spinjam",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9b8e7c85d4fda770",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "e7a4b710070c968e"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "idnfinancials.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Gagal bayar pinjol naik 2 kali lipat, utang tembus Rp106,16 triliun - IDNFinancials",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b9fb4b8ec706eb37",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "b2a740907c82e917"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "wartaekonomi.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Gagal Bayar Pinjol Makin Menjamur, Kredit Macet Masyarakat Tembus Level Mengkhawatirkan - Warta Ekonomi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bf685a04225b2380",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "650625fede31be9c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "20.detik.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Video Data OJK: Utang Pinjol RI Rp 106 T, yang Gagal Bayar Naik 2 Kali Lipat - 20detik",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e0f980fbe1408c64",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "fce90adeaf9c01ae"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir bang dari grup 1 dan 4. Bang mau nanya klo galbay duo oren masih aman gak utk wilayah Jogja? Teman² saya masing2 d",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ff3c3515db6bd8ab",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "dd0700d3c1b5c1ce",
            "818aee0378353a7d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 2,
          "domains": [
            "centralbatam.co.id",
            "limapagi.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Catat Gagal Bayar Pinjol Naik Jadi 5,93 Persen - Limapagi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-015ac76c1eebbf94",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "794323ff3e6c6e75"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "lampung.tribunnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Niat Tutup Akun Kredivo, Mahasiswi di Lampung Justru Terlilit Utang Rp17,7 Juta - Tribunlampung.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0472404ee7fcc3f5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "707855df706b0bc2"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cwibc.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Mencatat 94 Pinjol Resmi hingga Desember 2026 - cwibc.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-04de4e09a4f17f11",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "67d519b6622ec515"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cwibc.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredivo Dorong Kontribusi Rp33 Triliun terhadap PDB Indonesia - cwibc.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-08166e090b8621db",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9fd6b46f3406d977"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir cocomeong",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0b2ac61df7ca9edd",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "4c81171462d65ff3"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "limapagi.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Mencatat 94 Pinjol Resmi hingga Desember 2026 - Limapagi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0dc26318a4a86e8d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "fc4ffafb45c876f3"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "limapagi.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredivo Dorong Kontribusi UMKM ke PDB Indonesia Rp33 Triliun - Limapagi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-13ea92bfb4f026b3",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ebbc9bc1bcfc2f34"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "kepin",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-16b37b8b275377c3",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "38011575e801584b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Area Kalteng bagaimna kak",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-16ce955006e62757",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "e2939f43fd718e87"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Cara Mudah Cek NIK KTP Dipakai Orang Buat Pinjol Tanpa Izin, Waspada! - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-182c3d98a4ad6a64",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "657f0ffa5fb921f4"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "metrotvnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Literasi Keuangan Bantu Masyarakat Lebih Bijak Manfaatkan Layanan Digital - MetroTVNews.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-192307440314df20",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "597c86aeff5f3878"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Assalamualaikum Coco",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-194e1b68e2d390e9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "d5dde41432703652",
            "acdb1cce5322e25b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 2,
          "domains": [
            "mediaindonesia.com",
            "nasional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Korban Pinjol Mengadu ke DPR, Cucun Ahmad Janji Tindak Lanjuti Aspirasi - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1b66e5cb87ad1a68",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "ffee6c15f86c7538"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnnindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Utang dan Kredit Macet Tinggi, Tutup Industri Pinjol Bisa Jadi Solusi? - CNN Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1b6737f323a0dc39",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "4c25c3b50ff491a3"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "id.tradingview.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pembiayaan Digital Punya Peran Penting Ini bagi Pelaku UMKM - TradingView",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1c2029c33eb581ee",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "0e4aef38b777637a"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "radarlombok.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pengaduan Konsumen Jasa Keuangan di OJK NTB Didominasi Pinjaman Online - Radar Lombok",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1d2ad7266a7d5d53",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4f3513edc7c9c28c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "mauu dong bg",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1da629bc6fd84114",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f2401ec11def9179"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "suarapembaharuan.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Libatkan PTPN II dan Citraland, Usut Tuntas Penjualan Aset yang Rugikan Negara Ratusan Triliun Rupiah - Suara Pembaharuan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1dc5598603813e6c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "5eda935275ef9fe8"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "marinews.mahkamahagung.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "MA-OJK Perkuat Kapasitas Hakim Hadapi Sengketa Keuangan Digital - Mahkamah Agung",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1ea6c8c2e9584cba",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "045270ffef1856fc"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "news.detik.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "PKB Usul Moratorium Pinjol Legal dan Ilegal, Dorong Revisi UU P2SK - detikNews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-212ad98f332d0e13",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "042254616c455a51"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "hutang haruslah dibayar sekiranya jika tidak dibayar ia harus dibayar sama dengan darah lagi lagi hutang sama ah long da",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-21569989ad9f0b1b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f5804b9f4e2e28f5"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "news.fin.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "PKB Desak Pinjol Dihentikan Total, Pemerintah Diminta Siapkan Skema Pembiayaan Pengganti - news.fin.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-22b48ddb790efb0c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "e62df9f7e08ee083"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "law-justice.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pemerintah Siapkan Langkah Konkret untuk Hentikan Pinjol - law-justice.co",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-233765d2c1a99ed8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "9e170e01477150b6"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "investortrust.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kontribusi Kredivo ke PDB Diklaim Tembus Rp 33 Triliun, UMKM Jadi Penopang - InvestorTrust",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-25e93edf015328de",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "2e37b49cf6230037"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "indoposco.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Korban Pinjol Terus Bermunculan, Pimpinan DPR Minta OJK Setop Izin Baru - indoposco.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2638778618612579",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "dc6a9b42c9e7af74"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Assalamualaikum bg saya mau lah buat biyaya anak sekolah bg",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-26f4b0680cdcc05d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "35cb931f725f62cc"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pinjol Mudah Cair 2026 ke DANA - Cara Pinjam Uang Di Dana Langsung Cair",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2767eeb4113baa23",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "1e320e1e9d10cd9a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Gw dh sering liat konten Abang ini akhirnya pasti plot twist \nMenurut gw mbak desi, soal ny dia bilang bayar lewat dia b",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-277fb3cc6ab46e9b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "46ccc4af0d4c80fa"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang belum ada kerjaa mau duit bandg",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-278aa93214050283",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "24fea9d8d847c457"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kumparan.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Wakil Ketua DPR Cucun Pasang Badan Perjuangkan Aduan Korban Pinjol - kumparan.com - Kumparan.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-27fc8f792d50dc41",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8d239dbbc3165b60"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang blas dan para DC neror kontak darurat yg AQ cantumkan .. gimana caranya biar mereka GK neror ke kond",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2a2147fa9969e795",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4e461687bdfecae3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang maaf mau nanya aku gk pernah telat bayar tpi knapa pas mau nyairin lgi duit malah di tolak di suruh nunggu 1 bln",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2a4168ee1f8c3086",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ae16e0aae92054bd"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "bismillah KA buat bayar kosan amin🙏🏻",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2a4bf72c42360a9f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f2fde955cec3162a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kang ada pundi dan ada kami ada FC atau DC nya gak ya????? sudah satu bulan gencar nagih kirim e somasi terus katanya ma",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2c61462d1a7adb61",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "c308fa9fcc88c81e"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "mui.or.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "MUI Dorong ZIS Putus Rantai Kemiskinan Pemicu Jeratan Pinjol | MUI - Majelis Ulama Indonesia - MUI - Majelis Ulama Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2cc0634e83b0326a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d351649621996d79"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "NEKAT GADAI HP DEMI TEBUS PINJOL!😱",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2cd5f376dd686eb5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "cf3ed4ac9c83639a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir Coco",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-302c06051f197962",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "56f84e215c2fc819"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Saya bg buat biaya kuliah",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-311fa3f2ad12b88e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "406c0d82b05b874c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sukses selalu",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-314c9187b1aa3e93",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a964897204a886d4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kontak Darurat: yang mengangkat telepon penagih sudah dikubur setahun | Cerita Horor Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-316e4d3ebadf8487",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ad039f93cfc64069"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mariiiiiiiiiiiiiiiiiiiiiiii makannnnnnnnnnnnnnnn🎉🎉",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3233fb5d362ea050",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "66660362cda243f2"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "info cianjur shope ada fc nya ga kang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-33c849e2f7ee31dd",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0accf16e719f3fb4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kevin tuh",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-346214c6737771c7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7918ce81601f4c0a"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "technologue.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Cek NIK Pinjol Lewat SLIK OJK untuk Lindungi Data Pribadi - Technologue ID",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-34ad7cabea660e9e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "e2479f9e9cfdc7da"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "akurat.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OK Bank Buka Jalur Loan Channeling ke Easycash, AI dan Big Data Jadi Andalan - Akurat.co",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-34af0578cb5df261",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "bcda69cf77dcea3c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "katadata.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "AFPI Catat 35.917 Debt Collector Tersertifikasi, Penagihan Pindar Tetap Disorot - Katadata.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-34c7030823c5a8d9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "a02875abac5d9570"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "ekbis.harianjogja.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Utang Tembus Rp106 Triliun, PKB Usul Penghentian Permanen Pinjol - Harianjogja.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-355c596fe5ada271",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "b12ef4cb437ea1b6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "di cek gimana hp nya udah di gadai, yah just content",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3b221f049ce9c2c8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "d065695a18dd750d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "limapagi.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Catat Pembiayaan Pinjol Rp 106,16 Triliun pada Oktober 2026 - Limapagi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3b40434dc8859bf9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f0f0051a2aeec474"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "feedberry.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredivo: Rp33 Triliun ke PDB, 96,9% Peminjam Usaha Mikro - https://feedberry.com/",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3cd1acbeb8333fc7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "0282a1d9b8798054"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "id.tradingview.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Terima 110.345 Pengaduan Konsumen Jasa Keuangan hingga November, Mayoritas Pinjol - TradingView",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3e2985c45a0eefeb",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "e2ce93cd2185126a"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "katakini.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "PKB Desak Penghentian Permanen Pinjol Konsumtif - katakini.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3e85054ebba0a59e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "20a8fb2d345f383c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "lampost.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Minta Akun Pinjaman Instan Dihapus, Mahasiswa di Metro Malah Ditagih Rp17,7 Juta - Lampost.co",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3f182980d26ca8e6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "100c0908b8a2834d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "jurnalgaya.pikiran-rakyat.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Utang Pinjol Tembus Rp106 Triliun, OJK Ungkap Data Multifinance dan PayLater - Jurnal Gaya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3f93bdbdca88d4c2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "4b19700658f3c227"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "valoranews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pemko Padang Raih Penghargaan Peduli Penyiaran dari KPID Sumbar - ValoraNews.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-43a3b32763d6b166",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "3a03fc1b8a79423a"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "money.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Easycash dan OK Bank Kerja Sama Loan Channeling, Salurkan Pembiayaan Digital - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4797f5891cf48fce",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d793bb5a8292bd0c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kata Pinjol: Tuyulku Disewa Jadi Penagih Utang Satu Desa  #animasi #shorts",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4839eeec6351c6d6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "4db90b387b9b1055"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "metrotvnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Cek Sebelum Meminjam, Ini Daftar 94 Pinjol Resmi OJK Desember 2026 - MetroTVNews.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5063afb84124825d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ca038930af435fb3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "makasih bang tutor nya semoga rezekinya lancar selalu, amin🤲🏻",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-50d4b27aec72c3e8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "5e23d381abc1bca2"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tvbangsa.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Investasi Industri RI Didominasi SDA, Menperin Ungkap Tantangan Besar Hilirisasi - tvbangsa.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5300f8f99828e9ae",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "5f3c9e13bf2e149c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "news.republika.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kang Cucun Terima Aduan Korban Pinjol, DPR Siap Kawal Aspirasi - republika.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-53fe18e2c977bc2c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7abd4867609df34d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnnindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kecam Praktik Bisnis Lintah Darat, PKB Desak Pemerintah Setop Pinjol - CNN Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-54899fa723e0e01d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "8f3d45f9d5387210"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "beritajejaring.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Catat Kredit Macet Pinjol Naik Jadi 5,93 Persen - BeritaJejaring.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-55d018024c38d82f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "388ac038de425791"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "5 Modus Tipu-Tipu 'Kekinian', Loker Palsu hingga Incar Limit Paylater - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5656a74e10e73b74",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f659b93778289ef2"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "konteks.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Sempat Beroperasi di Vila Kuta Utara, Dua WN Singapura Sindikat Lintah Darat Diserahkan ke Negaranya - Konteks.co.id - Konteks.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-57d52eb053718611",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a73ccce3dccaf8aa"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mba Sinta kaya nya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-58f224f063c0dba3",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "13561cc82ca779c2"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Buset udh dikutuk jadi ayam nih",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5a668bb320651744",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "bc9a5410b1687169"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Takut sama DC 😅",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5fd1bb7333a9dd3b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "fd1d0efc3aab8d36"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "finance.detik.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Jurus Pindar Perluas Inklusi Keuangan di RI - detikFinance",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-649d210254e4e602",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "dbfc5e2cd4c1242e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "NEKAT HUTANG PINJOL PAKAI KTP ORANG TUA DEMI GENGSI | ANIMASI AZAB",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-65a72331d30bb7aa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "e29b456fb00c698e"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "money.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Foto : Jangan Asal Pinjam, Ini Daftar 94 Pinjol Resmi OJK Desember 2026 Halaman 1 - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-67a624eeb2ea1d95",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "1238d257221f8bd1"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "assalamualaikum bang mau nanya, saya udh 3 bulan telat bayar spinjam total 1,5jt an trus udh dapat surat petugas penagih",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6811a5966d1f8e0d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "57313953dda562ea"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "aseeek  bgus ni cerita ny ❤❤❤❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6a4e1019ee44f8ca",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3e49b56f13ae32dd"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang saya kan sebelumny punya pinjaman di spinjam sama spaylater, tapi yang di spinjam udah lunas sisa yang dispaylatter",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6b0f7e98b3ff9304",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f5fd32c3fef7bf1d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "news.detik.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Misbakhun: Pinjol Resmi Bayar Pajak dan Serap Tenaga Kerja, Jangan Dihukum - detikNews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6bec1e451658f711",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "72e09111c1c137ac"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Aku dulu kurir paket, dijadikan kontak darurat oleh customor .. hutang Pinjol 5jt , di pinjaman apa saya lupa dan saya d",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6d26aae959d77f02",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "c083a44b3ff71a78"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "radarsurabayabisnis.jawapos.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Cak Imin Desak Pinjol Legal dan Ilegal Dihentikan, Utang Tembus Rp106 Triliun - Radar Surabaya Bisnis",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6f7db61802aced7f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "731d8786fbab20da"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pengumuman! Burung Trulek Jawa Dinyatakan Punah, 87 Tahun Tak Terlihat - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-70bc17104ff7b29f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4ff1fc02acd0fe31",
            "9066b42e4803a73d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir kak coco❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7194c06404987b0b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "96c57dfcaee4579f",
            "01b5c8bfb3e541fb"
          ],
          "socialItemIds": [],
          "independentSourceCount": 2,
          "domains": [
            "investor.id",
            "mediaasuransinews.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Easycash dan OK Bank Jalin Kerja Sama Loan Channeling - Media Asuransi News",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-756bbeb5f85f5fd3",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2911005a92956ca5"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Si adam mirip temen gw cok slot + pinjol = gantung diri",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-75c4851a52f32bce",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "3d483885ea1d70db"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "metrotvnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Agar Tidak Salah Pilih, Kenali Aturan Pinjaman Daring Resmi OJK - MetroTVNews.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-768aa87fb5c855b0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "0877c898d48c27c8"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "inilah.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Penghentian Pinjol Diusulkan PKB: Alasan, Skema, dan Alternatifnya - Inilah.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-782fd06ec54b2bdf",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4bc0c95f825c0a3a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "ko pas di enter gak keluar ke gitu",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7a93135ae5f485cc",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "fba7f99e6c6c3ebe"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Dorong Evaluasi Industri Pinjol, Wakil Ketua DPR Cucun: Korban Terjerat lewat Aplikasi Berizin - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7b917f679d49b06d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "cc18b4181d2b9abe"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Desi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7d0893c2b7cf1ad0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "83f48cd653bcb395"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "integritasnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Wakil Ketua DPR RI akan Datangi OJK, Komdigi, dan Polri Bahas Pinjol - Integritas News",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7da204227b8689bb",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4ea01c863d979a57",
            "908c429dd53d9656"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir selalu Coco ❤️",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-803d4e567c08478d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "bea0057d0014ac15"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "money.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Resmi OJK Desember 2026, Ini Daftar Lengkapnya - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-81416279b7dc1d5c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "43afa75d96eccea4"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "mediaasuransinews.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredivo Catat 96,9% Peminjam Berasal dari Usaha Mikro - Media Asuransi News",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-81bcc464da76378a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "dcfea76c0337ea25"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Saya buat bayar sekolah anak bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8926ccb51aa7d7b4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8103f959c83c0551"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "bismillah, mau buat nambahin berobat bang lagi di perantauan gapunya siapa siapa😊",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-89b1875cd2b61282",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "6b3ba276b10caaa9"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "antaranews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Fraksi PKB DPR minta penghentian total penyelenggaraan pinjol - ANTARA News",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8afea3d647e4c0c9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "61666a39b4c5f17a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Semoga dapet amin",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8c2dbb75e22c5645",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "4e827390479d692c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnnindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Menko Imin: Pemerintah Siapkan Langkah Konkret Setop Pinjol - CNN Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8c6b0adba54cdc59",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a217715a42d6ba4f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ih 😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8d15bc07b8355f15",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "1d5cebc7ff65f3f7"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Buset ngeri juga ia kalau orang tuanya marah abis bisa stroke nih udah gitu muka si karakter tua amat curigaan Mulu oran",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8ea20b66c53b9960",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "3c6863b7c13a3e73"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "rri.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Belanja Sekarang, Bayar Belakangan, Waspadai Jebakan Paylater - RRI.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8f33a415117de48b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "835f3ff5b7200bea"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau dapat daget Rp300.000 juga seperti 10 nama pemenang di video?\r\nSebutkan alasan mau saldo dana disini, Nanti saya kas",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8f8970946d59a670",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4117394dc222bf91"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau saya bang buat beli beras buat makan keluarga ini juga baru kena musibah kecelakaan montor rusak parah masih di beng",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-901405a7863f8560",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "9e32459f2f2de259"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "thestance.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Utang Pinjol Masyarakat Tembus Rp106,48 Triliun, Wacana Penghapusan Pinjol Mengemuka - TheStance",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-92088ac1d3545f9c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "af06a096a387274b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "lampung.idntimes.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Sales Leasing di Metro Bobol Akun Nasabah hingga Rp17,7 Juta - IDN Times Lampung",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-96ff2e85e7e64fcf",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "ff6391a2f64e8f09"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "youngster.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Penerima Pinjaman Kredivo 96,9% Berasal dari Segmen Usaha Mikro - youngster.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9830cb33e29b0095",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "4f52c6968793fabc"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cwibc.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Catat 94 Pinjol Resmi Berizin hingga Desember 2026 - cwibc.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9b8c60557aa4c49d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7f2a9116f9d264a1"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "parahhhh, heyyy in real life justru temen2 w yg pada iphone w mah android🤣🤣🤣🤣 malah w yg ketinggalan jaman HP nya..",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9c28f8023a3a7cc4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f43c6e00f52da0b3"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "PKB Desak Moratorium Pinjol hingga Dorong Revisi UU P2SK - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9d8599f3331c3e06",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "311c45b87f7e12e7"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang q dapat wa dari pinjol uatas katanya mau ada kunjungan kolektor ke rumah apakah ada kolektor di area Pati Jawa teng",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9eb624ff6b094e00",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "1aa58ffa221dc8b5"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "nomor bapakku di pakai jd kontak darurat pinjol sama temen smp nya, waktu itu hampir setiap hari bapakku di telpon terus",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a1d6faaf2bf2b91c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "2eae4e12fd6268e0"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "idntimes.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Mengenal Skema Pendanaan di Balik Layanan Pinjaman Online - IDN Times",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a20614b5827be25d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "e1e4a789d73c6008"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "limapagi.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Mencatat 94 Pinjol Resmi Berizin hingga Desember 2026 - Limapagi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a27d5083a363054c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "499a80ca0c240ec4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Subang ada DC lapangan shoppe bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a664826aa1a054f6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "5f63503b807951bc"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Bisa Online! Begini Cara Cek KTP Dipakai Utang Pinjol atau Tidak - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a6cf0b55ee37bc72",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "1c33983d4afd0d74"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "fraksigolkar.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Misbakhun Ajak Masyarakat Bedakan Pinjol Legal dan Ilegal, Tekankan Pentingnya Literasi Keuangan Digital - Fraksi Partai Golkar",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a82f47ea089ef33d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "cddfd319904df87d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "jateng.tribunnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredit Macet Pinjol Makin Tinggi - Tribunjateng.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a95db7f2b60cace0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "aea6a739b5b76bd1"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir.. Hari ini blast gk ada wa kmren doang rme smpe malam..",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b0f9a28fd6fbea42",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "c0fe0f4d2ec8ace8"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "beritajejaring.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Mencatat 94 Pinjol Resmi hingga Desember 2026 - BeritaJejaring.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b1e36fddb1af79ce",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f630fd26b6ed69d2"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang kenapa dana kilatnya saya ga ada padahal dana cicil sering di gunakan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b24d534a605e3489",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "d1953eb0d1bda793"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "beritajejaring.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Ekonom Piter Abdullah Tolak Wacana Penutupan Industri Pindar - BeritaJejaring.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b417c1b9f0410a0b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f68196e46b474460"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillahirrahmanirrahim semoga ada rezeki nya .",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bc8a9adb3962f1dd",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "bbe1ea2f22934a85"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Seru banget❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bdcb64ecf909cb82",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8223eef20e8c3dbe"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Dia cek pakai apa bukan fon satu satunya di gadai mencurigakan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bfd66e617475e545",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "10a6b8653b4cd091"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Saya kenapa ngga bisa",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c4d20561b72f6a8b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "d6c61b1e4dec0b53"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infobanknews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pengguna Paylater Wajib Berusia 18 Tahun dan Bergaji Rp3 Juta, Ini Kata Kredivo - Infobanknews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c60e9df380835e41",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "b2094118da98aace"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "insight.kontan.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Perbankan Tetap Aktif Menggandeng Pindar Meski Risiko Kreditnya Melebar - KONTAN",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c6479f0eff4d373f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "bbfd007d0aa513b0"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ko saya sih GX ada dana instan dana cicil ada dana kilat malah GX ada padahal sering di upgrade",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cb79ad8faed3577c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "490d0a83cc73cac7"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ini nih sama seperti kayak azab fomo",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cc7021f147fb147a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "78dc76d8f4f5790b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "web.pentas.tv"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Utang Pinjol dan Multi-finance Makin Menggunung, OJK Ungkap Angkanya - Pentas TV",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ccc806bd3ee10a66",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "1347e5bfd189f74f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mas saya butu buat cari kerjaan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cde44686b6677159",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "de95153275116bd0"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Salamat siang, superbank, akulaku, kredit pintar, spay di purworejo ada fc kah bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cf2c7ae976299fcb",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6d84bebe53959a65"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kalo orang yang minjam kek gini udah meninggal tuh utangnya jadi lunas atau tetep ditagih ke nomor darurat yang dicantum",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cf9f0c24a63934ab",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f228292b3421e79c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sindikat keknya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d0e575de0b4c727a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "6138981dce979d27"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "manado.antaranews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pindar Easycash perkuat literasi keuangan Mahasiswa-UMKM di Manado - ANTARA News Manado",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d219f5e4b05022b9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "00b9e4e1b3993094"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "money.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Wacana DPR Tutup Pindar, Ekonom Ingatkan Risiko PHK dan Akses Pinjaman - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d3fd683c4ef4d9e1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "6aac6d14b7a5a996"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnnindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Legal Menjerat, Cucun Minta OJK Evaluasi Aturan dan Penagihan - CNN Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d72c4a601e811554",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "dbdd5ef6d0a01602"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "lampung.suara.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Bajak Akun Pelanggan untuk Belanja Shopee, Sales Kredivo di Metro Ditangkap - Suaralampung.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d76d3ef651644d38",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "e4a142def2e7445b",
            "084d1fb33d5ca63a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir 😊",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d7c0d1c993c73ac7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "c6d62f53d2647f9b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "keuangan.kontan.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Perbankan Genjot Kredit lewat Loan Channeling Pindar, Kualitas Aset Tetap Dijaga - kontan.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d88b9fe671cd15f9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "d4810a7d37b9a8e7"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "mediafakta.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredit Macet Pinjol Tembus 5,93 Persen, OJK Batasi Kegiatan Usaha - Media Fakta",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d9314e6f1bb3d3a3",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "b2f5c73aeb040bdf"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "suara.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Riset: Pembiayaan Kredivo Sumbang Kontribusi Ekonomi Rp 33 T ke PDB RI 2025 - Suara.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-db8f60f6c5c0c1fa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7f7635ba56c7344b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Lebih angker dibanding azab anak durhaka gaya anak sultan padahal orang tua kelimpungan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-de21885080896573",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "00933dfe51c28340"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "investortrust.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredivo Klaim Pelemahan Daya Beli Tak Berdampak pada Pembiayaan, NPF Masih Aman - InvestorTrust",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-de439493e07c72e1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9c216f3c23f5636d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadirr kak coco meong!! 🫶",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e14e3268c59febe8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "839977de88dd9389"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "money.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Foto : Pinjol Resmi OJK Desember 2026, Ini Daftar Lengkapnya Halaman 2 - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e19e15a11cf77aad",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "85037942c2be2448"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "manado.tribunnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Tim AFTECH Silaturahmi ke Kantor Tribun Manado - Tribunmanado.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e2cbf51f8eec7fe0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "5caf6ace0ad1f26e"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "peradaban.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Easycash Gandeng OK Bank Perkuat Pendanaan Digital - Peradaban.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e33d171e294284c8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "be84b6275482b05d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "integritasnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Tak Hanya Ilegal, Ketua MUI Soroti Pinjol Legal yang Memberatkan Masyarakat - Integritas News",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e369cf9452d95a85",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "820d44532f41aab1"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "industry.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Easycash Gandeng OK Bank, Perkuat Pendanaan Pindar - Industry.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e686cc53834f1285",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "bf8036d777ef9433"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Love coco meong",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e68ee846ac1b7295",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "5a8c0f908d492e35"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mbah Nggak Punya HP, Kok Ditagih Pinjol? | Misteri RT 07 Kasus 4 Ep 1 | elevenlabs.io",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e74bf374115f499f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "3f197589944ceadd"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "surabaya.tribunnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "UMKM Jatim Masuk Tiga Besar Nasional Pemanfaat Kredit Digital Kredivo - Surya.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e99ff2088ba8a6a2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "99200dbb468dec1f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kevin sih",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ebb42a1b53fc0487",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "423fe6b91aefb9dd"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "ngawi.pikiran-rakyat.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "7 Cara Menghapus Data Pribadi di Aplikasi Pinjol, Simak Langkah-langkahnya - Jurnal Ngawi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ec4d39584acee969",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "3f2e2716844987c9"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "lensahukum.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "PKB Dorong Moratorium Pinjol dan Batasi Bunga Pinjaman - Lensa Hukum",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ecf586470538b072",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "472a6c22cd29d824"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "ekonomi.republika.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Wakil Ketua DPR Cucun: Korban Pinjol Terjerat Lewat Aplikasi Berizin - republika.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ed872ccb622a56f5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "92f976e398d32113"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "jawapos.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Bidik Pendanaan untuk Masyarakat yang Belum Tersentuh Bank - Jawa Pos",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-edc7d2b32a5bce08",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "19870f32e44bacb9"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "mediaindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Skema Channeling Jadi Strategi Baru Penyaluran Kredit - Media Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f1c8e7a256c925ee",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "469cf6d79b211def"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kupastuntas.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Bobol Akun Kredivo Pelanggan, Sales Marketing di Metro Jadi Tersangka - Kupas Tuntas",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f1cd27c723c114e2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7e2b94133ef36815"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "suaralandak.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredivo Sumbang Rp 33 Triliun terhadap PDB Indonesia pada 2025 - www.suaralandak.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f304f8a66d1fa397",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "cb51a31ecf2d2a83"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "keuangan.kontan.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pembiayaan Paylater Melambat, Industri Multifinance Mulai Lebih Selektif - kontan.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f8e75841bcd56131",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "c2def0ce393731c0"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Ungkap 14 Leasing & Pinjol Belum Penuhi Modal Minimum - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-fd0cff33c7c15274",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "657e9035fed282d8"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "mui.or.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Soroti Tingginya Pinjol, Ketua MUI Dorong OJK Perkuat Perlindungan Hukum | MUI - Majelis Ulama Indonesia - MUI - Majelis Ulama Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-fddfaae607128013",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "80d85cc7e9b30abb"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "regional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Sales Pinjol di Metro Lampung Salahgunakan Akun Konsumen, Korban Kaget Ditagih Rp 17,7 Juta - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-fe371af13d3ecf43",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "cb2fa081c7a967c2"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "imcnews.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Terima 40.965 Pengaduan Aktivitas Keuangan Ilegal, Investasi Bodong dan Pinjol Mendominasi - imcnews.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-fe862a8ed3073185",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "2a4d7a091453f21c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tek.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kontribusi Kredivo ke PDB Tembus Rp33 Triliun, Kredit Digital Dorong UMKM Naik Kelas - Tek.ID",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ffdc4f950f9e54a3",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "3ef94c57dd60142f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "limapagi.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Easycash Gandeng OK Bank Perluas Penyaluran Pinjaman Digital - Limapagi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-27eb86ed09832f92",
          "eventType": "industry_update",
          "severity": 0.18,
          "articleIds": [
            "027be1921744e5cf"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infobanknews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredivo Klaim Transaksi BNPL Tetap Tumbuh di Tengah Perlambatan Industri - Infobanknews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a010b69c182a4346",
          "eventType": "industry_update",
          "severity": 0.18,
          "articleIds": [
            "3be69afd7bd9ea4c",
            "c28c64f5d5798a88"
          ],
          "socialItemIds": [],
          "independentSourceCount": 2,
          "domains": [
            "id.tradingview.com",
            "keuangan.kontan.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredivo Perluas Akses Kredit Digital untuk Dorong Pertumbuhan UMKM - TradingView",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-af39642a061540e7",
          "eventType": "industry_update",
          "severity": 0.18,
          "articleIds": [
            "331942b2a05080ad"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "fortuneidn.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pembiayaan Paylater Kredivo Tumbuh Double Digit, Pacu Segmen Mikro - FORTUNE Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        }
      ],
      "articleIds": [
        "92f976e398d32113",
        "469cf6d79b211def",
        "5caf6ace0ad1f26e",
        "3ef94c57dd60142f",
        "96c57dfcaee4579f",
        "01b5c8bfb3e541fb",
        "3a03fc1b8a79423a",
        "fd1d0efc3aab8d36",
        "794323ff3e6c6e75",
        "c6d62f53d2647f9b",
        "af06a096a387274b",
        "dbdd5ef6d0a01602",
        "820d44532f41aab1",
        "6b3ba276b10caaa9",
        "b2a740907c82e917",
        "175f5197b2147baa",
        "5f3c9e13bf2e149c",
        "936427b899d2d950",
        "d5dde41432703652",
        "43afa75d96eccea4",
        "00933dfe51c28340",
        "027be1921744e5cf",
        "7e2b94133ef36815",
        "20a8fb2d345f383c",
        "dd0700d3c1b5c1ce",
        "818aee0378353a7d",
        "c2def0ce393731c0",
        "bad3df3e0326f88c",
        "e2479f9e9cfdc7da",
        "f43c6e00f52da0b3",
        "e2ce93cd2185126a",
        "f5804b9f4e2e28f5",
        "3f2e2716844987c9",
        "7a6a725563520b61",
        "045270ffef1856fc",
        "331942b2a05080ad",
        "4b19700658f3c227",
        "d6c61b1e4dec0b53",
        "0877c898d48c27c8",
        "731d8786fbab20da",
        "b2f5c73aeb040bdf",
        "80d85cc7e9b30abb",
        "f659b93778289ef2",
        "19870f32e44bacb9",
        "85037942c2be2448",
        "a02875abac5d9570",
        "24fea9d8d847c457",
        "83f48cd653bcb395",
        "e29b456fb00c698e",
        "839977de88dd9389",
        "0010fb6663e22a5d",
        "7abd4867609df34d",
        "9e170e01477150b6",
        "acdb1cce5322e25b",
        "b049b01fb719169b",
        "409b8e20e054440b",
        "2eae4e12fd6268e0",
        "f5fd32c3fef7bf1d",
        "4f52c6968793fabc",
        "d065695a18dd750d",
        "e1e4a789d73c6008",
        "0282a1d9b8798054",
        "cb2fa081c7a967c2",
        "ff6391a2f64e8f09",
        "b2094118da98aace",
        "69f0d56ab9e0af11",
        "bea0057d0014ac15",
        "157cd02b8faee389",
        "97cd7c8c1f605890",
        "657e9035fed282d8",
        "be84b6275482b05d",
        "c5171bde9d338538",
        "78dc76d8f4f5790b",
        "ffee6c15f86c7538",
        "650625fede31be9c",
        "3d483885ea1d70db",
        "63437764316ba16b",
        "c083a44b3ff71a78",
        "4db90b387b9b1055",
        "112b493c6077e7c3",
        "e7a4b710070c968e",
        "721fc540335d2263",
        "5e23d381abc1bca2",
        "d4810a7d37b9a8e7",
        "67d519b6622ec515",
        "fc4ffafb45c876f3",
        "3be69afd7bd9ea4c",
        "c28c64f5d5798a88",
        "f0f0051a2aeec474",
        "f2401ec11def9179",
        "657f0ffa5fb921f4",
        "c308fa9fcc88c81e",
        "4e827390479d692c",
        "1c33983d4afd0d74",
        "8f3d45f9d5387210",
        "c0fe0f4d2ec8ace8",
        "707855df706b0bc2",
        "e62df9f7e08ee083",
        "2d29e3bf789e44a3",
        "3f197589944ceadd",
        "100c0908b8a2834d",
        "423fe6b91aefb9dd",
        "bcda69cf77dcea3c",
        "3c6863b7c13a3e73",
        "e2939f43fd718e87",
        "d1953eb0d1bda793",
        "921d3ea06eebe286",
        "2a4d7a091453f21c",
        "cddfd319904df87d",
        "5eda935275ef9fe8",
        "4c81171462d65ff3",
        "4c25c3b50ff491a3",
        "6138981dce979d27",
        "bfef77de19a908cf",
        "b0798cbbd1888e8b",
        "9e32459f2f2de259",
        "00b9e4e1b3993094",
        "388ac038de425791",
        "5f63503b807951bc",
        "7918ce81601f4c0a",
        "cd3d54dd22e3d533",
        "976423abfe69b475",
        "1687196fd8704c53",
        "48948ac981cd1283",
        "c9037cc6f3c1acb1",
        "752b508efebf277c",
        "fba7f99e6c6c3ebe",
        "3320317f8e402099",
        "cc87d5970e59bdb6",
        "2e37b49cf6230037",
        "d7b1ed7ac75b25f0",
        "fec5ef97ed62180c",
        "d950af79f2fb3fcc",
        "cb51a31ecf2d2a83",
        "0e4aef38b777637a",
        "2ff93f606c3a5950",
        "6aac6d14b7a5a996",
        "472a6c22cd29d824"
      ],
      "socialItemIds": [
        "bbe1ea2f22934a85",
        "72e09111c1c137ac",
        "38011575e801584b",
        "4e461687bdfecae3",
        "311c45b87f7e12e7",
        "f68196e46b474460",
        "fce90adeaf9c01ae",
        "aea6a739b5b76bd1",
        "e5b5256474fcaf55",
        "6d84bebe53959a65",
        "f2fde955cec3162a",
        "a964897204a886d4",
        "835f3ff5b7200bea",
        "35cb931f725f62cc",
        "de95153275116bd0",
        "406c0d82b05b874c",
        "6695dfd5f080032c",
        "66660362cda243f2",
        "ca038930af435fb3",
        "1aa58ffa221dc8b5",
        "dc6a9b42c9e7af74",
        "46ccc4af0d4c80fa",
        "8d239dbbc3165b60",
        "f630fd26b6ed69d2",
        "3e49b56f13ae32dd",
        "2a68b503e00c013e",
        "35b15cebb931c284",
        "1e320e1e9d10cd9a",
        "5748f73661756d80",
        "99200dbb468dec1f",
        "0accf16e719f3fb4",
        "bbfd007d0aa513b0",
        "1347e5bfd189f74f",
        "4117394dc222bf91",
        "5a8c0f908d492e35",
        "fc613a6c1f40cee4",
        "4def0f0ccde2688e",
        "dcfea76c0337ea25",
        "2911005a92956ca5",
        "3fe663babc8e2a24",
        "ebbc9bc1bcfc2f34",
        "cac989a8abe653a2",
        "196a68500e76578e",
        "cc18b4181d2b9abe",
        "8223eef20e8c3dbe",
        "4ff1fc02acd0fe31",
        "4ea01c863d979a57",
        "a217715a42d6ba4f",
        "d351649621996d79",
        "dbfc5e2cd4c1242e",
        "61666a39b4c5f17a",
        "f228292b3421e79c",
        "499a80ca0c240ec4",
        "57313953dda562ea",
        "ae16e0aae92054bd",
        "8103f959c83c0551",
        "b12ef4cb437ea1b6",
        "4f3513edc7c9c28c",
        "597c86aeff5f3878",
        "1d5cebc7ff65f3f7",
        "13561cc82ca779c2",
        "cf3ed4ac9c83639a",
        "9fd6b46f3406d977",
        "9066b42e4803a73d",
        "908c429dd53d9656",
        "e4a142def2e7445b",
        "9c216f3c23f5636d",
        "490d0a83cc73cac7",
        "d793bb5a8292bd0c",
        "7f7635ba56c7344b",
        "bf8036d777ef9433",
        "a73ccce3dccaf8aa",
        "10a6b8653b4cd091",
        "bc9a5410b1687169",
        "084d1fb33d5ca63a",
        "7f2a9116f9d264a1",
        "ad039f93cfc64069",
        "56f84e215c2fc819",
        "1238d257221f8bd1",
        "042254616c455a51",
        "4bc0c95f825c0a3a"
      ],
      "_newsVolumeRaw": 138,
      "_socialVolumeRaw": 120.8
    },
    {
      "weekStart": "2026-12-14",
      "weekEnd": "2026-12-20",
      "fearIndex": 63.7,
      "dataStatus": "complete",
      "availableFormulaWeight": 1.0,
      "engines": {
        "news": {
          "score": 56.8,
          "volume": 56.1,
          "negativity": 57.5,
          "itemCount": 165,
          "negativeShare": 18.9,
          "uniqueSources": 88
        },
        "social": {
          "score": 61.0,
          "volume": 68.3,
          "negativity": 53.7,
          "itemCount": 223,
          "negativeShare": 20.6,
          "platformCount": 1,
          "engagementUnits": 349.2
        }
      },
      "components": {
        "newsVolume": 56.1,
        "newsTone": 57.5,
        "socialVolume": 68.3,
        "socialNegativity": 53.7,
        "severeEvent": 92.0
      },
      "articleCount": 165,
      "socialPostCount": 223,
      "uniqueSourceCount": 88,
      "socialPlatformCount": 1,
      "negativeArticleShare": 18.9,
      "negativeSocialShare": 20.6,
      "confidence": 0.725,
      "coverage": {
        "successfulChannels": [
          "google_news",
          "media_rss",
          "google_trends",
          "youtube"
        ],
        "expectedChannels": [
          "google_news",
          "media_rss",
          "gdelt",
          "google_trends",
          "kaskus",
          "youtube",
          "reddit",
          "x"
        ],
        "newsChannels": 2,
        "socialChannels": 2
      },
      "volumeNotes": {
        "news": "Pilot week-on-week ratio: 1.19x; 3/8 baseline weeks.",
        "social": "Pilot week-on-week ratio: 2.88x; 3/8 baseline weeks."
      },
      "alert": {
        "level": "amber",
        "active": [
          {
            "id": "auto-689539b769b563e1",
            "eventType": "consumer_harm",
            "severity": 0.86,
            "articleIds": [
              "3d661c37c684910b"
            ],
            "socialItemIds": [],
            "independentSourceCount": 1,
            "domains": [
              "tribratanews.polri.go.id"
            ],
            "platforms": [],
            "hasPrimarySource": true,
            "headline": "Bareskrim Polri Pastikan WNA Aktor Teror Pinjol Ilegal Akan Diadili di Indonesia - Tribratanews",
            "headlineZh": null,
            "summaryZh": null,
            "reviewQuestionZh": null,
            "reviewedSourceCount": null,
            "requiresReview": true
          }
        ],
        "triggerReasons": [],
        "rule": "Red if a severe event has a primary source plus two independent sources; or fear>=75 with both news and social>=70; or a two-day, two-platform social spike with volume>=80 and negative share>=65%.",
        "reviewCandidates": [
          {
            "id": "auto-689539b769b563e1",
            "eventType": "consumer_harm",
            "severity": 0.86,
            "articleIds": [
              "3d661c37c684910b"
            ],
            "socialItemIds": [],
            "independentSourceCount": 1,
            "domains": [
              "tribratanews.polri.go.id"
            ],
            "platforms": [],
            "hasPrimarySource": true,
            "headline": "Bareskrim Polri Pastikan WNA Aktor Teror Pinjol Ilegal Akan Diadili di Indonesia - Tribratanews",
            "headlineZh": null,
            "summaryZh": null,
            "reviewQuestionZh": null,
            "reviewedSourceCount": null,
            "requiresReview": true
          }
        ],
        "actionableActive": [],
        "notificationLevel": "amber",
        "notificationReasons": [],
        "suppressedCandidateCount": 39,
        "acknowledgedRetained": [],
        "acknowledgedSuppressed": [],
        "pendingHighSeverity": [
          {
            "id": "auto-689539b769b563e1",
            "eventType": "consumer_harm",
            "severity": 0.86,
            "articleIds": [
              "3d661c37c684910b"
            ],
            "socialItemIds": [],
            "independentSourceCount": 1,
            "domains": [
              "tribratanews.polri.go.id"
            ],
            "platforms": [],
            "hasPrimarySource": true,
            "headline": "Bareskrim Polri Pastikan WNA Aktor Teror Pinjol Ilegal Akan Diadili di Indonesia - Tribratanews",
            "headlineZh": null,
            "summaryZh": null,
            "reviewQuestionZh": null,
            "reviewedSourceCount": null,
            "requiresReview": true
          }
        ],
        "standingThreats": []
      },
      "events": [
        {
          "id": "auto-17d07f87574ee562",
          "eventType": "regulatory_action",
          "severity": 0.92,
          "articleIds": [
            "335897c7943b6802"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "lingkar.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Meresahkan! Pimpinan DPR Minta OJK Hentikan Pinjol - Lingkar",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5ac7bf7a1bbf487d",
          "eventType": "regulatory_action",
          "severity": 0.92,
          "articleIds": [
            "d7924592a0898fd2"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "investortrust.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "TWP90 Fintech Batumbu Tembus 64,37%, OJK Jatuhkan Sanksi Pembatasan Kegiatan Usaha - InvestorTrust",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-934fbcba68e36eb4",
          "eventType": "regulatory_action",
          "severity": 0.92,
          "articleIds": [
            "16a7d5da482b4fb7"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Hentikan 1.529 Keuangan Ilegal, Pinjaman Online Paling Banyak - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d724b166188cb840",
          "eventType": "regulatory_action",
          "severity": 0.92,
          "articleIds": [
            "cd2b8a0a11ceb12a"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "digivestasi.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "18 Pinjol Punya Kredit Macet di Atas 5%, OJK Ungkap Penyebab dan Sanksinya - Digivestasi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d91f4300fe7a5891",
          "eventType": "regulatory_action",
          "severity": 0.92,
          "articleIds": [
            "8b0ace0b8111fb11"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "batampos.jawapos.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Maraknya Kasus Pinjol di Indonesia, OJK Hentikan 1.529 Aktivitas Keuangan Ilegal Sepanjang 2026 - Jawa Pos",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-04cc0476f99ace05",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "9a45b13f7f789646"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "news.detik.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kapolri Terima Waka DPR, Bahas Maraknya Teror Pinjol - detikNews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-097c21812833560a",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "ea7c2e6c0ae8b0b8"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "bukamata.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Ilegal Makin Brutal Intimidasi Korban, DPR Sentil Polri Wajib Bertindak Sampai Tingkat Polsek - BukaMata.Co",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5055d333bf91d35f",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [],
          "socialItemIds": [
            "ec8957f7f97ffd7f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "pinjaman go saya baru galbay 2 hari. teror spam nya ke kondar ...itu sebar data ke kontak selain kondar ga yah kak",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5e5eaa8f9d91904a",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "3da52b377a6cebf8"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "news.detik.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Wakil Ketua DPR Apresiasi Kapolri Siap Lindungi Warga Diintimidasi Pinjol - detikNews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-63718f0368583458",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "93cec1689bf8317b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "aktual.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Terjerat Pinjol hingga Diintimidasi, Kapolri Janji Tindak Tegas Pelaku - Aktual.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-689539b769b563e1",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "3d661c37c684910b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tribratanews.polri.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": true,
          "headline": "Bareskrim Polri Pastikan WNA Aktor Teror Pinjol Ilegal Akan Diadili di Indonesia - Tribratanews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-693bcb5dce5e88fc",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "22cd068953f3175b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "konteks.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "DPR Minta Kapolri Tindak Tegas Semua Pinjol yang Intimidasi Korban - Konteks.co.id - Konteks.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7c3334750dd7ed6e",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "503d47eb32c87580"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "bukamata.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kaki Tangan Pinjol Disikat, Bosnya Kebal? DPR Desak Polisi Bongkar Dalang Intimidasi AI - BukaMata.Co",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8763f6dabcc37f15",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "500b155a3700a7b0"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "jakarta.tribunnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Bunga Tinggi hingga Teror Debt Collector, DPRD DKI Minta Pemerintah Bertindak Tegas soal Pinjol - Tribunjakarta.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8d5d8ba650867d6d",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "b4c4cdef30acffe8"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "melintas.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kapolri Suyudi Ario Seto Minta Korban Teror DC Pinjol Segera Lapor Polisi - Melintas - Melintas",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b75b23d18cf9fa27",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "7c696ba636de704d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "keuangannews.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Polri Siap Tindak Tegas Debt Collector Pinjol yang Ancam dan Intimidasi Masyarakat - Keuangan News",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e580ed0e322f5c87",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "503429853be33bce"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "integritasnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Konsultan Keuangan Menjamur di Tengah Gelombang Gagal Bayar dan Teror Penagihan - Integritas News",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ea97fb12321157bc",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "f38320703d85bc89"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kompas.tv"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "DPR dan Polri Tegaskan Penindakan Pinjol Ilegal Pelaku Intimidasi - Kompas.tv",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1d9afefe669c0abc",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "5b376f760307962d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "rmbanten.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Polri Didorong DPR Tindak Tegas Pinjol Ilegal - rmbanten.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-21d2313152e87132",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "1b489f573c68a850"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tribratanews.polri.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": true,
          "headline": "Polda Metro Jaya Bongkar Kasus Pinjol Ilegal dan 11 Orang Jadi Tersangka - Tribratanews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-24b8cb2705ad6c47",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "05c5f475ca8f36d4"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tribratanews.polri.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": true,
          "headline": "Marak Penipuan Pinjol, Kapolda Jateng: Lapor Kasus Penipuan Pinjol Bisa Lewat Website - Tribratanews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3aeb97e6f3f31245",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "52213b29d0e3ea18"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kumparan.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Ilegal Tembus 43 Ribu Aduan, Satgas PASTI Perkuat Pencegahan - kumparan.com - Kumparan.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3fa2e4b47838c5c3",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "78034d6a773ac167"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "golkarpedia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Meutya Hafid Dorong Percepatan Penanganan Pinjol Ilegal Bersama OJK dan DPR - Golkarpedia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4570c91414734989",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "a7c91f13697bce5f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kumparan.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Waka DPR Cucun Desak Komdigi Berantas Pinjol Ilegal: Sungguh Sangat Meresahkan - kumparan.com - Kumparan.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4c7907d57edcc442",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "06c66db6804a081a"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "dprd-dkijakartaprov.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Tumpas Pinjol Ilegal, Praktik Penagihan Mirip Lintah Darat - DPRD Provinsi DKI Jakarta",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4e46a1f1c5bcb6ab",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "cd0035bae0f990d6"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infobanknews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Penutupan Pindar Dinilai Kontraproduktif, DPR Soroti Risiko Pinjol Ilegal - Infobanknews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5356b038fbfba811",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "0e2eaead816c2f05"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "m.kumparan.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Ilegal, Bencana bagi Rakyat - kumparan.com - Kumparan.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6e1390c98fd587af",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "6ca451f2591955d0"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "jogja.polri.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": true,
          "headline": "Cegah Jerat Pinjol Ilegal, Judi Online dan Penipuan Digital, Polsek Kasihan Edukasi Warga Ngrame - Polda DIY",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6eb057b820c590f3",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "3b3e3f6be5d9889b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "golkarpedia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Menkomdigi Meutya Hafid Percepat Pemberantasan Pinjol Ilegal Lewat Sistem Whitelist Bersama OJK - Golkarpedia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6ffdc8facf06855a",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [],
          "socialItemIds": [
            "33e83a1ab0f42e44"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "SIKAT HABIS TANPA KOMPROMI! Bandar Judi Online, Pinjol Ilegal &amp; Narkoba Jadi MUSUH BERSAMA!",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7ae25892c008101b",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "f9d08fe4b4db12df"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "ngopibareng.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kemkomdigi Tangani 70.394 Konten Pinjol Ilegal, OJK Terima 43.229 Pengaduan - Ngopibareng.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-866579bda4e75223",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "155cb54a9fe6003b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infopublik.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kemkomdigi Tangani 70.394 Konten Pinjol Ilegal, Nomor Penagih Melanggar Hukum Bisa Dinonaktifkan dalam 24 Jam - InfoPublik",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-98ecf388ff78c74a",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "42c6d863cef94159"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Cucun Minta Komdigi Berantas Pinjol Ilegal hingga ke Aliran Dana - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9b6313372cbb5f56",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "c5edecd08c571a68"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "news.detik.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Waka DPR Desak Pengawasan Pinjol Ilegal Diperketat: Rakyat Jadi Korban - detikNews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9e3e278fb219d666",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "8d3cc8e7617bfa84"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kompas.tv"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pemerintah Tangani 70.394 Konten Pinjol Ilegal, Nomor Penagih Bisa Diblokir dalam 24 Jam - Kompas.tv",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a51254bbac7ab116",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "47c45d4daca28fa8"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "batamtoday.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "70.394 Konten Pinjol Ilegal Ditindak, Kemkomdigi Siapkan Pemblokiran Nomor Penagih dalam 24 Jam - Batamtoday.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d690237958514992",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "f3f4be3695bb255e"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infopublik.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "KEMKOMDIGI PERCEPAT PENANGANAN PINJOL ILEGAL - InfoPublik",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e0f017a64cb866f6",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "a76f85364892500f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "valoranews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Dikejar Debt Collector Pinjol Ilegal? Komdigi Buka Aduan, Nomor Penagih Bisa Dimatikan 1x24 Jam - ValoraNews.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e24d89e2ac9d4992",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "2eda8ddede5787c1"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "finansial.bisnis.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Penindakan Pinjol Ilegal, Nomor Penagih Bisa Dinonaktifkan dalam 24 Jam - Bisnis.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f9ba394c2eed88d4",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "ce3a639100290e2d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "fraksipkb.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Cucun Desak Komdigi Berantas Pinjol Ilegal hingga ke Akar-akarnya - FPKB DPR RI",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1586ec8a9ac7183d",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "42e8fc676768e17b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "keuangan.kontan.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "TWP90 Pinjol Tembus 5,93%, Perbanas Ingatkan Risiko Kredit Macet ke Bank - kontan.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-18994513b6dada08",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "77ea2ef7a2dd83d0"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "TERUNGKAP! 5 PINJOL INI BERBAHAYA BUAT DI-GALBAY!! Jangan Sampai Salah Langkah!",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1fb0ec3c0c01969c",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "0435c76ebfc3e70d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "finansial.bisnis.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "18 Pinjol Punya TWP90 di Atas 5%, OJK Beri Lampu Kuning - Bisnis.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-22781a998cb553b5",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "10d4c93aa12c50b0"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang kalo easycash sama sea bangdaerah Jawa Tengah tegal di galbay aman ga, dan ada dc ga bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-22d0440a302f8e87",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "94f8081562af831c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "[HOAKS] OJK Hapus Tagihan Nasabah Pinjol Gagal Bayar Mulai Desember 2026 - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-25c321f162d33378",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "1d253ac7589fcf82"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir bang dari grup WA kang galbay. Bang mau nanya, klo spaylater dan spinjam jogja masih aman gak? Aku tinggal di slem",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2d27081f0fdc05b1",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "5e0e255bc20d7e89"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang bahas akulaku dong saya rencana mau galbay ....saya daerah bandung timur",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3fd068dec8741141",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "b84f70608a25d7b2"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "pintu.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "PHK Naik ke 80.801 Pekerja, Risiko Gagal Bayar BNPL Dipantau OJK - Pintu",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-450fd7b87bc22260",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "e8092df73d437217"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "wartaekonomi.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Gelombang PHK Mengancam Kredit Paylater, OJK Peringatkan Risiko Gagal Bayar - Warta Ekonomi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4751b3230c5c8101",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "e03f568ce6a5a57e"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "beritabuana.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Antara Kemudahan Akses dan Ancaman Gagal Bayar: Ujian Manajemen Risiko Kredit di Era Pinjol - Beritabuana.co",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6c96c94aa8b7f629",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "d4331670f1c2aaa1",
            "acada61719adc0a0"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Foto : [HOAKS] OJK Hapus Tagihan Nasabah Pinjol Gagal Bayar Mulai Desember 2026 - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6e22595bec8d9e84",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "f8cf516abec3e3c5"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "akurat.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Gagal Bayar Pindar Meningkat, 18 Fintech Lending Lampaui Batas OJK - Akurat.co",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7224a44d49094389",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "c46e60523462e73d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Aku dah galbay sebulan bang di duo orens,,ada wa dari blast,,mereka keluar kondar,,apa bakalan Dateng DC gak bang,,aku d",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-85eb9da29aa66ce1",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "660af00082efeea9"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bg saya di finplus ada hutang 5juta .jatuh tempo tgl 1/1/2027  Kalo saya galbay gimana.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-965b3e1051cbcccb",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "6510c3275123632e"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "rayatimes.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Paylater Diramal Ramai saat Nataru, OJK Ingatkan Risiko Gagal Bayar - rayatimes.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9ffe381e5179f89a",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "55a446882e0c5e15"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Angka PHK Naik, Risiko Gagal Bayar BNPL Menghantui - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ad30fb2263014481",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "27b7fe1837703654"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "marketing.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Galbay Pinjol 2 Tahun, Nama Otomatis Bersih di SLIK OJK? Ini Faktanya! - Marketing.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ba98cc621a3e93a6",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "2d8be661988b31b4"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tradersunion.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK waspadai risiko gagal bayar paylater akibat PHK - Traders Union",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bddc3f3d384fbf5d",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "0adc92144686a0d3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Jangan pinjol udah, udah setahun ini gw galbay, awalnya pinjam karena nafsu pengen ngembangin usaha, tapi endingnya ya g",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e5751dbaa28da477",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "a06c611806f9a545"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "katadata.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pekerja Kena PHK Berpotensi Gagal Bayar Pinjol, OJK Minta Fintech Lending Waswas - Katadata.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ebc50edbe2bccf21",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "8e42cca4f42c38cf"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infobanknews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Gagal Bayar Bayangi Pindar, AFPI Dorong Industri Perkuat Manajemen Risiko - Infobanknews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f58ba21d75ccffda",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "fb973c9fa15f6366"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "gadget.qoo10.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Waspadai Risiko Gagal Bayar Paylater Usai 80.801 Pekerja Kena PHK - gadget.qoo10.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-001fd2329c16cce5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9c6b2997bf64a43c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bersyukur banget gak punya hutang sama sekali dalam hidup ku.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-00c827fde6934f1f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c4b501731f464ece"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ini baru kapolri yg tegas tajam keatas tajam kebawah tdk pandang bulu apa itu jendral,penjabat tinggi harus juga dpr yg ",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0142f9977165755c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "a0efdd337e2c0844"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "centralbatam.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "BTN Ungkap Tunggakan Pinjol Hambat Pengajuan KPR - CentralBatam",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-02dd8345092e96f9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "2d261424759f1f2e"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredit Macet Pinjaman Online Batumbu 64,37%, OJK Batasi Kegiatan Usaha - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0374eacfdda9f91a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "43235b1e8ebd76b3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kok GK pernah dengar kata2 yg begini dr kapolri lama JD kerjanya ngapain aja ya gua udah capek2 ngasih pajak.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-03be6d2ee04ca3f8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "aeac402740449868"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "androidponsel.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredit Pintar: Pinjaman Tunai Online Berizin OJK - AndroidPonsel.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-04c493b7a900b42e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "58cec3b3c7af2fa3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Semua meningkat termasuk utang masyarakat 🤣🤣🤣..",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-04cdbbb00a13bbe3",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8769b2be79b96b94"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Utangnya 100 ribu tapi buat persembunyian 1 jt",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-05f0066b47a1b258",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "e35a47fd0657df64"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mantab jendral ..Alloh bersama bpk .insa alloh gak ada yang mampu mempu melawan bpk kalau dilindungi alloh",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-066fed73533b6b3c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3ee84f187c30cdd4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Main Judol itu kalau menang seneng kalo kalah Nyesek tapi banyak nyesek nya daripada senengnya 😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-06868beacc228e54",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3cb9e8cc84b1bc64"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Skrg penagih hutang bank mekar emang rata2 wanita muda..tp bnyk jg kasus diberita penagih jd korban pmbunuhn",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0686b170be24369a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "78fd0263c74204ec"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "jurnas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Mencekik Rakyat Kecil, PKB Minta OJK Evaluasi Bunga Pinjol - jurnas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-06ec083b3bb9d86b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9267b0554d66cd3f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "ada yg gak janggal, banyak yg komen \"makanya jangan ngutang\", \"mending GK ngutang\", padahal bisa aja itu adalah penjahat",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-088e0500a4f1ac51",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "69a1448ad8c517be"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau dong bang saldo dana \nBuat berobat ibu saya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-08bcb455676313c9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "9224e86bad2918c8"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Foto : PKB Desak OJK Samakan Batas Bunga Pinjol dengan Kartu Kredit Halaman 1 - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-09547d40d822bc38",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "97e8372325bcebbe"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang adakami ada DC lapangan nya kh",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-09c0bf83f736cde9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "259530f08842c439"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "ekonomi.republika.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pindar Legal Ditutup Bisa Picu Rentenir, Reposisi Jadi Solusi - republika.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0a12109396382fbb",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "457b1afd36987dcf"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Solusi yg lebih simpel : Gausah ngutang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0b1b3959c254b502",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7fb2ef057932917a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "bismillah semoga dapat untuk bayar utang ibu",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0c1dde815ec57cde",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "fac4c9b57a97aba1"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir Kakang...salam TI serang banten",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0ca7381e756bb460",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d1b164530f60b93f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "palingan dr awal bermula dpt pinjol buat beli scatter tp zonk dan berulang terus smpe menggunung begini. mantap 🗿",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0d02f45d00858e23",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f95ef25e020cf76f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "jernihnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Buya Anwar Abbas Ungkap 7 Masalah Pinjol yang Sengsarakan Rakyat, Korban Terbanyak Guru - Jernih News",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0d0caaf06bffa9e1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "078d8b99d443a25f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "netralnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Wacana Moratorium Pinjol Menguat, Bagaimana Nasib Utang Peminjam? - NNC Netralnews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0dc44311f772123f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "eb84344a0a77efff"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ku kira beneran film komedi, ternyata dark banget gustiii",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0ead2a12d7d0445d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "76cbc96ec1f2a730"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "batamtoday.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Macet, Keluarga yang Salah Hitung atau Keterpaksaan Ekonomi? - Batamtoday.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0fda9ead31e68873",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "353f5c361e6bdeef"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Di FB banyak bener pada live slot",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0ff31c6653def7f9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8d0136faf86888ee"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Amit amit, jauhkan keluarga kami dari pinjol",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-114f5c2f9b2b7b68",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "bde50680e0ea799d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "daulat.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Penagihan Pinjol Pakai AI? DPR Minta Polisi Telusuri Pidana Korporasi - daulat.co - daulat.co",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-145caf30b0a337e4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4ef9c3615cace576"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "liat bagus ato enggaknya eknomi negara paling simple liat nilai mata uangnya, rupiah anjlok banget",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-14f2d6f6eef0426e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "8985ff6595b8073d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infobanknews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pindar Ditutup Akan Berdampak, Reposisi Menjadi Jalan Terbaik - Infobanknews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-17842baaa4b1ffba",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "10105b1b10b078c7"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Enak suara dan pembawaannya adem, cuma kadang artikulasi pengucapannya suka kurang jelas, jadi suka di mundurin lg video",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-17af1634bf122e19",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "629cf212fbb96ed9"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "money.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Legal Dibatasi, Rentenir Berbunga 20 Persen Sehari Mengintai Masyarakat - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-182a1d922814b1c5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "cf109a8cb47112c6"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Syarat Longgar Bikin Kredit Macet Pinjol Melonjak? Begini Kata Ekonom - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-183cf40ae425fd74",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "1c6e53bfac3c298f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "harapanrakyat.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Batas Bunga Pinjol Terlalu Tinggi? DPR Desak Samakan dengan Kartu Kredit - Harapan Rakyat",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1aed1a7d1ccaae4a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "60348f10132e1cf3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Total dia pinjol sampe 300jt-an\nCoba bayangin dia telat bayar cicilan sebulan aja bunganya bakalan bengkak sampe berapa😅",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1b1df31dfa9388d4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "77fe50f18a731124"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillah \n Assalammualaikum bg\nBuat modal usaha",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1bb23a4871974dbd",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c5545c96b4f021dc"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Adakami di daerah Tangerang ada DC lapangan GK ya bng",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1ca70c9e9e1829e0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "52d6a23b9f38c082"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pinjaman online 😂 #lucu #comedy",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1d95df9eb8709bec",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "473b9d7a2c2bea32"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Cantiknya mbak",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1e13a6c06937cdd7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "5a58fa5b8edc70e5"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "hebat malam lihat jendela wkwkwkkwkkkwkkkwkwkk",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1e2afc8057f13c1e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "99566e0f478b756b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Cantik2 judes😂 karena emang tuntutan kerja dia jdi begitu..",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1e39cefda740e4f6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9468b385d9078341"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bagus dibayar bu, klo gk nanti kakak itu panggil rayap besi baru nyesel ibu lho 🤣",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1e73b2964097d59b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "fdea20baa70b59ae"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau banget buat bantu ngebiayain kebutuhan rumah tanggga.. Karna ekonomi sedang menurun",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1ecdba248f8757ee",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "c15b8ca4c9d202e3"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "republika.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Mudahnya Akses Pinjol Menjebak Korban dalam Lingkaran Utang | - Republika.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1ef30808308c68d2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "e3e59ed3ee29373b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Semoga selalu sehat tetap sukses memberantas orang yang zalim pak\nSemoga Allah membantu tugas nya \nUntuk kebenaran pak h",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1f473e04d4d40ce2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ee150902070f4170"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Udh subrek bang lanjut part 2",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2012aa2186f19ded",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "5252df5ffa7c1d6f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cirebonbribin.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pengaduan dan Konsultasi ke OJK Cirebon Naik 43%, Didominasi Soal Pinjol dan Paylater - Cirebon Bribin",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2121dbffb5a90c3c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "65063131c0605c3b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mudah²an garang seterusnya... bukan hanya 100 hari pertama ❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-21b6f791f88862a5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8d1d91d19b79345a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "bismillh dapat, buat ongkos merantau ke bali",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2331d9f3e91217b2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "e8687dc37941e9b4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Jadi Artis aja deh ..kak.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-24050c6957546813",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a4427e1c947a2eea"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mantap pk Suyudi tutup semua pinjol supaya rakyat Indonesia tentram dan lebih mandiri",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2459278b08860dca",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7679e34aff2ed8bf"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tribratanews.polri.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": true,
          "headline": "2 WNA China Pengelola Aplikasi Pinjol RP Cepat Diburu Polisi - Tribratanews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-25baf202ae0f18df",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0aa1b0d9c53baadf"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Modelan gini ditolongin klo terdesak bsa nekat membunbun org demi dpet duit😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-25d508289e44cbe1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3938d9a0e691fc2c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Jebakan finansial modern : pinjol dan paylater. Karna yg dirusak adalah mental dan mindset",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-26b5d49b205ba368",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "ad21fb8cb5a58b3c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infobanknews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Wacana DPR Tutup Pindar, IFSoc Ungkap Masalah Literasi hingga Minimnya Kajian - Infobanknews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2948087940fd0d13",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "3f622447eef57081"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "konteks.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kapolri Suyudi Gandeng Komdigi dan OJK Atasi Pinjol yang Bikin Rakyat Sengsara - Konteks.co.id - Konteks.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-29f0c7218aa2a068",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "776388c84f1fa81d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Semangat terus bikin kontennya bang👍👍👍",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2a9d579bd3fdce13",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "df2616de2bc68155"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Melihat sepak terjangnya, saya cuman bisa ngelus dada: SEGINI DOANG KEMAMPUAN BERPIKIR RAKYAT INDONESIA DALAM PEMILU 😢😢😢",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2afebe1e8fe61546",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f4a76db4fc7d5914"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Maju terus BPK kapolri",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2ba26c5156fbd378",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0fbd1d6517efcbc9"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Uuuyuuyuy❤️",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2e5ad5fcdc8d00a8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6e42194a647d0a14"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "baru rungkad ampe kering,liat notif favorit tonton aja timbang marah' gk jls",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2e97a521739bfec5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "35498a99554fd195"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang kalau lazada gimna ia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-300508ac76cccf95",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "61c47217a2f4fec1"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "emitennews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Wacana Penutupan Industri Pindar Picu Polemik, Cermati Risikonya - Emitennews.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-30265866db3411c7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "eb725272ae418cc5"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "limapagi.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Perketat Pengawasan Pinjaman Daring Jelang Libur Nataru - Limapagi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-30866cab10cf3ea4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "a2db4554d946eefa"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "fraksipkb.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Sekjen PKB Tantang OJK: Samakan Skema Bunga Pinjol dengan Kartu Kredit atau Tutup! - FPKB DPR RI",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-30d217487c355a4d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "b960970016e57f16"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Dua hari lagi mau jatuh tempo di RpDana tapi belum ada uangnya gimana ya kira kira ,minjem nya cuma 1jt,",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-322c028f4749f7b4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "5ad9c48bc1f75843"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Gas jangan kasih kendor pak kapolri ❤ berantas sampai ke akarnya 💪",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-33262aa89340e76a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "811a3e9f2af28fcb"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Soal data Tidak bisa dipercaya sepenuhnya Karena Mudah dimanipulasi. Yg Kita Harus lihat adalah IHSG Dan KURS RUPIAH ter",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-35f6c8ca92c7d43c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "13f91197ec4fc150"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "DIHINA CALON MERTUA KARENA TERLILILIT HUTANG MALAH NEMU PINJOL YANG BIKIN DIA KAYA RAYA‼️ Alur Film",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3777ce7aa08d84cc",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "52b47f500855c07a"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "beritakini.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Tribit StormBox Micro 3 Diskon Jadi USD 49,98 di Amazon AS - beritakini.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-38aea520ce53efd7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2d82acb2021b9f37"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bukan'y ini Vidio Lama bang 😅😅",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-38b6372793dfea58",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "738a5c9b480e00e8"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Haddeh",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-392057dae380387f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "6432e2ab9bb161fc"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "antaranews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK: Outstanding pendanaan pindar ke sektor produktif Rp35,61 triliun - ANTARA News",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3a4c38f4547f74c1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9c112d34f5a4fcce"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "semangat min, videomu adalah teman ketika makan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3a548b0c06cf357a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ae33b6504119a84d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "solusi yang sangat jenius hanya 1, BAYAR HUTANG NYA LOL",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3b2e17665b28e04d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "db9e75682ce96912"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Jika kabar ini memang benar, maka semoga ia lambat laun bisa terbebas dari jeratan hutang.\nJika orang ini memang baik, m",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3d116009b3bcee9c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "da0e7c4b73a5ac17"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kok ngurusin uangnya rakyat sih, yg jelas, rakyatnya susah, makanya pinjam uang di online, dasar orang jahat, lengserkan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3d27fd7ba8974afa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6cdd73e95d81ae50"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Cara mudah menurunkan kemiskinan adalah dengan menurunkan standarnya😁😁😁",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3f93ccae0eedc3aa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c2b7a96a635ee52a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ya Allah Lindungilah pak Kapolri Suyudi dalam menjalankan tugasnya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3fbb7fc2cc8f3430",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "04390e3267c9571c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "suaralandak.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Piter Minta OJK Perketat Pengawasan Pinjaman Daring Ilegal - www.suaralandak.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-403ebd6883def8b9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "856860617b2dadf6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mobil Ini Bisa Nempel di Dinding?! Gini Cara Kerjanya 🚗",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-409644dddc8c415d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "3a94d627c9df9b30"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "PKB Desak OJK Samakan Batas Bunga Pinjol dengan Kartu Kredit - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-41dff76bda81b339",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "128823fb68cdc2f5"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Terjerat Judol &amp; Pinjol 8 Juta, Kakeknya Cuma Kasih Segelas Air Garam 🧂 #shorts",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4236119d61af11f5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8aa37e88c9dff035"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Siapa yang pinjol cuman beli gorengan coba 😭😭",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-44a8f19e0ff304d3",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "fe8585c5f869a17f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "TERLILIT HUTANG KARENA JUD*L PART 2 - Pinjol Solusinya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-44ea6fdfe507b812",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9bede3c987ce4f4d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sampe sgtunya tuh DC😭.. Yg ngutang jg apalahh",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4612eceb6d1a8999",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "528fb141d96d3c51"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Brain Recovery adalah seri video program pemulihan otak (neurosains).\nProgram khusus menyembuhkan otak yang rusak karena",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-473457ef0a5dfe33",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f2e80cd0bc0da286"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "westjavatoday.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kapolri Gandeng OJK dan Komdigi Tangani Pinjol, Penagih yang Mengancam Bisa Dipidana - WestJavaToday.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-481ce675dc5e4bb4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "af35ed216b3cf24a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kalau kayak gini yg nagih,aku ikhlas ditagih tiap hari biarpun g ngutang,...😅😅",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-48d1f5ba640d399d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "206d4b7a150fdc05"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Nonton tiap hari mar, bilangin ke muklis ngajarin gak bener aja dan bikin sengsara😂✌️",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-491109cb0716a116",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "247ec25b3abde903"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "suarasurabaya.net"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pakar Ekonomi Setuju Moratorium Pinjol Sebagai Rem Darurat - Suara Surabaya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4a6dab14cb88f8e7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "c1da74021330a5c2"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Foto : Guru dan Jeratan Pinjol Halaman 1 - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4b1d96a8a5770959",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7991c7ab82a312e6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "min, chanel kamu jadi yg paling atas di recap 2026 kuuu",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4b75587c41f2a345",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "80394d74caf665ea"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Solusi nya : Jangan Ngutang😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4b8ca8b5efc84876",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "b89083f4a74c37bf"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "marketeers.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Ditutup, Akses Modal UMKM Terancam? Ini Respons DPR dan Pelaku Industri - Marketeers",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4f0cf4a5a4d1ff51",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7836b5aa040953b5"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang AKULAKU, ADAKAMI ada FC lapangan gak kota Jambi.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-50120af9e291ac36",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "846afee6f0df7601"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "wkwk, emg iblis ini si muklis",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5056bca9797f3385",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c6f72347b25f97ab"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Giman mp bayar dia aza marah tapi senyum nya bikin gemes jadi ogah yang ngutang 😂😂😂❤❤❤❤❤❤❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5057449d9e4b2f79",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c83e2d37740f8db0"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kapolri Bp,Suyudi bangsa Indonesia berhutang kebaikan karena Terselamatkan Regenerasi Muda bangsa Indonesia,Terima kasih",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-506910ccf19f11ef",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "63b029094909b025"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Tagih ke saya aja neng..ksian si nenek..😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5428c1a257276d31",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "242aad1cf14f4cd0"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "BUD KO SEKARANG GAK ADA VIDIO BARU SI , LAMA SEMUA ?",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-543ca9b904cc0d39",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "b162f31c60b7a8ed"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infobanknews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "CELIOS: Penutupan Pindar Bisa Hidupkan Kembali Pinjaman Ilegal Berbunga Tinggi - Infobanknews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-569a1387f484a9f8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "d70cb3d04c390d5c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "jurnas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kapolri Gandeng OJK dan Komdigi Atasi Permasalahan Pinjol - jurnas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-57b555d557f0c99c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "4f96ccc5af7a64fa"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "t.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Enji Baskoro Jadi Tersangka Senjata Api Ilegal, Polisi Sita 133 Butir Peluru - rajamedia.co - Howl.link",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-58162d73f769654a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "2d5c3ee82b72e501"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Bisnis Pinjaman Online Tertekan, Kinerja Menyusut 12,6% - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-596bc58af7dba950",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "679de1c42d4805fa"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Gw make pinjol aja paling di akhir bulan doang.\nItupun jarang dan cuma beberapa ratus ribu dan cuma buat pengeluaran har",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-59a0c003c48a6098",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "e40eaf9f708bb382"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "INILAH KLO PUNYA PEMIMPIN NEGARA YANG ASAL TERIMA LAPORAN ANAK BUAHNYA\n ABS ASAL BAPAK SENANG.. TIDAK KROSCEK DULU..",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5a92c1649670063e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3c305913acf4792a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Dapet kawan baru kenal udah ngkutang gw, giliran di tagih cuma di cicilan 100rb  tiap minggu kadang nunda2 lagi?\n\nIntiny",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5ae120a814b6720b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2d2fc1a7725da633"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Neng sya mau jdi nasabah nya neng... 😃😃😃👍",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-60b77fd14ebac0a1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a1fdfa102d94e078"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kapolri DC meresahkan akan ditindak masyarakat cukup buat laporan ke polisi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-616847ae94b05005",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "98a27c1e6af0cb5f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sdh terkripsi utk konten aja pcy .. pantas .. pekabat mudah membohongi masyarakat...",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-61882858b45bf68b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "3bd2f6bee3ab551c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infobanknews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Bos AFPI Beberkan PR Industri Pindar - Infobanknews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6356c3e446668a89",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "49c143dec8b91447"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sama mas, aku dah mulai Makan tabungan, deposito terpaksa dikelaurain buat modal usaha baru, gak pernah kaya gini, suami",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-636325f37cf606e4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "dd1b5cc82cabcc5a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kalaupun pinjol cukup sekali dan benar benar dalam keadaan terdesak saja, kalau ngak mau hidup mu hancur. Tapi tetap kal",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-637f77f991dc37aa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "8797c5a40259232e"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "suaralandak.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Penutupan Pinjol Dinilai Dorong Masyarakat ke Rentenir Ilegal - www.suaralandak.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-680bbae27f130975",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "024df979ba85c10a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Gw di umur 27 sekarang...\n1.gak pernah pinjol\n2.gak judol\n3.gak ngerokok\n4.gak minum yg aneh² (miras)\n5.gak punya cwo🥲\nD",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6971b6517ed5cdf0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "95fcfa8fbb398b30"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "mpr.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Neng Eem Desak Pemerintah Hapus Pinjol Merugikan, Buka Akses Kredit Perbankan yang Mudah, Bukan Menjerat Rakyat - mpr.go.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-699f6b4c1c495ec1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "40b0b455beb7df7f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Lubis marah imut",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-69aae53bbc366aa9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "1bfb46c4c0c18475"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "peradaban.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "DPR dan Pakar Desak OJK Evaluasi Industri Pinjol - Peradaban.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6ab1429bc9c032df",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "577244450cfa2377"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "27:36 Air mata penjudol,.. \nAir mata buaya Luhh",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6b82c2bff40c6e4b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "23f1297f85c288e1"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Yg ditagih bukannya takut malah gemesss ....",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6d1fabe1bca98369",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2ae41fa4d93b25f5"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mantap, hajar terus, sapu habis para perusak masa depan rakyat Indonesia., ❤❤❤❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6d996ac103bc6758",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c26b54a1bb2661bc"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "ini….maah…laporan asal bapak senang…..para mentri ternyata sangat canggih dalam berbual buat presidennya….menyebalkan, M",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6fa1713e365940fa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "52b838c986213ef5"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "viva.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Foto Beli Tiket Pesawat Promo Pakai Kredivo, Masih Bisa Dibatalkan? - VIVA.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-70f78c265a512f4b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2ea6a06385c7cec0"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Semoga cepat sembuh",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7105ef5ba2062c75",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ece42b90527cdcc2"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Udah galak tapi kagak ada serem2nya njiir😅",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-72dcc20ea295be8d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "22c9716a28748728"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kreditpintar.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Syarat dan Ketentuan Kejutan Setiap Hari! - KreditPintar",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-74ccfbbbd7673066",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "775b668c66f3e4c6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Jangan cuma sikat harus di dor",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-74f7f3faec80fdcd",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6896590a231362cd"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Dia ini BKN DC tp mbak Emon alias bank harian!!",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7588af40e7041c59",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7767208728fc3ec0"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Gas bg lanjut pliss🎉",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-78a658368ddf1323",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "40fd3a94966eb909"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kasian, disuruh galak tapi gak tegaan. Bentak2 juga dalam hati mah cengengesan itu",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-795b177d731e6a8c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "e787ce2b9d2cd641"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "gadget.qoo10.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "ESDM Perbarui MAGMA Indonesia Dengan Peringatan Bencana Berbasis Lokasi - gadget.qoo10.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7a8f46d3fcb3730e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f780709e8a410f51"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kemendikdasmen.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "News: Kemendikdasmen Perkuat Literasi Keuangan ASN untuk Cegah Judi Online dan Jeratan Pinjaman Online - Kemendikdasmen",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7ac7387ac1ee03e9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "556d5608d68ca8c1"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Alhamdulillah saya sudah dari judol",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7b661530a8b9bc62",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "074203cad4317e65"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Klo ada di sini gw bakal sengaja ulur2😂 biar sellu bertemu dan di cari2 ama dia😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7bae7ef7a089771d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ebeebe61acfe8674"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Lagi rame nh😂❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7ce8960c9f4d68b5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "1260cd301e3ac351"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infobanknews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Soroti Kontribusi Pindar dalam Memperluas Akses Pembiayaan UMKM - Infobanknews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7d4d11a2000ffce7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "77a8302f7109300d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kominfo.babelprov.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kemkomdigi Percepat Penanganan Pinjaman Online Ilegal - Pemerintah Provinsi Kepulauan Bangka Belitung",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7d89d1709c54eecf",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "94fe6701ef14b8b4"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "18 Pinjol Tersandung Kredit Macet Tinggi, OJK Beberkan Biang Keroknya - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7de7a34e4c2603b7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0e1aa2820e86cf1c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Klu berani mengacam kehancuran lebih cepat,waktunya kebenaran BANGKIT🙏👍",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7e56a0bc2a74fc65",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "19d17f6f380ae7a8"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "alhamdulillah,hidup saya sudah lepas dr jeratan judi online.. hidup bangkit lg.. ekonomi jg sudah membaik.. makasih mas ",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7ee8a983ff2b06da",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f1eb341d28f1ed1e"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "idnfinancials.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Top sepekan: Beda Purbaya vs Suahasil, kondisi Bank MNC, review FTSE - IDNFinancials",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7ff2a5ba2e3f514f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "ecd3b31e2bc6cdcc"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "faktanews24.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Tagihan Kredivo Rp17 Juta Membengkak, Sales Marketing di Metro Ditahan Polisi - Faktanews24.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-80e85332d615cdfa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "08dd56908586bb7b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ini baru pemimpin sehat selalu",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8127e50e87304f04",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "fe4a7a22be3afe0e"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "gadget.qoo10.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Harga Emas Antam Turun Rp25.000, Kini Rp2,458 Juta per Gram - gadget.qoo10.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8174c44f26a1a12b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "01bdc8063505f515"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Dibayangi Kredit Macet, Begini Kisi-Kisi Kinerja Pinjaman Online 2027 - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-818566752283fec9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f4608d451fa47683"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadapi pak..kami rakyat yg mau bersih bersih mendukung bapak",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-81bc3145d126429a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "96634254c3d160a2"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "penasultra.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Polri Bersama OJK Perkuat Penanganan Pinjaman Online Ilegal - Penasultra",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-823d7a882941acd8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "230657c0faf02699"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Warga RI Pakai Pindar dan Pay Later Buat Nataru, Bos OJK Buka Suara - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-836a2f6b439674da",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "dab5207667ae3b7a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sangat betul dan nyata kalau daya beli masyarakat Indonesia sangat tinggi.... \nBahkan mobi / motor sangat laris terjual ",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-83a8ee24fcdc688c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "e5f65300d4964bd8"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "investortrust.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pindar Legal Terancam Ditutup, UMKM Berisiko Kembali Bergantung pada Rentenir - InvestorTrust",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-83b79f3a9ac5a61d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0a4d22a9cb568b25"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kapolri tegas anti sogoan dari bandar narkoba",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-841e8806fd30885c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "389f17444c5fc1f3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Jangan TAKUT PAK KAPOLRI  YG JUJUR DAN AMANAH RAKYAT BERSAMA MU. AMIIIN",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8511447f24ea9cdd",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ae6d7d544571b85b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Cari hobi biarpun mahal yang penting gak bikin menyesal. Contohnya suka beli game ps, pc, Dan switch. Walaupun jarang di",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-85178c79297b4051",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "b4042a66f362d0eb"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "suarasurabaya.net"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Wawasan Polling Suara Surabaya: Mayoritas Pendengar Setuju Moratorium Pinjol - Suara Surabaya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-85b9481ef09c0e17",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a3a5b8e0efb9a7da"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Nikmatilah kan pilihanmu sendiri 58%, udah tau ditendang dari Cendana dipecat Habibie, dicerai bu titik masih aja di pil",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-85d08d7b5779016e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f8823eecdc1d820b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "beritakini.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pohon Tumbang Timpa Bus Transjakarta Rute 6U di Melawai, Sopir Selamat - beritakini.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-86725f03c9438c1a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "c1d48cf1d0b8b463"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "keuangan.kontan.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Transaksi Paylater Berpeluang Meningkat saat Nataru, Ini Kata OJK - kontan.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-86b1018932ff1b12",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "42f2b8a668764fa7"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tribratanews.polri.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": true,
          "headline": "Satgas PASTI OJK Tutup Aktivitas 915 Investasi dan Pinjaman Online Ilegal - Tribratanews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-86dd69b947c341c9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "c2e6f6257d3a13dc"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnnindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Tetap Stylish Pakai Trans Fashion Indonesia, Hemat via Allo PayLater",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-88b0fbe3dad1d472",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "db8702c840153686"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pinjaman harus dilunasi, tidak peduli sampai kapan pun, bahkan hingga kamu meninggal dunia.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-89de00ee65a11da9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2e87c3563aa0a79c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "di daerah bandung, tasik dan karawang aman ga bang? temen saya ada yang nanya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8d81160619c53dbf",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "73d71c1546d13a3f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Air mata penjudol,.. \nAir mata buaya Luhh",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8dbed942e978233c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "46beeb182fdff99f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "bojonegoro.inews.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Ingatkan Bahaya Pinjol dan Judi Online, Unigoro Bekali Mahasiswa Literasi Keuangan - iNews.ID",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8f33a415117de48b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2cdf81872d22f407"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau dapat daget Rp300.000 juga seperti 10 nama pemenang di video?\r\nSebutkan alasan mau saldo dana disini, Nanti saya kas",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-90b9af2f172b9437",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "0df0cfb11fadd30c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "mediacirebon.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Tahun 2026 OJK Cirebon Layani 2.827 Konsultasi, Paling Banyak Soal Pindar - Media Cirebon",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9183bc29c00bc7f4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "267eb4029692f89e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau banget kak buat bayar undangan digital untukkk nikah kak 😢🥺",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-92970c104b6a3f40",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c3919f020edddc42"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "B0B*L SEMUA PINJOL, GADAIKAN EMAS, JUAL MOTOR, SKRG PUTUS ASA",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9408d0fd19392891",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "123ebb0d7c723be5"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "jpnn.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Perkuat Literasi Keuangan Bagi Mahasiswa dan UMKM, Easycash Hadir di Manado - JPNN.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-940ae5d62fe5901e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "38bf8be5e7b66c3b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Viral! Debt Collector Berparas Imut Bikin Netizen Gagal Fokus Saat Nagih Utang!",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9425971c3964f14d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "fe48d5fa8b7f536f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Dia sering paylater itu, karena mau limit nyentuh 50jt itu bertahap, bisa dibilang dia udah tahunan main pinjol, dia lay",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-96014b5ad6e45304",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "791f00c7d9383d33"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Buat modal usaha orang tau mau beli kerupuk mentah terus di jual lagi bang plis 😢😢",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-960cfe97aada4e56",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3751e5ae8a899c6f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "TEGAS 👍 tanpa pandang bulu",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-96a3899faf8289b4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "75236eab2e5634a0"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "beritakini.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Trump Ancam Veto Berulang RUU Arsip Epstein, Kongres Gerak Cepat Coba Batalkan - beritakini.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-96ac7fb4d41e1df3",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "34a3885e3b7a6f7c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Judol & pinjol harus jadi konsentrasi pak prabroro..",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-96da5efa05870d30",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c06808881ea43ff8"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau bang buat tmbh berobat ibu",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9854a81adc294e4e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7be9c679329cc635"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "cantik bangeettt❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-98f909c22ae942f9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f59899313607d5df"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "suara.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Banyak Aduan Meresahkan, Pansus RUU JBB Bakal Evaluasi Total Keberadaan Debt Collector - Suara.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-99137e122a58bc4e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "9ade778019080958"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "opsi.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kapolri Gandeng OJK dan Komdigi Atasi Pinjol yang Meresahkan Masyarakat - Opsi.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-995db3972224ee53",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c5e390cf31fef89b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Lanjut seru bet🎉",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-99ca8a022fea11da",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "3b58fb343408993a"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "rmbanten.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Jangan Hanya Sasar Debt Collector! DPR Minta Polisi Usut Perusahaan di Balik Pinjol Bermasalah - rmbanten.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9a3ef498d88f0e65",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3f9c38f7b0098a68"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Tu..👉 coba lihat wajahnya,\nhiiiiiihhhhhh...🤣🤣🤣🤣",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9a40ce4d81361a1e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "1763b427c433f839"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kalau di bikin sinetron judul :\nCantik cantik lintah darat 😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9ab24a3eb1ead188",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "a45632e3ee691d95"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "liputanjatim.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Dinilai Lebih Tinggi dari Kartu Kredit, PKB Desak OJK Ubah Aturan Bunga Pinjol - Liputan Jatim",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9b8a2c42bb3194ab",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "168d9eb64fe7170f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "MENDING DI CERAI ,PERCUMA ORANG KEK KAMU GABAKAL BISA BERHENTI SLOT",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9d6f9dea4b44672e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "4fc1746046240b70"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infobanknews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "DPR Dorong Rebranding Pindar, Bedakan Layanan Legal dan Ilegal - Infobanknews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9d8f6f08dba83197",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c9b073c4651ac23f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bukan debt colector , ini mah rentenir .. 😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9db2e5aa22e50932",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "cc8cb0fbb89a7dca"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kok mirip hidupku sekarang ya☹️",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9db9e152b5aaeb38",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7e8df9d7078cac76"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infopublik.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Lindungi Masyarakat, Menko PM Minta Pembenahan Sistem Pinjol - InfoPublik",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9e0939870b926fbe",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "59ae2a21c76a4d9d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pinjol Nyasar! Satu Kampung Patungan Bayarin Utang Dito, Ternyata Salah Alamat 😭",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9f1f0377a432c93a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "09056ded57ceeb7b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Selain pinjol,banyak warga yang terjebak hutang perseorangan tapi suku bunganya berjalan walau udah lunas,apakah ini jug",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9f46f27eb6cd6e09",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "881799f5337b266a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kak maaf daerah jatim tulungagung ada dc gak kak",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9f5d6e3458d13658",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c8f92b821aca7bc2"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Saluuut dgn kinerja Kepolisian saat ini yg dipimpin Kapolri Bpk Suyudi... semoga indonesia terbebas dari narkotika...bra",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a05f4183d79c1c0d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "83267d51e162bd07"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Lanjut part 3 nya bng no udah",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a120d6e5201faeb1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0c3c3d7bcd164323"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Alaaaaamaaaaakkkkkkk.....Bahaya bahhh kalau nagih.... Janji Menikahi,.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a2d8d826191f0294",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f800bb8c9a4a65ea"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Ada Konten Vulgar, Negara Ini Cekal Penjualan GTA 6 - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a311652430a3d509",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ff2f5096e472e6de"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Buat byr tagihan kredit bg jatuh tempo kurang 500",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a46708103d57f6a1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "57479a3ea070456b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "😅 ikut muklis jadi sial 80%😅",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a49e327aff921b20",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "c8e4a292270cb1cc"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infobanknews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Komisi XI DPR: Penutupan Pindar Bisa Bikin UMKM Kehilangan Akses Modal - Infobanknews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a4af9f5694b90fef",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "b6f7c9d0e47ef854"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "sebelum ramee niiihhhh\nPERRTAMAAA🎉🎉🎉",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a4b6374f96aeacd3",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4b30c55080e9356a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kepelet banget sama suara lu min,ngebantu banget saat insomnia gw kambuh,gw nonton konten lu,meskipun lama pasti gw keti",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a4d29a03f56279a4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0508e09c11d9589b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "masyah Allah moga bpk sell Allah jaga dr org\" jahat sehat sell pak syayudi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a50543e10c12c65c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c5fa94f326ba725b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sehat trus bang di limpahkan Rezki di panjangkan umur nya, meski pun g dapet gpp yg prnting s mau pada sehat\" semua.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a5441c47367467ca",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "fc85f6873ca499b1"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Gak kebayang sih punya pinjol segini🙂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a6b3b24755815371",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "609f1787d2ae8b15"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "centralbatam.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "AFTECH Perluas Pembiayaan Digital dan Perkuat Perlindungan Konsumen - CentralBatam",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a6ea3a8f673eab80",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "b4942b06d003d098"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "antaranews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Anggota DPR minta OJK evaluasi ketentuan bunga pinjol - ANTARA News",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a7d883c526d38280",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "959bf5d679f24e53"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kapolri Suyudi: Kami Tidak Ingin Masyarakat Terjebak Skema Pinjol - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a8c7381c6f71606c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "1b2f370f623d6ce3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "dia bukan debcolektor,tapi dia pelaku bank harian atau koperasi!!!",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a8d5bff7f543c8d1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "01b9cdd0b6283e0e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Beginilah kalau punya pemimpin yg seneng disanjung, sama anak buah nya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a9ca45bf3d95f59a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f7f9028d7796a423"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tribratanews.polri.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": true,
          "headline": "[HOAKS] Link Daftar Program Pemutihan Utang Pinjol - Tribratanews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-aaf859e22c2f49d4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "dd4e0c2099d24560"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "mudah mudahan lancar rexezinya bang jngn lupa berbagi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ab2457ada0f94151",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f7fa3c6be37b4751"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "cara selamat,aman,dan damai = gausah maen pinjol",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ab691013b524b886",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "593b0f2bb8b30b30"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "😀👏 jadinya lucu BKN galak sepertinya mak2 yng ditagih sengaja ngerjain diya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ab9832ee5681b638",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "52b2a1452774e6e6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillah, mau kk dana kagetnya untuk bayar spp anak yang sudah nunggak 2 bln supaya bisa ambil rapot😢",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ad41cb4ea75485a6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2d74d7c7452bb668"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Viral! Penagih Utang Berparas Cantik Bikin Warganet Salah Fokus, Penampilannya Tak Terduga",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ad88206489a47377",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "160114d338131c86"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Assalamualaikum \nMau bang buat biaya lahiran.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ae048205a1efdf69",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "fe39c5c063f665ae"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnnindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kapolri Bakal Gandeng Komdigi-OJK Atasi Pinjol Menyengsarakan Rakyat - CNN Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-af57973388a7df1a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f231771a316489a8"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "slot emnang hipnotis pling kuat merusak otak",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-afabf4327b90976c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9e08d67fe2a3e805"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "kang ini salahku sih,aku per ini telat 3 bulan bayar gojek,biasanya aku cicil berapapun itu tp bulan ini benar\" gak ada ",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-afc6a0c744b70f1d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "08fceb3ea054cf4d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "kita do'akan buat pak kapolri Hasbunallah eanikmal wakil nikmal maula eanikman nasiir.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b033efc5a882ef25",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "2b27b66cf5a7258f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infobanknews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "BI Rate Naik, Bagaimana Dampaknya terhadap Pendanaan Industri Pindar? - Infobanknews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b108aaa400aa9d3a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "44ec88c1b2b2fa38"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang q baru di wa akulaku di tanyain JM 5 hrs di lunasi ,,,apa mau di jadwalkan datang kerumah,,,wilayah Pati Jawa tenga",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b14b0bb7c8de4d20",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "468be9a2bf0c0c34"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir akang ktua",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b26304d0a1bea70c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "592b7a66807f56a3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "NETIZEN indonesia standar ganda!!!! mo kriminal skalipun klo goodlooking termaafkan lah sm netizen",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b33e261c1ba13d5a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "724d28fa1b1b92d0"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Gaskeun Pak Kapolri yg baru...",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b554d0e688b4b184",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2f8c945777f7d645"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pak Suyudi ❤❤❤\nBerjuang untuk kesejahteraan dan kemakmuran rakyat.\nMantap 👍🇲🇨👍",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b5d92b6cc04da03e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "b95d4e450f6154c9"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Gw pernah pinjem di pinjol 25jt dgn angsuran 6 bln, asli itu 6 bln hidup gw serasa di neraka, hampir putus asa, stress d",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b89549a324ffd33c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "44def281cd5f4279"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjaman Online Diprediksi Ramai Saat Nataru, OJK Ingatkan Risiko Ini - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b8cbe1dade544eea",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "4947e8baabe897a2"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "gonews.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "DPRD DKI Desak Pengawasan Pinjol Diperketat, Praktik Penagihan Intimidatif Harus Ditindak - GoNews.co",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b937c8bc86c187ba",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "42c3d36e7c48063c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "limapagi.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Buka Layanan Cek KTP untuk Deteksi Penyalahgunaan Pinjol - Limapagi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b96c8e3dc1802380",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7b12bac22e01e164"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau saldo dana kaks.. buat beli lauk & sayut sayuran di kosan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b9e09a8b293459bd",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "a67da60f8af7eddd"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.sindonews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Tak Ingin Warga Terjebak Pinjol, Kapolri: Akhirnya Menyengsarakan - SINDOnews Nasional",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bc0a3f3e81e645f7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6d34cf3fe10daf2f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau bang buat nambah modal usaha",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bc35672472281fc5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "72a21e92cdcd48c0"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tribratanews.polri.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": true,
          "headline": "[HOAKS] Link Hapus Utang Pinjol dari OJK - Tribratanews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bd1a3a194ddd0ca7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "396d47453db36046"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "indonesiainside.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "18 dari 94 Pinjol Legal Bermasalah, Marwan Jafar: Bekukan Penyelenggara Nakal - IndonesiaInside",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bdbc1bd9ea8bbfc9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9a65c5d60b5b6dfe"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Cara melihat banyak nya orang miskin.. cukup sederhana banyak sekali orang behutang hanya untuk kebutuhan sehari-hari da",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bec96b66c3347b2b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "e86bde4d42d0c8e2"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kompak.or.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Cara Bayar Multi Payment di Livin Mandiri - Kompak.or.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c00694260d3fe9b4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "847069e59a4254b5"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "fraksipkb.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "DPR Deng Ical Desak Komdigi Blokir Sementara Seluruh Aplikasi Pinjol, Jangan Tunggu Korban Bertambah! - FPKB DPR RI",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c11293f7b819fad0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7b7eb1acdd629cd0"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Lanjutkan Pak Kapolri",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c173eaa9d3442611",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7bd702432a305e2b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "jir, ngumpulin 100jt aja susahnya minta ampun, ini malah bisa sampe kena pinjol 300jt+ 😢",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c1ae3e3458733e26",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "4be13e135fd2e592"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "finansial.bisnis.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Penutupan Pindar Berisiko Persempit Akses Modal, Reposisi Jadi Solusi - Bisnis.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c1e703bb1e88dc5a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "67093a7dbe12af13"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Guru dan Jeratan Pinjol - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c2989f2adeddd723",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "351db35dd65fd445"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bayar Utang Minimal Mah",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c2e7a529c84871b3",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "0bf41987cd90d963"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tribratanews.polri.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": true,
          "headline": "Unloading 13 Illegal Online Loans (Pinjol), Indonesian National Police Set 57 People as Suspects - Tribratanews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c63705b1fd6aa560",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "b2730fe7de6c0fcd"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Smoga DC pinjol segra ketangkap....",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c6b3c55478b8b9f8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d8d08cefc16e4a5a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau bang buat bayar sekolah biar bs ambil rapot ank ..",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c6f3aa0ea37cefeb",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "65defeed45d4dc73"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Masyaallah.. mantap pak kapolri lanjutkan selamat kan anak anak Indonesia dari barang haram yang merusak generasi muda I",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c860d3ef82a7cab7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "63d509c16c0b012c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Waktu pinjam gk mikir, waktu bayar juga gk mikir 😅",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ca6927d8e45ec62d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f1f85e2ee9f05893"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "100 Hari Simulasi Kota TANPA PINJOL vs Kota FULL PINJOL!",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cc1fc06e8e20a392",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "02833bfee500202b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Langsung lamar aja deh cantik banget",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cdd68e8c9f7af134",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "4d3fc75924e22d14"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "beritakini.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Warga Bekasi Tewas Tersetrum saat Pasang Pompa Air usai Banjir Surut - beritakini.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ce0a4c924fb2010f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "05ce3bd47879b1c8"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir ketua",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ce7194d636c00841",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "667b3d315811f4ed"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.tvrinews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Menko PM Minta Pinjol Tidak Bebani Pelaku UMKM - TVRI News",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ced532f845ed849c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "6bd6bdb50b888686"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kompas.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "”Redaksi Yth”: Pinjol dan Generasi yang Terjerat Cicilan - Kompas.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cf0b498371146491",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0c2d29f70c52b25b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "kalo penagih kaya gini saya akan selalu buka pintu.rumah persilahkan masuk.pintu kamar apalagi.❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cf68d58a9e17feaa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3c74beba01778fc6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "klu aku boleh pinjam ga tapi aku bayarnya pngen tiap hari cz biar ktmu trus... 😊",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cf8ac95f2b769d8c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c4ca353387577df2"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mukhlis berulah lagi ..\nKisah nyata bangat ini mah\nNgajuin kredivo di kasih limit cilik bangat kekekkek\n\nJangan lupa\nSUB",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cff07b553f837af0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "67a83ee1194762c6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mm pantas di makzulkn",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d01db7a0f290ba8d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "8011c39762f210b6"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "lenteratoday.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pimpinan DPR dan Kapolri Sepakat Penagihan Pinjol Mengancam harus Ditindak - Lentera Today",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d2f280b86ee11dfa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "bacd8f7e88b67df4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Yg utang jg nyolot, pas ngutang memelas, giliran d tagih ngeles 🤣🤭",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d4269488262916e7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6cd96db46fb7d5d2"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "DATA BUSUK CAIR?! Pinjol Mudah Cair 2026 ke DANA - Pinjol Tanpa Slik OJK Cepat Cair ke Seabank",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d4d2a195f9202e6d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "2778f7dfe81e1fd2"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "demokratis.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Dorong Multifinance Jaga Risiko Paylater Saat Nataru - Demokratis.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d6ff5ba888fe2cd7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a0933ad7cadf9662"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Alifurrahman: KATA PRESIDEN, RAKYAT PUNYA UANG?? TAPI PINJOL LEBIH 100T",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d7f5ba34c15e22b6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "780fe6a33b40a308"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "inilah.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kebutuhan Dapur Dibayar Pakai Paylater, Keuangan Rumah Tangga Mulai 'Sesak Nafas' - Inilah.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d91fc672d879a9a2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "63cd27293f339bfb"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mantap...👍.Narkotika merusak\nMental anak bangsa..jadi pemalas, sensitive juga punya jiwa temperamental.\nSikat agar jadi ",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d9b87ba9926ca04f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9cb0e759d3f4cb6e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Buat nambah² beli sepeda gayung anak... masih kurang banyak bang... \n\n\nSemoga kita semua sama sama di lancarkan  rejeki ",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-da9acfc562a07913",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d104b12d50df2c0d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "YANG MENINGKAT ITU RAKYAT MENJUAL MOBIL DAN MOTOR UTK MAKAN",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-dac146128db8846b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0282b55c2dfa8eca"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kok gemes aku hihu",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-db585c137343879b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d200eefe1d65d426"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Tagih aku kakak😂😂pasti kukasih bonus makan bakso Ampe kenyang,bensin full,plus es momoyo..enakkk kan...buruan tagih...😅😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-dcde185c71e4f0d6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8fb4cf788af7787f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "KLO spinjam aman gak bang???\nMaaf mau tanya.😢",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-dd82292c556acda9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "5ac942284d5e5b9d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "saking susah nya cari kerja",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-dddadf3c17e2bad1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f6e944695d93273a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bangun-bangun, utang pinjol Rp 18 juta sudah menunggu — dan itu bukan utangmu. 😱",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-de1bb6866cc8fbf7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9d065cc1ad3e9065"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "*ITULAH YA TERKADANG ORANG-ORANG YANG BERHUTANG INI DENGAN TIDAK MEMBAYAR HUTANGNYA TANPA DISADARI AKAN MENUTUP REZEKINY",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e0619b65673b02f8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "82191ef03a9f51ea"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "g bkl berhenti klo orang udah kenl judol mh",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e13872435077d5d2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "93705ad00e7012c0"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Doa sebagian besar rakyat Indonesia dikabulkan, rakyat sudah muak dgn narkoba, berantas sampe akar2nya dibumi pertiwi. T",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e235e002131b3db5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "2d41e5b861c880e2"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "keuangan.kontan.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Nataru Dongkrak Paylater, OJK Ingatkan Multifinance Jaga Risiko Kredit - kontan.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e28f8fe9eda3eed6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "1f83a3719c578882"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "news.detik.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Polri Koordinasi dengan OJK-Komdigi Rumuskan Penanganan Pinjol - detikNews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e379a3f775636b9a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "81600d9392a7ed07"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Trs kalo model nasabah kayak gini jangan sampai di talangin ntar malah susah sendiri, ngasih tekanannya sama pendekatan ",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e3b0c44298fc1c14",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "fb7b3ca8d29e9502"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e4c3f9770d8847d5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "fb39a6d631e2b904"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infobanknews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Perbankan Sudah Jadi Mitra Pindar, Nailul Huda: Jangan Dipertentangkan - Infobanknews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e6bb213d5284f334",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7c56931f3faf39de"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infobanknews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Bos Infobank Tolak Penutupan Pindar, Dorong Reposisi Jadi Katalis Inklusi Keuangan - Infobanknews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e7aba86200a3657f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2a67ffeb1ff27fcd"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mbak kapan nagih ke rumah,,saya tunggu segera",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e818eb80315e317b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "803ce80fbb8fd958"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Terlalu cantik untuk jadi DC",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e8e92cd6491ccba8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "e72cb73222d3eb91"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kak tagih ke rumahku.....🤦",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e97391f7ec9e0e18",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3d404987ef45cbb0"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "kang\nsaya gabung group wa , belum di acc",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ea573e157e2d9c5c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "4a91f32787ebdcff"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infobanknews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pindar Jadi Pintu Masuk Masyarakat Unbankable ke Perbankan - Infobanknews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ea7ec269b31377aa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "06e8e219edb8d0a4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Rakyat punya uang NDASNYA...",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-eb97013583b45c53",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "e00c33000b1a9ec6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Jaman sekarang \nJANGAN NGUTANG DAN JANGAN NGUTANGIN!",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ec585f8e6fa700fe",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "4d93ea7b41569c31"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "bertuahpos.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Nataru dan Ramadan Jadi Fokus Pengendalian Inflasi Riau - BertuahPos",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ecfde9660e26bf96",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "340d405e6d442f22"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "saya slama ini blm bisa berhenti sedih klok kumat bisa gila susah berhenti🥲",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ed00c7e7e05bb4d6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "cd990c5700b72e1d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kisahnya persis seperti saya mas imam",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ee062ad4191cb9db",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "88b7823de53d6b34"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "❤❤❤KMI TDK ragu lagi langkah2 PK suyudi, maju terus pak, KMI dri belakang menyokong BPK pake doa❤❤❤❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ee504cd51493c579",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "259ed7c7a994a5d4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Semoga rezeki bgg",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-eee03ef1db517c3c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "21101f80bb140626"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Gak bisa ewalet kah bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f090e8760b8b89b9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d652501145774fdd"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bank plecit ya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f0acb81f1dceea45",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c5b36ea73554484e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Saya dapat laporan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f102f46b6fed6889",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "8afe6eb65d45e988"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "katadata.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "DPR Minta Praktik Pinjol Diawasi, Komdigi Bisa Nonaktifkan Nomor Debt Collector - Katadata.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f1b8216409a276aa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "63652db2e8259122"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mangkanya jgn ngutang 😅",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f1eb5ef034364f14",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d349727c05f092c1"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "lagian orang berani banget dah ngutang pinjol gitu. jangan tergiur sama cara gampang. better utang ke bank kalo emang me",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f1f3bf77d019ab9d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "49ba79b362ecc675"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Waduh, sptnya gak cocok banget jadi debt coll, terlalu cute imut banget. 😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f3d278d1c0c81bf2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "db18a162948dc3e2"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Semoga niat baik BP.kapolri beserta jajaran di mudahkan oleh Allah SWT .. dalam menjalan kan tugas kami masyarakat insya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f3e445298059f340",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7f1e16661efa1e9d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "coba deh kak panggil bapaknya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f437a4b327ed051e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "faf8b2d38128f30f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kita di kampung klo ga  ngutang ga ada uwang dari hasil kuli sangat kurang memadai untuk kebutuhan sehari\" nya di kampun",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f64ff6c157090b56",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7ec585d0fa41a032"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Wiiiihhh... Mantap ini baru kapolri idaman rakyat",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f69dba5c6b5832f7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a178bdce6ed865ed"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Emang ada ya DC cuma fokus ke 1 nasabah doang 😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f800b3393f91d2ba",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4c4847bac158321f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir bang butuh uang bang buat bayar kontrakan😢🙏",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f898146d3b48e47b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "dee37d535c43bcf5"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hutang harus di bayar bu",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f8bb5f0645023711",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "69abbe72af159e47"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bg saya buat beli token listrik bg dari kemarin udh bunyi 😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f8c54e5e71cdcb3b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7b7707e6d7094fd2"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kumparan.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pemain Series Pay Later beserta Sinopsisnya - kumparan.com - Kumparan.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-fa2fee75be330814",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7ae518a70e1bd370"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "keuangan.kontan.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kasasi Perkara Pindar Dinilai Jadi Momentum Menjaga Kepastian Hukum - kontan.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-faca3972412b992d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f30c38180d996d57"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Saran jauhin pinjol mestipun Lo mampu membayar nya,ini kejadian di diri saya sendiri, pinjol gue pake buat usaha, dan us",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-fc40e0875283e196",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "24ae07b9c84156fd"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tribratanews.polri.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": true,
          "headline": "Ahli Sosiolog Sebut Fenomena Pinjol Bikin Masyarakat Alami Tekanan Sosial - Tribratanews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-fd01e7618ce0719a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "8483da6695a9311c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "ekonomi.republika.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "BTN Ungkap Hampir Separuh Pengajuan KPR Subsidi Gugur karena Catatan SLIK Pinjol - republika.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-fd0db4147c7e741c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "65384f01811fd428"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "JIKA HIDUPMU PENGIN TENANG , BAHAGIA, HINDARI PINJOL DAN JUDOL , BEKERJALAH DAN BERUSAHA DGN GIGIH STEP BY STEP , ATUR K",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-fe6858515dbf2090",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7db98a2a143cceb4"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "regional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Cak Imin Soroti Pinjol Jerat UMKM, Minta OJK hingga Polri Turun Tangan - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ff6a421c6ea3b401",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "e87f654a55b70504"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "5X",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ffb7c4f0b49383d0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "413e7872e85fccd7"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Roadster bukan bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-207e0a27f1b0b003",
          "eventType": "industry_update",
          "severity": 0.18,
          "articleIds": [
            "29c01ee5e721b765"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "limapagi.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Catat Laba Fintech Lending Turun 12,61 Persen - Limapagi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3407f9258dc8d3ac",
          "eventType": "industry_update",
          "severity": 0.18,
          "articleIds": [
            "b9b6df1d26975507"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "idntimes.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Proyeksi Industri Pindar Masih Tumbuh pada 2027, Ini Pendorongnya - IDN Times",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5547278ff21d3a13",
          "eventType": "industry_update",
          "severity": 0.18,
          "articleIds": [],
          "socialItemIds": [
            "a7677c51f8748725"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Top, Alhamdulillaah ada Kapolri yang Amanah dengan tugas dan kewajiban nya. Semoga selalu dijaga kesehatan dan terjaga a",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-671b650f57faf718",
          "eventType": "industry_update",
          "severity": 0.18,
          "articleIds": [
            "9e82e3f5b9c261e5"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "finansial.bisnis.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK: Pendanaan Perbankan ke Pindar Tumbuh 20,05% jadi Rp71,73 Triliun per Oktober 2026 - Bisnis.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6e08c5837284f05f",
          "eventType": "industry_update",
          "severity": 0.18,
          "articleIds": [
            "e104a0f4bd02621a"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "infobanknews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pindar Tumbuh 17,02 Persen, Kamrussamad Komisi XI DPR Dorong Penguatan Pengawasan - Infobanknews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7318b5f37f9d5926",
          "eventType": "industry_update",
          "severity": 0.18,
          "articleIds": [
            "5ddfb6a996b81c87"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "money.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Catat Laba Industri Pinjol Turun 12,61 Persen - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7a4e260b7cf72a03",
          "eventType": "industry_update",
          "severity": 0.18,
          "articleIds": [
            "60b6f68214ba9fc8"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "bertuahpos.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Sebut Laba Pindar Berpeluang Pulih hingga Akhir 2026 - BertuahPos",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8ebc35913a5efeb4",
          "eventType": "industry_update",
          "severity": 0.18,
          "articleIds": [
            "52bcaa23997391d9"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "money.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Foto : OJK Catat Laba Industri Pinjol Turun 12,61 Persen Halaman 1 - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        }
      ],
      "articleIds": [
        "cd2b8a0a11ceb12a",
        "0435c76ebfc3e70d",
        "94fe6701ef14b8b4",
        "396d47453db36046",
        "55a446882e0c5e15",
        "2d5c3ee82b72e501",
        "f95ef25e020cf76f",
        "ce3a639100290e2d",
        "42c6d863cef94159",
        "a76f85364892500f",
        "c1da74021330a5c2",
        "52bcaa23997391d9",
        "f8cf516abec3e3c5",
        "67093a7dbe12af13",
        "155cb54a9fe6003b",
        "2d261424759f1f2e",
        "3b3e3f6be5d9889b",
        "42c3d36e7c48063c",
        "29c01ee5e721b765",
        "5ddfb6a996b81c87",
        "eb725272ae418cc5",
        "6432e2ab9bb161fc",
        "a06c611806f9a545",
        "2eda8ddede5787c1",
        "04390e3267c9571c",
        "d7924592a0898fd2",
        "f1eb341d28f1ed1e",
        "a7c91f13697bce5f",
        "c5edecd08c571a68",
        "230657c0faf02699",
        "6bd6bdb50b888686",
        "7db98a2a143cceb4",
        "6ca451f2591955d0",
        "8afe6eb65d45e988",
        "e8092df73d437217",
        "f3f4be3695bb255e",
        "77a8302f7109300d",
        "f9d08fe4b4db12df",
        "aeac402740449868",
        "7e8df9d7078cac76",
        "95fcfa8fbb398b30",
        "b9b6df1d26975507",
        "60b6f68214ba9fc8",
        "8d3cc8e7617bfa84",
        "44def281cd5f4279",
        "cf109a8cb47112c6",
        "42e8fc676768e17b",
        "47c45d4daca28fa8",
        "609f1787d2ae8b15",
        "500b155a3700a7b0",
        "4947e8baabe897a2",
        "01bdc8063505f515",
        "52b838c986213ef5",
        "27b7fe1837703654",
        "46beeb182fdff99f",
        "667b3d315811f4ed",
        "335897c7943b6802",
        "2d41e5b861c880e2",
        "f780709e8a410f51",
        "2778f7dfe81e1fd2",
        "9e82e3f5b9c261e5",
        "b84f70608a25d7b2",
        "123ebb0d7c723be5",
        "22c9716a28748728",
        "ecd3b31e2bc6cdcc",
        "c1d48cf1d0b8b463",
        "06c66db6804a081a",
        "ad21fb8cb5a58b3c",
        "b4942b06d003d098",
        "2b27b66cf5a7258f",
        "e86bde4d42d0c8e2",
        "22cd068953f3175b",
        "e787ce2b9d2cd641",
        "9224e86bad2918c8",
        "fe4a7a22be3afe0e",
        "8b0ace0b8111fb11",
        "78fd0263c74204ec",
        "c15b8ca4c9d202e3",
        "4d93ea7b41569c31",
        "16a7d5da482b4fb7",
        "fb973c9fa15f6366",
        "2d8be661988b31b4",
        "3a94d627c9df9b30",
        "247ec25b3abde903",
        "7b7707e6d7094fd2",
        "0e2eaead816c2f05",
        "76cbc96ec1f2a730",
        "5b376f760307962d",
        "a2db4554d946eefa",
        "75236eab2e5634a0",
        "078d8b99d443a25f",
        "b4042a66f362d0eb",
        "e03f568ce6a5a57e",
        "f59899313607d5df",
        "1c6e53bfac3c298f",
        "3bd2f6bee3ab551c",
        "7c56931f3faf39de",
        "b162f31c60b7a8ed",
        "847069e59a4254b5",
        "4fc1746046240b70",
        "1bfb46c4c0c18475",
        "f38320703d85bc89",
        "a45632e3ee691d95",
        "d4331670f1c2aaa1",
        "acada61719adc0a0",
        "8e42cca4f42c38cf",
        "fe39c5c063f665ae",
        "d70cb3d04c390d5c",
        "9ade778019080958",
        "f2e80cd0bc0da286",
        "3f622447eef57081",
        "959bf5d679f24e53",
        "9a45b13f7f789646",
        "7ae518a70e1bd370",
        "c8e4a292270cb1cc",
        "78034d6a773ac167",
        "1260cd301e3ac351",
        "6510c3275123632e",
        "4be13e135fd2e592",
        "cd0035bae0f990d6",
        "fb39a6d631e2b904",
        "8011c39762f210b6",
        "8985ff6595b8073d",
        "4a91f32787ebdcff",
        "259530f08842c439",
        "e104a0f4bd02621a",
        "b89083f4a74c37bf",
        "ea7c2e6c0ae8b0b8",
        "52213b29d0e3ea18",
        "629cf212fbb96ed9",
        "96634254c3d160a2",
        "1f83a3719c578882",
        "7c696ba636de704d",
        "a67da60f8af7eddd",
        "93cec1689bf8317b",
        "52b47f500855c07a",
        "61c47217a2f4fec1",
        "3da52b377a6cebf8",
        "4d3fc75924e22d14",
        "94f8081562af831c",
        "7679e34aff2ed8bf",
        "05c5f475ca8f36d4",
        "5252df5ffa7c1d6f",
        "e5f65300d4964bd8",
        "f8823eecdc1d820b",
        "0df0cfb11fadd30c",
        "c2e6f6257d3a13dc",
        "f7f9028d7796a423",
        "72a21e92cdcd48c0",
        "f800bb8c9a4a65ea",
        "24ae07b9c84156fd",
        "8483da6695a9311c",
        "a0efdd337e2c0844",
        "3d661c37c684910b",
        "4f96ccc5af7a64fa",
        "3b58fb343408993a",
        "503d47eb32c87580",
        "b4c4cdef30acffe8",
        "780fe6a33b40a308",
        "503429853be33bce",
        "bde50680e0ea799d",
        "8797c5a40259232e",
        "1b489f573c68a850",
        "42f2b8a668764fa7",
        "0bf41987cd90d963"
      ],
      "socialItemIds": [
        "13f91197ec4fc150",
        "4c4847bac158321f",
        "259ed7c7a994a5d4",
        "9c112d34f5a4fcce",
        "0c3c3d7bcd164323",
        "a0933ad7cadf9662",
        "01b9cdd0b6283e0e",
        "9c6b2997bf64a43c",
        "c9b073c4651ac23f",
        "99566e0f478b756b",
        "9a65c5d60b5b6dfe",
        "6cdd73e95d81ae50",
        "3c305913acf4792a",
        "fc85f6873ca499b1",
        "679de1c42d4805fa",
        "e40eaf9f708bb382",
        "e00c33000b1a9ec6",
        "34a3885e3b7a6f7c",
        "1763b427c433f839",
        "af35ed216b3cf24a",
        "dd1b5cc82cabcc5a",
        "40fd3a94966eb909",
        "4b30c55080e9356a",
        "faf8b2d38128f30f",
        "da0e7c4b73a5ac17",
        "2a67ffeb1ff27fcd",
        "df2616de2bc68155",
        "67a83ee1194762c6",
        "0aa1b0d9c53baadf",
        "c4ca353387577df2",
        "a3a5b8e0efb9a7da",
        "206d4b7a150fdc05",
        "06e8e219edb8d0a4",
        "49c143dec8b91447",
        "dab5207667ae3b7a",
        "c5b36ea73554484e",
        "98a27c1e6af0cb5f",
        "58cec3b3c7af2fa3",
        "3cb9e8cc84b1bc64",
        "811a3e9f2af28fcb",
        "fe8585c5f869a17f",
        "60348f10132e1cf3",
        "ece42b90527cdcc2",
        "2d74d7c7452bb668",
        "d104b12d50df2c0d",
        "23f1297f85c288e1",
        "bacd8f7e88b67df4",
        "6e42194a647d0a14",
        "1b2f370f623d6ce3",
        "c26b54a1bb2661bc",
        "4ef9c3615cace576",
        "7991c7ab82a312e6",
        "d1b164530f60b93f",
        "57479a3ea070456b",
        "8d0136faf86888ee",
        "5e0e255bc20d7e89",
        "52b2a1452774e6e6",
        "6cd96db46fb7d5d2",
        "6896590a231362cd",
        "fe48d5fa8b7f536f",
        "024df979ba85c10a",
        "b95d4e450f6154c9",
        "fac4c9b57a97aba1",
        "468be9a2bf0c0c34",
        "05ce3bd47879b1c8",
        "65384f01811fd428",
        "0adc92144686a0d3",
        "3938d9a0e691fc2c",
        "db9e75682ce96912",
        "8fb4cf788af7787f",
        "d8d08cefc16e4a5a",
        "6d34cf3fe10daf2f",
        "c06808881ea43ff8",
        "fdea20baa70b59ae",
        "2cdf81872d22f407",
        "7b12bac22e01e164",
        "592b7a66807f56a3",
        "f30c38180d996d57",
        "77ea2ef7a2dd83d0",
        "d200eefe1d65d426",
        "38bf8be5e7b66c3b",
        "49ba79b362ecc675",
        "63d509c16c0b012c",
        "7f1e16661efa1e9d",
        "7bd702432a305e2b",
        "9e08d67fe2a3e805",
        "d349727c05f092c1",
        "846afee6f0df7601",
        "c46e60523462e73d",
        "160114d338131c86",
        "35498a99554fd195",
        "44ec88c1b2b2fa38",
        "660af00082efeea9",
        "77fe50f18a731124",
        "9cb0e759d3f4cb6e",
        "473b9d7a2c2bea32",
        "b960970016e57f16",
        "c6f72347b25f97ab",
        "1d253ac7589fcf82",
        "e72cb73222d3eb91",
        "074203cad4317e65",
        "0282b55c2dfa8eca",
        "cc8cb0fbb89a7dca",
        "eb84344a0a77efff",
        "ebeebe61acfe8674",
        "02833bfee500202b",
        "40b0b455beb7df7f",
        "63652db2e8259122",
        "267eb4029692f89e",
        "69a1448ad8c517be",
        "2d2fc1a7725da633",
        "80394d74caf665ea",
        "63b029094909b025",
        "128823fb68cdc2f5",
        "803ce80fbb8fd958",
        "81600d9392a7ed07",
        "8769b2be79b96b94",
        "7fb2ef057932917a",
        "7be9c679329cc635",
        "5a58fa5b8edc70e5",
        "0c2d29f70c52b25b",
        "3d404987ef45cbb0",
        "3c74beba01778fc6",
        "dd4e0c2099d24560",
        "ae33b6504119a84d",
        "9d065cc1ad3e9065",
        "f1f85e2ee9f05893",
        "c3919f020edddc42",
        "9468b385d9078341",
        "97e8372325bcebbe",
        "10d4c93aa12c50b0",
        "d652501145774fdd",
        "351db35dd65fd445",
        "528fb141d96d3c51",
        "ff2f5096e472e6de",
        "2d82acb2021b9f37",
        "21101f80bb140626",
        "724d28fa1b1b92d0",
        "881799f5337b266a",
        "168d9eb64fe7170f",
        "3ee84f187c30cdd4",
        "db8702c840153686",
        "33e83a1ab0f42e44",
        "c5fa94f326ba725b",
        "2ea6a06385c7cec0",
        "457b1afd36987dcf",
        "19d17f6f380ae7a8",
        "8d1d91d19b79345a",
        "5ac942284d5e5b9d",
        "577244450cfa2377",
        "e87f654a55b70504",
        "73d71c1546d13a3f",
        "242aad1cf14f4cd0",
        "7836b5aa040953b5",
        "f6e944695d93273a",
        "791f00c7d9383d33",
        "ae6d7d544571b85b",
        "353f5c361e6bdeef",
        "93705ad00e7012c0",
        "a178bdce6ed865ed",
        "10105b1b10b078c7",
        "5ad9c48bc1f75843",
        "f4608d451fa47683",
        "c4b501731f464ece",
        "08dd56908586bb7b",
        "e8687dc37941e9b4",
        "389f17444c5fc1f3",
        "775b668c66f3e4c6",
        "c83e2d37740f8db0",
        "a1fdfa102d94e078",
        "0a4d22a9cb568b25",
        "cd990c5700b72e1d",
        "43235b1e8ebd76b3",
        "f4a76db4fc7d5914",
        "e35a47fd0657df64",
        "a4427e1c947a2eea",
        "2ae41fa4d93b25f5",
        "63cd27293f339bfb",
        "65defeed45d4dc73",
        "856860617b2dadf6",
        "65063131c0605c3b",
        "2f8c945777f7d645",
        "c8f92b821aca7bc2",
        "9bede3c987ce4f4d",
        "09056ded57ceeb7b",
        "db18a162948dc3e2",
        "e3e59ed3ee29373b",
        "b2730fe7de6c0fcd",
        "3751e5ae8a899c6f",
        "a7677c51f8748725",
        "3f9c38f7b0098a68",
        "7ec585d0fa41a032",
        "c2b7a96a635ee52a",
        "f7fa3c6be37b4751",
        "82191ef03a9f51ea",
        "08fceb3ea054cf4d",
        "0508e09c11d9589b",
        "ec8957f7f97ffd7f",
        "88b7823de53d6b34",
        "593b0f2bb8b30b30",
        "fb7b3ca8d29e9502",
        "c5545c96b4f021dc",
        "556d5608d68ca8c1",
        "69abbe72af159e47",
        "7767208728fc3ec0",
        "738a5c9b480e00e8",
        "dee37d535c43bcf5",
        "0e1aa2820e86cf1c",
        "83267d51e162bd07",
        "c5e390cf31fef89b",
        "7b7eb1acdd629cd0",
        "52d6a23b9f38c082",
        "59ae2a21c76a4d9d",
        "413e7872e85fccd7",
        "776388c84f1fa81d",
        "8aa37e88c9dff035",
        "ee150902070f4170",
        "0fbd1d6517efcbc9",
        "9267b0554d66cd3f",
        "2e87c3563aa0a79c",
        "340d405e6d442f22",
        "b6f7c9d0e47ef854",
        "f231771a316489a8"
      ],
      "_newsVolumeRaw": 165,
      "_socialVolumeRaw": 349.2
    }
  ],
  "articles": [
    {
      "date": "2026-12-07",
      "title": "Bidik Pendanaan untuk Masyarakat yang Belum Tersentuh Bank - Jawa Pos",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxNVFZ3bkpwd2RmemVXc0xUMmdWU3NMXzFISC1qaHhwdDBuYkh5UFlsZnFRd0xyd1pyMkRRU0NUSmdncEJqSW9tbHpreEl4MENkc19ZVEYwWmQ0ZTVLaUcxMlZBSFE3VVpmRXBhSmNqRmZtSGtHeDZ0a242MHJXekttT1FFOUFDc0Q0RGNwdGhMSk1yTGtkTS0zSlZHT3pRdmdNQTB3U0xwVk40TTQzUzQyWVNTUzV1dE5GWGc?oc=5",
      "publisherUrl": "https://www.jawapos.com",
      "source": "Jawa Pos",
      "summary": "bidik pendanaan untuk masyarakat yang belum tersentuh bank jawa pos",
      "id": "92f976e398d32113",
      "domain": "jawapos.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ed872ccb622a56f5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
      "title": "Bobol Akun Kredivo Pelanggan, Sales Marketing di Metro Jadi Tersangka - Kupas Tuntas",
      "url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxNeEU0TDlOSVNQWGFpYUFsTTZGOWpubUplekYzQ3NlUVlwTC1uYUctVWR2WGRmOTktaFJvMlVCQTI1aDJPNnhCeXl4Q3RYQ0lFb1hyTXJJRUtXQk0zbHpVaTlHVHJQa05WUXdoWWh3N05Gd0pHWDNGSWpYMzR6UmFTM2tCRFlOblJHZjhnXzY2M2RnWS1fMUhubmVHNjhtV3Q2bkN6WQ?oc=5",
      "publisherUrl": "https://kupastuntas.co",
      "source": "Kupas Tuntas",
      "summary": "bobol akun kredivo pelanggan sales marketing di metro jadi tersangka kupas tuntas",
      "id": "469cf6d79b211def",
      "domain": "kupastuntas.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f1c8e7a256c925ee",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
      "title": "Easycash Gandeng OK Bank Perkuat Pendanaan Digital - Peradaban.id",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5GUTVtLVpUNFdMbHJweXJLSElQQTgzMnVKNVFHU2U2S1dTVDd2T0hSLTBNenZLYTYwVE55ODN5SGo2Y3YwaTlMSjNkMmpwMVdnRVlnM3FHQlZmTk5iTU5FdlcyY2VyUGFiMHBKdnBZOVI?oc=5",
      "publisherUrl": "https://peradaban.id",
      "source": "Peradaban.id",
      "summary": "easycash gandeng ok bank perkuat pendanaan digital peradaban id",
      "id": "5caf6ace0ad1f26e",
      "domain": "peradaban.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e2cbf51f8eec7fe0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
      "title": "Easycash Gandeng OK Bank Perluas Penyaluran Pinjaman Digital - Limapagi",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE1Fd3poMkVRQmxCWHNaYlUzVThvdlZDM3padkxEUkpwdDEzS2pXQWdCSGFOcmlqWXp4TnljV0RTZGo4MElfMnRPRElEYkF0SFNmTDNRRU53cTNSWW00?oc=5",
      "publisherUrl": "https://www.limapagi.id",
      "source": "Limapagi",
      "summary": "easycash gandeng ok bank perluas penyaluran pinjaman digital limapagi",
      "id": "3ef94c57dd60142f",
      "domain": "limapagi.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ffdc4f950f9e54a3",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
      "title": "Easycash dan OK Bank Jalin Kerja Sama Loan Channeling - Media Asuransi News",
      "url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxPa2taZ0FoQmJQX25KMHh1cEMwelQzNTZxT1F0WHRUd3U1aHdrc1BkQzFFOXN5MWVlZmg2c25sT1dTVFV2RVJaREhZbUZDNC1aRGxtM2NUZzg2VTBpbnI3WUNNOVczUVR3c29CM3N1M0pzdHZIZUxwUGREOGZ5SXRHT1dNQ08wT1I0czVkX0JPbkhrcXY0NnJTRXozN01MbmR5Q0lqa2FpX1BHQnh1ckhWcTJ3?oc=5",
      "publisherUrl": "https://mediaasuransinews.co.id",
      "source": "Media Asuransi News",
      "summary": "easycash dan ok bank jalin kerja sama loan channeling media asuransi news",
      "id": "96c57dfcaee4579f",
      "domain": "mediaasuransinews.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7194c06404987b0b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
      "title": "Easycash dan OK Bank Jalin Kerja Sama Loan Channeling - investor.id",
      "url": "https://news.google.com/rss/articles/CBMikgFBVV95cUxPamg5UVdhVmxVVUVrQWJnWkd5NjFCX1d5N1NvYTM4cWlQbXhDVWJrblc4bV9nbjdzUDVKRmRKT2IwTWpwZXFxX1IxcG1yeDh2VXROMW1GNUN6dzJWRUtwTzBLbXFTdlN2RUR4ODhMMkllVTBUR21wTVl2YlJBTjlwSU9Zdi1saktHTkkwd19DZS1fZw?oc=5",
      "publisherUrl": "https://investor.id",
      "source": "investor.id",
      "summary": "easycash dan ok bank jalin kerja sama loan channeling investor id",
      "id": "01b5c8bfb3e541fb",
      "domain": "investor.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7194c06404987b0b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
      "title": "Easycash dan OK Bank Kerja Sama Loan Channeling, Salurkan Pembiayaan Digital - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxQenhiUk5leFBkTzk3dHowdWZhRkRMYjVNbXZrODZhZWVDNTJ3Q2gxS0pyVF9ORHdGZ2xCU0J4YlRCSS1tVVZfbERab2VHSkYyVmN3TS1XTkdFYXlWYUZhR2FocS1TaGl1Q25jZ1F5MUFrcWozWld5bmZYMUZHZU5pbzlzblgtZ2NPc2hmMFNmX2ZlRUhiOHdGWkN6cmRZblFVZHA0blFNbVRmaG1acmMyX2RSc01PWWRoT21QWkhMMGZETmEz?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "easycash dan ok bank kerja sama loan channeling salurkan pembiayaan digital kompas com",
      "id": "3a03fc1b8a79423a",
      "domain": "money.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-43a3b32763d6b166",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
      "title": "Jurus Pindar Perluas Inklusi Keuangan di RI - detikFinance",
      "url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxQQmduRTc0S3dCbkxzSEk4WWI2WmxRbFhBTEJoYmJBYjdpZ2Myd0d1d2FmUTlRazBCZTlrbXk2Y09VU2Itc0ZwRlhLdmtXZEhoRW1rMEdmVDhBTkduS19WTk9SelJYTzk1X2Z2UGdxYlB1V3FHSnEySEgyQzU4YzV1SkhCSmZpRUgwcl9qc0M0SGnSAZYBQVVfeXFMTVJQZ2hqVFNNQXlpY1E4WW9OR1VHR3BLZDdiYWNQQjJGaXBjcHZJQjhIQ0RmM3c0d19PS2t1S1F0b21BZlhFQlRVOWNqR0dEM0xqSmpWLWU4dlI5VGxMbmpkQmE3alQtZmNkZEpuU1VVWUZzeHgyNVgySmptVDFnVHhXZHdRTDI2RWNpd2RTNUw3LXh5WXlR?oc=5",
      "publisherUrl": "https://finance.detik.com",
      "source": "detikFinance",
      "summary": "jurus pindar perluas inklusi keuangan di ri detikfinance",
      "id": "fd1d0efc3aab8d36",
      "domain": "finance.detik.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5fd1bb7333a9dd3b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
      "title": "Niat Tutup Akun Kredivo, Mahasiswi di Lampung Justru Terlilit Utang Rp17,7 Juta - Tribunlampung.co.id",
      "url": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxNOFdBRTlaUFgzSDZjQUNSZElNUDFqeUVVRW5iTEZVREVXTkxWTExkUGVGSTlfcXFTMW9DbndnYjh1RGdWU3h6Y3laNHBwV01fYUduek5fSUVJRkM0ZXFIdXlOMVhOWnlyOGdkczJzNFhiWmRyajdIUjViQ2NkbDJLYkhfRG9wdEtEMlBKbE9zYk9HVm5neFliWE41VkljMDFNT0FsVnFCSVBobnAyUE9Nb19aclJvbHNsanRNRFY0WWkzUQ?oc=5",
      "publisherUrl": "https://lampung.tribunnews.com",
      "source": "Tribunlampung.co.id",
      "summary": "niat tutup akun kredivo mahasiswi di lampung justru terlilit utang rp17 7 juta tribunlampung co id",
      "id": "794323ff3e6c6e75",
      "domain": "lampung.tribunnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-015ac76c1eebbf94",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
      "title": "Perbankan Genjot Kredit lewat Loan Channeling Pindar, Kualitas Aset Tetap Dijaga - kontan.co.id",
      "url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxQWkI3VGNSSjg0TGp4TEU0cW10LXVqSlJaYTFELWdhajZIakNsaHFhTWtTYW5TeU94d1hObjJHbTJXN3M4YWVtMXFWSXl6VlMtN3NrQUZLS0ZWRHBOSFNuRkdLQzFFTHpjVXViVEk0emlDclRtNTFsczBIMXpaOTExby1fdXJZUVVveE5xLUwyX2ZKc0QxV2xwZTl4NUdGREdrOU9tNUlGc1NqbmFzWUJwSnNSYUvSAa4BQVVfeXFMUFVXSFhVdlNPa01VX2RhRTF6WGdsN1NqY0hjWnNuVlRuZ09ONHBRenU0YktCQmc5NGtPa0I4RmdRVEdRbHFfTGtFMmZvXzgtVHZJME9OYmpxRXF1c3E0M0xHYlFUVkd4UG11czBZS3ZvaDlNSkdjS0JmT1c5YkRDRDVBRk5SdWlVWDBIQUNsa0VnMk9iWlhlRjlhbmtDa2Z6WVRBTXppODlFX1lodHZ3?oc=5",
      "publisherUrl": "https://keuangan.kontan.co.id",
      "source": "kontan.co.id",
      "summary": "perbankan genjot kredit lewat loan channeling pindar kualitas aset tetap dijaga kontan co id",
      "id": "c6d62f53d2647f9b",
      "domain": "keuangan.kontan.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d7c0d1c993c73ac7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
      "title": "Sales Leasing di Metro Bobol Akun Nasabah hingga Rp17,7 Juta - IDN Times Lampung",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxNZnBjdWQ1UW9XQlEtY0ViT0xzZkNPcVhoa3lEZU5fcXBsc2hKcXE0WGswMERGZWFsWWpLWDNlSnBnSFowN3gwb1R5RlJWemszWUhGcDNUNGMyUWRkcVVPbEFlMTc5U2VLSjFZdVhzd1lmZDhhb1VoM1hTaDk2SlF5dV8wbmdfcjU4cmFOV0EtQTlvb1dLTHpwZFljci1oYU1CVmNNbWVuZE9FeXN1UXZBNUczdDBtLThNaEHSAb8BQVVfeXFMTXMyeGRQemlCb1VSdUNraWxPaDg4ZXVkOEgyX29IRzRveHRMV192Mlk4Rk93Rnk4OE5WRFB0dGllUVVjR3h6SFZveTBQVWVPUzZkNnlXVS15QTVRc2RaY0VSMGdWcjRRd3Q1cTlFX3M0SFpNX1d5N0FGZFktd1U0cFlvX1h0VFVrVzBtVU1CeTE0YWltbzJxOHRoVWl6VlVEdzB4NnJUMGJYZUZsTU9DVlMtNkZEbXR4ZDFweDFUZEE?oc=5",
      "publisherUrl": "https://lampung.idntimes.com",
      "source": "IDN Times Lampung",
      "summary": "sales leasing di metro bobol akun nasabah hingga rp17 7 juta idn times lampung",
      "id": "af06a096a387274b",
      "domain": "lampung.idntimes.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-92088ac1d3545f9c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Bajak Akun Pelanggan untuk Belanja Shopee, Sales Kredivo di Metro Ditangkap - Suaralampung.id",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxOZXJsSk1lTFlKeGRYckR1RFdudENoZUU0Yks1NjExMmU0X2RRTEo3NWZzUG8tUURfVlJ3dzFLRktxQzdnRjloZFh4WlpIdGNWeWwyYzBVa0wyMmVnOWlvQWJTVnFzV0FHeVNQd1k0Zkh2bm1JRHN5RjBqTXNEOWNLTkFuaEhxRHhQbDZRWlVOQ3VWYlRjbUFEYS1YZU1tWGlGcWNvNjJZdE5ib2dWUi15a1dSbDNDZ1VZU1JQYWdXMkLSAcYBQVVfeXFMUFR1VHNqRmI2Z0Q3QnRfMU1vaWsxanZDbmNCTzdQN1haeXdoMXRFbTk0SF9lcmYycDdoTm1MLVRwbEdzTDc5b1FYSnpHWmFmWm10NmRLbkNWTDlPU19FaEh5YzBtcFB4NUQtLWtjeHBWdlQ4VHphcmd5Tm9TOVgzUi1GZGpWd2dWTTVoSi1xUzJQY2dHWS1qeUZaazJQV0h3aDd0R2RuTnotVmNHR0J3Rko0OG8xc002YUE5RERZM0lDZHVoLUNn?oc=5",
      "publisherUrl": "https://lampung.suara.com",
      "source": "Suaralampung.id",
      "summary": "bajak akun pelanggan untuk belanja shopee sales kredivo di metro ditangkap suaralampung id",
      "id": "dbdd5ef6d0a01602",
      "domain": "lampung.suara.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d72c4a601e811554",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Easycash Gandeng OK Bank, Perkuat Pendanaan Pindar - Industry.co.id",
      "url": "https://news.google.com/rss/articles/CBMikgFBVV95cUxNWFJhUHIwVUdmSnpSSFVZRWVwWUMxcnhSTWt0Y0Q4OU1heFRzYjloMFYta3BpelNGQjdQZkJnRDduaGZoVlZaVWkzcmEzQVpFUms1N0tMcFdReHJKUm9xMHhxRVBzQzdlU2dlR3ZCVEhZTTlGZUJfcDlVSllmbzJiNUZacDlFekh6UVdvX2dKYnJ2UQ?oc=5",
      "publisherUrl": "https://www.industry.co.id",
      "source": "Industry.co.id",
      "summary": "easycash gandeng ok bank perkuat pendanaan pindar industry co id",
      "id": "820d44532f41aab1",
      "domain": "industry.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e369cf9452d95a85",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Fraksi PKB DPR minta penghentian total penyelenggaraan pinjol - ANTARA News",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxQTUxvWnFqNVZIb3pYRmVXWEcxLTZVQnc4dWZ6TnRWOU01dnpabkkzcTNTNUJmUGJmMWtoY3pCSzMxQlVpVHQydVF3WEZlNEhwaUZOQVlsY1hYcXJrSHZUOWdieURFc2FDQlJkV0otZU1GQjhPQk9QVmc1TkkyZ1BYODNCVWQyTmhtek9ZaUxYZjMwMi1FeVBHRDF6SnN5LXJFTnlQU0pn0gGoAUFVX3lxTFBGYW13cWFMel9pUUp0RkFOclptNms0dUxPQTBFUGJJd1JiVV9nV19DLVotSUY2a3NQZFFGNzZjcGJhMExMWEU5ak5hVmk4SW9CN3JOQnZ3NVdMNDNrZm41Y1NWWl9sMzJ0Ny1JMEloX1Y5SGxJbl9sSUVwLUs1OWtIRGVVc2ppYkVmeDlHd2ttMTJCQjlFb3J6d3V4VlBhQlFWZTNNRU9BUw?oc=5",
      "publisherUrl": "https://www.antaranews.com",
      "source": "ANTARA News",
      "summary": "fraksi pkb dpr minta penghentian total penyelenggaraan pinjol antara news",
      "id": "6b3ba276b10caaa9",
      "domain": "antaranews.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-89b1875cd2b61282",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Gagal Bayar Pinjol Makin Menjamur, Kredit Macet Masyarakat Tembus Level Mengkhawatirkan - Warta Ekonomi",
      "url": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxPQ1VJYkU0RUZ4R2dxMTF5c1FweXQ1U2dpZGJyd3VmclZoUGRseWJtYmtNSmlTRXhDdk5OUTcyTi1YQkt0XzBYc0lsRXFGTDU0U3BUdEoxWjdnUEQzSERpaTRzaVdsWHQ1LU53VE92ZnRKMWZGWkIxYXYzUU01RTd3VkdjOGVaNU1FV2V4WFg4X2FTeXZFLWY0OWd6d0REZEtFNWQwa01wZU9wVGxoZVR5dVFWZkJYcW45dkUyUkdVVFc4Z9IBxwFBVV95cUxOVkRUd1ZiWjVBNS1sY3Fza3FfLUR6VFBWV3k2T0QxbTZEdkFoNjFhYTRqbUpFU3NwbjBRSGFBMjZENWpOQzl5NlBRWjNyUFZJQ2RHVGFvT3BwUFFGM2Noc2NkenY3S2V5MjZTaGhsS1IwY2VpY29VM3BmWmxDelVieFVXTGpHc2M2d0t6OWJMMW5BLTFTaG1McFVuaEdLclFQMGIydTlzNDRIT1hIVGY3dVJMeVN1M2VkUHNVZTlrVnVqci1TcXdV?oc=5",
      "publisherUrl": "https://wartaekonomi.co.id",
      "source": "Warta Ekonomi",
      "summary": "gagal bayar pinjol makin menjamur kredit macet masyarakat tembus level mengkhawatirkan warta ekonomi",
      "id": "b2a740907c82e917",
      "domain": "wartaekonomi.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 75.2,
        "label": "negative",
        "negativeWeight": 3.6,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b9fb4b8ec706eb37",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-08",
      "title": "Gagal Bayar Pinjol Melonjak 2 Kali Lipat, Utangnya Tembus Rp 106 T - detikFinance",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxOZG54cUJjNi1RS3BIQUhWRjlVQ0xnZmpYejBGU21nVXNBaHY0N0pvSDBYY0VVSGtfeDZTRGNoM2s0NzZUSmlJSWZFcnJiU3A5RnNhSnFPOWFLNk5tWXRldkpMRUp3dks4cEh1NmtEX0lWemJuYzEyTFhzR2FZVTFaUW9Zb05GbWpKeUxZeTV2cVZJTVJibjBKVkZfX2hiaUdwTWtWR21Sc3VWSW82ZVHSAbMBQVVfeXFMUFB5VU5hZFdpbl9ZbUJzVnZvOEI0Z0otQkxoQWFVaGJTRDhGa0lZRGdaenNUa2lOdnBIR0gtbzB3MlV6YmVMMVhpNzJ2VTBseUd3V2JyX051TjhyMGJHZUNmR1prSzNuZVM4OHJyelNiMlFRaUNEaFZXSWtMZUhPS19wZEtLT29URFR2VVYtSVJmUDlWeHBubzRmci03MWNJTTZzZXQtcXZaQTQtR0kyVXNPRDA?oc=5",
      "publisherUrl": "https://finance.detik.com",
      "source": "detikFinance",
      "summary": "gagal bayar pinjol melonjak 2 kali lipat utangnya tembus rp 106 t detikfinance",
      "id": "175f5197b2147baa",
      "domain": "finance.detik.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 71.7,
        "label": "negative",
        "negativeWeight": 3.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-425a11cb16b9fe98",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-08",
      "title": "Kang Cucun Terima Aduan Korban Pinjol, DPR Siap Kawal Aspirasi - republika.co.id",
      "url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxPNEhRbnF5cy1VZUdaNUpaY1hnUi1SQ3ZWNWZZOFQ3Y3ppSWozMGJ3dmZDc1U4NEkwRWdJdW9nNXBzMDNjck5NZktucVUzUWYwSTIxUm1PNnJCYXZnTTZ6YWFrbmhZQVBFMmhNdUtDWHdlb3h0Mi1faEpIT01Sb20zZ0o1RjJJcGhkcXROT21jMkVJOGVSSXRScmlSWm1UTjdEWDlCX2d4eVozNTA?oc=5",
      "publisherUrl": "https://news.republika.co.id",
      "source": "republika.co.id",
      "summary": "kang cucun terima aduan korban pinjol dpr siap kawal aspirasi republika co id",
      "id": "5f3c9e13bf2e149c",
      "domain": "news.republika.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 61.9,
        "label": "mixed",
        "negativeWeight": 1.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5300f8f99828e9ae",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Korban Pinjol Curhat di DPR, Cucun Syamsurijal Siap Tindak Lanjuti Teror Debt Collector - Tribunnews.com",
      "url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxNNGI5NFVoMmpXNVlOWU9qZ21WU1pnSHZnOHBubjMyTWRQdUNXZmVWSXpMRkNFUWRnY0t0ZVFqUDJ5RnZNT2w1RkdULWhzVS1ocVQ3NVFYS2ZPeGJYUlB6V3p3YXpVQ0doN05yQ3VhNkFRSXQ2VjI0RGdYdW1hOTR5TUlVTW5OWDlNUDh5a0F3V0RIOVBsY2t4V3V5U1RHanR5b3dLenBoTDF6WXBRYTltQWdHRGppZTlkYmlVLXU3d2ZRS0psU1JB?oc=5",
      "publisherUrl": "https://www.tribunnews.com",
      "source": "Tribunnews.com",
      "summary": "korban pinjol curhat di dpr cucun syamsurijal siap tindak lanjuti teror debt collector tribunnews com",
      "id": "936427b899d2d950",
      "domain": "tribunnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 93.4,
        "label": "negative",
        "negativeWeight": 6.2,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-aefbb03d207db9ea",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-08",
      "title": "Korban Pinjol Mengadu ke DPR, Cucun Ahmad Janji Tindak Lanjuti Aspirasi - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMizAFBVV95cUxQaUtyOVgxUGppa0pwSF9tQnZwZnBOSFpKbmNWZmpZSHRWRE8wazZ3QURDMzVnU0htODdsZHJpckkxelV5bzhqb0xLOHFzLXFZbTVRcEJ3dDlhZlE2UWhmTHFHZlZRSDJ2LVRxc1dYNE5MMks2X0ZEUWIwM0FZSEdackVRT19rSF9ZVlFQNHdtRW9YdTNweERtblhTUzRtNVN5MmFadmJxTm4tNmRPRmN6dFE2ZmtEOHpUVS1vUWpVX3NYUC1SeDJhLUp3LW8?oc=5",
      "publisherUrl": "https://nasional.kompas.com",
      "source": "Kompas.com",
      "summary": "korban pinjol mengadu ke dpr cucun ahmad janji tindak lanjuti aspirasi kompas com",
      "id": "d5dde41432703652",
      "domain": "nasional.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 61.9,
        "label": "mixed",
        "negativeWeight": 1.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-194e1b68e2d390e9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Kredivo Catat 96,9% Peminjam Berasal dari Usaha Mikro - Media Asuransi News",
      "url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxNTFYzelJxWENBOGowZzg2VjJzYjRES0hzbmdhTXozLU50cE1uNHNvR1I1U1o0ZFlDSVk2eG5PMWtpUjdWd2s3eC1ZcFhfZDdTTC1QN254WlBWMllMNXNYQTNxbDFXZ3BGbE44ZzF6WmpMZ2s5a0RRaFpIYXdSWGxtMEZqakR2SlZxUTJGY0MzX1BUY09janYyZ0FCUGNwM2RKeVE?oc=5",
      "publisherUrl": "https://mediaasuransinews.co.id",
      "source": "Media Asuransi News",
      "summary": "kredivo catat 96 9 peminjam berasal dari usaha mikro media asuransi news",
      "id": "43afa75d96eccea4",
      "domain": "mediaasuransinews.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-81416279b7dc1d5c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Kredivo Klaim Pelemahan Daya Beli Tak Berdampak pada Pembiayaan, NPF Masih Aman - InvestorTrust",
      "url": "https://news.google.com/rss/articles/CBMivAFBVV95cUxPdlRnN3dkQlZvTXhDcDdZVVBNYm5BdDA1c2YtUDNJN1MybnJyUC05TzVqdVd3cFpwbm1UUk5MaHBncDNac1NJRGk5UmtRQTJsbjJNaEo0WHUyQlZHeEs0ZDVPbHNXLXZTY0NOSjlxT1NvVFRMU2JLelVFN2pGU3Y3WTRHei1fbFV2RmtBS2IzdXVuMEgwV0RUZ1lwNklyZGcxVVF2N05PazFvVW1tYWZpMXN0ZFpQcDNMSVdHNQ?oc=5",
      "publisherUrl": "https://investortrust.id",
      "source": "InvestorTrust",
      "summary": "kredivo klaim pelemahan daya beli tak berdampak pada pembiayaan npf masih aman investortrust",
      "id": "00933dfe51c28340",
      "domain": "investortrust.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-de21885080896573",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Kredivo Klaim Transaksi BNPL Tetap Tumbuh di Tengah Perlambatan Industri - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxPNlNxUVJqMXRWcWhBUXUxem8yMEZWVF9VVFpuWGxNNlVfb3NzWmdMYlRGeUEyR2Y0V0lqcGdJcXhiLUhLLUtjY1dFTzdSSDRlR1JzRmpLcHJtQmE1OVdTY01tR1p3RXBxZVJ6OFdlVUtSUGlWWHlhM1F1UWVNVWYta3A5TC1YS3hwVXFQbi1qV1NxaV8wNlNyOFRoYTRBUQ?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "kredivo klaim transaksi bnpl tetap tumbuh di tengah perlambatan industri infobanknews",
      "id": "027be1921744e5cf",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 40.2,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.4,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-27eb86ed09832f92",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "date": "2026-12-08",
      "title": "Kredivo Sumbang Rp 33 Triliun terhadap PDB Indonesia pada 2025 - www.suaralandak.co.id",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTFBGZ0JmMnZ5S09xRVJWN3FSZm1jOXU3TmppNExWaWlDeXBLdzNqVUJvN3d4TE9XZUkwSXMwRFN6Vlk2VjhRcElWNFRUVEx1Uk1waklRalFMUzdQU0dUaUpMTDdmSFJTNlE1TWFkajkwMkxRajBCX2c?oc=5",
      "publisherUrl": "https://www.suaralandak.co.id",
      "source": "www.suaralandak.co.id",
      "summary": "kredivo sumbang rp 33 triliun terhadap pdb indonesia pada 2025 www suaralandak co id",
      "id": "7e2b94133ef36815",
      "domain": "suaralandak.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f1cd27c723c114e2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Minta Akun Pinjaman Instan Dihapus, Mahasiswa di Metro Malah Ditagih Rp17,7 Juta - Lampost.co",
      "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxPQ0JKelZOYzktcnlMQ3NCZHNzOXlQRGx3T1ItMExMWDV1d1NoX2lRMThHRDd3Y1BLbEZfQjN1eHhHbUo0YWhGcDlVWFZvcjJmekJfYzh4ai0zYmpaSTJCLVZSaVN0ajhnNm9PWjdGTXlKcVIzTTBLUmJXM0gtb1NmR1h1anJWUnYycnNaOEtEUkN3cDBLcEtLUFZSVzdHQzlha2xVbndYY1VNZw?oc=5",
      "publisherUrl": "https://lampost.co",
      "source": "Lampost.co",
      "summary": "minta akun pinjaman instan dihapus mahasiswa di metro malah ditagih rp17 7 juta lampost co",
      "id": "20a8fb2d345f383c",
      "domain": "lampost.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3e85054ebba0a59e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "OJK Catat Gagal Bayar Pinjol Naik Jadi 5,93 Persen - Limapagi",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE5fd2hfVzNTX0NaZlpBd3JDVUw5RkZ4RFFDT2pyXzRsdXZUMG5QalRacEhGVWptUmZJSDRPMHUyS3I5Q1VsMzhCVFI3MFkzRXZncEhDcUlHM0FrY0JkckhsR2wtM0d0U0VHRVA4?oc=5",
      "publisherUrl": "https://www.limapagi.id",
      "source": "Limapagi",
      "summary": "ojk catat gagal bayar pinjol naik jadi 5 93 persen limapagi",
      "id": "dd0700d3c1b5c1ce",
      "domain": "limapagi.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 59.1,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ff3c3515db6bd8ab",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-08",
      "title": "OJK Catat Gagal Bayar Pinjol Naik Jadi 5,93 Persen pada Oktober 2026 - CentralBatam",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTFBFakkzV3lfNVBZYXhyQUFZck5oUVBsbzA0NGxPN2dGOHRibVIxY3h3RGQ0aE5nQWFsSkYtMV9pUE1UVDAyeHRUU19QWFZJdDFpV0Y2eTQ2TWZETjNOSGhNUlowUGRKbGlZWVZVOTd5aw?oc=5",
      "publisherUrl": "https://centralbatam.co.id",
      "source": "CentralBatam",
      "summary": "ojk catat gagal bayar pinjol naik jadi 5 93 persen pada oktober 2026 centralbatam",
      "id": "818aee0378353a7d",
      "domain": "centralbatam.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 59.1,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ff3c3515db6bd8ab",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-08",
      "title": "OJK Ungkap 14 Leasing & Pinjol Belum Penuhi Modal Minimum - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxPRlpKdGlXaF9tMWY0WjBUWWVUeEdCN0kxWDl3Q0ZiYTRqLW5wYUN5TGhndHFlUGs4TG01RXBkSDQ0VWFIR0czWE5WTG9UQ3VoVkJ1OFBsbnFXY3BOSk0wSk51cmQ5SlhneDQ3eUtYQ0FJc2ZUS0xkS1FhV1RERGs1RjJjUDJaT2l2MTd3ZnFnWVN4MXBvSFZSWDJVdXRPdWlaYXhYQmtRa1VIV21PS2otRWI0aEhPUXky0gG-AUFVX3lxTE9PM0l1RndIMjg5V212MUMtOHBkZnhTSlh4TWZVUmg5WnJIQ2x6TzVmNmFHVlFOdFJYMnRVUGFqMllvOGJEZ2xkc1VpQ1V1bDNsakxjaFNLaDBYTFp2NTdaSDBNbzVFdnlOZTdjWVRIb2h1NTUzT1BlQVhTdlBISWZoSkhYSnhqTHhtcXI1aEpKeW9jUGsyQVc0UDNnaVZPWlVodWg1QnhpQmkycXRfaVQ3ZEJkS2ZvanJ1S0duUFE?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "ojk ungkap 14 leasing pinjol belum penuhi modal minimum cnbc indonesia",
      "id": "c2def0ce393731c0",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f8e75841bcd56131",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "OJK: Utang Pinjol Tembus Rp 106,16 Triliun, Tingkat Gagal Bayar Naik - Sudutpandang.id",
      "url": "https://news.google.com/rss/articles/CBMilAFBVV95cUxPZDRoSTFYUnY5MUJ6VF96N1ZTMTV5VllrOVowa05NTmhtb3RHck9tMHQzN21GbGZ3dlhsWTBMTHpFVVhsTFdHVnphYzdSMjlPSkNXNlJXanY2S3BCcWR5UlE1UzRlZlMwZUVoc3EyWnR3cjRneDFWNEt4Rnpiczl6c2pZbVpRLUxZa3BSREVKaUpuOFhB?oc=5",
      "publisherUrl": "https://sudutpandang.id",
      "source": "Sudutpandang.id",
      "summary": "ojk utang pinjol tembus rp 106 16 triliun tingkat gagal bayar naik sudutpandang id",
      "id": "bad3df3e0326f88c",
      "domain": "sudutpandang.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 66.1,
        "label": "mixed",
        "negativeWeight": 3.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7061064630f12795",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-08",
      "title": "OK Bank Buka Jalur Loan Channeling ke Easycash, AI dan Big Data Jadi Andalan - Akurat.co",
      "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxOQ3d4MzdSM1RMbU9tLWIzM1NlQW40ZGU5SlZUenhTYlRBQlhQcjRwRXhRWUFPazNRVEU1RXZkdUptUUc4Mk1KTDdDczR2NXppZ2x6dU1Zc0IzeE1nbVg0ZW1TaWFGWENoZnZKdWxfQlJfMi1Nc3pPdXBVaFZsSldwTk9yVXd0OThRSjJUaVFHLTNQd3dGaU90alU4VnNVQnRnRFhlNHhRNVhEUEx1ZnRhYVo2NA?oc=5",
      "publisherUrl": "https://www.akurat.co",
      "source": "Akurat.co",
      "summary": "ok bank buka jalur loan channeling ke easycash ai dan big data jadi andalan akurat co",
      "id": "e2479f9e9cfdc7da",
      "domain": "akurat.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-34ad7cabea660e9e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "PKB Desak Moratorium Pinjol hingga Dorong Revisi UU P2SK - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxPeVlQT1BCS1B1eGlHN2ZIRVF4UWFvZjlzLVpSRzRFRHJ5NmhGLURXYzFLYWFwOFN5a0U2UUJSTU1UWUJWSFVsQkpLbHFRWWFiaXdaNmh4aUdGVk84WWdZZ2U3WkVmWEgzWHpfTW9ESFVadzhJM0hQYlZGajdoaFlHaUJtZDVOd19Tb0VoQ2poZlhEZXdLd0xqa0dETjZFMXUtaE9ERDBBTnJaMjktdzIwVnNMYTg0Vjczenc?oc=5",
      "publisherUrl": "https://nasional.kompas.com",
      "source": "Kompas.com",
      "summary": "pkb desak moratorium pinjol hingga dorong revisi uu p2sk kompas com",
      "id": "f43c6e00f52da0b3",
      "domain": "nasional.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9c28f8023a3a7cc4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "PKB Desak Penghentian Permanen Pinjol Konsumtif - katakini.com",
      "url": "https://news.google.com/rss/articles/CBMijwFBVV95cUxOTjQyNnpYV2NPZUlTRDFxSkhXN05uZFFMUU5TVF9nZEVabGRmWUQ4UTFPc3IyYmtwcW4zdXhrM2l0MkI3OVhQR1A5OWNjUlpwaWtqWmRBdHBFZ0JYM2hqemp3NERzQTNld3paajB1S1ViZnBORUxnMXU4c2VYLUJhRzNhQWV2UGVBOHotMWI1TQ?oc=5",
      "publisherUrl": "https://katakini.com",
      "source": "katakini.com",
      "summary": "pkb desak penghentian permanen pinjol konsumtif katakini com",
      "id": "e2ce93cd2185126a",
      "domain": "katakini.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3e2985c45a0eefeb",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "PKB Desak Pinjol Dihentikan Total, Pemerintah Diminta Siapkan Skema Pembiayaan Pengganti - news.fin.co.id",
      "url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxNWHV3QnVhWjk3Q2RXczNpMGFNX25PeWNlNmVyS3VpWTE0RGdzRXEtUzhCT0ZXdjR3T3ZURVo3R3IwU1NTbVRFRElQOGdsT3FnUzh4bmhkM2FxaVdfM3N2VlpSR0dKZ2I2V00wa3RxV01zWEZuWEtic041dlU3QXBFTXJqNmpCeGRrTm95VFdqVEgzbzlsSU5NSjhuaU14LXU4YXNlS2FTM3V5SzVudGdMa3ZtQlJfcWp4My1sbWFn?oc=5",
      "publisherUrl": "https://news.fin.co.id",
      "source": "news.fin.co.id",
      "summary": "pkb desak pinjol dihentikan total pemerintah diminta siapkan skema pembiayaan pengganti news fin co id",
      "id": "f5804b9f4e2e28f5",
      "domain": "news.fin.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-21569989ad9f0b1b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "PKB Dorong Moratorium Pinjol dan Batasi Bunga Pinjaman - Lensa Hukum",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5LZWQtVlphOHlVazM2X1pDMHJ0THJxb2ZIbUNpV2tIU1FKeE1ibldHSE94d2t3aUh1WFlSZUJnSndENksyT2Rzd3FpM3ZuSG9jSXYxal9NYTY2UFVsYWRtX0dBVEZvUzNlV3c?oc=5",
      "publisherUrl": "https://lensahukum.co.id",
      "source": "Lensa Hukum",
      "summary": "pkb dorong moratorium pinjol dan batasi bunga pinjaman lensa hukum",
      "id": "3f2e2716844987c9",
      "domain": "lensahukum.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ec4d39584acee969",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "PKB Tolak Bisnis Lintah Darat, Minta Polri Tindak Debt Collector yang Teror Peminjam - iNews.ID",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxQc2NxRjBmZzI4RXBrZEdrbTcxdndhZkd1d3dLSVU4Q1A2UW55bUF1dFM2d2dlMjlfSGllZy1SWU9UZ1V0UDhDQTVoM1MzWWdzZTZBWUJjaEdXSXgxMXVvZWh5dkZlWkZ5c1drZ3ozdlpaNlBkcWlJSDRqbFdEVzhSTnA3RHBzdzB4N29Mazk1V05wNFNVWXk1TTV2OTJzSmtidXdYME50QlF6SDhyYmgxZzVWY3lDQ21jTEHSAb8BQVVfeXFMUGJ5LWwyNTRWaUZ3WTl2aVFWYVl2WGJPYmk4WHpkWk85TFNVUEdFMmNyWHNCUlZHS2JYTC0zS0NleUwwTjB2TTNNWHN5MWtsNHVENUVCM2NOdTd4Z0c3amRsQVdjUFRncWpZSWlfNVdhQ0I5MXNrVklGQTVFbGZXS2lpUFpSWHQxaUI1U2dJNVFldmZGNU1sSVBNckFIQlVDYTNEV0dwVTFCSFVMVHZqR1ZtcnJUUFRfQzI2MUN3SFk?oc=5",
      "publisherUrl": "https://www.inews.id",
      "source": "iNews.ID",
      "summary": "pkb tolak bisnis lintah darat minta polri tindak debt collector yang teror peminjam inews id",
      "id": "7a6a725563520b61",
      "domain": "inews.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 81.5,
        "label": "negative",
        "negativeWeight": 4.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-321d6a4305ab3e73",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-08",
      "title": "PKB Usul Moratorium Pinjol Legal dan Ilegal, Dorong Revisi UU P2SK - detikNews",
      "url": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxQaEZXV1BIbmZzQkcybnR4NUVGRUIwMi03eDBvRUwzZ2c1MDJUNk9teU9QbWR1VFlwNWcydVpvdzZPUTgxNmF1dnkwWk03Yi01TWtQU3FDWUpOejNiR1JxQnd4UzdRR19aYS1WQTJlQ1pTbTBlb2VyTHRKR1QxczJHbEkxemlTcjFrNmZPU3d4NElucWRLOTNQZWp4S1RvZFA4YUlZSHJxU3rSAa4BQVVfeXFMTmFtZ2h1OE1jTGFJRHl3b1BST2xueVNBSkhIRUM4OUhLZzVhV0M3TDJzN1JaVXZOQV92U2ZPUVhqRTZTR1UwSTBLQ19hcDRFNjM4YXlBUm1MSHZlV2RhNWtERWp0cWNUMFdqcWIyLUNIVEF5Njc1RHhmVTBJMlI4dno2UHI5TlRyQVVpb19qcndZeVNJQmdvNEFubDlkTU1jRUFuQlVocEk1S2ZINzZn?oc=5",
      "publisherUrl": "https://news.detik.com",
      "source": "detikNews",
      "summary": "pkb usul moratorium pinjol legal dan ilegal dorong revisi uu p2sk detiknews",
      "id": "045270ffef1856fc",
      "domain": "news.detik.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1ea6c8c2e9584cba",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Pembiayaan Paylater Kredivo Tumbuh Double Digit, Pacu Segmen Mikro - FORTUNE Indonesia",
      "url": "https://news.google.com/rss/articles/CBMitwFBVV95cUxQNEprV3U1OHduQjFmdlJlY1FVSklqS2w3WU5PcjNhTWQxN3ZOSUROZjNueFhEOGVZVERSTW9GTjViYnJRY3dtQWVLMEVMM2txVnZZb1JSc1N3SjQ2MHdHZXZKWmktcFU5bjVwN1lua0JmUDRZa2RIclpkczdBaUl1cGhkUERyc3d0dmRhci0telphZWFxRmZhd3I1SG15Z3RfY1dSWE1xUWY5djlmWHFITEozb3czUDTSAbwBQVVfeXFMTUFGZzBnblV3M1dIS3FGNFktRWFWWDlVZl95dUlIMGdvUzJtUUJZa0JOcUw4OG9hZ3pmUHFuMTZHdndrUlhKVGJFMnVGdEJzVlY4NUNBc0dQYzFXTWtLYllnSXpPRUVVMEY5SHBMamRyY05leGlsWUlkeEpPdWNpZFF4M09fb3lWODQ3Rmtadmdna1NsR0xRUVhCVldFUXN1Z1NnSFpZd2NtYXNYQWU4OFhiSlV6QjU4YmtoNTA?oc=5",
      "publisherUrl": "https://www.fortuneidn.com",
      "source": "FORTUNE Indonesia",
      "summary": "pembiayaan paylater kredivo tumbuh double digit pacu segmen mikro fortune indonesia",
      "id": "331942b2a05080ad",
      "domain": "fortuneidn.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 40.2,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.4,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-af39642a061540e7",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "date": "2026-12-08",
      "title": "Pemko Padang Raih Penghargaan Peduli Penyiaran dari KPID Sumbar - ValoraNews.com",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxPSDJNNmF5cDFOWUx4LXhJOHpFdnRFR21XdFBKQW1TUUVKa2dUMDNNc1BsajVkczFMcnZWUjVvSW5iTG9JajB4RTM3R3JJMWQ5VTJBaXFuTVJoYUw3eGZCSnZDd0RWQU5RUmNiR1dwdklvRV85TzBrd1o5LVlYM1FyaGNQQ3VtV0RrZ2o2b3VSV0tLZm9lTXdYeElvTXdpcXVzRWhXbWRR?oc=5",
      "publisherUrl": "https://www.valoranews.com",
      "source": "ValoraNews.com",
      "summary": "pemko padang raih penghargaan peduli penyiaran dari kpid sumbar valoranews com",
      "id": "4b19700658f3c227",
      "domain": "valoranews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3f93bdbdca88d4c2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Pengguna Paylater Wajib Berusia 18 Tahun dan Bergaji Rp3 Juta, Ini Kata Kredivo - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxOZGVFQ0ZCQklOS2VXZHR6ZE1GTXh1UXVxNE1HUzdSaTJnQXhpWXVuYUZlSzNiaWR6emVoVjk1Q0xjU2w4QWhSeTl4ajJpM2ZXaW9KdzlhTXZKdzNjbmI3RVNKVHl0YmJOZzBkLVhXc09nQ1dQVnBFek01TU42bUdTa1kxSktNdkNOX1dBLXEzc1k2NGREamVGSnhyWU5OZ1k5TWY4S1F3?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "pengguna paylater wajib berusia 18 tahun dan bergaji rp3 juta ini kata kredivo infobanknews",
      "id": "d6c61b1e4dec0b53",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c4d20561b72f6a8b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Penghentian Pinjol Diusulkan PKB: Alasan, Skema, dan Alternatifnya - Inilah.com",
      "url": "https://news.google.com/rss/articles/CBMiggFBVV95cUxQTlZfRWt5VEd1QXJrTWhOa0VfUkF1a1V5MXIzbExqdE5OZzRvN2psWFBYeXpUMjlBMVMyUS00YXI3cVl0Xzh1eXlVYm1WTWUyOVhzWUR3U3lMRFRXZzVoUHoybklBNnhEa2lGZ1h2WE14UDhhaVlCUnBmM3NILWZ5STZR?oc=5",
      "publisherUrl": "https://www.inilah.com",
      "source": "Inilah.com",
      "summary": "penghentian pinjol diusulkan pkb alasan skema dan alternatifnya inilah com",
      "id": "0877c898d48c27c8",
      "domain": "inilah.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-768aa87fb5c855b0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Pengumuman! Burung Trulek Jawa Dinyatakan Punah, 87 Tahun Tak Terlihat - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxQZWJXMXJKOFZOWGZyTGxpeGR1YVk2b25oSjZiSjY5dThQTHBFeC1NRWxYbGl0M0JZOTlqZHpYMy10NjR1UEt2MllHUDJpeGt5bzZkdGhCLWhqRHhMaldlcTBMbG9hdFh6WnZZeHRXUHdpc3NTTWcyWUhsWGM3YmlhTFlGUGFSMUo2U2RuVm9vX1JNWWpkUGRQaXRGdDZvREJjd19WN2VZRzdJQlNDd3h5bGc0cEtnajJDNC1MRXlGUDJITmprVUd6UkNUX1hXUdIB0wFBVV95cUxPMTAtYWpVRGxScnpCMmJSbHBzcnBIV1FKV0gxMk8wUndDcGxGc1BoclprWnZTempxNS03SkFOdlZMc21HbmxnX1pobWswLWExWEhpRVc5U1ZCWFg1S2Z1VG1xeTRnQkEtWGFQeS1INE1oREZaY2EycFUtZWdlM1dpY28wQWcwaVZfQTZ0WVVobFcwbkZzbEVkUmZXS2JqeklqX3ItRFljenl3QlhnU2l6RUtnTmZXbVZFM2VmcEthb294WWJNbzkwSHlRbl93OExSMjhF?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "pengumuman burung trulek jawa dinyatakan punah 87 tahun tak terlihat cnbc indonesia",
      "id": "731d8786fbab20da",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6f7db61802aced7f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Riset: Pembiayaan Kredivo Sumbang Kontribusi Ekonomi Rp 33 T ke PDB RI 2025 - Suara.com",
      "url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxON0xGVEhVR0RyVGJXam9fMlJXSzRNUHpmUzRxd2lOd0VRV3A4blRJdTRNdnNYdHN6QXFYcVd2UVNDWlpMVElGRGttMXhkcWttMmxENEd2TEh0VUZtMnZZcGJXdERZNS14NEtTakxqVGdicmlNRnhSc1RhQU1CQThkOXoyMzdyaW9TdVFtZWpZd3Y4QjlZY3NqMlBlRWFHN2tMRHdCR0tSMWxSbHRZZ3BrSU16STNDOENuVFdna2xB0gG-AUFVX3lxTE5zbDY3WC0yeWN2RWFrU29ablU3Y2ZrYjhVZHVBTDd5bnI3UF9xeVlfaWxoa2ZnWmVaaHBVQ0RzTVNvVzVldlhpaVNLNnFUMHNCYVNodk5BSEI2ZUk1R18xUmx1MUl1Tk5LYnpRaHd3cEtRM042MURTOHZwVldVVENSbVhfUEJneEVzbzYtdWJaSkVZeks5OGdGY1plM1ROR2hySjJnUVUyUmtsNnBDajRmRGExU3FOYTlMaWxEaUE?oc=5",
      "publisherUrl": "https://www.suara.com",
      "source": "Suara.com",
      "summary": "riset pembiayaan kredivo sumbang kontribusi ekonomi rp 33 t ke pdb ri 2025 suara com",
      "id": "b2f5c73aeb040bdf",
      "domain": "suara.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d9314e6f1bb3d3a3",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Sales Pinjol di Metro Lampung Salahgunakan Akun Konsumen, Korban Kaget Ditagih Rp 17,7 Juta - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMizAFBVV95cUxNZnF1dDB6WnVxRGlFMldkdng3MW1qUDJTdnF6bDI5MGlhV2kzeDJiZ2xsdVZwMFR0S1NRUWFvNGRqeDhoa3BwTjc0ZGtZNTRGcGh1RENiRzRVdVdnSzZZNXRhRm5UejdIQ0FZSEJfQnprOWNZN1J6ZUo1ZWlld2x1T0wyZ1VUUl9nYUhWV3RGZW5jYnd6djk3MjNqZGdsa1N5X2swSjBCb1hJbTY5bmlPNEpGNndKa1U2UDg2V21OSDF5b1Q5MUZ6anRmOUQ?oc=5",
      "publisherUrl": "https://regional.kompas.com",
      "source": "Kompas.com",
      "summary": "sales pinjol di metro lampung salahgunakan akun konsumen korban kaget ditagih rp 17 7 juta kompas com",
      "id": "80d85cc7e9b30abb",
      "domain": "regional.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 61.9,
        "label": "mixed",
        "negativeWeight": 1.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-fddfaae607128013",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Sempat Beroperasi di Vila Kuta Utara, Dua WN Singapura Sindikat Lintah Darat Diserahkan ke Negaranya - Konteks.co.id - Konteks.co.id",
      "url": "https://news.google.com/rss/articles/CBMi3gFBVV95cUxQYnhETGc4SWR5ZWRSOFdsSUpJWENWQk9TcjlmRUhCV1NnemczQWpYcnJFM0M4LXJfcV9CeVRGWkFZSFVGTVAwQXpSYXYzeHRDMDNZb3BtVTVNY3NNRVNnYkp2ZkpoWm5zM2t0VTB2MXRMUl82RmdNaFh1Q2ptRVlaR0VTU3NtSUxZd3NUSy1HVFVRejQ3NVpmSUdEdjNZd3huR1huYkdlbE1HQUpaOTRpUWhXZ041aHFzM3V5RVNJY3l4OUFKYWliUUl0RHdNQnhCR3F0VVlBZHMxbWVyRGfSAeMBQVVfeXFMUGxnMTE1SEVnYWdzZVFyNmlPNmg2MWNuLTlVRWNnS05fajFmdnRnWFpPZlBIYmJ0SE1aLTFHVUhyVDVfdk9pbmZnZmZLaVZnbVJLaHhRM2Y2MkIwMF9OTXR0c0JuamszOVJxOTVlSVpGQ3BXRG1pQU8zdDNtQlNJNWVpUllDZ0hyaUdkdjRvSVlvR29qWi12M3VyOW1WRFBfLTdFTTl5elI2UTlGU1NaXzA5S2Fkd2pjdFFnMzhqYUFqeEJmc3kzZmJMYVN0VXNkcm42ZTFuZ2ZRWTVYOUxCZmR3RVk?oc=5",
      "publisherUrl": "https://www.konteks.co.id",
      "source": "Konteks.co.id",
      "summary": "sempat beroperasi di vila kuta utara dua wn singapura sindikat lintah darat diserahkan ke negaranya konteks co id konteks co id",
      "id": "f659b93778289ef2",
      "domain": "konteks.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5656a74e10e73b74",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Skema Channeling Jadi Strategi Baru Penyaluran Kredit - Media Indonesia",
      "url": "https://news.google.com/rss/articles/CBMimwFBVV95cUxQU3N4aThtWmdSanFPaUdtLUl3M25VTnlrd3Zua296dXRBdDBxd20td3ZkcWdtemw1SHRYcG5UVXhTdHc2eTZzaWE5VFdlT0JuZ2ZtRkxVblhWUUxQajJHeGlBQldzWUhzQ05qY1BJb203U0Y0ZGZ2LV9Hb0RrTFp3bjU0Wi04MHBYTWZubzMyT3lDV0pzdTZYM1hqUQ?oc=5",
      "publisherUrl": "https://mediaindonesia.com",
      "source": "Media Indonesia",
      "summary": "skema channeling jadi strategi baru penyaluran kredit media indonesia",
      "id": "19870f32e44bacb9",
      "domain": "mediaindonesia.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-edc7d2b32a5bce08",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Tim AFTECH Silaturahmi ke Kantor Tribun Manado - Tribunmanado.co.id",
      "url": "https://news.google.com/rss/articles/CBMilgFBVV95cUxPZjhVOXhBYS1mVENLeFdrOUdya0RFV1JOLVBOMEdvTkZXM0NtSFNTVDVvYk9MQ0tUc2t1SFVIWEZ6UktHYnlsU0FxUTBoUlNraXgxSUZ0M1RvbnZGQmlLc2tNUUJaWEpwaVJ4UTVNWk02X2RUT011UDMzc0VIXzNRalpjMGVOeTFKczFNTU8tOVhWWk9WUWc?oc=5",
      "publisherUrl": "https://manado.tribunnews.com",
      "source": "Tribunmanado.co.id",
      "summary": "tim aftech silaturahmi ke kantor tribun manado tribunmanado co id",
      "id": "85037942c2be2448",
      "domain": "manado.tribunnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e19e15a11cf77aad",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Utang Tembus Rp106 Triliun, PKB Usul Penghentian Permanen Pinjol - Harianjogja.com",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxPRE1uUndJank3RGJJaFNfN2wtT19aaWU5S3J0ejhEMVhrTlV1RWlfdUtjTnFxRm44TDdxWnhGS3hKVzVJZFFTbnhTVWRKWlVPOVZSbWNhT1pXQXVMMWs4dWNhdDc2VHA0ZlM1UFlQX0dJa3k1aFpsZ25BTERSdTVMeHIwdFBmMG9MNFlQc2JCMW5IY21jUWVHaVV6OHlIaEdRbS1XcVpn?oc=5",
      "publisherUrl": "https://ekbis.harianjogja.com",
      "source": "Harianjogja.com",
      "summary": "utang tembus rp106 triliun pkb usul penghentian permanen pinjol harianjogja com",
      "id": "a02875abac5d9570",
      "domain": "ekbis.harianjogja.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-34c7030823c5a8d9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Wakil Ketua DPR Cucun Pasang Badan Perjuangkan Aduan Korban Pinjol - kumparan.com - Kumparan.com",
      "url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxQRS1MYXowT1RucEEwVHRDb3JIcFVPYzZ0bzlsdTRMSGhVdTR6Q0tTekVxeEZ4bmVkZExTTUpCUDNrOXdnXzVibHlMN1p1emtjcFoxY2NIc211N2JldU1oaHFKSkxweGNodnNDaTk0Rjhac3Z0dHRMa19zTWF2Rm9mUmVUb2pCYVFleWRsaVZTRFVFVXd5Q2x6cHpoN0xaZ19QNnI2UFZMZmVjX2R0QTZYUmN30gG6AUFVX3lxTFBHRzd4SVVnTWo2LVVVdjZBODlUOENOVFBKN19ad1VIdUVkT3FZaEx1eGdVVG5EbVlQTmNxSGlucWJlWGlfNFhHQlFHeHJDNWdVTS1CZkZFdnBya1pXRm9tUEZCU3FtQTljVFg0TFdNTDlzemw2cW5PNTJ4SVl6MUUtQlBQQXp5ZWIwZGtSRmdMV29NYS10dFJJNnM0aGRiTGVIbmxLbnktV29uQWx3b19seFVYZWg1N3U0Zw?oc=5",
      "publisherUrl": "https://kumparan.com",
      "source": "Kumparan.com",
      "summary": "wakil ketua dpr cucun pasang badan perjuangkan aduan korban pinjol kumparan com kumparan com",
      "id": "24fea9d8d847c457",
      "domain": "kumparan.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 61.9,
        "label": "mixed",
        "negativeWeight": 1.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-278aa93214050283",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Wakil Ketua DPR RI akan Datangi OJK, Komdigi, dan Polri Bahas Pinjol - Integritas News",
      "url": "https://news.google.com/rss/articles/CBMimgFBVV95cUxQZUlHZWNzM25QTFQ2c2ViNDY2N2JGSlp1c3ZobDFoVXZvWGFrQWFiZUJudEVQSWVIT1NpSE96UDlvclVyMDZONnE3Sm9nUWJjbmxzRVZYYnNXT0lxR01TTF9YaklEdjkwel9OWEhFc3JGUkw4Nm1jdGx0S1NNU1BTakVvTEVOODJPaGtYZzlFM09GeWxuTXltRnZR?oc=5",
      "publisherUrl": "https://integritasnews.com",
      "source": "Integritas News",
      "summary": "wakil ketua dpr ri akan datangi ojk komdigi dan polri bahas pinjol integritas news",
      "id": "83f48cd653bcb395",
      "domain": "integritasnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7d0893c2b7cf1ad0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Foto : Jangan Asal Pinjam, Ini Daftar 94 Pinjol Resmi OJK Desember 2026 Halaman 1 - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxOdEN6allvdFFHOVFjeEtNdndGRzE4RFdfd19MSjJQV1hOa1VkS2U3QXBWbG9uOVBGVEV2Umw3LUtBSy1HcE1JZ1pmaGpRUGx4cWYxZ21HWWlFSGtoUXpsWDFDYkJnLWV0aEo2X3Awa0h1R01pamI2SmZhbzNGa1dxTS03MFZjZ0Z4Rk9MSFlFZUkwU0RGdlhoT1V0Nzc4V3JiOHBGeGdCdmNUVFRzTnhhOGlxZlpVZGxLSWFRU3hRWQ?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "foto jangan asal pinjam ini daftar 94 pinjol resmi ojk desember 2026 halaman 1 kompas com",
      "id": "e29b456fb00c698e",
      "domain": "money.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-65a72331d30bb7aa",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Foto : Pinjol Resmi OJK Desember 2026, Ini Daftar Lengkapnya Halaman 2 - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxPTjJHZGRHOGZLSU1QRjhDc1lkZ2lXdGVJUG5vTVpsYkhSS2Jvc2x6T0ZLSXpDREFkT1lwbHJtTDNxYUNDT3hnRHJFMjA3WS1DYnVBcW1UNEhKX0Z4NjNldUFFejEwVGNET1BFenpUdXc1WnVFcjR6SUVQbms5SmFRZUFPdzgySHM5MFpyS3hUUDYzc1RTNlFTaUNuRlBDdUVrMnY5NjRubFA2UWNwVG50Mw?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "foto pinjol resmi ojk desember 2026 ini daftar lengkapnya halaman 2 kompas com",
      "id": "839977de88dd9389",
      "domain": "money.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e14e3268c59febe8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Iman Sukri DPR Minta Komdigi dan OJK Berantas Teror Pinjol - https://www.indonesiainfo.id/",
      "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxOLUFfTFlqMWh3bkdGMEdiQ3NHWTJfX01EU3hYeXI0cENTeVd4SlB3R2tUS2JfdWhubHNLbHE0Q2pYWU1raWdUSF94Zl9qUE5fTTU4aEFXRk5BWHN3TjljSkw1WGNBTzdkVWxFR2o0SW9LYW91SHhzWVFBNkhNdkFyNEpkbUhac09KYTZ0eW5yaDVvVmotb2YzS3R2U1BRbXVPcEpB?oc=5",
      "publisherUrl": "http://www.indonesiainfo.id",
      "source": "https://www.indonesiainfo.id/",
      "summary": "iman sukri dpr minta komdigi dan ojk berantas teror pinjol https www indonesiainfo id",
      "id": "0010fb6663e22a5d",
      "domain": "indonesiainfo.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 2.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b89e874146028c35",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-09",
      "title": "Kecam Praktik Bisnis Lintah Darat, PKB Desak Pemerintah Setop Pinjol - CNN Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiywFBVV95cUxQMVYxM3ZzbXQxa3pXYmh3clM2UmVaSV8zd25XS2RmdFFERFNjZnhTeEYxODJXWTIwNDNkRHZtTG9yNThMZUZZejJxTkQ4aXNOb0tXRHhhdVJjUlZNRll4d1Y3elBQVlhXSDRPVmxjUmtiZ1ZlbDc5a0VNTEh2R0t5QmRpTWl4N0JVQkVRaDc0WFhVTkJsZ2Y5MXc0STBrZ251SVE1VkZCSHhTTno3dlFBWHFZMVRvVlI3NkM1VTBTOXFlQmdTcl9FeFNmZ9IB0AFBVV95cUxNNFcxRXlUTXBMaFMxWTgwQmR3cWlmWXJIS1BUVV95NjhGTUxHWXFHVWZQNUw3bU1NcXpFcDdacmZRNGxsVHBQNG5jRjVmYk9qX0pLZVozcGk5QTA5cHpxeHVmMDVaT3B4SXBhaVdKWi03ZXlvZlJQVnNxVkZhNGNLR21kOVBBYU9IZmtSYTdJYUNyeExlRmlnRjdmOGZYTUY5dUpVMVUxWXZHRWtmZjNpbUxOV2dDenBUdW9MSHFZenlMN3o1MnI5dGhfMWU5Z1la?oc=5",
      "publisherUrl": "https://www.cnnindonesia.com",
      "source": "CNN Indonesia",
      "summary": "kecam praktik bisnis lintah darat pkb desak pemerintah setop pinjol cnn indonesia",
      "id": "7abd4867609df34d",
      "domain": "cnnindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-53fe18e2c977bc2c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Kontribusi Kredivo ke PDB Diklaim Tembus Rp 33 Triliun, UMKM Jadi Penopang - InvestorTrust",
      "url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxPN1JYR1pBYkRTV1ZXWWFXbEtGOGlaaTMtQm1SdlNXaFVFSkV2X2NHWHMydmJXOF92TlpVbmdMWjBnUDg3cWgtek1paFpyakJreWZsN0N5YVFaTFlFejk5bTVrRktDaWNHbVVxNUhUOFM2enEyZjhha3V3T21IVlREa1VxOW41ZkFHQlVLUno3ODVlZk83YTc4eU1ZMU9tN0IzcXF6U19DWW5nTGsxRDBEa0VuWE9sUQ?oc=5",
      "publisherUrl": "https://investortrust.id",
      "source": "InvestorTrust",
      "summary": "kontribusi kredivo ke pdb diklaim tembus rp 33 triliun umkm jadi penopang investortrust",
      "id": "9e170e01477150b6",
      "domain": "investortrust.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-233765d2c1a99ed8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Korban Pinjol Mengadu ke DPR, Cucun Ahmad Janji Tindak Lanjuti Aspirasi - Media Indonesia",
      "url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxNUldxa0RJS2UwQkpudUU5c2xYMnJDTDd3cDR6cS13V0xLdmk4ajgxekZkaTFRT2VLMFhHQldtTVlIYUF0c291V2ZuZnE5Nml2WEhLZDFOVVMzV1gxR3FzYTlhVVBSOEYwbG5zamk5bjJ0MG9OWDlmT0I2UFNFVXdoN1lVSmZYN1MwUDVhc2Z6VlRQTWlRcnQyZ0cwZ3hOQmFNa0NWNFYwNDh5c2dNcjFrTkl3?oc=5",
      "publisherUrl": "https://mediaindonesia.com",
      "source": "Media Indonesia",
      "summary": "korban pinjol mengadu ke dpr cucun ahmad janji tindak lanjuti aspirasi media indonesia",
      "id": "acdb1cce5322e25b",
      "domain": "mediaindonesia.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 61.9,
        "label": "mixed",
        "negativeWeight": 1.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-194e1b68e2d390e9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Kredit Macet Pinjol Naik Jadi 5,93 Persen, OJK Beri Sanksi 3 Penyelenggara - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMizAFBVV95cUxPNTNLYjBrUVNsVGllSG93dV82Z2RaMlMyb2NQeG9zYXg3d2dQZjVueUJDem9fbEt2QXdiSzB6R0FSYmxlaFo3ZFdJZjNLREVDZWdrSUd3YXlWVlBiOWQtelZ1QWtLTnlUZmNfNmFBSjJkcUI0LWpDemRUcUN0ZmZfWnktVUZvbEpUVDBXeE91Q2E4b1pDaXFoOWEwNnZCTUY5NU5qdnNUdmF3UzNxV1NKZ3FqRFUzM1NPMmhXdi1NT2xzZl83bERhTWl1WDI?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "kredit macet pinjol naik jadi 5 93 persen ojk beri sanksi 3 penyelenggara kompas com",
      "id": "b049b01fb719169b",
      "domain": "money.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 68.9,
        "label": "negative",
        "negativeWeight": 3.5,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-658ea5f5a7b66638",
      "eventType": "regulatory_action",
      "eventSeverity": 0.92
    },
    {
      "date": "2026-12-09",
      "title": "Legislator Minta Pindar Tak Ikut Disalahkan akibat Pinjol Ilegal - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxQSkRBVnB0eWJmVW9nR1Foa1VTWDRIS3JQclZzSkpTS1N2MDRqWUcxWl9COEhhVm9VY09iNnc4ZEktOUpzTnRWUHFJTXFiMDZQQnFsZmxpRnd3QVlQNFQzdnAtVExlMktXMzhUNWNadGszak9GRzd2VUljMW1FOW4xQ2Q4RTBXcGlIOXAxUkJsTmlIclJPN3V2LTNwLUVRc1Jibm5JVUdmZXdBQnVzbG84T1QtSlRNZzBuWTRSUnF0UDFXUQ?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "legislator minta pindar tak ikut disalahkan akibat pinjol ilegal kompas com",
      "id": "409b8e20e054440b",
      "domain": "money.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1a73e6a2912b0caf",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-09",
      "title": "Mengenal Skema Pendanaan di Balik Layanan Pinjaman Online - IDN Times",
      "url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxPRl9xZnowX1lTZHJjNUtKQUI3VUgxeWpIOGJzaDhyaW42SlhWVk1ZQVZoT1JFOGVja2t0UWlkWGNEaUkwOUVBVWN3blNWQy1GcUdrUW5kNXdmQ3VzQzNub3VpcGNYSU1YUHRFXzhxcUFGUG1paWkydUM0NjZxVnk1M0NMVmJ5c2VOUjd5cXFsaW91Mk9zNkgxZ01OdHQ1N1ZuVmtiTDVtd09IOE51NkdPSm5MRy1MZ9IBuwFBVV95cUxQMXRKSGFjZ0xQaGhOX2dEcUx3YTN2LVRnUXJzMHhFem42a1FXOUg5bklSbzd0TGkwZWhhdFFIR2Y1T1Zsd3llbUNTU0xNRjYzb0ZvQWs4UUs5MU9vcm1yMzNZOEZBeXRGdmFkSGM2QVdTZWVuM29zSm85WXp2ektUOE5WMVVVbUIwZUpVQ1pvRzNQTFhKODhsLTlkbkgzTE1nQ1BrWkR5MmVsZ3RxYmtzUzRvdDJXZ3Vvbmxz?oc=5",
      "publisherUrl": "https://www.idntimes.com",
      "source": "IDN Times",
      "summary": "mengenal skema pendanaan di balik layanan pinjaman online idn times",
      "id": "2eae4e12fd6268e0",
      "domain": "idntimes.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a1d6faaf2bf2b91c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Misbakhun: Pinjol Resmi Bayar Pajak dan Serap Tenaga Kerja, Jangan Dihukum - detikNews",
      "url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxPY3hLMFFTb0l4WjBvX3c5YmJqeGRzR2JVQ2pnRk1vQU9Rd1VEOEdrejRyYy1qRW1qekhoWktSWU1FV2hJQWFEMXBMU0FUbjBYRkJsT20zam5TZ1d3RGtuLUwtSkZqMWJXT1pDNVNmT1NnWVZ3bUJOcnpIY2k4UkZ5ZGMxcWZiV0NIZ3NHMDFJV0pvZFA2OHA0aUVacDlWOTVmRGpwbl9BYVNrMTlHcmJxbmRB0gG3AUFVX3lxTFA1ZEE3YUp0VGU1RG1MbHJlVFNjVmdudFBNemhNLVZmUWpLdW5lSF9tNERZZ0FLblN1SjNhS0Q0SDFOLWZYU0lnUGNCeUZnbGlpY3Z5dUdteDl1czg0TDIwZFhpQ29DWjRDTklYeUdIN1MtVklROFB3Y0hiSFQ0QVE0emZDYWxWc1ZFRjBoNmUzQUlBWmZ1MlVURzg0WU9RY3lpX28xRWpVeVlHbng0M3dQZ2V3NU90aw?oc=5",
      "publisherUrl": "https://news.detik.com",
      "source": "detikNews",
      "summary": "misbakhun pinjol resmi bayar pajak dan serap tenaga kerja jangan dihukum detiknews",
      "id": "f5fd32c3fef7bf1d",
      "domain": "news.detik.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6b0f7e98b3ff9304",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "OJK Catat 94 Pinjol Resmi Berizin hingga Desember 2026 - cwibc.co.id",
      "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTE5kNk1ZajBITzl1U2ZhNDF1ckMtd1FySW1oTHhaeHVQUEFkV296TmphSndyT1lqWWl2b1A0SDI2cjk2U0NqVnRJTnVmZFdSREJhR2FqQ0dOOW9xLU9qNzNUOVQwb0JSeDZLVzc2ZDA0NVU3Y3hkdVlfN29vSlpPUzA?oc=5",
      "publisherUrl": "https://cwibc.co.id",
      "source": "cwibc.co.id",
      "summary": "ojk catat 94 pinjol resmi berizin hingga desember 2026 cwibc co id",
      "id": "4f52c6968793fabc",
      "domain": "cwibc.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9830cb33e29b0095",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "OJK Catat Pembiayaan Pinjol Rp 106,16 Triliun pada Oktober 2026 - Limapagi",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1QR0I2eTExZF8xbVVuZVBFTDlpWU5LTmRvaFY0S3RvWVJrYnV0T252RVl1Z2JaYU1RYTVORVlhZEFocG5aaTRRMzNua2RkNnljenAwSTBjVGFGWkQ4ME9yQ01ZTy15YUF1MUE?oc=5",
      "publisherUrl": "https://www.limapagi.id",
      "source": "Limapagi",
      "summary": "ojk catat pembiayaan pinjol rp 106 16 triliun pada oktober 2026 limapagi",
      "id": "d065695a18dd750d",
      "domain": "limapagi.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3b221f049ce9c2c8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "OJK Mencatat 94 Pinjol Resmi Berizin hingga Desember 2026 - Limapagi",
      "url": "https://news.google.com/rss/articles/CBMilwFBVV95cUxOOFRuSjZaSkNuajlkMG0yZXJ6LWR1MGJIVjRVaEJPYWdTUVZPU2l0UXJ3N3NqVUNIMEwwRDJRRklscmdqWXMzTnNaa09yRW56RUlzb1lUaTVHZFJKLVZURFBlTlpyUkQtNjFNNW0xMWFzWTluRWNsQWNXYlFhZVhSdVJXWlZXMUxwQ0k1bk9lY29FNEFGb2Jn?oc=5",
      "publisherUrl": "https://www.limapagi.id",
      "source": "Limapagi",
      "summary": "ojk mencatat 94 pinjol resmi berizin hingga desember 2026 limapagi",
      "id": "e1e4a789d73c6008",
      "domain": "limapagi.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a20614b5827be25d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "OJK Terima 110.345 Pengaduan Konsumen Jasa Keuangan hingga November, Mayoritas Pinjol - TradingView",
      "url": "https://news.google.com/rss/articles/CBMiZkFVX3lxTE5ZaUNzV3E1bEdGSXR2OFNZa3VJdUxkY2Q0VVFSSU9rc0lqbmlCLUw1QkJvWnZob2FJYXNnSXh6T2VHdzNna0V5YjJKNEFoSW1vOHB6MXN1ZVZCdkJCaEZ1ZmdqMW43QQ?oc=5",
      "publisherUrl": "https://id.tradingview.com",
      "source": "TradingView",
      "summary": "ojk terima 110 345 pengaduan konsumen jasa keuangan hingga november mayoritas pinjol tradingview",
      "id": "0282a1d9b8798054",
      "domain": "id.tradingview.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3cd1acbeb8333fc7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "OJK Terima 40.965 Pengaduan Aktivitas Keuangan Ilegal, Investasi Bodong dan Pinjol Mendominasi - imcnews.id",
      "url": "https://news.google.com/rss/articles/CBMizwFBVV95cUxNSHpYaENkNmJLUkJMb3V0LWxueWhNZFQ2bGdKNkpickgtMmJrS1lEd01hNTJ6ZVFvNWNtNDdTLWktYXNVOU5oWVFqa3BlUTV1MUVWS3E5SFNtLUp4VFpVZE5WZlNxNi1EOVRTNVBQQ2RuZlo5aEhrOFRyV0R3VzRmdkJlWlNRQWN4Q0ItZWJXV09pakVIVFlLRklUc213aG5JYzZaU1l3TEhZdkdCRnRhbG1HRUZLYXMzdGloYzVhd1NkRHBaUG9vRFhjMmp2Q2c?oc=5",
      "publisherUrl": "https://imcnews.id",
      "source": "imcnews.id",
      "summary": "ojk terima 40 965 pengaduan aktivitas keuangan ilegal investasi bodong dan pinjol mendominasi imcnews id",
      "id": "cb2fa081c7a967c2",
      "domain": "imcnews.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-fe371af13d3ecf43",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Penerima Pinjaman Kredivo 96,9% Berasal dari Segmen Usaha Mikro - youngster.id",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxNcFRMWHR4ZmtYcEc4MkxGZEhBajZIWFFVTVd4OEdLbkdnRVlmaTU4aTdCeTFHb2l6MlV0WWdFel90SEFHclNtbGp3dW5PRXA3eU4yTTlVNVBKd0IweVplczQ0R2UyN3hfMklYemxudUlLX29FNlZBb2lwbmFzSjhBalcwLThXYUtXdXB3SThxQlJlWmVhU2tlVUpnTUJVeEx5dTVmNWl2VE9QQktyTUHSAa4BQVVfeXFMTXBUTFh0eGZrWHBHODJMRmRIQWo2SFhRVU1XeDhHS25HZ0VZZmk1OGk3QnkxR29pejJVdFlnRXpfdEhBR3JTbWxqd3VuT0VwN3lOMk05VTVQSndCMHlaZXM0NEdlMjd4XzJJWHpsbnVJS19vRTZWQW9pcG5hc0o4QWpXMC04V2FLV3Vwd0k4cUJSZVplYVNrZVVKZ01CVXhMeXU1ZjVpdlRPUEJLck1B?oc=5",
      "publisherUrl": "https://youngster.id",
      "source": "youngster.id",
      "summary": "penerima pinjaman kredivo 96 9 berasal dari segmen usaha mikro youngster id",
      "id": "ff6391a2f64e8f09",
      "domain": "youngster.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-96ff2e85e7e64fcf",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Perbankan Tetap Aktif Menggandeng Pindar Meski Risiko Kreditnya Melebar - KONTAN",
      "url": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxNUkZTTHNhMEdsekZWNjVVbWVJWTNVQWlmYnhsRUxJWldyZGxEZXQ4d3JiTDZSc21Nbjc5eUhRUHFNQ1djWlFKN20xRHRCZVo3X0dFZDVrdWE2YWdXcE5qMEhMeVBJUTNLYk1YN0JRaTlsaVQzQk05cFFUUmFUNlJnVHdIRXVCZUdYTmFoU0tNS1NIRG1kXzhwVlJyb2IxeGkzNmlIdUhfVk4?oc=5",
      "publisherUrl": "https://insight.kontan.co.id",
      "source": "KONTAN",
      "summary": "perbankan tetap aktif menggandeng pindar meski risiko kreditnya melebar kontan",
      "id": "b2094118da98aace",
      "domain": "insight.kontan.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c60e9df380835e41",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Pinjol Ilegal Bikin Resah, Aduan ke OJK Tembus 43 Ribu - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxPb0tsTVBNeldzbUpZSmx6Um4zMXZqTXFoY29pQXJsaGFJMGtZel85SmxDampCM2hFQ0dkMHpXMWdFckozN2piSno1VGF3MFFuSVJIZHBfWXVBcTE3VjhXZzlxZGcxQk5DNzdhMHB0d29GN05od3FkVzlaQjJGMV9Ed0NrSGQ5S3ZDLXEwZC1GTm1sVWJRVjIyT3lSQ0pSQWpaWnRDRml1UEdoTTRFTmplN19qZGhiQdIBuwFBVV95cUxQVzdPY0tKQjVydjA0OTZGQ1dRZzhFOS1yc2Z5V2dMNHRrTVFOMk9LcGdXZHppMWREbXdFNWtpUEZPMnhDOFZqYlZjeHZtS0NxNDM3N2taTHhVc3lYSEZ0YllpQlhWb202N3pkc1FlSXF4NFlITWx6YThucGlQdHRsTWJPbVl4YWh1bWlySUdJeEVLb21RT0Z3Sk9LQ01ZWmpVN2VWTmhXSDVQazZLRUE1X243QWRNWHhjckdz?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "pinjol ilegal bikin resah aduan ke ojk tembus 43 ribu cnbc indonesia",
      "id": "69f0d56ab9e0af11",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-29d1a09a0a999f6e",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-09",
      "title": "Pinjol Resmi OJK Desember 2026, Ini Daftar Lengkapnya - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxPazJUc2c4bDVxWGFOZVhSQi1rRGlzemFDaTFQYW1Qb05rcEhCc3pUTlhENE5maFRoRVlMc2lyYlFkbkFCVWtNMm5qQ190ZE0zWkhXa09WOE1aUHpWQUN1MEJSVzB3cHdqM2Zfak5CWURmOWc4aV9MYmMyY0xUOG5wMWI0R3dtdXpwVWhrWXgyZ3hNNUFjVjU0MjZxR0FMNk5rbllLYnFn?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "pinjol resmi ojk desember 2026 ini daftar lengkapnya kompas com",
      "id": "bea0057d0014ac15",
      "domain": "money.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-803d4e567c08478d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Polemik Pinjol: Teror Tagihan, Budaya Konsumtif, dan Desakan Penghentian Total - rayatimes.id",
      "url": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxPQ3FfM0NPVk5LVVl3NGJTY016emRjSFVRMG44ZGdCd2dQYU1KQzVNbjNOc1hyeWxBOVA0Wm1jWmJnVERJeGdURGwyMjJHQlBDQU1vT1Y5amx0d18tMXdkMkYyTF9BYmlXV0hrWVNpS1o4WVpWV0tLOGMxTkhmOTNSQ1dhUGNGNjZNVmpaTjJOWG4telNZVWdEQWdqazdQaTZGcTN0eTROZ0U?oc=5",
      "publisherUrl": "https://rayatimes.id",
      "source": "rayatimes.id",
      "summary": "polemik pinjol teror tagihan budaya konsumtif dan desakan penghentian total rayatimes id",
      "id": "157cd02b8faee389",
      "domain": "rayatimes.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 2.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8256728c9810f477",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-09",
      "title": "Satgas PASTI Stop 1.199 Entitas Pinjol Ilegal& 267 Investasi Ilegal per November 2026 - TradingView",
      "url": "https://news.google.com/rss/articles/CBMiZkFVX3lxTFBUZGl2dHZqSTBlUFdMZkpMOXM3ZTd1LXJTNVNkWl9DUjY1S2dZSFAySUNDMldwSHBvMTdSSkhZU2ZlUmVGN0N5QmRxbmlSSktQUjBkMmwwdGM0NFk5OGRUVGNOWXFDdw?oc=5",
      "publisherUrl": "https://id.tradingview.com",
      "source": "TradingView",
      "summary": "satgas pasti stop 1 199 entitas pinjol ilegal 267 investasi ilegal per november 2026 tradingview",
      "id": "97cd7c8c1f605890",
      "domain": "id.tradingview.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1fc3bcf069d2877c",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-09",
      "title": "Soroti Tingginya Pinjol, Ketua MUI Dorong OJK Perkuat Perlindungan Hukum | MUI - Majelis Ulama Indonesia - MUI - Majelis Ulama Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxQVHhmZUVVTUhNNzhYMnQySEtObkhSSUNOQlpaVmhsVDBwMENscU81QmtHc2dTZEFlS3plS1ZMMk1mZlRfd2poanJHN210ay1MNmtfUTBscjZ0THlhNWViMUZBd0xoWnVoMGlVRWNHam5NTnhxNk5FN1dBRDJtdFpsdXdGdC1qb0NDNzBSNHIyb3ZFUkZFUHQ3Sjg2U244Q1AtN0Q4?oc=5",
      "publisherUrl": "https://mui.or.id",
      "source": "MUI - Majelis Ulama Indonesia",
      "summary": "soroti tingginya pinjol ketua mui dorong ojk perkuat perlindungan hukum mui majelis ulama indonesia mui majelis ulama indonesia",
      "id": "657e9035fed282d8",
      "domain": "mui.or.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-fd0cff33c7c15274",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Tak Hanya Ilegal, Ketua MUI Soroti Pinjol Legal yang Memberatkan Masyarakat - Integritas News",
      "url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxQQ2E4TFZXYVJ3cGxjcDVDRTJsZzdQV3JUUnctcm9CVkJvNWRGRXMyT0ZYRFRPdm1KUmk2QzdOc3drME5pb0J0VVRHc29faHlPZHJLdW5CeVNSY0ZPUFN3MFlEYmtmeXdpamhfTEpqeC0zNDRSRWREZFQyanowTWthRzNudHFUSUM0R2wwQUUzR09YVjN6T0FQN2MyT2xUSEp6Qmc3TA?oc=5",
      "publisherUrl": "https://integritasnews.com",
      "source": "Integritas News",
      "summary": "tak hanya ilegal ketua mui soroti pinjol legal yang memberatkan masyarakat integritas news",
      "id": "be84b6275482b05d",
      "domain": "integritasnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 71.0,
        "label": "negative",
        "negativeWeight": 3.5,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e33d171e294284c8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Teror Pinjol Ikut Bikin Trauma Anak, DPR Minta Tutup Seluruh Operasional Pinjol - Konteks.co.id - Konteks.co.id",
      "url": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxPbTNsbHFDTGp6bTBXUTdGZS1ZUWpLOFlmSnFnWGkwRmJ2Vzk3ZG5NblZuNXFGcmE3T2VVMEZZUllKWnExOUszLXpVaFZ3WHpGVzJockwzQlBNTjNIRnhGRk9KLW13SXlXenVCYmstUy1tWmVabkdSM0RDREw4TUxWZkVnR3VSNVNoa0NCQW1yU0ROYXZoWmp6MlV0cVZnalNoOGY4Qm9saUYzVVZjNF96Ny04Smp3Qm5pUm9UWjFRM3NmZ9IBxwFBVV95cUxPMlBEdDhMTVEzUlZqTmJFWU94YmRUWFoxOUgzRTlMRGl5VDV1a3h6WHlVRHV5ZDctTTU2Z001bUc1a2NQWmV0c0l1MHdKNm9ZSUdIMHVVMDRvSTE0ZVRiNmtYMzFCM1ByZ1Y0UFI3SndzYnZjT0tHZEUtM0p2YTFUNENyZGlVaDFETmZuWUwxRVhabWhaWTlaTGc1VjlRU1pPZ2dBU2c4dUxhT3VibkFIeWFTWHU3SnNkUHV2YldzSm83dTE4VjM0?oc=5",
      "publisherUrl": "https://www.konteks.co.id",
      "source": "Konteks.co.id",
      "summary": "teror pinjol ikut bikin trauma anak dpr minta tutup seluruh operasional pinjol konteks co id konteks co id",
      "id": "c5171bde9d338538",
      "domain": "konteks.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 2.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0ce50d9d76d8bb95",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-09",
      "title": "Utang Pinjol dan Multi-finance Makin Menggunung, OJK Ungkap Angkanya - Pentas TV",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNWURWVndkamowZDNkY2Rma2Z1WDc2ZVd6X0hENDhrVEY0aUtSMDRVOUtZTUYzTUVZV2NSaGg0S0tscXhxRWEtRWMzVVBYT1ZMeFpVQy1rallucnMtMHU5Q3N0VnZtRm1tdEFBRTdGclNtMm5RYWdaM0ltTjYzb1liQWlwck5NSmpQZE85MGE3TV84ejhxZ3k4SlZNX1I?oc=5",
      "publisherUrl": "https://web.pentas.tv",
      "source": "Pentas TV",
      "summary": "utang pinjol dan multi finance makin menggunung ojk ungkap angkanya pentas tv",
      "id": "78dc76d8f4f5790b",
      "domain": "web.pentas.tv",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cc7021f147fb147a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Utang dan Kredit Macet Tinggi, Tutup Industri Pinjol Bisa Jadi Solusi? - CNN Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiywFBVV95cUxQRHFydmhabzhkaWxGZ3dfUy00dG1NaXFndjFVUkEzR1doamtPN2dmWC1namtfUkJCUVpJRU43cGh1a1BmbGRBZ0J2VGJmaVplVGxIXy1sX0xoLURJdE11R195UTlQcUVVOVd6MUI1VmhSR0ZfcTQwUkJGbXdHcEJnS001c3dhZVlCQXZKb2FZNlNQLWpYX29NVkpOakNSYTAtdEdmVG82ZFBqdWd3a0txZHltcXlqZGNIdVNTTng3NjhVaHpRTTNidXl6RdIB0AFBVV95cUxORHBDNHoySE05N2UySzU1Y1FEUlJHbks5TWU5d3JBVGlZbkNhVmZpcy1ETTEtQk9mTkhsQmg0dnQ4WHFMN3JQMkZDQzU5MVZXWUNhQTJyanB4T2E0QkJLNlJRajR0TlpzeWx6NXN5cnk4T0dVc2NUZ2NPUURfeFBGNFJNek04QVFaYXgySkZxbEN1ck1Ddl9ub1pnOXlTNzlOb21MZnZMc0E0X211WmpjOUtlS2RVdVVnNWlLeDIwQUt1RzVSa0xBVHdLRFhzNnFq?oc=5",
      "publisherUrl": "https://www.cnnindonesia.com",
      "source": "CNN Indonesia",
      "summary": "utang dan kredit macet tinggi tutup industri pinjol bisa jadi solusi cnn indonesia",
      "id": "ffee6c15f86c7538",
      "domain": "cnnindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 2.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1b66e5cb87ad1a68",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Video Data OJK: Utang Pinjol RI Rp 106 T, yang Gagal Bayar Naik 2 Kali Lipat - 20detik",
      "url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxNREFPWUl2VEttaUxWZ2QxX0E1cU1qdGFqSEQ1emwzY1NXMmVjMVI5Vk96dGhQdTltc1hGRC0wZzBlNWlDNGttV19od2tqbkhZQlQxa3loWnd6NERqSHA5Wm82Z2J2WWRtSGdFWHVpUEk3UFhGd2ZmSUw0NUh0bkduRGZtY0FUalMxNTdEODZPVmtTeXRhYVJINFYwYUoySXNJcDRjdnVSOGJvN2xOUmpkR3pKd0dWN19IRFUza2tCSHlUdmdt?oc=5",
      "publisherUrl": "https://20.detik.com",
      "source": "20detik",
      "summary": "video data ojk utang pinjol ri rp 106 t yang gagal bayar naik 2 kali lipat 20detik",
      "id": "650625fede31be9c",
      "domain": "20.detik.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 66.1,
        "label": "mixed",
        "negativeWeight": 3.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-bf685a04225b2380",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-10",
      "title": "Agar Tidak Salah Pilih, Kenali Aturan Pinjaman Daring Resmi OJK - MetroTVNews.com",
      "url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxORWZaT284QXpPcWVhdXpOemVzT0NjVl9tSmxyWTNOdDZteFlRS1NZcUh3RUpjdlg3enBhZnlpb0xvbEptVWF5UE9YT0JwUHA3QzM0cnROWS0tQS00WTluNXR0aGFVS04yVzdmSHl5WVVPZlZjUFp2d3RGMC1kRVE4V0JhUzBCMzFhaHI5WmhpekFWLW81dXJuN21JcFZEMWN3X0lESndzZw?oc=5",
      "publisherUrl": "https://www.metrotvnews.com",
      "source": "MetroTVNews.com",
      "summary": "agar tidak salah pilih kenali aturan pinjaman daring resmi ojk metrotvnews com",
      "id": "3d483885ea1d70db",
      "domain": "metrotvnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-75c4851a52f32bce",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Anwar Abbas: Pinjol Ilegal Tak Lagi Bisa Dikategorikan Lintah Darat, tapi Perampok - SINDOnews Nasional",
      "url": "https://news.google.com/rss/articles/CBMi1AFBVV95cUxPMllyVG1kMWF5UHVkT091dmhKcTFuRWtPR25WZDZDRW1xd2JRYWE5RmVhX3dGamMyS3c1aG9BeERmbVFOMXNDM1RaVkNfM0tGUjdjSklYNkRMczhBcVRHU1pIZEhTejR1QjV0aEFLN2VManpsX0ZzaDNNNVZ0MVJmdHphRDZoeEFTb0p4TWpZWU83QkcwWHo1bnE4N0JPLTV0TUp0NmV3UGw0bTI4dVcxUU93UnFOUkh6cGxmZXY1VmoxN1NhaHJfQjZHZlNEVFNPR0x3atIB2gFBVV95cUxOLUtUZ2p4ZGE1ZFB4OW5TOE9wVGxDeWpsYmQtdjBRaVFWNUpDOUNmV0otTlFwR0NrWElsLUljSHBXcnU0MUF3YTFHTUFiSDAtZlNKUjBSUzkwbEI3S1J4WGlGNDlyQWc1ek41WEFWTHZHaVRFT2RJR1poNDFxOFFNV05vd1M3eHdyTzBwb0ROaHo1bFBsX2poR1NjS3JpTDl5MnNBdzAtd1lmSV83SGRmX0tpQ0lCd0dJTE54TTZIWkFPMjN0N3gxRXlTUExjSTd0aWc3VzkxVmJuUQ?oc=5",
      "publisherUrl": "https://nasional.sindonews.com",
      "source": "SINDOnews Nasional",
      "summary": "anwar abbas pinjol ilegal tak lagi bisa dikategorikan lintah darat tapi perampok sindonews nasional",
      "id": "63437764316ba16b",
      "domain": "nasional.sindonews.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4d48ee723720ac7f",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-10",
      "title": "Cak Imin Desak Pinjol Legal dan Ilegal Dihentikan, Utang Tembus Rp106 Triliun - Radar Surabaya Bisnis",
      "url": "https://news.google.com/rss/articles/CBMi3wFBVV95cUxQQlVlMmU2MmNadEdZY0VaU1lLdkVIVS1YekRkbVptYTFROUl5Z2JLek83Yk5YeEVMclk0akEtZ2R5SS11UHFHSzh5R2tFbTEwQXB5WklGcjg3TVB2VjFJYWxUMzR4Vmlsc2xrMWlwdWh5Q0h3YVJhV3ZrZ0FoTFVnNDMxaXJJZTFLSWRZOHd3QnI0cXRJYnVVT01lZmliVmFpdWdud2VvQlllMWxoTlJTNkJCS2RYaW1zOURIRy1UU2k3Rjh5b1BQYVlTaU9yT0dqR2lmYXRHMzRIb25MV3Nz0gHkAUFVX3lxTE1KYU9sMUZIWEUyNkpWWEJkQTd3aDE5UTBLemQtdXcySGRGVkNXX3JvNU9xMmZ1TllaS0ZNVkdaUnFvVk04REFRTUtGRjAyZVI5N0JOT0w5WWhZaEEyY2syYmtnUjdSbVJaN05IVjZ2eXEzeWhkdGRtTUtDSlJGU3dueUUtRDFxQUlMNXNaRWlEYWFVV09jNDlfTFZZeXkzem1VY2REdFlSQjhCckVweEVURWJxbnNDZUpOUVQ1a1huVUt1TkMzU2FXNG5ZNkcyNGloQlJEWUdlcUdpN240V0F6SlE5OQ?oc=5",
      "publisherUrl": "https://radarsurabayabisnis.jawapos.com",
      "source": "Radar Surabaya Bisnis",
      "summary": "cak imin desak pinjol legal dan ilegal dihentikan utang tembus rp106 triliun radar surabaya bisnis",
      "id": "c083a44b3ff71a78",
      "domain": "radarsurabayabisnis.jawapos.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 3.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6d26aae959d77f02",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Cek Sebelum Meminjam, Ini Daftar 94 Pinjol Resmi OJK Desember 2026 - MetroTVNews.com",
      "url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxNdUM3ZEQxYVRpZ2VDZEc0NEQ0TzdmRkg3VFczSldTTGs5VVNfYnhGOUNxcUJfbld0bDJXUFBEUTZNRVczSFVMYUFlLXhhOGpQRmxDUlNreTFMQ0ZHam54QkU0cEVRZndjUXJTNm54RDRwN1BVb1RkM1RKT2pqMG5NRUd6bUNaT1hPM19CcTUzVEhQRF9Ha2NickZLd2VERC1QLWQ5bkFUNlBxZ0U?oc=5",
      "publisherUrl": "https://www.metrotvnews.com",
      "source": "MetroTVNews.com",
      "summary": "cek sebelum meminjam ini daftar 94 pinjol resmi ojk desember 2026 metrotvnews com",
      "id": "4db90b387b9b1055",
      "domain": "metrotvnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4839eeec6351c6d6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Gagal Bayar Pinjol Melonjak Dua Kali Lipat, TWP90 Sentuh 5,93 Persen - Inforiau",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQNDlhblhBZDc4UWdJWl9qbTcybmRpTXg3V2ZIcnRSSm81VDdZajhlNzducUV1R2l3SHl2b2tPZ00yZlIwZmFaZlB6R3pueVkyZmZVRDFha1lIQUpfNjFNZ013T0c0emMtZGdEaVJ6aG9mQXNsZkdtQVZ1ZS1MZFBSN3Y0b3o2ZERBb08zSEt1Wm04cFZXVVcyRXZHeHc?oc=5",
      "publisherUrl": "https://www.inforiau.co",
      "source": "Inforiau",
      "summary": "gagal bayar pinjol melonjak dua kali lipat twp90 sentuh 5 93 persen inforiau",
      "id": "112b493c6077e7c3",
      "domain": "inforiau.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 70.3,
        "label": "negative",
        "negativeWeight": 2.9,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5b892a4921efa524",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-10",
      "title": "Gagal bayar pinjol naik 2 kali lipat, utang tembus Rp106,16 triliun - IDNFinancials",
      "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxPT0FGSkw0ZGVIcVFTb3hXZDhJdnlSRzlGdURJWEVoUi1rTkFKU1NXRmRHQVVhRE9hak8xZzEyZWpjRmhiYVBIRWIyTTFxbVZNLWlCeXp4Z2dsLWhwSDI4bkdPQ2FvdUt0Uk96Q3RUUDdsQXljSTdmdWM5UE8zSFhMTHd0N2FhNWxDNzc4NEFmODZpaFdkV0hoSHhfNURaR0lob2g3UGk0TTBBcG5xQ3M0?oc=5",
      "publisherUrl": "https://www.idnfinancials.com",
      "source": "IDNFinancials",
      "summary": "gagal bayar pinjol naik 2 kali lipat utang tembus rp106 16 triliun idnfinancials",
      "id": "e7a4b710070c968e",
      "domain": "idnfinancials.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 66.1,
        "label": "mixed",
        "negativeWeight": 3.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9b8e7c85d4fda770",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-10",
      "title": "Gus Muhaimin Ajak Menkopolkam, Polri hingga OJK Bersatu Hentikan Jeratan Pinjol - PKB.ID",
      "url": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxQbFhvemo5S1NKTzlNMmhfUWRDaWUwLWhvMHQ1V0pjUnhCY00tbVhweXl2SnNpMEU5dUtVRGJ4T1NRMVBRRF9WM0RXS2kzRDZDLWtVQlNlWktwd3NveGtQVGZnVnVKVF8tVW95YnAzV19zTE1iNEgtU2doU0w3Wnkta09tNks1cVQ5eEVESlpidEZsbmVxdXVTOHg0TjRsdmJUTlNCQjJhUGI?oc=5",
      "publisherUrl": "https://pkb.id",
      "source": "PKB.ID",
      "summary": "gus muhaimin ajak menkopolkam polri hingga ojk bersatu hentikan jeratan pinjol pkb id",
      "id": "721fc540335d2263",
      "domain": "pkb.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-12a17689f49791e7",
      "eventType": "regulatory_action",
      "eventSeverity": 0.92
    },
    {
      "date": "2026-12-10",
      "title": "Investasi Industri RI Didominasi SDA, Menperin Ungkap Tantangan Besar Hilirisasi - tvbangsa.id",
      "url": "https://news.google.com/rss/articles/CBMiuwFBVV95cUxOa014M2ZXSWtBc3RocGx1S0RxdGNVWjIyby1jd0xBaWV0TkZLMVplLWxzRFR1SUxaU3EzYktvUjdCZGYwVTk0cUlucVRmdW5HQ0pSb0FOcDRNWGcxenR1dnNzV3pzREs2REpCeWFyV0FjRkFwMEJRN1hHb3JvSGNCblRBUWtrYS1BeE5IQjJabHNIb0U2dkJDcXpabFhzaFhWcU10REtXck9nZFktUENHc096RkhzUDZ5OGpF?oc=5",
      "publisherUrl": "https://www.tvbangsa.id",
      "source": "tvbangsa.id",
      "summary": "investasi industri ri didominasi sda menperin ungkap tantangan besar hilirisasi tvbangsa id",
      "id": "5e23d381abc1bca2",
      "domain": "tvbangsa.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-50d4b27aec72c3e8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Kredit Macet Pinjol Tembus 5,93 Persen, OJK Batasi Kegiatan Usaha - Media Fakta",
      "url": "https://news.google.com/rss/articles/CBMilAFBVV95cUxPczdMcXhmZ2FDWVV5aWpKR1JYdHdaeXE2Ukg5MjlaZG9sYWw2Nkd2YmRqSnU0VEZfTHVCR01sWjdwUFB4dzdMUVlORkh5RGwzc1Z3Qk9hd05pa2FLVjY4ejlFdThERTBBSXpyQ0lZbUwwaDlBTlVuVnNSd0ZCUUFHUTJEZ2h1U0lnS1M1bEJoRjJPWE5j?oc=5",
      "publisherUrl": "https://www.mediafakta.id",
      "source": "Media Fakta",
      "summary": "kredit macet pinjol tembus 5 93 persen ojk batasi kegiatan usaha media fakta",
      "id": "d4810a7d37b9a8e7",
      "domain": "mediafakta.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 1.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d88b9fe671cd15f9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Kredivo Dorong Kontribusi Rp33 Triliun terhadap PDB Indonesia - cwibc.co.id",
      "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxQazRSU0xLV1pLTkVMeTBNbG9nUEFpVkNialFrbWljSUdIR2RaMFRSNWh3NjBmR05rNVVYcHRkbHpxeXcxTEdWb244U1pDTjVyWUR5REFnNWp2SS1EbFRQa3BxMTlJWGRqOEtsYkNsN0w3cWdLZENRbk1vRTQ5SlFtVndLREQ4Vjgz?oc=5",
      "publisherUrl": "https://cwibc.co.id",
      "source": "cwibc.co.id",
      "summary": "kredivo dorong kontribusi rp33 triliun terhadap pdb indonesia cwibc co id",
      "id": "67d519b6622ec515",
      "domain": "cwibc.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-04de4e09a4f17f11",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Kredivo Dorong Kontribusi UMKM ke PDB Indonesia Rp33 Triliun - Limapagi",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1NR0RrYk51bzRITlZOSmFYZ1pBaFBPdkx4VTBteExZeEpZZFpkUXN2WUNJcjdPSWVTdzVCbjdKOFlwUmV6bWRrMjZVOTBodXlHb1AzVjE5RlhtXzVEaDg2aExRME5ENjg0WlZJZl9R?oc=5",
      "publisherUrl": "https://www.limapagi.id",
      "source": "Limapagi",
      "summary": "kredivo dorong kontribusi umkm ke pdb indonesia rp33 triliun limapagi",
      "id": "fc4ffafb45c876f3",
      "domain": "limapagi.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0dc26318a4a86e8d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Kredivo Perluas Akses Kredit Digital untuk Dorong Pertumbuhan UMKM - TradingView",
      "url": "https://news.google.com/rss/articles/CBMiZkFVX3lxTE9nQjNUN3kzY0ZUTXktRU1yU09LZ21rZDl2cnhkX1NOaWx5dFhsRTEzSEVRRE9pM3JBdUVEbDFrb09EUWZrdktZenBmbnFUaWdjS0hvRmJlWHdRbjQ5RHZ6V2g2QUk0dw?oc=5",
      "publisherUrl": "https://id.tradingview.com",
      "source": "TradingView",
      "summary": "kredivo perluas akses kredit digital untuk dorong pertumbuhan umkm tradingview",
      "id": "3be69afd7bd9ea4c",
      "domain": "id.tradingview.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 40.2,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.4,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a010b69c182a4346",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "date": "2026-12-10",
      "title": "Kredivo Perluas Akses Kredit Digital untuk Dorong Pertumbuhan UMKM - kontan.co.id",
      "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxNNjdyRThLaHc4TkxlTG9DTHp3MmVpT3Vfd0tKV1BYcWZmRVZ6WWZRbnNNbDNkRTFwOFk4ME5Sb0ZCOWNZLVNZTTFZWXVrTk1xWV8zS1kxc0tCandwMm1BYmUwb0xrMFpUSHhlOG4wMGFBbmpRZkpjR0xEZzg5ei13Y29MaWtkcnVUaldNTWMzTWxuV05DU3d4azdMbjhNM1FyRTJV0gGcAUFVX3lxTE95T0d1SDBuc2d1N3BkakZKVFZ5Y0xiOERSOGNqSUpyZjl2emZFbHlwdXAzZkdrRHl0TFdaZlFuRFlSQUlaZ3lOeXp0Vk9tdVFkMXAxRk1DUkViaHp1SGg1YXEwbTQ5U3lheGc0M3lkRW5PanpZUXJVV1hteElCX21scktIUThsWlF1OHdiVGFIRk5aVDBESjlqd2FEcA?oc=5",
      "publisherUrl": "https://keuangan.kontan.co.id",
      "source": "kontan.co.id",
      "summary": "kredivo perluas akses kredit digital untuk dorong pertumbuhan umkm kontan co id",
      "id": "c28c64f5d5798a88",
      "domain": "keuangan.kontan.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 40.2,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.4,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a010b69c182a4346",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "date": "2026-12-10",
      "title": "Kredivo: Rp33 Triliun ke PDB, 96,9% Peminjam Usaha Mikro - https://feedberry.com/",
      "url": "https://news.google.com/rss/articles/CBMiigFBVV95cUxOY1FhWnMxYU5JRWZ0U0NKamJhb3hsNDYxRjduOWpfOFN3MmlkaWxSV1NEWjY3bVU0bGRQYXVQTEJCR1R0RHdPU0ZwckdOQXc3cFZ4X3FNdURuMzRIYU1Yc1FtRGdpZi1BVzVBbWF1TUdoeVhKQkhNaExTLW01U1NhUHdZd0E3ZFJxaUE?oc=5",
      "publisherUrl": "https://feedberry.com",
      "source": "https://feedberry.com/",
      "summary": "kredivo rp33 triliun ke pdb 96 9 peminjam usaha mikro https feedberry com",
      "id": "f0f0051a2aeec474",
      "domain": "feedberry.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3b40434dc8859bf9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Libatkan PTPN II dan Citraland, Usut Tuntas Penjualan Aset yang Rugikan Negara Ratusan Triliun Rupiah - Suara Pembaharuan",
      "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxQQzZZeGZNOUhXaDM2bUxfeG82SHp6aUZka3dVcUJVQ3J1WmNqUnc4OE8xN2NYWG5vZG9nczRpZ0xvYnNINHFSSnJrT0JteVlfTEViaWtCajVZcXRoODMxckg4SjIwYkdnVWhUaWl5V0h1c3FoamV2U0F1dl9UMnFzX1JYeDNGbXJK?oc=5",
      "publisherUrl": "https://www.suarapembaharuan.com",
      "source": "Suara Pembaharuan",
      "summary": "libatkan ptpn ii dan citraland usut tuntas penjualan aset yang rugikan negara ratusan triliun rupiah suara pembaharuan",
      "id": "f2401ec11def9179",
      "domain": "suarapembaharuan.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1da629bc6fd84114",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Literasi Keuangan Bantu Masyarakat Lebih Bijak Manfaatkan Layanan Digital - MetroTVNews.com",
      "url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxPMTgzUGt5dWNXRFgwQVBUcmppVVFMcFZrV0lSeFN1cHBVT2NVX3JiRjVqbGFHUEY3OUtXZjh4TXc0aFBQREdFSVB2UFhiRjY3b2pVTGdZTWtJNGRSaV84VkNVVURkOTBSbXV0RHVTa0laeUk3ckN5NndFNXE5Y29LdnlPWHY2N1RUM3RsaDd6OC1xQ2dMZWF6X3BTUjZVM0h4eHVubEpGMkFiZlJpV0RySWVrYnRXUQ?oc=5",
      "publisherUrl": "https://www.metrotvnews.com",
      "source": "MetroTVNews.com",
      "summary": "literasi keuangan bantu masyarakat lebih bijak manfaatkan layanan digital metrotvnews com",
      "id": "657f0ffa5fb921f4",
      "domain": "metrotvnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-182c3d98a4ad6a64",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "MUI Dorong ZIS Putus Rantai Kemiskinan Pemicu Jeratan Pinjol | MUI - Majelis Ulama Indonesia - MUI - Majelis Ulama Indonesia",
      "url": "https://news.google.com/rss/articles/CBMilAFBVV95cUxQOTVGdl91UjJoWlF4MDZrbUhwUzRaQUcxZm9hQnM4LVRvejZkUEl2czBOS2JaXy00S2oza3JpcjhwVlh0Yk5XOGY3dGZOZmFvSko2NlV4WkxxSjlvV3IzM3NBZEJzV1N0dlRaMzJ4amctcjFPSkNZTE1sMGZpeDF4S1NUZUl3WTZXUFdzazBRSkpTVElj?oc=5",
      "publisherUrl": "https://mui.or.id",
      "source": "MUI - Majelis Ulama Indonesia",
      "summary": "mui dorong zis putus rantai kemiskinan pemicu jeratan pinjol mui majelis ulama indonesia mui majelis ulama indonesia",
      "id": "c308fa9fcc88c81e",
      "domain": "mui.or.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2c61462d1a7adb61",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Menko Imin: Pemerintah Siapkan Langkah Konkret Setop Pinjol - CNN Indonesia",
      "url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxNaDZ4dTNDVHdkdk5nazk2MXdrTmR5WG1lamExcGctTFlUeVVHWEJmTGxxVm5mNkl0TzlPdXRiV1VLZ2UxclBldW0tUDFnVFpRVXB3SkVyTjM4OTdjTnIydEQ4QUV0bE9UVC12UUJrUkVYR21pU090VzlxdWttMWVpRHJXQnZwTjBvX21jeHhzUTc2VXI0dlUtX3dQZTdONnM0cmlTdFVmdmNLbTlOU2hBR3lBN2VocEFtellRQXhsQdIBxAFBVV95cUxNaFBUUTVfdE1mVnQza2hMWXBCX0FLaXduNlRYWkNVd0hNMHdvNTNxT0RYMVNfRTNQZktIcERXMThtX1VzbkxuUjhkRFN4dTZ4U0U1eXRNMW5mdEhHbXVYYnlGZG1wbXBvYVRPYVl5a2V6U3J0MU9oMTVQTXB0cVJrYmJmM0lMcXdRZmVJSW5YdFpFTlNHLXJMOU9tRWNwTzI5STNsVzktVnFzQ3hhUFpIV2JrZDhycnpqdVNpSUhPVFdidGI5?oc=5",
      "publisherUrl": "https://www.cnnindonesia.com",
      "source": "CNN Indonesia",
      "summary": "menko imin pemerintah siapkan langkah konkret setop pinjol cnn indonesia",
      "id": "4e827390479d692c",
      "domain": "cnnindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8c2dbb75e22c5645",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Misbakhun Ajak Masyarakat Bedakan Pinjol Legal dan Ilegal, Tekankan Pentingnya Literasi Keuangan Digital - Fraksi Partai Golkar",
      "url": "https://news.google.com/rss/articles/CBMi1AFBVV95cUxNWnhZdmR3cVA5ZjYxZTZtRXFld2JKeWxfYjRmS2YzdGUyMzVWRHZiUDZvay05RmktX3ZIMU1VQzE1dUhsV2VNRGN6X1B3UHo1a2tSRXRVZFgzMmZ1Tlp3Uk1LMzRCalpRNGRsZm5ZQmZua0MtLVp5LWRuS3JUMktNTVdac1ZXSUZ1SU94LVk1VDhfdDVaMEVuZEkzOEg2cU9ZcmF2cVlmTTlWX1FEZnpGUHVPejVGRGV2YmtvSTV2cHp3el9MY0RYXzVZZVNyTzB0LXZnbg?oc=5",
      "publisherUrl": "https://fraksigolkar.com",
      "source": "Fraksi Partai Golkar",
      "summary": "misbakhun ajak masyarakat bedakan pinjol legal dan ilegal tekankan pentingnya literasi keuangan digital fraksi partai golkar",
      "id": "1c33983d4afd0d74",
      "domain": "fraksigolkar.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a6cf0b55ee37bc72",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "OJK Catat Kredit Macet Pinjol Naik Jadi 5,93 Persen - BeritaJejaring.co.id",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE1WWHhKQk0zYXVBVEo1Tl9iZmdaQzgxdkxrcXJqelF1UzlyWFRxNHRIRnVnYlA4ODdDeUR3dFRSYmxSdUxzUVBsRkRRNlM3ajI0UzE1YnhhVUxYcmlGdmlLbTdsRkVkYjBRT1FkSXBGNFZRY2c?oc=5",
      "publisherUrl": "https://beritajejaring.co.id",
      "source": "BeritaJejaring.co.id",
      "summary": "ojk catat kredit macet pinjol naik jadi 5 93 persen beritajejaring co id",
      "id": "8f3d45f9d5387210",
      "domain": "beritajejaring.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 54.9,
        "label": "mixed",
        "negativeWeight": 1.5,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-54899fa723e0e01d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "OJK Mencatat 94 Pinjol Resmi hingga Desember 2026 - BeritaJejaring.co.id",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE5GbENXMXBqSUlmU0lydmVNZUtMbTFhaWNfMlhzb1QyVF81anFZbkVfYjNWUFZuakUxbVZXUlhaTkFmakJsRVhMQkY0MC00WkFpSGMwVTdPb3JhckVZa2xMUGNRRFQ?oc=5",
      "publisherUrl": "https://beritajejaring.co.id",
      "source": "BeritaJejaring.co.id",
      "summary": "ojk mencatat 94 pinjol resmi hingga desember 2026 beritajejaring co id",
      "id": "c0fe0f4d2ec8ace8",
      "domain": "beritajejaring.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b0f9a28fd6fbea42",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "OJK Mencatat 94 Pinjol Resmi hingga Desember 2026 - cwibc.co.id",
      "url": "https://news.google.com/rss/articles/CBMieEFVX3lxTE96Mm5kQUpaYS05akxhVzRuQV9pTXRiekNNRWtiaEV1ZXpuNTlKUEl3cXRGVTk2cGJMLXplTElRUF9NSjBvbUJjeDBDS2k3dFZ3a1pCVDVwNDBIdGtVWTcybGIxLVYwcldvWXZ5MjNNdTNjeUxWejB0Tg?oc=5",
      "publisherUrl": "https://cwibc.co.id",
      "source": "cwibc.co.id",
      "summary": "ojk mencatat 94 pinjol resmi hingga desember 2026 cwibc co id",
      "id": "707855df706b0bc2",
      "domain": "cwibc.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0472404ee7fcc3f5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Pemerintah Siapkan Langkah Konkret untuk Hentikan Pinjol - law-justice.co",
      "url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxNb3VPLUdQTzJJemsyR2Z2X1QwWmczNWN6TF8tVEpTWlp4WVloOUxYeE1xaWZiT1RuanUwaUhnb3VCTDA1Zzd1a3hfd182OVRJQnNzOEdFMjYtSUl1M1pyV3JucnJOZVhxSnhydU43UnFHUkZGRDRCeklBTU5WVU4wRDAxZjNERVJRZXJXWEQ0MVBpRWVURV9HNjBVS01XeXFj?oc=5",
      "publisherUrl": "https://www.law-justice.co",
      "source": "law-justice.co",
      "summary": "pemerintah siapkan langkah konkret untuk hentikan pinjol law justice co",
      "id": "e62df9f7e08ee083",
      "domain": "law-justice.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-22b48ddb790efb0c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Rasio gagal bayar pinjol naik ke 5,93% pada Okt... - Pluang",
      "url": "https://news.google.com/rss/articles/CBMiigFBVV95cUxOc19DdlFqaUxlcUJMNEtsd3U0RGNxejlHcWRHQkFLcXU5akFFUXA5NmEtdE5pMEoyVGF5TElVY2J6eW1lSnRiWXE5ZGZBTUJKYjFmUHpLdkxYbDZzcGFKeTBBU0d2N3d4WnJxZWpqd0NyVVMtQUM3d1ZwNTdmdWk4SkswSFdpU3VhZXc?oc=5",
      "publisherUrl": "https://pluang.com",
      "source": "Pluang",
      "summary": "rasio gagal bayar pinjol naik ke 5 93 pada okt pluang",
      "id": "2d29e3bf789e44a3",
      "domain": "pluang.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 59.1,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-39fdb4fb7930083c",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-10",
      "title": "UMKM Jatim Masuk Tiga Besar Nasional Pemanfaat Kredit Digital Kredivo - Surya.co.id",
      "url": "https://news.google.com/rss/articles/CBMitwFBVV95cUxQZ0FFT2l1TkFJLXNrSkR5LWZ0d0wzbkVIdi0yeEVIU0hnTkVybUYxb1h5eVF5Wmh3c3hXUF92NzVoRWdaZXg2YmpJaWNzRXhGbUZRQU54ckI3bXVPcHlqUEU5YlhpblZDMGhqODhoZ244WW1MQkN0Z183YWxTbTROaWhVb3ZuRDJ1cjJ1S3ZvbWtDaGRQVmVPeEJCdHh2WS1TdHJROTZUSnEyNTV5dFZNZHRrZEFwUWM?oc=5",
      "publisherUrl": "https://surabaya.tribunnews.com",
      "source": "Surya.co.id",
      "summary": "umkm jatim masuk tiga besar nasional pemanfaat kredit digital kredivo surya co id",
      "id": "3f197589944ceadd",
      "domain": "surabaya.tribunnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e74bf374115f499f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Utang Pinjol Tembus Rp106 Triliun, OJK Ungkap Data Multifinance dan PayLater - Jurnal Gaya",
      "url": "https://news.google.com/rss/articles/CBMizAFBVV95cUxNMmpWQ0x0TWFYb1dZYjZHUm50RHB0Z0ZaNE1rdS1SbkdnTTQ4TlVtVmpIWmVUWS1NclJFTWN4aUp5bUZHVjNlRHhxVFNNTnp4WVoyWXY3VExMdmVaaWFBcTBSZ0tZalRYYnpidklka2hwaHdWcmdJRHd4SEEzclVnQkZXdUNiRE91ZjBUOU1xc21qa0I2NDg3OTBIbEh2VDRhVDY4NVBvbFc5eFA0RlBXSllYT1JFeThmaVNUNUZTVnBHaHI3UkV5RHJLa2k?oc=5",
      "publisherUrl": "https://jurnalgaya.pikiran-rakyat.com",
      "source": "Jurnal Gaya",
      "summary": "utang pinjol tembus rp106 triliun ojk ungkap data multifinance dan paylater jurnal gaya",
      "id": "100c0908b8a2834d",
      "domain": "jurnalgaya.pikiran-rakyat.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3f182980d26ca8e6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "7 Cara Menghapus Data Pribadi di Aplikasi Pinjol, Simak Langkah-langkahnya - Jurnal Ngawi",
      "url": "https://news.google.com/rss/articles/CBMi1wFBVV95cUxPb3dMOXkxS3RxNWRkTWhtWjBkRGlQY25lUExHUDJDd2VyTk1NTGFnb0tXY3RBSHpHdlpkU0M0alpPRlhBal82RWFITFVLNllST1owWVJYYnJ4MDBpbWJnQkVKVENFcjJlTEh4VUFTdGJxTWpQNm5KMTBqZ1JRYllkQWIzUktjLVBZTjRKZ3FVLTRYQndKc0RHZmNSS2JfY2RBRG5QcXNwdllKVnpYTG5LYUY5NVVwZEFqNGZmcHRlU3VNX0VPNnRwSHVBa3EzVjNjQ0xVcm1Cbw?oc=5",
      "publisherUrl": "https://ngawi.pikiran-rakyat.com",
      "source": "Jurnal Ngawi",
      "summary": "7 cara menghapus data pribadi di aplikasi pinjol simak langkah langkahnya jurnal ngawi",
      "id": "423fe6b91aefb9dd",
      "domain": "ngawi.pikiran-rakyat.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ebb42a1b53fc0487",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "AFPI Catat 35.917 Debt Collector Tersertifikasi, Penagihan Pindar Tetap Disorot - Katadata.co.id",
      "url": "https://news.google.com/rss/articles/CBMiygFBVV95cUxQYll0S2RESVFZai1MVnVVWm1Namw3RU5kNUcyWF9EZEh4T3Z5dWRLVkpvMWNRSGk4WDVwRVBkR1NvWnYzbkZMS0xtWVcyUUdrbGRqVmczdlVTRXY0alJNa1dLNUhTTlRIbG5aNkhpNjRTNHZSUENpcHdLRUdUcHQxQTJXQk5od0NDQUlWYm1KUzNlRjNwTG1QM0lDM3FveW5veVhhMlhyZDNQSWxDSlZkdHZPaEFIZE9qWGVrYUVyb0RnenhocEZNQjh30gHPAUFVX3lxTE5tVjhzdVU1WHRScDhfOVFqWFVmQVFKZlV5Y3NYM1FJal9kNDhYM0ZMOFpLNXhManlHeXhvWXdxNUdkYTl2QllacVlETXhDdGt2eGQweWxUVTlNY0FxS3dyeGVveVF0N3NrQUFvd05pNFF0YkRWb0ZVZDU3c0hKc3pFNlZXMzFITF9LZkp2U3Y5aS1NSGVJeXJSeGhkcERTRmN6OWxmMGZwX21EQVVaaUM2YzU1bU14LWpQZk9CWmdMZ0xETUlHSnljZjNRazVOcw?oc=5",
      "publisherUrl": "https://katadata.co.id",
      "source": "Katadata.co.id",
      "summary": "afpi catat 35 917 debt collector tersertifikasi penagihan pindar tetap disorot katadata co id",
      "id": "bcda69cf77dcea3c",
      "domain": "katadata.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 71.0,
        "label": "negative",
        "negativeWeight": 3.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-34af0578cb5df261",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "Belanja Sekarang, Bayar Belakangan, Waspadai Jebakan Paylater - RRI.co.id",
      "url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxQdDM2OURpdV82VVJPZ21OVURzbF9hTFdQbVR3ZUZ6OHl6T2tiOHJINFhGeXM3LTIzS21KbXdpcUxPRHYxR1Z1MFhlZU1HWHhETnN3ajJTR2VCRkkxMWNUaG43aHNmUU1VdjY3bTBCYjNKeDFFNWZXa2NmRkJNU3pqc0VIVGJ5MlNQanFEVHotWjJuSTctd1ZzanNWYXhQbFpLZzZYNmhja1djQnJaazFaSQ?oc=5",
      "publisherUrl": "https://rri.co.id",
      "source": "RRI.co.id",
      "summary": "belanja sekarang bayar belakangan waspadai jebakan paylater rri co id",
      "id": "3c6863b7c13a3e73",
      "domain": "rri.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8ea20b66c53b9960",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "Cara Mudah Cek NIK KTP Dipakai Orang Buat Pinjol Tanpa Izin, Waspada! - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxNcDg1TmVjLVU1OHZuamw4U0szbnMtM3VWX1l2SmZjTHRXQ0ZWS0h2d2I5M0hETl9PMExZMVY4QVVpTy04SEpGd3FSUDlHcjJqMWFRM2JXcW1MdU9oc1QyMDFDRFhXYnZhdjlVU3MzYjFWMzhSeXF5bmR4VkZKdlA1Rk5Rckdtdmh3RU1oNnBBOFZYSmJ5cDRNRnhOVHExQnNmWkRWekxvZnp4eVpQZTJhNENyZFB5aHBwNXlWVzdSM0syeER6eFE?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "cara mudah cek nik ktp dipakai orang buat pinjol tanpa izin waspada cnbc indonesia",
      "id": "e2939f43fd718e87",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-16ce955006e62757",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "Ekonom Piter Abdullah Tolak Wacana Penutupan Industri Pindar - BeritaJejaring.co.id",
      "url": "https://news.google.com/rss/articles/CBMieEFVX3lxTE9kZFFxdm5rMEdaWkMwVnU2Nk16MG5IWFVYRDJqOG5NWlAzZnZCZXNPVkNab0czS1Z1aTVYeHhZLTZVclk0ZFQ3WGkxdDF4Xy1nN3NVT0FBekpVa3pfQnQ3VXFDd0dZMWhwZERnRTRLcEpqeWZWX3ItQQ?oc=5",
      "publisherUrl": "https://beritajejaring.co.id",
      "source": "BeritaJejaring.co.id",
      "summary": "ekonom piter abdullah tolak wacana penutupan industri pindar beritajejaring co id",
      "id": "d1953eb0d1bda793",
      "domain": "beritajejaring.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b24d534a605e3489",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "Hanif Dhakiri Desak Moratorium Pindar dan Pemberantasan Pinjol Ilegal - FPKB DPR RI",
      "url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxOVUlmblZXRWFRNktubmpkYnBCV3lnNjJTRXJTLVRIMm4wZnJLNzQ3THNSN1NTaUtnUzVFRE12THFqSF9UM1dReThhSnR1cG5LSWN3amVOZlh6RDBmaHpOcmJCNWlVYWZRbDUyVXdfMndNUnkzY0FIeXRuVF9kaGJSTjFnNldHVVFBQWJfSHpwenFIdi03M1I3RVdZcGtGeWlPVWh5TFBFZjhuQm8?oc=5",
      "publisherUrl": "https://www.fraksipkb.com",
      "source": "FPKB DPR RI",
      "summary": "hanif dhakiri desak moratorium pindar dan pemberantasan pinjol ilegal fpkb dpr ri",
      "id": "921d3ea06eebe286",
      "domain": "fraksipkb.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-74ee20e0fbcf5056",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-11",
      "title": "Kontribusi Kredivo ke PDB Tembus Rp33 Triliun, Kredit Digital Dorong UMKM Naik Kelas - Tek.ID",
      "url": "https://news.google.com/rss/articles/CBMiigFBVV95cUxOU1ZjZ0tsYXE0Um01Z0RJY3BKUHN3dk5Dcnk3WXhmUTFWUjBfTTVvd0xuZmQ4RmxLZjB6bG1YRmZjOExMOVF2bkt3T0s3T3hMTE04ZmFxOTBXT2d5S3ltLW1EbVMydk1BaFRsOERlNkZILUtqLWNCRS11NGcwSVNWOFppdW41RXl0a1E?oc=5",
      "publisherUrl": "https://www.tek.id",
      "source": "Tek.ID",
      "summary": "kontribusi kredivo ke pdb tembus rp33 triliun kredit digital dorong umkm naik kelas tek id",
      "id": "2a4d7a091453f21c",
      "domain": "tek.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-fe862a8ed3073185",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "Kredit Macet Pinjol Makin Tinggi - Tribunjateng.com",
      "url": "https://news.google.com/rss/articles/CBMigwFBVV95cUxQTU95SDZ3UnI3MmlhZkN6VExoeTZydEoyN2NZQ3Mwb2gzenNoZXl3NkN6SHo0Z0hWX2ZHSTEwWTExRUxNX1R3czZ5RHhSNndpMzVNTXhvVVBfZk9HeHVDUFVjVmd6SmxVdlF1YmFzU2JfanE3djBvNTA0bmpUNkFpNFpSYw?oc=5",
      "publisherUrl": "https://jateng.tribunnews.com",
      "source": "Tribunjateng.com",
      "summary": "kredit macet pinjol makin tinggi tribunjateng com",
      "id": "cddfd319904df87d",
      "domain": "jateng.tribunnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 1.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a82f47ea089ef33d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "MA-OJK Perkuat Kapasitas Hakim Hadapi Sengketa Keuangan Digital - Mahkamah Agung",
      "url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxPTE1IS0VKVHlkNkg3MFFIZ0lzTktZWlJUZUtkNU4ydU9CTVloTHAxekI2SmhsUURhQVlOWndkOTBjMWRVMGo2LXlUazZGN3RodHZaRzgzZ291RkVMYUdRRXN4a3NCVFVwTm5HV1cxbEY3eklpSjQ1ZkZET05XZ0MyNmJhQ3hBSzUxMFhWaUQxT1dpcE56NFNoOEQzeXVLcU1DTFd5UG9IVQ?oc=5",
      "publisherUrl": "https://marinews.mahkamahagung.go.id",
      "source": "Mahkamah Agung",
      "summary": "ma ojk perkuat kapasitas hakim hadapi sengketa keuangan digital mahkamah agung",
      "id": "5eda935275ef9fe8",
      "domain": "marinews.mahkamahagung.go.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1dc5598603813e6c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "OJK Mencatat 94 Pinjol Resmi hingga Desember 2026 - Limapagi",
      "url": "https://news.google.com/rss/articles/CBMifkFVX3lxTE9TZEI2VGdCWXhsdTRqSU1Va2Q1LVhlX2dHcHBoRnc3LUhkV05qb2FVSzNUc0VnZjBicldZWF8wMENRZGdvRl95aERza2VGM0FSOTlhMFNZY05JTnUwa1NfRlloSV9DanlVOE41ZGJpT1J3aHppVGlYSkIxQ3JuUQ?oc=5",
      "publisherUrl": "https://www.limapagi.id",
      "source": "Limapagi",
      "summary": "ojk mencatat 94 pinjol resmi hingga desember 2026 limapagi",
      "id": "4c81171462d65ff3",
      "domain": "limapagi.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0b2ac61df7ca9edd",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "Pembiayaan Digital Punya Peran Penting Ini bagi Pelaku UMKM - TradingView",
      "url": "https://news.google.com/rss/articles/CBMiZkFVX3lxTE1CY1FSQnk5c3VMMVpKcDRLS3RmVEFSeXk0RWE3T3A4azRNcGJ4ZXRYdEpfREFYcmFoNFFqMUoyMG5zMEk4ZFRCXzY4ZXZyOHZOOUxockJUTkZnWDVNdHdWcTBVaXc0QQ?oc=5",
      "publisherUrl": "https://id.tradingview.com",
      "source": "TradingView",
      "summary": "pembiayaan digital punya peran penting ini bagi pelaku umkm tradingview",
      "id": "4c25c3b50ff491a3",
      "domain": "id.tradingview.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1b6737f323a0dc39",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "Pindar Easycash perkuat literasi keuangan Mahasiswa-UMKM di Manado - ANTARA News Manado",
      "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxOaFQtMDdBYkE0bTRmSkV1VWl1cHc5NzlkdnBKTzNCUzF1eW5fWGo2Q0RhZGVzSWd6RDFuelVxRmdQb3h4di12cWVqOUpKaWE1SWN1OFBNUkZJQk1Xdm9BWHNFN3U0a3I4MUh3bDh3QkhHekJ4TlRYRUNKV0RLY3lzN25pQ1RWeDctU1pMbVozZXQwcFlDZzZQWVFLN0lmOWJtRFJRNW9sSGxfLWZDVE9n?oc=5",
      "publisherUrl": "https://manado.antaranews.com",
      "source": "ANTARA News Manado",
      "summary": "pindar easycash perkuat literasi keuangan mahasiswa umkm di manado antara news manado",
      "id": "6138981dce979d27",
      "domain": "manado.antaranews.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d0e575de0b4c727a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "Pinjol Ilegal, Bencana bagi Rakyat - kumparan.com - Kumparan.com",
      "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxNSzVXcXRRSUhhUTRFTWo3cDlhVF82TnNrWFNmRGlVT0RsRXppT25iZ3NsU25ja2NXY1gwZUhzd3NoLUFpUU41QTVxSThSa3B1cXRJT2E4cGtNVTIzN2FSejlIeElCX1RSQlpxbzZidWo2aG96MlNCdzYzWE8wZldrb1JIUnpWWjI10gGQAUFVX3lxTE84eG9FWVpNa3N2cjBNY216ZHVxbGM1ZFJ1ZmgzX2dycnp1em9wRHFuRTVfRnBXOEVZRWc4X1FQUDZIUnJkTjRNU19UVktmSzZ4T3pva1dTVUJ2cU10MjFaSldzcnNDczNTZnhXVHZWOEhYWXVmeXdMZnV5UnZxcGlVeXFRMXQwSnBxclVKd2tqUg?oc=5",
      "publisherUrl": "https://kumparan.com",
      "source": "Kumparan.com",
      "summary": "pinjol ilegal bencana bagi rakyat kumparan com kumparan com",
      "id": "bfef77de19a908cf",
      "domain": "kumparan.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5356b038fbfba811",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-11",
      "title": "Pinjol Sebar Data ke Semua Kontak HP? Ini 5 Cara Melaporkannya - Jurnal Ngawi",
      "url": "https://news.google.com/rss/articles/CBMiiAJBVV95cUxNVWJlVGFiRngxdE9EcVMyejl6cl95cm5qZE1pdjZvdHY0SDJCdmJqaTRfODZtMHlyeWxfeEVMRHNyRnBqVXpCOXRyMWRxWU0tWldLMjNOQnNibkQ4RUZsVEVJeDRTYjdMUVRTemY1QzVlaXJHbVVCU2x5cDFlNE9nenR6dTBxVjJoSjF0QzduTFI5OTctb0RocXIxbGJtN2EwSlVyMFNfODFLclUyaDBLeTdpLUVIOWN5TS1zYmZtS1pmai1VUGlDTF9hdXFuQjdQbDQ4X2xsMXdSVXhoWWZRRFI4SVRhNjlpS3g2ZWsxZGxZY3RqNm0zU1NJakhaRk1vMVM4UU9aOGw?oc=5",
      "publisherUrl": "https://ngawi.pikiran-rakyat.com",
      "source": "Jurnal Ngawi",
      "summary": "pinjol sebar data ke semua kontak hp ini 5 cara melaporkannya jurnal ngawi",
      "id": "b0798cbbd1888e8b",
      "domain": "ngawi.pikiran-rakyat.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 69.6,
        "label": "negative",
        "negativeWeight": 2.8,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d4b534d789c5a1d7",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-11",
      "title": "Utang Pinjol Masyarakat Tembus Rp106,48 Triliun, Wacana Penghapusan Pinjol Mengemuka - TheStance",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxPV3hKaVo2ZzRFZmI4RzlVekFZR251Vl9JT2tFSFBPSmlHanZ6WHJhdnBaQXEyRjVfeURsSnN4Qmp3eFpBU1lqOE9wN1ZYbU5ZVHl1VTNNVHRKMVBWVHRkbTRZVTJ0cHA3N1F5QmJvY01hMXQ1VE1wQ1d5cWNiMVQ5cVlEYlQwVDg3RE9sVDVseWtvbFFHNC14cno5a040VEVrMnVzSmp3?oc=5",
      "publisherUrl": "https://thestance.id",
      "source": "TheStance",
      "summary": "utang pinjol masyarakat tembus rp106 48 triliun wacana penghapusan pinjol mengemuka thestance",
      "id": "9e32459f2f2de259",
      "domain": "thestance.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-901405a7863f8560",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "Wacana DPR Tutup Pindar, Ekonom Ingatkan Risiko PHK dan Akses Pinjaman - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMiyAFBVV95cUxOVWRZa2FiSkdGZnBoel9TVk9jcGpRTVBMMkotT3NUVmZrWUIyOUFOZGF2S01EUkZrNGVUVmhSNG53b2NvX29zTGItdUxBWjVBMEl2OGVqR2tpRW53QlF0Tndma3FQSFh6bEZpREFRZGpHLU5QODQ1VTkwWWVaQjYyY3g5V01aMTQzdmVYdkV0SEVsWW45UUtkYkdmcGFhYXB3bzRsanltc2lfWEI2WFltQUZjQmtwdUllRTNWLWswRk1qMlBfZzdiag?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "wacana dpr tutup pindar ekonom ingatkan risiko phk dan akses pinjaman kompas com",
      "id": "00b9e4e1b3993094",
      "domain": "money.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 51.4,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d219f5e4b05022b9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-12",
      "title": "5 Modus Tipu-Tipu 'Kekinian', Loker Palsu hingga Incar Limit Paylater - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxOU3dRcXRxLVFEUTcwV0tGa1FHUXUyanVQZENZOVNBbllibEtWaHhxMXRyRkZaOFVicmlZcFFIOC01bHBLUng4dHBHTmM4UEtXQ3M0Rm5EeGI0dnFhbG5wTy11cFFUYTkzZC1JLXJ3N2U1b3NHcFQ3TWt6LThBM0RRUWgtSUtBWV9wbndHZkUzNXZOSWhyMGZrV2lYSzJxU3M2NTBKeG51S091N0FqVWNsVWlmcnRXSkdHN1hiUWFTbWgtX0ZaOGtn0gHMAUFVX3lxTE0xdlV1ZUs5WjBGekx5V0FqUGRWajRlak1NVjNueHBacEFCNkd6TE9JUGRlaUsyLWkzN19yd2pEMmlHcnYxY1FGczZVWklXNjlNckZJUWNtREp4UE5sS01HWm9reGk4SkVnc3dLMWtXUGxCQW8tZmJYaXI5ZjBUUnY4RUc4UzFUUTI4T2hiX2tJX2Y1N0ZINkNSMU42YkIwd2UwR2FsX2VnMTVjMFVudlZvVm9FYU9WTEJuTjVXLXRqZnNCTnhseFczQ0wzcg?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "5 modus tipu tipu kekinian loker palsu hingga incar limit paylater cnbc indonesia",
      "id": "388ac038de425791",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-55d018024c38d82f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-12",
      "title": "Bisa Online! Begini Cara Cek KTP Dipakai Utang Pinjol atau Tidak - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxOY2JGblpOZFBLY1VkVFVodWZmUnAwMzBwb0RlWGhRenUxeFBmRV9xR0kzRFB5YVdVeFBVTzdWcG5UdWlKVG52bU5KbzV5TTRqb0pJNDFVdGRnX3ZsVWdJaU9rVVpCeFdpbjBMU0t5TXB0T0YyMGZ6WWJCZU1DTXpya01QZjA4VGxHOENZclFMM0w1ZDhad1I0NS03VTJUcWkyMF85TXdIeE5ZWlhrTU9CblEyZlktWEZHeXVaREFmaV8?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "bisa online begini cara cek ktp dipakai utang pinjol atau tidak cnbc indonesia",
      "id": "5f63503b807951bc",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a664826aa1a054f6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-12",
      "title": "Cek NIK Pinjol Lewat SLIK OJK untuk Lindungi Data Pribadi - Technologue ID",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE1TUjEzUzhqQnJEQUVhY2RxVmU3ZHBOLXhQbDByWFE2SG1hVU9rdUtocElvb3lBam9TcWRydlJVVVQwQ2Q0Y1NqSGZ2YnpmVmVDMlU0Z0ZTbU81QQ?oc=5",
      "publisherUrl": "https://technologue.id",
      "source": "Technologue ID",
      "summary": "cek nik pinjol lewat slik ojk untuk lindungi data pribadi technologue id",
      "id": "7918ce81601f4c0a",
      "domain": "technologue.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-346214c6737771c7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-12",
      "title": "Darurat Pinjol Ilegal! Begini Cara Bedakan Pindar Resmi vs Abal-Abal - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxQSUYxWEZKeW5faUJwbXBRd2ptREpUY1VNbExlSkVrQzlZMFp0VTVZRDdRdnJLTDVyUzd5MGVJZVAzeWRQNFFRbHlOdUxScWk4ekZhV0ZtZjdscW9BdG16QjkweHZoNzRNYUtJYkhaTTBHaVJ0UVFxX3lTbGJfeFdLbG9keC1EeWFLYjA1RHkxSVpoS2pNY3hfQWJrQzlPWWFQSVYwNGpVbURHaFIxUm1aOTVyZkVhWkQ4cnZKNFNSYkctZVdIWFE?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "darurat pinjol ilegal begini cara bedakan pindar resmi vs abal abal cnbc indonesia",
      "id": "cd3d54dd22e3d533",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6fbcd0af3d2023bb",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-12",
      "title": "Foto : Pimpinan Komisi XI Desak OJK Moratorium Pindar dan Berantas Pinjol Ilegal Halaman 1 - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMizwFBVV95cUxOSkRaRS15aVhBU2dpUE12WXNBSWxRZ1hYOXNRRG1wUTdlUVliTjVIMDVrck9rWjhlLVdGYnA2ZUhXX0ppXzhDazVzdy0tdDBDWG5tdGdHSE44VG1qdG93Qnk4aFFyZ3o5TUl1dUQzSDVwd1k2andTY1JIQlQxdk9lMXVqcVd5UUFRX0hreXctdmRIZG1GWGNYdWZJd0xsWjVtN3Y3VGk0aGNRQ2hhVzFDUE9Ib1NKSFVIRHhTSTFpNEFyNkx4YTdBWEFWQmhNQU0?oc=5",
      "publisherUrl": "https://nasional.kompas.com",
      "source": "Kompas.com",
      "summary": "foto pimpinan komisi xi desak ojk moratorium pindar dan berantas pinjol ilegal halaman 1 kompas com",
      "id": "976423abfe69b475",
      "domain": "nasional.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 54.9,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 1.3,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cd0336ed2cc16dec",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-12",
      "title": "Legislator Minta Wapres Amran Berantas Pinjol Ilegal, Lindungi Penerima Bansos dari Jeratan Utang Digital - Aktual.com",
      "url": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxOamZiRzVVVGM3NlF3LW1meUxENTc4TGMtZGU3VmJSZFdWSXQ0VVpUWUtfcWpKM0Q1SnZRNjJBNWctaWdZY2dZQTJRWHA3U012dDZPa3NfemRKOFpSQ1ZROEdlQy1GbWtudHN0b0M5d3RlSUdGbjZTelFHbEpTdTBGQ0VKcnpBUkV1TnpGVWVCUHk5em1sMWtTcE1JeEtTSGFXTDJPcDJYSkd3dmF5MXhSTnd6LTc5eVhIVzBHTWJ0cmRDZw?oc=5",
      "publisherUrl": "https://aktual.com",
      "source": "Aktual.com",
      "summary": "legislator minta wapres amran berantas pinjol ilegal lindungi penerima bansos dari jeratan utang digital aktual com",
      "id": "1687196fd8704c53",
      "domain": "aktual.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 3.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3dbccf821f836387",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-12",
      "title": "Pimpinan Komisi XI Desak OJK Moratorium Pindar dan Berantas Pinjol Ilegal - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMi0AFBVV95cUxQUGtoWG5tUXpNVHg5WXRqQU5fOHpfU1dPWWJnTk5zYi1EUHhLOVRfNHNtY0RWaTJGcUYteGV6QmpQVi1hdGgtSHBmazZ3YVdULVZoaEV6b3NiT1RuVmtHa1BOVzF0TG9yLUJBSS1xdDlnQzJhN1RLcTlZaDd5QW9kS19FNU52Wk1nSk5Fd0w2Vks3TGpOM1JqLW5oV0dhRnVtbjJjbFk2R3FjZVo5N2c3bW5Wc3N3b1A4NU14TFBfc3JMcGl1UFlKR2ttbldzR2tP?oc=5",
      "publisherUrl": "https://nasional.kompas.com",
      "source": "Kompas.com",
      "summary": "pimpinan komisi xi desak ojk moratorium pindar dan berantas pinjol ilegal kompas com",
      "id": "48948ac981cd1283",
      "domain": "nasional.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ce81351649cdf39c",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-12",
      "title": "Pinjol Ilegal Bencana Bagi Rakyat - Suara Muhammadiyah",
      "url": "https://news.google.com/rss/articles/CBMie0FVX3lxTE1OYzh1Y1lLT05Tdm02WTljOENPSkZuSV9zZ25RS1gtUnJBLWdzVXZYQ0dVTzRKQmJmUUlmMjRFZUJqNFVNdkx0dmFuanl2V1pFUWVlX3NDX2N3WGFZa21KUUUyWExoOHQzSEhXNThNVlI4NXFfOFQtR3FEZw?oc=5",
      "publisherUrl": "https://www.suaramuhammadiyah.id",
      "source": "Suara Muhammadiyah",
      "summary": "pinjol ilegal bencana bagi rakyat suara muhammadiyah",
      "id": "c9037cc6f3c1acb1",
      "domain": "suaramuhammadiyah.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f7483428a9c62c10",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-12",
      "title": "Waspada Joki Galbay Pinjol Menjamur, Risiko Ini Bisa Mengintai Anda - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxPX3BhNXVCZWx3dGFwLUN5dFdMbzQ2ZHR3RTZqSUN5c2djcl9qWVlpWFBfWE9hdXFfdlBRMmxXMXVRX0J4aUktYnZBWDFoVjFzaGtEZkc0bTNJMWJxZmktcnMtTkxwUXNUVkJvbDFOX0E3NUlXMW9SeW4wSkl1LVJGTnFUeVktVUdJbGZJVjFTcDk1RU1MZnY3UkEyd2QwR1RDR1dqRXJIYWRYVHRRYlR0OGFibEtJYUZiYmxaOXJia2NFZ3AtMm1N0gHMAUFVX3lxTFBGQWZPQ0o0MmdqSHN4LXZvNnJEY2hvZ3hzNnNKb3BaWWRRSnI4N0paX2RiY0JocUJrYkQyMDJEUmJmV0tMZmhLOVp1WlB5Q1JCeWs5WGRLeW44ZTFkUUg4Q1Zfc2FwbnpVdEMwUkZTdkFfanh3NjZVOEEyRFdSeHhHVEtmd1dBRlE4allOZXVXZUFoZHZyS0JJM1F2U0VpanhMXzJSWG9ZVDFVb25nS3REQndOTEZTYmxSY3dFNlRvZ1hYSnV6cUZtQndubQ?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "waspada joki galbay pinjol menjamur risiko ini bisa mengintai anda cnbc indonesia",
      "id": "752b508efebf277c",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 71.7,
        "label": "negative",
        "negativeWeight": 3.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3f54317aa3d90b79",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-13",
      "title": "Dorong Evaluasi Industri Pinjol, Wakil Ketua DPR Cucun: Korban Terjerat lewat Aplikasi Berizin - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMi0wFBVV95cUxQOVZieEZxXzhvRkNKMU80OUYycW5pdUFZUlYzYzRLbFpmN3BpVU5qNFVfV3dacUZJZ0FSU2MxVkJvNjFFd3NJdXdXY0xtS1ByX1RCeWtOOEM4cFhtMGx2dGNfcGIyOUduSmhISVJkWUZldUVmdGhYdUtsWTFHZXpHbEJTczlyTnAxS2dJY2NXdV9MOG96NkU2WUNvcUp2bzFXMGxtZGJxZlM5ZDFUZ1VybDEycGVnbXRUb1JPOUI0NVo4eWpXbDJXelNSQk5LQy1QVFVF?oc=5",
      "publisherUrl": "https://nasional.kompas.com",
      "source": "Kompas.com",
      "summary": "dorong evaluasi industri pinjol wakil ketua dpr cucun korban terjerat lewat aplikasi berizin kompas com",
      "id": "fba7f99e6c6c3ebe",
      "domain": "nasional.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 75.9,
        "label": "negative",
        "negativeWeight": 3.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7a93135ae5f485cc",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-13",
      "title": "Komisi XI DPR Desak OJK Moratorium Pindar, TWP90 Naik Jadi 5,93 Persen - Terkini.id",
      "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxNT0Q2QTN3WUF2YTJmbEM4UXNLWlBDMVpoVlREMDh3cFl0ZVQxUFNpTDRqOEQ5ZmVodTMxOXNkcmhRX0xrVXZMbUFhbGZoNWJlbzRkeG92VkpJNGg2UEVuUmQwcTlSUVFWenE1LWVfTUdMTGo5X2MwYTVya3NiTXUzcVE3akcxTWtVemtnU0tleDg0bWlfdTBCNnFYVkF4eGIyREln?oc=5",
      "publisherUrl": "https://terkini.id",
      "source": "Terkini.id",
      "summary": "komisi xi dpr desak ojk moratorium pindar twp90 naik jadi 5 93 persen terkini id",
      "id": "3320317f8e402099",
      "domain": "terkini.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.8,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-04729a102d6bbb1f",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-13",
      "title": "Korban Pinjol Legal Justru Terjerat Utang dan Intimidasi, Cucun Desak OJK Evaluasi Industri - Aktual.com",
      "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxOYzc3QnFzRzdVNXRyYVNJX0RTUFJtRlExYWVHLXQ4OHdQQTVaZmVZWFpwZktaMFBOVXd1UXQ2RHhLR0dSdW81ZU9XVXlTSjhKc2NjZTliZ0p2alFYLWY1NjJ3ZWV0YUhqeEpUd01lTkZMWHRqQ083aC1BLVprMTYwU3R4SGZjOEhJZllyWlJBN2tZTndXMmNtZ0ppZzFpaFp6MUhyYy0yTVJ2MFlYSHNj?oc=5",
      "publisherUrl": "https://aktual.com",
      "source": "Aktual.com",
      "summary": "korban pinjol legal justru terjerat utang dan intimidasi cucun desak ojk evaluasi industri aktual com",
      "id": "cc87d5970e59bdb6",
      "domain": "aktual.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 95.0,
        "label": "negative",
        "negativeWeight": 7.2,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-dffbee2df7cf6690",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-13",
      "title": "Korban Pinjol Terus Bermunculan, Pimpinan DPR Minta OJK Setop Izin Baru - indoposco.id",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxOWS11dkxzWjA0cXk5dnlBQVpzZ2FaQ3RWZ0VXYllZMXlNeDRDNEtRQV9QRVBYZFdlU0lUYUZnajRHNjNTNDBIdUg5LUM5YVA4TzdlajhfU0JVXzl3R3dCZnRROTdBdjZpUzZ6RW9vZW5ZT2VCZjB6aXhGSkdMU0FHVG5veGxNU01ibU5maUFVQ2VGLXJ4LUdnRkRDWmNwV1daTW9ZUl9n?oc=5",
      "publisherUrl": "https://indoposco.id",
      "source": "indoposco.id",
      "summary": "korban pinjol terus bermunculan pimpinan dpr minta ojk setop izin baru indoposco id",
      "id": "2e37b49cf6230037",
      "domain": "indoposco.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 61.9,
        "label": "mixed",
        "negativeWeight": 1.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-25e93edf015328de",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-13",
      "title": "Ngadu ke Rumah Aspirasi Kang Cucun, Ternyata Banyak Korban Pinjol Lewat Aplikasi Berizin OJK Diintimidasi - CaraPandang",
      "url": "https://news.google.com/rss/articles/CBMi2gFBVV95cUxPdVRBS0FOb21neG5Xd0FBOXc1d2NpVGlJVkFpNHJKZzE1M0NpdEZTVUdwWEdxeUZhSDdMb2dHd3pSdmtGVXluOFBpc2ZPMGN3ZGNFQXJwTk41RHdDUHRrSmd3YzBuVXdvUlExRE1BVFJhUHFrNmlPMFhyTjM3cExKbUFucEM1S2hhNXRDYzA5R2lfTWpYV2dCWkhwdWFFWW85TUdqOW8tV3d2NlZmdDJhZWFkVjA1TzB4Y0FmYTN6eGY2NEcxbnJVcnZHenJ4SkRUdzZINVRFR3liQQ?oc=5",
      "publisherUrl": "https://www.carapandang.com",
      "source": "CaraPandang",
      "summary": "ngadu ke rumah aspirasi kang cucun ternyata banyak korban pinjol lewat aplikasi berizin ojk diintimidasi carapandang",
      "id": "d7b1ed7ac75b25f0",
      "domain": "carapandang.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 79.4,
        "label": "negative",
        "negativeWeight": 4.2,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2a7eff37da37d00f",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-13",
      "title": "OJK NTB Ingatkan Masyarakat Waspadai Penipuan Mengatasnamakan Perusahaan Pindar - EkbisNTB.com",
      "url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxOZnNNOXNFRk5BSWxnb2pkWENESnM2blVuOFQxemI1ZktkNk5qWmRUUVRVVmNPZ2hfeU53eDU4M0x5b3ZkY0QwX3B2WmpuOENjakF0Y0lCWDVxN0U3U1ZQTWQ5Y0tYZ2x5RXFDTlVVV2ZPWUdKaDM3VFNISzRvalh6Z3NLeVc5RDlOLTYzZ2ZwUnFYdDJFbnBQRGg1QWFlZTFfa3hSSXBfYzJzVm1rV0VrY2dB?oc=5",
      "publisherUrl": "https://ekbisntb.com",
      "source": "EkbisNTB.com",
      "summary": "ojk ntb ingatkan masyarakat waspadai penipuan mengatasnamakan perusahaan pindar ekbisntb com",
      "id": "fec5ef97ed62180c",
      "domain": "ekbisntb.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 2.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6b68a84ac20dbcef",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-13",
      "title": "OJK NTB Ungkap Modus Penipuan yang Mengatasnamakan Perusahaan Pindar - Metro NTB - Metro NTB",
      "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxORFZYNko2eUNFTzJ6UmV5WUNJZnFDVWZqZXhJQS0xU0c1bUluMXRmSDdzZWtDTjZLNXdRMk5KOFdXVDdLVi1rRDRlMzVzdE9UNkE5QW5JbnlCWHowNWROUWNkSFRiSENfTFlMcC1weFZCcGhPc2MxaXRkZTFrbVpKUGJPU29lV0IwYkw0S2dZUTBIMEdPZTQ1em02d2d4V2s3ZXpJQzE2dVEwUkVOT0p6R3ByQdIBuAFBVV95cUxNVkI5dnZ4R3Q2OHlRWjZTdzJsVXRfY2xwbENHRFJGYzNNVC0zRnFPSlROQ0dRYWlrWDgzR210M0J5eUU3cTNnUXRQSTQ4TDQ5MGlQQ3I0N1gxTGdwOEhvNE9jR2ZyTE5mSFNZRDR5dTBwaXV6YmZITy00ZGZjREVoZEZiemRJZWtEU2lLZGoxUWhzcWtXbjQ4YllGSmxpLUUyTTNIa0tQcEZCLUVhNnRwWE9MYVVaaEk5?oc=5",
      "publisherUrl": "https://www.metrontb.com",
      "source": "Metro NTB",
      "summary": "ojk ntb ungkap modus penipuan yang mengatasnamakan perusahaan pindar metro ntb metro ntb",
      "id": "d950af79f2fb3fcc",
      "domain": "metrontb.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 2.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-59011d3be00ef97a",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-13",
      "title": "Pembiayaan Paylater Melambat, Industri Multifinance Mulai Lebih Selektif - kontan.co.id",
      "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxOVzc5WlBfaTlEQUVzOE40WXFCcnh2T2w5bjA1azQ5cU9jcU8zV3lWZUdPR1YzbG1WdkR0QkhFQUFpMjdPZUFJNTBDeXIxN2N0WHptbUFHYVJWWHBONnpkLVA2LVNQY2RteUpNc0xhM0lrNjZTTGk4a2ZCYmxaLWxMeE5NSXZnODU0a1B6MzVNdEpuYVRlZ2FoRXZwN19hd2MybU5RRXV4aUpwQdIBowFBVV95cUxOdlcxV1JXLXJDSm9aWTEzUDlSa1FCdkVkWWFUenpzN3BGbTlBRW1acHFGMGhCZHVEWE5TakVkUUFsdWY1eW1IeHNsRjJoZ1NiaFFVWVZqbGJPWktMaHJiUE9YOWVHLWZEQ2lma3dPQU5ubHZrQlZPaUpzTDAwMHlMb3d6eU1Ca0hJMVFpMUlhbjZlZ3hDYUNvcFNlRWtlLUFfMTNN?oc=5",
      "publisherUrl": "https://keuangan.kontan.co.id",
      "source": "kontan.co.id",
      "summary": "pembiayaan paylater melambat industri multifinance mulai lebih selektif kontan co id",
      "id": "cb51a31ecf2d2a83",
      "domain": "keuangan.kontan.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f304f8a66d1fa397",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-13",
      "title": "Pengaduan Konsumen Jasa Keuangan di OJK NTB Didominasi Pinjaman Online - Radar Lombok",
      "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxOeTE4OURWOE0wdmNOMVVtTVY5aThqdHhwS1puM1V2MU5jQVVlempJWDZCMjJsWmVWVHVVbUM0OEhENTltR0hxM1JoWkVtMzF4M1ktUDh0bUY4cmRvaVRzZDJsbkh1LWQyeG9WV1dDZmtkVVdpcEM0N2luSTZSd1ZGQkJZOFFnRVQwWEFONHdNUHBFVG8tOVlZZldLWTBfOE5HRzVJ?oc=5",
      "publisherUrl": "https://radarlombok.co.id",
      "source": "Radar Lombok",
      "summary": "pengaduan konsumen jasa keuangan di ojk ntb didominasi pinjaman online radar lombok",
      "id": "0e4aef38b777637a",
      "domain": "radarlombok.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1c2029c33eb581ee",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-13",
      "title": "Pengamat Desak Pemerintah Basmi Pinjol Ilegal yang Menjerat Generasi Muda dan Guru - JPNN.com",
      "url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxQWVA3dDZMM2dja3BDTkdPaWZIQ2hSRnYteTV2VmlHTW1xZW5aaDJMZk90eHlKUkFGbmJOTS1IWlhtSk1mOTB1eVVmYXhPNkpNTFhseWlfVWZldG5DcEV4VjVHRkFjc3dtRHBVUlZiRDgxWjBsRl9GYkdtcldpdnhldHV2R2UtQUlnWUxDLVdjLUFxT0I5dnBQZWtUZ3hKX1I3d0FjN291RlBhUWN50gGvAUFVX3lxTE5NcFRMQmRSMlVhemtqY01BR1VXcXdMUms3clVCQnlGbzAwZThjV2pLNTJjMjNyVWZBeUUtTlFHQndhZ0ZZSmZpeTNzVmg2M1d1MmRYeE1mLUdIdk5XZnE2ckktLUVveGhXRHRFU3o5VUJiVHc3QUI4ZG1nTmxubXpXMzhVd0pWbnhZbUVEUDU2SDJWWm5zWW1aUV9BX2lDTzBmNTlSUVYyaG9JbDRDd0E?oc=5",
      "publisherUrl": "https://www.jpnn.com",
      "source": "JPNN.com",
      "summary": "pengamat desak pemerintah basmi pinjol ilegal yang menjerat generasi muda dan guru jpnn com",
      "id": "2ff93f606c3a5950",
      "domain": "jpnn.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-38729265bd71c009",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-13",
      "title": "Pinjol Legal Menjerat, Cucun Minta OJK Evaluasi Aturan dan Penagihan - CNN Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiywFBVV95cUxObzlnRnlRVTRYbjZ5cUpzQWVJdUN1QThxT25wX05EdlZyZl9URGF0dm1lZS1sRzFSc2RndUNsN2JEQzhWSGpRZUVMWVd2ZHFvZFhHWkx4SkNSLURHTUo5cVNpTVFVSVlTN0llSnlNbGs5bXBYaWU3QmlKVERzRDZMTmM3cXFxY1F6eC1Wb0VGRVU3Z25uUF9DdGh3V1JfVHVFV0ZWM0tGUXJYVFQtVlhZX3k1M01LUWtfQ2o0Y2wxU2hPb29OSVlSbnF3WdIB0AFBVV95cUxQNVBOSEV5N3hqUU5XMkVHMHVHaHlVd20zdEJWZGZVaFlpeVBtbmh0bW1pOGE1bkVYcUU4NjNPQ29Icm0zT24wSmRyRVRWcGlTNXF3YWJxd0stc2gwcGNqdUNqVHNHQWJUZ1R6SlZYM0JYcVhUOWZHTVMtalJEaHVVdnJOcWhmdHk5MTBZWjl2SG0yZi1RdHBmeHNBeXZUOHg4Z2tBZ1dHeWU0Q2FKeFAyRUFEVG9qanVrTFhqa05La0NORWZFVEVNcTJfZFhzb25f?oc=5",
      "publisherUrl": "https://www.cnnindonesia.com",
      "source": "CNN Indonesia",
      "summary": "pinjol legal menjerat cucun minta ojk evaluasi aturan dan penagihan cnn indonesia",
      "id": "6aac6d14b7a5a996",
      "domain": "cnnindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 53.5,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d3fd683c4ef4d9e1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-13",
      "title": "Wakil Ketua DPR Cucun: Korban Pinjol Terjerat Lewat Aplikasi Berizin - republika.co.id",
      "url": "https://news.google.com/rss/articles/CBMitwFBVV95cUxPeDFObm5YeUlKNlJFZHprbnpHQVJkUWoxTFpvdW1xSWdTS0ZVbXVhMWJYY01qNmtocUtXUEQ3WVJfUEFQcUdQTEx2cWlDbUM0VHliZzl3bXZldFlKNEthNXJ4X0w5UEtueVFOWXhHelI5dmhIcFMzVnZfcE1rUnVwSlU5VFJCUDlWLVktazFJMjZHaS1sdURoRDlZNFdwRlNkRjNoSGZNYjdmM2YzdjNnSFpZNlMzMmc?oc=5",
      "publisherUrl": "https://ekonomi.republika.co.id",
      "source": "republika.co.id",
      "summary": "wakil ketua dpr cucun korban pinjol terjerat lewat aplikasi berizin republika co id",
      "id": "472a6c22cd29d824",
      "domain": "ekonomi.republika.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 75.9,
        "label": "negative",
        "negativeWeight": 3.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ecf586470538b072",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-14",
      "title": "18 Pinjol Punya Kredit Macet di Atas 5%, OJK Ungkap Penyebab dan Sanksinya - Digivestasi",
      "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxOWVJac2RfcXFKSWpKeHViMDVtUTZIOVdoSV9nNnFocGo1VERIZ041MmswWWdzeWNMTXNGOXdYMWVpUjRncGJob0M3QlY4Vm5GREZvQXVQaHZybDN6YVZ3QzRJNUFmcnZKLTZmNzNWRW5xLWE0eUZKU2hrdkZrbjlGQTQ4Q0czSXdCdlZqYjVLendCNGxfblEwcUNHMXJ1aW02UXFycUhyazBhU2Q1ZlRJVVNLVVdET25tVGZDdDlTVmVqamxrWEE?oc=5",
      "publisherUrl": "https://www.digivestasi.com",
      "source": "Digivestasi",
      "summary": "18 pinjol punya kredit macet di atas 5 ojk ungkap penyebab dan sanksinya digivestasi",
      "id": "cd2b8a0a11ceb12a",
      "domain": "digivestasi.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 74.5,
        "label": "negative",
        "negativeWeight": 3.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d724b166188cb840",
      "eventType": "regulatory_action",
      "eventSeverity": 0.92
    },
    {
      "date": "2026-12-14",
      "title": "18 Pinjol Punya TWP90 di Atas 5%, OJK Beri Lampu Kuning - Bisnis.com",
      "url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxPUkM5TmJCbEFqcFdhdGJ5SEZkME1IcUV0SzB5ckQ2bWFPMDNjbUZQSC16ZEFqT2VOVHprN2xwMVhhMmYxOS1Wb2lpMXVya01SWHlpVVpINlN5cjRSakxHREVIN3pqd21kRVBZdWNrd0NlZG41WFdSOXN6ZUZzNjRTWEdOemQyU0RGeHRVTmlySVViLTJlX2ZfSVNBZHYtRjVNRXMxUmRXeWY3blc1?oc=5",
      "publisherUrl": "https://finansial.bisnis.com",
      "source": "Bisnis.com",
      "summary": "18 pinjol punya twp90 di atas 5 ojk beri lampu kuning bisnis com",
      "id": "0435c76ebfc3e70d",
      "domain": "finansial.bisnis.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 55.6,
        "label": "mixed",
        "negativeWeight": 0.8,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1fb0ec3c0c01969c",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-14",
      "title": "18 Pinjol Tersandung Kredit Macet Tinggi, OJK Beberkan Biang Keroknya - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiygFBVV95cUxPWnZKamNZUFdUZDEzcjFqX09PSHRwLW5EWHVhcnB1amZnZHJqQ2ZFY2YwVUE1d2Y0TVVfOEcxay1lMGEyLWoxQTd3WnlYVTZrUVlkUWVxSV9jc0F2Yy1qRWhteTFsLXQ4XzU5NUdWdjZNOUtUSUtTdUlGWDlhWlZMSXV5MzloZnJkeEphQUZtUnNud2VvOG5xeEN6MG1EZGJLT3hBVmdBa1dOWktuVElhRlpKSEkxOXpycThtckVrTFJ1dTQ5VnVFakpB0gHPAUFVX3lxTE1ySFFPUldGd1d0dXlIZHhkaElIdThMVmhjSkhGTTdTSWhUVUFYOEJKRy1nT3Z0c1RzbTJXeGdrTEs3UHVEdDVWbjlyTTNFZlVsOHhIb3RfLUdpUHB3eVpyNE5GWDYyNzBvZHBjYWVEenQ0Ym9CdmdEM2FSLWdJdDdVd0NwNkR5MEREMVZMVzVBTVlJcVVVbjR2b2FEbk94OWhnRk55WXFEbk5qN2hrb2ZVM2hGUnpsVTlnRnNPTDlPT1JLek9MZlVla2g5cExtNA?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "18 pinjol tersandung kredit macet tinggi ojk beberkan biang keroknya cnbc indonesia",
      "id": "94fe6701ef14b8b4",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 1.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7d89d1709c54eecf",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-14",
      "title": "18 dari 94 Pinjol Legal Bermasalah, Marwan Jafar: Bekukan Penyelenggara Nakal - IndonesiaInside",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxQVnNpVDFTdkNqdVNJbmF0SllJT0V6NTd0cFdjWnUxZ2U1cVhuc203U2hfU25sbEVyUnJtblZsYThnbWdRVkxBUDlNLUFHZk11SEJaM3BLc0V1Y3NlZzlOSVh2d3NWOVExbXlFYk8wSzdWQk83cXFvSktpTk80alQtdHdrUHBGcmJsRXc4XzY4ZjNxUWlCdjJIOWtuZ3hURUxYbzBpS3RB?oc=5",
      "publisherUrl": "https://indonesiainside.id",
      "source": "IndonesiaInside",
      "summary": "18 dari 94 pinjol legal bermasalah marwan jafar bekukan penyelenggara nakal indonesiainside",
      "id": "396d47453db36046",
      "domain": "indonesiainside.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.7,
        "label": "mixed",
        "negativeWeight": 1.6,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-bd1a3a194ddd0ca7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-14",
      "title": "Angka PHK Naik, Risiko Gagal Bayar BNPL Menghantui - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxQeFl2aHhWLTJqVjU1ZzRZWTlHbFR6UWVGMTZJNExRLUp4T29oTUlwZ2V1Wnp4bXp0Zk94RVhCbzA2cDFqWGg4aUxtYmZFMDcxQjA0SXNUbThJT1ZjaDhNenA3aU5OY21BSlo1T3VzMjJuMFJseGlyRnhBSVZjdmNKbi1yVmROVFBicEMwVEU3cGdwUVVMNWVZelVnU2FBWEZwQzVVRVlhVm5Pc0g4ZEhoSNIBtgFBVV95cUxPdWVZX1dPU3k2MUZJN25rbGxSak8zcFU1eGJWS0pWZjM1UEVtc0tIT2dTSDBlNzlRN2lzWWNUcUxfWnozQlJyR3BPd2Rub2U3SGJ3MGd6M0h0am8ySkhrTTVPYzZtUnR4RUNXd1FkVE1vaUEyT241UHFIZU9xRDY4S1RGRDFWZnM3WVBDX1NNakFSdGhvQnoyNFNrUUtwUHdWS2lFeGdWR0Y2b2dzX1N4UnRfNHpHUQ?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "angka phk naik risiko gagal bayar bnpl menghantui cnbc indonesia",
      "id": "55a446882e0c5e15",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 66.1,
        "label": "mixed",
        "negativeWeight": 3.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9ffe381e5179f89a",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-14",
      "title": "Bisnis Pinjaman Online Tertekan, Kinerja Menyusut 12,6% - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxNUUlhNHFvQlJ4VjYzd241b3picE1ITXJXam1GU0NGUDBGR3NDYjBCNmNQMWw0bHA0OFlDSzBBQzI2TDhBb29PTy0zV3FOTEVGa0lidEx5UXY1YldPRUdISXZnb1NycnJrekg0RnhXOE0wRmk2dU1jWHFpRFQyZmprWWtheTB3UFBHZkZtMFk2WU4wS0hZVDNSQWhsTXo4NUJTMklSUWJhQjljZ2dSYlF0eVhKZXnSAboBQVVfeXFMTnY3TzVxRzhfOXd0Wnl2TGxFOVY2R1F6cGw3d0hCWnFaLVF3Q3RpUFNpM24zdW1wR2l0Ty14RjZaNkRjTjlNMlY0dWFzWVFYQVdMYVBKQ3BZazNzSEQ2b0Z1MkpMZUsxX3I5YzRFcVRCV1Q3QUFXZ29vc09nSTN5TjFtczFCTjhfZnNZWWVvV3lsbG1xbW5yaHp6eGtHMmlfOUZQbXJGVktkYkhHQzhUVTkzYzV5QURVR1pR?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "bisnis pinjaman online tertekan kinerja menyusut 12 6 cnbc indonesia",
      "id": "2d5c3ee82b72e501",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-58162d73f769654a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-14",
      "title": "Buya Anwar Abbas Ungkap 7 Masalah Pinjol yang Sengsarakan Rakyat, Korban Terbanyak Guru - Jernih News",
      "url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxPOWp0Vmo3OHoyV0tEbXlHa0QtdU9GcnlGYXNDbUgxRXo0REdlSllMMTlpcnRLZC1FQVliUVlIeUtWSnoxRFptdnpkckJjUTg2MG95LXpabDVaMVZrbk4tdFREU1dZVjdZMXJQdkhHTVQycktjXzRHTkpDV0NxcXltRG9ra18ySGJHMnBYd3pEMVdHLVExTm5SLUdCZTA5N2tmX3BEY2RZMVNjVVBXQ1p2c3paVThBUnAxeE0xQzM0aUF4ZmJh?oc=5",
      "publisherUrl": "https://jernihnews.com",
      "source": "Jernih News",
      "summary": "buya anwar abbas ungkap 7 masalah pinjol yang sengsarakan rakyat korban terbanyak guru jernih news",
      "id": "f95ef25e020cf76f",
      "domain": "jernihnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 61.9,
        "label": "mixed",
        "negativeWeight": 1.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0d02f45d00858e23",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-14",
      "title": "Cucun Desak Komdigi Berantas Pinjol Ilegal hingga ke Akar-akarnya - FPKB DPR RI",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxQemJJN3k1am1PT01peWgya2RiZG5zN1NIQ1hBVk5UeWRuVXFKM3NtNEFKalpnLVM4Y1d2ZHV3Yk91UmN3bHJtNFBRSUtTZUZVRGdmUm9xTjVsaTZDTDBFckVMbmJPaUw2bVFJUGVOSVlUeGUydUFnWHh4STNxUGdYOENQRGdHWjV2dXVIWEU4ZXVwRG00T25NZUJLTTI5dGdHTW5NYjZB?oc=5",
      "publisherUrl": "https://www.fraksipkb.com",
      "source": "FPKB DPR RI",
      "summary": "cucun desak komdigi berantas pinjol ilegal hingga ke akar akarnya fpkb dpr ri",
      "id": "ce3a639100290e2d",
      "domain": "fraksipkb.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f9ba394c2eed88d4",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-14",
      "title": "Cucun Minta Komdigi Berantas Pinjol Ilegal hingga ke Aliran Dana - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxQYmRWTW90ekpkTGc3SEMxNGN6VU1aZlhzOG43U3hpbTlYdlNlWnZ1SkJCenRyclZDYlpUZGU0N1l2MnlJaWpiVUJUcGp2MjB2bVVHaXJES1NCSWtXQWtUa1F2OE83VC1DZlZ6YzUwVmdmNUluLXZXeEQ0N3d4YkRQVnp4bjA0VzdYTHBNMWx0THlyZ3NQbHp2NDlLVnFOSXJ2OFBUVFBaLTYzYm9JOTFOaEVBQXZjR3Qy?oc=5",
      "publisherUrl": "https://nasional.kompas.com",
      "source": "Kompas.com",
      "summary": "cucun minta komdigi berantas pinjol ilegal hingga ke aliran dana kompas com",
      "id": "42c6d863cef94159",
      "domain": "nasional.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-98ecf388ff78c74a",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-14",
      "title": "Dikejar Debt Collector Pinjol Ilegal? Komdigi Buka Aduan, Nomor Penagih Bisa Dimatikan 1x24 Jam - ValoraNews.com",
      "url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxPUDZ1U3ZmSGlFZWVYN002TDBJRmtiSmxsRXl1QVNjT1NnUjZCcVQtU3YtWlE3TjZ2MldTWVhWM2dpQ2NER001UlAzZXpxOUd6VWRVTkgyV0tQYThmY1djWlNfeVBZUXJXelNkaGIyWERzOHhrc0tyemxyeFRaRmpnaHZwY1ZNTHpBNXdZd0RMVHE5QlAxcjhjX1diVTRVb2ticW5xRkNkVUx5S0JmQThXTTVjSVRvSkZtcVJoaVdMckxGb2R0Y3g5c2gwNGpGdw?oc=5",
      "publisherUrl": "https://www.valoranews.com",
      "source": "ValoraNews.com",
      "summary": "dikejar debt collector pinjol ilegal komdigi buka aduan nomor penagih bisa dimatikan 1x24 jam valoranews com",
      "id": "a76f85364892500f",
      "domain": "valoranews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 74.5,
        "label": "negative",
        "negativeWeight": 4.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e0f017a64cb866f6",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-14",
      "title": "Foto : Guru dan Jeratan Pinjol Halaman 1 - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMijgFBVV95cUxPdEVrZFlJcUR0bHAybVRvcE5FUFBIdURtN2s1VXJpQTdKemNNc2Q4YmJ3dzBPclc4V2ltYjBnNGhYdHFGR1E4bTM2amI4c3l1RjNvU2F5WU1CUjc3RjFuUlpQQ29nTURUbkhwOUhldmM0YkNuTXptSW1nLUxZQmo1S1ZXR2w3Ny11UXhCc3h3?oc=5",
      "publisherUrl": "https://nasional.kompas.com",
      "source": "Kompas.com",
      "summary": "foto guru dan jeratan pinjol halaman 1 kompas com",
      "id": "c1da74021330a5c2",
      "domain": "nasional.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4a6dab14cb88f8e7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-14",
      "title": "Foto : OJK Catat Laba Industri Pinjol Turun 12,61 Persen Halaman 1 - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxNVlBZaF9nVHpJNmF3QmdiVDI0NGNUQVpKLTV6bmxiZi1jbzFod2hVNHBtQl9YWVN0TURUNmhqLUZYa2xnMHluWk5OMmFBSHgzRjEzczRSeENxNFRHQlh5bU5tdUozb21KTXlpblNIeWlHRjl1enpXZndwckhETjctX0IzSUdmMnJUMGF0MzlmeERzc180NjRpX1dEbk1Rd3l3LUVsN3FVTmF3Znpw?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "foto ojk catat laba industri pinjol turun 12 61 persen halaman 1 kompas com",
      "id": "52bcaa23997391d9",
      "domain": "money.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 33.9,
        "label": "positive",
        "negativeWeight": 0.0,
        "positiveWeight": 2.3,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8ebc35913a5efeb4",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "date": "2026-12-14",
      "title": "Gagal Bayar Pindar Meningkat, 18 Fintech Lending Lampaui Batas OJK - Akurat.co",
      "url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxPTHJjS0Frb2tRT2c2UXQzeU1ZWTBxdlRCX1lyZEVTMFdwVzE0aGZZc1hsRlAxOUxJdHk3dHItb2ZwYkxMOTJpTnlVaF9YWE1RRlpreDlfdXowcFVDUWhGZlRYaDdpOVlidElMamc0QTgwNGFQUWN2ckJHTXd2RjZ6d3NtX2ZZRUFmYXVjc2FFOXotY0gtTmhGWk56dmgwcHhS?oc=5",
      "publisherUrl": "https://akurat.co",
      "source": "Akurat.co",
      "summary": "gagal bayar pindar meningkat 18 fintech lending lampaui batas ojk akurat co",
      "id": "f8cf516abec3e3c5",
      "domain": "akurat.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 64.7,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6e22595bec8d9e84",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-14",
      "title": "Guru dan Jeratan Pinjol - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMigwFBVV95cUxPdDFfU0ZoWGktd29LS0ZKZnBTSXBXcEFfQkFsSGU2blpzMUxHbUItYTYzT0RJemZoYVJ3Sk42SHpyekRaNkVXWFBjak5fVjRVSm5Hc1ZacUhxWDNLcU9RV3NONG82ay1fSG5VS2lKYTJmMnZWQUExYzZEOHR4alZNRDk5NA?oc=5",
      "publisherUrl": "https://nasional.kompas.com",
      "source": "Kompas.com",
      "summary": "guru dan jeratan pinjol kompas com",
      "id": "67093a7dbe12af13",
      "domain": "nasional.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c1e703bb1e88dc5a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-14",
      "title": "Kemkomdigi Tangani 70.394 Konten Pinjol Ilegal, Nomor Penagih Melanggar Hukum Bisa Dinonaktifkan dalam 24 Jam - InfoPublik",
      "url": "https://news.google.com/rss/articles/CBMi_gFBVV95cUxNVmdzWjZOb1VXNHhZSHRna2JpZ3RBRmQ1bjdWelJXaEJjM0pvckxnT29FMTVVd0QwSlVpc05OMFFlUHl5bGhITk94UWJ6UUtybzNYX2xfQnBTZFg4YVNCV3lMU2pBMV84VW1qZFMxdk9OMGItOVFtaTdzRTNmMHpiaEFUUlpUN3BFLTdfNV83My1rWXVSTUZRRGVjWmFYNlhUV2MwQjk0WHlieFdaZGMzdXVmTEFwdml6NVJfc2FXY1gxVHIySU9ERE5HQUlQZWhMLVUzY2htbUpHNjRpanlSYXdNQUs0ODVvWnptU2lMZl9KQTlNOHdPLW9NNHdiUQ?oc=5",
      "publisherUrl": "https://infopublik.id",
      "source": "InfoPublik",
      "summary": "kemkomdigi tangani 70 394 konten pinjol ilegal nomor penagih melanggar hukum bisa dinonaktifkan dalam 24 jam infopublik",
      "id": "155cb54a9fe6003b",
      "domain": "infopublik.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-866579bda4e75223",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-14",
      "title": "Kredit Macet Pinjaman Online Batumbu 64,37%, OJK Batasi Kegiatan Usaha - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiyAFBVV95cUxPUTZzVDRHWFk1UXpmelFxNFlKQnNua3VobFphSmx4UXV0Wl9zNG9VSjVOYTlWS2FscWFBV19ici1CTHI5Vk5WT0g3MmplMXllYUUtMmJpQVhRQmtJNXNIamw3bVQxYjJLUVczNEZGczgtbmQxQ1lGZlNKT256SEZKa0tMSm45Y05aRGVnZi1DVTNPNXpuTFZENURVbGtTSHhvRUFkU1lLdTJHZWJqSHBIYXpybHZSU0RNX0FyandDRGs0WDZfSkppWtIBzgFBVV95cUxNcUdJbDdIZ0J2Tlh3NFl0SlNfVmhKWTNoVVNsRVdCcXQ2RDVTZkEza3dxNDNRS2o3ZDBpSmZwNDI3MmpCa2swUWZGanQtMWM4OEh1X2RVOGhKdWN4T3JhRlhYa3dET0x6Zi1hdWNobGVWb25xcWFUM2dLX0RvS3U3Z2JBcTI5elZQNDNraThDUUNITTF5NHhPSXJsX0kzSTlJblRTU3NRLWlVQ3Q2dWFvUjFNblA1ay0wY1Fqa0xKMnI3RzZvLXZlOXFaUW53Zw?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "kredit macet pinjaman online batumbu 64 37 ojk batasi kegiatan usaha cnbc indonesia",
      "id": "2d261424759f1f2e",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 54.9,
        "label": "mixed",
        "negativeWeight": 1.5,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-02dd8345092e96f9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-14",
      "title": "Menkomdigi Meutya Hafid Percepat Pemberantasan Pinjol Ilegal Lewat Sistem Whitelist Bersama OJK - Golkarpedia",
      "url": "https://news.google.com/rss/articles/CBMivAFBVV95cUxPbHFUWThDWnkyRUxaTTFudkpsQUhrWmRIZXlHakIwT3lpOWU3emRSZGllZWVvTEVUc0d0LVUyNHBxRnB5Qlc0am9OOUFDMHNIWWlIM1RHZzlqNXBlMThfMi1DeFpHLXMzUS1tdlZOeWxPWm55Ui1vaDlXLXdwb3F5ZjJVTUVOWjgwVWtkNWR2cGtiYjBLcjJXcjhiRjZVM2VtR0JJNFVIY0V1VzM1dFhMVW9UaDM1Qm1nZnRheg?oc=5",
      "publisherUrl": "https://golkarpedia.com",
      "source": "Golkarpedia",
      "summary": "menkomdigi meutya hafid percepat pemberantasan pinjol ilegal lewat sistem whitelist bersama ojk golkarpedia",
      "id": "3b3e3f6be5d9889b",
      "domain": "golkarpedia.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6eb057b820c590f3",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-14",
      "title": "OJK Buka Layanan Cek KTP untuk Deteksi Penyalahgunaan Pinjol - Limapagi",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1KV0RrT2J6OUc1aFE3Sk0tTThudkJ0WjV2dEYxMWNZcWszd25JUWV5U3pCZFJ2V2l6Q1RDLTBFeHVsdWFzMnNNV0ViUER6ZjBtOTFJY2hDTU1qVnBkaUM4M1FTeTJsUms4?oc=5",
      "publisherUrl": "https://www.limapagi.id",
      "source": "Limapagi",
      "summary": "ojk buka layanan cek ktp untuk deteksi penyalahgunaan pinjol limapagi",
      "id": "42c3d36e7c48063c",
      "domain": "limapagi.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b937c8bc86c187ba",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-14",
      "title": "OJK Catat Laba Fintech Lending Turun 12,61 Persen - Limapagi",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBPYjI4YTFIV09PWWI4Vi02ZU5SOU1fZFJPbmVvdmZMVlo4MjdOd3RxZEMyYjdLZlM2bjJtdV9IUzNHQUhWZGJQeUVxd3NscHVDcVAydmZKcW5zN1VjVTJoOXFFT0wyQ3B3elQ4Y2N3?oc=5",
      "publisherUrl": "https://www.limapagi.id",
      "source": "Limapagi",
      "summary": "ojk catat laba fintech lending turun 12 61 persen limapagi",
      "id": "29c01ee5e721b765",
      "domain": "limapagi.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 39.5,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-207e0a27f1b0b003",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "date": "2026-12-14",
      "title": "OJK Catat Laba Industri Pinjol Turun 12,61 Persen - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxNSjR0dmd2d2dBd2QzSk1IUVV2TjlScTJxR0dtY05wUVphOXpsVGwwTjMzMjRJSzM0STFJZTRUSkYtZFBqZm5rRHI5T1B3WnlEQ29nUDNkaFVuM2VpdVMzeExBTlY1MGhlN0VyS3VUUzU3cjFkMDlxbVZ2ZTJLaEJjMXF0aEZ1amUxNkJ2dXJSRWVlSENlcnV1WTFQWWxfS0trcFE?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "ojk catat laba industri pinjol turun 12 61 persen kompas com",
      "id": "5ddfb6a996b81c87",
      "domain": "money.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 39.5,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7318b5f37f9d5926",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "date": "2026-12-14",
      "title": "OJK Perketat Pengawasan Pinjaman Daring Jelang Libur Nataru - Limapagi",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1SY3FRVldPOVlCRUoxTlBGalAzb1lVdEs1VVZqdlpMWEFsUElyamppZjJDMVFmQm9renNCT2xrNG5XWmphU0V0bGtKdGd6cnM0Mi1FM1ZuRzdyVFhPZTNpS0dLaEFHREFhbnl6X3ZB?oc=5",
      "publisherUrl": "https://www.limapagi.id",
      "source": "Limapagi",
      "summary": "ojk perketat pengawasan pinjaman daring jelang libur nataru limapagi",
      "id": "eb725272ae418cc5",
      "domain": "limapagi.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-30265866db3411c7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-14",
      "title": "OJK: Outstanding pendanaan pindar ke sektor produktif Rp35,61 triliun - ANTARA News",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxOYXYwTEpCbVR6TENrU2FoSGYtXzN1Qkx4aDFpeXRDVG1iTkQyeVBmNjRmMVRoa0RTZEhVNDBOcXpSdzk1aUFsLUN2NkhHa3EyY2VCbDZpckNUVV9QbHE0OVUybUVqRWFscU1Fb29HZF9IU1pMVExOOHgwZHVoUlQ3MXRwbWVOUHlMM2p2RUJiTHY5VzFseVRXUjJpMUtFdDhqbnMwWkFmdUFfamlITVHSAbABQVVfeXFMUDdDX3Rrd2JqSVM5RVRkRll1cTFrQy1uRWtDalpHZ1hVdnhEVmxraURhM0lLME5BU2dLYWY5QmdBTHBFZlR0Vlk1WGZsUjVQZ2xaa2syaFhTc1BKUDBPWlJsWTdGLWJ0d1BoNkF6VFFVX25tU2c5NVBCazZHWGhFNEVqanA5UlJETUVXRHNSYUdIcnRlMUMtOGo4cm1KS1BpNFJ1bnV5T3ZJdGxfaGY3dG0?oc=5",
      "publisherUrl": "https://www.antaranews.com",
      "source": "ANTARA News",
      "summary": "ojk outstanding pendanaan pindar ke sektor produktif rp35 61 triliun antara news",
      "id": "6432e2ab9bb161fc",
      "domain": "antaranews.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-392057dae380387f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-14",
      "title": "Pekerja Kena PHK Berpotensi Gagal Bayar Pinjol, OJK Minta Fintech Lending Waswas - Katadata.co.id",
      "url": "https://news.google.com/rss/articles/CBMizwFBVV95cUxNUklodmpablFrS2VTNGpXc1B3NTF5QnFLRnZoM0h0elppRFpnWlpubVZVYmQxRzhmSlMySVM3aTZSRFN5M3d0bU5mWXY5MlhfcFJSNXRCUzAtMXk3LW02Z0MxVnp5Q0hxVlFqdFdMcS1hS0JIazRCaTNVbHFxV240LWhFTXJwZmVnMVFfZURReGdKR29qVmNUcG9hNlZkZGxsSFoxYk1pdEhJcFdBcTgzaGNrUVozNUctWlZHc3k0S05MOE5vUTA4bHh5YVdWdVHSAdQBQVVfeXFMT1RIRTVNWkZhOTZEUWk0UG5SbFZ3Q1FHdUJOQTdfZ0hPeXFOYU9oWTFDV0ZGQlFKaVJKQzZaV0xMNmVtZ2FGSzU0Z3F0dkpXdjFxTV9FVE5KajFUUmstMmt0b2l1T3R2eUJwbFFRREZ3OERiNnJWa3AyYW9NV3dIaEpkdFgtb0hVM3RjeGwwcDBQWTdXLTE2aTF4LURjalRiR3hWNHMtUEdzODh6X1ZuVmhkX3Mtc1hxdGgxb2stTWlNRWlVdS1DcU54QWU4NkxIcm5GUlg?oc=5",
      "publisherUrl": "https://katadata.co.id",
      "source": "Katadata.co.id",
      "summary": "pekerja kena phk berpotensi gagal bayar pinjol ojk minta fintech lending waswas katadata co id",
      "id": "a06c611806f9a545",
      "domain": "katadata.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 64.7,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e5751dbaa28da477",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-14",
      "title": "Penindakan Pinjol Ilegal, Nomor Penagih Bisa Dinonaktifkan dalam 24 Jam - Bisnis.com",
      "url": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxQUzlodi1sSmQ4cGV5UUdBRDBBRHEwcWJxekhUZktFblFqcmIwWnVvMVVoc0swYTVvX3NFQ2dMd1Z5V1pYU3haazg0X3dEY25YSUFCT2pER2MyWDNhSHpBbloxZ3BUM0ZSU2lNcHRHc0U5RjF0UXlSMHFhUTBXaGdWR0R2N0JqUF9BeVlOVmZ6TVhhNVFrRWd6ZWdHTmt3ZTlNOHJtOWhiX2Njd3UydUFMSVBFYTVIdC1Tei1YOTdncmttX28?oc=5",
      "publisherUrl": "https://finansial.bisnis.com",
      "source": "Bisnis.com",
      "summary": "penindakan pinjol ilegal nomor penagih bisa dinonaktifkan dalam 24 jam bisnis com",
      "id": "2eda8ddede5787c1",
      "domain": "finansial.bisnis.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e24d89e2ac9d4992",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-14",
      "title": "Piter Minta OJK Perketat Pengawasan Pinjaman Daring Ilegal - www.suaralandak.co.id",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTFBEejA5LXptY0NSR0pzWmRZdElpaUpXdGlJckJSTUNnLUtpRDRkNUJVX19xY0VFR1hiTnktZ1hldThnYzczSzlacXdqYVRWNW1iSkZTeV9EZ25WdUJyb2ZTNG9ZY05sc2k3S294TUc2b3FKQmc3?oc=5",
      "publisherUrl": "https://www.suaralandak.co.id",
      "source": "www.suaralandak.co.id",
      "summary": "piter minta ojk perketat pengawasan pinjaman daring ilegal www suaralandak co id",
      "id": "04390e3267c9571c",
      "domain": "suaralandak.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 54.9,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 1.3,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3fbb7fc2cc8f3430",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-14",
      "title": "TWP90 Fintech Batumbu Tembus 64,37%, OJK Jatuhkan Sanksi Pembatasan Kegiatan Usaha - InvestorTrust",
      "url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxNdFFCMkNNZGRtWjZTOFkxVmJHb3FwVWlxOVRPUTNBOWEtQmJONi1SZUVNSlZjU2x4cXh0bTJSN1pFVkQyd0NBdGdqZi11bjFGZU94SjMxa2JYdmprN2R5UzlmM21KaEthZ1BBYmo1WGN2YWhfQVlCbzE2Nk5JWndTdkhVdTk3NWdXUkFhSFBDYkdLQTZPSkdHd2pHU2I4NVg5U2FLRjZlbXFGeW5MaDRPVGJtQ1JPeFNISS1qbmQ5UQ?oc=5",
      "publisherUrl": "https://investortrust.id",
      "source": "InvestorTrust",
      "summary": "twp90 fintech batumbu tembus 64 37 ojk jatuhkan sanksi pembatasan kegiatan usaha investortrust",
      "id": "d7924592a0898fd2",
      "domain": "investortrust.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 69.6,
        "label": "negative",
        "negativeWeight": 2.8,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5ac7bf7a1bbf487d",
      "eventType": "regulatory_action",
      "eventSeverity": 0.92
    },
    {
      "date": "2026-12-14",
      "title": "Top sepekan: Beda Purbaya vs Suahasil, kondisi Bank MNC, review FTSE - IDNFinancials",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxNQ2MtWmxSelZtQmxhY2RreE1PeUZ1cXUyT3NfYXVhZVYtV1JUSEZ3VXc5RjJTd1h1VkpKQnVDazFaSjZTNGhONkZHQmZjdVlaZXRudlQzNXNTM0R1NF8xZDFNQVZBd2NENGxMeVBScW1LWDhIdllBdHB3V1M2RmdWeDEzQ1dpV3dfVDF4M1hNUG9FLTFTb1d6M2FrLUdRNUhhS3V5T2ltYWlTVGpOTnc?oc=5",
      "publisherUrl": "https://www.idnfinancials.com",
      "source": "IDNFinancials",
      "summary": "top sepekan beda purbaya vs suahasil kondisi bank mnc review ftse idnfinancials",
      "id": "f1eb341d28f1ed1e",
      "domain": "idnfinancials.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7ee8a983ff2b06da",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-14",
      "title": "Waka DPR Cucun Desak Komdigi Berantas Pinjol Ilegal: Sungguh Sangat Meresahkan - kumparan.com - Kumparan.com",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxOR1puV1F5Vmo0dE9YUDV5V2lDTEt6M3JGQ1pWWS1hZ2t3cGU4Wjk1OUxoYWtnd1F4QzR1OFkxcUV6cUlFeXlGTHVld1ZRcXh4WDhZZ1lEc3U0NV83aUNLMnM5RFJiZnJBTTBpRkstZVFFZFhrMVFrLTg3dkhBdExOLThGVzFZSndjNnMyT2xJTXJOblNTR3prY0FXRTNsRzRGdmdOMnZWU2tMUUw4VDQtV3FXUjM3elZETkU4bWZyRkvSAcgBQVVfeXFMUDcyMlVqa2UwRk5LQk00Z1FGRXd0Mnp6eHFTN0NNTl91Wk9Oc2VJTC1QM0w4YXdYd3VLbEtpNGFJX1l1S1lIYkVkeWtITFhITl9WN0VtTkNFZFNZN3M1Z2hSVDhZZk5VUjZ5SGR6Y0FVYkFSZEJLSTk4TmJHUmxzTFVpWWttWVItSlA4TlhpRGJSbEpfbmtaWDducWtBU0I5SEdLRGRlOEQ2eGt4VU1GXy10WHZCTzdUZzdnYjN6WUFPWF90dGZvLW4?oc=5",
      "publisherUrl": "https://kumparan.com",
      "source": "Kumparan.com",
      "summary": "waka dpr cucun desak komdigi berantas pinjol ilegal sungguh sangat meresahkan kumparan com kumparan com",
      "id": "a7c91f13697bce5f",
      "domain": "kumparan.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4570c91414734989",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-14",
      "title": "Waka DPR Desak Pengawasan Pinjol Ilegal Diperketat: Rakyat Jadi Korban - detikNews",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxOMkRjNWtvVDBwR184eUVHeXljdjd2MmNsX205ZWVGSjJGUE1wWl9jSnZ5Ujk2Q0NyeW1YRGFldDNzWmJPWTl2NGoyQVozYm85QVRicWwwS292Tm40T1BjTGxab3lVeFF2RVJmT1QtZ0FQblJZdXotRjhMZG1UQ093d0FXVTNnSU5LN0hxNUJDSk5nc1RyY0ZFZ1VaNnJtR1hKSVBYQk9rejMwMS1lX2fSAbMBQVVfeXFMT21pY1ZScUd4bGg5cjJwNkhYdExGaGd1SklSMDU4aDZCbnNpeEJ5XzJQbm1wSmRndUpUNnRDaDlfc2h1Y1NmdElFSUxyeXhPU2JGVkhFb2F5UkFNZlp3ZGYyV0ZETVpjQ0NvaURncHFuWlplLTdFM1lWREJfaXcyNHBqSHFPcE9FOWVrcFRRd09vdkxva0ZEeERCYzluZXlTVGpPWlhTYlVGQ3JlUHBMNk9wamM?oc=5",
      "publisherUrl": "https://news.detik.com",
      "source": "detikNews",
      "summary": "waka dpr desak pengawasan pinjol ilegal diperketat rakyat jadi korban detiknews",
      "id": "c5edecd08c571a68",
      "domain": "news.detik.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 72.4,
        "label": "negative",
        "negativeWeight": 3.7,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9b6313372cbb5f56",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-14",
      "title": "Warga RI Pakai Pindar dan Pay Later Buat Nataru, Bos OJK Buka Suara - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxNT0JfcWdYUmdmZUR6T3g1VGlRLTJQdXJfV3Z5dmo4M0hXX1JBTUU3aDNSZ0JRazJHVDExNlJwSWVvWUIyMU5BaUhzYzg4cDUyWjZXWjkwNUp2TXo1SHFrYlBCSC1Oa2VCazRSX2FlVjNBbGVQMUZIcjNlSDdNdWkzekotRkpMZmxqU282SENBZTZBUXNEcHRZS2FFM1BTN2pBOWg4REw0ZGF0YW9VNVZZT2hBa0lLR1IwRzlBbmtVRDVJdlh3eTQw0gHMAUFVX3lxTE8tNGhlelNUWXZXYkVKZjJBYjY2ZFZhaHE2MHBVNFJoaHUyZ1ZnNEdYMmhWMUVJMUFjVWxqMmtuRDdEMmt0OW52QVhkNHBYb2IxNlFWaERJb09aM2xLWHQyT1o1QmM0WkNjWWxLUnhHQ2VaeGFzYzRjWi0xQ1pCTEdnY0RKVDBQbnpuME1ENkJFbkZtZTdXQ29sZTNvRzhhdUtfSjk2MDAyOFBhUGplU01mZF96M1RnU2xQb3UweGR2YWx4T2VfdmtnUjR1Ng?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "warga ri pakai pindar dan pay later buat nataru bos ojk buka suara cnbc indonesia",
      "id": "230657c0faf02699",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-823d7a882941acd8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-14",
      "title": "”Redaksi Yth”: Pinjol dan Generasi yang Terjerat Cicilan - Kompas.id",
      "url": "https://news.google.com/rss/articles/CBMieEFVX3lxTE45VUNSaGIxdGhxOE9ZdFdvUDhSakNnSFd3ZnhYU3hOamVNOURJbk9Kckx3ZXdkTmoyUU1pUG5NU2xtencyNE1LWUFncVVMdDlPakh2bG5RSWtSRzVrcUZyOWp5OWQyc0dpY1pyN0pmc2g4T0pwbXlJeA?oc=5",
      "publisherUrl": "https://www.kompas.id",
      "source": "Kompas.id",
      "summary": "redaksi yth pinjol dan generasi yang terjerat cicilan kompas id",
      "id": "6bd6bdb50b888686",
      "domain": "kompas.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 64.0,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ced532f845ed849c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-15",
      "title": "Cak Imin Soroti Pinjol Jerat UMKM, Minta OJK hingga Polri Turun Tangan - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMizAFBVV95cUxONTY3cmJtMmE0WG9XODlVc1pid3lwNzJ3WkFRU3BuemtHOUJHRHlyOHFqWVhhNTBTNlJsZkRJLUZGUzBybEhyYXMwaFE5VEViTXdldF9vWHhYTFQxSGlUQ3dlNUFOUGJXTDRpNjNCTkJtZFpOeG9RWFlpUU9zejJxSHZ6VUVlZ0l3bmhIaHd5Y25OT09Zb0dncVdyejhNZ1lVdElwbTYzQVFCcktfTVUtWHhMUzR4VllvdWRsUGlUc1RmaFc4UUU2Q0l1Um0?oc=5",
      "publisherUrl": "https://regional.kompas.com",
      "source": "Kompas.com",
      "summary": "cak imin soroti pinjol jerat umkm minta ojk hingga polri turun tangan kompas com",
      "id": "7db98a2a143cceb4",
      "domain": "regional.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 45.1,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.7,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-fe6858515dbf2090",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-15",
      "title": "Cegah Jerat Pinjol Ilegal, Judi Online dan Penipuan Digital, Polsek Kasihan Edukasi Warga Ngrame - Polda DIY",
      "url": "https://news.google.com/rss/articles/CBMi9AFBVV95cUxNM1AwMHlZUFhjNTNhZGQ2M21sWXNrc1JxUmVKTEVmU0ZnM2dIRm03Vk4xOTZ4dE1nREEzVWR2TEc2S0QzZGVIaG9lc2otcXJKNk13cGVTZE5GT1VlQWZYMmpBMDJhcGtya3pNaFdJamkweDJtNnBwRWtQS3BTa0tfR2dNT2xYd3d6VUtHQ1VzMmItQ1RaeUtscDBpbHpCVHQ0V2t3VExROGMtZkRIdVdmVFJ6MFQ3YWdLRHdFZzAwNk1aUEdxYTQxckFkUGdqSS1sWVhVVC1EckpJQkw1TDFhd2NkR0QtU2pQdkNxQXF0TzZjSzJq?oc=5",
      "publisherUrl": "https://jogja.polri.go.id",
      "source": "Polda DIY",
      "summary": "cegah jerat pinjol ilegal judi online dan penipuan digital polsek kasihan edukasi warga ngrame polda diy",
      "id": "6ca451f2591955d0",
      "domain": "jogja.polri.go.id",
      "sourceClass": "primary",
      "sourceFactor": 1.0,
      "sentiment": {
        "risk": 78.0,
        "label": "negative",
        "negativeWeight": 4.5,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6e1390c98fd587af",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-15",
      "title": "DPR Minta Praktik Pinjol Diawasi, Komdigi Bisa Nonaktifkan Nomor Debt Collector - Katadata.co.id",
      "url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxPRDJzbFM2dzNoMkxBUGFGcXZSeHJiVXZaTGhiWnVfNHNSQl81Um95cVRrOGFpWlZyVUFlTUZNSmZ6YWNxcWlqbHNmZDJqUEZkY3lEWjRwZHQ4UHlWZFNkZ0JGQ2d2SWp1aE1vOUNqbmRrYVVaNEx3alg5ckxTSzFqMWE4MFRTNmV6R3NyZVNITGVFM0VZNWZQckxVQS05ZlNLaVdwUVh5T0MzUDBHQlF6bGx0TkN1dE0zSnJWRHZoRl9fTnJsRWc2R0c4NlpBZ9IB0wFBVV95cUxNVEVDeV9nV0RINV9RWW11TVdRMWl2MEhnaklJT1lUWkRNSDk0anJzZ0ppRkMwNV9IUFdEbjIxWXFKeEFkQmNaTzNSZlI4aGJiN1BMMEJ6cGtOSU9WS0NjWXFlWHNhakMtMkdmTjJYWG5IQ0ZrN2ZxRkVsMXZkZjJVWWVCVnczYnlQbUE5VGNwQnFJQko0OEZIaElLTF92WWZjbWFDVVJValRJZms0Zl9GcmR5bEFYVWRFM2NReTJJVldaaGxGR1N0OXFraGxTWWo1eWtr?oc=5",
      "publisherUrl": "https://katadata.co.id",
      "source": "Katadata.co.id",
      "summary": "dpr minta praktik pinjol diawasi komdigi bisa nonaktifkan nomor debt collector katadata co id",
      "id": "8afe6eb65d45e988",
      "domain": "katadata.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 64.0,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f102f46b6fed6889",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-15",
      "title": "Gelombang PHK Mengancam Kredit Paylater, OJK Peringatkan Risiko Gagal Bayar - Warta Ekonomi",
      "url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxNV3FKeXVQd2hjQkp1U2FSSE4ydW1Gc1l6R3d4RGc2eTdPVnB0dW5La2NFVlI5QkU5ZEVYTDVCb1pORzlzNHNhLUZGcTVuZjJtLURZMkJBZjV3RTl4dkV5ejNCOEFkYkRpenhWRUFYamNTYkg2a1ZDUEpzdnlTTkxVOVJsZ1g4d0lDekN5SlY1OVJVUk0wTnpzRV9sTEU1dnQ4UUYxSmdxR1VyWld3WFd1WU5R0gG3AUFVX3lxTE52Z1lMM0R1OWhkYXhFdTN2Qmg3amdPSExDYXZ2bFRfbDZuVVM5Zm8xVF9jbXNzNm9xbU40cnBjX0NRN3ZBOTBLMVlsejhHVTBNcHJUR1lMeDlNRnRCYUxJb0hXYnFQbHJiUUxZVTFfZmptc2pOYktOdl91WmR1WnVGdGpOcXRVV0xVb2ljUVJ4SnpwQ2t6UVcxNXEzYjBudUdaekhKVG5TbllLcXdWemN3Zmt0VDNKaw?oc=5",
      "publisherUrl": "https://wartaekonomi.co.id",
      "source": "Warta Ekonomi",
      "summary": "gelombang phk mengancam kredit paylater ojk peringatkan risiko gagal bayar warta ekonomi",
      "id": "e8092df73d437217",
      "domain": "wartaekonomi.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 87.8,
        "label": "negative",
        "negativeWeight": 5.4,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-450fd7b87bc22260",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-15",
      "title": "KEMKOMDIGI PERCEPAT PENANGANAN PINJOL ILEGAL - InfoPublik",
      "url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE01MVh2ekROTkc1V05OMmlxYkJvVld2S1RLOFctaGRYd3hydVNVcno0STdIOXo5SDJCU2NEb3lXel9ySDdEcjBpR2I4Wkc1YjVjQUE?oc=5",
      "publisherUrl": "https://infopublik.id",
      "source": "InfoPublik",
      "summary": "kemkomdigi percepat penanganan pinjol ilegal infopublik",
      "id": "f3f4be3695bb255e",
      "domain": "infopublik.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d690237958514992",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-15",
      "title": "Kemkomdigi Percepat Penanganan Pinjaman Online Ilegal - Pemerintah Provinsi Kepulauan Bangka Belitung",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxPMEZpSzM4WG0yazVuZGNNRThVRlV2VnRCek95OTdObURZNWgwUXlpc05oMnBfaUtXeEhMNEZEa3BSN3dUbDdYQ0hpNzA1X1JFRzhPVUxtNXFlTDg1bWpvWUFwQm50b2NIRmFlZmdvQXV1T3IxRGJmS0d2QlY5TWFhZXphRnQyMXVZWTQ1cXFFdV8wQ0tzUUtWTFIzQ2hLZw?oc=5",
      "publisherUrl": "https://kominfo.babelprov.go.id",
      "source": "Pemerintah Provinsi Kepulauan Bangka Belitung",
      "summary": "kemkomdigi percepat penanganan pinjaman online ilegal pemerintah provinsi kepulauan bangka belitung",
      "id": "77a8302f7109300d",
      "domain": "kominfo.babelprov.go.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 54.9,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 1.3,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7d4d11a2000ffce7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-15",
      "title": "Kemkomdigi Tangani 70.394 Konten Pinjol Ilegal, OJK Terima 43.229 Pengaduan - Ngopibareng.id",
      "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxOam05Rmdaa0FoSEtDVGpDNjQwOW1na0pFZlVEd3JHRGhNcU52NnMySFlZckxvMUJzRTdUOE9KNUxFLUVUMWVXVWdMQ2xValBJSF9Bam9PSEpDNDNCVWtvMVU1UXVKcVhtRlJCNVRJX1BldHR6YVZQTTM4YWw0amhZOC1PNzhHMUNoZHlYZkV2VGV1WW5CU2ZHcUo3UUlYWTlXZV9sa01KNHZSZw?oc=5",
      "publisherUrl": "https://www.ngopibareng.id",
      "source": "Ngopibareng.id",
      "summary": "kemkomdigi tangani 70 394 konten pinjol ilegal ojk terima 43 229 pengaduan ngopibareng id",
      "id": "f9d08fe4b4db12df",
      "domain": "ngopibareng.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7ae25892c008101b",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-15",
      "title": "Kredit Pintar: Pinjaman Tunai Online Berizin OJK - AndroidPonsel.com",
      "url": "https://news.google.com/rss/articles/CBMiV0FVX3lxTFBPSU1rYXlaR0wxenNzNm5jU1pmbEluWUVHUGlSRGNFd3B6bGRIYjlOM3lMNzQxODZ2QWZseFNIdHlnbXN5ZDd0LTZhNHhvQWpoLXZZZlpUdw?oc=5",
      "publisherUrl": "https://www.androidponsel.com",
      "source": "AndroidPonsel.com",
      "summary": "kredit pintar pinjaman tunai online berizin ojk androidponsel com",
      "id": "aeac402740449868",
      "domain": "androidponsel.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-03be6d2ee04ca3f8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-15",
      "title": "Lindungi Masyarakat, Menko PM Minta Pembenahan Sistem Pinjol - InfoPublik",
      "url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxOeVN1enFDNGxEbHJhcHBEbDk2bHBWYlBjMloyT0lCLVFVZVEwdWdXdW83bnVoNjR6bVRzUGVhSmFNTXJWanIyS0ZrdENXUF83Q0pUbllXMUpaU2F6d3owNFpCZFd2cHFfSWg1a2p2dWpZNENlQ29qTW5lb3YzdWFGWkhmMVQ0OWtaMU9SdnRtZXU4NXpvMVZnNVpkWTRhWUtRNHhQQjloeFgwUEM4cVpEY0p6Z3ludGpkbWxsY05B?oc=5",
      "publisherUrl": "https://infopublik.id",
      "source": "InfoPublik",
      "summary": "lindungi masyarakat menko pm minta pembenahan sistem pinjol infopublik",
      "id": "7e8df9d7078cac76",
      "domain": "infopublik.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9db9e152b5aaeb38",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-15",
      "title": "Neng Eem Desak Pemerintah Hapus Pinjol Merugikan, Buka Akses Kredit Perbankan yang Mudah, Bukan Menjerat Rakyat - mpr.go.id",
      "url": "https://news.google.com/rss/articles/CBMigwFBVV95cUxOZjNSLVY0M0lGUUxQTDBzZUdGY0JIUDdQajIwaHdUQXFXYzNBQWpFb2lyR1dWc3VZYkVCZzNsSktmWDRDNjdUVURNUDkwTG5neVVFc0lwT3ZxNlU5dG5hbUMxbXNYM01lWFRoUmptUmJKclFYOVpEWXM1XzZDSDRSbm45WQ?oc=5",
      "publisherUrl": "https://www.mpr.go.id",
      "source": "mpr.go.id",
      "summary": "neng eem desak pemerintah hapus pinjol merugikan buka akses kredit perbankan yang mudah bukan menjerat rakyat mpr go id",
      "id": "95fcfa8fbb398b30",
      "domain": "mpr.go.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6971b6517ed5cdf0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-15",
      "title": "OJK Proyeksi Industri Pindar Masih Tumbuh pada 2027, Ini Pendorongnya - IDN Times",
      "url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxNRi1SUndYbTcyRmRZMW9INkd4QzNzN3c0Rm5Nd3Q4ZnZRRzBqc0dPVDE2eTFWNlZxeVJRS0VzaTIyX0lWREtLMmtFbktUMUR5UDIxdlAyQTF2ZkxBTklLSS1vMmhpaU50NVNLYXlZUTRXR1pKcmxZVDQxRXZ6NmZsZERkZnI1ZmpwcUpRVjlvSlE0aThOMFE0UzZfWm9iUUdMS1M0SmlBeHZ5QVdiODMzMXFVaUprVFBOMXVfaUFOU194WEth0gHKAUFVX3lxTFBleUpmVjlkZ1hCOUhXaEtUMGk1LWczVmNZUkRweVZ3ckNOTE8zQlpocHVwTHloNEkyQmpYclhNdUFBZHhwMmZqZkc4STVFX1hfN2hUYno4bzY2MlBENHZodVp4T0J5bnZNOU1tcC1heEtpRjBKNGlBOW1sNHZfbWVmOXNFYUZUWWt3LXJiWXRaMnhRNVREblVVb3VLSzZrRXRiaklvSzZSQXprM3ZUQ2k1VGFZYk05UUZIbVJNdWpKQzVPSUQzQUtRcnc?oc=5",
      "publisherUrl": "https://www.idntimes.com",
      "source": "IDN Times",
      "summary": "ojk proyeksi industri pindar masih tumbuh pada 2027 ini pendorongnya idn times",
      "id": "b9b6df1d26975507",
      "domain": "idntimes.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 40.2,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.4,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3407f9258dc8d3ac",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "date": "2026-12-15",
      "title": "OJK Sebut Laba Pindar Berpeluang Pulih hingga Akhir 2026 - BertuahPos",
      "url": "https://news.google.com/rss/articles/CBMilwFBVV95cUxQV3pEVkxRa0xFdFZCSzlFR0p4cGVqUFpfYm5MRVRJZVlaSmUxUm1pdHdVTDYxMGZQbHBaRU9RenBHZlVDZldZWDNGa202SEhsd2hhZE1Ra2EyMjFFelNKNzNQNVRyWWU1UC15cVd6cFdDSjVSbEZ2Y25JUDFsbklkaHhTTlEtSTBaeldDcXF6NG16NkNBRWdJ?oc=5",
      "publisherUrl": "https://bertuahpos.com",
      "source": "BertuahPos",
      "summary": "ojk sebut laba pindar berpeluang pulih hingga akhir 2026 bertuahpos",
      "id": "60b6f68214ba9fc8",
      "domain": "bertuahpos.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7a4e260b7cf72a03",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "date": "2026-12-15",
      "title": "Pemerintah Tangani 70.394 Konten Pinjol Ilegal, Nomor Penagih Bisa Diblokir dalam 24 Jam - Kompas.tv",
      "url": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxPN0VIZExKQ2JQRFRHUTdfUnBHSmhPTF9lUDBrOTRvZTFNWGN1NHRhSEI3YWc4VUFseWl6NFhYZ29Fbjd2dHhxSDJmY2ZISGN2anpKUmtqaW5GYmJwSGVWcXE2WDJ2REc1VVJFdmRiN3NWdW5pckVkSkktdnlXTUpJdkFZejFHelluN1dhdXBzNEJ4eUxhNkR6RWRfWWxVQi0xT1pROGctQlFNcTAzaW95TlZMUHVrVjlHZGZhZ0N1OWdTYnPSAcgBQVVfeXFMT1AyNElXYTFHa19WUXdKdHJlMVRPWUUzcEU5V2Zpd00xQ2ttWk9feFRGLThHd0RxWW9USXpnMlFQbDY3MTQ0dkxWOGZkTzRsSnFiVmFiejNLZlZ4eWRDUEt4TkNON3lRM3JNMkRPdjVFZktMeGVxWlAwTlozSE1YSGlUbDNyTXZyN1diUWhpNW1sb0hzeFI1Tks5VlhiWnI5MFFFSjFYYzl1N3VLbEFCdDJjWDUwTWJDRmVKSUFaY3pjM3lOd3FLczc?oc=5",
      "publisherUrl": "https://www.kompas.tv",
      "source": "Kompas.tv",
      "summary": "pemerintah tangani 70 394 konten pinjol ilegal nomor penagih bisa diblokir dalam 24 jam kompas tv",
      "id": "8d3cc8e7617bfa84",
      "domain": "kompas.tv",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9e3e278fb219d666",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-15",
      "title": "Pinjaman Online Diprediksi Ramai Saat Nataru, OJK Ingatkan Risiko Ini - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiygFBVV95cUxQYk1JMDR0b05ZVkY1aFJ2QjBSS19WUGw1VEVpMVExeGdYOTlGY1pVTHJiRk96SmZTck5vVWlFdUhlc2tqWlZXVHUzU1ZhN0NQYWpaOGJwTG1zOWNuQkhCQ21QYUFWaG9Xekwwazc0RG5udkdqMW5VOXF2Mm1tVktxcENlSGlrMGYzQTZZM0xHYjNTNk00MkE5V1lvVTByZUFQUjVSbVJfbmJ0YTdqSDFIZDhFU0pfS29UQU4yaGltQmhnblpRNktFUk1R0gHPAUFVX3lxTE51eWlPMnZDdlFWd2E3T3Vncmx2WHdsODB5dWZSMDg5Q3RMVjNxLXVXTmpFT0xldnQtYWhzbXYwYTZMbkNKdE5iemc1MTVmbWpFRmY5WXRndGFSdTFSQllNbWhqOFVQczluVXFyRDVFbW5aS1V3cUM3MDFoUFJ6cjJOMFVPdnpmT0ItT0JzRHRzdGtPbWV3a01xcDFwZFhBQUowWVJndGNlV1BRek42MUhuTlN5aHAwcS1waXVMcmJSOVhBWW0xbmhZUkptb2NSbw?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "pinjaman online diprediksi ramai saat nataru ojk ingatkan risiko ini cnbc indonesia",
      "id": "44def281cd5f4279",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 51.4,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b89549a324ffd33c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-15",
      "title": "Syarat Longgar Bikin Kredit Macet Pinjol Melonjak? Begini Kata Ekonom - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiygFBVV95cUxOOEVSYWJTZEJKRDNjM3VSYTFQNGZkTllaUHVrOUNDLU5SWjM3cW1PZ3VYZjU2RUNDRTVhSlR1cGFzVm1TRklmejNENUpSQnpuamd6clpsYkpDNXNLTzU3aGRadFFrYUxXX0FHNU1PYlFCZUpGODFGdnZGOWs5eHJUVzEzZktrTzA0RngyTEx3TW9OMGpndzJ2MTBHS0M4b1VualRVNVI4OTJTN2dBaGVMbTJsRE5EX3hFQldEdEhjNm5NcE9WRnRxUXVR0gHPAUFVX3lxTE94ZGRxQ2RKTlFjVW5NVHNockV5TTBYSlMxVGhQam1wM184Nmt4Uk9YenByWjN0ZXZvWEpBejRjZlVYNXhpMGZOMDIta1pUY3doaWR4dkYtOGxWZ0lSbnJvVnhKNWNCdHV4dWxGOUdMX2xpdVVUUU5uR0ZMNndMUVpzMVNfX0pBNWRyS2Z2dXh1SlJ4bFRLb215V3MtRkc4SV9jUHpSd2dTbUNJQTFzc2lMQ2VXVlhuMHlaeW9ESlRVU1d5QVhOLTlDNUdSbXBjSQ?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "syarat longgar bikin kredit macet pinjol melonjak begini kata ekonom cnbc indonesia",
      "id": "cf109a8cb47112c6",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 1.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-182a1d922814b1c5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-15",
      "title": "TWP90 Pinjol Tembus 5,93%, Perbanas Ingatkan Risiko Kredit Macet ke Bank - kontan.co.id",
      "url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxNTmUxQzRCTG9HcVgxM2twLWNQTzJyX01sZGhITnk3TWJNZFVXMV80OGgtXzVNSThzNmlUa2s3UUhERUZJSWZiRm9OLUtLLW5XUGM5RWNQc2VyZXpCd1JvTVV5QUNRYXd4MzlfT2hQemI3SE8xWXZmR29JZVlKYnZ0SEgyNG1VZllmODd6dUdpRDhwdmFPUFI4Wnpoc3ZiQlFOdGxnTFpRb9IBoAFBVV95cUxPdS1sV0NHSnE0OVlHaFBNSkg3NkREUDd0d2RfQXp0WS1fMlFZWlBvUl9tX0hTZ2IyY1dic1hiVUNlWDg4TXZrUmtybHpZVG9xQXYtRVEyVzNSZnFKSENKbEJHYTVyQTRXMTlrcTdRbzdwT09YNnBuWkhFQllWRHRyZ1Q3QzBjYjdZRXZqcHcwcmVhNFMwOUNqV0tXT2tya0lt?oc=5",
      "publisherUrl": "https://keuangan.kontan.co.id",
      "source": "kontan.co.id",
      "summary": "twp90 pinjol tembus 5 93 perbanas ingatkan risiko kredit macet ke bank kontan co id",
      "id": "42e8fc676768e17b",
      "domain": "keuangan.kontan.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 73.1,
        "label": "negative",
        "negativeWeight": 3.3,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1586ec8a9ac7183d",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-16",
      "title": "70.394 Konten Pinjol Ilegal Ditindak, Kemkomdigi Siapkan Pemblokiran Nomor Penagih dalam 24 Jam - Batamtoday.com",
      "url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxPSmJUY1pWQkk5RjhPYUpjSWNoajd6SVNPMUdHRTdERE1UbmFRbmlUbl9MOUhCVkkzdFhNZnN6Wm5DdjdUVDAyRE5JRzZ6dFRvV1gtY0Z0RVZTTDdkMUJSOHB3TVRNS3hlcnR2M3VtN0FCekphdHl2cUZucjdxd2FKMXpUZ3JRZEx2d0FrbUNRYVFsMEtMak82cXF3UXBJMExoaGR2OVY1UWFnMVpBSWZhMm85NjVmbHhjT2Q1WlRn?oc=5",
      "publisherUrl": "https://batamtoday.com",
      "source": "Batamtoday.com",
      "summary": "70 394 konten pinjol ilegal ditindak kemkomdigi siapkan pemblokiran nomor penagih dalam 24 jam batamtoday com",
      "id": "47c45d4daca28fa8",
      "domain": "batamtoday.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a51254bbac7ab116",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-16",
      "title": "AFTECH Perluas Pembiayaan Digital dan Perkuat Perlindungan Konsumen - CentralBatam",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE5YYzgzWllMaTVaNk5nQ0pMTWN1Qy03cHozYklxVnh1NU9ZSmg1YkxfeHJ3RHh2UlFJc0pORkI4UUFhVElDUEktMjZqdURjMXd6YzVFTG9sMzdTQWwtazRCaExYaDhIWExWbmpwSzV3?oc=5",
      "publisherUrl": "https://centralbatam.co.id",
      "source": "CentralBatam",
      "summary": "aftech perluas pembiayaan digital dan perkuat perlindungan konsumen centralbatam",
      "id": "609f1787d2ae8b15",
      "domain": "centralbatam.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a6b3b24755815371",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-16",
      "title": "Bunga Tinggi hingga Teror Debt Collector, DPRD DKI Minta Pemerintah Bertindak Tegas soal Pinjol - Tribunjakarta.com",
      "url": "https://news.google.com/rss/articles/CBMi1wFBVV95cUxOYURRLXZDX3F6Z3dKcGpJUGJDQzJWb0tuam9TWUdaNDRkbTgzdkJGNHlEZnZBQnU4TFhOczZibk13YkJPWlBHLTRJOTVIdG9qQWF3cDF4RkN5bmVtTEVrcnlhSlBwQzlFUTlNcXgtc2Vhc3FkZEY4SnVFOFlpeHM5WU9BN0xlLVJnR1BId3hhZ2RKYnlFQk9jRWJrd3dSSm9VMFpFYWRVV1BBV0hOdDJfR1JfU1F5S3N6aUh1WnVkc3dRZXQxeHdRRG9Yc2xKUmVPWF9QOExwUQ?oc=5",
      "publisherUrl": "https://jakarta.tribunnews.com",
      "source": "Tribunjakarta.com",
      "summary": "bunga tinggi hingga teror debt collector dprd dki minta pemerintah bertindak tegas soal pinjol tribunjakarta com",
      "id": "500b155a3700a7b0",
      "domain": "jakarta.tribunnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 81.5,
        "label": "negative",
        "negativeWeight": 4.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8763f6dabcc37f15",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-16",
      "title": "DPRD DKI Desak Pengawasan Pinjol Diperketat, Praktik Penagihan Intimidatif Harus Ditindak - GoNews.co",
      "url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxQc3NhalhnWnpvX284UWdPZV9uRUVxSzVXNjFfQllDMEpqNXk3WkJ2T25mRFlBcFoydlBsYkFCcnA2Y2MwRnhjaXlkYXJVeHRTSXRQdTVPT1Q0SWZXNlBtMlRHTldMckZMOE13T1FTNTFGUkk2VjNmS1l4UXVZQzg1NTVTR2NjZWt0S05jaFc1ellRUWVGemQwS1J0MG9IME41LV9QXzNwRFdwSGdWRTkweVJFUlV6eVFJaklxT2FHdXp5YW41SFQyMlU5bzBaZw?oc=5",
      "publisherUrl": "https://www.gonews.co",
      "source": "GoNews.co",
      "summary": "dprd dki desak pengawasan pinjol diperketat praktik penagihan intimidatif harus ditindak gonews co",
      "id": "4947e8baabe897a2",
      "domain": "gonews.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b8cbe1dade544eea",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-16",
      "title": "Dibayangi Kredit Macet, Begini Kisi-Kisi Kinerja Pinjaman Online 2027 - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiygFBVV95cUxPb19aMjU3YjBrSTNuenZoRmdJX1VYV3RLY3dWQkhKTmVsd2ZOWUUzUTJFOXRKZnJvM1J4amI2QmVaUldKS2hpaHp0T0puU3RtMS1oOG5nUlpLQ2M0SlZKWnFqQ2JmeVJaSF9jVDhwQXB6YUZhZ3ZpdTFQcV9hbnRkYnNYbmVoNHdndE85VHJ6MmFJbm9QR0JySk9IQ09wUmQ5cXlRc2Rlbk93VVBpYndpMVBKc1pWTW92YlYzWEpScGdjbmVlQVhQRVJB0gHPAUFVX3lxTE0xWDQ1d3NLYjAyWnJZSGtFN1p0RWU3VnFnU2paRUE0emJvN29tRDFDNkZLdUd0V1JaenIyNG5URzNweUVOeGRITG9kSGVselY1SE9KWGpkRk9JcXVCQU4zQkNhOVFCT2xzTDF4U2pkSFAzQmhhWEg3S29TNG9pbGpvRGFLaXFDYjIzY3BaanZaNkgtWlJDOWI5RkdqenVPdWR2QVdCN1Bnai03WWFpMWFCSHJodVpENUNlU2k5d25CdmRBelgyOUEweUtfbG91Zw?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "dibayangi kredit macet begini kisi kisi kinerja pinjaman online 2027 cnbc indonesia",
      "id": "01bdc8063505f515",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 54.9,
        "label": "mixed",
        "negativeWeight": 1.5,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8174c44f26a1a12b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-16",
      "title": "Foto Beli Tiket Pesawat Promo Pakai Kredivo, Masih Bisa Dibatalkan? - VIVA.co.id",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPdXotX1N0cV9BSGlxYmkzLU5iRkJrZ21FbWdYTGk3YjJzWGo3RzNGbVdpbTZ6cFlVQmhLdzBBT0FKb1NTeHM5MGlWU0U1RUhJOWNuM3ViTFQyMU9FOWJySEJiUEQ5UDVsN1NIOTJNaUE2YUozbU4tb2k0bXNtWG9NOUZIRjNvdU9vVnpVcTVwZG82bGRuODFqcHFwMEo?oc=5",
      "publisherUrl": "https://www.viva.co.id",
      "source": "VIVA.co.id",
      "summary": "foto beli tiket pesawat promo pakai kredivo masih bisa dibatalkan viva co id",
      "id": "52b838c986213ef5",
      "domain": "viva.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6fa1713e365940fa",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-16",
      "title": "Galbay Pinjol 2 Tahun, Nama Otomatis Bersih di SLIK OJK? Ini Faktanya! - Marketing.co.id",
      "url": "https://news.google.com/rss/articles/CBMilwFBVV95cUxQOThVQ3hKYXktd0tfN0ZBLU9uMEdWZnZiNUxyVmQ1bmRDWFhIR1JlelVHOG1kVmtMMFVyWUl5ckQzWmZSSVRRQ1VKdldpc3h0anc0bVhLem1hTlhJQnllV1FfS1FTX2MtSklJX3ZLTWFMR0xfY1g3N09yNDY0UzQxU0xibnJrb3ZFWjlSQjNocUg2WkZQUWlN?oc=5",
      "publisherUrl": "https://marketing.co.id",
      "source": "Marketing.co.id",
      "summary": "galbay pinjol 2 tahun nama otomatis bersih di slik ojk ini faktanya marketing co id",
      "id": "27b7fe1837703654",
      "domain": "marketing.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 64.7,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ad30fb2263014481",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-16",
      "title": "Ingatkan Bahaya Pinjol dan Judi Online, Unigoro Bekali Mahasiswa Literasi Keuangan - iNews.ID",
      "url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxQcHQ2cW5kTXZlNTJ2OVhRTFoxeWhEcTlmUzJJRlRsSDRseUtCNFZtdXdTSWZYNWplV3dDY0lBLXNGbjRrd1p6SzBDeU9qT01kemNtLVJRemxFdWV4ZFVhQnJVQm1JSnhRQnh0YjBUZXRvWE5XT1MxeEhId3FiYjZYRUtnSFhMWjlKcXB3cEVKdWV5OHVRNF9hektBREpqb2s2bkdGcGluN3cxZ05NOFNoWXprZVpwYzY4c0dGV25R0gG8AUFVX3lxTE1xclo5aWl3MEtqSDUweFdYRl9FQXcwY19sMGdFVURtY2hUUE5fejFvU1AtNkpEaFJhUUhaWFo4S3IzQTNTSWpRWjJWQ2JfTV90VjBmNElVOHE3eXJ6RzJON2xfWGkwTElSZ1Z3YUgxZDhvVlNVMjNjWEF4cVpUM0Y5ZUI5TXBoaU9jWFlOQTRvUzFiVHl6cEw1eXFTVEpKR1RSRTBTOWlnV3lCLWhRV2htMFFyM3R4MWN3andx?oc=5",
      "publisherUrl": "https://bojonegoro.inews.id",
      "source": "iNews.ID",
      "summary": "ingatkan bahaya pinjol dan judi online unigoro bekali mahasiswa literasi keuangan inews id",
      "id": "46beeb182fdff99f",
      "domain": "bojonegoro.inews.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8dbed942e978233c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-16",
      "title": "Menko PM Minta Pinjol Tidak Bebani Pelaku UMKM - TVRI News",
      "url": "https://news.google.com/rss/articles/CBMilgFBVV95cUxNcG5zUXNsZlNaVmlQV2wxMHRzRmgzNmRiTVFaRW9wQWtwYXpFSmM2X3IwbzZBZDZGVFllaGRGSEx5MVl0YjItS2lzZGpaM2daWFhxZmFhRnNld084eVk0SDBlVElDX1gtLVRxNllXVmQybVY2M3pEVG5EOEMtSnZ1U1VqcjViRXFoOEpFQmtMdGlBdHRHTVE?oc=5",
      "publisherUrl": "https://nasional.tvrinews.com",
      "source": "TVRI News",
      "summary": "menko pm minta pinjol tidak bebani pelaku umkm tvri news",
      "id": "667b3d315811f4ed",
      "domain": "nasional.tvrinews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ce7194d636c00841",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-16",
      "title": "Meresahkan! Pimpinan DPR Minta OJK Hentikan Pinjol - Lingkar",
      "url": "https://news.google.com/rss/articles/CBMijgFBVV95cUxQQXctYnVCcXVTdzFXbEVTRml2UXRITm1uM0kyb0RIUG04VnNXNHJzOW5aVTU1UEZNc3VSN083Q3MyU1o0WF9JanZ4QnAzeDMxNGJqbl9fLXZuckMxVHEzNFppYlAtdmJIRjBNSWZxUTA0S3F1dmlPV1kzM01vZ2VWaTVFLWx5QnVpdHltWGZB?oc=5",
      "publisherUrl": "https://lingkar.co",
      "source": "Lingkar",
      "summary": "meresahkan pimpinan dpr minta ojk hentikan pinjol lingkar",
      "id": "335897c7943b6802",
      "domain": "lingkar.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-17d07f87574ee562",
      "eventType": "regulatory_action",
      "eventSeverity": 0.92
    },
    {
      "date": "2026-12-16",
      "title": "Nataru Dongkrak Paylater, OJK Ingatkan Multifinance Jaga Risiko Kredit - kontan.co.id",
      "url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxPMmdqUmpNOUFpQmhFQVB0MnlaRFl6WUZuTTFmRGNBTkNucy05MFdNOEFVN2dLdHhHOUZwOHdpZzJtUjA0ZThVTWdmT1dzXzZSZmh6WFBBQXI0cFFtdVU1Y2dpR240MzVvdHRsWGJPcm8yd2IwQU1kc1g2dF9NemxCU2RKUzl5S2duZDd1aEVIdE5ydjBQa0tZSTJHZWYzNkNRUi1PWFNvMNIBoAFBVV95cUxNc0hZZXVXcnZRbWgxMTU1R2lKaENYckY0VE9vQW41dTk0cVpOb1JKQ3daLTk5WldnY1d6eldtS0V5MW1jSTRLaXdZUDVlZFNmTmxITHdOMEpuMU9lcUlGcVg4QXoxTHhjVmlTMjBRUUtkSFdsd1NiWk8yUk52X3VwemtTdmpmZC1jZVh1c1JVc3RtaGR1OGJxNHg0dW9aSW1Q?oc=5",
      "publisherUrl": "https://keuangan.kontan.co.id",
      "source": "kontan.co.id",
      "summary": "nataru dongkrak paylater ojk ingatkan multifinance jaga risiko kredit kontan co id",
      "id": "2d41e5b861c880e2",
      "domain": "keuangan.kontan.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e235e002131b3db5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-16",
      "title": "News: Kemendikdasmen Perkuat Literasi Keuangan ASN untuk Cegah Judi Online dan Jeratan Pinjaman Online - Kemendikdasmen",
      "url": "https://news.google.com/rss/articles/CBMi2gFBVV95cUxPUFZuVG9sTUp5MHZ0QlV4Zzc0dGNjWTVfbkhCV3pDem45REZPTDE0cDNoaFBhV0hnUkNvX3h1ejRUQ3NtUGF2dUV1SEZ3WG9XOC05eVFJaHVsZTNsbWhOSUNUVlRVcV9oMlA1bmc5RmI1c2lfcUZKT2pqR01FLWFEWWdNNGlfcF9RbExfWmlZaFdlNzJKMHBBdFp4T3VTZ2Q3Rk1KUWJucU1lZzZXSXJWWVc1RmRtOGQxS21WRlJEbTdfZXF2MTUzOUFKVkRSXzZJRHpqVWRMekVFZw?oc=5",
      "publisherUrl": "https://www.kemendikdasmen.go.id",
      "source": "Kemendikdasmen",
      "summary": "news kemendikdasmen perkuat literasi keuangan asn untuk cegah judi online dan jeratan pinjaman online kemendikdasmen",
      "id": "f780709e8a410f51",
      "domain": "kemendikdasmen.go.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7a8f46d3fcb3730e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-16",
      "title": "OJK Dorong Multifinance Jaga Risiko Paylater Saat Nataru - Demokratis.co.id",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE1mSnlKWTZTcmRJV0lBd1pXRExhN3kyNVRwUjc5QWZKdjdiMWY4dDk2X1BpOEFvQmMtNDhIemRmVkFxODJNUzYzNF9QeWpBU2pENXI1c3lSR3pSTWMxZXlySFFqSVZfOFQ0cDdnUWt2M3NPdw?oc=5",
      "publisherUrl": "https://demokratis.co.id",
      "source": "Demokratis.co.id",
      "summary": "ojk dorong multifinance jaga risiko paylater saat nataru demokratis co id",
      "id": "2778f7dfe81e1fd2",
      "domain": "demokratis.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d4d2a195f9202e6d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-16",
      "title": "OJK: Pendanaan Perbankan ke Pindar Tumbuh 20,05% jadi Rp71,73 Triliun per Oktober 2026 - Bisnis.com",
      "url": "https://news.google.com/rss/articles/CBMi0wFBVV95cUxNcXE2azA4a2VOcnE3VXRHMjc3ZUdNN2tlcUFSQ2hKWTBUSFJqRUxxR0RGaXZPSmJ6VlBCZ2hQN1pvZlhSZTRLX0dpeklBR0JKR21TejA2Z1pCbTdSdERHVlBIbmlrUW9oNi15a0E3N3NqNkdFYW1XVEM0MlNFdVpOZUdJY0lkeGRBVTRhYTFXT3g5aWxXOUlYSEwtclV0emplUGJhc1lPMGdhVkpUaV9fMlBJTEtxX3FlS3B5b1RCRklTbS00WnF0YVZTcHFnc01yaEI4?oc=5",
      "publisherUrl": "https://finansial.bisnis.com",
      "source": "Bisnis.com",
      "summary": "ojk pendanaan perbankan ke pindar tumbuh 20 05 jadi rp71 73 triliun per oktober 2026 bisnis com",
      "id": "9e82e3f5b9c261e5",
      "domain": "finansial.bisnis.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 40.2,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.4,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-671b650f57faf718",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "date": "2026-12-16",
      "title": "PHK Naik ke 80.801 Pekerja, Risiko Gagal Bayar BNPL Dipantau OJK - Pintu",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE12WTE2Q0VhQlBHU3NCaDZ6STVWeWg1Smd5WmZkTUtfd28xVE01M3VJMTliWjRlWXROT01YQ1piaGlsZHFULXkzbTRqNVFsdVZKQWJrbTR6eXZGdDRsaEx2bVhfVFpYSl9kZDRXVWpDQU5Mdw?oc=5",
      "publisherUrl": "https://pintu.co.id",
      "source": "Pintu",
      "summary": "phk naik ke 80 801 pekerja risiko gagal bayar bnpl dipantau ojk pintu",
      "id": "b84f70608a25d7b2",
      "domain": "pintu.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 66.1,
        "label": "mixed",
        "negativeWeight": 3.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3fd068dec8741141",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-16",
      "title": "Perkuat Literasi Keuangan Bagi Mahasiswa dan UMKM, Easycash Hadir di Manado - JPNN.com",
      "url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxQVGxNNnlISFRlM0NBMF9odmZuakZMTEtVNnhfcFFtVC14WXBjTHJhVnN5ZHF4bWs1cXh2eFllTk1QR1lETHlsM0ZCbW9tX2Y3VTNqNlV5Q1pHdmtmZ3BmZE9tMlVVMHdnOFNmWl9XUHhKaHRTa0xwajlNamRWWFhzeXJnLU9XeFk3bWhuM1RCTjZUYzRUcFdhY19GRzBFLWo5N0HSAaQBQVVfeXFMTWI0MmRSN2tRaHdZWlpqazI3OWZ2eUxIZEd4eldhMXZYU0NwMTJlamdQckhkTXl4aF9kaXdiS29ON1RVUFdBMmtqZ1NpWWdZbTEzcVhuaHFQMlN5RDNuZVVrLWV4XzlQVzh0N1lidFNCV1p4MERkMkk1UjV4RkdRODhOeFNPQUx5TmdhcEs0ZURpdWJ5X3h3QUY4YzVYYUUxSC15TWM?oc=5",
      "publisherUrl": "https://www.jpnn.com",
      "source": "JPNN.com",
      "summary": "perkuat literasi keuangan bagi mahasiswa dan umkm easycash hadir di manado jpnn com",
      "id": "123ebb0d7c723be5",
      "domain": "jpnn.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9408d0fd19392891",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-16",
      "title": "Syarat dan Ketentuan Kejutan Setiap Hari! - KreditPintar",
      "url": "https://news.google.com/rss/articles/CBMiekFVX3lxTE9hSTZOMFVqcTBtMHRoa0hGbXAtYXp3Nkw5bkE3WDRZZDg5YndSWDVqVHRJaG9iMnM4SDVQQTY1elNHU3VfdXJuZW5PSmFtejdSaExnRE5ua0YzWF93UEh1cHBRenZpRXBvRmJYbWhKZGhCeXNPNnpSZ1pn?oc=5",
      "publisherUrl": "https://www.kreditpintar.com",
      "source": "KreditPintar",
      "summary": "syarat dan ketentuan kejutan setiap hari kreditpintar",
      "id": "22c9716a28748728",
      "domain": "kreditpintar.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-72dcc20ea295be8d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-16",
      "title": "Tagihan Kredivo Rp17 Juta Membengkak, Sales Marketing di Metro Ditahan Polisi - Faktanews24.com",
      "url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxQYTVreDYtV0xWbkh2amxLNE42WWtuZTN3TTRpZ1hFRzhmS01aeWU4bHBaUnJIVkM2NWtyaUZFSGE4cVlnODF0bUtYaDFOeEhWMVl0RWNHSU9XNF96N3FxM3FaYTRpSnYtdDNOQmd5bXQwaWg4X0JaWTBLTkJrYWZlOF9mRkltZVlPQkxaUEYwZ3RlUjlDbWV3ekVpOHAyTkdV?oc=5",
      "publisherUrl": "https://faktanews24.com",
      "source": "Faktanews24.com",
      "summary": "tagihan kredivo rp17 juta membengkak sales marketing di metro ditahan polisi faktanews24 com",
      "id": "ecd3b31e2bc6cdcc",
      "domain": "faktanews24.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7ff2a5ba2e3f514f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-16",
      "title": "Transaksi Paylater Berpeluang Meningkat saat Nataru, Ini Kata OJK - kontan.co.id",
      "url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxOdEJEclpNeGNYdkEtVklROHNpRExJakEtaXpiaUNxb3FYODdMZ1MtTUlJSkZMVnZ0dTZWZzB0THF2eW8tY0MtazdMTERGOXlZTi1zSVM3ZGFGRm84Y0VLLUNTc1BaTEhiNHlYRFN1UWgtd3VscFF4alg5U3NGRmt5Sko4c2JXN25MV3J4UVB2V2RMVHY2amUydDFFclJ2c2VV0gGaAUFVX3lxTE81RlBHMlFQR2tsajRHX1MyZkFKU1dpWWdqZjFJYWluYjBxX1JFR204SjlUNEM5bFZCZ0NpdmhZTzlybEJ3RUNWcmdxTzhYX2FoaFZCTlFjSDNQVElsR21Ta19ibGMtU0pveDlBMHVGdUZmRU5pamQ0YXh6V1ZmQmFpMkw5cG5pS291azJSajBDYnRyRkpEenRjR3c?oc=5",
      "publisherUrl": "https://keuangan.kontan.co.id",
      "source": "kontan.co.id",
      "summary": "transaksi paylater berpeluang meningkat saat nataru ini kata ojk kontan co id",
      "id": "c1d48cf1d0b8b463",
      "domain": "keuangan.kontan.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-86725f03c9438c1a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-16",
      "title": "Tumpas Pinjol Ilegal, Praktik Penagihan Mirip Lintah Darat - DPRD Provinsi DKI Jakarta",
      "url": "https://news.google.com/rss/articles/CBMilwFBVV95cUxPWVJCTFFIc0x1Mlo3X0pSYjlRbWk2TDM5cDlweEk2VXdWczRELVJ3b0JMclFCUGY2WG9Rd29iemhfQk1wSDNrU3pjdmVWNTdCZjVzOE1yZERuc0M2UzAxSkpSVTFicVVNVFhudWRzNW0tMHp1eGVHam9XUDhmYTJHODF0YTk0ZE51UmVFRWp1VkN0SlFpUjI4?oc=5",
      "publisherUrl": "https://dprd-dkijakartaprov.go.id",
      "source": "DPRD Provinsi DKI Jakarta",
      "summary": "tumpas pinjol ilegal praktik penagihan mirip lintah darat dprd provinsi dki jakarta",
      "id": "06c66db6804a081a",
      "domain": "dprd-dkijakartaprov.go.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 3.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4c7907d57edcc442",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-16",
      "title": "Wacana DPR Tutup Pindar, IFSoc Ungkap Masalah Literasi hingga Minimnya Kajian - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxNTG1rR2Myb05vMXBMLTE2N0FDMmdweWJ3MW9lQXJ1QVFzOTNKUUVJemE2TlJIUVZlbGxrTkdkZ1N5ZWN5YUd0TkowcUlCZi1DdldRYXYyRVM1OWlReWM4UXdmRUR0bUtITjN1NGdTRzdDSXFsSHNoZU1Da0RKeWZEbWdoVW1uVXcxM3NxTzByb2ViN1pVSlY3cmFoeEY5LU1KTG1B?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "wacana dpr tutup pindar ifsoc ungkap masalah literasi hingga minimnya kajian infobanknews",
      "id": "ad21fb8cb5a58b3c",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-26b5d49b205ba368",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "Anggota DPR minta OJK evaluasi ketentuan bunga pinjol - ANTARA News",
      "url": "https://news.google.com/rss/articles/CBMimwFBVV95cUxQWmVYWjZoMUNzOG5FX2s0dTBxZlhhTGlXakx0LW1DQXVYRDVsVVcxMEhLUGtHZzlzdnBJRjI0RHdpSWExVTFtQVdpdmZacVN2NkI1MGZtMUtkNkNwTVl1Nl9DdWdVRHlhT1FrY2F0azhnaHU5dGZyZzBwRkwwOVZzNi1nTk9SS3RWcE53N0lkbjYwOHF6MzR4RXVhb9IBngFBVV95cUxObHRuZTZZRU45LWx6eVJ2VVJ3SzFVaWhtZXJVV0ZjMzdUaWl0aVJYN1RzNGxLZUhYWVRBVmk5emZUekVQSGhmeHBjQWEwOVFfQ1NFeUVtNTVPbFVjRW8yV3EtNFhQeEZ6WVdheGdUelM5Rl9EUURjYVczVnIwRnV3UkVjRWd4Z1Myb29tRGR6SUxYS1RxUnJWX0UyLVl2UQ?oc=5",
      "publisherUrl": "https://www.antaranews.com",
      "source": "ANTARA News",
      "summary": "anggota dpr minta ojk evaluasi ketentuan bunga pinjol antara news",
      "id": "b4942b06d003d098",
      "domain": "antaranews.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a6ea3a8f673eab80",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "BI Rate Naik, Bagaimana Dampaknya terhadap Pendanaan Industri Pindar? - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMilwFBVV95cUxNWmRFUHRIZUdfcGpoWXJEYzR0R1hrQkRSd1p2TTgweUJxNVUxSFZwZG9iTjNKTXVVMUFyWFFxTTB5NldJMnN5WVZzSUd2QmNyOEFqOExNeG9QVE9mV1lrc3VDWlVhS1NIU0M5ckNyOVd2VDlMY2g3N3ZDY3VPVjdoYUZMbVpBZHRjZ0I4Y2x6SlU1SkFrN3gw?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "bi rate naik bagaimana dampaknya terhadap pendanaan industri pindar infobanknews",
      "id": "2b27b66cf5a7258f",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b033efc5a882ef25",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "Cara Bayar Multi Payment di Livin Mandiri - Kompak.or.id",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1ac0lPa29GcTdKWWxlZGZvLVQ2Q2sxRHhfV2dXMC1uNV9lMmtyREZDUVE2X0RVN2lpMXZEWFpwSURQTi1rRlJRWjd1ZFhiTFpJTk11M1ZRcXI2WlE5VVE2S0QwUWttd2lLZ1pQZDF3VlY?oc=5",
      "publisherUrl": "https://kompak.or.id",
      "source": "Kompak.or.id",
      "summary": "cara bayar multi payment di livin mandiri kompak or id",
      "id": "e86bde4d42d0c8e2",
      "domain": "kompak.or.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-bec96b66c3347b2b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "DPR Minta Kapolri Tindak Tegas Semua Pinjol yang Intimidasi Korban - Konteks.co.id - Konteks.co.id",
      "url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxQNDdCMGxhV3hoem0wYlNFOVhlNi1SQU9rRVl5TmRmV3hPLTVKa1pHb19oYXB1c3pPSFp6Qjc0VTh6TGYyT1A0MzJYSG5ienZCR0RfZlJyWkhfbTRGbG9WR0wtbXFGelhPN2VvZWdiUzkyTVNyNHM4dUZTSTJxcWRUcEJIN1ZEb3ktWnlFcG9rLUVpcWxLQlV3QnhxNjRRaHB4MDQtZ2tsTndpR0VHNEZ5RGNB0gG3AUFVX3lxTFBRR0lkZmQ4eG52aVhGZ3ZJQU9vZDk3N0VQQzI3Rl9kS0RoYlEyd0VQWnNRaEMtX1lmMW1HMUNTWnhwbE1KUHNXSUdWTlBmRHpyZ1ZmbWlaVm5KTy1Eb1d4RF8wcktNellUUlN6NDlkdXZHUHNVYzh0bm5mS1dyRTh5c09PaTF0dFlsNjJMUXVlRlByWWxrME1YZkZqSTMtLTF3OFA3cEpESTRZa0FRZnhJSU8xWmw2TQ?oc=5",
      "publisherUrl": "https://www.konteks.co.id",
      "source": "Konteks.co.id",
      "summary": "dpr minta kapolri tindak tegas semua pinjol yang intimidasi korban konteks co id konteks co id",
      "id": "22cd068953f3175b",
      "domain": "konteks.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 79.4,
        "label": "negative",
        "negativeWeight": 4.2,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-693bcb5dce5e88fc",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-17",
      "title": "ESDM Perbarui MAGMA Indonesia Dengan Peringatan Bencana Berbasis Lokasi - gadget.qoo10.co.id",
      "url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxNT1I1WHlwVVpHdG9Cd3g5dHgyR0NBYWU5UTJkRFBJaWpFdGNna0FGeEthUlJoTXJOWFFwZWFYZXBkRU5mVEZpVWpJQjRvYm5nel9GRGhmdjRSeUdTMzViQlZJWnZNV3p0M0RoZFFhNU90ZzNQVUoxc3p0cU9jNXR3ZzdMeU12T3VfQU5SWEVpZEtpa3NTU3l4MGs0b1lzZ0JO?oc=5",
      "publisherUrl": "https://gadget.qoo10.co.id",
      "source": "gadget.qoo10.co.id",
      "summary": "esdm perbarui magma indonesia dengan peringatan bencana berbasis lokasi gadget qoo10 co id",
      "id": "e787ce2b9d2cd641",
      "domain": "gadget.qoo10.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-795b177d731e6a8c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "Foto : PKB Desak OJK Samakan Batas Bunga Pinjol dengan Kartu Kredit Halaman 1 - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxPWmh4d3ZFSEVadFNodFlGcG1fczBFd1NCS0xYSDMxNXRoNWY5Ym9qbThVSEJ3QVBrZHdmQzZzV3pySHVrN21nVWE0UWZ4QnByOVRjdU1SVkloSzgtTGJEWEUzTlZtQ010XzF3b1dEVmRUTVNpQkpLQ2VfeUgzd3FDck02Nzh3RFlrbkgzYjVVMTA3akRrdnJhOEloZ1RHcDBBSl9ldkZ3NFI1eDdHN3AtcXVSakV1RXVLMllnSFBB?oc=5",
      "publisherUrl": "https://nasional.kompas.com",
      "source": "Kompas.com",
      "summary": "foto pkb desak ojk samakan batas bunga pinjol dengan kartu kredit halaman 1 kompas com",
      "id": "9224e86bad2918c8",
      "domain": "nasional.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-08bcb455676313c9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "Harga Emas Antam Turun Rp25.000, Kini Rp2,458 Juta per Gram - gadget.qoo10.co.id",
      "url": "https://news.google.com/rss/articles/CBMijAFBVV95cUxQd1VBZndGMmViMWIzWXBjaW1peEdwb2NwOUlLMkV6V0VXcWRlU2xMRFZSYlF3Vkt5eHJiSjlKMVdfRkY5ZFdvTFhlRXFZY3UzOWVGUWZUNl9DWTV1bGFHSy1wbUlxMGF4RTF0aHhOZksxTzh5blh0OWpoMm56SVhXanFGWVZJeFdoZEZmZQ?oc=5",
      "publisherUrl": "https://gadget.qoo10.co.id",
      "source": "gadget.qoo10.co.id",
      "summary": "harga emas antam turun rp25 000 kini rp2 458 juta per gram gadget qoo10 co id",
      "id": "fe4a7a22be3afe0e",
      "domain": "gadget.qoo10.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 45.1,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.7,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8127e50e87304f04",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "Maraknya Kasus Pinjol di Indonesia, OJK Hentikan 1.529 Aktivitas Keuangan Ilegal Sepanjang 2026 - Jawa Pos",
      "url": "https://news.google.com/rss/articles/CBMi1gFBVV95cUxNakV5anhrMXJzdDdRRndiNFB3Qjd5a29MMmhEM2EteUtiN0cyQUhMZnU5MzRoeGtTdVBYV293NFdNLU9nZ0ZjbEg5WC1va1ktSnA2UEtlOXRVUGl0aFV2cm9zVUR2UUF2ZkNiVC16S2pWTGdSczZGbTBlS2hOaHZhSDhDN1BTdjZ1dlVNRkVra2VTYUlHeWJVVUhJc2hsWjlCaUtvcnFtN1UtTTgzUzJtZ2FyUXE4UjFCMVZsVmxuQUY3eW51eDJTNHdnT2lOeWt6ZlRQZmlB0gHbAUFVX3lxTE1idVR5bDZqX0d2MEVJWUZFVjJ2aHdPLXpFblJBeFZqNWlqVXhlclNlekt6ZmIzemJOVWN5bm5GWXVFNkVSd21VbG14U2JWMmlHZmk1WWllUmtmUFpSdUxWTlFKcV9ZOFQ2RGowUGxQcWNiQVV1UnB6YjdISDFod3dSQVlMX1RMQjJaOUpCbWdTQjBaRllTSVVqLXV5U3FFRlMzTmFaT0pwZl9mTnVLX1ZXazNUd2RIRTZQTUN3MENlUW0xZm5va25SSVFiY0V2QjRDVGs3SW1ZYy1tOA?oc=5",
      "publisherUrl": "https://batampos.jawapos.com",
      "source": "Jawa Pos",
      "summary": "maraknya kasus pinjol di indonesia ojk hentikan 1 529 aktivitas keuangan ilegal sepanjang 2026 jawa pos",
      "id": "8b0ace0b8111fb11",
      "domain": "batampos.jawapos.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d91f4300fe7a5891",
      "eventType": "regulatory_action",
      "eventSeverity": 0.92
    },
    {
      "date": "2026-12-17",
      "title": "Mencekik Rakyat Kecil, PKB Minta OJK Evaluasi Bunga Pinjol - jurnas.com",
      "url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxPUmtNV01oWlZFUVJQQkxSa1QxMHJldkdNdlRGVmNpMFphQ3dDYkFhNWswel9ZYXdvMlF1c3N6aVFYTUdXRG53SnEtS1pqNXdRS0Z1Z1dlNFk1RTh2WHRCZUxKVnpTRW05eFJhdGtMeDZxdEJ6WFRqMXZhTTNRSmJxX1BCMFZTX25UdHhiOGNnU2VCT202MHJiekZJT01rX1Jz?oc=5",
      "publisherUrl": "https://www.jurnas.com",
      "source": "jurnas.com",
      "summary": "mencekik rakyat kecil pkb minta ojk evaluasi bunga pinjol jurnas com",
      "id": "78fd0263c74204ec",
      "domain": "jurnas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0686b170be24369a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "Mudahnya Akses Pinjol Menjebak Korban dalam Lingkaran Utang | - Republika.id",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPRTdieVltcDFySVZ2VXhMcXVWQnNIcjRJUkJRMFBuSTRSY3A4YmVRd0VmNUJPS0d4NUxIbW03eWFoRDZsN0tJWlJjVFl6OGN1OTRVQVVaSjhZdjh1WkhxRTNDNE9IZnV0N2xTNFc0bTN3dE5hdUpqTTM0WVJiNXRIRjMtYzhseWctUThtWFpMRnZFendUQm4zY0cyaEg?oc=5",
      "publisherUrl": "https://www.republika.id",
      "source": "Republika.id",
      "summary": "mudahnya akses pinjol menjebak korban dalam lingkaran utang republika id",
      "id": "c15b8ca4c9d202e3",
      "domain": "republika.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 68.9,
        "label": "negative",
        "negativeWeight": 2.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1ecdba248f8757ee",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "Nataru dan Ramadan Jadi Fokus Pengendalian Inflasi Riau - BertuahPos",
      "url": "https://news.google.com/rss/articles/CBMilgFBVV95cUxNNURBbEJCZmk4SFhNcGprUi1jMGc0dldPSmRlbXY3RUd4MUJHTUxTVllSa0VqWldfekg3RWQ1eUdHNlA5eGktczllTWF0U05kek1Cc3lpLXZ5Q3NWYXJpaHk5VUlhazh5UHhESjBCeU9yeGNzd28xbDN2cUszVVJXRU5WV3BLcElVLXdUc2doNlpldWJfcHc?oc=5",
      "publisherUrl": "https://bertuahpos.com",
      "source": "BertuahPos",
      "summary": "nataru dan ramadan jadi fokus pengendalian inflasi riau bertuahpos",
      "id": "4d93ea7b41569c31",
      "domain": "bertuahpos.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ec585f8e6fa700fe",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "OJK Hentikan 1.529 Keuangan Ilegal, Pinjaman Online Paling Banyak - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxPZWJyRGs3RGFpbzBxazJiWkFaV0IxZDBLYlgwdEM3NlhCSkhaZUVxYTM5VXQya3BkQUp2RkU0ODQwVXZGOWNySWRzaWZaTnVTUnJGSTVYekZfcTNSZWt5TFBCRE1naXpycF9QUUo1Rk9mNG5kLV9uNUw1S2Z3ZVdTbTdfUGxKUFZMd25GU2pJQ3I4S2NEcmZkYWVHc0d1aTlvM1VhTmhZTGVlaTllb0cySEdncDZqVVU4Z25UU1NuVUFkVWPSAcgBQVVfeXFMTkNTOC1XMXNtVmdFMm1va1NfV3BCblF1YU5DTzRYb2dfZzVQOERGZi03Q3VlM29vamZnWFIxMTNRaTlBN2x5N0puWHpydjhBejdOVGNCenpUcDhwWVRXNFZuUjJ3YklXN2ZMQmptaWdRd2QtZ3hRVk5ZeXpjZ0pNSVVBQ3pYOTMxZUptdG52NmlKMExCNGRvc0Jza0VtMGhVWGJpb0gtc0R2ZWI4b2VleEZNWXJRNld3UnRtWDk2bUtlblNEXy1OeFM?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "ojk hentikan 1 529 keuangan ilegal pinjaman online paling banyak cnbc indonesia",
      "id": "16a7d5da482b4fb7",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 54.9,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 1.3,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-934fbcba68e36eb4",
      "eventType": "regulatory_action",
      "eventSeverity": 0.92
    },
    {
      "date": "2026-12-17",
      "title": "OJK Waspadai Risiko Gagal Bayar Paylater Usai 80.801 Pekerja Kena PHK - gadget.qoo10.co.id",
      "url": "https://news.google.com/rss/articles/CBMijAFBVV95cUxNY1ZrVElkS0JhcGVfTHlyc1ZIdlJlUHl5azJXWGZnakw4c3pQT0doN1ZyT3dBeEkzVFJJZlZYODl0dV9UVk03NGUyZU9qcTZhLWlTTEVPamc2V1NPb2pPS2duOHBZalMxQVF6QWxWNFhRYXJxb2JDZkdkUnVDdHZlRGM0cURNRU1QUi16Sw?oc=5",
      "publisherUrl": "https://gadget.qoo10.co.id",
      "source": "gadget.qoo10.co.id",
      "summary": "ojk waspadai risiko gagal bayar paylater usai 80 801 pekerja kena phk gadget qoo10 co id",
      "id": "fb973c9fa15f6366",
      "domain": "gadget.qoo10.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 71.7,
        "label": "negative",
        "negativeWeight": 3.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f58ba21d75ccffda",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-17",
      "title": "OJK waspadai risiko gagal bayar paylater akibat PHK - Traders Union",
      "url": "https://news.google.com/rss/articles/CBMikgFBVV95cUxPbGJxblBpeEdYY28wTldQLUJVODhhcm5XeEs1VXBIclp6cFVDQ2tfT0pHUzFTaHFHQUcxZ0xmUEo5d2w4cWdOSVB2Q282cW00MmdSanF0MXRSVnNIUW1EZnBBcFFVZjhpZnYzTXBvNm4yeUlDMm5NbHU4djVSLUFlUFp4SGNiQ3p5ZFNJNEg1Wkp1UQ?oc=5",
      "publisherUrl": "https://tradersunion.com",
      "source": "Traders Union",
      "summary": "ojk waspadai risiko gagal bayar paylater akibat phk traders union",
      "id": "2d8be661988b31b4",
      "domain": "tradersunion.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 71.7,
        "label": "negative",
        "negativeWeight": 3.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ba98cc621a3e93a6",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-17",
      "title": "PKB Desak OJK Samakan Batas Bunga Pinjol dengan Kartu Kredit - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMi0gFBVV95cUxPVjIxQ3FXWnNjaFJKQk5YYmxLTVZOLUFIMTZSZm1iV2xyNnF3dzB3bnNWOXpUZVdWZlAyTlA3YXVIRkh3XzlOTlJ6dVhiYnN3aDhqQVp5Sk1kYUw0S2oxbWNKR1VwY2xYbm5UT0JxWFpwaUNWb2VQQkhrQlJQZEM4alU5TDA2dzZFM1RhR2wxdjRPcFZzWm1OYk9HX3NfQl9mUHpLd1FXbmlhUkU4cVJud3dVSTBsWkpQQ1RLdThVU0ZkSUg5dVB1VHpRVkZKdTdEQXc?oc=5",
      "publisherUrl": "https://nasional.kompas.com",
      "source": "Kompas.com",
      "summary": "pkb desak ojk samakan batas bunga pinjol dengan kartu kredit kompas com",
      "id": "3a94d627c9df9b30",
      "domain": "nasional.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-409644dddc8c415d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "Pakar Ekonomi Setuju Moratorium Pinjol Sebagai Rem Darurat - Suara Surabaya",
      "url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxNYUZYT3JfaDZfd1dmd3RIMFpoX3NhOHdpWC1tbzV3Y2J5bTU3UnlVcmdKdEUyVU1HSk9EVU9JQ3R6TGNWYmFaRklqeXJDcUZxNGJDNnVuZ3h4VDlUeW44VGxfdFVwUzR0V3FCUnRrWHJYaWM5R0tMeXZVRHhPZE84cTV6dWZzWXdzYWRaTlpDZDMzQ1hTOWdOTjlVdm5GNGhYTi1rZFhZWUhhUGUw?oc=5",
      "publisherUrl": "https://www.suarasurabaya.net",
      "source": "Suara Surabaya",
      "summary": "pakar ekonomi setuju moratorium pinjol sebagai rem darurat suara surabaya",
      "id": "247ec25b3abde903",
      "domain": "suarasurabaya.net",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-491109cb0716a116",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "Pemain Series Pay Later beserta Sinopsisnya - kumparan.com - Kumparan.com",
      "url": "https://news.google.com/rss/articles/CBMikwFBVV95cUxNbnc1OVFjb2pCWlpCN1JsRGRLOWRQV0ZyX1FlRC1mNmtZOUhoT3AzOU5JQ2lVWl9EZmNON1lSVU12bmtIYnlpZ09lVWhYRllZcms5elNxQmV3a2V0UHR6VkZDQ240Q24wTU56Z0xCTXlzeUFUS01MT1dwenc1Z05HX3h1Qno2akd0Q3hnLUlzcThKdkHSAZsBQVVfeXFMTUJTZ2lYUWlSdkJJTDQ4dW8xUmtIZlh4eTRSWnlNazc2dUFpejE3ODgzTkhNYkdDVlRQXzBNNDFpbEdYTE5XazhJdWtXUGpIV3VRYmtzOV9MUHFEMXZfRFpHam1LR2hfRUY1R09UNnlXU0Qydmc1M2tlWDY0OU5QeG0yYjFlVVlwZ2pMQWhpNl9IdHlldTJfa2gxSnM?oc=5",
      "publisherUrl": "https://kumparan.com",
      "source": "Kumparan.com",
      "summary": "pemain series pay later beserta sinopsisnya kumparan com kumparan com",
      "id": "7b7707e6d7094fd2",
      "domain": "kumparan.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f8c54e5e71cdcb3b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "Pinjol Ilegal, Bencana bagi Rakyat - kumparan.com - Kumparan.com",
      "url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxQQnpvcnJLdXJINWFhOGlobFFxdnB1UWN6UmNMdm50UTBDX2RsZ1MtSU92anNyMmZHZmhwUHVsaDRhcjZSQzVkN19xOWNYMFhCelNEeEhxSlBOcGQ2YlZad0tzT2lwTGRlbFBseGNGemlqRkhUc01PQm9RVzg4Vk5iQXF3SWJnQ0xTalQ1NC11dWYzb3ZzTXBLSDFLZFlNYjctYl9FdklsMXE0dGvSAZABQVVfeXFMTzh4b0VZWk1rc3ZyME1jbXpkdXFsYzVkUnVmaDNfZ3JyenV6b3BEcW5FNV9GcFc4RVlFZzhfUVBQNkhScmRONE1TX1RWS2ZLNnhPem9rV1NVQnZxTXQyMVpKV3Nyc0NzM1NmeFdUdlY4SFhZdWZ5d0xmdXlSdnFwaVV5cVExdDBKcHFyVUp3a2pS?oc=5",
      "publisherUrl": "https://m.kumparan.com",
      "source": "Kumparan.com",
      "summary": "pinjol ilegal bencana bagi rakyat kumparan com kumparan com",
      "id": "0e2eaead816c2f05",
      "domain": "m.kumparan.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5356b038fbfba811",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-17",
      "title": "Pinjol Macet, Keluarga yang Salah Hitung atau Keterpaksaan Ekonomi? - Batamtoday.com",
      "url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxQTlY0b3hHNGhNUG5rZGJDenZVNlJtbWhob19pQTlfVWQ1WUpjNFNlajhMSWNKYndaQXV2OThjQVlGN053eHRxYTVzUHFYUFh6SjBXOWdJaENMWTZRYTRfeGQyN2UxUGhodHhEeHQ2Wk94Uld0dHpHU1NXU015UEJBU3dIdUhrakFfYzYxdkF1a2FTaGlQTEYtUQ?oc=5",
      "publisherUrl": "https://batamtoday.com",
      "source": "Batamtoday.com",
      "summary": "pinjol macet keluarga yang salah hitung atau keterpaksaan ekonomi batamtoday com",
      "id": "76cbc96ec1f2a730",
      "domain": "batamtoday.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 1.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0ead2a12d7d0445d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "Polri Didorong DPR Tindak Tegas Pinjol Ilegal - rmbanten.com",
      "url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxOYTZ4VHdfb0tKLUI5RUExLTZYRU9GOHR0bHo0Ny1kZUpDMldzd0kxbHRyUTA4cktOUlJXMkVwTk0waU5LV1lZN3ZfZWlSSjRnQlVqb3hiSUNqczFfbHhEWDNiWDlvQmZ4NTF4azFBR1ZQZURvVTNJTlZtRXdWdDlRdlpMbVg5eHNwenRBVlVRWFZTTjNQM3F5eGsyR0VpUERMazVZU0JUVF9ETHRwOThmQQ?oc=5",
      "publisherUrl": "https://rmbanten.com",
      "source": "rmbanten.com",
      "summary": "polri didorong dpr tindak tegas pinjol ilegal rmbanten com",
      "id": "5b376f760307962d",
      "domain": "rmbanten.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1d9afefe669c0abc",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-17",
      "title": "Sekjen PKB Tantang OJK: Samakan Skema Bunga Pinjol dengan Kartu Kredit atau Tutup! - FPKB DPR RI",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxQNktnbHp3Qzdidk5HcGVUZW1oTnZXWVppTW0yNGxMSG5ERXZGZVBPWlc0ZU1BNkRxVk1yTm1hbmZsZVNGaGlodDhaUFZ4Ql9Xbjdya2xZdDlFMzJZUnF0LXBPVWpQY0l0dl8yRktBbVVDTndXV1l5bVI1LURmMmcxR29OSEQyaVB0enI0clVmU0l5RzNUekhzbVFlRVNDZ0pXcTVuV3lHRjNodXg1Mjd0ZmtFanl0Uy1wekE?oc=5",
      "publisherUrl": "https://www.fraksipkb.com",
      "source": "FPKB DPR RI",
      "summary": "sekjen pkb tantang ojk samakan skema bunga pinjol dengan kartu kredit atau tutup fpkb dpr ri",
      "id": "a2db4554d946eefa",
      "domain": "fraksipkb.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-30866cab10cf3ea4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "Trump Ancam Veto Berulang RUU Arsip Epstein, Kongres Gerak Cepat Coba Batalkan - beritakini.co.id",
      "url": "https://news.google.com/rss/articles/CBMitwFBVV95cUxPcGFiSnFIOEI5Ukx3UGV4T2d5elg0Ti1HNy0tVXJlRjB0cktXX3JCZS1rYlg3LVU3YkdveEU2OWFIRG5IUlNQemUxZ3AtbWtVTFlDVTNydTE1c1lOVGs0VHl4M21vX3ZiWTNCNHRRdl9UU1pMelFIWkJGbExTZzN3TEJKZi10cTJ4eHdkbERUckg2dEtFcGJRVEdwei1uYWczWF9mVURYcXhjck9Xc1hXbXh5aGF4aEnSAbMBQVVfeXFMTU5BRDBIQjFmLVg4d1ViUHZwa0NpR2tXeHJlZ0dkT3JWelVYMy1mQVg4U0x3Vk9hSFVhSEpkRWpRaFFrZTZGVnNVc2l0bTNSenlYYVZkV21YV3VMRzhub1dTY1hpNW9SX2kyWk1vU2ZGazJzck9tZ3VVeDktYmFhOVBkLWRDMVZueF9taTFzVVc4TDJCbjcwY05seVotNVV6bnlaSmZzUVBBc2V3cmV5SkFsbDg?oc=5",
      "publisherUrl": "https://beritakini.co.id",
      "source": "beritakini.co.id",
      "summary": "trump ancam veto berulang ruu arsip epstein kongres gerak cepat coba batalkan beritakini co id",
      "id": "75236eab2e5634a0",
      "domain": "beritakini.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 66.1,
        "label": "mixed",
        "negativeWeight": 2.3,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-96a3899faf8289b4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "Wacana Moratorium Pinjol Menguat, Bagaimana Nasib Utang Peminjam? - NNC Netralnews",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxPWlcxRGphTjhBUU16SVg4SGhmUTlVQmlrZGJuc25zb25uSzQwOVVSQmNLRFR0LWFwalhyRTMxNmNaU0NFd2V6SFh6a3RaMkpPV3lBWHkzS242cjNDdl9WeGVaOVQ2SV9UbmowV0c2bVBXSmR5UTgtV1hIdkZpVjdWZUs2U29sQ0FjeVd5OHRSM0hac3JfajQ1VDFnTVY4Yzk4WEdQOUtn?oc=5",
      "publisherUrl": "https://www.netralnews.com",
      "source": "NNC Netralnews",
      "summary": "wacana moratorium pinjol menguat bagaimana nasib utang peminjam nnc netralnews",
      "id": "078d8b99d443a25f",
      "domain": "netralnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0d0caaf06bffa9e1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-17",
      "title": "Wawasan Polling Suara Surabaya: Mayoritas Pendengar Setuju Moratorium Pinjol - Suara Surabaya",
      "url": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxPUkxCam01SHJmMDhPY290ZlJZMEVtV2JhNjNIZkgtbmNfTVBQaDZsTFYxMTFrUmI4dnJMRUowWnQwZHFuSGhua0U0cTNsbml3T1hRdjBkN1hWTzJoUnV3V1dDQkJTVkVydWhYUVR6cGZMRUE5SFBhaGJ1cjBxblItV05uYURVTEFuN1JwNU5zZkJMenpqbEdhMFdpYV9YSnQwVzdpNDQ1WHZuSXhMNnVGdUt2OG9fRk0xYTlJQnBSVkZRdHc?oc=5",
      "publisherUrl": "https://www.suarasurabaya.net",
      "source": "Suara Surabaya",
      "summary": "wawasan polling suara surabaya mayoritas pendengar setuju moratorium pinjol suara surabaya",
      "id": "b4042a66f362d0eb",
      "domain": "suarasurabaya.net",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-85178c79297b4051",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Antara Kemudahan Akses dan Ancaman Gagal Bayar: Ujian Manajemen Risiko Kredit di Era Pinjol - Beritabuana.co",
      "url": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxQR1pxQU5kaEp0RzVwbC0yYVNrMzVpcFFHNzZSUGRMVFBDYkN6MnJTOUFxZm5LcnBnd19LSVBoSUctMmdhLTI1dkpvTmNNeV90UHdTYnZTMDBGYml5ZVdvZlUwbW8wd2p3WFpXUExWNDMyNlRGb1Q5REZ0VzFkcjg5MzlESkUxbDZBUUpPN1p3alZ3U2MxeklSeGRVUFBwQTBLTUItci1vZWNHdE9wMUZXUFp5RUxjSkVHZXluVWRKZ00zYXM?oc=5",
      "publisherUrl": "https://beritabuana.co",
      "source": "Beritabuana.co",
      "summary": "antara kemudahan akses dan ancaman gagal bayar ujian manajemen risiko kredit di era pinjol beritabuana co",
      "id": "e03f568ce6a5a57e",
      "domain": "beritabuana.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 82.2,
        "label": "negative",
        "negativeWeight": 5.4,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4751b3230c5c8101",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-18",
      "title": "Banyak Aduan Meresahkan, Pansus RUU JBB Bakal Evaluasi Total Keberadaan Debt Collector - Suara.com",
      "url": "https://news.google.com/rss/articles/CBMiygFBVV95cUxOeHBXVlp2enN0NU5UWHVLQ2ZLbHExM2pXUU5zUG1aNUNYdTE1OW1KWTMzSUtJeDhETjdGdmNYS001WkZ2bG54a0huRlpCSGl0TXltUE5heE4tNENralRWM09IQldKcXVYZk5WNDYtclVvY1F0QjFpcW5aZFVBa0F5ZUlLTUxfSEM0a2tsNWl2ZlRabGNvVW5qZmlWQUdKWUpwVk1CSzZIZ1pkb3ZXM3l5OWlQVm96OHd4OUZYazJqUUJUWmhMYWdraENn0gHKAUFVX3lxTE5ha3k1Qzc2a0RBNk43dkVSMW0zRmQ0eXkzc1hCMGVDcXZBNllEWWZENjAtQ0dvMERqNWVGVGIwTk5kUEJkeXZMMlN2SVEtTHBwZE1HcU9iQmgwRHFtWVZUWDRmQU5JZEhxc3lhUV9Vblp2Ylhud3pmVE04a2FlcGcwaVVTd2dDdlV4VGNMb05tM19McFAtdGY1WnJGRl9rQXluY1hrTjdGRVVsWVVLZXJneHdyRHFBSTdsbURHeUxFY1FOM1lMbjczOFE?oc=5",
      "publisherUrl": "https://www.suara.com",
      "source": "Suara.com",
      "summary": "banyak aduan meresahkan pansus ruu jbb bakal evaluasi total keberadaan debt collector suara com",
      "id": "f59899313607d5df",
      "domain": "suara.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 64.0,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-98f909c22ae942f9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Batas Bunga Pinjol Terlalu Tinggi? DPR Desak Samakan dengan Kartu Kredit - Harapan Rakyat",
      "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxOSDUwZHZQMTEyUGZ1cVExdVVSMXp1dlNjN2I5QkRpZHJORVR1NFUxMnpoQ1ozd21rbWNjMGp4MWdxUTlKdG1xQk9XeVcyQ25GYjhIR2lJLV9pWnpONmFOVkhZRDZUT2xFVGRCRHFJOHo4bFFpUVlOQjhIcHhSSTMyc2otVnNTdmlQTElNejFLTkh0dDF6RmZ4R1RHRFZ3bklFWE5fRlZmdUxiXzFNVzJF?oc=5",
      "publisherUrl": "https://www.harapanrakyat.com",
      "source": "Harapan Rakyat",
      "summary": "batas bunga pinjol terlalu tinggi dpr desak samakan dengan kartu kredit harapan rakyat",
      "id": "1c6e53bfac3c298f",
      "domain": "harapanrakyat.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-183cf40ae425fd74",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Bos AFPI Beberkan PR Industri Pindar - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE9xQkcwUGx6YnpQZkRZM3RRRjJEMm9nR1pwQlE4dXFadjlVWWJLdlJna3d6TzFSTVl2cy1hMjJOTnBTdmJXNm90YXphVF9ST3lGdnZva1AzUWZFZU1nZEh3YTUzTFpRLUotbFcwLXhn?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "bos afpi beberkan pr industri pindar infobanknews",
      "id": "3bd2f6bee3ab551c",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-61882858b45bf68b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Bos Infobank Tolak Penutupan Pindar, Dorong Reposisi Jadi Katalis Inklusi Keuangan - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxNN1phOU04S0pVQWJkT1ZfREd1QzFnWkZDRFdDaVdhTlJSMjl1VW92UUEyNHU0MlR1RWpOM09KcXdqWm03YWFBV1ZXeWRwc3RCc1RuTS10bGVFcmNMcnpVNFM0Z3owN0F4TUxPUC11YTkzUXBqZF9ISXQ4UGdBTDJQc2xpUThDSHBucjJXQW1vUXNXLWR2YWlqcnhiZXdSY3hzN2VtcEZCc041dw?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "bos infobank tolak penutupan pindar dorong reposisi jadi katalis inklusi keuangan infobanknews",
      "id": "7c56931f3faf39de",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e6bb213d5284f334",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "CELIOS: Penutupan Pindar Bisa Hidupkan Kembali Pinjaman Ilegal Berbunga Tinggi - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxONlplUHcyNGxaOGVFSmpfd0R1SXktZlBYVUotWnlIOENPS3hUamVpQlhhOUhSZDRzVHJEQlBCREF5N1d4c09Tc1hwQTR5ajZTbWVjQWNKaERBUmJVbHZpaEJweURoM2pMSlhrOHNuOGpZUWd5a0p4NjJNS0ViRmxMaHQ2NFBPYzc2S3BkT2xTa0VOS0RSSkpEcjVEbVVOYXBubzFhZA?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "celios penutupan pindar bisa hidupkan kembali pinjaman ilegal berbunga tinggi infobanknews",
      "id": "b162f31c60b7a8ed",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 54.9,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 1.3,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-543ca9b904cc0d39",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "DPR Deng Ical Desak Komdigi Blokir Sementara Seluruh Aplikasi Pinjol, Jangan Tunggu Korban Bertambah! - FPKB DPR RI",
      "url": "https://news.google.com/rss/articles/CBMi0wFBVV95cUxNSWJDU2YwU0xNZHFhYngwZmlmYkQzNVFpTmwwVndUaTU3VTQ3MFE4S19ZTXQwb09rcEt3LTZjdjFMckZEUVJYZE1oTDVUVEhpMk9hU2VFQkk5RXdxcFVacFRXbWJaWUtiaENxZ2NEUmVFdDNSazRiaTNoUEd4V1B1MlJhR0c3YjhCNEVqTEZjdVB4aG5qUEVtNTJWVzR4SkI5ZG0xbUNvaloteVczVXlOamlKRHNhbVJENmFhWG5NU2NCZUM3RjZnaHlYOFVWbFN2Sjhn?oc=5",
      "publisherUrl": "https://www.fraksipkb.com",
      "source": "FPKB DPR RI",
      "summary": "dpr deng ical desak komdigi blokir sementara seluruh aplikasi pinjol jangan tunggu korban bertambah fpkb dpr ri",
      "id": "847069e59a4254b5",
      "domain": "fraksipkb.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 61.9,
        "label": "mixed",
        "negativeWeight": 1.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c00694260d3fe9b4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "DPR Dorong Rebranding Pindar, Bedakan Layanan Legal dan Ilegal - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMijwFBVV95cUxNUFVTVEd2bEJiUjVNbmhUTGpmSnRMTi1vOWZSNk9NeFJfeWVaa3NUeVEzREFGdGxWdDhHYjRMZTJlUk9zXzlsUkFzcVBmN0oxbWc0OGdxYkgxLUREWDR2ZlVRUV9vWHh1SXlIZVUwRFo2akQxQmJvc3V0d0VNREw1NXhTMlB1R25OcWF6bkIyOA?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "dpr dorong rebranding pindar bedakan layanan legal dan ilegal infobanknews",
      "id": "4fc1746046240b70",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9d6f9dea4b44672e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "DPR dan Pakar Desak OJK Evaluasi Industri Pinjol - Peradaban.id",
      "url": "https://news.google.com/rss/articles/CBMiYkFVX3lxTE8zemlWTlR4LVhNREFMSXNPRXhhcjc0cWVuZUVxYzVNUjR2ZlRGR2lING44Y1ZhUDlmWS1vYkJtbzBvYVpMd01sMVNtNi0wQWltRHpuV3NKWWlHSmlybVp0THR3?oc=5",
      "publisherUrl": "https://peradaban.id",
      "source": "Peradaban.id",
      "summary": "dpr dan pakar desak ojk evaluasi industri pinjol peradaban id",
      "id": "1bfb46c4c0c18475",
      "domain": "peradaban.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-69aae53bbc366aa9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "DPR dan Polri Tegaskan Penindakan Pinjol Ilegal Pelaku Intimidasi - Kompas.tv",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxOUkVnRXRSOGx4bnAwZnZ0Z3E3OEJxTVdRRkVMa3RHX3dERnpWTUFqZDMtbF9Hdk4zdmRkTWZTY0dJX2lhVV9CMmNFRlN6RGdQcTJMZnRyYlB1QmZRLWJ4QW9LRXgxYjBCdFlBeENIOWdJRmpkakNzZkRRS1kyYVZYOG1mSXlTQU9sNmk4aU1PQVhpbVhTdFh6NUtnYnEwYldHZE9LUEtR0gGrAUFVX3lxTE82SnJZWnltcU1JMFVoQzhGZy1BRkFkS1pLdEpGVjJjTERRbDZSd3d5THVzeEpoNWxUelhHVXpzd2NfYmF3RlhadGRyMmRtcHIxZ3lwM0VXMEtwTnBJUzlIZ0xERVJBbE55bHA5SWppUG10WkNZQnA0TkZKWjZaQmRtTTV1bWdpUTBwb1FrLWR2NGhPbTJqYi00a24xVWlQdzdrWlV3OXF3R3MxZw?oc=5",
      "publisherUrl": "https://www.kompas.tv",
      "source": "Kompas.tv",
      "summary": "dpr dan polri tegaskan penindakan pinjol ilegal pelaku intimidasi kompas tv",
      "id": "f38320703d85bc89",
      "domain": "kompas.tv",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 78.0,
        "label": "negative",
        "negativeWeight": 4.5,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ea97fb12321157bc",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-18",
      "title": "Dinilai Lebih Tinggi dari Kartu Kredit, PKB Desak OJK Ubah Aturan Bunga Pinjol - Liputan Jatim",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxPZklvOEJUY0hpdWMxNXVYSkY0UC1YS2hrU3ZKNkNtSjY4c1BoRy1HUVkxYnVVZlpwMGYyZlFRSFhCSlJHbXp5OUh0M3phMDNLQWM0UXp0cGQzX1pQeVFiZ3FEMlNQXzB6VlRaSUVrWlNxUkdHVVFWVDBNQ3hCNFdiSWFrZWlPSkpzZWhQM1FyM3pYVDRZdjU3enZFU25IcmNqMTNDcGcxTl9VOXhaVHc?oc=5",
      "publisherUrl": "https://liputanjatim.com",
      "source": "Liputan Jatim",
      "summary": "dinilai lebih tinggi dari kartu kredit pkb desak ojk ubah aturan bunga pinjol liputan jatim",
      "id": "a45632e3ee691d95",
      "domain": "liputanjatim.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9ab24a3eb1ead188",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Foto : [HOAKS] OJK Hapus Tagihan Nasabah Pinjol Gagal Bayar Mulai Desember 2026 - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMiygFBVV95cUxNYk55LXE5MFFIVWR5VURhM2dIYzkyVHpvdloyMlhoSFlfUGZFYW9neTc1OVNBTXVZdUVSbDNKVlg4dV9Va2JZcnhMWWRUcE0wY2tvQWdnM3lGNWxIM1dDWnE0eTJTSm1renV5UlZfb2JKZS1hZ2k4SmtuN0N2bm5qNy1Nb3FMaW5MVkNKTVRjRFFfaHVhMnBQWWdXWDdGbV92N092aDBMVE1wZDZDZml4QzMwb1hZVmsyb0k4X0RZU1MxV2FlWXNHU3RR?oc=5",
      "publisherUrl": "https://www.kompas.com",
      "source": "Kompas.com",
      "summary": "foto hoaks ojk hapus tagihan nasabah pinjol gagal bayar mulai desember 2026 kompas com",
      "id": "d4331670f1c2aaa1",
      "domain": "kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 64.7,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6c96c94aa8b7f629",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-18",
      "title": "Foto : [HOAKS] OJK Hapus Tagihan Nasabah Pinjol Gagal Bayar Mulai Desember 2026 Halaman 3 - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMi0wFBVV95cUxOMTNCXzJydlBGNXZ5VHV3b3ItNldCOU5neFRyaFZ6OHd0eWVPazRxZVMxX3loRzNJN2lWTHBEOUtzNjAxWTI2Q2dGRmlnYmM4VjhROFcybG96cTZIcUVPU0Y0VEwwbXVIOVhYNDF0MHZ2ODNjZ3VYc2h4dEVLUUFkZnRybFZiMHFRZWpubG5mejlxNVQwOWtvd1pxNHBERHRVc2dxaXVfY2drSFRJWG5QNmtFbG5xcThDYjAwYnFFZjc4a2ZJZnB0ZG9fdm4wTkFFcVJn?oc=5",
      "publisherUrl": "https://www.kompas.com",
      "source": "Kompas.com",
      "summary": "foto hoaks ojk hapus tagihan nasabah pinjol gagal bayar mulai desember 2026 halaman 3 kompas com",
      "id": "acada61719adc0a0",
      "domain": "kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 59.1,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6c96c94aa8b7f629",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-18",
      "title": "Gagal Bayar Bayangi Pindar, AFPI Dorong Industri Perkuat Manajemen Risiko - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxQcHBUbGRjTVdBQ1dDX1lwbFE2OUlES1RvM0J4YnMtc1Bjb0hlQlQ3c0MtTC1qRTlHZnAzY2ZVVFY3dWZmZ2pmNjJNWXpmQ2c2YktBOGFUUUxwRVJ5blEyR3NYTXZpbWFZcURTbVZpdTE3WGxhZndocGoyM1JWejkwcVY4ZDVCVGVQWkRjVHhjdzFpek5CNVpSVGVuc2ZoZw?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "gagal bayar bayangi pindar afpi dorong industri perkuat manajemen risiko infobanknews",
      "id": "8e42cca4f42c38cf",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 71.7,
        "label": "negative",
        "negativeWeight": 3.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ebc50edbe2bccf21",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-18",
      "title": "Kapolri Bakal Gandeng Komdigi-OJK Atasi Pinjol Menyengsarakan Rakyat - CNN Indonesia",
      "url": "https://news.google.com/rss/articles/CBMizAFBVV95cUxPYVFndFZSTi1XNkFJa0J0WVNHSXZEMktFeGZiU2lPNnBSb1JLRzNoWUNOMUNCV2FpcjFMRE9kMVFyVzVmSk11enRMRlhSN0V4NjlyalJ5N0dldXB1NUM5TUpMZ1NVZGd1dHBTdHhVVE4xTVkxUk1mekZ4UGl3MnlYRGJjSWp3UGJheWptTFZxeUdvQUpOZzdGRW9vM1ZCVzFfSUs0ZDk5N1NrQ2hQcnl6UXNqMkFIcUlwdUpXQXVIakFXYWZPNWt5cGRNX3HSAdIBQVVfeXFMT3ZYMnplVlZJRnF3cUk0RlNZekdsRXNtUDFCMWNBdTRKWV9yQ25DWVhOVjFTdUlUbnRWRFltTzloOF9hbUVwYk9vai1WZGdYQTRyS0dXVFpjZ2dicWhLSWx6eXJValZKMFB5QVpuQ0tNb2lQUU5hQ05TNzFpaDRXV2E3clFzWnJOMGwyWm8yMXd2UTl0S0Z0OHNxRGNFWGlzUmt3OHdJTmZFb1g5WE9SZGx5MnQxMERGU3FqSzJoS1hKaG5TQlZMYVoxdUViNGFfZXJB?oc=5",
      "publisherUrl": "https://www.cnnindonesia.com",
      "source": "CNN Indonesia",
      "summary": "kapolri bakal gandeng komdigi ojk atasi pinjol menyengsarakan rakyat cnn indonesia",
      "id": "fe39c5c063f665ae",
      "domain": "cnnindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ae048205a1efdf69",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Kapolri Gandeng OJK dan Komdigi Atasi Permasalahan Pinjol - jurnas.com",
      "url": "https://news.google.com/rss/articles/CBMimgFBVV95cUxPNFlSMUhkNXRMa21yOXMyNTFsYnpGQWpva0JxOG0tZzM1aDZDaGd0WTRWZVU2NnpMck5rZ0JZQk1tdGJvSHBzQXVaTmJTNVpJdklETVBFX202dzl5dnF2T2xGdFdlVXdsNmN2dVlNUWRlcTl6OFVTSF9FZ0VzcUJOTkNYSllnNWNDTUVGN3NDdmUteHVqMEh1bl9R?oc=5",
      "publisherUrl": "https://www.jurnas.com",
      "source": "jurnas.com",
      "summary": "kapolri gandeng ojk dan komdigi atasi permasalahan pinjol jurnas com",
      "id": "d70cb3d04c390d5c",
      "domain": "jurnas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-569a1387f484a9f8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Kapolri Gandeng OJK dan Komdigi Atasi Pinjol yang Meresahkan Masyarakat - Opsi.id",
      "url": "https://news.google.com/rss/articles/CBMikgFBVV95cUxQNHlOVFJwazVhWXRBQTBXVXlaOS0tZ3Q1bF9tb0FlUkNGdEFyUDBSTUNsdUR4b0pKMFJfYVg4QlFfODJqVnM2ekNabkZ0dWZfaTd2WVBQVV9pLUJOaUtFT1NId1pGUmF0T2ZWdk9KTjNtRUk1WkVwZ184T0FyMUZpSkZBVFctODBBU1RzajNpNXVUUQ?oc=5",
      "publisherUrl": "https://opsi.id",
      "source": "Opsi.id",
      "summary": "kapolri gandeng ojk dan komdigi atasi pinjol yang meresahkan masyarakat opsi id",
      "id": "9ade778019080958",
      "domain": "opsi.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-99137e122a58bc4e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Kapolri Gandeng OJK dan Komdigi Tangani Pinjol, Penagih yang Mengancam Bisa Dipidana - WestJavaToday.com",
      "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxOal93cVphTmhPdlFBZk5XRjdWeFozdnlJOHcwLWFsMkhzbElrUTlzYVJudlFYQUMzSmNMQ0NBZ0hReU5Day05SEZkVmVuZC1EX3Jub2g2YTR5VVdWZE81OGV3MUdwWnlqY2xyZ0lEQ1FYd2ItaGdoMmVUMHVQY1dLMmpETDZvWlVXNl8xRWFJMnRaVTNYYVBidWwzdWs1eWUxRXk4aTF0UnVwZGtSeTZxLVV0UQ?oc=5",
      "publisherUrl": "https://www.westjavatoday.com",
      "source": "WestJavaToday.com",
      "summary": "kapolri gandeng ojk dan komdigi tangani pinjol penagih yang mengancam bisa dipidana westjavatoday com",
      "id": "f2e80cd0bc0da286",
      "domain": "westjavatoday.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 66.1,
        "label": "mixed",
        "negativeWeight": 2.3,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-473457ef0a5dfe33",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Kapolri Suyudi Gandeng Komdigi dan OJK Atasi Pinjol yang Bikin Rakyat Sengsara - Konteks.co.id - Konteks.co.id",
      "url": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxOQzFDMkhDOWhPak9DVzFxUW4teVpIVEFMMjFfaEtfTVBvclI4RWtfMzctdlRULU9uTUhIVUlsNkZ0N29rSjN4cGpyaG0wU1RjREszTGRiQzJneVN3YnBYZjh0V29DVjNrYWFGVUxqdHJUY0JiWEJobXpwSmgxcEJ1TDl6SDhNZ1lHRGpqUEw2Q2dScW9UVTFJZUhEVXNVbUxfUUxTMlk2NXV0VG1fT3RSSGpUbmlxN0J3aVpEQmpJNjM5UdIBxwFBVV95cUxPOF9LQ05nTXRkNkZJdjlLNkQ1eTFlYkhLZWFOZnk3LUJLdTlxdUdzNm43dEI4bGMzN1FWTEY5TE14TDBQdmtBWlJ2aFBjaFZoSW1xbG5SelpxdDEwLV9EQ3Zqa0dXUnVIMFBFVHFzT0F3ZDlfMTllM08weURjNUtNaUhXaDdLdU5zUVVmVXRqQ0dKb1l5ZkZpaE9PZ2ozV1VwTHZrdmQ3QXFlY3p6cU1SMklibTNfS3NlS3hRVmVuaU9rMERreWtB?oc=5",
      "publisherUrl": "https://www.konteks.co.id",
      "source": "Konteks.co.id",
      "summary": "kapolri suyudi gandeng komdigi dan ojk atasi pinjol yang bikin rakyat sengsara konteks co id konteks co id",
      "id": "3f622447eef57081",
      "domain": "konteks.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2948087940fd0d13",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Kapolri Suyudi: Kami Tidak Ingin Masyarakat Terjebak Skema Pinjol - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxNdlh1TnY4REV1VWlrbERsVkJOMmNjRnN2amJOblp1Tzc5QVZTei03NFY1dlhwWGIxR1BPWlphdmx6QlZVc0lYeVYtaU1vVVpBQlRINHdQWmFzdm40Y2phdDhXLW80UGp6RE81bTlGS29ndmg1c1I2SVlxOXJ4Y1RfRlY1aHRLSGZkSndCTmFIZXdVQ3VNaDVRLVBzSklLYVFtZDNLZF9YUHRqMkFRTjYyRWpuS2lDS1lL?oc=5",
      "publisherUrl": "https://nasional.kompas.com",
      "source": "Kompas.com",
      "summary": "kapolri suyudi kami tidak ingin masyarakat terjebak skema pinjol kompas com",
      "id": "959bf5d679f24e53",
      "domain": "nasional.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a7d883c526d38280",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Kapolri Terima Waka DPR, Bahas Maraknya Teror Pinjol - detikNews",
      "url": "https://news.google.com/rss/articles/CBMilgFBVV95cUxOelRCZnNFYWVUWkJDZ1ZBYjBScjBDaDA0U29RYUw1RVRzWUNsalpSUmpHM2FtdjBZN0JDSkg1V1UzN3Bya293ZkcxVFFKUEZVZVhvb0p5YlZ4ZXNQZWd3dzZVWERpd3J5TXhyWWhIN2xJYm91RUp1eTc2dWVCVDc3ckR6YVZZQkxlUUJRMWtOR3JyQ3BwUkHSAZsBQVVfeXFMTlJMdzd3THdCdzNzVUc2YThCRWZjYzBRZU82NFNpeHA2YWkzaGFKSklqZ0plV1RvMVdtNlVDRWdfQzdtODBrZmtUanBmcy0wQUNQcmhjeFNVSkthZDM4ZmJZQW9zUVhkc21BX05sLVM5TWpzS3U4UElEVWVyd0dNdVlCWmZmVXdzUGdjOGZnNW4zTHUyeHh6NF9peDQ?oc=5",
      "publisherUrl": "https://news.detik.com",
      "source": "detikNews",
      "summary": "kapolri terima waka dpr bahas maraknya teror pinjol detiknews",
      "id": "9a45b13f7f789646",
      "domain": "news.detik.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 2.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-04cc0476f99ace05",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-18",
      "title": "Kasasi Perkara Pindar Dinilai Jadi Momentum Menjaga Kepastian Hukum - kontan.co.id",
      "url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxPR2h3Nll2UkJfN2d5Mm5qckZrWmdmOV9MVHdONDVaXzR2SlNfMnhLTFNwb0lIR1VON1BwVGEwWmMycmQyNWRSNXFiU0VibWpoMm5Ib2x2LTFEQWlYTzAwa3NVbnN0NE94R1VoX2MwQllPSS1hcllVRXAwV0NhaC0zQUo0LUd6MUZZOWFrQzRjNmlMTXdTQVlpNUcxNkM2NUt0UUZJQdIBngFBVV95cUxPU3JOTlM1MWFuSkc1dVFVazFMWF9ucVViSl9VNklvYTRRS2NEOFBmSXVyZUtSMl83RUNfakxtdUs3aEYwZjJiWWowWkxFTkw5TGhOc240TzV0YkJ4UGtucGtBZV9TaV9ac19Db1ZzbE4zT0tfMHZKeFV1bHBCcU1hQWNVX1lzSHVtcjlOTTk4b2dqckxGNFNJYlI4bzhGZw?oc=5",
      "publisherUrl": "https://keuangan.kontan.co.id",
      "source": "kontan.co.id",
      "summary": "kasasi perkara pindar dinilai jadi momentum menjaga kepastian hukum kontan co id",
      "id": "7ae518a70e1bd370",
      "domain": "keuangan.kontan.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-fa2fee75be330814",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Komisi XI DPR: Penutupan Pindar Bisa Bikin UMKM Kehilangan Akses Modal - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMimgFBVV95cUxPemx6dHNaX0lLSjhaTzlzM2F1TG56VWw1UFgzRUhYSWFEWHpYelV2RjItWnU0UEV4VTYtRGFpSGpXYTlLY1VDaHlUSHZrbUFCbXBhdlp5c1FCa2FyR0ZNNUxXUUtzN2s2ckpvY1FmMlhHem9BdDU2eDlCT3Z0Rms1c3RwMFZuZ29jUVgzbi1VV2FFSjdnMFgydHBB?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "komisi xi dpr penutupan pindar bisa bikin umkm kehilangan akses modal infobanknews",
      "id": "c8e4a292270cb1cc",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a49e327aff921b20",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Meutya Hafid Dorong Percepatan Penanganan Pinjol Ilegal Bersama OJK dan DPR - Golkarpedia",
      "url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxOUEhnZ3N5M29IcGpRS2hvUFVWY1pJbTRjOXJtZU94YXpEUlIxbTVYUFROQ2xDYzdROXN2NlgtVVNpYktRZzhiTHNLXzROQ0JQdUdEMW5lc2l6RTljb19mSTRBaS1tNmpsOENVSXNoc2piTmFZTGppbjJOa013c0JTWWFWcjJ6SmowcXNEc0k1SjA3b0xKeFl6WmxVSE44TlpKSHc?oc=5",
      "publisherUrl": "https://golkarpedia.com",
      "source": "Golkarpedia",
      "summary": "meutya hafid dorong percepatan penanganan pinjol ilegal bersama ojk dan dpr golkarpedia",
      "id": "78034d6a773ac167",
      "domain": "golkarpedia.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3fa2e4b47838c5c3",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-18",
      "title": "OJK Soroti Kontribusi Pindar dalam Memperluas Akses Pembiayaan UMKM - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMilwFBVV95cUxPMkFXNjc5T2VuajdCYkpHN3lUTERKSUlMZnduemNtc2pRLUYzTVBwdUNQVnFwNzlBM01rdVVqOUJ3dmZUTVNRZTF6Wi1Jd2ZYYi1kLVp2TzVyZDUwVnd4RXhTdXZNTXVKN2JMTDhCMXl0LUhGSWFMMW5GWFZjcWR6aXVvUEp1OEdnc2lWU0lWeF9PYmZkMzJj?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "ojk soroti kontribusi pindar dalam memperluas akses pembiayaan umkm infobanknews",
      "id": "1260cd301e3ac351",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7ce8960c9f4d68b5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Paylater Diramal Ramai saat Nataru, OJK Ingatkan Risiko Gagal Bayar - rayatimes.id",
      "url": "https://news.google.com/rss/articles/CBMimwFBVV95cUxQYnp5UWc4OEVCSzlZYnZ4LTRnZk1Ta2wxS1lua1RhdU9BMWx1eXJVQVUydTFQVTBWZTZFZ0U5QkFLSVpOSzUyLThuc05IcHlBWmNoaW1jLW9aamZiY3hXN0tiQUNzbXJEcGEyOUVtaF9zLVpfcnBmZzRsREQyTE5lMklvdm1xQnY3emwzLW5lUVBDOWRpckFtR3RxNA?oc=5",
      "publisherUrl": "https://rayatimes.id",
      "source": "rayatimes.id",
      "summary": "paylater diramal ramai saat nataru ojk ingatkan risiko gagal bayar rayatimes id",
      "id": "6510c3275123632e",
      "domain": "rayatimes.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 71.7,
        "label": "negative",
        "negativeWeight": 3.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-965b3e1051cbcccb",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-18",
      "title": "Penutupan Pindar Berisiko Persempit Akses Modal, Reposisi Jadi Solusi - Bisnis.com",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxNalFDOU1TOVFRM1lyMV8xOEg4cnNKdXNBTkRTTWtTeFlva1dRcWZoZm50cDZwUGtfZXY3UGFObjI5dUd1TDItMGFOMnYtM0JsMzAxQmV5QjRlSmF4VXFfdEhFd1UzOUd0OU1kX002Zl9yb3hHMnlTSlpBT2lfZlZ4MUFZMU9BU3p6cXg5bFFGS0l0a1lBT0xZc0dBSF9DMElETUJDMklfRDhnamVXZk80dlZndHB3WWlJZDBXYVpaMWI?oc=5",
      "publisherUrl": "https://finansial.bisnis.com",
      "source": "Bisnis.com",
      "summary": "penutupan pindar berisiko persempit akses modal reposisi jadi solusi bisnis com",
      "id": "4be13e135fd2e592",
      "domain": "finansial.bisnis.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c1ae3e3458733e26",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Penutupan Pindar Dinilai Kontraproduktif, DPR Soroti Risiko Pinjol Ilegal - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxOTDFHdDZxZzFxTHJkYWtPYUxreV9IQ1d0VDd4WU40MlVaWlA0bzRxSXZUb0RTbXBPcUJfRkFWUG95NG44ZFRIazJCRjl4QzJ4VnNQdGtfbXhjR25nT1VZb0J5aDBmZDNmeEJhNVktQlR2Y2Zta25VMlVwcWhtZlR2TWNmRW9RLUxtZGQ0MWlDekRFWDFtSV9QZUVoSmhPdw?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "penutupan pindar dinilai kontraproduktif dpr soroti risiko pinjol ilegal infobanknews",
      "id": "cd0035bae0f990d6",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 3.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4e46a1f1c5bcb6ab",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-18",
      "title": "Perbankan Sudah Jadi Mitra Pindar, Nailul Huda: Jangan Dipertentangkan - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxOQWIxQklxRm9sWHliR3F5UWJHRmhieGdCWXhNSTVHelhZM2V0bGpPZEl4VU9LTTdMeE5maVJlYy1WM0k2N2dUTUd5aU50Z09BTVJaYWNHZG1RNUlra3VJYl9xS3kzUEtzYlJmVEdONHFSaHdERHhoQ3p4NDZEVHJ3WkprazBrQ0t4SmpUN3dLSjV4YkF5NXhVSQ?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "perbankan sudah jadi mitra pindar nailul huda jangan dipertentangkan infobanknews",
      "id": "fb39a6d631e2b904",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e4c3f9770d8847d5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Pimpinan DPR dan Kapolri Sepakat Penagihan Pinjol Mengancam harus Ditindak - Lentera Today",
      "url": "https://news.google.com/rss/articles/CBMitwFBVV95cUxPa1Y0SGNlZXdvQVRiUlJjZ3dfeFU0aml0RFh3bFptNkh6OXZLUlZjQTdoOUdrWWpsY2x2WHoxTE9hTzA2TDRfTXctdUlsaU9DbGF6SzJYaEdCWGRSLTE5U3FoY2lSVkVHNG91d3V4dERTbUxJQ3phei1ndDQ1SHBSaGRhbXM4WExmVVE4MVA0d2N3cG9HZWUxTFhvSmk2VVBhN2U3ZDZCZEhGV3BsMXRKZmZ5YkVVclk?oc=5",
      "publisherUrl": "https://lenteratoday.com",
      "source": "Lentera Today",
      "summary": "pimpinan dpr dan kapolri sepakat penagihan pinjol mengancam harus ditindak lentera today",
      "id": "8011c39762f210b6",
      "domain": "lenteratoday.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 73.1,
        "label": "negative",
        "negativeWeight": 3.3,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d01db7a0f290ba8d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Pindar Ditutup Akan Berdampak, Reposisi Menjadi Jalan Terbaik - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMijgFBVV95cUxPa0V3RDhTRnNlejFzaVU5S3ZaaHE1RmRXb0NhQ3FPTEtkc1I5RS1RbTZfWWM2dkxybFc0UlVEd3Z3SDZ2TFVCdG5QZDkxRGJoYkJYWFhkOWhZbFBjYWM0V0xQRk0xMUV3Zi1mX1pVeHBLYmhTTWliMXJMTjZ0R3c2bTVvQTNaTWhIeFp0cnVR?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "pindar ditutup akan berdampak reposisi menjadi jalan terbaik infobanknews",
      "id": "8985ff6595b8073d",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-14f2d6f6eef0426e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Pindar Jadi Pintu Masuk Masyarakat Unbankable ke Perbankan - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMiiwFBVV95cUxONjIzRHJaeHJtSE9OWkR0eTlycUxsVFdCaGc0a2U5VEx2N1pMQUFzZjhfdE9ZRXBkU3lFQUtEa3ZMQWtSM25DVk5HMHR4U3d0VlFGTWppaEUydHloX01scDMxcXNSdkNhSTRMbEJlTTlwVk1LZVNVQlFJOGs5VEtuMmdOREoxeTVyZWI4?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "pindar jadi pintu masuk masyarakat unbankable ke perbankan infobanknews",
      "id": "4a91f32787ebdcff",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ea573e157e2d9c5c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Pindar Legal Ditutup Bisa Picu Rentenir, Reposisi Jadi Solusi - republika.co.id",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxNcnZRUk1uNmRyVzI3X3NJRlNKVGxmYVhmMUxES29LNk1FY2xac1FRS09LLUlYR1c2YTk3MjlFdUY0aGVva2dEeXRKMkJ5RDR0bVVxQjZiM254MTBBenVneVBHb1h6VDZjTzlIOW9pZGE0NTBfM3NzUVFZTllMNko4a1UxTmhuUzA5eVNPQ1JyMW5RY18zTDB1M1k0VFctN3NKWTRTanlQcFlEanJKWFE?oc=5",
      "publisherUrl": "https://ekonomi.republika.co.id",
      "source": "republika.co.id",
      "summary": "pindar legal ditutup bisa picu rentenir reposisi jadi solusi republika co id",
      "id": "259530f08842c439",
      "domain": "ekonomi.republika.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 46.5,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-09c0bf83f736cde9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Pindar Tumbuh 17,02 Persen, Kamrussamad Komisi XI DPR Dorong Penguatan Pengawasan - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxObUlSZXQzZVdYcEZncjFpNzI2QWJ5LTljNWRBNnR3TFVZbk1jN0FBVERpcWFUQUFEZjhRYWVFd2kyeEJ0RkhVWWwyUVJpOTJ2Z3RSVzZNb3kyRk1lbmZoTllVMGZrVnVFQXNDYUp6ckJJMVVmcWVRaENqdVdMaXVscGRUc0Z0Q0NTUTg3UzcwX3JPV1BFNFQ1ZFpFMmFPWE9rcHpNOS12bw?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "pindar tumbuh 17 02 persen kamrussamad komisi xi dpr dorong penguatan pengawasan infobanknews",
      "id": "e104a0f4bd02621a",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 40.2,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.4,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6e08c5837284f05f",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "date": "2026-12-18",
      "title": "Pinjol Ditutup, Akses Modal UMKM Terancam? Ini Respons DPR dan Pelaku Industri - Marketeers",
      "url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxNOThoUlROWWFlbmRtLU5iWkZ4MHM5NkFlZFpVQVUwNmhXVFJxWE5FdzJWeTVZZzdCYzNCdm8xQnAzQ2ZuaFJTYm14Zy1PTUpuQVA5aDMxanBfNFNWa1RFUTIyZVdISElmNnpFcmkxTmRxb1VMVTFjbU1XNEUwUFdzNzhQRzJnSmhGZUFnRlo1M1V4Zkl3R0g1WjdqZF94WEhybktOZU92aw?oc=5",
      "publisherUrl": "https://www.marketeers.com",
      "source": "Marketeers",
      "summary": "pinjol ditutup akses modal umkm terancam ini respons dpr dan pelaku industri marketeers",
      "id": "b89083f4a74c37bf",
      "domain": "marketeers.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 66.1,
        "label": "mixed",
        "negativeWeight": 2.3,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4b8ca8b5efc84876",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Pinjol Ilegal Makin Brutal Intimidasi Korban, DPR Sentil Polri Wajib Bertindak Sampai Tingkat Polsek - BukaMata.Co",
      "url": "https://news.google.com/rss/articles/CBMi1AFBVV95cUxPNEpPbXpXUUhTT1hjalJSUHBLMjRzNWpkUlJrZjI4N05qX043WmZKNlZoSlR1SFpOOU9SeHUwaWNINUFIWTdCZHlHM3RldFo0MjQ2UUlnSVVSZmxSd0RMc2lONG5hcVNNZ091UFlBd1JKZkNSVkRwSjJudTBtLWlxdXhkWTdmT092Qmd4V2hhbUZiQllsTG1SZk94X2VqMFZ5TjNJNUk0cXpta2V6Nk5HSXMwNzBYQVplOEVQY1BCcVg2VFMxY0VOZVUzeGlCQTJRWEZ6VQ?oc=5",
      "publisherUrl": "https://bukamata.co",
      "source": "BukaMata.Co",
      "summary": "pinjol ilegal makin brutal intimidasi korban dpr sentil polri wajib bertindak sampai tingkat polsek bukamata co",
      "id": "ea7c2e6c0ae8b0b8",
      "domain": "bukamata.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 89.9,
        "label": "negative",
        "negativeWeight": 6.2,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-097c21812833560a",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-18",
      "title": "Pinjol Ilegal Tembus 43 Ribu Aduan, Satgas PASTI Perkuat Pencegahan - kumparan.com - Kumparan.com",
      "url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxOMU5aRExwbmFfRzZuOVBUNkZ2R1dmZDgtN2pJX21WNjNpUVZMV2Z6MDR4VUw5dkFyVmdjaVNXVGNkWHZWcGJTQUZpSW1hUDRrb0xBakZWYzlnSjdjb0o2TlptQUVXZWtqeGxoM3ZGa09pckswbGQ0YXc5U0ttem9jc0c3VW9QZFg1Wkl2VkVTa0tjbVFZOHlfYklKSXFJRGoyVThZNjJHTjBiUEg1VXRybHVKTULSAbwBQVVfeXFMUE5KWmZFMXFhU05BMzFPc1loa2tZbFZIOWlERWZqZ1gzYmwwb1p4Xy1wb0xjd3JmXzNnamJ6SjB1TFhiM3ZHcEkxNlkyazJ4Y09jMkZxMUJsSURwajg1TDFmMldWZUw4MExFM29wLXFWWGRiaDZyX25PbjJSM3ZyNHFobjdkNjFXQlpFRG1fMk9ZRkJRNmFPZmV5RUZRUGFjWWw0NWpkc28tWVhCblp5LTNacndUMHBzTDF1ZHc?oc=5",
      "publisherUrl": "https://kumparan.com",
      "source": "Kumparan.com",
      "summary": "pinjol ilegal tembus 43 ribu aduan satgas pasti perkuat pencegahan kumparan com kumparan com",
      "id": "52213b29d0e3ea18",
      "domain": "kumparan.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3aeb97e6f3f31245",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-18",
      "title": "Pinjol Legal Dibatasi, Rentenir Berbunga 20 Persen Sehari Mengintai Masyarakat - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxPRE44Y1J3d1FpWXR6VjRac1I0cE9ka3Y1VkdnOHl0cFNSN19oYnNnNDBUZmEzcmV6M3pGY0s5T2dlV2pKWHFETVNyR01JR29xaVc0RXVEZGswazF1TkNLZDNSQ1NnaVJYd2hKUEc4Tk02cGd5OWV3bkxEemFEZmI1bVFfMkdOMnhiQ1BEckFMOHhJekV4S05OWmlTYXhyQlg4THRGVXhZR3ZWLW9pODNUc2tlc3E4SDluVG9ncVQwQlF5d1FxV25R?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "pinjol legal dibatasi rentenir berbunga 20 persen sehari mengintai masyarakat kompas com",
      "id": "629cf212fbb96ed9",
      "domain": "money.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 46.5,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-17af1634bf122e19",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Polri Bersama OJK Perkuat Penanganan Pinjaman Online Ilegal - Penasultra",
      "url": "https://news.google.com/rss/articles/CBMiiwFBVV95cUxNeHpoWUJGMElJbTFSckdmVHktcjhacTdDWkFneEFoYlgwVDNjdzBVeEsyUlIzN1k3WnEzcVdfdTFBNmh0a3pCUEJGbW5NVl94RmpmS1NGRzY0Z0I0OHhRMmxqVmhrY3RFaEc2Z3p2NTV5N244QTBzWXVmVDRSTVVMQVFsNVA2R0NPWkxv?oc=5",
      "publisherUrl": "https://penasultra.com",
      "source": "Penasultra",
      "summary": "polri bersama ojk perkuat penanganan pinjaman online ilegal penasultra",
      "id": "96634254c3d160a2",
      "domain": "penasultra.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 54.9,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 1.3,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-81bc3145d126429a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Polri Koordinasi dengan OJK-Komdigi Rumuskan Penanganan Pinjol - detikNews",
      "url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxObW1WSVJLRFRLZE9DbWVRLTlEMHpNam9CdXVmNFpfeFd2bFdGMmJHYmpVaTllN1JldTJJMmtEMG84ZTNOU1lna3Bld3VtQ3ViSEsxWC1IazV0T054ZGVFbnBjeXBQSUUzYkNfY1BSOHdvWE83MTFMMVdZQ09BSVpwZEwwbjBxTDd3WTl2eXVHRlJHMlNQNjlScWxUUGtwbDkySGZTetIBqgFBVV95cUxNMThoOXJNLXFmb2RVMnZBWDd3QlhWSE5KQW1CM2xNTGxHZE44Z0hOWVp0NW5VSU02WFFYamFGemJ0Tkw4cmNxVkZ1QmIzak1fdDlsVWZpOHJZTGs1OTRSNE5lZmRnWDdPd2hGSndoMVkyXzU2bU5Mb09FNzBWVGxsQVRQaGRoTlM4YkExVVFaQjBybURzRGY3aEJCNFp5NGNiTnNTamdSdXQtZw?oc=5",
      "publisherUrl": "https://news.detik.com",
      "source": "detikNews",
      "summary": "polri koordinasi dengan ojk komdigi rumuskan penanganan pinjol detiknews",
      "id": "1f83a3719c578882",
      "domain": "news.detik.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e28f8fe9eda3eed6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Polri Siap Tindak Tegas Debt Collector Pinjol yang Ancam dan Intimidasi Masyarakat - Keuangan News",
      "url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxOSG1hS3hzb2JJX2M3TVFRNURqOXFRTHI1V3JPV0Q1TVZwTGJTTERpWF9FWG9hTnBPM3BDYWdFSHFXSUNycFJJbjJpZ194VDFCbllMbVdPQmVMVFhiNmljaFRZdmZHa01GdUZYN1U4YjkzWEtwal9RcmM4LWpoVi1SUzVxWmRzd3hRUWQ1VzI3d3RQbHBXTjlNcEpQa2V4UWlqT0ZKeW44LW1wdFk?oc=5",
      "publisherUrl": "https://keuangannews.id",
      "source": "Keuangan News",
      "summary": "polri siap tindak tegas debt collector pinjol yang ancam dan intimidasi masyarakat keuangan news",
      "id": "7c696ba636de704d",
      "domain": "keuangannews.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 95.0,
        "label": "negative",
        "negativeWeight": 6.8,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b75b23d18cf9fa27",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-18",
      "title": "Tak Ingin Warga Terjebak Pinjol, Kapolri: Akhirnya Menyengsarakan - SINDOnews Nasional",
      "url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxQb3FHSHJxejR2czhnQzB1VDI3ZE5vMUFtR0NfS0ZiVlBaSjZkUTg1VzBIcEt6RGhxLVZDN0lCMlFodFE2ZUNGSmY2NE5kZFBURUd1dWdXTkNLZTRaSkdWcHRqbzU2MVJCRWJ2SVU3QlBRSnItX2FIQXhiY3dudmpCdlJaazlpWU5Wa1Z0YktlbFFuRW5yQmotWEtPb0JyM1NwYXZ6M3RZUkZSaFRtMUxnR0RJUWhnUXRjeThlUjZn0gHDAUFVX3lxTFBUdlVCWGt6bmdncXhSeXFGcDZjYXVIc25YcFdVamQtbngxaTY4Mm1Ob1ZZZEJkdTF0TXplRGJzRTcyMmR0a2NKNTNGYjY5LTFKV2x4T0hFSXZwQ2VKZFMtUTgtUjhXN0FfY1EtT09rUnJ2Y0xoOGZES1hHUTNTTXVmOHFiaHROY1F5VHctUmNsancwdGhteU9neVdMdk9EWWZIUFROTUZVYkwtcU1XMmhJZV8wUW1NaE4zOWFBME40T2hiaw?oc=5",
      "publisherUrl": "https://nasional.sindonews.com",
      "source": "SINDOnews Nasional",
      "summary": "tak ingin warga terjebak pinjol kapolri akhirnya menyengsarakan sindonews nasional",
      "id": "a67da60f8af7eddd",
      "domain": "nasional.sindonews.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b9e09a8b293459bd",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Terjerat Pinjol hingga Diintimidasi, Kapolri Janji Tindak Tegas Pelaku - Aktual.com",
      "url": "https://news.google.com/rss/articles/CBMikwFBVV95cUxNdm14NnA0SmhmSTdkTENRampXaDBMUm5QZ3lGQVg3WXJLaEhjTFR4Um5ZcWNBWUQ2LTVWTkctbGczVmtJMlpWbXFKTWVnZ1Fta1gzV3NXUnQwVk5lei1NTWZxR1BhQXo0bUdFRzVjOXdDbXJ4d184dTNYOG52WExUNzdCbXVpSVRBbW15czJ0eUtfbGs?oc=5",
      "publisherUrl": "https://aktual.com",
      "source": "Aktual.com",
      "summary": "terjerat pinjol hingga diintimidasi kapolri janji tindak tegas pelaku aktual com",
      "id": "93cec1689bf8317b",
      "domain": "aktual.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 81.5,
        "label": "negative",
        "negativeWeight": 4.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-63718f0368583458",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-18",
      "title": "Tribit StormBox Micro 3 Diskon Jadi USD 49,98 di Amazon AS - beritakini.co.id",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNYVhZXzdPcGtoZlVSbXo1dVotU2JhUmpsV3QzeFVGUWhYSWlDYVlmUFJ5Y2hZRGliUkxMNjB1UWtVOGsxSVRJcUt2c1V0VjNOczJSNmg3LU8wR1loV1JITF9MNDl0cFBtXzU4dV9wVlkydUI4ZXI2NHJXUFJzaTA1RXBxU2pENDREVWJKYmpYUUViVTJTek5wdURydEfSAZgBQVVfeXFMUEg3Q2hvQTE5MlFtTk42RWJaTFEtQXlRaWxzeFEya3NXWDBCNjRidXV0NjZuMW5yX0RBRVVjT3dtS1RLTldSNEdFdlZ1UWh4WkZ0ZllmREViakdDWkRZSTJ5V013dS16aFE4SkpfVFB4TC1Pb29mZ3NPd25FcTVOdGNrRVNSQW95dmwyWHN0dDNJVkt3VUk2ODA?oc=5",
      "publisherUrl": "https://beritakini.co.id",
      "source": "beritakini.co.id",
      "summary": "tribit stormbox micro 3 diskon jadi usd 49 98 di amazon as beritakini co id",
      "id": "52b47f500855c07a",
      "domain": "beritakini.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3777ce7aa08d84cc",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Wacana Penutupan Industri Pindar Picu Polemik, Cermati Risikonya - Emitennews.com",
      "url": "https://news.google.com/rss/articles/CBMilgFBVV95cUxORlIxaVVUMzJVNzU0bkFuSnp1WGxPMVZrckR4eS16U1Z6QXh2R2RNZ0RCUGxlTWEwbXozTkpDeElyVmprYnhMV1FYRXhFdVp0Uk52SkhXRnJjZFVKR2Fma2xhSm9TOVV3T3JBZTRTUEhsOTJZT3ltX1dqaFdCVkNwRE5sQl9YaUdRaUVCcjlqamlVMnBjaUE?oc=5",
      "publisherUrl": "https://emitennews.com",
      "source": "Emitennews.com",
      "summary": "wacana penutupan industri pindar picu polemik cermati risikonya emitennews com",
      "id": "61c47217a2f4fec1",
      "domain": "emitennews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-300508ac76cccf95",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "Wakil Ketua DPR Apresiasi Kapolri Siap Lindungi Warga Diintimidasi Pinjol - detikNews",
      "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxPMmh6ZEdPVXZuODBQbHhua2QtVGFTVUhSemU0MjVRRnc3Y2xlbl9KbHpmdS1mU1V6ckpjQXFVQkthaThsazZaOXhtRU9iV05veWN0ZW5BazlXV1ZQRE9xOS1NbFhfS1RTcmd0b2dVQUhLOTNOVXVKc1BYV09nM29VYUxWa2JnUThicDFUT1RLZjhNMXhuOElBcG1mQmNxbEI4Tkt4QTdsaXdBM3ZXZkxNVmxWc9IBuAFBVV95cUxNTGpSSFJkNXM1bnFtZmY4a2JfU2dmc1JhblduNHJvZWlFclJ2V3hDbkREclZUUDhOWm84cDFsYnExc3RMZmdpWDRzYVpFUS1UcU1MM3lkN3I1NDVZRk1QdHBoOU5fb0NrbG9OTVhBb1JuZkx1d0NXcGlhcnh6Rk9nbENaVmg2SXJYUl9mWUc5UTlRaDFKMFFLeXY5RDBtNVRmVGZaNFRkS2hSTnhUa0kwME5BeXpnMFJY?oc=5",
      "publisherUrl": "https://news.detik.com",
      "source": "detikNews",
      "summary": "wakil ketua dpr apresiasi kapolri siap lindungi warga diintimidasi pinjol detiknews",
      "id": "3da52b377a6cebf8",
      "domain": "news.detik.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 2.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5e5eaa8f9d91904a",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-18",
      "title": "Warga Bekasi Tewas Tersetrum saat Pasang Pompa Air usai Banjir Surut - beritakini.co.id",
      "url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxPTm03eURqanZWU3h4X1QzaVdTc0YxVzN2dVlQaWF6ZUpTVV9LMXNneXpqbG9USVN5eHBpaUY4Rk92Tl9Ub0lDdThQWUozMEFRdVUtZ1dFMHF6TmxZdm1rSzFIblVSbXZTUWxYdU9BcmlwY0tRVldYTDFiYURCbmFkeVV1UUhLYkY1X0hQRkRVaUR6MklyRENfTXlyNFRuckxmOFFpaDlUVHZMX0VzSFVaRtIBrAFBVV95cUxOUU1tMHVKX2syT3FCdU1iT1EteTFFWkJaem9NbS1IWE8ySGJzemEtLVZVVm1aazZTOEN4NmZRTGRzREtybDF1VWhPaTJvWGtNNnVyaWEyZkh6bnYzSkR6RXowREtBaHRqalc4WVFkLWxGTHRkaS16MXlfQV9WUU5oVEZQS0E4QnJzdmV2VUNkQmwzTVZlQjBrRFBHZGNKandXZndCSEdDbDBKbTIw?oc=5",
      "publisherUrl": "https://www.beritakini.co.id",
      "source": "beritakini.co.id",
      "summary": "warga bekasi tewas tersetrum saat pasang pompa air usai banjir surut beritakini co id",
      "id": "4d3fc75924e22d14",
      "domain": "beritakini.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cdd68e8c9f7af134",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-18",
      "title": "[HOAKS] OJK Hapus Tagihan Nasabah Pinjol Gagal Bayar Mulai Desember 2026 - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMiyAFBVV95cUxPNFBRU1hnYWdWVlI3TlZzaTNfVjhwZEdsX0xXazRPNk5vM05uTU12STRfcWtTZnJvbnRRa1FCajlueENrUnEwbzN0T25nSWtKeWlXeGtQQ0VTaFRmdEowOUdkOUFOS1U2UFF0eFY1U29NUjE2ai1QRC1FNHhtYk5scnV4eF9lajdjQWtIQktOamN1VWFJdm5LbG5iSHk1aWNGZVhYblZDRE5vTWd5Z05MWFZrN282b1FwckNPd2VFenZ5bm51OS03eg?oc=5",
      "publisherUrl": "https://www.kompas.com",
      "source": "Kompas.com",
      "summary": "hoaks ojk hapus tagihan nasabah pinjol gagal bayar mulai desember 2026 kompas com",
      "id": "94f8081562af831c",
      "domain": "kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 64.7,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-22d0440a302f8e87",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-19",
      "title": "2 WNA China Pengelola Aplikasi Pinjol RP Cepat Diburu Polisi - Tribratanews",
      "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxQTVh0WFJaLV9UU0FMb3VZUTBSZlpiOWdwOW5ZV2U0Z050SjllcjlJbVF0S1BfbkJCSkhVX0g3eVdQM2pfU25UNUZlMlQ4Y1pzOEs1REI3eWN4ak5Sc0haN0RyUGZhQm1ySXNjaGtRQ1MtOEdweFI5UnoxTGR6M0pJT1lqYTNLX3JQNFVZbm40LXdaSkFJMkVnbmtBdGxrVHd4bS1R?oc=5",
      "publisherUrl": "https://tribratanews.polri.go.id",
      "source": "Tribratanews",
      "summary": "2 wna china pengelola aplikasi pinjol rp cepat diburu polisi tribratanews",
      "id": "7679e34aff2ed8bf",
      "domain": "tribratanews.polri.go.id",
      "sourceClass": "primary",
      "sourceFactor": 1.0,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2459278b08860dca",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-19",
      "title": "Marak Penipuan Pinjol, Kapolda Jateng: Lapor Kasus Penipuan Pinjol Bisa Lewat Website - Tribratanews",
      "url": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxOeEUtS1lVaEpFYk9VdTVjTFlONC1sa0thUkNjN2xDeTczdUphWEYwSEtoYW5ZbW5IREFLMFB2OUlfWThybEQ0TUhQcWZMNm15Qzd5MlB0cVpncW5qUkNEaDlBbUJIU19sQndQM3lDdkRSVWFtU3lFYkVIVTc1LUNBY3BVVWlpX18zcUpnYW50T1RQeXFWYlVxMDkxYXJ5cVBYcnMwNXVXSHhnWUNPbmJsMTFXU0owbEdHSWR2WGFHSlRoUQ?oc=5",
      "publisherUrl": "https://tribratanews.polri.go.id",
      "source": "Tribratanews",
      "summary": "marak penipuan pinjol kapolda jateng lapor kasus penipuan pinjol bisa lewat website tribratanews",
      "id": "05c5f475ca8f36d4",
      "domain": "tribratanews.polri.go.id",
      "sourceClass": "primary",
      "sourceFactor": 1.0,
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 2.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-24b8cb2705ad6c47",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-19",
      "title": "Pengaduan dan Konsultasi ke OJK Cirebon Naik 43%, Didominasi Soal Pinjol dan Paylater - Cirebon Bribin",
      "url": "https://news.google.com/rss/articles/CBMiigFBVV95cUxQTUVKX21odXkzMGxBaTl1NGlqeWlJdm94Q1FvZm40RE9SVm5SanV1d0NYRlFqQ1Y0VGRrOXhIM3pGWDUtT0NZYzY1X2hGanFKVFdEWTNDWW8yU3NYbVFmMkpDQ0d5OHR2NUtucVdIc3c4bGdFNHdha1ZiRTRmQ3pzRVZPTjduN3pRRGc?oc=5",
      "publisherUrl": "https://www.cirebonbribin.com",
      "source": "Cirebon Bribin",
      "summary": "pengaduan dan konsultasi ke ojk cirebon naik 43 didominasi soal pinjol dan paylater cirebon bribin",
      "id": "5252df5ffa7c1d6f",
      "domain": "cirebonbribin.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2012aa2186f19ded",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-19",
      "title": "Pindar Legal Terancam Ditutup, UMKM Berisiko Kembali Bergantung pada Rentenir - InvestorTrust",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxNR1dUQVNiOUtUNDBJTEU2X3VwbFdrNFFuZnAzOGxSazN0bVRGdlk1S085M3dOei02bmNaeTNnZ0E4T0xHdHFSMTRBRDR0MDBwM1lmTmdkdmpBY25QLUQyQTlDellSeGpmZEdpVzA4VHZDVElqeEQxRlZTT3RUQjZJMlNTNW1JRzR4LWZxQ1BUQmhiQVJxOEhsb2h5VDdWOEJsbTFaRkJSS1R0LVZLNm5fWDlFdzdFdS1rOWc?oc=5",
      "publisherUrl": "https://investortrust.id",
      "source": "InvestorTrust",
      "summary": "pindar legal terancam ditutup umkm berisiko kembali bergantung pada rentenir investortrust",
      "id": "e5f65300d4964bd8",
      "domain": "investortrust.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 69.6,
        "label": "negative",
        "negativeWeight": 3.3,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-83a8ee24fcdc688c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-19",
      "title": "Pohon Tumbang Timpa Bus Transjakarta Rute 6U di Melawai, Sopir Selamat - beritakini.co.id",
      "url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxNTEJLd0lEVUtySmdHUktEdU91czZoUHRLUFJpb28yUVRCblc4MFg3VWZFZWFHN1RDcDhXQlhHRWZFcmYtb0gyYVpxMVM1d3BfbGlnV1dNMV90X0lYWUdlZHJjZWNLT3Z3UFM3LVA5WGNGanp5a1YzUWpKRUdpcmFmV2hzemQ0VWU2X21sWGYyUEFyQ1BUZ1JpSTd3RUJkZzFHNGlhdC1UeFVSaFhR0gGoAUFVX3lxTE5wamJGRXdWRkxzZGc4eWV5V2lab2t0YVNEak5RSzFLeTgtdkRRQ1hrU1N3Qnh6MGczLVhSb1NTTi1YT1lJTEdQZHNRYzNuU0xZa2wtcXBfZjVsN19BeHVZbXFTallFdE9nd1pNRk9rZUhVV0VXOXFfb2FnNlM4Yk9zWEZmYm9faVVrV19sblZIUkpsQmVjY3RVUGdmcjNzSzFzMXJBRlpzbg?oc=5",
      "publisherUrl": "https://beritakini.co.id",
      "source": "beritakini.co.id",
      "summary": "pohon tumbang timpa bus transjakarta rute 6u di melawai sopir selamat beritakini co id",
      "id": "f8823eecdc1d820b",
      "domain": "beritakini.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-85d08d7b5779016e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-19",
      "title": "Tahun 2026 OJK Cirebon Layani 2.827 Konsultasi, Paling Banyak Soal Pindar - Media Cirebon",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxNMFl2R2JKUV9kZmJ0UjBzdGNVUm5pMm9WUVpJZXA2TllLZDl3Yk9OcDhGLTVRZDFWVWxSS2RlOG1NdjlsVFZhU2gtazVBNUk0QV9EaElhLUFwTkF1S1Q2VFJuMDM1c2xHVGktQXNmMG8zNUF1TTROMUxybmVSN2s4Mm52Q1lVcjRKUmhIekFlZFY1eHliR2tUYlVXTnZ6dw?oc=5",
      "publisherUrl": "https://mediacirebon.id",
      "source": "Media Cirebon",
      "summary": "tahun 2026 ojk cirebon layani 2 827 konsultasi paling banyak soal pindar media cirebon",
      "id": "0df0cfb11fadd30c",
      "domain": "mediacirebon.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-90b9af2f172b9437",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-19",
      "title": "Tetap Stylish Pakai Trans Fashion Indonesia, Hemat via Allo PayLater",
      "url": "https://www.cnnindonesia.com/ekonomi/20261219124120-625-1440825/tetap-stylish-pakai-trans-fashion-indonesia-hemat-via-allo-paylater",
      "publisherUrl": "https://www.cnnindonesia.com/ekonomi/rss",
      "source": "CNN Indonesia Ekonomi",
      "sourceClass": "established_media",
      "summary": "allo bank menghadirkan program promo reguler dengan potongan harga sebesar 20 persen setiap hari di gerai gerai naungan trans fashion indonesia",
      "id": "c2e6f6257d3a13dc",
      "domain": "cnnindonesia.com",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-86dd69b947c341c9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-19",
      "title": "[HOAKS] Link Daftar Program Pemutihan Utang Pinjol - Tribratanews",
      "url": "https://news.google.com/rss/articles/CBMikwFBVV95cUxQRFpXaFA1Rk90LU1BQldWTmQzc1Q3b2dxbjlRQzE5WGZCSWllaWd0QWFhSERZVVVFelVLRkFESTZMT0VMd0JIQlZBWG14OFFlVE1RZ0dLODBvbzBOc0VWYlN6SDRJSkVUdHd2Z1hoWmN3SHlDSnZxS1hjd2E4MHByMGFmM2llSU5JOFgyakp4Sk5LQWs?oc=5",
      "publisherUrl": "https://tribratanews.polri.go.id",
      "source": "Tribratanews",
      "summary": "hoaks link daftar program pemutihan utang pinjol tribratanews",
      "id": "f7f9028d7796a423",
      "domain": "tribratanews.polri.go.id",
      "sourceClass": "primary",
      "sourceFactor": 1.0,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a9ca45bf3d95f59a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-19",
      "title": "[HOAKS] Link Hapus Utang Pinjol dari OJK - Tribratanews",
      "url": "https://news.google.com/rss/articles/CBMihgFBVV95cUxOdjZ1UWFQNlJMbzZSOWhNWEwyMk42bVZnWjZLTFlGNmlLaTFDazZSYmd4eXpfOURmdi1oMUFjSmV6V3hibk5pOUFYNHdxRmVObElQdEZvTWR4N0R2aEU2RVZkSkltbVJnZHNVd3J1dG5INjBndWViU09PN0NpZVdGTTlmNS1SUQ?oc=5",
      "publisherUrl": "https://tribratanews.polri.go.id",
      "source": "Tribratanews",
      "summary": "hoaks link hapus utang pinjol dari ojk tribratanews",
      "id": "72a21e92cdcd48c0",
      "domain": "tribratanews.polri.go.id",
      "sourceClass": "primary",
      "sourceFactor": 1.0,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-bc35672472281fc5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-20",
      "title": "Ada Konten Vulgar, Negara Ini Cekal Penjualan GTA 6 - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxNdnJNR25JaDhqSk9ZY2E2R2NoaFlNWU9lSnVqSUhmWnlLSDVkc2FTdjJZOTdLX0R0SmdKaUlZODVYX1A1NUs3REQ0enpZV1c1M2U0bVRGaUlZcUdvaUZ3NkE2VnlPYVVoVzBTR0pnSE1TM1NETU5ab0RFZnpOQk9QYWgtZ0otbUV6Vmlyb0ZQRHEwdWFyWlk4Sm5BSzBINUVmcW9qaEpycXlFSWdnM0Yw?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "ada konten vulgar negara ini cekal penjualan gta 6 cnbc indonesia",
      "id": "f800bb8c9a4a65ea",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a2d8d826191f0294",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-20",
      "title": "Ahli Sosiolog Sebut Fenomena Pinjol Bikin Masyarakat Alami Tekanan Sosial - Tribratanews",
      "url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxNcGZCMnVIQnZPbHNHbURKQXNGTjN5Q0VOSUNUWlBiYkk2SFNyS2VNNHhHX01jZFRRZjY1dG11N3RPcS1ncTRBQ3hJUmpDR3RQRElJZUJvd3VhREY5WnVzeUdmZmQ0RXRYMzlRQUs0WlZLUWNGYnpWWDdIem9xV245MGpILXNjcGxMbGtBd1JHTTBJd3hxalZaN2xVX09DMGZZMGI2UEhIV1d6OV9mQ1owcEQySGY?oc=5",
      "publisherUrl": "https://tribratanews.polri.go.id",
      "source": "Tribratanews",
      "summary": "ahli sosiolog sebut fenomena pinjol bikin masyarakat alami tekanan sosial tribratanews",
      "id": "24ae07b9c84156fd",
      "domain": "tribratanews.polri.go.id",
      "sourceClass": "primary",
      "sourceFactor": 1.0,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-fc40e0875283e196",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-20",
      "title": "BTN Ungkap Hampir Separuh Pengajuan KPR Subsidi Gugur karena Catatan SLIK Pinjol - republika.co.id",
      "url": "https://news.google.com/rss/articles/CBMiyAFBVV95cUxNYnhxVEJPWG9QWXB4S0EtT3ZpUnhWcGs5SUNONUtHY295RUpIZnlMX3RlbDRnY1l3d1U5ZkhMSklPN2lFN180SkRmUWNFT2NybkhrS0VoNUVLcU53ZFROR0l4eVpQd3pQV2xLWl9IajZYT0FBakJtYlJ6LVZwZTZNeWFPbFV5NHhWNGpKQmlzNmF6VE1Vcm1wSktPTXJhblBIOEhpSU14bGpKaVMzZHFTVlZad2RlQmt6R29tcTdDbGs5M2U0c0dYVg?oc=5",
      "publisherUrl": "https://ekonomi.republika.co.id",
      "source": "republika.co.id",
      "summary": "btn ungkap hampir separuh pengajuan kpr subsidi gugur karena catatan slik pinjol republika co id",
      "id": "8483da6695a9311c",
      "domain": "ekonomi.republika.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-fd01e7618ce0719a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-20",
      "title": "BTN Ungkap Tunggakan Pinjol Hambat Pengajuan KPR - CentralBatam",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1zeUw3eVdEMl95OWozcWdtNDdVSE4xem5GWE1yYl83c3VnZUc0dFMxRENwaTBlYUNzcjZwQTFXZk1IRFVyZUNvb3BkNHJjM1hqR2dsandTUUM2MGdkSG1EeWh5MDR4ZklBWktoWW53?oc=5",
      "publisherUrl": "https://centralbatam.co.id",
      "source": "CentralBatam",
      "summary": "btn ungkap tunggakan pinjol hambat pengajuan kpr centralbatam",
      "id": "a0efdd337e2c0844",
      "domain": "centralbatam.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0142f9977165755c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-20",
      "title": "Bareskrim Polri Pastikan WNA Aktor Teror Pinjol Ilegal Akan Diadili di Indonesia - Tribratanews",
      "url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxOaWExcjU0dy16Mk4xbkVUR3RzVW1EcUhXSTlDczFJcmQyZUY4dU1vem1YcndOdXBTaFlpMEpJNmdOOTEtLTdWRjgwM0JLSV9xRktQekVoQXVKVmk1dFJNVTNJYUdtVG5KVHRZek1JS3JjSkpNejgxY1pZSEt5dy1lcDlCZ3hxN25CT3ZieU9PUXVYemlIQU1FTXB4Vk9ZSVE2ZlFOSnZIS3R5UnlZdko3aXNWS0tpWWllTHFhUW13?oc=5",
      "publisherUrl": "https://tribratanews.polri.go.id",
      "source": "Tribratanews",
      "summary": "bareskrim polri pastikan wna aktor teror pinjol ilegal akan diadili di indonesia tribratanews",
      "id": "3d661c37c684910b",
      "domain": "tribratanews.polri.go.id",
      "sourceClass": "primary",
      "sourceFactor": 1.0,
      "sentiment": {
        "risk": 78.0,
        "label": "negative",
        "negativeWeight": 4.5,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-689539b769b563e1",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-20",
      "title": "Enji Baskoro Jadi Tersangka Senjata Api Ilegal, Polisi Sita 133 Butir Peluru - rajamedia.co - Howl.link",
      "url": "https://news.google.com/rss/articles/CBMiO0FVX3lxTE82TXUtWUswWjlvdkJQS21pRExtQnd4UnpKVWFtRGVPclY1M09tcHB3U2E3RXdIYjZkYjI0?oc=5",
      "publisherUrl": "https://t.co",
      "source": "Howl.link",
      "summary": "enji baskoro jadi tersangka senjata api ilegal polisi sita 133 butir peluru rajamedia co howl link",
      "id": "4f96ccc5af7a64fa",
      "domain": "t.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-57b555d557f0c99c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-20",
      "title": "Jangan Hanya Sasar Debt Collector! DPR Minta Polisi Usut Perusahaan di Balik Pinjol Bermasalah - rmbanten.com",
      "url": "https://news.google.com/rss/articles/CBMitwFBVV95cUxNZVBYbF92SWxiS2YzU2twN1d0bGhoaG5kZmZkTTBSM3NSU2ZGMml4cEVvN1ZkanNfZHprUkFtRnFuZndORy1CandGM2FkTWhSYzBHX3JnQk1LVTJhcHp5YU1PM0NodkpFM3d4bXJ1N1dzY09iQXFESGZLOExnMFNXN0wxTmZFTmhiYmo1T1ZTX0tyRTFpc29kT1d0S3dXSnlrTEVod3Z2dmtuZi1QZUlCamZWTHFMYjA?oc=5",
      "publisherUrl": "https://rmbanten.com",
      "source": "rmbanten.com",
      "summary": "jangan hanya sasar debt collector dpr minta polisi usut perusahaan di balik pinjol bermasalah rmbanten com",
      "id": "3b58fb343408993a",
      "domain": "rmbanten.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 75.2,
        "label": "negative",
        "negativeWeight": 3.6,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-99ca8a022fea11da",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-20",
      "title": "Kaki Tangan Pinjol Disikat, Bosnya Kebal? DPR Desak Polisi Bongkar Dalang Intimidasi AI - BukaMata.Co",
      "url": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxNb2hsS2FIUV9yYlk1dVo4VWlYTkdtVF8ycVIyUWdjRWcwbzdsTGxQSFZQVDc4YTZEOThBeFM5QXdjaWROMk5pcjFMM0xzd2MxOUlVV2tWQlljT0JsRFpFR2hvbm1MWEhjdnJsRktpZnFUWDFYenVqU0dLTXBBSkUwb2Rhak5fVHFLeGEtZWxNNGZNWWlNR1ljUDUtTDdMcTFwSElpQ2R0T3NnWWFKeER1Z3prUWw0ZnhRa3U3aXl0UjJnZw?oc=5",
      "publisherUrl": "https://bukamata.co",
      "source": "BukaMata.Co",
      "summary": "kaki tangan pinjol disikat bosnya kebal dpr desak polisi bongkar dalang intimidasi ai bukamata co",
      "id": "503d47eb32c87580",
      "domain": "bukamata.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 2.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7c3334750dd7ed6e",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-20",
      "title": "Kapolri Suyudi Ario Seto Minta Korban Teror DC Pinjol Segera Lapor Polisi - Melintas - Melintas",
      "url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxOVXZJOVlrRlpCblcyeGsyd0VLVE8tTVdncHBYaXVpdDYzNkpuZGJDVzF1QlRwNkM4RHRWTzF4NHhMaTlCMENRcnQ3S1lRTEVsT0ZMY3lmeTdJbXpaODFWdTU1bzFSSTk1TDk1dmgwQnkzYi1vVnNLV3dtYXpkdDRlU3k5UzZvTzNXMTMzdmJWcWhoYUZVbFRsaFhUdk5IQTNKNWRpZkF1cTk4b3JBN2ZOUWNB0gG3AUFVX3lxTE90b3NRVEdBdEtuZ1BWV2RMZmhsMFNENmY4R0hfd1RQN0Jvc2RxWGtCS25UQVhuMUhrUXlCekNrVnJIbUlZSnR5OXVyX2NHWjV2MWNtd3JsN3JwOW5tQXFlanhBMnI1VGZSRXgzU0RCQmZmZnZXSXVTbWo0blpFVFpLVzB1V29wdFQ1aHFhNm5XQ3UxSnhvd2d4TnNGNGNjZ1dhTW9LVWZPSzJ1ZlBvR3NtY0hVeDZtWQ?oc=5",
      "publisherUrl": "https://www.melintas.id",
      "source": "Melintas",
      "summary": "kapolri suyudi ario seto minta korban teror dc pinjol segera lapor polisi melintas melintas",
      "id": "b4c4cdef30acffe8",
      "domain": "melintas.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 79.4,
        "label": "negative",
        "negativeWeight": 4.2,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8d5d8ba650867d6d",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-20",
      "title": "Kebutuhan Dapur Dibayar Pakai Paylater, Keuangan Rumah Tangga Mulai 'Sesak Nafas' - Inilah.com",
      "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxOOXNVMGg2dkJnU0E0Q0cwZG9JZ1ZPX3k0VFNNcGUwQVBtWEJXNWFabWtkbGxqbk94LUNuYktfUmJ0SlB2THBTdmNfMmszMHB5ZkRfaUNJTDAwN3BWZWNCM0dDbE52WjdfdUw5bC1OWW14a1did05zZTdadTlfWVVZcmFrSTJtLXpGX0NmSEdXMHVrMXZ0cGhxVElCSHYtRjgxTVl3?oc=5",
      "publisherUrl": "https://www.inilah.com",
      "source": "Inilah.com",
      "summary": "kebutuhan dapur dibayar pakai paylater keuangan rumah tangga mulai sesak nafas inilah com",
      "id": "780fe6a33b40a308",
      "domain": "inilah.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d7f5ba34c15e22b6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-20",
      "title": "Konsultan Keuangan Menjamur di Tengah Gelombang Gagal Bayar dan Teror Penagihan - Integritas News",
      "url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxQRjFyenh6M1pQOEVUZTZ6R0FKc1pJYktrLVpjaGxCODM1MG9FelR1UWVJMUdVOTdnc3BhRlRaZ0l4cTZ2cHlWVXRRWkdxdkI2WnUwZWFaWjRhTS1MYTVSV3hwWm5nZ3M0emNCREMwcmVOdEhWTWo3M0xpazB6WmU2TXFsdjFyanVGQmZnNkducWEtQkJXbWlKLVhVSjZ2QTQyQkN4ejg0RFQ4b2s?oc=5",
      "publisherUrl": "https://integritasnews.com",
      "source": "Integritas News",
      "summary": "konsultan keuangan menjamur di tengah gelombang gagal bayar dan teror penagihan integritas news",
      "id": "503429853be33bce",
      "domain": "integritasnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 89.2,
        "label": "negative",
        "negativeWeight": 5.6,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e580ed0e322f5c87",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-20",
      "title": "Penagihan Pinjol Pakai AI? DPR Minta Polisi Telusuri Pidana Korporasi - daulat.co - daulat.co",
      "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxQajBDOVlsTkd1S25IQ1JoUWNEX3owUWNpU0pfNVFKN3RHbkJua1Y4OFRYUTY0ODNZZG5ibmZ3MF9pNmd3ZzkxZmVyRFNhcDI2dDQwSmw3aW13Z3VvZ2VGcDhrMFZRaW9aWXRVU3RnU2wyYzZyb3ZJbVRIMmo4SkMxMzBxazdKaHZ0UWMxT18xLVp5ejVzOUp0WFpuRElsZGxocG1UTklhTnZaNzBuZjFF0gG0AUFVX3lxTE5UaDQ4ZndkcjZDeGMtZGJsdDljM2tjQVotQXZMWlBOUktVUkJCZUtFcGxvTU5hSjhvbGZSMUxNS2xnNUp5Q1U5RFhhSXpuVjZXZTgtY3U4Z3l6WS1vdXJLR2tvM180Q2JrQzhYUUpSakV4NkJpQTFQUTFVd2tSNlRqQ3N2MHVlZFN1ZjJDVnZ1Wm1QVmY0cnBFWVlBNWphYjNHZG9oWjVnVk5FUDk2RHRiUE16Sw?oc=5",
      "publisherUrl": "https://www.daulat.co",
      "source": "daulat.co",
      "summary": "penagihan pinjol pakai ai dpr minta polisi telusuri pidana korporasi daulat co daulat co",
      "id": "bde50680e0ea799d",
      "domain": "daulat.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-114f5c2f9b2b7b68",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-20",
      "title": "Penutupan Pinjol Dinilai Dorong Masyarakat ke Rentenir Ilegal - www.suaralandak.co.id",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE5xZzFPamVDQ2NUdkdpbEE5N1lkNmFmUndtTUt6amNraTR5SlNKZFA0a1VaTEpwblFpX0NjZ0VnWEJvQ1dhSjgxRnVPTHZoWFhGeVVYUEsySDFxQkVxaEpFVDlWTUR4RHhJR1VCLUExYw?oc=5",
      "publisherUrl": "https://www.suaralandak.co.id",
      "source": "www.suaralandak.co.id",
      "summary": "penutupan pinjol dinilai dorong masyarakat ke rentenir ilegal www suaralandak co id",
      "id": "8797c5a40259232e",
      "domain": "suaralandak.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-637f77f991dc37aa",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-20",
      "title": "Polda Metro Jaya Bongkar Kasus Pinjol Ilegal dan 11 Orang Jadi Tersangka - Tribratanews",
      "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxOSXJrZkNpQWtCRGNIeS11ck5uX0FtRElvaHpheGl6eXAyUDlVcnAzMHFjaDRoazlEWnFBa1pZT0JNRUVFcllRbXFtSTdzdWx1WGl4bnozdTNPcXk4bXNrTjdfTnp1Qm1mRmxQVFc1R013MjY2R0QyVHdLamlneGJraHd2SzdsNzFrZW8xUnpNTlhNaUJid2pNM20wdUpqdFZnZHEtanVabzlIV3AtRDZHN2lydw?oc=5",
      "publisherUrl": "https://tribratanews.polri.go.id",
      "source": "Tribratanews",
      "summary": "polda metro jaya bongkar kasus pinjol ilegal dan 11 orang jadi tersangka tribratanews",
      "id": "1b489f573c68a850",
      "domain": "tribratanews.polri.go.id",
      "sourceClass": "primary",
      "sourceFactor": 1.0,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-21d2313152e87132",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-20",
      "title": "Satgas PASTI OJK Tutup Aktivitas 915 Investasi dan Pinjaman Online Ilegal - Tribratanews",
      "url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxPQW13Uk9RaVZfOWFQYUdkNnBqQXZ6WTJZNWdLUUxVWUdxY1p6RER3NVFDR1ZJWHNuZWtPYXAzbXduZ1pLQk5vaW1acGh4NkJIa2lhd2RSU0N4M1MzX0RRYUpUYVcxdDZRaURLdjUybUV2TUl3TkV3RnZublV0Y1FnMzI5blRpRTRTaTd2aFl6bGljOVFHRndqdnJDb29zRWl4Qm9KMEs1Wl85TlBSMXQ5azljYWM?oc=5",
      "publisherUrl": "https://tribratanews.polri.go.id",
      "source": "Tribratanews",
      "summary": "satgas pasti ojk tutup aktivitas 915 investasi dan pinjaman online ilegal tribratanews",
      "id": "42f2b8a668764fa7",
      "domain": "tribratanews.polri.go.id",
      "sourceClass": "primary",
      "sourceFactor": 1.0,
      "sentiment": {
        "risk": 54.9,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 1.3,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-86b1018932ff1b12",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-20",
      "title": "Unloading 13 Illegal Online Loans (Pinjol), Indonesian National Police Set 57 People as Suspects - Tribratanews",
      "url": "https://news.google.com/rss/articles/CBMizwFBVV95cUxNNGZBQVFkUHRNQ04xcTlaSncwRk03OUF3clhodXc3Q0xvdG5fTmdoQW12eFpWeHdNNS1EalFvWXczbjYybFRqMjV0Wk1qeV9SXy03c3VROTRyRXlDTTFuN2xZOUFUY0pudi1mdWJHZnVxQWEwOHZFSkF1bWg2WlJZcGV5OHhGR1I2eXloRlJILVhwVGE2VEJhLVFRb1FRVG9mS21oTW1oT2RTd3BsUURCSmhmbS1YQU5MYVM4a2R3dGRNS2VETmxpNi0yYm5sYjg?oc=5",
      "publisherUrl": "https://tribratanews.polri.go.id",
      "source": "Tribratanews",
      "summary": "unloading 13 illegal online loans pinjol indonesian national police set 57 people as suspects tribratanews",
      "id": "0bf41987cd90d963",
      "domain": "tribratanews.polri.go.id",
      "sourceClass": "primary",
      "sourceFactor": 1.0,
      "sentiment": {
        "risk": 46.5,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c2e7a529c84871b3",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-21",
      "title": "DPR Wacanakan Tutup Pindar, OJK Ungkap Pembiayaan Tembus Rp 106 Triliun - TradingView",
      "url": "https://news.google.com/rss/articles/CBMiZkFVX3lxTE52UVN1TGdsRkxCYVR4WUx3aUluUXc5VEZncHpCX3JhSm4wNzhzNUYzRWRQNVdFRy1ZX0d2VUdNUjJIeVdvYk5vdXJQTnlNUnNNQVpxTWdwcFotYW5Wb0ZuV0VWZEw4UQ?oc=5",
      "publisherUrl": "https://es.tradingview.com",
      "source": "TradingView",
      "summary": "dpr wacanakan tutup pindar ojk ungkap pembiayaan tembus rp 106 triliun tradingview",
      "id": "404b2190e4460fdb",
      "domain": "es.tradingview.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c2ea6aba5bf2674d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-21",
      "title": "DPR Wacanakan Tutup Pindar, OJK Ungkap Pembiayaan Tembus Rp 106 Triliun - kontan.co.id",
      "url": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxOQlYyYW5SS0t3NmNxcVlCd3V1VEJWTnM5VHNKMFNRWmM2UnN5emJ5ZnVBelJwUGVCQXVGRjB1NVdvLURTbXRSTWJZUUZtWVFtZlhZRW83UFNGejAwYjNEMjVic2tYRTdxb2JBVG9EcTBtZWhIWnNwNkI2dUVoT2lRaDdDRjI1eXFXSFl6ZEoySE96WXFTQWxGV0RvNGlZNVNaaTI3NE5xQU3SAaIBQVVfeXFMT1R0VHN6YmZmcjlkYnpjV3N3clF6ekFoYWVpVTBsU3ZRdFhuZV9kcTRQMWt0cFlNUEh1U0hoaUs4Y1d1Yk1hM2kydDNud3dPTDBzNGhPby1YUXNMRTJXanItRDF2cEtUSzRIMkFTYnI2ZE1fdmNBVWRFY1ktMktjMUZJRF9nWG9RalpUaFFUTmlZNDdBZWRVZVRDNlRMVTNQZXJR?oc=5",
      "publisherUrl": "https://keuangan.kontan.co.id",
      "source": "kontan.co.id",
      "summary": "dpr wacanakan tutup pindar ojk ungkap pembiayaan tembus rp 106 triliun kontan co id",
      "id": "3a0a6f711c147de6",
      "domain": "keuangan.kontan.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c2ea6aba5bf2674d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-21",
      "title": "Empat Cara Cek Pinjol Legal atau Ilegal - Tribratanews",
      "url": "https://news.google.com/rss/articles/CBMihwFBVV95cUxQMFJoZjVfN1NaWEcyVWZJcElQakYwY2hWbXpDVjlfZmJKUF9EMExXVm40TnFGSmlRd2x1MHZYSU1VbUUtTVN1OG1SWnZ6d3duMlhqZUZuS0o1WlJCMUVvWHN2OGpJZ2lTLWtuLUtIM0dMamM0QlNEV29iMllQa3JvWk1VNlRmUUU?oc=5",
      "publisherUrl": "https://tribratanews.polri.go.id",
      "source": "Tribratanews",
      "summary": "empat cara cek pinjol legal atau ilegal tribratanews",
      "id": "d7add313c88e7d8f",
      "domain": "tribratanews.polri.go.id",
      "sourceClass": "primary",
      "sourceFactor": 1.0,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0064f86aabf49280",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-21",
      "title": "Kredit Macet Pindar Meningkat, 18 Platform Catat TWP90 di Atas 5% - InvestorTrust",
      "url": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxObGRmQnp6WlBOUG54S25LZDE0RmNiV1luYTRaY2Z0SW1iOFloX0hiVWp1N1pMSXlvV3A4MWVGUkFNRVRYX1NMdkd3cVJJSFYwTDdJQUVDdjBQQVo5YVc1SURJOUo4b1hCLUhHNUtiemx0T2VUamlWR3ZuQ2pYVzlFODAwTHpxdFdMSGRfVUVjUld2TWlUWmdZSWtPdWtGOEFBVk1QeTJkNUU?oc=5",
      "publisherUrl": "https://investortrust.id",
      "source": "InvestorTrust",
      "summary": "kredit macet pindar meningkat 18 platform catat twp90 di atas 5 investortrust",
      "id": "2a0d92d61444d5b3",
      "domain": "investortrust.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 66.1,
        "label": "mixed",
        "negativeWeight": 2.3,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-04cae7060af4ba30",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-21",
      "title": "Laba Pindar Masih Tertekan, OJK Ungkap Prospek Industri pada 2027 - InvestorTrust",
      "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxQWFhYS0ExcVhFLTJEVU9jRjhDeHh4Y1RZYW03cmQyUWtMUm5jd1F6SVJJNFdRZXBDRkNwbkRSbEw4NG1jQ0VncXBaWGVjdlRvZUV2bDlHUllKUzBOcWwyM3FrbnozM0xleUMzRWdKak9yc1dXcEYtZlVKSVM1MWNpTF9ObEtTd3c3UDZsN3JMX2VHa1hHdXZDWXlNcEtmVGNUX0RTdFpRN1lNUQ?oc=5",
      "publisherUrl": "https://investortrust.id",
      "source": "InvestorTrust",
      "summary": "laba pindar masih tertekan ojk ungkap prospek industri pada 2027 investortrust",
      "id": "46de3ec253e65a7e",
      "domain": "investortrust.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d0becfd16049f1a1",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "date": "2026-12-21",
      "title": "OJK Buka-bukaan Soal Pendanaan Pindar di Tengah Tekanan BI Rate dan Rupiah - InvestorTrust",
      "url": "https://news.google.com/rss/articles/CBMitwFBVV95cUxONTVmUFE3YnMzQm1XZ3dJeVVyZlVzVVRseVowWGxvVHhNbDl6U0wtYllyTmdMRmh5MTN2RnFOc1g3cHlkaXp0TDJQSmh3bFhva19RX0NqUlhEM3ZsbUlDMFFfNXZBMHNRYVVSS2pKZ2FHV3huTUoxVVlqQU9QNHVxNWVhQXMzZ0YxbmpULTlLY1ZfUmpEVl9IeXFEMVBiYXhIYmszYUNfcS1jb2V6WkR2eUNJV0pkQ1E?oc=5",
      "publisherUrl": "https://investortrust.id",
      "source": "InvestorTrust",
      "summary": "ojk buka bukaan soal pendanaan pindar di tengah tekanan bi rate dan rupiah investortrust",
      "id": "128a57365c2a9347",
      "domain": "investortrust.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-47a0e5fe27aaa551",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-21",
      "title": "Oknum Guru SD di Manyar Sabrangan Pakai Identitas Wali Murid untuk Pinjol - memorandum.disway.id - Memorandum.co.id",
      "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxOYlJCSmVFdElENUoyRG9oS1J6ZEE1cXZGUko3b215bGI3Vy1ES0d1M2VOREEzRDdJYi1hYlVVUjdmcFNYN3M5aks3OEU4SGhnTDFyejhlWjMxMGxwNFZTcHBjYTl6NnZDVy1jQlljbU9leEFVVk5uMHNtLVcxT2F2ajU4bHplVmFzTWNSMWJBdEQ1akJuQllNLWE1a2YxbjgtN1BkbGl0OXltaWp2YXZPWUZFRdIBswFBVV95cUxOYlJCSmVFdElENUoyRG9oS1J6ZEE1cXZGUko3b215bGI3Vy1ES0d1M2VOREEzRDdJYi1hYlVVUjdmcFNYN3M5aks3OEU4SGhnTDFyejhlWjMxMGxwNFZTcHBjYTl6NnZDVy1jQlljbU9leEFVVk5uMHNtLVcxT2F2ajU4bHplVmFzTWNSMWJBdEQ1akJuQllNLWE1a2YxbjgtN1BkbGl0OXltaWp2YXZPWUZFRQ?oc=5",
      "publisherUrl": "https://memorandum.disway.id",
      "source": "Memorandum.co.id",
      "summary": "oknum guru sd di manyar sabrangan pakai identitas wali murid untuk pinjol memorandum disway id memorandum co id",
      "id": "2b8f0c36e3de6da2",
      "domain": "memorandum.disway.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-083356d9c2f2bac7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-21",
      "title": "Pindar Ditutup Akan Berdampak, Reposisi Menjadi Jalan Terbaik - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMivAFBVV95cUxQTEZTbEdFdklMT2RZc0NRaUhIbHp6Q3ZDYkl2eC1SYzYwM2lIR3IyYTJfcU16aEk1ejlQQVM3VUlkRmhRUWtjY0JxS1Rzdy05OF8tQjloeHJ5dTUyeUxqZUZxbzZoakRXUjRMbDZLdU5kOFVrSzNNMjRhVEZMU0xfVTNxYUZ3VG1Xc3E3Q29LdWg1aWNqU2pqb24yUWpfWHR2dHc4Zk14T1Z1UkN0c1ctb3ZLWVM3VXpDZms0Mw?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "pindar ditutup akan berdampak reposisi menjadi jalan terbaik cnbc indonesia",
      "id": "8543d98b7cded7c7",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-bca4e576f509da2e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-21",
      "title": "Pinjol Gunakan AI Sebar Data dan Edit Foto Korban, Abdullah: Ini Sudah Kejahatan Korporasi - Mediakarya.id",
      "url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxNelgxQ0w1eHprdVFMb080MjVNR0ZEUnhLN1ZlZUR1Y0ZNVkRtbG9hS3ZtYjJLbmhsOHM0N2tMa0xfMzVSYmM3aHpsdGYtS3NFcndkdE50X0VKWWhabUFsRzVqaXBHTU5kZE52bDRMQkt4aXJBLTVvZlRNV0hWM1ZIQm4zUjctZUJvUG5aNnN6VTdPWUFzeWF6czVZODhKeVJxNkc2dXNHWWVNamM2YklIVTJKcEZlZw?oc=5",
      "publisherUrl": "https://www.mediakarya.id",
      "source": "Mediakarya.id",
      "summary": "pinjol gunakan ai sebar data dan edit foto korban abdullah ini sudah kejahatan korporasi mediakarya id",
      "id": "2f22a9975dd85ec3",
      "domain": "mediakarya.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 81.5,
        "label": "negative",
        "negativeWeight": 4.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f575c5813ba96083",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-21",
      "title": "Polda Jabar dan DIY Gerebek Kantor Pinjol Ilegal di Sleman - Tribratanews",
      "url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxQM0d4V1FBaE9FaFRSblBUS2t2OW5RSjBwNHNTdlY4RDZSdWJpLW9TOFhCbXNEM1RJQTF2S21yY3dsVGhOOG9hRG1jVEJibDBVeWVURXNPWDJENzhRZjFoZHBJUkt1UzBGbkVnUG52eEhaQUdtZDgtTjBwNVA3c2hQT2hzeVFoUTdNTFJwZURRNkI3djBHRmRXUlBsd0wzUUV3?oc=5",
      "publisherUrl": "https://tribratanews.polri.go.id",
      "source": "Tribratanews",
      "summary": "polda jabar dan diy gerebek kantor pinjol ilegal di sleman tribratanews",
      "id": "109bed27fe9e4671",
      "domain": "tribratanews.polri.go.id",
      "sourceClass": "primary",
      "sourceFactor": 1.0,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a84891a98cdf7a02",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-21",
      "title": "Ruben Onsu Dikabarkan Terlilit Pinjol Rp180 Juta, Rumah Didatangi Debt Collector - SINDOnews Lifestyle",
      "url": "https://news.google.com/rss/articles/CBMi1gFBVV95cUxOX1lwQkNnZlhHUkRWZ0t3ZnJfZjFVaDlnSlVrUDh6VGpSMkowQ0c2aE4zaV9xdzc2UVNTSDBSMzVsUWVSVDhxbWs3ZF95RGMzZlRHR19uZUsxLTBxcHhicERoVm9GNEZ0ckp5N0xPYk1IX2NFTXFwaDE4LXloUlpPQU1wa2E4VE5CeWJXSldjR01HWkJzeU8tclFibnFQazI3SzVscERPbjhWMlVCcHhDV2dFVllnVzEzckdhRi1LQkNSbHZFU3duZml5XzlmZkdzcmhDZUVB0gHbAUFVX3lxTFBJeVIzTjVWbVktcU5CcE9DcTMwN2kzSUVlNmlFb19rcHg3bHdtZkVBNURNcktkYTh6Um54VmdKV3hERUJkRTl6TDk3TWY4Q0R3SXlLQ0FpUzdhSFR2UzNmcXk1NkFjdUFjcXZ1eW1IbXc3Q2s5cUlsVDV2Y0tkM1hXLWhLcHRPdjIyZTEwZ1FDT01wdUxYVWhjREJjUTJ0MEtnVHRoTVdRV2dwNmM5VTV5ZEJqOFhFVDhURXExSzB6Y2xPVWFtY2dQWVZhSXpyek1ob3hZNTBQU0RrZw?oc=5",
      "publisherUrl": "https://lifestyle.sindonews.com",
      "source": "SINDOnews Lifestyle",
      "summary": "ruben onsu dikabarkan terlilit pinjol rp180 juta rumah didatangi debt collector sindonews lifestyle",
      "id": "20a95018ae06a55d",
      "domain": "lifestyle.sindonews.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 64.0,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-92f5eba6fb9a4f01",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-21",
      "title": "Rupiah Melemah, OJK Sebut BOPO Industri Pindar Naik Jadi 90,15 Persen - Infobanknews",
      "url": "https://news.google.com/rss/articles/CBMilwFBVV95cUxOQUdLSkV5SnRTbE1QT2VOa3JNMDJmdmpELW0wNmN2d1lESmJHeHhDUlA4QjlDd3VDcHJUNGNUM2JLRnE3bXBPWkJFaWFRZHY5TVdGVkxUR3gzVkZoVzhGeVcySWhnQjkyN18wZWluajMyN0hvTkN4aFVoNi1Qc1BoalhCTUtBNHJvOE9zYlQzYkxBSlJFMnE4?oc=5",
      "publisherUrl": "https://infobanknews.com",
      "source": "Infobanknews",
      "summary": "rupiah melemah ojk sebut bopo industri pindar naik jadi 90 15 persen infobanknews",
      "id": "bea7672a7f0365ed",
      "domain": "infobanknews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6dd29677d0df63f2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-21",
      "title": "Tanggapan Kredivo perihal “Salah Transfer VA Kredivo, Apakah Bisa Kembali?” - Media Konsumen",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxOdnJwV1JEUUlyRjNDTnlSVjhTT1ZTeFVaMF9BRTVQWjZmUWlPZTl5ZWFxbTNiS2doNGtHNTNVenhRRDJjQWdNMXNxLVRrelhjZWxIZmY3WDZfOVRMLU9McGsxb1l5QmZ0Qi12MHFqSWpiRHljMTlaS1RqaUNMVUdvcXY4TTEyLWNuU3prSUFidnF4NjlZZmdGVnlfZjBKU29zMV9qZ29NeURUSlZGR0ZrSzUtRmVfSDkwbFE?oc=5",
      "publisherUrl": "https://mediakonsumen.com",
      "source": "Media Konsumen",
      "summary": "tanggapan kredivo perihal salah transfer va kredivo apakah bisa kembali media konsumen",
      "id": "a835f335f6890743",
      "domain": "mediakonsumen.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-aaa02b0dc091d1d4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    }
  ],
  "socialItems": [
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzwV19rcHX1vcgQFvx4AaABAg",
      "date": "2026-12-07",
      "text": "Seru banget❤",
      "url": "https://www.youtube.com/watch?v=Z5OsuuNRhn4",
      "engagement": 3,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "bbe1ea2f22934a85",
      "eventId": "auto-bc8a9adb3962f1dd",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxFvHnGkLXIBx9Q-1N4AaABAg",
      "date": "2026-12-09",
      "text": "Aku dulu kurir paket, dijadikan kontak darurat oleh customor .. hutang Pinjol 5jt , di pinjaman apa saya lupa dan saya diberitahu, di beri foto customer dia foto dikamar . . Langsung tak tanyakan pada costomerku kok saya di jadikan kontak darurat.. eh malah malu",
      "url": "https://www.youtube.com/watch?v=1Rggly7VVjw",
      "engagement": 50,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.95,
        "lexiconRisk": 58.4
      },
      "id": "72e09111c1c137ac",
      "eventId": "auto-6bec1e451658f711",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy6AC7pwPu0cQSBxEV4AaABAg",
      "date": "2026-12-09",
      "text": "Area Kalteng bagaimna kak",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 6,
      "id": "38011575e801584b",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-16b37b8b275377c3",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxIXPx-B3cmFbdtdmx4AaABAg",
      "date": "2026-12-09",
      "text": "Bang maaf mau nanya aku gk pernah telat bayar tpi knapa pas mau nyairin lgi duit malah di tolak di suruh nunggu 1 bln",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 3,
      "id": "4e461687bdfecae3",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2a2147fa9969e795",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyJkeyOq5vY4d452zl4AaABAg",
      "date": "2026-12-09",
      "text": "Bang q dapat wa dari pinjol uatas katanya mau ada kunjungan kolektor ke rumah apakah ada kolektor di area Pati Jawa tengah",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 3,
      "id": "311c45b87f7e12e7",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9d8599f3331c3e06",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzPVfYI1Kh4Um2sxOV4AaABAg",
      "date": "2026-12-09",
      "text": "Bismillahirrahmanirrahim semoga ada rezeki nya .",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 5,
      "id": "f68196e46b474460",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b417c1b9f0410a0b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy1leU0w3GLYi9h9_h4AaABAg",
      "date": "2026-12-09",
      "text": "Hadir bang dari grup 1 dan 4. Bang mau nanya klo galbay duo oren masih aman gak utk wilayah Jogja? Teman² saya masing2 di Kulon Progo n Bantul galbay 2 digit diatas 10jt dah 3 bulan lebih...\n\nSaya sendiri di Slemannya",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 3,
      "id": "fce90adeaf9c01ae",
      "sentiment": {
        "risk": 59.1,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e0f980fbe1408c64",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyXE0bxQYvWv_zQ0Sd4AaABAg",
      "date": "2026-12-09",
      "text": "Hadir.. Hari ini blast gk ada wa kmren doang rme smpe malam..",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 5,
      "id": "aea6a739b5b76bd1",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a95db7f2b60cace0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyOv_6uaa-XOncDjzp4AaABAg",
      "date": "2026-12-09",
      "text": "Kak mau tanya , ini tbtb teror berhenti gak tlp gak wa, apa ni mau ke lokasi kak ? \nTolong jawab ya kak terima kasih 🙏🏻",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 4,
      "id": "e5b5256474fcaf55",
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 2.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-908319945591c869",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwZzyE25SHoBZnSRfh4AaABAg",
      "date": "2026-12-09",
      "text": "Kalo orang yang minjam kek gini udah meninggal tuh utangnya jadi lunas atau tetep ditagih ke nomor darurat yang dicantumkan, terus kalau orang di nomor darurat itu udah meninggal juga utangnya tetep ditagih ke keluarga si peminjam atua gimana? Serius ini nanya😅",
      "url": "https://www.youtube.com/watch?v=1Rggly7VVjw",
      "engagement": 267,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 57.0
      },
      "id": "6d84bebe53959a65",
      "eventId": "auto-cf2c7ae976299fcb",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxZyoofxVCMwfOSCN94AaABAg",
      "date": "2026-12-09",
      "text": "Kang ada pundi dan ada kami ada FC atau DC nya gak ya????? sudah satu bulan gencar nagih kirim e somasi terus katanya mau dikirim DC lapangan area Bekasi",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 9,
      "id": "f2fde955cec3162a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2a4bf72c42360a9f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "1Rggly7VVjw",
      "date": "2026-12-09",
      "text": "Kontak Darurat: yang mengangkat telepon penagih sudah dikubur setahun | Cerita Horor Indonesia",
      "url": "https://www.youtube.com/watch?v=1Rggly7VVjw",
      "engagement": 247520,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "a964897204a886d4",
      "eventId": "auto-314c9187b1aa3e93",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxEGKfAWS4st40bv5J4AaABAg",
      "date": "2026-12-09",
      "text": "Mau dapat daget Rp300.000 juga seperti 10 nama pemenang di video?\r\nSebutkan alasan mau saldo dana disini, Nanti saya kasih saldo dana gratis !",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 64,
      "id": "835f3ff5b7200bea",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8f33a415117de48b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "l1phTNDNDEg",
      "date": "2026-12-09",
      "text": "Pinjol Mudah Cair 2026 ke DANA - Cara Pinjam Uang Di Dana Langsung Cair",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 19246,
      "id": "35cb931f725f62cc",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-26f4b0680cdcc05d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugyt4NIlKmvLpZDj_5N4AaABAg",
      "date": "2026-12-09",
      "text": "Salamat siang, superbank, akulaku, kredit pintar, spay di purworejo ada fc kah bang",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 7,
      "id": "de95153275116bd0",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cde44686b6677159",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwqChlj3ePLNUjqWwd4AaABAg",
      "date": "2026-12-09",
      "text": "Sukses selalu",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 2,
      "id": "406c0d82b05b874c",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-311fa3f2ad12b88e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "_b74ksFmJbk",
      "date": "2026-12-09",
      "text": "YANG GALBAY SHOPEE!! HARAP SIAP-SIAP",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 28071,
      "id": "6695dfd5f080032c",
      "sentiment": {
        "risk": 64.7,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-05966e37ec229dd1",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxn86IQKRCLHL5XJO94AaABAg",
      "date": "2026-12-09",
      "text": "info cianjur shope ada fc nya ga kang",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 3,
      "id": "66660362cda243f2",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3233fb5d362ea050",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxMKCUye6Pjz0Ih4UJ4AaABAg",
      "date": "2026-12-09",
      "text": "makasih bang tutor nya semoga rezekinya lancar selalu, amin🤲🏻",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 2,
      "id": "ca038930af435fb3",
      "sentiment": {
        "risk": 43.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5063afb84124825d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzRYlR0BASAcS0TaBt4AaABAg",
      "date": "2026-12-09",
      "text": "nomor bapakku di pakai jd kontak darurat pinjol sama temen smp nya, waktu itu hampir setiap hari bapakku di telpon terus, sampe akhirnya bapakku ga tahan lg dan udh gak ngakuin temennya itu",
      "url": "https://www.youtube.com/watch?v=1Rggly7VVjw",
      "engagement": 12,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.95,
        "lexiconRisk": 50.0
      },
      "id": "1aa58ffa221dc8b5",
      "eventId": "auto-9eb624ff6b094e00",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwsOVLGjMmKnQyWAVt4AaABAg",
      "date": "2026-12-10",
      "text": "Assalamualaikum bg saya mau lah buat biyaya anak sekolah bg",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 0,
      "id": "dc6a9b42c9e7af74",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2638778618612579",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyWbs7wGKoLCgEo-8R4AaABAg",
      "date": "2026-12-10",
      "text": "Bang belum ada kerjaa mau duit bandg",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 0,
      "id": "46ccc4af0d4c80fa",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-277fb3cc6ab46e9b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx-tDtjXn4aCGD5x3J4AaABAg",
      "date": "2026-12-10",
      "text": "Bang blas dan para DC neror kontak darurat yg AQ cantumkan .. gimana caranya biar mereka GK neror ke kond",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 3,
      "id": "8d239dbbc3165b60",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-27fc8f792d50dc41",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw7ex-6c9l-SXc-dDN4AaABAg",
      "date": "2026-12-10",
      "text": "Bang kenapa dana kilatnya saya ga ada padahal dana cicil sering di gunakan",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 0,
      "id": "f630fd26b6ed69d2",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b1e36fddb1af79ce",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxmwxaVav4dLQgQV7l4AaABAg",
      "date": "2026-12-10",
      "text": "Bang saya kan sebelumny punya pinjaman di spinjam sama spaylater, tapi yang di spinjam udah lunas sisa yang dispaylatter 600rb an. Pihank shoppe nya udah wa tapi udah bukan pake akun blast lagi langsung DC nyaa, saya telat 4 bulan apaa itu bakal datang kerumah bang?🙏🏼🙏🏼🙏🏼",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 3,
      "id": "3e49b56f13ae32dd",
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6a4e1019ee44f8ca",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugyrm5Bz4g32jaOMSy14AaABAg",
      "date": "2026-12-10",
      "text": "Di banyuwangi ada DC nya g kak, saya sdh 4bulann galbay, skrg neror tlfn tmpat kerja dan orang tua",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 3,
      "id": "2a68b503e00c013e",
      "sentiment": {
        "risk": 64.7,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-88a867ec2dce636a",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "aJ6nEKtPOqk",
      "date": "2026-12-10",
      "text": "Foto KTP Ibu Disebar ke Grup RT, Teror Pinjol Ilegal | KTP Ibu 2",
      "url": "https://www.youtube.com/watch?v=aJ6nEKtPOqk",
      "engagement": 66376,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.95,
        "lexiconRisk": 78.0
      },
      "id": "35b15cebb931c284",
      "eventId": "auto-b1d2e62a41c2637e",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw2BFCxi-7H5o2d6oF4AaABAg",
      "date": "2026-12-10",
      "text": "Gw dh sering liat konten Abang ini akhirnya pasti plot twist \nMenurut gw mbak desi, soal ny dia bilang bayar lewat dia bayar setengah",
      "url": "https://www.youtube.com/watch?v=Kw13Jc1v0GA",
      "engagement": 10,
      "id": "1e320e1e9d10cd9a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2767eeb4113baa23",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxfEflAkViSMpVmsJt4AaABAg",
      "date": "2026-12-10",
      "text": "Kak, area Gresik jawa timur untuk galbay spaylater. \nAman?\nAku udah ganti nomer dan semuanya sesuai tutorial kakak. \nTakut banget kak, tiba2 didategin ke rumah. Aku liat dikomentar kok katanya ada di Krian.\nTolong jawab ya kak.",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 7,
      "id": "5748f73661756d80",
      "sentiment": {
        "risk": 59.1,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-32992ad167566b6f",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwNPG1Z8Xf2ElJR4dB4AaABAg",
      "date": "2026-12-10",
      "text": "Kevin sih",
      "url": "https://www.youtube.com/watch?v=Kw13Jc1v0GA",
      "engagement": 0,
      "id": "99200dbb468dec1f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e99ff2088ba8a6a2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyH_NzKrNC4ktY9tkt4AaABAg",
      "date": "2026-12-10",
      "text": "Kevin tuh",
      "url": "https://www.youtube.com/watch?v=Kw13Jc1v0GA",
      "engagement": 0,
      "id": "0accf16e719f3fb4",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-33c849e2f7ee31dd",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugzm3LSrm1K9j3-ap0p4AaABAg",
      "date": "2026-12-10",
      "text": "Ko saya sih GX ada dana instan dana cicil ada dana kilat malah GX ada padahal sering di upgrade",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 0,
      "id": "bbfd007d0aa513b0",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c6479f0eff4d373f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwtaHU02OSN9vNWDJ94AaABAg",
      "date": "2026-12-10",
      "text": "Mas saya butu buat cari kerjaan",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 1,
      "id": "1347e5bfd189f74f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ccc806bd3ee10a66",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzqXpJnBkZABZIolCt4AaABAg",
      "date": "2026-12-10",
      "text": "Mau saya bang buat beli beras buat makan keluarga ini juga baru kena musibah kecelakaan montor rusak parah masih di bengkel dan masih nunggu itupun lumayan lama jadi gak bisa narik ojek buat cari makan sehari hari buat keluarga",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 0,
      "id": "4117394dc222bf91",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8f8970946d59a670",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "Kw13Jc1v0GA",
      "date": "2026-12-10",
      "text": "Mbah Nggak Punya HP, Kok Ditagih Pinjol? | Misteri RT 07 Kasus 4 Ep 1 | elevenlabs.io",
      "url": "https://www.youtube.com/watch?v=Kw13Jc1v0GA",
      "engagement": 41539,
      "id": "5a8c0f908d492e35",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e68ee846ac1b7295",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwp5JdBKPNn73Krajh4AaABAg",
      "date": "2026-12-10",
      "text": "Nyimaks bang, saya sering dpt WA dari Blast & pinjaman Reminder terus. Sudah galbay 4bln di spinjam",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 8,
      "id": "fc613a6c1f40cee4",
      "sentiment": {
        "risk": 59.1,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8bd01ac7934548a0",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxmivn8Tp27BF-CVcl4AaABAg",
      "date": "2026-12-10",
      "text": "Risiko Pinjol Ilegal\n\n• Bunga dan potongan tidak wajar: Pinjol ilegal sering menerapkan bunga jauh di atas aturan OJK serta potongan dana besar sejak awal pencairan.\n• Penyalahgunaan data pribadi: Akses kontak, galeri, atau data ponsel berisiko disalahgunakan untuk menyebarkan data atau meneror peminjam dan orang terdekat.\n• Penagihan intimidatif: Praktik penagihan kerap disertai ancaman atau tekanan di luar batas aturan.",
      "url": "https://www.youtube.com/watch?v=Z5OsuuNRhn4",
      "engagement": 2,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 92.0
      },
      "id": "4def0f0ccde2688e",
      "eventId": "auto-bc90585c813ca488",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwtKwOlnw9vN_z2yxx4AaABAg",
      "date": "2026-12-10",
      "text": "Saya buat bayar sekolah anak bang",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 0,
      "id": "dcfea76c0337ea25",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-81bcc464da76378a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxIoa22reBAK8RnTAF4AaABAg",
      "date": "2026-12-10",
      "text": "Si adam mirip temen gw cok slot + pinjol = gantung diri",
      "url": "https://www.youtube.com/watch?v=Z5OsuuNRhn4",
      "engagement": 0,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "2911005a92956ca5",
      "eventId": "auto-756bbeb5f85f5fd3",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "-G4triL_TeA",
      "date": "2026-12-10",
      "text": "Teror Pinjol Ilegal Atas Nama Ibu, Padahal HP Cuma SMS | KTP Ibu 1",
      "url": "https://www.youtube.com/watch?v=-G4triL_TeA",
      "engagement": 244767,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.95,
        "lexiconRisk": 78.0
      },
      "id": "3fe663babc8e2a24",
      "eventId": "auto-839ce2c1c2c9878b",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxseBgnC76qwYEwysp4AaABAg",
      "date": "2026-12-10",
      "text": "kepin",
      "url": "https://www.youtube.com/watch?v=Kw13Jc1v0GA",
      "engagement": 0,
      "id": "ebbc9bc1bcfc2f34",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-13ea92bfb4f026b3",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyUKz8ojEm70kfcQCh4AaABAg",
      "date": "2026-12-10",
      "text": "terus kalo kejebak pinjol karena penipuan gimana kak?",
      "url": "https://www.youtube.com/watch?v=1Rggly7VVjw",
      "engagement": 0,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.7,
        "lexiconRisk": 67.5
      },
      "id": "cac989a8abe653a2",
      "eventId": "auto-8e396311e2b40b7c",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwkWRseV6d33CE3AOR4AaABAg",
      "date": "2026-12-11",
      "text": "Assalamualaikum, bg mau nanya, wilayah jawa timur Kabupaten Banyuwangi, itu Ada DC Shopeenya enggk, soalnya saya pinjaman 2 juta galbay baru 1 minggu.. Kira² aman ga bg galbay apa ada DC dateng kerumah..?",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 12,
      "id": "196a68500e76578e",
      "sentiment": {
        "risk": 59.1,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-07e6a5f395f565ae",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwO-IWG0KxIXncb6Ih4AaABAg",
      "date": "2026-12-11",
      "text": "Desi",
      "url": "https://www.youtube.com/watch?v=Kw13Jc1v0GA",
      "engagement": 0,
      "id": "cc18b4181d2b9abe",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7b917f679d49b06d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwj5GVy-JQ9A55CSL14AaABAg",
      "date": "2026-12-11",
      "text": "Dia cek pakai apa bukan fon satu satunya di gadai mencurigakan",
      "url": "https://www.youtube.com/watch?v=Q640lkwrV2g",
      "engagement": 1,
      "id": "8223eef20e8c3dbe",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-bdcb64ecf909cb82",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz0pUMMjpv7h-4AhrZ4AaABAg",
      "date": "2026-12-11",
      "text": "Hadir kak coco❤",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 0,
      "id": "4ff1fc02acd0fe31",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-70bc17104ff7b29f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxiB-gSb7cxfvtxvzh4AaABAg",
      "date": "2026-12-11",
      "text": "Hadir selalu Coco ❤️",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 1,
      "id": "4ea01c863d979a57",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7da204227b8689bb",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxOZ1vaamHa6hIJdgh4AaABAg",
      "date": "2026-12-11",
      "text": "Ih 😂",
      "url": "https://www.youtube.com/watch?v=Q640lkwrV2g",
      "engagement": 10,
      "id": "a217715a42d6ba4f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8c6b0adba54cdc59",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "Q640lkwrV2g",
      "date": "2026-12-11",
      "text": "NEKAT GADAI HP DEMI TEBUS PINJOL!😱",
      "url": "https://www.youtube.com/watch?v=Q640lkwrV2g",
      "engagement": 29935,
      "id": "d351649621996d79",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2cc0634e83b0326a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "QOuCgd2te5U",
      "date": "2026-12-11",
      "text": "NEKAT HUTANG PINJOL PAKAI KTP ORANG TUA DEMI GENGSI | ANIMASI AZAB",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 31734,
      "id": "dbfc5e2cd4c1242e",
      "sentiment": {
        "risk": 64.0,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-649d210254e4e602",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwB0Xy_GIZ83bckK0t4AaABAg",
      "date": "2026-12-11",
      "text": "Semoga dapet amin",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 0,
      "id": "61666a39b4c5f17a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8afea3d647e4c0c9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxQ-qXqGf6IquRQGO14AaABAg",
      "date": "2026-12-11",
      "text": "Sindikat keknya",
      "url": "https://www.youtube.com/watch?v=Kw13Jc1v0GA",
      "engagement": 0,
      "id": "f228292b3421e79c",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cf9f0c24a63934ab",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx4s41K3XcTeWPWWyB4AaABAg",
      "date": "2026-12-11",
      "text": "Subang ada DC lapangan shoppe bang",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 3,
      "id": "499a80ca0c240ec4",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a27d5083a363054c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyUopbkkqKQxbQmARN4AaABAg",
      "date": "2026-12-11",
      "text": "aseeek  bgus ni cerita ny ❤❤❤❤",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 0,
      "id": "57313953dda562ea",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6811a5966d1f8e0d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyxSkKItLKyWant3jN4AaABAg",
      "date": "2026-12-11",
      "text": "bismillah KA buat bayar kosan amin🙏🏻",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 0,
      "id": "ae16e0aae92054bd",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2a4168ee1f8c3086",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzuDzCHbofyjZRPePl4AaABAg",
      "date": "2026-12-11",
      "text": "bismillah, mau buat nambahin berobat bang lagi di perantauan gapunya siapa siapa😊",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 0,
      "id": "8103f959c83c0551",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8926ccb51aa7d7b4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz5BrMoAmaYNqtJf6t4AaABAg",
      "date": "2026-12-11",
      "text": "di cek gimana hp nya udah di gadai, yah just content",
      "url": "https://www.youtube.com/watch?v=Q640lkwrV2g",
      "engagement": 0,
      "id": "b12ef4cb437ea1b6",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-355c596fe5ada271",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzTYcuzCYnffSkc-nZ4AaABAg",
      "date": "2026-12-11",
      "text": "mauu dong bg",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 0,
      "id": "4f3513edc7c9c28c",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1d2ad7266a7d5d53",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzYgFCNpKVnzferupN4AaABAg",
      "date": "2026-12-12",
      "text": "Assalamualaikum Coco",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 0,
      "id": "597c86aeff5f3878",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-192307440314df20",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwj71zjcN7BxdyD_hp4AaABAg",
      "date": "2026-12-12",
      "text": "Buset ngeri juga ia kalau orang tuanya marah abis bisa stroke nih udah gitu muka si karakter tua amat curigaan Mulu orang tua",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 7,
      "id": "1d5cebc7ff65f3f7",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8d15bc07b8355f15",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyQuqeMz7g6v69es854AaABAg",
      "date": "2026-12-12",
      "text": "Buset udh dikutuk jadi ayam nih",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 2,
      "id": "13561cc82ca779c2",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-58f224f063c0dba3",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxFmVAWVp0bWlUgNr14AaABAg",
      "date": "2026-12-12",
      "text": "Hadir Coco",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 0,
      "id": "cf3ed4ac9c83639a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2cd5f376dd686eb5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugyl2gc9KZlrkQIoo614AaABAg",
      "date": "2026-12-12",
      "text": "Hadir cocomeong",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 0,
      "id": "9fd6b46f3406d977",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-08166e090b8621db",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwWtFU3s5M89qlz21B4AaABAg",
      "date": "2026-12-12",
      "text": "Hadir kak coco",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 0,
      "id": "9066b42e4803a73d",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-70bc17104ff7b29f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy0wIdRk0gSbn8zjdR4AaABAg",
      "date": "2026-12-12",
      "text": "Hadir selalu coco❤",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 0,
      "id": "908c429dd53d9656",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7da204227b8689bb",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy3g7ryGlsz3shi2594AaABAg",
      "date": "2026-12-12",
      "text": "Hadir 😊",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 0,
      "id": "e4a142def2e7445b",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d76d3ef651644d38",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwvBUYPlCrZt-uMra14AaABAg",
      "date": "2026-12-12",
      "text": "Hadirr kak coco meong!! 🫶",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 1,
      "id": "9c216f3c23f5636d",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-de439493e07c72e1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy6y6Yh1BdjrF9ycXB4AaABAg",
      "date": "2026-12-12",
      "text": "Ini nih sama seperti kayak azab fomo",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 12,
      "id": "490d0a83cc73cac7",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cb79ad8faed3577c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "S7Qy4-g8D8Y",
      "date": "2026-12-12",
      "text": "Kata Pinjol: Tuyulku Disewa Jadi Penagih Utang Satu Desa  #animasi #shorts",
      "url": "https://www.youtube.com/watch?v=S7Qy4-g8D8Y",
      "engagement": 18705,
      "id": "d793bb5a8292bd0c",
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4797f5891cf48fce",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwuyLP9FKIHBmE3qvp4AaABAg",
      "date": "2026-12-12",
      "text": "Lebih angker dibanding azab anak durhaka gaya anak sultan padahal orang tua kelimpungan",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 4,
      "id": "7f7635ba56c7344b",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-db8f60f6c5c0c1fa",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyEwa8fqk_TH2pO8FJ4AaABAg",
      "date": "2026-12-12",
      "text": "Love coco meong",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 0,
      "id": "bf8036d777ef9433",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e686cc53834f1285",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx5gEmEQpfuasuwDYh4AaABAg",
      "date": "2026-12-12",
      "text": "Mba Sinta kaya nya",
      "url": "https://www.youtube.com/watch?v=Kw13Jc1v0GA",
      "engagement": 0,
      "id": "a73ccce3dccaf8aa",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-57d52eb053718611",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwPTM4SGtjWqmZlsBR4AaABAg",
      "date": "2026-12-12",
      "text": "Saya kenapa ngga bisa",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 0,
      "id": "10a6b8653b4cd091",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-bfd66e617475e545",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyU5R-KNEjvmllbRpd4AaABAg",
      "date": "2026-12-12",
      "text": "Takut sama DC 😅",
      "url": "https://www.youtube.com/watch?v=Q640lkwrV2g",
      "engagement": 0,
      "id": "bc9a5410b1687169",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5a668bb320651744",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxhN3nKdeIzEchOl_54AaABAg",
      "date": "2026-12-12",
      "text": "hadir",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 0,
      "id": "084d1fb33d5ca63a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d76d3ef651644d38",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyZAcNxFfM0dQ3H1_14AaABAg",
      "date": "2026-12-12",
      "text": "parahhhh, heyyy in real life justru temen2 w yg pada iphone w mah android🤣🤣🤣🤣 malah w yg ketinggalan jaman HP nya..",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 1,
      "id": "7f2a9116f9d264a1",
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9b8c60557aa4c49d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgypwGmm3hfUwjNoJL14AaABAg",
      "date": "2026-12-13",
      "text": "Mariiiiiiiiiiiiiiiiiiiiiiii makannnnnnnnnnnnnnnn🎉🎉",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 2,
      "id": "ad039f93cfc64069",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-316e4d3ebadf8487",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgycJB-Fyk5IbOlcHjV4AaABAg",
      "date": "2026-12-13",
      "text": "Saya bg buat biaya kuliah",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 0,
      "id": "56f84e215c2fc819",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-302c06051f197962",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyA3DOBezqEhu6js7t4AaABAg",
      "date": "2026-12-13",
      "text": "assalamualaikum bang mau nanya, saya udh 3 bulan telat bayar spinjam total 1,5jt an trus udh dapat surat petugas penagihan lapangan. apakah benar² akan datang ?",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 3,
      "id": "1238d257221f8bd1",
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-67a624eeb2ea1d95",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxPB95OY-hCFnk_0pR4AaABAg",
      "date": "2026-12-13",
      "text": "hutang haruslah dibayar sekiranya jika tidak dibayar ia harus dibayar sama dengan darah lagi lagi hutang sama ah long dan jadikanlah ini sebagai satu pengajaran buat kita jadi oleh itu fikir fikirkanlah.",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 2,
      "id": "042254616c455a51",
      "sentiment": {
        "risk": 64.0,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-212ad98f332d0e13",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwzFci_u8fuuaSpbUV4AaABAg",
      "date": "2026-12-13",
      "text": "ko pas di enter gak keluar ke gitu",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 0,
      "id": "4bc0c95f825c0a3a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-782fd06ec54b2bdf",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "AtzoDDxiJ68",
      "date": "2026-12-14",
      "text": "DIHINA CALON MERTUA KARENA TERLILILIT HUTANG MALAH NEMU PINJOL YANG BIKIN DIA KAYA RAYA‼️ Alur Film",
      "url": "https://www.youtube.com/watch?v=AtzoDDxiJ68",
      "engagement": 113741,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 64.0
      },
      "id": "13f91197ec4fc150",
      "eventId": "auto-35f6c8ca92c7d43c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxt6bO5XKYc3k3rguN4AaABAg",
      "date": "2026-12-14",
      "text": "Hadir bang butuh uang bang buat bayar kontrakan😢🙏",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 0,
      "id": "4c4847bac158321f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f800b3393f91d2ba",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwBPjGOUcCvj5tU8FV4AaABAg",
      "date": "2026-12-14",
      "text": "Semoga rezeki bgg",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 0,
      "id": "259ed7c7a994a5d4",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ee504cd51493c579",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyvxzsAbav75AOQkth4AaABAg",
      "date": "2026-12-14",
      "text": "semangat min, videomu adalah teman ketika makan",
      "url": "https://www.youtube.com/watch?v=AtzoDDxiJ68",
      "engagement": 1,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "9c112d34f5a4fcce",
      "eventId": "auto-3a4c38f4547f74c1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxIDU3uAZoShtPtQa54AaABAg",
      "date": "2026-12-15",
      "text": "Alaaaaamaaaaakkkkkkk.....Bahaya bahhh kalau nagih.... Janji Menikahi,.",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 36,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.5,
        "lexiconRisk": 50.0
      },
      "id": "0c3c3d7bcd164323",
      "eventId": "auto-a120d6e5201faeb1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "W_c_y3A86uA",
      "date": "2026-12-15",
      "text": "Alifurrahman: KATA PRESIDEN, RAKYAT PUNYA UANG?? TAPI PINJOL LEBIH 100T",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 45977,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "a0933ad7cadf9662",
      "eventId": "auto-d6ff5ba888fe2cd7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyMTL8GWPqCw8w_n954AaABAg",
      "date": "2026-12-15",
      "text": "Beginilah kalau punya pemimpin yg seneng disanjung, sama anak buah nya",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 7,
      "id": "01b9cdd0b6283e0e",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a8d5bff7f543c8d1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyMyB3WM8OKGZCpRFJ4AaABAg",
      "date": "2026-12-15",
      "text": "Bersyukur banget gak punya hutang sama sekali dalam hidup ku.",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 8,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.65,
        "lexiconRisk": 64.0
      },
      "id": "9c6b2997bf64a43c",
      "eventId": "auto-001fd2329c16cce5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyIdFw8cXK9pVl-igt4AaABAg",
      "date": "2026-12-15",
      "text": "Bukan debt colector , ini mah rentenir .. 😂",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 232,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 50.0
      },
      "id": "c9b073c4651ac23f",
      "eventId": "auto-9d8f6f08dba83197",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwK2RhRcuRcsvZXYeN4AaABAg",
      "date": "2026-12-15",
      "text": "Cantik2 judes😂 karena emang tuntutan kerja dia jdi begitu..",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 17,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 50.0
      },
      "id": "99566e0f478b756b",
      "eventId": "auto-1e2afc8057f13c1e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw_0xkvcyY79VAXZBJ4AaABAg",
      "date": "2026-12-15",
      "text": "Cara melihat banyak nya orang miskin.. cukup sederhana banyak sekali orang behutang hanya untuk kebutuhan sehari-hari dan untuk makan.. 👍👍",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 10,
      "id": "9a65c5d60b5b6dfe",
      "sentiment": {
        "risk": 64.0,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-bdbc1bd9ea8bbfc9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwfdvRZ2vy1VjvyWul4AaABAg",
      "date": "2026-12-15",
      "text": "Cara mudah menurunkan kemiskinan adalah dengan menurunkan standarnya😁😁😁",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 30,
      "id": "6cdd73e95d81ae50",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3d27fd7ba8974afa",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwqjxTIdInWUkiBt0R4AaABAg",
      "date": "2026-12-15",
      "text": "Dapet kawan baru kenal udah ngkutang gw, giliran di tagih cuma di cicilan 100rb  tiap minggu kadang nunda2 lagi?\n\nIntinya kalau kalian dapet teman baru sebaiknya jangan terlalu baik juga pada orang baru di kenal itu, nanti dia so baik dan pinjam 🗿",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 19,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 57.0
      },
      "id": "3c305913acf4792a",
      "eventId": "auto-5a92c1649670063e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "d4cDOFvafeE",
      "date": "2026-12-15",
      "text": "Gak kebayang sih punya pinjol segini🙂",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 685974,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.65,
        "lexiconRisk": 50.0
      },
      "id": "fc85f6873ca499b1",
      "eventId": "auto-a5441c47367467ca",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwlVtDmGOCkbaNegHZ4AaABAg",
      "date": "2026-12-15",
      "text": "Gw make pinjol aja paling di akhir bulan doang.\nItupun jarang dan cuma beberapa ratus ribu dan cuma buat pengeluaran harian kayak bensin dan keperluan lainnya di jalan.\nGw cuma mikir.\nGw masih bisa kerja , ngapain pinjem.\nDuit tabungan ya ada , tapi kalau di ambil terus entar malah gampangin , terus akhirnya di ambil lagi sampai GK terasa tiba2 habis.\nMakanya gw biasain GK nyentuh duit tabungan kecuali bener2 kepepet banget.",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 368,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 50.0
      },
      "id": "679de1c42d4805fa",
      "eventId": "auto-596bc58af7dba950",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwu3WSHj1rKkLeuJ794AaABAg",
      "date": "2026-12-15",
      "text": "INILAH KLO PUNYA PEMIMPIN NEGARA YANG ASAL TERIMA LAPORAN ANAK BUAHNYA\n ABS ASAL BAPAK SENANG.. TIDAK KROSCEK DULU..",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 16,
      "id": "e40eaf9f708bb382",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-59a0c003c48a6098",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyRU5k4f9IdpMPGM5V4AaABAg",
      "date": "2026-12-15",
      "text": "Jaman sekarang \nJANGAN NGUTANG DAN JANGAN NGUTANGIN!",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 1456,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 51.4
      },
      "id": "e00c33000b1a9ec6",
      "eventId": "auto-eb97013583b45c53",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwRnNfFATAi_U3vhGB4AaABAg",
      "date": "2026-12-15",
      "text": "Judol & pinjol harus jadi konsentrasi pak prabroro..",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 3,
      "id": "34a3885e3b7a6f7c",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-96ac7fb4d41e1df3",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxuAaHviY3RQ_OtLH14AaABAg",
      "date": "2026-12-15",
      "text": "Kalau di bikin sinetron judul :\nCantik cantik lintah darat 😂",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 417,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "1763b427c433f839",
      "eventId": "auto-9a40ce4d81361a1e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwALq7E71uZBLiUfB54AaABAg",
      "date": "2026-12-15",
      "text": "Kalau kayak gini yg nagih,aku ikhlas ditagih tiap hari biarpun g ngutang,...😅😅",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 28,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 57.0
      },
      "id": "af35ed216b3cf24a",
      "eventId": "auto-481ce675dc5e4bb4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzyaMag9n64G0Zzik14AaABAg",
      "date": "2026-12-15",
      "text": "Kalaupun pinjol cukup sekali dan benar benar dalam keadaan terdesak saja, kalau ngak mau hidup mu hancur. Tapi tetap kalau bisa jangan pernah sekalipun kalian pinjol",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 12,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "dd1b5cc82cabcc5a",
      "eventId": "auto-636325f37cf606e4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugys-2jkRjUshZ-OzjF4AaABAg",
      "date": "2026-12-15",
      "text": "Kasian, disuruh galak tapi gak tegaan. Bentak2 juga dalam hati mah cengengesan itu",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 3,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.5,
        "lexiconRisk": 50.0
      },
      "id": "40fd3a94966eb909",
      "eventId": "auto-78a658368ddf1323",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxEGZ7KEHMIgOWll-N4AaABAg",
      "date": "2026-12-15",
      "text": "Kepelet banget sama suara lu min,ngebantu banget saat insomnia gw kambuh,gw nonton konten lu,meskipun lama pasti gw ketiduran,big thanks ya min,sehat selalu.",
      "url": "https://www.youtube.com/watch?v=AtzoDDxiJ68",
      "engagement": 3,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "4b30c55080e9356a",
      "eventId": "auto-a4b6374f96aeacd3",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzBU0HTySNryokZE_R4AaABAg",
      "date": "2026-12-15",
      "text": "Kita di kampung klo ga  ngutang ga ada uwang dari hasil kuli sangat kurang memadai untuk kebutuhan sehari\" nya di kampung ada banyak ngutang",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 4,
      "id": "faf8b2d38128f30f",
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f437a4b327ed051e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxNdih9cilAeatI4oh4AaABAg",
      "date": "2026-12-15",
      "text": "Kok ngurusin uangnya rakyat sih, yg jelas, rakyatnya susah, makanya pinjam uang di online, dasar orang jahat, lengserkan aja nih cepat",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 2,
      "id": "da0e7c4b73a5ac17",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3d116009b3bcee9c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzKeOhnHPUAo_Giy3x4AaABAg",
      "date": "2026-12-15",
      "text": "Mbak kapan nagih ke rumah,,saya tunggu segera",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 95,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.5,
        "lexiconRisk": 50.0
      },
      "id": "2a67ffeb1ff27fcd",
      "eventId": "auto-e7aba86200a3657f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy-hr08TpDLHJd5A6l4AaABAg",
      "date": "2026-12-15",
      "text": "Melihat sepak terjangnya, saya cuman bisa ngelus dada: SEGINI DOANG KEMAMPUAN BERPIKIR RAKYAT INDONESIA DALAM PEMILU 😢😢😢",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 9,
      "id": "df2616de2bc68155",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2a9d579bd3fdce13",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzY3zval9SPEQZASdd4AaABAg",
      "date": "2026-12-15",
      "text": "Mm pantas di makzulkn",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 4,
      "id": "67a83ee1194762c6",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cff07b553f837af0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgymzDUZ74ywMrcQp2x4AaABAg",
      "date": "2026-12-15",
      "text": "Modelan gini ditolongin klo terdesak bsa nekat membunbun org demi dpet duit😂",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 143,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "0aa1b0d9c53baadf",
      "eventId": "auto-25baf202ae0f18df",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzP5utcRnVaGGbrBEd4AaABAg",
      "date": "2026-12-15",
      "text": "Mukhlis berulah lagi ..\nKisah nyata bangat ini mah\nNgajuin kredivo di kasih limit cilik bangat kekekkek\n\nJangan lupa\nSUBSCRIBE\nLIKE\nCOMENT",
      "url": "https://www.youtube.com/watch?v=8TLvojYESMI",
      "engagement": 17,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.65,
        "lexiconRisk": 50.0
      },
      "id": "c4ca353387577df2",
      "eventId": "auto-cf8ac95f2b769d8c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxwCRuy-P-6Z8H1xcN4AaABAg",
      "date": "2026-12-15",
      "text": "Nikmatilah kan pilihanmu sendiri 58%, udah tau ditendang dari Cendana dipecat Habibie, dicerai bu titik masih aja di pilih wkwk 🤣🤣",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 17,
      "id": "a3a5b8e0efb9a7da",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-85b9481ef09c0e17",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz6VHA3axW0wtC7XDN4AaABAg",
      "date": "2026-12-15",
      "text": "Nonton tiap hari mar, bilangin ke muklis ngajarin gak bener aja dan bikin sengsara😂✌️",
      "url": "https://www.youtube.com/watch?v=8TLvojYESMI",
      "engagement": 2,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.65,
        "lexiconRisk": 50.0
      },
      "id": "206d4b7a150fdc05",
      "eventId": "auto-48d1f5ba640d399d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxBiY88tOQlCgKNDgl4AaABAg",
      "date": "2026-12-15",
      "text": "Rakyat punya uang NDASNYA...",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 12,
      "id": "06e8e219edb8d0a4",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ea7ec269b31377aa",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugya0Elk_NoL9hEga4x4AaABAg",
      "date": "2026-12-15",
      "text": "Sama mas, aku dah mulai Makan tabungan, deposito terpaksa dikelaurain buat modal usaha baru, gak pernah kaya gini, suami tadinya mau pensiun terpaksa kerja lagi keluar negri, PRET lah pemerintah",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 38,
      "id": "49c143dec8b91447",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6356c3e446668a89",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyLUBRJMZg7n6jYutt4AaABAg",
      "date": "2026-12-15",
      "text": "Sangat betul dan nyata kalau daya beli masyarakat Indonesia sangat tinggi.... \nBahkan mobi / motor sangat laris terjual di Indonesia...., terutama kalau dijual secara K R E D I T . . . . . 😅😅😅",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 2,
      "id": "dab5207667ae3b7a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-836a2f6b439674da",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzV0x9HBn6yB2ucJRp4AaABAg",
      "date": "2026-12-15",
      "text": "Saya dapat laporan",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 7,
      "id": "c5b36ea73554484e",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f0acb81f1dceea45",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyERGJGamXUUh2L9WJ4AaABAg",
      "date": "2026-12-15",
      "text": "Sdh terkripsi utk konten aja pcy .. pantas .. pekabat mudah membohongi masyarakat...",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 15,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "98a27c1e6af0cb5f",
      "eventId": "auto-616847ae94b05005",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx20nx9LZA7JDo_UUZ4AaABAg",
      "date": "2026-12-15",
      "text": "Semua meningkat termasuk utang masyarakat 🤣🤣🤣..",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 4,
      "id": "58cec3b3c7af2fa3",
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-04c493b7a900b42e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx1oWDDISnhp_eOWlF4AaABAg",
      "date": "2026-12-15",
      "text": "Skrg penagih hutang bank mekar emang rata2 wanita muda..tp bnyk jg kasus diberita penagih jd korban pmbunuhn",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 61,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 75.9
      },
      "id": "3cb9e8cc84b1bc64",
      "eventId": "auto-06868beacc228e54",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx5mUJpkbyy6vdkAfp4AaABAg",
      "date": "2026-12-15",
      "text": "Soal data Tidak bisa dipercaya sepenuhnya Karena Mudah dimanipulasi. Yg Kita Harus lihat adalah IHSG Dan KURS RUPIAH terhadap US $",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 13,
      "id": "811a3e9f2af28fcb",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-33262aa89340e76a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "8TLvojYESMI",
      "date": "2026-12-15",
      "text": "TERLILIT HUTANG KARENA JUD*L PART 2 - Pinjol Solusinya",
      "url": "https://www.youtube.com/watch?v=8TLvojYESMI",
      "engagement": 106861,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 64.0
      },
      "id": "fe8585c5f869a17f",
      "eventId": "auto-44a8f19e0ff304d3",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwjbuGUyf05xyG3-KV4AaABAg",
      "date": "2026-12-15",
      "text": "Total dia pinjol sampe 300jt-an\nCoba bayangin dia telat bayar cicilan sebulan aja bunganya bakalan bengkak sampe berapa😅😅😅\nBisa-bisa dalam jangka 3 bln doang utang dia mungkin jd 400jt-an 😅😅😅😅😅",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 88,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 57.0
      },
      "id": "60348f10132e1cf3",
      "eventId": "auto-1aed1a7d1ccaae4a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz1Y41AJrOwxQb0K1Z4AaABAg",
      "date": "2026-12-15",
      "text": "Udah galak tapi kagak ada serem2nya njiir😅",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 4,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.5,
        "lexiconRisk": 50.0
      },
      "id": "ece42b90527cdcc2",
      "eventId": "auto-7105ef5ba2062c75",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "3mwCNxtoGhs",
      "date": "2026-12-15",
      "text": "Viral! Penagih Utang Berparas Cantik Bikin Warganet Salah Fokus, Penampilannya Tak Terduga",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 676785,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 57.0
      },
      "id": "2d74d7c7452bb668",
      "eventId": "auto-ad41cb4ea75485a6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgynD1Ckde5eYy_t98p4AaABAg",
      "date": "2026-12-15",
      "text": "YANG MENINGKAT ITU RAKYAT MENJUAL MOBIL DAN MOTOR UTK MAKAN",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 21,
      "id": "d104b12d50df2c0d",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-da9acfc562a07913",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzsBjjcR43qm6q41rx4AaABAg",
      "date": "2026-12-15",
      "text": "Yg ditagih bukannya takut malah gemesss ....",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 87,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.5,
        "lexiconRisk": 50.0
      },
      "id": "23f1297f85c288e1",
      "eventId": "auto-6b82c2bff40c6e4b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyfHDn9mJWWJNF2OPR4AaABAg",
      "date": "2026-12-15",
      "text": "Yg utang jg nyolot, pas ngutang memelas, giliran d tagih ngeles 🤣🤭",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 22,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 57.0
      },
      "id": "bacd8f7e88b67df4",
      "eventId": "auto-d2f280b86ee11dfa",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyDHEU2gOYIrviC9Jl4AaABAg",
      "date": "2026-12-15",
      "text": "baru rungkad ampe kering,liat notif favorit tonton aja timbang marah' gk jls",
      "url": "https://www.youtube.com/watch?v=8TLvojYESMI",
      "engagement": 1,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "6e42194a647d0a14",
      "eventId": "auto-2e5ad5fcdc8d00a8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzhT0j4PunC_evVNcZ4AaABAg",
      "date": "2026-12-15",
      "text": "dia bukan debcolektor,tapi dia pelaku bank harian atau koperasi!!!",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 5,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 50.0
      },
      "id": "1b2f370f623d6ce3",
      "eventId": "auto-a8c7381c6f71606c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwYRmxx6qAodIpxoeh4AaABAg",
      "date": "2026-12-15",
      "text": "ini….maah…laporan asal bapak senang…..para mentri ternyata sangat canggih dalam berbual buat presidennya….menyebalkan, MERDEKA !!????????",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 3,
      "id": "c26b54a1bb2661bc",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6d996ac103bc6758",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugyfme3M1ISy4zx3Q-94AaABAg",
      "date": "2026-12-15",
      "text": "liat bagus ato enggaknya eknomi negara paling simple liat nilai mata uangnya, rupiah anjlok banget",
      "url": "https://www.youtube.com/watch?v=W_c_y3A86uA",
      "engagement": 17,
      "id": "4ef9c3615cace576",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-145caf30b0a337e4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyHzcK5vlMf2plaBBl4AaABAg",
      "date": "2026-12-15",
      "text": "min, chanel kamu jadi yg paling atas di recap 2026 kuuu",
      "url": "https://www.youtube.com/watch?v=AtzoDDxiJ68",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "7991c7ab82a312e6",
      "eventId": "auto-4b1d96a8a5770959",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzNsNV6bV8bf5HvdyZ4AaABAg",
      "date": "2026-12-15",
      "text": "palingan dr awal bermula dpt pinjol buat beli scatter tp zonk dan berulang terus smpe menggunung begini. mantap 🗿",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 97,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "d1b164530f60b93f",
      "eventId": "auto-0ca7381e756bb460",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugyh2O_a7gTltc0qRMV4AaABAg",
      "date": "2026-12-15",
      "text": "😅 ikut muklis jadi sial 80%😅",
      "url": "https://www.youtube.com/watch?v=8TLvojYESMI",
      "engagement": 4,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "57479a3ea070456b",
      "eventId": "auto-a46708103d57f6a1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwKAsv-_4w_P9YhdRd4AaABAg",
      "date": "2026-12-16",
      "text": "Amit amit, jauhkan keluarga kami dari pinjol",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 14,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "8d0136faf86888ee",
      "eventId": "auto-0ff31c6653def7f9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugym2aZl7GZ2U2ty9Ep4AaABAg",
      "date": "2026-12-16",
      "text": "Bang bahas akulaku dong saya rencana mau galbay ....saya daerah bandung timur",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 9,
      "id": "5e0e255bc20d7e89",
      "sentiment": {
        "risk": 64.7,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2d27081f0fdc05b1",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxCo6Wnw9y-kDPY1xZ4AaABAg",
      "date": "2026-12-16",
      "text": "Bismillah, mau kk dana kagetnya untuk bayar spp anak yang sudah nunggak 2 bln supaya bisa ambil rapot😢",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "52b2a1452774e6e6",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ab9832ee5681b638",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "GpVZMvFi9SU",
      "date": "2026-12-16",
      "text": "DATA BUSUK CAIR?! Pinjol Mudah Cair 2026 ke DANA - Pinjol Tanpa Slik OJK Cepat Cair ke Seabank",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 24203,
      "id": "6cd96db46fb7d5d2",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d4269488262916e7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgymaFEOxifEClZP1Vt4AaABAg",
      "date": "2026-12-16",
      "text": "Dia ini BKN DC tp mbak Emon alias bank harian!!",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 5,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 50.0
      },
      "id": "6896590a231362cd",
      "eventId": "auto-74f7f3faec80fdcd",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw2KG43omHtNsk7W3R4AaABAg",
      "date": "2026-12-16",
      "text": "Dia sering paylater itu, karena mau limit nyentuh 50jt itu bertahap, bisa dibilang dia udah tahunan main pinjol, dia layak disebut sepuh pinjol 😂",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 127,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 50.0
      },
      "id": "fe48d5fa8b7f536f",
      "eventId": "auto-9425971c3964f14d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzGfGgHAaSVNEzJa8B4AaABAg",
      "date": "2026-12-16",
      "text": "Gw di umur 27 sekarang...\n1.gak pernah pinjol\n2.gak judol\n3.gak ngerokok\n4.gak minum yg aneh² (miras)\n5.gak punya cwo🥲\nDLL...\nprinsip gw ....klo mau beli barang ini itu kumpulin dulu uang nya (bayar tunai)",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 831,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "024df979ba85c10a",
      "eventId": "auto-680bbae27f130975",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyzVWp18MK6a5XjXNd4AaABAg",
      "date": "2026-12-16",
      "text": "Gw pernah pinjem di pinjol 25jt dgn angsuran 6 bln, asli itu 6 bln hidup gw serasa di neraka, hampir putus asa, stress dll. Intinya jauhi pinjol!!",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 8,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "b95d4e450f6154c9",
      "eventId": "auto-b5d92b6cc04da03e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzpgTb3qwiBoukg-R94AaABAg",
      "date": "2026-12-16",
      "text": "Hadir Kakang...salam TI serang banten",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 6,
      "id": "fac4c9b57a97aba1",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0c1dde815ec57cde",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw22kcpzMU0mjX9aWJ4AaABAg",
      "date": "2026-12-16",
      "text": "Hadir akang ktua",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 7,
      "id": "468be9a2bf0c0c34",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b14b0bb7c8de4d20",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyeFgG2N6FjZWB2HQp4AaABAg",
      "date": "2026-12-16",
      "text": "Hadir ketua",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 3,
      "id": "05ce3bd47879b1c8",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ce0a4c924fb2010f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzwxYtK5NQhymur5S54AaABAg",
      "date": "2026-12-16",
      "text": "JIKA HIDUPMU PENGIN TENANG , BAHAGIA, HINDARI PINJOL DAN JUDOL , BEKERJALAH DAN BERUSAHA DGN GIGIH STEP BY STEP , ATUR KEBUTUHAN HIDUP DGN BIJAK. DAN JANGAN LUPA  BANYAKIN BERDOA.",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 5,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "65384f01811fd428",
      "eventId": "auto-fd0db4147c7e741c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwd1Cu49zWdgRC2cXV4AaABAg",
      "date": "2026-12-16",
      "text": "Jangan pinjol udah, udah setahun ini gw galbay, awalnya pinjam karena nafsu pengen ngembangin usaha, tapi endingnya ya gini sekarang gw fokus kerja halal gw cicil sedikit demi sedikit alhamdulillah setengahnya udah kebayar ini masih berusaha melunasi, jadi kalau bisa jangan pernah sentuh pinjol",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 18,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 64.7
      },
      "id": "0adc92144686a0d3",
      "eventId": "auto-bddc3f3d384fbf5d",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz0CHEbp4y_aY0vvQV4AaABAg",
      "date": "2026-12-16",
      "text": "Jebakan finansial modern : pinjol dan paylater. Karna yg dirusak adalah mental dan mindset",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 7,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "3938d9a0e691fc2c",
      "eventId": "auto-25d508289e44cbe1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgywMJIkYPWhgVotRT14AaABAg",
      "date": "2026-12-16",
      "text": "Jika kabar ini memang benar, maka semoga ia lambat laun bisa terbebas dari jeratan hutang.\nJika orang ini memang baik, maka semoga ia diberikan jalan untuk melunasi hutang.\nJika orang ini memang pekerja keras, maka semoga ia memperoleh kesehatan yang mengagumkan.\n\n===============\n\nBagaimanapun hidup bergelimang hutang memang terasa memilukan.\nWalau terkadang gaya hidup mungkin faktor terdepan.\nJadi, mohon sadar diri dalam mengelola kebutuhan.\n* For Me *",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 7,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 64.0
      },
      "id": "db9e75682ce96912",
      "eventId": "auto-3b2e17665b28e04d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyTIul8yD5bp2PQzXF4AaABAg",
      "date": "2026-12-16",
      "text": "KLO spinjam aman gak bang???\nMaaf mau tanya.😢",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 4,
      "id": "8fb4cf788af7787f",
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-dcde185c71e4f0d6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwhXmxaBJ9Kxunle354AaABAg",
      "date": "2026-12-16",
      "text": "Mau bang buat bayar sekolah biar bs ambil rapot ank ..",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "d8d08cefc16e4a5a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c6b3c55478b8b9f8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy87HOhbR-CCwzQ2g14AaABAg",
      "date": "2026-12-16",
      "text": "Mau bang buat nambah modal usaha",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "6d34cf3fe10daf2f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-bc0a3f3e81e645f7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw8x_Yd1Xts1ZTxrKh4AaABAg",
      "date": "2026-12-16",
      "text": "Mau bang buat tmbh berobat ibu",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "c06808881ea43ff8",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-96da5efa05870d30",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyPEu7qs4vH3bCBlRZ4AaABAg",
      "date": "2026-12-16",
      "text": "Mau banget buat bantu ngebiayain kebutuhan rumah tanggga.. Karna ekonomi sedang menurun",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "fdea20baa70b59ae",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1e73b2964097d59b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzvSFDTEf8hfM5t5nZ4AaABAg",
      "date": "2026-12-16",
      "text": "Mau dapat daget Rp300.000 juga seperti 10 nama pemenang di video?\r\nSebutkan alasan mau saldo dana disini, Nanti saya kasih saldo dana gratis !",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 77,
      "id": "2cdf81872d22f407",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8f33a415117de48b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxKu2iPXPg4HnIIzbV4AaABAg",
      "date": "2026-12-16",
      "text": "Mau saldo dana kaks.. buat beli lauk & sayut sayuran di kosan",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "7b12bac22e01e164",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b96c8e3dc1802380",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy8vFvzWiZZrT5yQK54AaABAg",
      "date": "2026-12-16",
      "text": "NETIZEN indonesia standar ganda!!!! mo kriminal skalipun klo goodlooking termaafkan lah sm netizen",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 2,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.65,
        "lexiconRisk": 50.0
      },
      "id": "592b7a66807f56a3",
      "eventId": "auto-b26304d0a1bea70c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxHb7qgC74jcxaQpdh4AaABAg",
      "date": "2026-12-16",
      "text": "Saran jauhin pinjol mestipun Lo mampu membayar nya,ini kejadian di diri saya sendiri, pinjol gue pake buat usaha, dan usaha saya itu sukses,akan tetapi sifat rakus saya ini membuat saya mengambil pinjaman lebih besar lagi dan menambah barang dagangan lebih banyak,dan pada akhirnya usaha saya bangkrut dan hancur cuma menyisakan hutang yang hampir mustahil saya bayar ,",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 1,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.95,
        "lexiconRisk": 58.4
      },
      "id": "f30c38180d996d57",
      "eventId": "auto-faca3972412b992d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "UXrI8NtVSHc",
      "date": "2026-12-16",
      "text": "TERUNGKAP! 5 PINJOL INI BERBAHAYA BUAT DI-GALBAY!! Jangan Sampai Salah Langkah!",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 21320,
      "id": "77ea2ef7a2dd83d0",
      "sentiment": {
        "risk": 64.7,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-18994513b6dada08",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxdTz28fp3czKIArHZ4AaABAg",
      "date": "2026-12-16",
      "text": "Tagih aku kakak😂😂pasti kukasih bonus makan bakso Ampe kenyang,bensin full,plus es momoyo..enakkk kan...buruan tagih...😅😂",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 3,
      "id": "d200eefe1d65d426",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-db585c137343879b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "gVr3cBUzvEE",
      "date": "2026-12-16",
      "text": "Viral! Debt Collector Berparas Imut Bikin Netizen Gagal Fokus Saat Nagih Utang!",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 22069,
      "id": "38bf8be5e7b66c3b",
      "sentiment": {
        "risk": 71.0,
        "label": "negative",
        "negativeWeight": 3.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-940ae5d62fe5901e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxYeEmIExgfFvVxncd4AaABAg",
      "date": "2026-12-16",
      "text": "Waduh, sptnya gak cocok banget jadi debt coll, terlalu cute imut banget. 😂",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 5,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.5,
        "lexiconRisk": 50.0
      },
      "id": "49ba79b362ecc675",
      "eventId": "auto-f1f3bf77d019ab9d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyPV2ZD4c6RCVEjN4V4AaABAg",
      "date": "2026-12-16",
      "text": "Waktu pinjam gk mikir, waktu bayar juga gk mikir 😅",
      "url": "https://www.youtube.com/watch?v=3mwCNxtoGhs",
      "engagement": 9,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 50.0
      },
      "id": "63d509c16c0b012c",
      "eventId": "auto-c860d3ef82a7cab7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwW9ZrAD2pD9-TxKIV4AaABAg",
      "date": "2026-12-16",
      "text": "coba deh kak panggil bapaknya",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 0,
      "id": "7f1e16661efa1e9d",
      "sentiment": {
        "risk": 59.8,
        "label": "mixed",
        "negativeWeight": 1.4,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f3e445298059f340",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzdHwXcdJkhP0XYFbN4AaABAg",
      "date": "2026-12-16",
      "text": "jir, ngumpulin 100jt aja susahnya minta ampun, ini malah bisa sampe kena pinjol 300jt+ 😢",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 20,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "7bd702432a305e2b",
      "eventId": "auto-c173eaa9d3442611",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxPMd_LPs9GP1C0SI54AaABAg",
      "date": "2026-12-16",
      "text": "kang ini salahku sih,aku per ini telat 3 bulan bayar gojek,biasanya aku cicil berapapun itu tp bulan ini benar\" gak ada uang untuk cicil,gojek ada fc nya gak kang di semarang?tp udah di titik pasrah sih kalau memang ada fc  datang",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 14,
      "id": "9e08d67fe2a3e805",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-afabf4327b90976c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzRMUhb-Vvg69kdCVp4AaABAg",
      "date": "2026-12-16",
      "text": "lagian orang berani banget dah ngutang pinjol gitu. jangan tergiur sama cara gampang. better utang ke bank kalo emang mendesak banget. (ya usahain kalo ga butuh atau mendesak ya jangan ngutang)",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 7,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 57.0
      },
      "id": "d349727c05f092c1",
      "eventId": "auto-f1eb5ef034364f14",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzbbShPIac-d-WxDsZ4AaABAg",
      "date": "2026-12-16",
      "text": "wkwk, emg iblis ini si muklis",
      "url": "https://www.youtube.com/watch?v=8TLvojYESMI",
      "engagement": 0,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.65,
        "lexiconRisk": 50.0
      },
      "id": "846afee6f0df7601",
      "eventId": "auto-50120af9e291ac36",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwJTwWISuSVIBF23nN4AaABAg",
      "date": "2026-12-17",
      "text": "Aku dah galbay sebulan bang di duo orens,,ada wa dari blast,,mereka keluar kondar,,apa bakalan Dateng DC gak bang,,aku di medan pelosok",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 3,
      "id": "c46e60523462e73d",
      "sentiment": {
        "risk": 64.7,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7224a44d49094389",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw4v0hv8Gbq_Kh7sT54AaABAg",
      "date": "2026-12-17",
      "text": "Assalamualaikum \nMau bang buat biaya lahiran.",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "160114d338131c86",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ad88206489a47377",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx9lt7ooWovd55g-Xd4AaABAg",
      "date": "2026-12-17",
      "text": "Bang kalau lazada gimna ia",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 3,
      "id": "35498a99554fd195",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2e97a521739bfec5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy_zku_xEIsyKC_wJ94AaABAg",
      "date": "2026-12-17",
      "text": "Bang q baru di wa akulaku di tanyain JM 5 hrs di lunasi ,,,apa mau di jadwalkan datang kerumah,,,wilayah Pati Jawa tengah",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 3,
      "id": "44ec88c1b2b2fa38",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b108aaa400aa9d3a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxr6M80MLoOuZX4DQl4AaABAg",
      "date": "2026-12-17",
      "text": "Bg saya di finplus ada hutang 5juta .jatuh tempo tgl 1/1/2027  Kalo saya galbay gimana.",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 4,
      "id": "660af00082efeea9",
      "sentiment": {
        "risk": 78.7,
        "label": "negative",
        "negativeWeight": 4.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-85eb9da29aa66ce1",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw-sGEBR0XS6Qo9a114AaABAg",
      "date": "2026-12-17",
      "text": "Bismillah \n Assalammualaikum bg\nBuat modal usaha",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "77fe50f18a731124",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1b1df31dfa9388d4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwQ8fp5P9VBaRN5X094AaABAg",
      "date": "2026-12-17",
      "text": "Buat nambah² beli sepeda gayung anak... masih kurang banyak bang... \n\n\nSemoga kita semua sama sama di lancarkan  rejeki nya, di mudahkan segala urusan nya oleh Allah SWT",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "9cb0e759d3f4cb6e",
      "sentiment": {
        "risk": 43.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d9b87ba9926ca04f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwdExH26gYWGR1Viqt4AaABAg",
      "date": "2026-12-17",
      "text": "Cantiknya mbak",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 1,
      "id": "473b9d7a2c2bea32",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1d95df9eb8709bec",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgysgFkQK6VTAnjk9pl4AaABAg",
      "date": "2026-12-17",
      "text": "Dua hari lagi mau jatuh tempo di RpDana tapi belum ada uangnya gimana ya kira kira ,minjem nya cuma 1jt,",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 3,
      "id": "b960970016e57f16",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-30d217487c355a4d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxt0femj-lPmFm_EMh4AaABAg",
      "date": "2026-12-17",
      "text": "Giman mp bayar dia aza marah tapi senyum nya bikin gemes jadi ogah yang ngutang 😂😂😂❤❤❤❤❤❤❤",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 2,
      "id": "c6f72347b25f97ab",
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5056bca9797f3385",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw6vqcJjzsI6C7pCFp4AaABAg",
      "date": "2026-12-17",
      "text": "Hadir bang dari grup WA kang galbay. Bang mau nanya, klo spaylater dan spinjam jogja masih aman gak? Aku tinggal di slemannya",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 4,
      "id": "1d253ac7589fcf82",
      "sentiment": {
        "risk": 59.1,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-25c321f162d33378",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzbtQ866StE7F0Olsl4AaABAg",
      "date": "2026-12-17",
      "text": "Kak tagih ke rumahku.....🤦",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 0,
      "id": "e72cb73222d3eb91",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e8e92cd6491ccba8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz6HPoZVc2yBUGddwt4AaABAg",
      "date": "2026-12-17",
      "text": "Klo ada di sini gw bakal sengaja ulur2😂 biar sellu bertemu dan di cari2 ama dia😂",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 0,
      "id": "074203cad4317e65",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7b661530a8b9bc62",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgydGGcp6PgECr_w7ft4AaABAg",
      "date": "2026-12-17",
      "text": "Kok gemes aku hihu",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 0,
      "id": "0282b55c2dfa8eca",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-dac146128db8846b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyLUDsJFlDv6ybuCkV4AaABAg",
      "date": "2026-12-17",
      "text": "Kok mirip hidupku sekarang ya☹️",
      "url": "https://www.youtube.com/watch?v=JBtOyA5wK9Q",
      "engagement": 9,
      "id": "cc8cb0fbb89a7dca",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9db2e5aa22e50932",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxkMnTrL6A5yCQJkiB4AaABAg",
      "date": "2026-12-17",
      "text": "Ku kira beneran film komedi, ternyata dark banget gustiii",
      "url": "https://www.youtube.com/watch?v=Z5OsuuNRhn4",
      "engagement": 13,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 50.0
      },
      "id": "eb84344a0a77efff",
      "eventId": "auto-0dc44311f772123f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwj3i_wJxIlPEB_0dh4AaABAg",
      "date": "2026-12-17",
      "text": "Lagi rame nh😂❤",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 0,
      "id": "ebeebe61acfe8674",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7bae7ef7a089771d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyHkfwyExrITZd7yWV4AaABAg",
      "date": "2026-12-17",
      "text": "Langsung lamar aja deh cantik banget",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 0,
      "id": "02833bfee500202b",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cc1fc06e8e20a392",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyWeLAUrR6SxgU-h1h4AaABAg",
      "date": "2026-12-17",
      "text": "Lubis marah imut",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 0,
      "id": "40b0b455beb7df7f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-699f6b4c1c495ec1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy715yIIMipqapwMs94AaABAg",
      "date": "2026-12-17",
      "text": "Mangkanya jgn ngutang 😅",
      "url": "https://www.youtube.com/watch?v=movDuzOLTJc",
      "engagement": 673,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 57.0
      },
      "id": "63652db2e8259122",
      "eventId": "auto-f1b8216409a276aa",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxCNNDkseeoNfqrUCF4AaABAg",
      "date": "2026-12-17",
      "text": "Mau banget kak buat bayar undangan digital untukkk nikah kak 😢🥺",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "267eb4029692f89e",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9183bc29c00bc7f4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzM0DXyUMy-hsoyvjp4AaABAg",
      "date": "2026-12-17",
      "text": "Mau dong bang saldo dana \nBuat berobat ibu saya",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "69a1448ad8c517be",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-088e0500a4f1ac51",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwSDq412BD5_2juHtx4AaABAg",
      "date": "2026-12-17",
      "text": "Neng sya mau jdi nasabah nya neng... 😃😃😃👍",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 2,
      "id": "2d2fc1a7725da633",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5ae120a814b6720b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxpNrGhK6K7Z6xIPRB4AaABAg",
      "date": "2026-12-17",
      "text": "Solusi nya : Jangan Ngutang😂",
      "url": "https://www.youtube.com/watch?v=movDuzOLTJc",
      "engagement": 18,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 57.0
      },
      "id": "80394d74caf665ea",
      "eventId": "auto-4b75587c41f2a345",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwP0li2SyLX12VSny94AaABAg",
      "date": "2026-12-17",
      "text": "Tagih ke saya aja neng..ksian si nenek..😂",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 1,
      "id": "63b029094909b025",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-506910ccf19f11ef",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "JBtOyA5wK9Q",
      "date": "2026-12-17",
      "text": "Terjerat Judol &amp; Pinjol 8 Juta, Kakeknya Cuma Kasih Segelas Air Garam 🧂 #shorts",
      "url": "https://www.youtube.com/watch?v=JBtOyA5wK9Q",
      "engagement": 25555,
      "id": "128823fb68cdc2f5",
      "sentiment": {
        "risk": 64.0,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-41dff76bda81b339",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxL-2IVVtpGBxyt8iR4AaABAg",
      "date": "2026-12-17",
      "text": "Terlalu cantik untuk jadi DC",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 3,
      "id": "803ce80fbb8fd958",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e818eb80315e317b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxGw0dQFqHgz8CBgHV4AaABAg",
      "date": "2026-12-17",
      "text": "Trs kalo model nasabah kayak gini jangan sampai di talangin ntar malah susah sendiri, ngasih tekanannya sama pendekatan aja sama omongan yg halus tp sangat mengena...",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 1,
      "id": "81600d9392a7ed07",
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e379a3f775636b9a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzH0CF26pqNiIF4JNV4AaABAg",
      "date": "2026-12-17",
      "text": "Utangnya 100 ribu tapi buat persembunyian 1 jt",
      "url": "https://www.youtube.com/watch?v=movDuzOLTJc",
      "engagement": 316,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 57.0
      },
      "id": "8769b2be79b96b94",
      "eventId": "auto-04cdbbb00a13bbe3",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugzkf-BogTOy4FGmred4AaABAg",
      "date": "2026-12-17",
      "text": "bismillah semoga dapat untuk bayar utang ibu",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "7fb2ef057932917a",
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0b1b3959c254b502",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyZIbBD7sca2zrsLtx4AaABAg",
      "date": "2026-12-17",
      "text": "cantik bangeettt❤",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 0,
      "id": "7be9c679329cc635",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9854a81adc294e4e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwRSZdz_oqAzM2dS794AaABAg",
      "date": "2026-12-17",
      "text": "hebat malam lihat jendela wkwkwkkwkkkwkkkwkwkk",
      "url": "https://www.youtube.com/watch?v=JBtOyA5wK9Q",
      "engagement": 0,
      "id": "5a58fa5b8edc70e5",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1e13a6c06937cdd7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzP1huCXHpWn_x2IL14AaABAg",
      "date": "2026-12-17",
      "text": "kalo penagih kaya gini saya akan selalu buka pintu.rumah persilahkan masuk.pintu kamar apalagi.❤",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 2,
      "id": "0c2d29f70c52b25b",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cf0b498371146491",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwwtcvt0NyfIkFE9R94AaABAg",
      "date": "2026-12-17",
      "text": "kang\nsaya gabung group wa , belum di acc",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 3,
      "id": "3d404987ef45cbb0",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e97391f7ec9e0e18",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz8FSOgcaH3Ghd5ZhN4AaABAg",
      "date": "2026-12-17",
      "text": "klu aku boleh pinjam ga tapi aku bayarnya pngen tiap hari cz biar ktmu trus... 😊",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 1,
      "id": "3c74beba01778fc6",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cf68d58a9e17feaa",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz8MPDYqw6tjU4kf9F4AaABAg",
      "date": "2026-12-17",
      "text": "mudah mudahan lancar rexezinya bang jngn lupa berbagi",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "dd4e0c2099d24560",
      "sentiment": {
        "risk": 43.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-aaf859e22c2f49d4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyiqkTgK6kLBkvWPpB4AaABAg",
      "date": "2026-12-17",
      "text": "solusi yang sangat jenius hanya 1, BAYAR HUTANG NYA LOL",
      "url": "https://www.youtube.com/watch?v=movDuzOLTJc",
      "engagement": 50,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 64.0
      },
      "id": "ae33b6504119a84d",
      "eventId": "auto-3a548b0c06cf357a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxYhBv63UvIRL8_kRF4AaABAg",
      "date": "2026-12-18",
      "text": "*ITULAH YA TERKADANG ORANG-ORANG YANG BERHUTANG INI DENGAN TIDAK MEMBAYAR HUTANGNYA TANPA DISADARI AKAN MENUTUP REZEKINYA SENDIRI.. TIDAK KITA KASIH HUTANG, ORANG ITU MENGELUH SUSAH GILIRAN KITA TOLONG UNTUK MEMBAYAR HUTANG NYA PUN SUSAH..!!* 🤦‍♂️🤦‍♀️🤷‍♂️",
      "url": "https://www.youtube.com/watch?v=lnJZKl0B3Ho",
      "engagement": 7,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 64.0
      },
      "id": "9d065cc1ad3e9065",
      "eventId": "auto-de1bb6866cc8fbf7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "Ypf5tIXcx8Q",
      "date": "2026-12-18",
      "text": "100 Hari Simulasi Kota TANPA PINJOL vs Kota FULL PINJOL!",
      "url": "https://www.youtube.com/watch?v=Ypf5tIXcx8Q",
      "engagement": 49658,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 50.0
      },
      "id": "f1f85e2ee9f05893",
      "eventId": "auto-ca6927d8e45ec62d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "5Te9U-7hmlk",
      "date": "2026-12-18",
      "text": "B0B*L SEMUA PINJOL, GADAIKAN EMAS, JUAL MOTOR, SKRG PUTUS ASA",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 26486,
      "id": "c3919f020edddc42",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-92970c104b6a3f40",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzXRIQ2aXLI_KtjyHp4AaABAg",
      "date": "2026-12-18",
      "text": "Bagus dibayar bu, klo gk nanti kakak itu panggil rayap besi baru nyesel ibu lho 🤣",
      "url": "https://www.youtube.com/watch?v=lnJZKl0B3Ho",
      "engagement": 0,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 59.8
      },
      "id": "9468b385d9078341",
      "eventId": "auto-1e39cefda740e4f6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzVmoSIybZU7K1c9NJ4AaABAg",
      "date": "2026-12-18",
      "text": "Bang adakami ada DC lapangan nya kh",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 4,
      "id": "97e8372325bcebbe",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-09547d40d822bc38",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyCacaZaHC8e4yXH7F4AaABAg",
      "date": "2026-12-18",
      "text": "Bang kalo easycash sama sea bangdaerah Jawa Tengah tegal di galbay aman ga, dan ada dc ga bang",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 3,
      "id": "10d4c93aa12c50b0",
      "sentiment": {
        "risk": 59.1,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-22781a998cb553b5",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyjOyvRt9osVDlSdgh4AaABAg",
      "date": "2026-12-18",
      "text": "Bank plecit ya",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 0,
      "id": "d652501145774fdd",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f090e8760b8b89b9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "2BX47JsKIV4",
      "date": "2026-12-18",
      "text": "Bayar Utang Minimal Mah",
      "url": "https://www.youtube.com/watch?v=2BX47JsKIV4",
      "engagement": 47418,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 57.0
      },
      "id": "351db35dd65fd445",
      "eventId": "auto-c2989f2adeddd723",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwNiKGUh8ZA1bVRApR4AaABAg",
      "date": "2026-12-18",
      "text": "Brain Recovery adalah seri video program pemulihan otak (neurosains).\nProgram khusus menyembuhkan otak yang rusak karena adiksi judi online.\nMe-reset otak agar dapat pulih kembali, menghilangkan dopamin negatif dan mengembalikan sistem otak yang lemah. \n\nJoin Program Brain Recovery disini  https://bit.ly/Brain-Recovery3",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 2,
      "id": "528fb141d96d3c51",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4612eceb6d1a8999",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw-Bz4tD8hPt7qfgUJ4AaABAg",
      "date": "2026-12-18",
      "text": "Buat byr tagihan kredit bg jatuh tempo kurang 500",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "ff2f5096e472e6de",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a311652430a3d509",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxuYl_Bhhjh2VQXInV4AaABAg",
      "date": "2026-12-18",
      "text": "Bukan'y ini Vidio Lama bang 😅😅",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 1,
      "id": "2d82acb2021b9f37",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-38aea520ce53efd7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxmSmjkQsziz9wWvip4AaABAg",
      "date": "2026-12-18",
      "text": "Gak bisa ewalet kah bang",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "21101f80bb140626",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-eee03ef1db517c3c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx0DUs6giPyWmR066p4AaABAg",
      "date": "2026-12-18",
      "text": "Gaskeun Pak Kapolri yg baru...",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 8,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "724d28fa1b1b92d0",
      "eventId": "auto-b33e261c1ba13d5a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyC-7o4hGM6t-y5wD54AaABAg",
      "date": "2026-12-18",
      "text": "Kak maaf daerah jatim tulungagung ada dc gak kak",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 3,
      "id": "881799f5337b266a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9f46f27eb6cd6e09",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw0AFc9lQwf-QA8JFh4AaABAg",
      "date": "2026-12-18",
      "text": "MENDING DI CERAI ,PERCUMA ORANG KEK KAMU GABAKAL BISA BERHENTI SLOT",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 7,
      "id": "168d9eb64fe7170f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9b8a2c42bb3194ab",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxnBLHCqE2colT_h0t4AaABAg",
      "date": "2026-12-18",
      "text": "Main Judol itu kalau menang seneng kalo kalah Nyesek tapi banyak nyesek nya daripada senengnya 😂",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 5,
      "id": "3ee84f187c30cdd4",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-066fed73533b6b3c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyhoBl1GmCIPmEBwRN4AaABAg",
      "date": "2026-12-18",
      "text": "Pinjaman harus dilunasi, tidak peduli sampai kapan pun, bahkan hingga kamu meninggal dunia.",
      "url": "https://www.youtube.com/watch?v=lnJZKl0B3Ho",
      "engagement": 0,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 44.4
      },
      "id": "db8702c840153686",
      "eventId": "auto-88b0fbe3dad1d472",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "QqxoWII5UA8",
      "date": "2026-12-18",
      "text": "SIKAT HABIS TANPA KOMPROMI! Bandar Judi Online, Pinjol Ilegal &amp; Narkoba Jadi MUSUH BERSAMA!",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 112677,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.75,
        "lexiconRisk": 60.5
      },
      "id": "33e83a1ab0f42e44",
      "eventId": "auto-6ffdc8facf06855a",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxNGPAMlxzAvL_ipWx4AaABAg",
      "date": "2026-12-18",
      "text": "Sehat trus bang di limpahkan Rezki di panjangkan umur nya, meski pun g dapet gpp yg prnting s mau pada sehat\" semua.",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "c5fa94f326ba725b",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a50543e10c12c65c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxHJYq_WLpPnAMMoad4AaABAg",
      "date": "2026-12-18",
      "text": "Semoga cepat sembuh",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 2,
      "id": "2ea6a06385c7cec0",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-70f78c265a512f4b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxeGKPu-cs1VFfiqkB4AaABAg",
      "date": "2026-12-18",
      "text": "Solusi yg lebih simpel : Gausah ngutang",
      "url": "https://www.youtube.com/watch?v=movDuzOLTJc",
      "engagement": 0,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 57.0
      },
      "id": "457b1afd36987dcf",
      "eventId": "auto-0a12109396382fbb",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz6lfHVddfjxd2kA4R4AaABAg",
      "date": "2026-12-18",
      "text": "alhamdulillah,hidup saya sudah lepas dr jeratan judi online.. hidup bangkit lg.. ekonomi jg sudah membaik.. makasih mas imam atas video² ketololan penjudi",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 7,
      "id": "19d17f6f380ae7a8",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7e56a0bc2a74fc65",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy-atSkIh2z2M1zm5h4AaABAg",
      "date": "2026-12-18",
      "text": "bismillh dapat, buat ongkos merantau ke bali",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "8d1d91d19b79345a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-21b6f791f88862a5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxrZQGShCckX127bZR4AaABAg",
      "date": "2026-12-18",
      "text": "saking susah nya cari kerja",
      "url": "https://www.youtube.com/watch?v=lnJZKl0B3Ho",
      "engagement": 8,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "5ac942284d5e5b9d",
      "eventId": "auto-dd82292c556acda9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzBJiBtxiu8m2cdo454AaABAg",
      "date": "2026-12-19",
      "text": "27:36 Air mata penjudol,.. \nAir mata buaya Luhh",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 0,
      "id": "577244450cfa2377",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6ab1429bc9c032df",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxm4FczXi6tVhc0sUB4AaABAg",
      "date": "2026-12-19",
      "text": "5X",
      "url": "https://www.youtube.com/watch?v=T76vT4xENfQ",
      "engagement": 2,
      "id": "e87f654a55b70504",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ff6a421c6ea3b401",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugza4blKYpXZKhoyqsJ4AaABAg",
      "date": "2026-12-19",
      "text": "Air mata penjudol,.. \nAir mata buaya Luhh",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 2,
      "id": "73d71c1546d13a3f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8d81160619c53dbf",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxiticwZQTuE2dVt2F4AaABAg",
      "date": "2026-12-19",
      "text": "BUD KO SEKARANG GAK ADA VIDIO BARU SI , LAMA SEMUA ?",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 5,
      "id": "242aad1cf14f4cd0",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5428c1a257276d31",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzDztA0C_voTT26Hxh4AaABAg",
      "date": "2026-12-19",
      "text": "Bang AKULAKU, ADAKAMI ada FC lapangan gak kota Jambi.",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 3,
      "id": "7836b5aa040953b5",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4f0cf4a5a4d1ff51",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "Ov00z3VLexE",
      "date": "2026-12-19",
      "text": "Bangun-bangun, utang pinjol Rp 18 juta sudah menunggu — dan itu bukan utangmu. 😱",
      "url": "https://www.youtube.com/watch?v=Ov00z3VLexE",
      "engagement": 25711,
      "id": "f6e944695d93273a",
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-dddadf3c17e2bad1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwMqdMXKStU9AufKtN4AaABAg",
      "date": "2026-12-19",
      "text": "Buat modal usaha orang tau mau beli kerupuk mentah terus di jual lagi bang plis 😢😢",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "791f00c7d9383d33",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-96014b5ad6e45304",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyPfh-Fm-THeUeqkIR4AaABAg",
      "date": "2026-12-19",
      "text": "Cari hobi biarpun mahal yang penting gak bikin menyesal. Contohnya suka beli game ps, pc, Dan switch. Walaupun jarang di mainin😅😅",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 2,
      "id": "ae6d7d544571b85b",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8511447f24ea9cdd",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwE9mmNsdqzw7AZC794AaABAg",
      "date": "2026-12-19",
      "text": "Di FB banyak bener pada live slot",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 1,
      "id": "353f5c361e6bdeef",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0fda9ead31e68873",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzOtuCMYFnmb1DlIhp4AaABAg",
      "date": "2026-12-19",
      "text": "Doa sebagian besar rakyat Indonesia dikabulkan, rakyat sudah muak dgn narkoba, berantas sampe akar2nya dibumi pertiwi. Terimakasih pak Kapolri Suyudi Ario Seto.",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 4,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "93705ad00e7012c0",
      "eventId": "auto-e13872435077d5d2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzfayD6wPNmF1h5mbR4AaABAg",
      "date": "2026-12-19",
      "text": "Emang ada ya DC cuma fokus ke 1 nasabah doang 😂",
      "url": "https://www.youtube.com/watch?v=movDuzOLTJc",
      "engagement": 0,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 50.0
      },
      "id": "a178bdce6ed865ed",
      "eventId": "auto-f69dba5c6b5832f7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwUPdX-pXYhlKPrd5x4AaABAg",
      "date": "2026-12-19",
      "text": "Enak suara dan pembawaannya adem, cuma kadang artikulasi pengucapannya suka kurang jelas, jadi suka di mundurin lg videonya. 😄✌",
      "url": "https://www.youtube.com/watch?v=AtzoDDxiJ68",
      "engagement": 0,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "10105b1b10b078c7",
      "eventId": "auto-17842baaa4b1ffba",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwb1zjr4-4A28RHk5Z4AaABAg",
      "date": "2026-12-19",
      "text": "Gas jangan kasih kendor pak kapolri ❤ berantas sampai ke akarnya 💪",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 19,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "5ad9c48bc1f75843",
      "eventId": "auto-322c028f4749f7b4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzjntOGDJxsY2PE4dd4AaABAg",
      "date": "2026-12-19",
      "text": "Hadapi pak..kami rakyat yg mau bersih bersih mendukung bapak",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 5,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "f4608d451fa47683",
      "eventId": "auto-818566752283fec9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugzul8CSF31fOwruAul4AaABAg",
      "date": "2026-12-19",
      "text": "Ini baru kapolri yg tegas tajam keatas tajam kebawah tdk pandang bulu apa itu jendral,penjabat tinggi harus juga dpr yg korupi",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 3,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "c4b501731f464ece",
      "eventId": "auto-00c827fde6934f1f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzqYV0mAqEs3qQGfed4AaABAg",
      "date": "2026-12-19",
      "text": "Ini baru pemimpin sehat selalu",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 26,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "08dd56908586bb7b",
      "eventId": "auto-80e85332d615cdfa",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy7YQrXXIkVHh16Iy14AaABAg",
      "date": "2026-12-19",
      "text": "Jadi Artis aja deh ..kak.",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 0,
      "id": "e8687dc37941e9b4",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2331d9f3e91217b2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxVDRI9sGZJK5OmmWR4AaABAg",
      "date": "2026-12-19",
      "text": "Jangan TAKUT PAK KAPOLRI  YG JUJUR DAN AMANAH RAKYAT BERSAMA MU. AMIIIN",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.9,
        "lexiconRisk": 44.4
      },
      "id": "389f17444c5fc1f3",
      "eventId": "auto-841e8806fd30885c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwHyGtBbPWDC6C93YV4AaABAg",
      "date": "2026-12-19",
      "text": "Jangan cuma sikat harus di dor",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 24,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "775b668c66f3e4c6",
      "eventId": "auto-74ccfbbbd7673066",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw8fedPUfIbedo36ul4AaABAg",
      "date": "2026-12-19",
      "text": "Kapolri Bp,Suyudi bangsa Indonesia berhutang kebaikan karena Terselamatkan Regenerasi Muda bangsa Indonesia,Terima kasih Pak,dan sehat selalu.❤",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 1,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 64.0
      },
      "id": "c83e2d37740f8db0",
      "eventId": "auto-5057449d9e4b2f79",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "n845qWWAOgc",
      "date": "2026-12-19",
      "text": "Kapolri DC meresahkan akan ditindak masyarakat cukup buat laporan ke polisi",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 71189,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "a1fdfa102d94e078",
      "eventId": "auto-60b77fd14ebac0a1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwxIByArGtpngjPzlZ4AaABAg",
      "date": "2026-12-19",
      "text": "Kapolri tegas anti sogoan dari bandar narkoba",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 17,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "0a4d22a9cb568b25",
      "eventId": "auto-83b79f3a9ac5a61d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxoDTEze51QBw0H73l4AaABAg",
      "date": "2026-12-19",
      "text": "Kisahnya persis seperti saya mas imam",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 2,
      "id": "cd990c5700b72e1d",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ed00c7e7e05bb4d6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugyt5lnd9FOYG2rR9IV4AaABAg",
      "date": "2026-12-19",
      "text": "Kok GK pernah dengar kata2 yg begini dr kapolri lama JD kerjanya ngapain aja ya gua udah capek2 ngasih pajak.",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 16,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "43235b1e8ebd76b3",
      "eventId": "auto-0374eacfdda9f91a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwpbo3uNitfq71tE8d4AaABAg",
      "date": "2026-12-19",
      "text": "Maju terus BPK kapolri",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "f4a76db4fc7d5914",
      "eventId": "auto-2afebe1e8fe61546",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwFPO_7Z_cnNLHV5Kl4AaABAg",
      "date": "2026-12-19",
      "text": "Mantab jendral ..Alloh bersama bpk .insa alloh gak ada yang mampu mempu melawan bpk kalau dilindungi alloh",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "e35a47fd0657df64",
      "eventId": "auto-05f0066b47a1b258",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwAMS8l2Hwp3qdegLF4AaABAg",
      "date": "2026-12-19",
      "text": "Mantap pk Suyudi tutup semua pinjol supaya rakyat Indonesia tentram dan lebih mandiri",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 6,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "a4427e1c947a2eea",
      "eventId": "auto-24050c6957546813",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxpTwiEdOzlVaSE9MR4AaABAg",
      "date": "2026-12-19",
      "text": "Mantap, hajar terus, sapu habis para perusak masa depan rakyat Indonesia., ❤❤❤❤",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 15,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "2ae41fa4d93b25f5",
      "eventId": "auto-6d1fabe1bca98369",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx5YOTVDAaVhohOcax4AaABAg",
      "date": "2026-12-19",
      "text": "Mantap...👍.Narkotika merusak\nMental anak bangsa..jadi pemalas, sensitive juga punya jiwa temperamental.\nSikat agar jadi negara yg di ridhoi Alloh swt",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 2,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "63cd27293f339bfb",
      "eventId": "auto-d91fc672d879a9a2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzoAvAu7FIVqWKtewJ4AaABAg",
      "date": "2026-12-19",
      "text": "Masyaallah.. mantap pak kapolri lanjutkan selamat kan anak anak Indonesia dari barang haram yang merusak generasi muda Indonesia",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 1,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "65defeed45d4dc73",
      "eventId": "auto-c6f3aa0ea37cefeb",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "T76vT4xENfQ",
      "date": "2026-12-19",
      "text": "Mobil Ini Bisa Nempel di Dinding?! Gini Cara Kerjanya 🚗",
      "url": "https://www.youtube.com/watch?v=T76vT4xENfQ",
      "engagement": 25601,
      "id": "856860617b2dadf6",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-403ebd6883def8b9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz3ZuTsarDlhm6CLX14AaABAg",
      "date": "2026-12-19",
      "text": "Mudah²an garang seterusnya... bukan hanya 100 hari pertama ❤",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 4,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "65063131c0605c3b",
      "eventId": "auto-2121dbffb5a90c3c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw-OchMV5wQk6BeObx4AaABAg",
      "date": "2026-12-19",
      "text": "Pak Suyudi ❤❤❤\nBerjuang untuk kesejahteraan dan kemakmuran rakyat.\nMantap 👍🇲🇨👍",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 23,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "2f8c945777f7d645",
      "eventId": "auto-b554d0e688b4b184",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzlHDeUJq-S4zqqslB4AaABAg",
      "date": "2026-12-19",
      "text": "Saluuut dgn kinerja Kepolisian saat ini yg dipimpin Kapolri Bpk Suyudi... semoga indonesia terbebas dari narkotika...bravo pak Suyudi ❤❤❤",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 1,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "c8f92b821aca7bc2",
      "eventId": "auto-9f5d6e3458d13658",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzTdLDb8sBnmYNPVFR4AaABAg",
      "date": "2026-12-19",
      "text": "Sampe sgtunya tuh DC😭.. Yg ngutang jg apalahh",
      "url": "https://www.youtube.com/watch?v=movDuzOLTJc",
      "engagement": 0,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 57.0
      },
      "id": "9bede3c987ce4f4d",
      "eventId": "auto-44ea6fdfe507b812",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxk2uNrwFSFC7zsJgJ4AaABAg",
      "date": "2026-12-19",
      "text": "Selain pinjol,banyak warga yang terjebak hutang perseorangan tapi suku bunganya berjalan walau udah lunas,apakah ini juga bisa dilaporkan,kemna Pak laporannya,apakah pembersihan oknum sudah sampai tingkat sektor?",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 1,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.7,
        "lexiconRisk": 64.0
      },
      "id": "09056ded57ceeb7b",
      "eventId": "auto-9f1f0377a432c93a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx1_3wSwaPG61IJkyR4AaABAg",
      "date": "2026-12-19",
      "text": "Semoga niat baik BP.kapolri beserta jajaran di mudahkan oleh Allah SWT .. dalam menjalan kan tugas kami masyarakat insyaallah pasti mendukung dan mendoakan yg terbaik buat BP berserta jajaran bravo Polri kami msyrakat bersama polisi",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "db18a162948dc3e2",
      "eventId": "auto-f3d278d1c0c81bf2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw2Nj8U4sCD57tYDg14AaABAg",
      "date": "2026-12-19",
      "text": "Semoga selalu sehat tetap sukses memberantas orang yang zalim pak\nSemoga Allah membantu tugas nya \nUntuk kebenaran pak hanya takut kepada Allah SWT amiin",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 2,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 44.4
      },
      "id": "e3e59ed3ee29373b",
      "eventId": "auto-1ef30808308c68d2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy2SPagMCMJYDIglkF4AaABAg",
      "date": "2026-12-19",
      "text": "Smoga DC pinjol segra ketangkap....",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "b2730fe7de6c0fcd",
      "eventId": "auto-c63705b1fd6aa560",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwKzLN4rRNqchS-wK94AaABAg",
      "date": "2026-12-19",
      "text": "TEGAS 👍 tanpa pandang bulu",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 7,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "3751e5ae8a899c6f",
      "eventId": "auto-960cfe97aada4e56",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxAh7PfizzgMizpR6R4AaABAg",
      "date": "2026-12-19",
      "text": "Top, Alhamdulillaah ada Kapolri yang Amanah dengan tugas dan kewajiban nya. Semoga selalu dijaga kesehatan dan terjaga amanah karena Rahmat Allah Subhanahu wataala...dan Ridho Allah SWT",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 1,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.9,
        "lexiconRisk": 33.9
      },
      "id": "a7677c51f8748725",
      "eventId": "auto-5547278ff21d3a13",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxmS3wGqBkGQTB2yON4AaABAg",
      "date": "2026-12-19",
      "text": "Tu..👉 coba lihat wajahnya,\nhiiiiiihhhhhh...🤣🤣🤣🤣",
      "url": "https://www.youtube.com/watch?v=gVr3cBUzvEE",
      "engagement": 0,
      "id": "3f9c38f7b0098a68",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9a3ef498d88f0e65",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugyx8SUApER_IWEs9MV4AaABAg",
      "date": "2026-12-19",
      "text": "Wiiiihhh... Mantap ini baru kapolri idaman rakyat",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 66,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 44.4
      },
      "id": "7ec585d0fa41a032",
      "eventId": "auto-f64ff6c157090b56",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxRwcNyuW8oJLlx4ER4AaABAg",
      "date": "2026-12-19",
      "text": "Ya Allah Lindungilah pak Kapolri Suyudi dalam menjalankan tugasnya",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 4,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "c2b7a96a635ee52a",
      "eventId": "auto-3f93ccae0eedc3aa",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwOtEFoIWL1hZ3hjqh4AaABAg",
      "date": "2026-12-19",
      "text": "cara selamat,aman,dan damai = gausah maen pinjol",
      "url": "https://www.youtube.com/watch?v=movDuzOLTJc",
      "engagement": 0,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 44.4
      },
      "id": "f7fa3c6be37b4751",
      "eventId": "auto-ab2457ada0f94151",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyECuBV7LCKvvMz0RR4AaABAg",
      "date": "2026-12-19",
      "text": "g bkl berhenti klo orang udah kenl judol mh",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 0,
      "id": "82191ef03a9f51ea",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e0619b65673b02f8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyoDRXtx2hyWCHnK4J4AaABAg",
      "date": "2026-12-19",
      "text": "kita do'akan buat pak kapolri Hasbunallah eanikmal wakil nikmal maula eanikman nasiir.",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 2,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "08fceb3ea054cf4d",
      "eventId": "auto-afc6a0c744b70f1d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxl2cFMEVhfxD-SJgF4AaABAg",
      "date": "2026-12-19",
      "text": "masyah Allah moga bpk sell Allah jaga dr org\" jahat sehat sell pak syayudi",
      "url": "https://www.youtube.com/watch?v=QqxoWII5UA8",
      "engagement": 5,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "0508e09c11d9589b",
      "eventId": "auto-a4d29a03f56279a4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzezEsRDnvSC32sH5V4AaABAg",
      "date": "2026-12-19",
      "text": "pinjaman go saya baru galbay 2 hari. teror spam nya ke kondar ...itu sebar data ke kontak selain kondar ga yah kak",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 3,
      "id": "ec8957f7f97ffd7f",
      "sentiment": {
        "risk": 95.0,
        "label": "negative",
        "negativeWeight": 7.4,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5055d333bf91d35f",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw9tUeZzMszCoJzUhB4AaABAg",
      "date": "2026-12-19",
      "text": "❤❤❤KMI TDK ragu lagi langkah2 PK suyudi, maju terus pak, KMI dri belakang menyokong BPK pake doa❤❤❤❤",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 4,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "88b7823de53d6b34",
      "eventId": "auto-ee062ad4191cb9db",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwMcLixlAhtqFJCGe94AaABAg",
      "date": "2026-12-19",
      "text": "😀👏 jadinya lucu BKN galak sepertinya mak2 yng ditagih sengaja ngerjain diya",
      "url": "https://www.youtube.com/watch?v=lnJZKl0B3Ho",
      "engagement": 0,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 50.0
      },
      "id": "593b0f2bb8b30b30",
      "eventId": "auto-ab691013b524b886",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgykUFWVm3BdArGiykd4AaABAg",
      "date": "2026-12-20",
      "text": "",
      "url": "https://www.youtube.com/watch?v=T76vT4xENfQ",
      "engagement": 5,
      "id": "fb7b3ca8d29e9502",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e3b0c44298fc1c14",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy2M7eyAt5g6IMdNZx4AaABAg",
      "date": "2026-12-20",
      "text": "Adakami di daerah Tangerang ada DC lapangan GK ya bng",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 3,
      "id": "c5545c96b4f021dc",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1bb23a4871974dbd",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx4kxmpIYpgute1Heh4AaABAg",
      "date": "2026-12-20",
      "text": "Alhamdulillah saya sudah dari judol",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 0,
      "id": "556d5608d68ca8c1",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7ac7387ac1ee03e9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwdEWfooG46_abOpkV4AaABAg",
      "date": "2026-12-20",
      "text": "Bg saya buat beli token listrik bg dari kemarin udh bunyi 😂",
      "url": "https://www.youtube.com/watch?v=GpVZMvFi9SU",
      "engagement": 0,
      "id": "69abbe72af159e47",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f8bb5f0645023711",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy_UfuKxi-8DZN-e994AaABAg",
      "date": "2026-12-20",
      "text": "Gas bg lanjut pliss🎉",
      "url": "https://www.youtube.com/watch?v=Ov00z3VLexE",
      "engagement": 3,
      "id": "7767208728fc3ec0",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7588af40e7041c59",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwx2Uzqr3KN1GmdC_t4AaABAg",
      "date": "2026-12-20",
      "text": "Haddeh",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 0,
      "id": "738a5c9b480e00e8",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-38b6372793dfea58",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwQ0e7GMGYNrREF9EJ4AaABAg",
      "date": "2026-12-20",
      "text": "Hutang harus di bayar bu",
      "url": "https://www.youtube.com/watch?v=lnJZKl0B3Ho",
      "engagement": 0,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 64.0
      },
      "id": "dee37d535c43bcf5",
      "eventId": "auto-f898146d3b48e47b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyVRhVNVqUGnPlL_a94AaABAg",
      "date": "2026-12-20",
      "text": "Klu berani mengacam kehancuran lebih cepat,waktunya kebenaran BANGKIT🙏👍",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 0,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 50.0
      },
      "id": "0e1aa2820e86cf1c",
      "eventId": "auto-7de7a34e4c2603b7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz7hjYSZI4F3WEqhrd4AaABAg",
      "date": "2026-12-20",
      "text": "Lanjut part 3 nya bng no udah",
      "url": "https://www.youtube.com/watch?v=Ov00z3VLexE",
      "engagement": 3,
      "id": "83267d51e162bd07",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a05f4183d79c1c0d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxR5B-ge7Mi_xqIeBd4AaABAg",
      "date": "2026-12-20",
      "text": "Lanjut seru bet🎉",
      "url": "https://www.youtube.com/watch?v=Ov00z3VLexE",
      "engagement": 3,
      "id": "c5e390cf31fef89b",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-995db3972224ee53",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw49I7XYg6eFk2um_h4AaABAg",
      "date": "2026-12-20",
      "text": "Lanjutkan Pak Kapolri",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "7b7eb1acdd629cd0",
      "eventId": "auto-c11293f7b819fad0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "keBoRzIRg6E",
      "date": "2026-12-20",
      "text": "Pinjaman online 😂 #lucu #comedy",
      "url": "https://www.youtube.com/watch?v=keBoRzIRg6E",
      "engagement": 17789,
      "id": "52d6a23b9f38c082",
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1ca70c9e9e1829e0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "0wz-NPhM-QE",
      "date": "2026-12-20",
      "text": "Pinjol Nyasar! Satu Kampung Patungan Bayarin Utang Dito, Ternyata Salah Alamat 😭",
      "url": "https://www.youtube.com/watch?v=0wz-NPhM-QE",
      "engagement": 30226,
      "id": "59ae2a21c76a4d9d",
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9e0939870b926fbe",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxzp6lEgWD1Qi2Xry94AaABAg",
      "date": "2026-12-20",
      "text": "Roadster bukan bang",
      "url": "https://www.youtube.com/watch?v=T76vT4xENfQ",
      "engagement": 7,
      "id": "413e7872e85fccd7",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ffb7c4f0b49383d0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwU0448Zq57rdDFo3l4AaABAg",
      "date": "2026-12-20",
      "text": "Semangat terus bikin kontennya bang👍👍👍",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 1,
      "id": "776388c84f1fa81d",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-29f0c7218aa2a068",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwAXJfYwp0anBKNXm54AaABAg",
      "date": "2026-12-20",
      "text": "Siapa yang pinjol cuman beli gorengan coba 😭😭",
      "url": "https://www.youtube.com/watch?v=T76vT4xENfQ",
      "engagement": 10,
      "id": "8aa37e88c9dff035",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4236119d61af11f5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyMW20ckqBbVS4omjJ4AaABAg",
      "date": "2026-12-20",
      "text": "Udh subrek bang lanjut part 2",
      "url": "https://www.youtube.com/watch?v=Ov00z3VLexE",
      "engagement": 3,
      "id": "ee150902070f4170",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1f473e04d4d40ce2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwCvz5urA-UhNDKDRN4AaABAg",
      "date": "2026-12-20",
      "text": "Uuuyuuyuy❤️",
      "url": "https://www.youtube.com/watch?v=T76vT4xENfQ",
      "engagement": 4,
      "id": "0fbd1d6517efcbc9",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2ba26c5156fbd378",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwVhsTaARyyRmRylkl4AaABAg",
      "date": "2026-12-20",
      "text": "ada yg gak janggal, banyak yg komen \"makanya jangan ngutang\", \"mending GK ngutang\", padahal bisa aja itu adalah penjahat/kelompok kriminal yg bermodus jadi debt kolektor penipu",
      "url": "https://www.youtube.com/watch?v=movDuzOLTJc",
      "engagement": 0,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 57.0
      },
      "id": "9267b0554d66cd3f",
      "eventId": "auto-06ec083b3bb9d86b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw_eYwEpi-1zmd8Nl54AaABAg",
      "date": "2026-12-20",
      "text": "di daerah bandung, tasik dan karawang aman ga bang? temen saya ada yang nanya",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 3,
      "id": "2e87c3563aa0a79c",
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-89de00ee65a11da9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyHe9lvIhhqKsJOdsB4AaABAg",
      "date": "2026-12-20",
      "text": "saya slama ini blm bisa berhenti sedih klok kumat bisa gila susah berhenti🥲",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 3,
      "id": "340d405e6d442f22",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ecfde9660e26bf96",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzcLAA4rHAyYYhLtYx4AaABAg",
      "date": "2026-12-20",
      "text": "sebelum ramee niiihhhh\nPERRTAMAAA🎉🎉🎉",
      "url": "https://www.youtube.com/watch?v=0wz-NPhM-QE",
      "engagement": 2,
      "id": "b6f7c9d0e47ef854",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a4af9f5694b90fef",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz4jsZ2rn2C7xJRhi94AaABAg",
      "date": "2026-12-20",
      "text": "slot emnang hipnotis pling kuat merusak otak",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 0,
      "id": "f231771a316489a8",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-af57973388a7df1a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy7AplZAXBqkR_1b7p4AaABAg",
      "date": "2026-12-21",
      "text": "Akhirnya tukang bakso yg untung 😂",
      "url": "https://www.youtube.com/watch?v=0wz-NPhM-QE",
      "engagement": 2,
      "id": "722078ac2286260a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2566fcfb29ffb6de",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwXQOBEVSF5wREBGmF4AaABAg",
      "date": "2026-12-21",
      "text": "Di Indonesia perasaan selalu bangga jadi tukang judging",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 0,
      "id": "9d7dd5d7e90c6e82",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-865af94e85cd6165",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyWdpkXbXna8tGNcMh4AaABAg",
      "date": "2026-12-21",
      "text": "Hadir serang kang.....mau tanya lau di rpdana gimana amankah DC lapangan dtang gak",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 3,
      "id": "2b9e929620260081",
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d1d53071a9ea264b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyB5pfUoOWUyQ9UDyV4AaABAg",
      "date": "2026-12-21",
      "text": "Jangan takut pak RAKYAT selalu membantu dan mendukung untuk menghilangkan pinjol dari muka bumi ini.tetap semangat pak Suyudi Aryo seto.",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.9,
        "lexiconRisk": 44.4
      },
      "id": "77a9ee9ff22fa5da",
      "eventId": "auto-cbfca716ae05ba9d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwpVwXWYcqJO4zDPDN4AaABAg",
      "date": "2026-12-21",
      "text": "Jngn percaya guys itu org nya bandar,pemain pemula d kasih menang buktinya gw pemula GK pernah menang mulain dri 50 smpe jutaan.gra\" kepincut nton podcast kyk gini .",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 1,
      "id": "c43a59a4873cbdf9",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f7ae455a6d221625",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyUvewPW9NW95_KbHJ4AaABAg",
      "date": "2026-12-21",
      "text": "Maju terus buat kebenar .",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "8e0efd0544efd414",
      "eventId": "auto-6ab20c421ed501e5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy3Ko5b3iCrsHQEJRl4AaABAg",
      "date": "2026-12-21",
      "text": "Mau nanya Bang, untuk galbay gopay pinjam di kota balikpapan aman kah ?",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 3,
      "id": "b074b1c816224c86",
      "sentiment": {
        "risk": 59.1,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-84c7727947a8edaa",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxBPxzn142LnwY1q3V4AaABAg",
      "date": "2026-12-21",
      "text": "Mirip kakak gue, awalnya gali tutup lobang cuma dri circle keluarga dan pertemanan, ya lama kelamaan jd malas dong yg minjemin karna jd kyk kebiasaan, akhirnya lari ke pinjol, peminjamannya gk tinggi cuma 500-1 jt an, tpi namanya gali tutip lubang ini lingkaran setan yg gk akan pernah selesai, karna ada bunga dan tempo disana, yg awalnya receh lama kelamaan gitu terus sampai kurleb 2 thn jd numpuk sekitar 20 agen pinjol, pinjaman total cuma sekitar 30 jt bunganya nyampe 20 jt, hampir gila tpi akhirnya dibantu ortu sampai jual petak tanah, sekarang org nya merantau buat ganti rugi ortu.",
      "url": "https://www.youtube.com/watch?v=d4cDOFvafeE",
      "engagement": 1,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 44.4
      },
      "id": "f9a81ab1711bd664",
      "eventId": "auto-d1a969ec37c2c661",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxyEiUA4_y_77WoChp4AaABAg",
      "date": "2026-12-21",
      "text": "Non-pinjol VS Pinjol\n\nIklannya pun pinjol 😂",
      "url": "https://www.youtube.com/watch?v=Ypf5tIXcx8Q",
      "engagement": 7,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.65,
        "lexiconRisk": 50.0
      },
      "id": "85d9ae476af3b2a2",
      "eventId": "auto-2d21360dbc9ac4a7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxSMiaX6SvjJ64hBbJ4AaABAg",
      "date": "2026-12-21",
      "text": "Pindah ke Jakarta aja,,,, banyak yang pada mau ngutang nih,,,😅😅😅",
      "url": "https://www.youtube.com/watch?v=lnJZKl0B3Ho",
      "engagement": 1,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.65,
        "lexiconRisk": 57.0
      },
      "id": "a96e8b09078289fd",
      "eventId": "auto-88140f298e74ab8a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxFnIZG_xhKtz3oEjd4AaABAg",
      "date": "2026-12-21",
      "text": "Sehat semangat trs pak kapolri ..kami rakyat indonesia.selalu mendoakan bpk kaplri jendral suyudi..smg bpk kaplri di manapun selalu di lindungi di jauhkah dan di selamatkan dari org² yg berniat jahat..AMIN YA ALLAH YA RABBAL ALAMIN",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "bca7affca1ca3ad8",
      "eventId": "auto-ffe628ca66dff41c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyLiRswkC6JGdB9o_N4AaABAg",
      "date": "2026-12-21",
      "text": "Tentu saja main Judol itu bikin rusak saja.\n\nMakanya, pada begonya tidak teratur.",
      "url": "https://www.youtube.com/watch?v=Ypf5tIXcx8Q",
      "engagement": 0,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "4d5abdd94b84167f",
      "eventId": "auto-01fb14a012681419",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxUwtXOU-01ADn_5E54AaABAg",
      "date": "2026-12-21",
      "text": "di film ini manda gacor bngt , pas bngt ekspresi ny trus lucu bngt lgi",
      "url": "https://www.youtube.com/watch?v=Z5OsuuNRhn4",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "91473a62e9ce4629",
      "eventId": "auto-a83d76ddf0c479ec",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwnpW0ON433jn2Xe7x4AaABAg",
      "date": "2026-12-21",
      "text": "waduh parah",
      "url": "https://www.youtube.com/watch?v=5Te9U-7hmlk",
      "engagement": 0,
      "id": "c280f28f947cdca5",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6abe484dcc88ceb5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz7vh0rJ-k-VcEkdXJ4AaABAg",
      "date": "2026-12-21",
      "text": "😂",
      "url": "https://www.youtube.com/watch?v=T76vT4xENfQ",
      "engagement": 2,
      "id": "e5354bc4a099984a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e3b0c44298fc1c14",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz9JtPO03e37c8PbuF4AaABAg",
      "date": "2026-12-22",
      "text": "Alhamdulillah punya Bpk Kapolri jenderal SUYUDI Sgt Tegas CERDAS Berani Jujur Amanah Tegak Lurus TDK pandang bulu Tegakkan Hukum sehat selalu BKN nyaman , Rkyt selalu mendukung mu",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.9,
        "lexiconRisk": 44.4
      },
      "id": "37c06de370bfb323",
      "eventId": "auto-92a8917ef1b59e6e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxViy_rLLWa-mOrCJ14AaABAg",
      "date": "2026-12-22",
      "text": "Kaka tanya, saya udh jatuh tempo dana cicil sama dana instan apakah ada DC nya yang nyamperin",
      "url": "https://www.youtube.com/watch?v=UXrI8NtVSHc",
      "engagement": 0,
      "id": "326ece7e206c9861",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9b4e20b6accabe28",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy8zAY6agBHzvk2D6B4AaABAg",
      "date": "2026-12-22",
      "text": "Lanjuykan pk jgn gentar masyarakat seribu oersent mendukung dan mendo'akan bpk.beserta jjrn bpk.",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "d9911c4ce075707e",
      "eventId": "auto-ecaa3689f4539485",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugzmxwdz8S5velctorZ4AaABAg",
      "date": "2026-12-22",
      "text": "lanjut kan membela kebenaran bpk jendral kapolri suyudi.",
      "url": "https://www.youtube.com/watch?v=n845qWWAOgc",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "46f82389e6ac4e09",
      "eventId": "auto-066205d05c947f3c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    }
  ],
  "reviewRequired": true,
  "collectionDiagnostics": {
    "mode": "live_multi_source_v2",
    "successfulChannels": [
      "google_news",
      "media_rss",
      "google_trends",
      "youtube"
    ],
    "failedOrUnavailableChannels": {
      "gdelt": "'timeline'",
      "kaskus": "Kaskus hot_threads unavailable after retries: HTTP Error 429: Too Many Requests",
      "reddit": "Reddit searches failed: indonesia: HTTP Error 403: Blocked | finansial: HTTP Error 403: Blocked",
      "x": "X_BEARER_TOKEN is not configured"
    },
    "socialClassifier": {
      "method": "deepseek_credit_social_v1",
      "status": "ok",
      "inputCount": 439,
      "classifiedCount": 124,
      "irrelevantDropped": 116,
      "model": "deepseek-chat",
      "fallbackCount": 199,
      "labelCounts": {
        "NEG": 44,
        "MIX": 36,
        "POS": 44
      }
    }
  },
  "sourceMode": "live:multi-source-v2.1"
};
