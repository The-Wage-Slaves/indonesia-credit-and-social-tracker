const CREDIT_SENTIMENT = {
  "schemaVersion": 2,
  "status": "pilot-pending-human-review",
  "asOf": "2026-12-15",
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
      "detail": "Collected 336 relevant records/signals."
    },
    "media_rss": {
      "family": "news",
      "label": "Mainstream media RSS",
      "access": "public",
      "status": "empty",
      "detail": "Collector ran successfully but found no relevant records."
    },
    "gdelt": {
      "family": "news",
      "label": "GDELT volume + tone",
      "access": "public",
      "status": "failed",
      "detail": "HTTP Error 429: Too Many Requests"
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
      "status": "ok",
      "detail": "Collected 1 relevant records/signals."
    },
    "youtube": {
      "family": "social",
      "label": "YouTube videos + comments",
      "access": "api_key",
      "status": "ok",
      "detail": "Collected 474 relevant records/signals."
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
        "id": "auto-790a4addf137763a",
        "eventType": "consumer_harm",
        "severity": 0.86,
        "articleIds": [
          "388c76e63e5531bb"
        ],
        "socialItemIds": [],
        "independentSourceCount": 1,
        "domains": [
          "tribratanews.polri.go.id"
        ],
        "platforms": [],
        "hasPrimarySource": true,
        "headline": "Polda Metro Selidiki Postingan Seseorang Bunuh Diri Karena Diteror Pinjol - Tribratanews",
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
        "id": "auto-790a4addf137763a",
        "eventType": "consumer_harm",
        "severity": 0.86,
        "articleIds": [
          "388c76e63e5531bb"
        ],
        "socialItemIds": [],
        "independentSourceCount": 1,
        "domains": [
          "tribratanews.polri.go.id"
        ],
        "platforms": [],
        "hasPrimarySource": true,
        "headline": "Polda Metro Selidiki Postingan Seseorang Bunuh Diri Karena Diteror Pinjol - Tribratanews",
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
    "suppressedCandidateCount": 41,
    "acknowledgedRetained": [],
    "acknowledgedSuppressed": [],
    "pendingHighSeverity": [
      {
        "id": "auto-790a4addf137763a",
        "eventType": "consumer_harm",
        "severity": 0.86,
        "articleIds": [
          "388c76e63e5531bb"
        ],
        "socialItemIds": [],
        "independentSourceCount": 1,
        "domains": [
          "tribratanews.polri.go.id"
        ],
        "platforms": [],
        "hasPrimarySource": true,
        "headline": "Polda Metro Selidiki Postingan Seseorang Bunuh Diri Karena Diteror Pinjol - Tribratanews",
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
      "weekStart": "2026-11-30",
      "weekEnd": "2026-12-06",
      "fearIndex": 72.8,
      "dataStatus": "provisional-partial-coverage",
      "availableFormulaWeight": 1.0,
      "engines": {
        "news": {
          "score": 69.6,
          "volume": 82.4,
          "negativity": 53.5,
          "itemCount": 40,
          "negativeShare": 5.3,
          "uniqueSources": 29
        },
        "social": {
          "score": 71.5,
          "volume": 85.0,
          "negativity": 58.1,
          "itemCount": 201,
          "negativeShare": 35.5,
          "platformCount": 1,
          "engagementUnits": 308.1
        }
      },
      "components": {
        "newsVolume": 82.4,
        "newsTone": 53.5,
        "socialVolume": 85.0,
        "socialNegativity": 58.1,
        "severeEvent": 86.0
      },
      "articleCount": 40,
      "socialPostCount": 201,
      "uniqueSourceCount": 29,
      "socialPlatformCount": 1,
      "negativeArticleShare": 5.3,
      "negativeSocialShare": 35.5,
      "confidence": 0.725,
      "coverage": {
        "successfulChannels": [
          "google_news",
          "google_trends",
          "kaskus",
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
        "newsChannels": 1,
        "socialChannels": 3
      },
      "volumeNotes": {
        "news": "Pilot week-on-week ratio: 5.12x; 2/8 baseline weeks.",
        "social": "Pilot week-on-week ratio: 309.09x; 2/8 baseline weeks."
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
        "suppressedCandidateCount": 6,
        "acknowledgedRetained": [],
        "acknowledgedSuppressed": [],
        "pendingHighSeverity": [],
        "standingThreats": []
      },
      "events": [
        {
          "id": "auto-639c20ec84ce39d9",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [],
          "socialItemIds": [
            "0642e4b9137d75db"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau ngutang semangat. Saat bayar ngaku di intimidasi. Ini mental miskin.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-77af91dc424f49ad",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [],
          "socialItemIds": [
            "abb156babdae7f19"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Gegara pinjol, karir hancur Krn di teror di kantor. Ada itikad baik tapi karena diteror sampe bikin malu, akhirnya malas",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-87637f9cb3afc5d1",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [],
          "socialItemIds": [
            "d1774a632154df0c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "1 bln sblm galbay untung saya sudah dpt ilmu ini..jd selamat dr teroran dan tidak pernah isi pulsa orang lain kecuali no",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bce6d690eaa88a5d",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [],
          "socialItemIds": [
            "07de6611f5361952"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Saya juga mohon tutup PINJOL...... bunganya nyekek, nagihnya teror .... mohon banyak orang lagi kesulitan terjebak pinjo",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d25f721dac3485ce",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "159390f883e2dcfa"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "hops.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Diteror debt collector pinjol sampai diancam sebar data, jangan diam! Begini cara lapornya - Hops ID - Hops ID",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-68a5514612388be6",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "e906fbb79a0ddbf6"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "finansial.bisnis.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kesenjangan Pembiayaan Masyarakat Bikin Pinjol Ilegal Sulit Diberantas - Bisnis.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2f2f5eeaf22ccb53",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "32437cf3bdf0cf7c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "suara.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Apakah Galbay Paylater seperti SPayLater dan Kredivo Masuk Slik OJK? - Suara.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4875faad6c966ef5",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "bb8f36d521ccdf4f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "suara.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Apa Itu TWP90 dan Alasan Anak Muda Paling Banyak Gagal Bayar Pinjol - Suara.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-81d1d0b6859dd866",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "babb7002989e63db"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Video: Cara OJK Cegah Gagal Bayar & Jaga Kualitas Kredit Fintech - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e2e606f7c88ca126",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "c68539d1092e5717"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "2027!! JANGAN SEMBARANGAN GALBAY SHOPEE PAYLATER &amp; SPINJAM!",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-013122d9009c0466",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "a728e1067c5a910f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "suara.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Jangan Bayar! Apa yang Harus Dilakukan jika Kita Dijadikan Kontak Darurat Pinjol? - Suara.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-037b4de6db12f56b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "b5455c25b5ae3454"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "id.headtopics.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Komisi VIII DPR minta penyaluran zakat Baznas sentuh korban pinjol - Head Topics",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-03c5b5bdae5bff03",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0472efc882c786a6",
            "44042e4f4cf0df2a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mantap",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0564e3a1d2c9fcf6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "e1df83929ba35d7d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Terima kasih bapak , benar pak jangan biarkan pinjol hidup di indonesia karena kebanyakan Pemodal nya hidup diluar neger",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0648eb073c6a9cef",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9ae069cfd0df1fc1"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Setujuuu banget....pinjol sangat menyengsarakan...Mantab....",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0ebc85ab7d29edcd",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "28c4b42fd5549248"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Klo dapet ea lsng buat bayar wifie..kebetulan besok jatuh tempo...udh q subscribe ea bang🎉",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0f799afc5e4cf33c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c06dfa7aae9ae651"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "\"Berani berjuang itu hebat\"\nSetidaknya ada sudah bersuara pak 🎉🎉🎉",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1028d61d1a3cc3cb",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "93642ab584330ddb"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Klo merunut gw pinjol bukan masalah utamanya, malah di kondisi tertentu pinjol bisa membantu. Menurut gw permasalahan yg",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-12addc3f3dd74fa0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8a05f94eab302e6a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau bang buat bantai kakek zeus",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-134b7ee2cb13bc2b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "31705fe1cb839b05"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "akurat.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pindar Samir Ingatkan Bahaya Joki Pinjol, Korban Bisa Kehilangan Data hingga Tertipu Pembayaran - Akurat.co",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-139c2224eeca16a9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9a54df05a583c3dd"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "mantap sekali vidio tutor ini",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-151983af753b7aa7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ed15e237805740d3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Alhamdulillah BPK Kapolri Suyudi SDH menghapus\"pinjol rakyat kecil aman damai dlm lindungan mu...",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-16a82a69e9b3fc68",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9b17e06a2c86f557"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "alasan saya ingin buat tambah” modal usaha jualan di pasar",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-18014e4055553b59",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "73466eb7a786f904"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang kok gua gak DA limit nyah Harus isi saldo dulu kenapa ya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-18939a2cad3fe476",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d02c95dce34e1a1d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bubarkan pinjol. Utamakan koperasi simpan pinjam.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-19435e9fe860041f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "c0aed52372f88104"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "suaralandak.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OK Bank Gandeng Easycash Perluas Penyaluran Kredit - https://www.suaralandak.co.id/",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-19b4b272d67c5048",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "50c653c5d4510487"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "twaslnews1.twaslnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Satgas PASTI Blokir 1.489 Entitas Keuangan Ilegal - شبكة تواصل الإخبارية",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1a7c2a8ed88ff632",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6bf710114f4bbda8"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Aplikasinya download dimana bg",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1e33c8a7c66c86f0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a7d6f66df9c87c41"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Semoga lanycar jaya bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1e443a7f06ce655b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a57f74110657aa53"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Jeruk makan jeruk😂😂😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1ecaaeebec2d0ca4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "aeed4b90737c989e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "hadir mase..",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-242271aa3d8d7975",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "98e50252c2abafc4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Smoga dapat bang...  Lumayan untuk berobat... 🙏",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-26aa74188746f40e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d1f6f7c43f384ee6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hari minggu apa bisa om?",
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
            "51fd7249bc6ba2d1"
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
          "id": "auto-279c60053114900a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "371dece98064ff0d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Semoga beruntung paket lengkap kak😢\n\n\nAku gak banyak drama yg penting suport kk terus dan semua channel nya makin maju❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-29d26c627ff8ac74",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f84b096bf532fd56"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Waspada Joki Pinjol! Begini Modus dan Bahaya yang Mengintai - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2a93eb2146f9e9e9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f20e9ead809d22ac"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "benang.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Perluas Akses Pendanaan Masyarakat, Easycash-OK Bank Kerja Sama Loan Channeling - https://benang.id/",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2b029b5cc830abdc",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "bd9e0e3db9264538"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ko pas mau mausin Qris nyh.harus isi saldo dulu y",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2b0c72b5d611ec74",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "16e497b52b82bccd"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kenapa ya data data kita malah bocor .diapke sembarang orang😢",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2bf1a7c68ec871bb",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "170f56f3c64baed0"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "afu.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Indonesia Darurat Pinjol: 42 Persen Jerat Utang Online Menimpa Guru, DPR Desak Kemendikdasmen Benahi Kesejahteraan hingga Usul Setop Seluruh Bisnis Pinjaman Daring - AFU.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2c70dfbca3cad339",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "b33660ab3522e02f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "limapagi.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Cak Imin Desak Penghentian Pinjol Saat Utang Tembus Rp106,48 Triliun - Limapagi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2c91ba168d383de0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "db2fe0cd4981603c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kalau rakyat sejahtera tdk akan pinjol......",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2cfb010a0b15787e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "03f693f770134778"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pinjol yg juga berkontribusi menjamurnya judol.. banyak korbannya menderita double...",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2d4555803373ac25",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "81cbe518b6b32991"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Teruskan pak Kapolri.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2e8c4c428af1724b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "50c336139bcce930"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Jauhkan negeri ini dari riba bapak presiden..ku...❤❤❤❤❤❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3096299debbbd3e2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "873aaa104e61b946"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Moga dapat bwt susu si kembar..\nSemoga berkah bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-30a904933d0e0d1b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "23f1c152f9c709c3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kasih solusi rakyat pak, rakyat pinjam di bank kur tidak dikasih, yang ada non kur bunganya tinggi komersil...",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-323230263ca9bb54",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f72732b446212212"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "ALASANNYA KARENA KEBUTUHAN BANG NGANGGUR MAU DAFTAR KERJA BUAT BIKIN LAMARAN +ONGKOS SEMOGA KEPILIH, ALHAMDULILLAH",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-341b1e155221791c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "69908e2eee60f0f4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismilah buat beli hp baru 🎉",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3495cc2360e55a30",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d067a2e7b78d0a9d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sebenarnya kalo ke adaan darurat pinjol selusi nya , ya gitu banyak pinjam mudah banyak merka utang , kalo gua pinjol ka",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-364ef58ebf1121f9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9d67e826ca677fa4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ada Duit &quot;Salah Transfer&quot;? Jangan Langsung Balikin!  #faktaunik  #jadigini",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3baf6b91191b4c3d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "22adb1936cab87a2"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Waduh gak bisa bisa bang semua syaratnya udah saya lakuin",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3bec534a799eee04",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f17251cc0dada7bd"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Buat ongkos nyari kerja bang bantuin",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3cd598bf06e8a099",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "1236081342740893"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sehat lancar selalu bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3d035d4aca32b008",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d37080d9e34b9be4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Polri lindungi rakyat Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3e1775d40be224af",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "092af2586f70cc40"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Selalu di tolak KA pdhl GK pernah minjem",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3ffce22380067dea",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "a807e7188261ce5b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "limapagi.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Satgas PASTI Blokir 1.489 Entitas Keuangan Ilegal - Limapagi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4042e145cc69a59a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "a6bd9f5843baf051"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "inilah.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Sebut 42 Persen Korban Pinjol Berprofesi Guru, DPR Minta Pemerintah Turun Tangan - Inilah.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4069674c2663327c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c458110f29bb4590"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Alhamdulillah pak Prabowo betul2 baik tindakannya.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-40e07d212587e742",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0d53d1383f9358e9"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "fintech ini cmn ngundang masalah \nmending larang aja buat apaan ga kontribusi ke ekonomi kok \nmereka itu pemburu rente \n",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-41b77de3e10ba276",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "86d5e7fa91a96a0e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Buat setoran bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-42ba539c67a8c38f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "79f506533954d89d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Alhamdulilah mantap pak presiden",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4344ac405c4319d7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "76106ba81ceb02eb"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hallo bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-460f5ada9dbc1ab7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "272a31fa1035da49"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Buat bayar sekolh bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-47afdc4323b9ed99",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "72185c95b545fc39"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Lintah udara😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-486e6c543980b7d9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f587c23e620cf51c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillahirrahmanirrahim buat beli pempers anak lagi nganggur blum ada panggilan kerja udah 4bln 🥹😇",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-48964a64956f276c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7a7b99ec3a194764"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Cucun Usulkan Seluruh Pinjol Dihentikan, Termasuk yang Legal - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-489b8fbb9d07b7df",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "aedd3dbcdcba1e43"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "DPR Minta Semua Pinjol Legal Ditutup #pinjol",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-498aa656624f5718",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "5e9c56863c8ee2f4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Klau SDH pinjol dan narkoba di brantas kami yakin Indonesia akn damai dan makmur karna dampak hal ygdua ini sgt berbahay",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-49f3dca5e6702d5c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "75e9f555e88543f8"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Coba tanyakan kpd yg salah kirim dan atau yg mendesak agar segera transfer balik, bgmn bisa tahu pemilik no. HP salah tr",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4d1485a3b703df3d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "437b621e195ed281"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismilah buat makan di kontrkan udh ga punya uang sama sekali",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4e9e85aba6f75d7c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "61d684b60ae6d213"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "SELESAIKAN JUGA SEMUA TAGIHAN KRIDIT YG MACETNYA PAK, SEBELUM DI TUTUP, KARNA KAMI TAKUT NANTI DITUNTUT DIAKHIRAT,OLEH R",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-50a296c6266f952c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "6c92f1f20a33df48"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "opini.republika.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Ditutup, Pintu Daruratnya di Mana? - republika.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-51860f85396a6060",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "01b630b8397f9b59"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Buat bantu adik adik saya yang masih sekolah bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-530e17ce3b09a8bc",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "a4f65e36d5737cba"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Foto : 67 Persen Pinjaman Daring untuk Konsumsi, Komisi XI DPR Minta OJK Evaluasi Menyeluruh Halaman 1 - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-53804e22b1989385",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "dbcf3ee598ed9adb"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ganti mentri komdigi...kayana tidak begitu gerak cepat menerjemahkan keinginan presiden...",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-540f49da6145f547",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "b26badf3d56e1f01"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sangat mendukung memberantas semua pinjol di negara ini yang sangat mencekik rakyat lemah.🎉🎉🎉",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-540f8f32bf3bfa40",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4fa6701f754eeb76"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pertanyaan gw keknya harus pake verif wajah ga si",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-54756b93ac7fa3eb",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ab0e1e0eec53dfb6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Buat beli quokta biar bisa nongton video Abang yg bermanfaat",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-54e507076841bf5e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "84270f5f5eec0b7b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Buat beresin motor bang supaya bisa buat cari duit",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-56c0b47d50705bba",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4aeefc69e901a458"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Yg lintah darat itu pejabat & yg disenayan..",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-57c8741d850fd80c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c892a43f582b4c3d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Saya mohon dg sangaaat، Tutup Pinjol ini.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-57e38ce805e82f00",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c7672b5a88092b29"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang ga ada lgi di WA blast apa akan ada kunjungan gaa yahh ke rumah bang \nKemarin2 sering WA blast skrng udah reda aman",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-59201d582b1a6ee4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d534a7dcc4a68c5d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "semoga saya bisa dapet soalnya ga prnh prcaya tentang give away",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5995406a876c8fef",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3a6b14cb9bdcbb0c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Smoga dapat kak gw udah subscribe buat beli beras untuk nenek😇",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5a1b509f64d602fb",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "bc5a4dfda8682994"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Setuju pinjol dan payleter bubarkan saja,bunganya sangat mencekik",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5bb290eedc9250ff",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "12800b6a71dec962"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "TANPA BI CHECKING❗ PINJOL MUDAH CAIR 2026 KE DANA - PINJOL DATA PINJAMAN ONLINE LANGSUNG CAIR",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5bd64ad273b91081",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "438358723bb4c51a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "iklan pinjol di hp sangat masive, dan sangat merusak moral,mebuat yang miskin semakin miskin.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5e8f0d3b81bf759c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "52107c52c7f41fba"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Boleh bg buat beli susu anak dirumah😊",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-62c9d8e8ba09813f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "559fb4f464f17538"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pinjol n Judol ditutup ...wajib",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-658072632d3f5304",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "51a571f02eba3b03"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir bangg, penonton setia.. semoga ada rezeki nya buat ongkos berangkat kerja.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6914a15371d2a62e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "06e1b91404b832ce"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "berempat.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "94 Pinjol Resmi Terdaftar OJK Desember 2026, Cek Daftar Lengkapnya - Berempat News",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-69695cc05268a62e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "b11c3ef1abb70e90"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillahirrahmanirrahim ❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6a91e5365c33cda1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "90fa86af72dbae1a"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Mengerikan! Indonesia Sudah Darurat Pinjol - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6bf190a685693852",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "c939d01cb1d4d11b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "law-justice.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "DPR Minta OJK Evaluasi Total Pinjol - law-justice.co",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6c440fd5c69437d5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f931670a0066e35e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mudah mudahan saya dapet rezekinya amin",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6d352fbff9869e9b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ab1ab9d6ea676f71"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Persis Kya istri paman aq.. \nBaru kemarin tuh kebongkar semua nya, istri nya gengsi bngt ma temen2 ibu sekolahan.. Dia u",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6da9d9b5e71beee2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4c2cfe6814480147"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Jgn hanya pinjol tetapi renternir2 yg menyebar dimasyarakat..dan kredit2 motor/mobil, bahkan kredit rumah pun bunganya m",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6e02c5829634605f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "80b0ca58b8d1d8c7"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "suarapembaharuan.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Jokowi Punya Kekuatan Besar, KPK Tidak Akan Berani Periksa Bobby Nasution - Suara Pembaharuan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-70159982220ec53f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0ecd8ddbdae37fc4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Oke bang.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-70f82b4dfd72f38b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "1663960c1837a567"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "twaslnews1.twaslnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Daftar Pinjol OJK Desember 2026 Memuat 94 Perusahaan - شبكة تواصل الإخبارية",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7172d78ae7991a02",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f2814fa9ffb595c4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "buat beli bensin Bg,smoga dapat",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7215afd1379c2e13",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "272704eb2c72e533"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Smoga gua dpt",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-744155c2a19a7a9b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "36e2f632ae0050af"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Alhamdulillah ini br aparat yg hebat",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-74a01187d7977434",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a1be0dde469fc9d0"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Buat ongkos pulang dari surabaya ke magelang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7542257579055849",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a0f24dc16c298750"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir bang mau dana buat beli minyak",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-75c045f25213f3d0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a344ee0c6d9d0f5c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Dukung yg ilegal berantas",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-762e08daf0fc259a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a1d655729e3044fc"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Udh paket lengkap abangku semoga sukse",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7947e19a15d00fc6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "83a09a01eda84b17"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Beli alat poles bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7979703d7e830666",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "45628fe1be453324"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "bissmillah, buat bayar kos bang🙏🏻",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7996517226319eab",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f95148b015eeda40"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "67 Persen Pinjaman Daring untuk Konsumsi, Komisi XI DPR Minta OJK Evaluasi Menyeluruh - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7b643c1afe2f86ca",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "927e42d183315418"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Betul, rakyat, banyak yang terjerat hutang, harus di tertibkan.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7ba76a81d5fe4d6a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "350958cc6eaa4d04"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau bang, untuk berobat orang tua:), udah di subscribe",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7c37744dd2c08ab2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "de51c0e5823ac19e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bag liat vt gw plis",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7c887f9fec2156c1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "dc6762d879fea86b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "TUTUP SAJA PINJOL?! Ultimatum Keras Ekonom: 3 Tahun Gagal Berubah, BUBARKAN! | Wijayanto Samirin",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8345eaf2eecf62c5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d4362da472f26014"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Alhamdulillah, terimakasih pak Prabowo saya adalah korban dari pinjol",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8361bb34c54a2b44",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "81922e73c0c3acdf"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Negara 60% amburadul",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-83687bb399671882",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d24bacee6b2a0d05"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau bang aku, buat beli paket😁",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-84127831fbb57962",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d8e063f23e8653e9"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Video yg bermanfaat bagi gw yg bnr2 lg butuh tambahan dana.\nMakasih bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8559001cf322c22c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "617c66b3a0a02794"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sama judol pak mohon di hapus yg sangat meresahkan dan menyengsarakan generasi penerus bangsa Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-871d4e03803da464",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "15d8799a344a1656"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "setuju pak sekalian kpk cek oknum ojk pasti ada yg main legal smaa ilegal smaa aja bunga nya gila",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-88318697e94d6be7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "1578cf7760903139"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "jalantikus.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "12 Aplikasi Pinjaman 500 Ribu Langsung Cair, Legal dan Berizin OJK! - JalanTikus",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8b27cb7f4323b4f2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "cfe67602bda63e00"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mantap min👏🏼",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8c6639c0be94d0e1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "37344478b8cf9ddd"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Negara harus berani membubar kan PINJOL dan JUDOL.\n\nINSYAALLAH Indonesia Sejahtera.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8c8724e95b802a37",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "eec908c73f786ddf"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sikat habis praktik praktik gelap,tangkap penjara",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8ce1b1e2595afc4d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0db03c254c5cbc8e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Gini pak selama program bapak pro rakyat dan sistem pengawasannya baik dan benar kami dukung pak . . \nKami mengkritik bu",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8d333d9d68cf57d8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a967407fda1e9cb8"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Alhamdulillah..smoga bnr bnr di brantas para mafia pinjol",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8d3d6ca3176e7453",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "fac80ac45cf9124d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Brantas perusak rakyat",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8d8995e765ebf853",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a0a8fcf0b60ebb87"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ditutup saja sangat setuju👍👍👍",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8e3aea9662235873",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "1d07338507bd730f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kabar Gembira Pinjol Akan Dihapus",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8ef7828281ed6c49",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "06be849b574e2434"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "akurat.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Cara Upgrade iPhone 18 Pro ke Generasi Selanjutnya Lewat Program Kredivo pada 2027 - Akurat.co",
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
            "3b1bb1aef696c35b",
            "ab35bfa64fc38da7"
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
          "id": "auto-906b9b19261af104",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "b3734d63c0f97d4e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillah ya Allah semoga dapet rejeki disini buat beobat jalan kanker anak saya 🙂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-91551005305c4ad5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "219aa3417267d57f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Semangat ngontennya bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-92832a86976c7d43",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "88fdf4489be6e3cb"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Alhamdulillah terimakasih bpk presiden",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-92fe6234db23602c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ab1795edb1477257"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillahirrahmanirrahim semoga berkah rejeki buat beli bensin",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-93268b67bce61221",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6a6aba31d430f20d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mantabbb pak..\nMulai Indonesia bersih dari sampah judol dan pinjol.. kasihan para korban nya..merusak abak2 bangsa 😢😢",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9416ac0bb981c807",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "401bb5d150801e6c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "gathel gak onok nyatane",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-94b2475945ed3039",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "91f145998f00e143"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pinjol , Judol ,  Narkoboy dan ..... Preman, harus dihilangkan, karena sangat meresahkan masyarakat , terutama rakyat. T",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-94d7a92ff706597d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "134534c21be92274"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kenapa tidak ada demon besar, ya ada pinjol 😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-953d33c5b94a7778",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9d372c6817fad2c9"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Scripting.. pernah melakukannya dan benar terjadi apa yg aku tulis",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-98db6bbcf869297c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "61da7d75fce5453d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "elshinta.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK edukasi ratusan kader PKK dan Dasawisma Pondok Bambu tentang bahaya pinjol dan judol - Elshinta",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9b9c8f2c815ee458",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ebb6c523e471dfab"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pulang kerja duit g megang bang , bensin pun habis😢\nAlhasil dorong",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9cc1e173f98733f2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "224e1920183856d8"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kasih rakyat ekonomi yang baik Pak",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9eca248bbefefb22",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "23d80804feefcd2c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Terima kasih pinjol dihapus tp mohon utk diberikan solusi pengganti utk masyarakat yg butuh dana darurat",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9f4af4d079714481",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "aae00e28c1ce37b7"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "9 dari 10 iklan di medsos diisi oleh pinjol.  Kurang gercep sih pemerintah soal pinjol ini, memang harus ditertibkan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9f8e17e16a221a58",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2e122cb18baf8c29"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bos nya sudah untung besar ,penjarakan ,impas kan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a01c210bf770ad4a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "50d269eb119f4a65"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Setuju, tapi perlu juga bank menentukan syarat pinjaman yang mudah.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a0f6bc44a62b0677",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9a54647c9946400f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillahirrahmanirrahim semoga dapet buat bapak yg lagi di rawat di rs😊",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a2c6befd9f888363",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8926677434d561a4",
            "f42b68c2150ba89a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau saldo dana gratis seperti 10 Nama Pemenang di video?\r\nBales pin komentar ini, kasih tau kebutuhan untuk apa👇\r\n\r\nALTE",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a4787da85c8ffb8a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a136ccc3c5fc5c9f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Trimaksh pak prabowo.. Mngkin slama ini emang rakyat di dsuruh miskin sama pemerintahan dulu selama 10th",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a75bb4db4d211fe0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "01daa16aa4da5db4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Setuju aja, tapi apa alternatif nya? Saya sebagai masyarakat yang kerjaannya mengandalkan harian pendapatan nggak nentu,",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a9119165c3fbe857",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "869d50d3c6780256"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Gaji 2 Juta, Utang Pinjol 200 Juta. Tiap Malam Dia Menulis 1 Kalimat Ini",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a9c2488bdbfaa623",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8cceb711a53bc8cb"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Saya sebagai rakyat sangat setuju semua yang menyengsarakan rakyat di bersihkan semua salam waras",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a9fba03f5177a06d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "534ed7a6e70f6bd6"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tek.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Easycash Gandeng OK Bank, Perluas Akses Pendanaan Digital bagi Masyarakat yang Belum Terjangkau Perbankan - Tek.ID",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-aa32b48d546d3db1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "5366326b207f222d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Tetep ja klu blacklis ojk ditolak bos",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-aa5c441de620b3da",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "876b712ec470690a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bagus,tapi jangan cari pinjaman lagi dan tak sanggup bayar....",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ac1a60e0fcc303f7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "812270a98add67a9"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Wowo mah gk ngerti dan gk peduli jerat keuangan yg ngerusak rakyat seperti pinjol yg dia pikir ya koperasi merah putih d",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b005d7c79e7222f5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "63b8616eb370cc78"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "malam bang,buat beli token bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b00b9965385573c5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "ed919fd8feead39c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tirto.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Ungkap Ada Pengguna Pinjol Fiktif Pakai KTP Orang Lain - Tirto.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b05771791fa4beb8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "58c7bf80b1e79afc"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "suaralandak.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Catat Pinjol Rp106,48 Triliun dengan Kredit Macet 5,36 Persen - https://www.suaralandak.co.id/",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b06563bc7ef0efca",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "eb694deb1bfe5f84"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Belum dapet kerja bang, sudah mau dua bulan nganggur",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b2383f69c379c6bd",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "9836e3f5f041128a"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "deteksi.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Rp106 Triliun Disorot DPR, Hanif Dhakiri Desak OJK Evaluasi Total - Deteksi.co",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b38f13c1a1f55bf3",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7eca4eadb7e2a8a7"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Buat beli beras dirumah kak🙏",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b401e91f0d6cadfa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a519cd5ea214cce4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ada yg bisa menerangkan, bahwa pemilik no. HP yg diminta balikin yang itu adalah juga pemilik no rekening yg katanya sal",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b51a31a2fca50c85",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "fc9d084384a7680c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "floresku.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Easycash dan OK Bank Kerja Sama, Perluas Akses Pendanaan - floresku.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b52321e37d8d8291",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4e1d0845c2f00ccd"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mantap bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b6c6c2928bbbada7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f880e1562bdd8c49"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Semoga dapat daget buat kebutuhan sehari hari🙏🙏🙏🙏",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b6df6593663943b8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "23f7dfdb0ec464b3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Setuju, pinjol legal / ilegal di tutup permanen, program rusak ajari orang gali lubang tutup lubang, ngajari orang males",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b77b792b27d5061d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d691b39778bb336a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Akhsmdulillah ,, terima kasih pak prediden,, pinjol ini menyengsarakan rakyat,,  luar biasa efek menyengsarakan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b79a09bfea7a3f2f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6052344b844254db"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sepertinya sistem SDH dibuat untuk merusak rakyat,menghancurkan rkyat, agar rakyat mudah marah dan terjadi huru hara. \nP",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b7b73dbc75bc3713",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "126d3eaf27afc1a8"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "KAPOLRI RESMI TUTUP PINJAMAN ONLINE #shorts #news #kapolri #pinjamanonline",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b7e9dc134979e6b5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6316dd98089f675f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Butuh dana bang buat berobat anak.. Kalau di kasih alhamdulillah kalau engk iya sudah",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ba451192c64326a5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f0f5ac9986d27223"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ada alumni UI yang nawarkan jual ginjal utk lunasi pinjol",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bdf4616776e6868c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "cfc1cd95a89d1c8a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Setuju, karena rakyat tidak salah....\nPentingkan kepentingan rakyat,  jangan rakyat di paksa...",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-be718d3883f7267e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3aadf2d2ad8fc108"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Tutorial yang sangat bermanfaat,pas buat kita yang serba BU, semangat terus kasih info bermanfaat bang🙏",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bf7b5fecbd922936",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2a51b21ed22590ea"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Alhamdulilah sangat meresahkan masyarakat ini baru pemimpin yg. Mencintai umat ❤❤❤❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bf82ebd37c60296d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "76eab7c4ba2a2c97"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sudahlah bebaskan sajalah hutangnya para nasabah pinjol. Mereka yang terjebak pinjol adalah rakyat miskin. Toh masih jau",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bff3932c99ce63e1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9133b1648cdb8065"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillah\nBuat bayar listrik bng... Sudah lewat 1 bulan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c0e9e4b598523b66",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0e9f7021560cc24a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Nyoba kirain ACC ternyata ditolak😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c10c75c5e0fc513f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2345adae3021b567"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Punya saya tetap di tolak bang pake aplikasi itu",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c11e4ac69a193a2a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "d9ffb50c5f6cf10c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Foto : Jangan Asal Pinjam, Ini Daftar 94 Pinjol Legal OJK Desember 2026 Halaman 1 - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c19d153362d9061d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ea44d7297d277360"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Akun bi fast gk mau hidup gmn bos",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c1dea6510bc4aea4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "64ea6579295a2cf5"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "ada yang belum kebagian dana ?\r\nsilahkan balas pin komentar ini mau buat apa\r\ndan join ke tele buat info lebih cepat \r\ns",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c3f7c02cd58356eb",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "34f6b6f811d8c08c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Maju terus cak Imin  mantap",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c53b9f17658925b2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4181eba4b039cd79"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bpk kapolri baru  baru PIMPINAN POLRI SEBENARNYA BUKAN ABAL\"",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c55b18055db30bf7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "439dac68f7e39b0d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pinjol emang bukan solusi, tapi solusi terkadang butuh pinjol, itu harus dipikirin juga pak. \nIni rakyat banyak menjerit",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c57daf1519cbe131",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "920520673e13dbdd"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Knp tdk bisa muncul",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c595fe0f5b4f2efa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "a0b619cde949351f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "investor.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredivo Gandeng MAPTech Perluas Skema Pembiayaan Gadget - investor.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c6486d40bb2ccefb",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "aad8fd639ddbd418"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillah buat makan bang, 2minggu lgi sepi kerjaan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c810e703b313ced1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4c3e0639476133c2"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Cara Pinjam Uang di Dana | Cara Pinjam Dana Cicil di Dana",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c853288b21394eab",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d3fca9f5b0e974de"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mantaap pak prabowo❤❤❤👍👍👍 hapuskan rentenir on line hihihihi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c86e287736e11987",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0a20f4e31f81c745"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hoaks sdh dicobagagal",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c9066531e8d36096",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3a48379fc9156f46"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillah,,semoga abangnya dilapangkan rejekinya dan selalu diberkahi amiin",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ca8349e2bb3c6310",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3c8ca58c5211f25b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Rakyat mah akan melakukan apapun demi kebutuhan dan keinginan.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cada959c3c5e0620",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "78fdc8840db39333"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "theeconopost.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Mengapa Bank Gandeng Pinjol untuk Menyalurkan Kredit? Ini Skema Loan Channeling - The Econopost",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cb4ca4bf86cf2d49",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6ab971085587ba67"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Aseli butuh banget om baru awal bulan buat beli kebutuhan hidup😢",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cc78632f64aa3372",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "65228c7e15988ab4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Dri dulu kepengen bgt buka usaha sendiri bismillah",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ce62352f312300ca",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "eb89ce2e1b97e985"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "keren bangg konsisten teruss",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cf6bbc78ce65adb5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "355ab766b694913a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mantaaaapp Pak presiden... Menyala terus..",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d168f47d4f93b0c8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "97c474907a2448fe"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Setuju, bubarkan saja transaksi Riba, paylater, pinjam pinjam itu.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d54d0df5d475b08d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "e645367631b6e4cd"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pamer Barang Mewah Hasil Pinjol, Akhirnya Malu dan Menyesal!",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d562e7f923c2e0af",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7f67ea09e18ca420"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Tapi kok gagal bang, emang sih nama saya di ojk udah jelek gara² kredit pintar",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d63a42dce6761c5c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6d02346c0575b4d1"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Baru Rilis Data Busuk Cair ?! Pinjol Mudah Cair 2026 ke DANA - Pinjaman Online Langsung Cair",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d6c9c76550edc6c0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9d8823dccc9f238e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "PINJOL bubarkan saja bikin rakyat sengsara terjerat utang tidak sepengatuan istri maupun suami tau tau punya utang PINJO",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d6e0a3b1e60f5413",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a7367c2c23ca2c34"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Cak Imin Respons Arahan Prabowo soal Pinjol: Negara Tak Boleh Kalah dari Lintah Udara!",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d6f4aba62deb72b7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "520c1c87c5cc517f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Terima kasih pak kapolri telah membuat napas lega para korban pinjol",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d7294916ad7763b0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f827551a9a0895cf"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau dong kak untuk jajan sepatu anak",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d7bdf7681ca9aaef",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3a61036ee6d66e4b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Selama puluhan tahun belakangan ini ,rakyat sengaja dibikin mlarat spy terjebak dlm lingkaran mereka ,spy ketergantungan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-da3ba51e5a4cd37a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2a1b549f34cd9889"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "bismillah untuk bayar kosan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-db3bec39a1f3befc",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "d229ef178082f455"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "bloombergtechnoz.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "DPR Minta Pinjol Ditutup, AFPI Singgung Dampak ke Ekonomi - Finansial - Bloomberg Technoz",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-de11223c7385cd3f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7f30069e6fb960dd"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau bg buat keperluan rumah tangga...",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-de8e845f92e1b3a8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4eb6004f1385ce0c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "TANPA SLIK OJK?! PINJOL MUDAH CAIR KE DANA 2026 - PINJOL DATA BUSUK CAIR",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e01908d9e90310c7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "861e481be79c43b9"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Aku setuju agar gak ada lagi kasus gonta ganti gali lubang tutup lubang dan permasalahan keluarga pekara judi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e0323a14eff707dd",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a3446ae62bba8b87"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bng isikan  buat bayar cicilan.. Makasih❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e040e1d11eafe24c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3b1fb574e096f1b6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Alhamdulilah bapak Kapolri bapak Suyudi.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e092fa5a57a89b2e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "592dadcce1d7eba3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Gas terus pak \nBersihkan dari perusak2 negara",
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
            "f99fef4e160704be"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "👍👍👍",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e474ea36b4090941",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0152fc81428b584b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Nekat Pinjol Demi Dihargai Tetangga, Akhirnya Malah Dipermalukan dan Hidup Sengsara!",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e71ce08d2e1dd11e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f2b300fcfd31be3a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "OMON OMON",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e84f52737fd3365b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "82308c372a5143ea"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "mantap min video tutorialnya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-eae7f8b4461f5827",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "e6a6300e94b2b58c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Alhamdulillah, \nGembong Narkoba, blom smuanya di musnahin, \nSmoga kerja Kapolri Bp suyudi lbh cpt lbh baik dan semakin m",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-eeb51a4d86d1dcad",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3845eacfe5692434"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Saya butuh dana bang , buat nambahin bayar kontrakan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ef394578a2cd44e8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "92b6aff6c8837ff4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sukses ya bang channelnya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-efb108606c73ec5e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "fedcb2f373f59a8f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir bang blm kebagian dana kaget nya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f004b55e0c0ac1c4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "90e5e5150a00cf9c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "TANPA BI CECKING! PINJOL MUDAH CAIR KE DANA 2026 - PINJOL DATA PINJAMAN ONLINE LANGSUNG CAIR",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f0577b791b65e695",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "5ecf38f2a8ee9826"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang saya belum bang, saya buat beli paket internet bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f0eec1e798d36cab",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a66c34503f8d0a4d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau kak buat bayar kontrakan. Bismillah semoga ada rejekinya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f20df522df94a0a6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "fc8c91f2eb82d95d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Makasih kak tutor nya☺️",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f2b85b634a76ec98",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "21069763eae1a689"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "selular.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Asosiasi Fintech Sebar Modul Keuangan Berbasis AI untuk Generasi Muda - Selular.ID",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f5c07c564f3f79ff",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6f3fb068fabe4a9d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pinjol itu satu hal tapi judol wajib di musnahkam",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-fa4d92de3ac2f00c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8d5e728cfdc60388"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Keluargaku dan tetanggaku banyak yg rusak ekonominya,karena pinjol,merusak sangatlah merusak setuju sekali",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-fae2ef1a91902286",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "d5ee44784128a7e5"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "jpnn.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredit Pintar Ajak Masyarakat Lebih Bijak Gunakan Pinjaman Daring - JPNN.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-fc434d53954e6e7c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2a1dce405a41793a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Untuk bayar SPP anak saya bang udh 2 bulan blm bayar suami blm dpt kerja 😭",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-fccda75e57a74848",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "69d4f86689dea39f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismilaah",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ff98e7fa9806e935",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "651554f3f9e098f9"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Ajak Bijaksana Kenali Pindar, AdaKami Hadir di BFN Fest Expo 2026 - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ffb4131a0ae33bbf",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6371744d3718f2a1"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "ojk wajib dibubarkan terus dipriksa semua pimpinan dan karyawannya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "pindar-tadpole-practice-2026-07",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c7925461c9c577c3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Gw jadiin pinjol ini bahasan skripsi gw, bahas benar ga fenomena gali tutup lobangnya ini. gw downloadin semua buat jadi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        }
      ],
      "articleIds": [
        "1578cf7760903139",
        "bb8f36d521ccdf4f",
        "21069763eae1a689",
        "a728e1067c5a910f",
        "d5ee44784128a7e5",
        "a0b619cde949351f",
        "58c7bf80b1e79afc",
        "651554f3f9e098f9",
        "b5455c25b5ae3454",
        "90fa86af72dbae1a",
        "06e1b91404b832ce",
        "b33660ab3522e02f",
        "1663960c1837a567",
        "31705fe1cb839b05",
        "06be849b574e2434",
        "159390f883e2dcfa",
        "fc9d084384a7680c",
        "e906fbb79a0ddbf6",
        "78fdc8840db39333",
        "ed919fd8feead39c",
        "f20e9ead809d22ac",
        "50c653c5d4510487",
        "32437cf3bdf0cf7c",
        "7a7b99ec3a194764",
        "534ed7a6e70f6bd6",
        "170f56f3c64baed0",
        "80b0ca58b8d1d8c7",
        "a6bd9f5843baf051",
        "61da7d75fce5453d",
        "a807e7188261ce5b",
        "f84b096bf532fd56",
        "d229ef178082f455",
        "c0aed52372f88104",
        "6c92f1f20a33df48",
        "babb7002989e63db",
        "f95148b015eeda40",
        "c939d01cb1d4d11b",
        "a4f65e36d5737cba",
        "d9ffb50c5f6cf10c",
        "9836e3f5f041128a"
      ],
      "socialItemIds": [
        "b11c3ef1abb70e90",
        "ab0e1e0eec53dfb6",
        "3b1bb1aef696c35b",
        "f880e1562bdd8c49",
        "12800b6a71dec962",
        "82308c372a5143ea",
        "876b712ec470690a",
        "2e122cb18baf8c29",
        "4181eba4b039cd79",
        "fac80ac45cf9124d",
        "86d5e7fa91a96a0e",
        "a344ee0c6d9d0f5c",
        "592dadcce1d7eba3",
        "0a20f4e31f81c745",
        "126d3eaf27afc1a8",
        "8d5e728cfdc60388",
        "0472efc882c786a6",
        "d24bacee6b2a0d05",
        "d37080d9e34b9be4",
        "ebb6c523e471dfab",
        "8cceb711a53bc8cb",
        "90e5e5150a00cf9c",
        "81cbe518b6b32991",
        "9b17e06a2c86f557",
        "45628fe1be453324",
        "3b1fb574e096f1b6",
        "ed15e237805740d3",
        "a967407fda1e9cb8",
        "eb694deb1bfe5f84",
        "f17251cc0dada7bd",
        "28c4b42fd5549248",
        "4e1d0845c2f00ccd",
        "ab35bfa64fc38da7",
        "0152fc81428b584b",
        "0ecd8ddbdae37fc4",
        "ab1ab9d6ea676f71",
        "91f145998f00e143",
        "51fd7249bc6ba2d1",
        "1236081342740893",
        "a7d6f66df9c87c41",
        "eec908c73f786ddf",
        "3a6b14cb9bdcbb0c",
        "7f67ea09e18ca420",
        "520c1c87c5cc517f",
        "d8e063f23e8653e9",
        "9a54df05a583c3dd",
        "36e2f632ae0050af",
        "e6a6300e94b2b58c",
        "69908e2eee60f0f4",
        "a3446ae62bba8b87",
        "272a31fa1035da49",
        "84270f5f5eec0b7b",
        "1d07338507bd730f",
        "6a6aba31d430f20d",
        "cfe67602bda63e00",
        "7f30069e6fb960dd",
        "e645367631b6e4cd",
        "3a61036ee6d66e4b",
        "371dece98064ff0d",
        "9ae069cfd0df1fc1",
        "98e50252c2abafc4",
        "a1d655729e3044fc",
        "22adb1936cab87a2",
        "f2814fa9ffb595c4",
        "44042e4f4cf0df2a",
        "f72732b446212212",
        "9d67e826ca677fa4",
        "d691b39778bb336a",
        "ea44d7297d277360",
        "79f506533954d89d",
        "2a51b21ed22590ea",
        "c458110f29bb4590",
        "88fdf4489be6e3cb",
        "d4362da472f26014",
        "de51c0e5823ac19e",
        "927e42d183315418",
        "69d4f86689dea39f",
        "01b630b8397f9b59",
        "7eca4eadb7e2a8a7",
        "6316dd98089f675f",
        "a7367c2c23ca2c34",
        "dbcf3ee598ed9adb",
        "0db03c254c5cbc8e",
        "50c336139bcce930",
        "a57f74110657aa53",
        "4c2cfe6814480147",
        "72185c95b545fc39",
        "34f6b6f811d8c08c",
        "355ab766b694913a",
        "d3fca9f5b0e974de",
        "350958cc6eaa4d04",
        "f827551a9a0895cf",
        "a66c34503f8d0a4d",
        "8926677434d561a4",
        "f2b300fcfd31be3a",
        "61d684b60ae6d213",
        "617c66b3a0a02794",
        "3845eacfe5692434",
        "6052344b844254db",
        "272704eb2c72e533",
        "4eb6004f1385ce0c",
        "e1df83929ba35d7d",
        "23d80804feefcd2c",
        "a136ccc3c5fc5c9f",
        "3aadf2d2ad8fc108",
        "d534a7dcc4a68c5d",
        "aae00e28c1ce37b7",
        "f0f5ac9986d27223",
        "861e481be79c43b9",
        "6d02346c0575b4d1",
        "437b621e195ed281",
        "9133b1648cdb8065",
        "aad8fd639ddbd418",
        "b3734d63c0f97d4e",
        "3a48379fc9156f46",
        "f587c23e620cf51c",
        "ab1795edb1477257",
        "52107c52c7f41fba",
        "a1be0dde469fc9d0",
        "d02c95dce34e1a1d",
        "4c3e0639476133c2",
        "aedd3dbcdcba1e43",
        "a0a8fcf0b60ebb87",
        "869d50d3c6780256",
        "abb156babdae7f19",
        "c7925461c9c577c3",
        "51a571f02eba3b03",
        "db2fe0cd4981603c",
        "224e1920183856d8",
        "23f1c152f9c709c3",
        "134534c21be92274",
        "5e9c56863c8ee2f4",
        "93642ab584330ddb",
        "8a05f94eab302e6a",
        "0642e4b9137d75db",
        "873aaa104e61b946",
        "f931670a0066e35e",
        "81922e73c0c3acdf",
        "37344478b8cf9ddd",
        "9d8823dccc9f238e",
        "439dac68f7e39b0d",
        "6f3fb068fabe4a9d",
        "559fb4f464f17538",
        "03f693f770134778",
        "b26badf3d56e1f01",
        "07de6611f5361952",
        "c892a43f582b4c3d",
        "d067a2e7b78d0a9d",
        "bc5a4dfda8682994",
        "97c474907a2448fe",
        "23f7dfdb0ec464b3",
        "50d269eb119f4a65",
        "76eab7c4ba2a2c97",
        "dc6762d879fea86b",
        "2a1dce405a41793a",
        "812270a98add67a9",
        "64ea6579295a2cf5",
        "0d53d1383f9358e9",
        "401bb5d150801e6c",
        "438358723bb4c51a",
        "eb89ce2e1b97e985",
        "6371744d3718f2a1",
        "f99fef4e160704be",
        "c06dfa7aae9ae651",
        "d1774a632154df0c",
        "c68539d1092e5717",
        "a519cd5ea214cce4",
        "6bf710114f4bbda8",
        "6ab971085587ba67",
        "c7672b5a88092b29",
        "73466eb7a786f904",
        "5ecf38f2a8ee9826",
        "83a09a01eda84b17",
        "9a54647c9946400f",
        "75e9f555e88543f8",
        "65228c7e15988ab4",
        "fedcb2f373f59a8f",
        "a0f24dc16c298750",
        "76106ba81ceb02eb",
        "d1f6f7c43f384ee6",
        "16e497b52b82bccd",
        "920520673e13dbdd",
        "bd9e0e3db9264538",
        "fc8c91f2eb82d95d",
        "f42b68c2150ba89a",
        "0e9f7021560cc24a",
        "4fa6701f754eeb76",
        "2345adae3021b567",
        "3c8ca58c5211f25b",
        "9d372c6817fad2c9",
        "092af2586f70cc40",
        "219aa3417267d57f",
        "01daa16aa4da5db4",
        "cfc1cd95a89d1c8a",
        "92b6aff6c8837ff4",
        "5366326b207f222d",
        "4aeefc69e901a458",
        "2a1b549f34cd9889",
        "aeed4b90737c989e",
        "63b8616eb370cc78",
        "15d8799a344a1656"
      ],
      "_newsVolumeRaw": 40,
      "_socialVolumeRaw": 308.1
    },
    {
      "weekStart": "2026-12-07",
      "weekEnd": "2026-12-13",
      "fearIndex": 66.4,
      "dataStatus": "provisional-partial-coverage",
      "availableFormulaWeight": 1.0,
      "engines": {
        "news": {
          "score": 70.7,
          "volume": 82.4,
          "negativity": 56.0,
          "itemCount": 209,
          "negativeShare": 11.8,
          "uniqueSources": 119
        },
        "social": {
          "score": 52.0,
          "volume": 44.8,
          "negativity": 59.3,
          "itemCount": 170,
          "negativeShare": 26.9,
          "platformCount": 1,
          "engagementUnits": 239.9
        }
      },
      "components": {
        "newsVolume": 82.4,
        "newsTone": 56.0,
        "socialVolume": 44.8,
        "socialNegativity": 59.3,
        "severeEvent": 92.0
      },
      "articleCount": 209,
      "socialPostCount": 170,
      "uniqueSourceCount": 119,
      "socialPlatformCount": 1,
      "negativeArticleShare": 11.8,
      "negativeSocialShare": 26.9,
      "confidence": 0.725,
      "coverage": {
        "successfulChannels": [
          "google_news",
          "google_trends",
          "kaskus",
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
        "newsChannels": 1,
        "socialChannels": 3
      },
      "volumeNotes": {
        "news": "Pilot week-on-week ratio: 5.12x; 3/8 baseline weeks.",
        "social": "Pilot week-on-week ratio: 0.78x; 3/8 baseline weeks."
      },
      "alert": {
        "level": "amber",
        "active": [
          {
            "id": "auto-790a4addf137763a",
            "eventType": "consumer_harm",
            "severity": 0.86,
            "articleIds": [
              "388c76e63e5531bb"
            ],
            "socialItemIds": [],
            "independentSourceCount": 1,
            "domains": [
              "tribratanews.polri.go.id"
            ],
            "platforms": [],
            "hasPrimarySource": true,
            "headline": "Polda Metro Selidiki Postingan Seseorang Bunuh Diri Karena Diteror Pinjol - Tribratanews",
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
            "id": "auto-790a4addf137763a",
            "eventType": "consumer_harm",
            "severity": 0.86,
            "articleIds": [
              "388c76e63e5531bb"
            ],
            "socialItemIds": [],
            "independentSourceCount": 1,
            "domains": [
              "tribratanews.polri.go.id"
            ],
            "platforms": [],
            "hasPrimarySource": true,
            "headline": "Polda Metro Selidiki Postingan Seseorang Bunuh Diri Karena Diteror Pinjol - Tribratanews",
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
        "suppressedCandidateCount": 41,
        "acknowledgedRetained": [],
        "acknowledgedSuppressed": [],
        "pendingHighSeverity": [
          {
            "id": "auto-790a4addf137763a",
            "eventType": "consumer_harm",
            "severity": 0.86,
            "articleIds": [
              "388c76e63e5531bb"
            ],
            "socialItemIds": [],
            "independentSourceCount": 1,
            "domains": [
              "tribratanews.polri.go.id"
            ],
            "platforms": [],
            "hasPrimarySource": true,
            "headline": "Polda Metro Selidiki Postingan Seseorang Bunuh Diri Karena Diteror Pinjol - Tribratanews",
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
            "7ad1c358eadecc3c"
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
          "id": "auto-6709efe82e88dc6e",
          "eventType": "regulatory_action",
          "severity": 0.92,
          "articleIds": [
            "27e6a321cc0bb812"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "beritajejaring.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Cabut Izin Tiga BPR di Sumatera dan Kalimantan - BeritaJejaring.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-84c28ec65f4e9799",
          "eventType": "regulatory_action",
          "severity": 0.92,
          "articleIds": [
            "7c32e362ae15f4be"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "beritajejaring.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Cabut Izin Tiga BPR di Indonesia Sepanjang November 2026 - BeritaJejaring.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d5e7700320fca6c3",
          "eventType": "regulatory_action",
          "severity": 0.92,
          "articleIds": [
            "ac3a0be72ff9b31e",
            "f325fc4aea445785"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "money.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Foto : Kredit Macet Pinjol Naik Jadi 5,93 Persen, OJK Beri Sanksi 3 Penyelenggara Halaman 1 - Kompas.com",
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
          "id": "auto-594453de24482e15",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "0b391ff7b44329e3"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "integritasnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Wakil Ketua DPR Terima Aduan Korban Pinjol, Anak Ikut Jadi Korban Teror Debt Collector - Integritas News",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-790a4addf137763a",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "388c76e63e5531bb"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tribratanews.polri.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": true,
          "headline": "Polda Metro Selidiki Postingan Seseorang Bunuh Diri Karena Diteror Pinjol - Tribratanews",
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
          "id": "auto-a673ec7eab71fa31",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [],
          "socialItemIds": [
            "dd13032b00f9d435"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "knp app pinjol gada fitur bayar pokoknya saja dg catatan ttp masuk slik ojk gpp ,\nsebagian org contoh saya sndri masih a",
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
          "id": "auto-b407a83206011179",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [
            "e17175dc6aca5a67"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "katakini.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Iman Sukri DPR Minta OJK Tindak Tegas Pinjol Nakal Teror Nasabah - katakini.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b8d8cd29d6e98428",
          "eventType": "consumer_harm",
          "severity": 0.86,
          "articleIds": [],
          "socialItemIds": [
            "4a489bb6058a987c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kalau pinjol 2 teror lewat WA atau email, kita teror balik dengan gagal bayar, mereka ga bisa berkutik, dengan sendiriny",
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
            "3a82a6d24248e7fe"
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
          "id": "auto-144fcccb4ba4d6dc",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "c1dfaa0fb6745174"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "jurnalislam.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Buya Anwar Abbas: Praktik Pinjol Ilegal Sudah Masuk Kategori Perampok - Jurnal Islam",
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
            "0704cfc2652f79c2"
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
          "id": "auto-1c23caab2ed2e516",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "6362225be5152411"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "waspada.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Wapres Amran Diminta Ambil Langkah Serius Berantas Pinjol Ilegal - Waspada.id",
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
            "2b69576273e56639",
            "6f3d9d7bf0e21804"
          ],
          "socialItemIds": [],
          "independentSourceCount": 2,
          "domains": [
            "es.tradingview.com",
            "keuangan.kontan.co.id"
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
            "642ade72fa627899"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "id.headtopics.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pengamat Desak Pemerintah Basmi Pinjol Ilegal yang Menjerat Generasi Muda dan Guru - Head Topics",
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
          "id": "auto-5972148e911fbe13",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "56febfdd1d2692c9"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "belarakyat.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Daniel Johan: Wapres Amran Fokus Atasi Kemiskinan, Pinjol Ilegal dan Judi Online - Bela Rakyat",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6881c0189bc5fdfb",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "0363e9e51375d092"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "hidayatullah.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Ilegal Bukan Lagi Lintah Darat, tapi Perampok - Hidayatullah.com",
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
          "id": "auto-723d0f1e9766aab4",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "3124d0a6725a470c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tribratanews.lampung.polri.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": true,
          "headline": "Nobar Film \"Menang untuk Kalah\", Kapolres Lampung Utara Ajak Masyarakat Jauhi Judi Online dan Pinjol Ilegal - Tribratanews Polda Lampung",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8dcecc8bffddd404",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "b76b0230ed0dafb2"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kabarindoraya.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Legislator PKB Minta Pemerintah Sikat Judol dan Pinjol Ilegal - Kabarindoraya.com",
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
          "id": "auto-8e6183ed00ed3328",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "a0a4ef68844ccf07"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "hariannusa.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Sosialisasikan Raperda Pinjol Ilegal dan Judol, Hj Nanik Ingatkan Warga Waspadai Kemudahan Transaksi Digital - Harian Nusa",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a0fc1d0e9ef4c8ae",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "6e71e441208ee892"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "liputanjatim.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "5.173 Aduan Pinjol Ilegal di Jatim, FPKB DPRD Gelar Forum Kebijakan - Liputan Jatim",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b2ba455f7680b22a",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "8bba9f0517d3ec07"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "money.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Foto : Legislator Minta Pindar Tak Ikut Disalahkan akibat Pinjol Ilegal Halaman 4 - Kompas.com",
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
          "id": "auto-dac7d7598072ca85",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "382e2b137e091e7d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "mui.or.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Guru Jadi Korban Terbanyak Pinjol Ilegal, MUI Desak Kenaikan Gaji Guru Honorer | MUI - Majelis Ulama Indonesia - MUI - Majelis Ulama Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f468589ab3855fc5",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [],
          "socialItemIds": [
            "89fe76a061307229"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Shoppe itu juga jual data nasabah loh ke pihak ketiga buat tujuan penipuan, aku pernah kena, syukur belum kirim uang ke ",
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
            "a78cc6e0d02497c5"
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
          "id": "auto-fb1efdb29688e023",
          "eventType": "fraud_or_illegal_practice",
          "severity": 0.74,
          "articleIds": [
            "417b81f613954c79"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "koranpelita.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Sampaikan Pesan Kamtibmas, Kapolda Banten Ingatkan Bahaya Judol dan Pinjol Ilegal - koranpelita.co",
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
          "id": "auto-219ccdd71a75add1",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "9100e7be5745409e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Gini aj, coba ente baca aturan agreement jika ente mau buat pinjol atau bayar nanti,,,,\nAntara pemerintah dan perusahaan",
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
          "id": "auto-32e6d8886f591310",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "3ce85745c1288836"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "stabilitas.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Gagal Bayar Pinjol Melonjak Dua Kali Lipat ke 5,93 Persen, Utang Tembus Rp106,16 Triliun - Stabilitas.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-383f0b9f9736e5a1",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "ecc26a579fc99c49"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "konteks.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Tekanan Biaya Hidup Ancam Kelas Menengah Turun Kasta, Ekonom Ingatkan Risiko PHK dan Lonjakan Galbay Pinjol - Konteks.co.id - Konteks.co.id",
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
          "id": "auto-3cf7aac6387277f0",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "9621c1d5fcdeef33"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "jogja.idntimes.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kenaikan Upah Kalah oleh Inflasi, Ekonom UGM Ingatkan PHK dan Gagal Bayar Pinjol - IDN Times Jogja",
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
            "752b508efebf277c",
            "7dc5db62fdbb82e6"
          ],
          "socialItemIds": [],
          "independentSourceCount": 2,
          "domains": [
            "cnbcindonesia.com",
            "id.headtopics.com"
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
          "id": "auto-56c96d0afe07ba69",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "6e26dc638a45068b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kalo dipikir pikir kalo shopee membekukan akun shopee belanja yang galbay itu sama aja shopee mematikan pendapatan shope",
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
          "id": "auto-73f6de6a927369d4",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "ef98e6f08aaa464b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "balitribune.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Waspadai Risiko Pinjaman Daring, TWP90 di Bali Naik Tajam - Bali Tribune",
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
          "id": "auto-8bb949f0e1431211",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "79ea90ac26785ada"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "ayobandung.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Punya Riwayat Galbay, Apakah Wacana Pemerintah Setop Pinjol Jadi Kabar Baik? Ini Penjelasannya - Ayo Bandung - Ayo Bandung",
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
          "id": "auto-94a5e8d90ee0578e",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "c5c8b481743cbaa0"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Aku dulu pernah galbay di shopee, tapi udah aku lunasin semua... Puji Tuhan...",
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
          "id": "auto-b0dbd82370c64b0f",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "c06ece2ed387b268"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "id.mashable.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Gagal Bayar Pinjol Tembus Rp106 Triliun, Sudah Saatnya Indonesia Menutup Industri Pinjaman Online? - Mashable Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bd091aab0be7a922",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "b4706a97328b537a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hutang seharusnya dibayar,,,,jika mampu, jika tidak ,,,,jika kondisi negatif, suiitnya tidak ada jalan solusi kedua piha",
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
          "id": "auto-ca367828d3a881e1",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "bff529aa0a5d537c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "koranindopos.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Komisi XI DPR Desak OJK Moratorium Izin dan Penyaluran Pindar, Soroti Kenaikan TWP90 Jadi 5,93 Persen - KoranIndopos.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d52b030807d5138b",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "35e1159b836fe6ec"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kompasiana.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Mitos Anak Muda Gagal Bayar Pinjol demi Gaya Hidup - Kompasiana.com",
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
          "id": "auto-e56cc28b67e6f2ef",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "f4bac5449114f370"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Area Jawa timur aman tidak bank galbay 750rb udah 3 bulan galbay,hari ini udah ada wa 2 x tapi Ndak pernah ku buka Wanya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f04cb357c30b15c6",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [
            "e897c5e73f173e7e"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kompasiana.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Remaja, Paylater, dan Gagal Bayar: Ketika Kemudahan Jadi Jebakan - Kompasiana.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f999e2931f8cb813",
          "eventType": "credit_quality_stress",
          "severity": 0.58,
          "articleIds": [],
          "socialItemIds": [
            "10a4f7517542267b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau DC lapangan kek DC jalanan kek bahkan DC kebon pun kalo kerumah trus gada duitnya mau apa 😅 paling pulang tangan ham",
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
            "dd0700d3c1b5c1ce"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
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
          "id": "auto-05366ba87ba95036",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a2c624e8941d858d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Yg wajib, niat bayar utang. \nNulis utang udah lunas, tapi g ada niatan bayar utang itu yg bikin orang lain susah.",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-055329a3ae9a1fac",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "28b7e4ed46a7a27f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "riaureview.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Dosen Magister Hukum UNILAK Edukasi Hukum Fidusia dan Pinjol terhadap TP PKK Sidomulyo Barat - riaureview.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-07f136dc52f0effc",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d7e78ad20a7432d1"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "sy baru di wa blas masa dia ancam ke jalur hukum dr pihak management ny padahal sy gak kabur",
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
          "id": "auto-0a1967798503a905",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "9182d0d5493dfc54"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "finansial.bisnis.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Setop 1.529 Entitas Keuangan Ilegal, Mayoritas Pinjol - Bisnis.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0adaf8420c694ace",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a63536cecb582219"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Saya setuju pak",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0b42107d56320911",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c403730b6f02dd0f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pinjol memang luar biasa harus di hapuskan...😢😢😢",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-0d38e0c9840ad9a3",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "44ccc682777e4f8a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Assalamualaikum,\nKang minta penawaran di pinjol apakah bisa ya? Saya desil 5 belum pernah dapat bantuan dari pemerintah,",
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
          "id": "auto-0e17400ee2e235b1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "db3da4f035d606be"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Yaallah semoga dapet..saya do'akan tambah lancar rezekinya dan tambah lancar usahanya",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-100dc68d99b2a040",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "136cd2d77fb95ffa"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kakinews.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Menko PM Muhaimin Iskandar Dorong Penanganan Pinjol Lewat Sinergi Lintas Sektor – Kalimantan Kita - Kaki News",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1019ea123b282216",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0589bd8eed4f6913"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ko saya di tolok terus ya kenapa",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-112a45284d092fbc",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "913207b12426d961"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sudah berapa banyak berita kasus pinjol dan judol tapi pemerintah seakan tutup mata tutup telinga. Sebenarnya sangat mud",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-129311291f131517",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ec0d72fcc1cb3adc"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "bang kenapa harus topup dulu dan pembayaran dana cicil nya tidak tersedia pas udah pake qr",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-15bb308aa188513f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "b12435faa2fbd75c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Setuju..pinjol harus di hentikan...",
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
          "id": "auto-17df4f667d2bb583",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2002a66e5ac9e06f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sukurin yang demen hutang lu pada harus bayar hutang nya jangan sampai lu di kejar-kejar DC sampai rumah lu saat udah ja",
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
            "99968d3ef73990ca"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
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
          "id": "auto-1abbfc549f6c3f99",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "22f5b347fdd135c5"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kumparan.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Wakil Ketua DPR Cucun Sebut Korban Pinjol Terjerat Lewat Aplikasi Legal, Desak Tunda Izin Baru - kumparan.com - Kumparan.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1ac7b298f663b1ec",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "6d6483f27c3c52f8"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nasional.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Misbakhun Ajak Publik Cermat Bedakan Pinjol Legal dan Ilegal - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1ad7c0173237182e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7ff51b9bd36f9d55"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillah semoga saya beruntung berkah barokah amin",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1b0771232afb0985",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "935799b5a558872e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pin buat beli sepatu bola bang🙏😁",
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
            "4c25c3b50ff491a3",
            "0b7cc79df9cbb9fa",
            "6d54178734f77a35"
          ],
          "socialItemIds": [],
          "independentSourceCount": 3,
          "domains": [
            "id.tradingview.com",
            "momsmoney.kontan.co.id",
            "tradingview.com"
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
          "id": "auto-1b849a1d3a5b1501",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "5db939b14eff71cb"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Korban pinjol sdh terlalu banyak,hancur semuanya krn pinjol",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1bbc92ac45af5f03",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "76c4d50955152302"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "konteks.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Cak Imin Ungkap Langkah Konkret Setop Pinjol: Legal dan Ilegal Sangat Menyiksa - Konteks.co.id - Konteks.co.id",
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
          "id": "auto-1c49a4b04dbce984",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9a9734c7d586504b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "semoga dapat Untuk Bayar cicilan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-1d30167e33f1ea91",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0c303458ba71825a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "ya allah Mudah2an dapat...rejeki dr abangnya...buat biaya lahiran anak 🤲",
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
          "id": "auto-206aeaaa45447975",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "091dfe5a42f29731"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "integritasnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "DPR RI Beda Sikap soal Penutupan Industri Pinjaman Online - Integritas News",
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
          "id": "auto-2337c30b0ea144bf",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "c481c84b66532c8e"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cwibc.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredivo Tingkatkan Kontribusi PDB Indonesia Menjadi Rp33 Triliun - cwibc.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-239210faf9906b7d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "efe16b6e3fdb86db"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "bismillah semoga dapett,buatt makan dan kebutuhan lainn🔥🔥",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-24649219194a8274",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "2a230d25f4d0c3cc"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "finansial.bisnis.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Terima 225 Pengaduan Jasa Keuangan di Gorontalo, Pinjol Paling Banyak - Bisnis.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-248fb6157e41561b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7c1a2f0b5994f703"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "pekanbaruexpress.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pemerintah Matangkan Aksi Nyata Berantas Praktik Pinjol yang Siksa Warga - pekanbaruexpress.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-24924fec27d90a78",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "aacab7779fd4c231"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sama kaya aq ,  3 bln lalu, utang 250 jt, gaji cm 4,5 jt, utang pinjol sm kartu kredit numpuk,  baca baca do'a aja dr yt",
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
          "id": "auto-264db7e9bae6e588",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "bbbf9ce170245ef3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "BPK pejabat.  Lebih baik pinjol nya di tutup aja mengyusah kan rakyat",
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
          "id": "auto-28062262027409c1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "a2b29b9c2c78ddc9"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "beritajejaring.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredivo Catat Kontribusi Rp33 Triliun terhadap PDB Indonesia - BeritaJejaring.co.id",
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
          "id": "auto-2aa72df5cae59bfc",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "696273810e37a88b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Subcref ber x x TPI masih yooong jg bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-2b8db7b919bbe57d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "5733c472f7da2623"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillah semoga dapet, buat biaya berobat sendiri soalnya udah lama sakit, kerja udah gak bisa bg😭😭",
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
          "id": "auto-2d788a6fa2e2060b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "2931710f227b5830"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "ngawi.pikiran-rakyat.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Daftar Pinjol Legal OJK Desember 2026, Cek Nama Aplikasi Sebelum Mengajukan Pinjaman - Jurnal Ngawi",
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
          "id": "auto-30ecbab25fd3390f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "5a098eb4b400ec6b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Assalamu'alaikum\nMau saya bang, buat biaya pendidikan anak bang",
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
            "95267166cb501be4"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "ekbis.harianjogja.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Utang Tembus Rp106 Triliun, PKB Usul Penghentian Permanen Pinjol - Harian Jogja",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-395c05ec6c8fd430",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "b62d8d21e31ee584"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "limapagi.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Misbakhun Minta Publik Bedakan Pindar Legal dan Ilegal - Limapagi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-39a0aee7721e6eec",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "825fb8a9539244f9"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "money.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Foto : Easycash dan OK Bank Kerja Sama Loan Channeling, Salurkan Pembiayaan Digital Halaman 3 - Kompas.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3a1aed74c06271ab",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9f759a81e1a095c6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Beneran gak data busuk cair",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3a6d6f8d098ead17",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "5bf4205e343dd38b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "mediaasuransinews.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredivo Pede NPF di Bawah 5% di Tengah Pelemahan Daya Beli Masyarakat, Begini Siasatnya! - Media Asuransi News",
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
          "id": "auto-3b4fc94ad9727ec4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "5991297a347dec2f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "indotelko.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Easycash gandeng OK Bank perluas akses pendanaan digital - indotelko.com",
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
            "4e6b8c1ac0456725",
            "7b5043178b4a6e04",
            "11fc3ce8eae0fab3"
          ],
          "socialItemIds": [],
          "independentSourceCount": 3,
          "domains": [
            "es.tradingview.com",
            "fr.tradingview.com",
            "keuangan.kontan.co.id"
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
          "id": "auto-3e8f3242ba1907af",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "abd9296885023be1"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "SAMPAI NEKAT GADAI HP!😱 demi lunasin hutang pinjol!!",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-3eb7d284d2bce790",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7199391ccb44f0a4"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "dprd.jatimprov.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Ashari Sampaikan Tiga Agenda kepada Wapres Amran: Berantas Judol-Pinjol, Reforma Agraria, dan Lapangan Kerja - https://dprd.jatimprov.go.id",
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
          "id": "auto-41016b35a3bec228",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3b51b0b54110bfc0"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "yq Allah semoga dapet buat bayar kosan sama makan sehari\"😢",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4518341906ffb72c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "769d7487e344b171"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "katadata.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Perluas Akses Pendanaan Masyarakat, Easycash Jalin Kolaborasi dengan OK Bank - Katadata.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-454389da6d380816",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "a31b92abb38fde48"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "temanews.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pendampingan bagi Masyarakat Terdampak Pinjaman Online - TemaNews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-45c3b8ff6443d365",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f4fd645466ad900f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillah sudah paket lengkap untuk beli Pampers anak",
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
          "id": "auto-480000c2f49cc5e0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "5447caa4ae825f92"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang kan Spinjam gua tenor 3× .. Nah itu baru lunas .. Trus mau pinjam lagi kenapa gabisa? Itu kenapa ya?",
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
          "id": "auto-4d082c6513126dfe",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "06ce39666dd18c03"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "manado.pikiran-rakyat.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Easycash Perkuat Literasi Keuangan Digital di Manado, Sasar 300 Mahasiswa dan Pelaku UMKM - Manadoku",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4da5927a5c91c657",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "62b360461e0a1693"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Banyak PNS yang terlilit hutang di bank himbara, mohon perhatiannya Pak Presiden",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4ea38fe4f1095b8f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "5e1a71c80e8367cc"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "suarasurabaya.net"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Ketua Komisi XI DPR Sorot Kontribusi Pinjol Legal bagi UMKM - Suara Surabaya",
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
          "id": "auto-5096f9486e850e34",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "08f9dd56944fce40"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "bedanews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Cucun Siapkan Koordinasi dengan OJK, Komdigi dan Polri, Bahas Pinjol - Bedanews",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-521724bc8c7d7263",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7b520b754b6bfdbd"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "banjarmasin.tribunnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Akun Dibobol Sales, Mahasiswi Ini Tanggung Tagihan Belanja Online hingga Rp17 Juta, Lapor Polisi - Tribunnews.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-52a63f1169bc94b6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "43d49ba303c90637"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "katakini.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "DPR Koordinasi dengan OJK, Komdigi hingga Polri Bahas Pinjol - katakini.com",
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
          "id": "auto-5329dab38a8b3e01",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a5d07b5cf7416c6b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Semoga dapet buat biaya nyelot",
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
            "8f3d45f9d5387210",
            "27113c214fe09f70",
            "5c8c0c3ec3811012",
            "c4b2d2fd3a52e2b0",
            "24cfe18d7c66aef8"
          ],
          "socialItemIds": [],
          "independentSourceCount": 5,
          "domains": [
            "beritajejaring.co.id",
            "demokratis.co.id",
            "limapagi.id",
            "mediakompeten.co.id",
            "twaslnews1.twaslnews.com"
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
          "id": "auto-54fef1639b30771d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2606e02b646f876b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillah semoga bisa buat anak2 di panti ❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5588c190bc2b9c77",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "48553c0de636a21c"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "nusabali.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Catat 795 Pengaduan Pindar Ilegal, Investasi Bodong Masih Jadi Momok - NUSABALI.com",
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
            "a30b5014628dae60"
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
          "id": "auto-55f4de00b34839c8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "32f2e5c396a189c4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Betul.. rakyat di daerah sudah makan dengan pinjol dan rentenir karena dagang sepi usaha lesu, tabungan sudah ludes..",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-569e63660b53afdc",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "ee4ac4764816b718"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "databoks.katadata.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Utang Pinjol Masyarakat Turun Tipis secara Bulanan pada Oktober 2026 - Databoks",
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
          "id": "auto-590594e6d8b687e1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "9004669a180a862b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "twaslnews1.twaslnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Easycash Gandeng OK Bank Perluas Pendanaan Digital - شبكة تواصل الإخبارية",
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
          "id": "auto-5ce4aa49090062d5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8c967bc534c90534"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "yg penting ad niad utk melunaSi n ikhtiar konsisten byr walaw sedikid2\n\ninsya AlLoh lunasS n AlLoh mudahkan rezekiy🤲🏻",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5d2d6ee960141b11",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "229484c4528e4d70"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Saya gk bisa download shpie lgi mau byar juga gk bisa",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-5ffe4218e36c0778",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f60ed7baa8ddd58b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Semoga berkah abangkuh",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-601dfebbdb782ddb",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8b5f634560756cc3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sy sangat butuh bang untuk bayar hutang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6331e9551e96ab30",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "65bf5410209cfd9a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "jangan coba2 dengan riba, karena riba itu bukan cuma haram tapi kejam",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-639e5c1b768c75da",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "98f16861ff9f4a9d"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Judol n pinjol ....Sangat amat meresahkan sekali...semoga pinjol di bubar kan atau di tumpas...\nKarna sangat meresahkan ",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-63ec5982a6c6eeb4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3a585fbb1092cc21"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Berdoala dijauhkan dari makhluk yang suka berhutang dan tidak membayar\nApalagi sudah diniatkan tidak membayar",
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
          "id": "auto-690fcd4dbd484c04",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "d4ceb1ee1e5a73df"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "mui.or.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Waketum MUI Nilai Praktik Pinjol Sudah Seperti Perampok, Bukan Lintah Darat | MUI - Majelis Ulama Indonesia - MUI - Majelis Ulama Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-695d68a40e629412",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f81385e932bed318"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "finansial.bisnis.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredit Macet Pinjol Makin Tinggi, Kini Dekati 6% - Bisnis.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-69cdd6fde37e5a40",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "d92819a943c70570"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Isu Darurat Pinjol, Misbakhun Ajak Publik Cermat Bedakan Pindar Resmi - CNBC Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-69d7b07ed3c7f1aa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "b6816d7efe54e97e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "banyak pinjol busuk yg katanya di bawah pengawasan OJK.. tapi kenyataannya OJK tidak bisa melindungi konsumen.. kalo mac",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6a21c743be36a9f7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6f078b905a65bc6b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillah semoga dapet,kebutuhan nya buat nambahin anak sekolah kurang sedikit biayanya",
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
          "id": "auto-6abf2496a7e8faee",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "90db7ea065f6ce16"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "radarbangsa.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Dorong OJK Berlakukan Moratorium Pindar, Hasanuddin Wahid: Audit dan Benahi Tata Kelola Industri Pinjaman Daring - Radarbangsa.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6af52a65d2ec2b81",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "8df1ee93efc4c08e"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "beritakini.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "8 Daftar Pinjol Bunga Rendah Tenor Panjang dengan Pencairan Dana Cepat - beritakini.co.id",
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
          "id": "auto-6b32b908287822b6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "e128ab8148682ad1"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "lah kl akun dibekukan dan g bs blanja ya yg rugi dia sendiri ga ada pembeli jd sepi trs bangkrut 😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6b96884473249845",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "b20191e5962f36bd"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "elshinta.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "DPR kritik OJK minim empati hadapi meluasnya korban pinjol - Elshinta",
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
          "id": "auto-6bf352a1156ccfb9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "cf6a3e178a4bc60a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Semoga d mudahkan rezekinya amin..",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6ce416d6f35743bd",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "1b3ba0d6a25dac6f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillahirrahmanirrahim semoga dapet buat makan",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6f75ee8e6ce2386d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "25e6f40669ff2c5f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Terima kasih kak,infonya🙏",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-6f895e75d64f2577",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "16091c4ba767125f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnnindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Utang Pinjol Warga RI Tembus Rp106 T, Kredit Macet Naik ke 5,93 Persen - CNN Indonesia",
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
            "96c57dfcaee4579f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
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
          "id": "auto-719c7c8bd74176fc",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "11a78256edf2ae51"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismilah smoga dapet buat bayar sekolah",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-72937fb7a9736306",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c69dbbf5176a3935"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir bang, semangat semangat",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-73d5d0625f8a187d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "84971df5a33ac1c7"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ko gua udh berhasil bang tapi uangnya ga masuk ke dana",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-74442743f7f42576",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "81f6dabd64d4a6eb"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau bang untuk beli beras dan minyak goreng",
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
          "id": "auto-759c6eb39ae9c598",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "455b62332a9e7de4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "tutup kn pinjol bungga lintah darat",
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
          "id": "auto-76cf362869beddf3",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6df6638e8639d5d8"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Terima kasih ya Allah,  presiden indo orang yg jujur dan perduli rakyat.....😢",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-77ac418d3e3dc451",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "5536c2df535daac6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau ngutang tapi ga mau bayar 😅",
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
          "id": "auto-7bb1b934881d0147",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "73eae67543a5c335"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "😂😂😂dulu aku ilang hp kbtilan ad paylater 350rb ...ya nama nya ilang hp ya mw gmn ya lupa pasword dll... eh d tlp semua d",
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
          "id": "auto-7dd2fb1026533750",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "531998afd9c84ead"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Semoga dpt ya Allah buat bayar kontrakan dah kelewat",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-7fc17bd076511e27",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "871f4760ee58a363"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "twaslnews1.twaslnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Mencatat 94 Pinjol Resmi hingga Desember 2026 - شبكة تواصل الإخبارية",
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
          "id": "auto-812be43656a2a1f7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "221a6f7ee34fede3"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "money.kompas.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pembiayaan Pinjol Tembus Rp 106 Triliun, Kredit Macet Ikut Naik - Kompas.com",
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
          "id": "auto-8259b3fc6c7f31ca",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "21357a87abf75b05"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "beritajejaring.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Misbakhun Minta Masyarakat Bedakan Pinjol Legal dan Ilegal - BeritaJejaring.co.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-83243b14e0c1b509",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7160e304e14835bc"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "centralbatam.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredivo Perluas Pembiayaan UMKM dan Dorong Ekonomi Nasional - CentralBatam",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-83a7ef5e16a7913f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "7a25951e520a43de"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ini versi cerpennya tapi di real life si laras (nama samaran) dgn utang menggunung itu hidupnya cuma ada 3 kemungkinan:\n",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-83c771c113668a4f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "57e8e37712a7b83f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tvbangsa.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kontribusi Kredivo Tembus Rp33 Triliun ke PDB, Bantu UMKM Perluas Akses Pembiayaan Digital - tvbangsa.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-84df0dccd8822697",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "d5b628b68572e48b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "mediahub.polri.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": true,
          "headline": "Kapolresta Pontianak Tekankan Gaya Hidup Sederhana, Jauhi Pinjol dan Judi Online - Media Hub | POLRI",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-868fcb629effcd5f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "98a733505bf4d9e6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir,. Saya mau untk tambah biaya Rumah Sakit",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-86e2c984d85b36e9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "608bd5e3320f3577"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "detik.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "42% Guru Terjerat Pinjol, DPR Sarankan Solusi Koperasi Guru - detikcom",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-87bfe87b7aba7631",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "8f0e2391339859bc"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "twaslnews1.twaslnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pembiayaan Digital Bantu UMKM Jaga Arus Kas dan Perluas Pasar - شبكة تواصل الإخبارية",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-87ff7cbcc50c2046",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "08ac129f4de04da6"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "twaslnews1.twaslnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Catat 94 Pinjol Resmi yang Telah Mengantongi Izin - شبكة تواصل الإخبارية",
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
          "id": "auto-8a1b1287639e716b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "528233c5e8528aca"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "republika.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Masih Meresahkan Masyarakat | - Republika.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-8a263c1bb397ae26",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "91e374847aee0879"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tempo.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Banyak Guru Terjerat Pinjaman Online - Tempo.co",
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
          "id": "auto-8f33a415117de48b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "835f3ff5b7200bea",
            "77339268f6320c97"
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
          "id": "auto-90a8d83d8cd5175d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "558b76def6ffca26"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Berhasil bang makasihh trik nya membantu banget pas lagi butuh uang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-94a63c605a4677e4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8e44aca05cc73812"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillah semoga dpt buat tambahan buat beli kendaraan buat sekolah karena blum ada kendaraan 🥹☺️",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-94f0ba7a2c24b6aa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "52568c3bf6a749c6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Mau kak😅",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9632ecaf2563c38f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "1f0ddcdd0c531c50"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "integritasnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "PKB Usulkan Pusat Rehabilitasi Korban Pinjaman Online - Integritas News",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-96a999073d8ce344",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "a4e9257c6646e0bb"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kumparan.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Waka DPR Minta OJK Evaluasi Bunga Pinjol: Jangan Tinggi-tinggi, Jangan Masuk SLIK - kumparan.com - Kumparan.com",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9805e7bc537b8dc6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "2c8bee6165fbd8da"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "integritasnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Cak Imin Minta OJK Evaluasi Pinjol, Moratorium Penyaluran Perlu Dipertimbangkan - Integritas News",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9aacd29c7c8b1e83",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "0fbcbfc204d68baf"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir udah 3 minggu lebih nguli belum di bayar sama kantor, semoga dapet rezeki dsni",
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
          "id": "auto-9d0e441cef396c1a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d25a33c00731787a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pernah di posisi Laras. \n\nLebih parah mungkin , bangkrut bisnis , dikejar hutang  , hamil tua masih terus bekerja dalam ",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9d4d4485f29ce92d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "95bb721fd5cdbd48"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Sebenarnya mau sedikit tanggung jawab mencicil.. tapi berat denda 5% per bulan.. kecuali dibuat angka mati dan kemudian ",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9d7713dbd36c450c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "b3f8c0cd64399862"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Semoga dapat berkah slalu bang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9d7b4619b3462900",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "a3c084bbd204e789"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "insight.kontan.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "PHK Meningkat, Risiko Lonjakan Kredit Macet Pinjol Membayangi pada 2027 - KONTAN",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9dc754f45ac3c1d6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8178475291d1e06c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillahirrahmanirrahim semoga dapet buat anak saya yang mau ambil rapot sekolah harus ada uang 500rb sedangkan saya la",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9dd9d63aef13b01b",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "e2408ecdb34dbce3"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "langit7.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Perkuat Pengawasan Pinjol, DPR Rencanakan Koordinasi dengan... - Langit7.id",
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
          "id": "auto-9f8ccd771f05a713",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "dde53c3369a049ef"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "wartaekonomi.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Misbakhun Minta Polemik Pinjol Tak Disamaratakan, Soroti Beda Pinjol Legal dan Ilegal - Warta Ekonomi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-9fe6abf2c21d34a8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "09b2c01cbf0b5e14"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cwibc.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Mister Aladin Tawarkan Diskon Rp100.000 dan Cicilan 0% - cwibc.co.id",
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
          "id": "auto-a1dd395c19f3a1f7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "11687582d3f0d1bb"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillah",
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
          "id": "auto-a5457bf369fd78c2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "5ae2f6699897d4a8"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Aminn makasi kak, video ai yg sukses bikin gua nangis. Mungkin,mulai detik ini gua akan coba tips laras dan dengan beber",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a5eafa630dca05b1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4d39f3949a9994d6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bukan tanpa BI cheking itumah bi cheking lu aja bagus makanya di ACC",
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
          "id": "auto-a775c15a6622a9aa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c6aa909426f36bd3"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Kalau daerah Subang datang GX dc shope paylater s.pinjm",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a7a59f59b8ea0897",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "4099cd912e2b841c"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pernah saya waktu itu wawancara kerja lewat video call,wawancara kok disuruh hadap kanan hadap kiri, mangap,manggut-mang",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-a7f99a8faaf736d3",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "2828b52898d8e26d"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kumparan.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "PKB Usulkan 5 Langkah Atasi Pinjol, dari Audit hingga Rehabilitasi Korban - kumparan.com - Kumparan.com",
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
          "id": "auto-a8dc335fc7ea4d85",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "0a6d61698aafbaad"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "jurnalpost.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Pinjol Mengintai Generasi Muda: Saat Qanun LKS No. 11 Tahun 2018 Diuji di Era Keuangan Digital - JurnalPost",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ab82087a4240a217",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a81f687a40ca6883"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Assalamualaikum,\nSaya pernah kejadian di telepon dari pihak shopylat, saya g pernah pakai aplikasi itu ko dipaksa hidupk",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ac35eadd4d0356a7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "a59195ee0402e33f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "databoks.katadata.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredit Macet Pinjol Oktober 2026 Tembus 5,93%, Lampaui Batas Aman | Pusat Data Ekonomi dan Bisnis Indonesia - Databoks",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ad868f0595fc8dfd",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "ef13a156eecefd17"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "twaslnews1.twaslnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Dorong Literasi Keuangan Masyarakat Sulawesi Utara - شبكة تواصل الإخبارية",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ae557d126fa583d0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "68b6419742d84a35"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "aku pernah di tf temen ayah ku lewat konter, trs pas udh ke kirim itu konter minta di balikin, trs ngirim bukti transfer",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ae8ec60dac86789c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "3a0c76af8a3f7f0b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tv.kontan.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "PHK Meningkat! Kredit Macet Pinjol Terancam Meledak pada 2027 - Kontan TV",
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
          "id": "auto-b236a86b9683de41",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "5cb1b4ba3374e44a"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "mediakompeten.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Misbakhun Minta Publik Bedakan Pinjol Legal dan Ilegal - MediaKompeten",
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
          "id": "auto-b26f26c4e6bb1750",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "dfd5dcd51a266acc"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "scientia.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "PKB Pilih Wapres yang Berani Hapus Pinjol dan Naikkan Gaji Guru - Scientia Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b2bff57350e0a467",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "58baaf37bda6b454"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "konteks.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Ekonom Ungkap PR Besar Amran Sulaiman Sebagai Wapres: Lapangan Kerja dan Sektor Pangan - Konteks.co.id - Konteks.co.id",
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
          "id": "auto-b6f266e04a7b3aaf",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d6d24cc8f3d7f6d2"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "hadir bang semoga rejeki nya tambah lancar bang,buat tambah modal buka usaha bangg",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b7ae71d3f1bc005a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "8ef0fb47a83716c5"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "limapagi.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Catat Premi Asuransi Komersial Rp278,05 Triliun - Limapagi",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-b9c1a5f6c5b8794e",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "822e1c61cfae0360"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Apakah anda sering membuat animasi ini",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ba52e4b4d83456a2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "5101b10e1a6672c2"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "bissmillah buat tambahan biaya persalinan istri saya yg melahirkan,bantu doa nya teman teman semoga lancar😊🙏🏻",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bb458c66ca304769",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "ecce035c02c08098"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Pinjeman ilegal kebnyakan konten, rentan data",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bb607debb4d980e0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "87b29bd724e5ebd9"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "databoks.katadata.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Blokir 1.529 Entitas Keuangan Ilegal sampai November 2026, Pinjol Terbanyak - Databoks",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-bcccdc8c2d49396a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "f4480907d5f0e6be"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "pikiranlampung.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Sales Kredivo di Metro Diduga Salahgunakan Data Konsumen, Tagihan Korban Tembus Rp17,7 Juta - Pikiran Lampung",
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
          "id": "auto-bffa0267d4d508dd",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6e539d00132d7aa9"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Hadir Bangg,,mau dana kaget nya buat beli rokok nihh",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c4639b1984085a4d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "d3f03b9950cddeb8"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Ya mawu isi saldo juga",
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
          "id": "auto-c7ce4ef5d8b8c4a4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "c2b5e9ad65484af6"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillah cairr",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-c897d1b55f8d24a5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9e7f93bd2ee2957e"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bubarkan pinjol,menyengsarakan masyarakat, tdk manfaat sama sekali\nSemoga bpk Kapolri baru bertindak cepat, krn pinjol m",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ca91bd84c029d52a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7cc4d61b2f0b6a8f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "detik.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Upaya Membentengi Warga Lembang dari Pinjol dan Judi Online - detikcom",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ca9bd51149baccf2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "1b200bfc37ff1d84"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tribratanews.banten.polri.go.id"
          ],
          "platforms": [],
          "hasPrimarySource": true,
          "headline": "Polda Banten Ajak Masyarakat Jauhi Judi Online dan Pinjaman Online Ilegal, Wujudkan Masa Depan Lebih Baik - Tribrata News Banten",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cb075b881438c66d",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "a1c8417db5a3d232"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bismillah ya Allah aku mau nerapin hal ini buat lunasin utang org tua ku. Untuk yg lain yg masih punya utang aku yakin k",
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
          "id": "auto-cbf8db238ae160f0",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "1d00fa884bc92db8"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "jgn hutanggg3 binjolll bahayaa",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-cc282445ae6279f7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "286d9b61229fa039"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "statusjabar.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Subhan Fahmi Dorong Pembiayaan UMKM yang Aman di Tengah Tingginya Utang Pinjol Rp106 Triliun - StatusJabar",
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
          "id": "auto-cd28ab64da1761b2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "ab2e611c7fe555a5"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cna.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Rakyat jadi pasar utang, PKB desak pinjol dihentikan total - CNA.id",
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
          "id": "auto-ce42fad58554ccfa",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "8ea3e1e38236c3b0"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "twaslnews1.twaslnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Catat 94 Pinjol Resmi hingga Desember 2026 - شبكة تواصل الإخبارية",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ce43e8bbb03054a8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "3a9792ad389b48fc"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Buat bayar tunggakan daftar ulang anak sekolah sama spo bos mohon bantuannya. ❤❤❤❤❤",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-ce8bd81e0048586f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "67ba7a05d9de71ae"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Bang ..apa pengaturan kunci ketat di WhatsApp pengaruh ke pesan yg masuk?   Soalnya saya tidak ada pesan blast sama seka",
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
          "id": "auto-d015f4e81e7fb8a9",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "68e2cf291e30a61e"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnbcindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredit Macet Pinjol Hampir 6%, 3 Fintech Jadi Biang Kerok - CNBC Indonesia",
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
          "id": "auto-d1d980c20cf3897c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "1eb7a78cffdd8d08"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Dulu pernah ada nyasar 50ribu ke rek Seabank, lgs ku balikin krn blm ngerti.. Kl nominal nya kecil juga sama? Tlp call c",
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
            "3e21961e8c1b97f0"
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
          "id": "auto-d4ec6b3e5239e60c",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "8c4d9bbb02068a21"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "genpi.co"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "DPR Koordinasi OJK, Komdigi, dan Polri, Pengawasan Terhadap Pinjol Diperketat - GenPI.co",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d61f7161179c5cca",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "2ec5914dfbe3a49f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "tvbangsa.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "PLN Bangun Transmisi Antarpulau, Hubungkan Potensi Energi Berbagai Wilayah - tvbangsa.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-d6b7a163e9237277",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "83098a1bd2e9148f"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Buat bayar kosan bang minta bantuannya",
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
          "id": "auto-da11eac1a23e2498",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "1aa7003cb0d76f52"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnnindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Fraksi PKB Desak Pemerintah Setop Pinjol: Itu Bisnis Lintah Darat - CNN Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-dac8ee717d10288a",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "2f2a7b9e5eb3ef85"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Buat obat ibuku",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-dafe312f4ad240d1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "1ba24ac4c9158a93"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Intinya kita harus positif thinking dan mengupayakan dg sungguh2 apa tujuan dan niat kita.\nApa yg kita tulis,apa yg kita",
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
          "id": "auto-ddf8fb4650b452e7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "9a4b43415182cd84"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "sekarang banyak buzzer yg komen \"berani hutang harus bayar\" / \"di akhirat di siska karena ga byr hutang\"  oke, gw hargai",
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
          "id": "auto-df0f9914045b98dc",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "068262305e99b270"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnnindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Cak Imin Ajak Dudung sampai OJK Rapatkan Wacana Setop Pinjol - CNN Indonesia",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-dfe55954577a5449",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "dffa8eebe7833843"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "kompas.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Ketika Bom Waktu Pindar Mulai Berdetak - Kompas.id",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-dff82f174a6e1eb5",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "52ccad77c0a06bd0"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "fraksipkb.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Iman Sukri Desak Komdigi Percepat Lembaga PDP, Amankan Data dari Pinjol Nakal - FPKB DPR RI",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e01abe30c3d69ae8",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "11ff2511acb104ad"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Makasih infonya ya",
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
            "e7bbcce6b2b0419c"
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
          "id": "auto-e3b0c44298fc1c14",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "f97a0cb4df231908"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "👍👍👍",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e3b6566a034f16b3",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "251e6c4e1f166fb4"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "mediakompeten.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Mencatat 94 Pinjol Resmi hingga Desember 2026 - MediaKompeten",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-e4eca907baf9afe7",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "86bc2399ac6e2cc3"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "mui.or.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Ketua MUI Siti Ma’rifah: Korban PHK Rentan Pinjol, Pemerintah Perlu Buka Lapangan Kerja - MUI - Majelis Ulama Indonesia",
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
          "id": "auto-e865374d833f33a2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7eda167b583608a6"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "stabilitas.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Beda Proyeksi Ekonom: Danamon Perkirakan BI Rate 6,75 Persen, Mandiri Bidik Kenaikan Moderat 25 Bps - Stabilitas.id",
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
            "ced2b3889e44ab4a"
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
          "id": "auto-ec80380d843279e1",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "0e4dcc0e215820a3"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "jakarta.suaramerdeka.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Rakyat Bukan Obyek Bisnis Utang, Hanif Dhakiri Desak Moratorium Izin Pindar - Suara Merdeka Jakarta - Suara Merdeka Jakarta",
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
          "id": "auto-f004b55e0c0ac1c4",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "8300269d1009dc4e",
            "5224cbbbb121227b"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "TANPA BI CECKING! PINJOL MUDAH CAIR KE DANA 2026 - PINJOL DATA PINJAMAN ONLINE LANGSUNG CAIR",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-f057c7ff90f0d74f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "76f326fc78f344b4"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Cerita ini bukan hanya ttg cara berfikir positif \nTapi juga semangat dia untuk membayar utang makanya Allah bukakan pint",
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
          "id": "auto-f21dce013e574bf2",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "7d1195524ae9d85f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "twaslnews1.twaslnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Easycash Gandeng OK Bank Perluas Pembiayaan Digital - شبكة تواصل الإخبارية",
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
          "id": "auto-f3a6d8f680492144",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "a302054976ba2913"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "cnnindonesia.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Legislator PKB di MPR Bawa Poster Dukung Wapres Berani Hapus Pinjol - CNN Indonesia",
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
          "id": "auto-fada105834668bd6",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [
            "5fcfa315e75f7f33"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "selular.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredivo Perluas Pembiayaan Digital UMKM, Kontribusi PDB Capai Rp33 Triliun - Selular.ID",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-fc6ac7de77094b87",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "6afe1db87d7889ab"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Tutup apaan?\nAkulaku baru aja dapet suntikan dana 200M dari Panin Bank 😂😂😂",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-fc7952fe9c82d97f",
          "eventType": "general_sentiment",
          "severity": 0.35,
          "articleIds": [],
          "socialItemIds": [
            "de765fdfb164872a"
          ],
          "independentSourceCount": 1,
          "domains": [
            "youtube.social"
          ],
          "platforms": [
            "youtube"
          ],
          "hasPrimarySource": false,
          "headline": "Tks bro ❤",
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
          "id": "auto-173517a8d6b4efb5",
          "eventType": "industry_update",
          "severity": 0.18,
          "articleIds": [
            "3aeed61ef049586f"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "twaslnews1.twaslnews.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Catat Pembiayaan Pinjol Tumbuh 14,25 Persen - شبكة تواصل الإخبارية",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-4b0a9358b08a4303",
          "eventType": "industry_update",
          "severity": 0.18,
          "articleIds": [
            "5297643ba358b087"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "mediakompeten.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Catat Pembiayaan Pinjol Tumbuh 14,25 Persen - MediaKompeten",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        },
        {
          "id": "auto-98c0615e9c140542",
          "eventType": "industry_update",
          "severity": 0.18,
          "articleIds": [
            "615bd2e307d1ff3b"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "beritajejaring.co.id"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "OJK Catat Pembiayaan Pinjol Tumbuh 14,25 Persen - BeritaJejaring.co.id",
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
            "3fe2dfb8f8c0017e"
          ],
          "socialItemIds": [],
          "independentSourceCount": 1,
          "domains": [
            "es.tradingview.com"
          ],
          "platforms": [],
          "hasPrimarySource": false,
          "headline": "Kredivo Perluas Akses Kredit Digital untuk Dorong Pertumbuhan UMKM - TradingView",
          "headlineZh": null,
          "summaryZh": null,
          "reviewQuestionZh": null,
          "reviewedSourceCount": null
        }
      ],
      "articleIds": [
        "608bd5e3320f3577",
        "7b520b754b6bfdbd",
        "92f976e398d32113",
        "5caf6ace0ad1f26e",
        "7d1195524ae9d85f",
        "9004669a180a862b",
        "3ef94c57dd60142f",
        "96c57dfcaee4579f",
        "5991297a347dec2f",
        "825fb8a9539244f9",
        "dffa8eebe7833843",
        "20a8fb2d345f383c",
        "769d7487e344b171",
        "f4480907d5f0e6be",
        "2c8bee6165fbd8da",
        "08f9dd56944fce40",
        "90db7ea065f6ce16",
        "1aa7003cb0d76f52",
        "175f5197b2147baa",
        "382e2b137e091e7d",
        "5f3c9e13bf2e149c",
        "d5b628b68572e48b",
        "86bc2399ac6e2cc3",
        "936427b899d2d950",
        "99968d3ef73990ca",
        "f81385e932bed318",
        "00933dfe51c28340",
        "5bf4205e343dd38b",
        "7e2b94133ef36815",
        "c481c84b66532c8e",
        "2eae4e12fd6268e0",
        "09b2c01cbf0b5e14",
        "7c32e362ae15f4be",
        "27e6a321cc0bb812",
        "48553c0de636a21c",
        "dd0700d3c1b5c1ce",
        "c2def0ce393731c0",
        "bad3df3e0326f88c",
        "e2479f9e9cfdc7da",
        "e2ce93cd2185126a",
        "3f2e2716844987c9",
        "045270ffef1856fc",
        "b2094118da98aace",
        "b2f5c73aeb040bdf",
        "657e9035fed282d8",
        "7cc4d61b2f0b6a8f",
        "16091c4ba767125f",
        "95267166cb501be4",
        "a4e9257c6646e0bb",
        "3d483885ea1d70db",
        "91e374847aee0879",
        "8c4d9bbb02068a21",
        "43d49ba303c90637",
        "b20191e5962f36bd",
        "e29b456fb00c698e",
        "ac3a0be72ff9b31e",
        "f325fc4aea445785",
        "8bba9f0517d3ec07",
        "e7bbcce6b2b0419c",
        "e17175dc6aca5a67",
        "52ccad77c0a06bd0",
        "d92819a943c70570",
        "7abd4867609df34d",
        "5e1a71c80e8367cc",
        "68e2cf291e30a61e",
        "7ad1c358eadecc3c",
        "a59195ee0402e33f",
        "a2b29b9c2c78ddc9",
        "5fcfa315e75f7f33",
        "0704cfc2652f79c2",
        "6d6483f27c3c52f8",
        "dde53c3369a049ef",
        "b62d8d21e31ee584",
        "5cb1b4ba3374e44a",
        "f5fd32c3fef7bf1d",
        "08ac129f4de04da6",
        "8f3d45f9d5387210",
        "27113c214fe09f70",
        "5c8c0c3ec3811012",
        "c4b2d2fd3a52e2b0",
        "24cfe18d7c66aef8",
        "d065695a18dd750d",
        "615bd2e307d1ff3b",
        "5297643ba358b087",
        "3aeed61ef049586f",
        "8ef0fb47a83716c5",
        "e1e4a789d73c6008",
        "871f4760ee58a363",
        "9182d0d5493dfc54",
        "4e6b8c1ac0456725",
        "7b5043178b4a6e04",
        "11fc3ce8eae0fab3",
        "2a230d25f4d0c3cc",
        "cb2fa081c7a967c2",
        "ef98e6f08aaa464b",
        "2828b52898d8e26d",
        "221a6f7ee34fede3",
        "e2408ecdb34dbce3",
        "69f0d56ab9e0af11",
        "bea0057d0014ac15",
        "388c76e63e5531bb",
        "ab2e611c7fe555a5",
        "2b69576273e56639",
        "6f3d9d7bf0e21804",
        "ee4ac4764816b718",
        "78dc76d8f4f5790b",
        "ffee6c15f86c7538",
        "650625fede31be9c",
        "d4ceb1ee1e5a73df",
        "0b391ff7b44329e3",
        "068262305e99b270",
        "76c4d50955152302",
        "4db90b387b9b1055",
        "091dfe5a42f29731",
        "06ce39666dd18c03",
        "112b493c6077e7c3",
        "c06ece2ed387b268",
        "e7a4b710070c968e",
        "721fc540335d2263",
        "9621c1d5fcdeef33",
        "57e8e37712a7b83f",
        "d4810a7d37b9a8e7",
        "fc4ffafb45c876f3",
        "3fe2dfb8f8c0017e",
        "7160e304e14835bc",
        "f0f0051a2aeec474",
        "657f0ffa5fb921f4",
        "c308fa9fcc88c81e",
        "4e827390479d692c",
        "136cd2d77fb95ffa",
        "1c33983d4afd0d74",
        "21357a87abf75b05",
        "3124d0a6725a470c",
        "87b29bd724e5ebd9",
        "8ea3e1e38236c3b0",
        "251e6c4e1f166fb4",
        "707855df706b0bc2",
        "3a0c76af8a3f7f0b",
        "a3c084bbd204e789",
        "2ec5914dfbe3a49f",
        "8f0e2391339859bc",
        "7c1a2f0b5994f703",
        "6138981dce979d27",
        "0363e9e51375d092",
        "528233c5e8528aca",
        "2d29e3bf789e44a3",
        "ecc26a579fc99c49",
        "100c0908b8a2834d",
        "ced2b3889e44ab4a",
        "8df1ee93efc4c08e",
        "bcda69cf77dcea3c",
        "7eda167b583608a6",
        "c1dfaa0fb6745174",
        "e2939f43fd718e87",
        "2931710f227b5830",
        "28b7e4ed46a7a27f",
        "d1953eb0d1bda793",
        "58baaf37bda6b454",
        "3ce85745c1288836",
        "2a4d7a091453f21c",
        "cddfd319904df87d",
        "a302054976ba2913",
        "5eda935275ef9fe8",
        "ef13a156eecefd17",
        "dfd5dcd51a266acc",
        "1f0ddcdd0c531c50",
        "4c25c3b50ff491a3",
        "0b7cc79df9cbb9fa",
        "6d54178734f77a35",
        "0a6d61698aafbaad",
        "3a82a6d24248e7fe",
        "1b200bfc37ff1d84",
        "79ea90ac26785ada",
        "0e4dcc0e215820a3",
        "e897c5e73f173e7e",
        "417b81f613954c79",
        "286d9b61229fa039",
        "3e21961e8c1b97f0",
        "6362225be5152411",
        "a30b5014628dae60",
        "6e71e441208ee892",
        "7199391ccb44f0a4",
        "5f63503b807951bc",
        "56febfdd1d2692c9",
        "cd3d54dd22e3d533",
        "976423abfe69b475",
        "1687196fd8704c53",
        "b76b0230ed0dafb2",
        "35e1159b836fe6ec",
        "a31b92abb38fde48",
        "48948ac981cd1283",
        "a78cc6e0d02497c5",
        "a0a4ef68844ccf07",
        "752b508efebf277c",
        "7dc5db62fdbb82e6",
        "fba7f99e6c6c3ebe",
        "bff529aa0a5d537c",
        "3320317f8e402099",
        "cc87d5970e59bdb6",
        "2e37b49cf6230037",
        "d7b1ed7ac75b25f0",
        "fec5ef97ed62180c",
        "d950af79f2fb3fcc",
        "cb51a31ecf2d2a83",
        "0e4aef38b777637a",
        "642ade72fa627899",
        "6aac6d14b7a5a996",
        "22f5b347fdd135c5",
        "472a6c22cd29d824"
      ],
      "socialItemIds": [
        "bbbf9ce170245ef3",
        "9f759a81e1a095c6",
        "558b76def6ffca26",
        "32f2e5c396a189c4",
        "11a78256edf2ae51",
        "76f326fc78f344b4",
        "7a25951e520a43de",
        "1ba24ac4c9158a93",
        "98f16861ff9f4a9d",
        "c6aa909426f36bd3",
        "aacab7779fd4c231",
        "f60ed7baa8ddd58b",
        "8300269d1009dc4e",
        "6df6638e8639d5d8",
        "d3f03b9950cddeb8",
        "db3da4f035d606be",
        "a2c624e8941d858d",
        "b6816d7efe54e97e",
        "e128ab8148682ad1",
        "62b360461e0a1693",
        "5733c472f7da2623",
        "83098a1bd2e9148f",
        "1eb7a78cffdd8d08",
        "4099cd912e2b841c",
        "c403730b6f02dd0f",
        "95bb721fd5cdbd48",
        "b3f8c0cd64399862",
        "de765fdfb164872a",
        "6afe1db87d7889ab",
        "68b6419742d84a35",
        "0c303458ba71825a",
        "3b51b0b54110bfc0",
        "72e09111c1c137ac",
        "f4bac5449114f370",
        "44ccc682777e4f8a",
        "67ba7a05d9de71ae",
        "4e461687bdfecae3",
        "c2b5e9ad65484af6",
        "2606e02b646f876b",
        "8e44aca05cc73812",
        "7ff51b9bd36f9d55",
        "f68196e46b474460",
        "1b3ba0d6a25dac6f",
        "3a9792ad389b48fc",
        "9e7f93bd2ee2957e",
        "fce90adeaf9c01ae",
        "e5b5256474fcaf55",
        "4a489bb6058a987c",
        "6d84bebe53959a65",
        "f2fde955cec3162a",
        "0589bd8eed4f6913",
        "a964897204a886d4",
        "5db939b14eff71cb",
        "835f3ff5b7200bea",
        "935799b5a558872e",
        "35cb931f725f62cc",
        "de95153275116bd0",
        "a63536cecb582219",
        "cf6a3e178a4bc60a",
        "a5d07b5cf7416c6b",
        "696273810e37a88b",
        "406c0d82b05b874c",
        "6695dfd5f080032c",
        "ca038930af435fb3",
        "1aa58ffa221dc8b5",
        "9a9734c7d586504b",
        "d7e78ad20a7432d1",
        "455b62332a9e7de4",
        "8c967bc534c90534",
        "f97a0cb4df231908",
        "73eae67543a5c335",
        "5ae2f6699897d4a8",
        "dc6a9b42c9e7af74",
        "46ccc4af0d4c80fa",
        "8d239dbbc3165b60",
        "f630fd26b6ed69d2",
        "3e49b56f13ae32dd",
        "6f078b905a65bc6b",
        "a1c8417db5a3d232",
        "2a68b503e00c013e",
        "35b15cebb931c284",
        "1e320e1e9d10cd9a",
        "5748f73661756d80",
        "bbfd007d0aa513b0",
        "1347e5bfd189f74f",
        "4117394dc222bf91",
        "5a8c0f908d492e35",
        "fc613a6c1f40cee4",
        "ecce035c02c08098",
        "4def0f0ccde2688e",
        "dcfea76c0337ea25",
        "531998afd9c84ead",
        "2911005a92956ca5",
        "913207b12426d961",
        "25e6f40669ff2c5f",
        "3fe663babc8e2a24",
        "65bf5410209cfd9a",
        "cac989a8abe653a2",
        "822e1c61cfae0360",
        "196a68500e76578e",
        "9100e7be5745409e",
        "4ff1fc02acd0fe31",
        "4ea01c863d979a57",
        "b4706a97328b537a",
        "6e26dc638a45068b",
        "11ff2511acb104ad",
        "52568c3bf6a749c6",
        "d351649621996d79",
        "dbfc5e2cd4c1242e",
        "d25a33c00731787a",
        "abd9296885023be1",
        "61666a39b4c5f17a",
        "b12435faa2fbd75c",
        "f228292b3421e79c",
        "2002a66e5ac9e06f",
        "8b5f634560756cc3",
        "57313953dda562ea",
        "ae16e0aae92054bd",
        "8103f959c83c0551",
        "1d00fa884bc92db8",
        "9a4b43415182cd84",
        "c5c8b481743cbaa0",
        "597c86aeff5f3878",
        "5447caa4ae825f92",
        "11687582d3f0d1bb",
        "2f2a7b9e5eb3ef85",
        "1d5cebc7ff65f3f7",
        "13561cc82ca779c2",
        "6e539d00132d7aa9",
        "cf3ed4ac9c83639a",
        "c69dbbf5176a3935",
        "9fd6b46f3406d977",
        "9066b42e4803a73d",
        "908c429dd53d9656",
        "e4a142def2e7445b",
        "9c216f3c23f5636d",
        "490d0a83cc73cac7",
        "d793bb5a8292bd0c",
        "84971df5a33ac1c7",
        "7f7635ba56c7344b",
        "bf8036d777ef9433",
        "10a4f7517542267b",
        "77339268f6320c97",
        "5536c2df535daac6",
        "229484c4528e4d70",
        "10a6b8653b4cd091",
        "89fe76a061307229",
        "5224cbbbb121227b",
        "bc9a5410b1687169",
        "ec0d72fcc1cb3adc",
        "efe16b6e3fdb86db",
        "084d1fb33d5ca63a",
        "d6d24cc8f3d7f6d2",
        "dd13032b00f9d435",
        "7f2a9116f9d264a1",
        "5a098eb4b400ec6b",
        "a81f687a40ca6883",
        "3a585fbb1092cc21",
        "f4fd645466ad900f",
        "8178475291d1e06c",
        "4d39f3949a9994d6",
        "0fbcbfc204d68baf",
        "98a733505bf4d9e6",
        "ad039f93cfc64069",
        "81f6dabd64d4a6eb",
        "56f84e215c2fc819",
        "1238d257221f8bd1",
        "5101b10e1a6672c2",
        "042254616c455a51",
        "4bc0c95f825c0a3a"
      ],
      "_newsVolumeRaw": 209,
      "_socialVolumeRaw": 239.9
    }
  ],
  "articles": [
    {
      "date": "2026-11-30",
      "title": "12 Aplikasi Pinjaman 500 Ribu Langsung Cair, Legal dan Berizin OJK! - JalanTikus",
      "url": "https://news.google.com/rss/articles/CBMigwFBVV95cUxOaWVseGpyMU0wYlFsQ3Q4WU9rQjVaYkNhalJnb2ZiYndrV01XUHpiR2R0TnFRdW5hTzFtcGdmWGZEMlR0QzhrNllsNGhnQTgwVDNYdTVSZWNlWUhySzVNdFFESTd4VHBXaEtDYVZNeEE1c0VNR0h4bXFMNklJS2IyRVl5QdIBiAFBVV95cUxONlFOdlp4OXlOZHQxU1dfWnZlR0c2UGdCMUtDaml5RnIxV2Q0bkVlaUxtWU01bXI4SjFncnpqZ1lZR05vcFdPZVJDSmlTLWg2Ry04d0x5VmdUSjdaWTBtZ3hDb2RzTHoya2NEb2xwMlNqMFF2Vk8yTVdkaG5DNFlnMjRXSWc2aUw0?oc=5",
      "publisherUrl": "https://jalantikus.com",
      "source": "JalanTikus",
      "summary": "12 aplikasi pinjaman 500 ribu langsung cair legal dan berizin ojk jalantikus",
      "id": "1578cf7760903139",
      "domain": "jalantikus.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 40.9,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.3,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-88318697e94d6be7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-11-30",
      "title": "Apa Itu TWP90 dan Alasan Anak Muda Paling Banyak Gagal Bayar Pinjol - Suara.com",
      "url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxPWE1Fb2VlZFZXQlZEeWNhLTFZWGhtcTdEckpmaU4tWmxVNlFmb2dpOF9ORnJHS0VxUUl0LU5yM0tOc0xhWHVhNUw4VGg5MlNfcy1zdmxJamdqU0ZlQ1BndThic0E3bjl3cFJ5VHJsZG1UMGh2VzZSaWNXSFNxS2VvREZ0VU9vampRUTNpcllrSXZtNlhONXFiT1FvWTZOZkhkd21MZF9JeDRST0ZpU0ppUklVckbSAbQBQVVfeXFMTjdXeDFNclgxUENxYnk0TmpUZEF6SGhsTm95SDB4UUtGSzVHT2hxam1fNWU1djU5eW1QdTZSdHZzd055aFZKWFJWYnljX0I5UWl0c0N1NXBkNGJUOE5CSy1wY1FIMjNjQmJmZUxoaW5HcExQVmUzcThOQUZTRXlVOXdfQlNHR0xJZkpKejI3cEVJZTcxRHdmcnFqckVtbkR5TVRnYlQ4aWRfUndBY2hTMkJjY0p1?oc=5",
      "publisherUrl": "https://www.suara.com",
      "source": "Suara.com",
      "summary": "apa itu twp90 dan alasan anak muda paling banyak gagal bayar pinjol suara com",
      "id": "bb8f36d521ccdf4f",
      "domain": "suara.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 70.3,
        "label": "negative",
        "negativeWeight": 2.9,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4875faad6c966ef5",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-11-30",
      "title": "Asosiasi Fintech Sebar Modul Keuangan Berbasis AI untuk Generasi Muda - Selular.ID",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxONHI5em5hb2pSSkpadllVT3N1Z2gtZGlfcWZFM2ZacHRYN2NqNXN4TDdkVjRfaF9BdEJOYlF3ZER0cmZaZkpGMVFLcXNTal9maHRGeDY4akFVVEs0dmVzVkpzeGRxSUx1VHM2OVNIbDBLeXg0MU9fZlJaWmtyYVc3ZFFfOWozcmdsdFBFbnpaWkJ5cTRjVk9NOGM0cjJuZw?oc=5",
      "publisherUrl": "https://selular.id",
      "source": "Selular.ID",
      "summary": "asosiasi fintech sebar modul keuangan berbasis ai untuk generasi muda selular id",
      "id": "21069763eae1a689",
      "domain": "selular.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f2b85b634a76ec98",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-11-30",
      "title": "Jangan Bayar! Apa yang Harus Dilakukan jika Kita Dijadikan Kontak Darurat Pinjol? - Suara.com",
      "url": "https://news.google.com/rss/articles/CBMiyAFBVV95cUxPOW84VkJDZ0YzS1dnMHBGYU50RDdtcjFReUlxQ3pjN0hLT0VQdTYwSENWYVhwZTRUYnJlN0ZVNDc1NDh5TWY4OC1la0NlbFQxWEtjTXlhZjJydldvYUJ6dURoSjA2ZWNxNGRIeXM3VXhmMlhWbWhkNG52eWQyU0IwalYyTXUwYVppeWpQQ29FNm9ORm9zYS0zWEpBeXdkRFdlUUh1dlZ5b3RpWDJEOUV3bkFUVjh6TEhkcVZneXFuWVhFeTI2YTByWNIByAFBVV95cUxPOG1pVnVZNzlYUE9XNnEyLTVSYWlESlE0Z2NLR0dZV2JnRlhlYzI0V0czYnVpUzJ0Y0t6VDdCVkNMQnE3ZmM0UHBfSXZkaEYtb3JHSHZ4ZWZFbHhqV2Fzdm16X0U5ZGRTbEtmb1BhM3lESlBGZDRzUk4zZy1mREUxb0twOXU4S0xOWk9kNjFRQ1BpeDdJWmtkcW1zYUhDaWtBVnUxTEduS2cyUnFhb3NBY2RweWVqYXRQRHdYLTZWLTQzMkJzeV9FVg?oc=5",
      "publisherUrl": "https://www.suara.com",
      "source": "Suara.com",
      "summary": "jangan bayar apa yang harus dilakukan jika kita dijadikan kontak darurat pinjol suara com",
      "id": "a728e1067c5a910f",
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
      "eventId": "auto-013122d9009c0466",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-11-30",
      "title": "Kredit Pintar Ajak Masyarakat Lebih Bijak Gunakan Pinjaman Daring - JPNN.com",
      "url": "https://news.google.com/rss/articles/CBMilgFBVV95cUxQVjNpUEFoUWtXUnpILXdvUUdFYnVESHBOd010MFNobFNHRDd4R1I3MmEwb1hWaDdyVWZSTzJLTGRCUnFzU2dtcTM1VTRGWV9UdzlTUEw5NXk4ZXVfWEQyRjZtaHk1XzNDSGQzcVBsczF2WUd5OUZwdDlmTktYaEVCVGNVOFg2WGgxNnBEanMtaEpLNTctNHfSAZgBQVVfeXFMTUdNN1BWb243V19vbHhDVEN4NlFJeUJtWS1VQ2Y0Y2dSWVpJcjRQMlk4TjJCdDZjVTFjZWdKdW8xaDdLcGNkTVM2RWtJYkYtb05Zdzk0TS11a2piRS1fZ0FFMXVpbjN1amQ4ZHI2emh5b2xRM0dVOEZFZDhmWTNWd0dzOE9pSzcxOFBCSXBQcjBienZDWTNUQnA?oc=5",
      "publisherUrl": "https://www.jpnn.com",
      "source": "JPNN.com",
      "summary": "kredit pintar ajak masyarakat lebih bijak gunakan pinjaman daring jpnn com",
      "id": "d5ee44784128a7e5",
      "domain": "jpnn.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-fae2ef1a91902286",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-11-30",
      "title": "Kredivo Gandeng MAPTech Perluas Skema Pembiayaan Gadget - investor.id",
      "url": "https://news.google.com/rss/articles/CBMilAFBVV95cUxOLWtINU9xaWJWdGF0dmt5bVVTa3J5bUxpbzB4V3JDX3hlakhDNktuLU5VWjEwS1NmMlhvM0JEcVliQ18xczVHR1p6dTdhYzlzQ0xUdG51eVUzRUprRVQ1eEE1YXFYUjFPQW1WZ0puOFVUbEI3YUQxUUxRZVc1NWZBZks2RmlKV2gyd3hCQlF2cnU5ZkVU?oc=5",
      "publisherUrl": "https://investor.id",
      "source": "investor.id",
      "summary": "kredivo gandeng maptech perluas skema pembiayaan gadget investor id",
      "id": "a0b619cde949351f",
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
      "eventId": "auto-c595fe0f5b4f2efa",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-11-30",
      "title": "OJK Catat Pinjol Rp106,48 Triliun dengan Kredit Macet 5,36 Persen - https://www.suaralandak.co.id/",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE1OZ3EteF9mcE1xSGNUaEQtMjM2Q0FteUwzS2Z2aERCc3Z0Rm9uNGx3VmRrbmNleWJwZW13R1BOVkxJM1Z2WnN4NElFamdMNVVLenhnSlBqYnJ3UWktbVNwUkdJRXNXUEFzREJv?oc=5",
      "publisherUrl": "https://www.suaralandak.co.id",
      "source": "https://www.suaralandak.co.id/",
      "summary": "ojk catat pinjol rp106 48 triliun dengan kredit macet 5 36 persen https www suaralandak co id",
      "id": "58c7bf80b1e79afc",
      "domain": "suaralandak.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 1.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b05771791fa4beb8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-01",
      "title": "Ajak Bijaksana Kenali Pindar, AdaKami Hadir di BFN Fest Expo 2026 - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxNSFFCQnl6SnFVMUFLc2UtV2pXRWQ3ZjFQZ191VU9tWDdJVS1FNVpsbWtJbGVENTNWa3NMOVlOYXk0QUVBOUdYc3RHa3NHRHVOemZ2Z2JaLVVZa2hwbGFFYjNFdUhDQU5BTVhNRng3LUdvc1FEQzZhbW4xcV9mQ21TQUR1cjllYmhfbkdOM2JiODdvUkVlX2RJalk5b1U5SzUxYnpOMjBXR3dyYTZpNnBxelZEdUV4YTZSel92SS1ZYmctQ3BpTkE?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "ajak bijaksana kenali pindar adakami hadir di bfn fest expo 2026 cnbc indonesia",
      "id": "651554f3f9e098f9",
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
      "eventId": "auto-ff98e7fa9806e935",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-01",
      "title": "Komisi VIII DPR minta penyaluran zakat Baznas sentuh korban pinjol - Head Topics",
      "url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxQR2FVOWRoeW9QOFJfZk0yYVlDMmVwSkNuQ29rTnZkWGUyTVhvc3ZMQUR4Q1VZNVAtdTRwdTNqaWpBUzk0cWptVFNPbWFSbEhsN3dzcGQtZW9YdkFicDdrenBFbWpWREFtNnhHME9id1RBM3YtbHVGTzlGYU1aRmtyUFhvZkUxcWtyUDFFc0ZYazdDM2dQeC1Jazl0S0pka1Vw?oc=5",
      "publisherUrl": "https://id.headtopics.com",
      "source": "Head Topics",
      "summary": "komisi viii dpr minta penyaluran zakat baznas sentuh korban pinjol head topics",
      "id": "b5455c25b5ae3454",
      "domain": "id.headtopics.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 61.9,
        "label": "mixed",
        "negativeWeight": 1.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-037b4de6db12f56b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-01",
      "title": "Mengerikan! Indonesia Sudah Darurat Pinjol - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxOLWYySmRiQi1JcFdmVzEyNmlscldFRTZ1ckhsZW5hdXU4bjVUNnNtUk8xdm1rdHUxNnRONWhkaG11UEEwM2x1RTk1R2FCNTVXR0YxdXByaFRPVVdNdldPNnVYa21BRlNVTFo3TC1XZC0yZE5OTUlFTV84WVhvN3F3MTZfejhtd09NVEV3Q2ZhWUx5a2JjRGN3NFFaSndsQzZwRDlPSER30gGrAUFVX3lxTFBOSXFGOG1Od2xidFZ6ZEhhWGx5QUdBRU5OTWNFX0FLc0VZR2NtSXJheGYzbDc1OEJPVXlyVWEtRnV3YTdOYURtckgtT0FiSW9pTEFCSzJQVzdrOTNYV0tFTC0wcFVub04xN2p5a0IyS2ltdEJadFNBUW9vaXpFdDcyQWU5d0J2ZzdnRmljU01HQnJNWFhVQlFYUFNQd1VZcVlwYms4REVxckVLMA?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "mengerikan indonesia sudah darurat pinjol cnbc indonesia",
      "id": "90fa86af72dbae1a",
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
      "eventId": "auto-6a91e5365c33cda1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-02",
      "title": "94 Pinjol Resmi Terdaftar OJK Desember 2026, Cek Daftar Lengkapnya - Berempat News",
      "url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxQWXFaX2YxMVh2UGxIZUhfUkF4UzVoS0NFbjNRNjliblRaUFRGREZ5WXNlUVRjY2wxcGpaUWRuUVMzS3JOYVRSUEdiUlBuZTdfanZjb0ZsdzV2ZV96djZ2aUJDQ3JlUVRmTUM3Vm03R3lXRzZESHhuLTBlZkNBYy1POER0cFY2ZzZsV3ZTU2JwV2tmTWg0MUEwTTlNX0p2bENreVhKVHNNUjJScF9Q0gGsAUFVX3lxTFBZcVpfZjExWHZQbEhlSF9SQXhTNWhLQ0VuM1E2OWJuVFpQVEZERnlZc2VRVGNjbDFwalpRZG5RUzNLck5hVFJQR2JSUG5lN19qdmNvRmx3NXZlX3p2NnZpQkNDcmVRVGZNQzdWbTdHeVdHNkRIeG4tMGVmQ0FjLU84RHRwVjZnNmxXdlNTYnBXa2ZNaDQxQTBNOU1fSnZsQ2t5WEpUc01SMlJwX1A?oc=5",
      "publisherUrl": "https://berempat.com",
      "source": "Berempat News",
      "summary": "94 pinjol resmi terdaftar ojk desember 2026 cek daftar lengkapnya berempat news",
      "id": "06e1b91404b832ce",
      "domain": "berempat.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6914a15371d2a62e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-02",
      "title": "Cak Imin Desak Penghentian Pinjol Saat Utang Tembus Rp106,48 Triliun - Limapagi",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5mZ3hwbk53bVZsUU5reUJyU2o0ZnFKUVhQcmdOb2tMWlc3bDZHYlJvTTQ1c2Q3Y3F5Z242QVlkT3pST2ZiYlNxTWZVXzNURHhMTlpHUWpJUXBHZHY0emN3M0dWQ3oyd1hX?oc=5",
      "publisherUrl": "https://www.limapagi.id",
      "source": "Limapagi",
      "summary": "cak imin desak penghentian pinjol saat utang tembus rp106 48 triliun limapagi",
      "id": "b33660ab3522e02f",
      "domain": "limapagi.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2c70dfbca3cad339",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-02",
      "title": "Daftar Pinjol OJK Desember 2026 Memuat 94 Perusahaan - شبكة تواصل الإخبارية",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE5udk5zc3V4Z1FSdVBTcXFFTEtkZDBvc1M2R292XzNSbW1lczNJQXU5dVpHci01ZjdoTFQ1dW11ektfc212QVRwS0IxUm8waFJzU00w?oc=5",
      "publisherUrl": "https://twaslnews1.twaslnews.com",
      "source": "شبكة تواصل الإخبارية",
      "summary": "daftar pinjol ojk desember 2026 memuat 94 perusahaan",
      "id": "1663960c1837a567",
      "domain": "twaslnews1.twaslnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-70f82b4dfd72f38b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-02",
      "title": "Pindar Samir Ingatkan Bahaya Joki Pinjol, Korban Bisa Kehilangan Data hingga Tertipu Pembayaran - Akurat.co",
      "url": "https://news.google.com/rss/articles/CBMizAFBVV95cUxNbGotMDI4UklmM1dsS2EyMDFyWkZKQXZTSjFjX3JvLTY4b0djN1RWaFJfY1FzclJpOGpidVNPTTRfTEdYRzBRdDdIeU9tWTNpWmQydElHSmF1dThiTUM3ejR0Q2JHUFpfZ2sxMTk5REttZHZCNFd6SGczYmg1M1d4OF9DLW5DTVh0U0pRRkttMVVHUHA2T1Y0a3ZKRDVqdWtWX2JIRG9hNHRtUEtoS1VaNWRVOXcwNUwwUmthZlBFZ25YRjRoQzE2dFJiQWg?oc=5",
      "publisherUrl": "https://www.akurat.co",
      "source": "Akurat.co",
      "summary": "pindar samir ingatkan bahaya joki pinjol korban bisa kehilangan data hingga tertipu pembayaran akurat co",
      "id": "31705fe1cb839b05",
      "domain": "akurat.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 61.9,
        "label": "mixed",
        "negativeWeight": 1.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-134b7ee2cb13bc2b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-03",
      "title": "Cara Upgrade iPhone 18 Pro ke Generasi Selanjutnya Lewat Program Kredivo pada 2027 - Akurat.co",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxQZFlCWXhGX0xTQml2MDE0R3NvQWkzejRrUkNqLUNYRXU1TEZ6RmhDM09zaDFnU3ZrYWRXaXdqTlRUS3NXWTNCZkhWaEMzWnBaZVhUZHJYVkZzMjM2YnRQRWhmVUhuSkVrTkZKR1JwT09paXFiNmEzN3VwaUdhd1BjUElmYUozV1FiX2dKYmRubUdxZkZNLXE0TDQ2RzQxbnowQzlGODNiQ1RNUkpDNzVUSTMyQUY3cmRKWHc?oc=5",
      "publisherUrl": "https://www.akurat.co",
      "source": "Akurat.co",
      "summary": "cara upgrade iphone 18 pro ke generasi selanjutnya lewat program kredivo pada 2027 akurat co",
      "id": "06be849b574e2434",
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
      "eventId": "auto-8ef7828281ed6c49",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-03",
      "title": "Diteror debt collector pinjol sampai diancam sebar data, jangan diam! Begini cara lapornya - Hops ID - Hops ID",
      "url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxNcDZWMzFsZ2JzUGg1WU53UjJFWVZ5d3J2UHh0T2tYLW5oZ2xlcTljR193TDJ5VkNlZWhkaEQ4RVJOYmRNTWdWT0VXMkFCcFowREFxRklVblFYSGZob0RhTjZfRDctWFpFT3E4NkxENTRzTlhLbGJvMVZOMDZvdkkxa3ljZENybjFXR1k0U3ZLNzlRUGVnVkNXMkpCWTU5emJLVDItalpndVhHb2F5SThQaE5aZGV5QllLWTdzQXBpdDdNeVpU0gHKAUFVX3lxTE5rWm1HU3g0UEVTT3AwVEd6cHhpMm1GdTUtRkFyMDZ1d3R5NW9sVUxXejhlRHhGbUhqZy14VVB5TnFlVVh3ZW5PWTE4Sm5QenphMUxLVlpkc0lBNFNqS1JoREJ1TFRXdUVZRTg4dGhscFlVMzdqQlI5bzFUNUlMd29mTXpTV2JaWUJNcUhuTVJwdmhRTmNJLUNldjhiYVBqZllOQWlfbGd3ekhjal9MMURBbTIzWkdDRkpTV09WbGplR1VLU3cySU1tUUE?oc=5",
      "publisherUrl": "https://www.hops.id",
      "source": "Hops ID",
      "summary": "diteror debt collector pinjol sampai diancam sebar data jangan diam begini cara lapornya hops id hops id",
      "id": "159390f883e2dcfa",
      "domain": "hops.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 95.0,
        "label": "negative",
        "negativeWeight": 12.4,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d25f721dac3485ce",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-03",
      "title": "Easycash dan OK Bank Kerja Sama, Perluas Akses Pendanaan - floresku.com",
      "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxQU2paV3JKSEk2cTAtUXhjTm5LNGpxcEctdVR6RTViSVBxRlhKR2tla0dFc2tzaHRiWExEdDRFUVRzVnlnd204azFRR3ZOSmZ1RXBWWEJnM1NQVDYyZERldE1kbkd4MjFfeVFHdnRHR0tORFJZZ25PZTR0X1p2Rk9QcXJ4STJCQUx20gGHAUFVX3lxTE1wbGZFNklwS2pNSndHTjVra3pYUGR1Y0xhMU5qQ2dIc1RiVXFaUEYxYlltTS1hcnNla2daTTNhd3l1Zm54NW9rTDhxRmRKLUhpOGZ4YTY0empENS1HcEN0RFFjS3BScDg4cmR4UkxtMFFMRUlpWXREcU1sV0tnQ1ZDN1pQU0YwWQ?oc=5",
      "publisherUrl": "https://floresku.com",
      "source": "floresku.com",
      "summary": "easycash dan ok bank kerja sama perluas akses pendanaan floresku com",
      "id": "fc9d084384a7680c",
      "domain": "floresku.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b51a31a2fca50c85",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-03",
      "title": "Kesenjangan Pembiayaan Masyarakat Bikin Pinjol Ilegal Sulit Diberantas - Bisnis.com",
      "url": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxNQWdIaVpITmwycXFpUnRkSk5WV1VMLWd5RlZqVDJxS3JIWndlU3gtak1EdmRXc0ZDUGlYVUlkU2pnS3hxcUoyZzBGUzZLUE5tSGJfOHFfT0pxVzU2S1FpbUpFa0NwbThoaVhpZ1N6eWtBbDd0bmVmTmZndl9LS0g4dHc2ZWJRMEJXOWdYaWUzaDE3WWRuQWNyaHNiQk14b083bkNjTmZtMjN1cTdXbEt4dEQ2QzVrTGhSRGxrZXJOUkpaMlE?oc=5",
      "publisherUrl": "https://finansial.bisnis.com",
      "source": "Bisnis.com",
      "summary": "kesenjangan pembiayaan masyarakat bikin pinjol ilegal sulit diberantas bisnis com",
      "id": "e906fbb79a0ddbf6",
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
      "eventId": "auto-68a5514612388be6",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-03",
      "title": "Mengapa Bank Gandeng Pinjol untuk Menyalurkan Kredit? Ini Skema Loan Channeling - The Econopost",
      "url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxQQVBicy1CeDIwb2IyV3NDRzZTcUlnQXc4OWd5YWloN0lOaldtUndRZkFoTG9nOEs5OTdPTlJWSUZ0TTM5RG80bTk4UzVhdEVNVTZHUUdZcFgzNDZPZE9HMHBfbXRqOTg4UE5YZ0gyNXEwUDBia0prNXFMeHhUVWpNU013dkt4WGVXWXhheW1LN2RZdXVXNUJaS0NvYmJGVU9IQmg5bzcxdHJFT1dK?oc=5",
      "publisherUrl": "https://www.theeconopost.com",
      "source": "The Econopost",
      "summary": "mengapa bank gandeng pinjol untuk menyalurkan kredit ini skema loan channeling the econopost",
      "id": "78fdc8840db39333",
      "domain": "theeconopost.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cada959c3c5e0620",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-03",
      "title": "OJK Ungkap Ada Pengguna Pinjol Fiktif Pakai KTP Orang Lain - Tirto.id",
      "url": "https://news.google.com/rss/articles/CBMihwFBVV95cUxPTThhR1F6UTFWeFZWa1NqaXNVUHpjUG0tV0hTM0hpNE9jalRYNlJCYm1OYnhOMjhzYWJ0dWtaVjgtNzh0X00tdzBZbU5CNjF5dFVFR3JEd045OHdTTjZMMllnU1pFWHJlcXpJb0J4QW40bGlwXzkxQ3RVYUtsUVNEQWptZm5za0k?oc=5",
      "publisherUrl": "https://tirto.id",
      "source": "Tirto.id",
      "summary": "ojk ungkap ada pengguna pinjol fiktif pakai ktp orang lain tirto id",
      "id": "ed919fd8feead39c",
      "domain": "tirto.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b00b9965385573c5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-03",
      "title": "Perluas Akses Pendanaan Masyarakat, Easycash-OK Bank Kerja Sama Loan Channeling - https://benang.id/",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxON21EXy1OdmxHRlUzTzBaLTA3RXpUYUFlcVdtbnhYVTgzUFlSWjJoQUI4LUN6WW9udjNlLTJTRWVVd2tTQlRtWjVGOVNLd3h1ZTk2RUJ4clp6VFJwT2ZWcll3SlU4MnhtdW9wSVdZNC1mQ1lUbnpwTFZSNTBlQWFoQXYyUGFUaEdBMHBvaXM2XzZnNG5mYmVEbkhaTkNHUQ?oc=5",
      "publisherUrl": "https://benang.id",
      "source": "https://benang.id/",
      "summary": "perluas akses pendanaan masyarakat easycash ok bank kerja sama loan channeling https benang id",
      "id": "f20e9ead809d22ac",
      "domain": "benang.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2a93eb2146f9e9e9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-03",
      "title": "Satgas PASTI Blokir 1.489 Entitas Keuangan Ilegal - شبكة تواصل الإخبارية",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE9xVWQzUEc1QUhGeWJZTGNOeGY4SVZTOWk1SDNHeDlTYi1iRmlybks4MGg5SGUxdmtfbjhYUk01dVc1R1NkTmVoSnVZMTRBNkx1OWdn?oc=5",
      "publisherUrl": "https://twaslnews1.twaslnews.com",
      "source": "شبكة تواصل الإخبارية",
      "summary": "satgas pasti blokir 1 489 entitas keuangan ilegal",
      "id": "50c653c5d4510487",
      "domain": "twaslnews1.twaslnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-19b4b272d67c5048",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-04",
      "title": "Apakah Galbay Paylater seperti SPayLater dan Kredivo Masuk Slik OJK? - Suara.com",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxQUXRKYWNxX202NjI2cVg2aVh1NmhKM3NtNmo3VWpSclBVbUFLNDBaYVFzUVJKOFAzcVdXMTNtWEVDLWZ5YUk0SVFDOGx4eDNPWE1INEtGYjR2VjlWa1lMVnlmVmZmTmxFMml2a2tJS3prYlhQVTBqbHhoNWx4WGFLclZ6MzJyWlRJYU5oSXBFSGNEYXZZOFJRZURyWGVxSWJ2N3pGZFZEWGpuQ2syVzlkNTA1SjE4REFL0gG4AUFVX3lxTE9qSnRUYVB0RmZfZF92VWNyOFpWSGI0RE5HR0Fld2U1a1h1Y1o2M3pqQXVpaWREYk5vdmtDb2NiTzh6cDJPLWZrZk9IbDRHdVBQT2hvT2lVVGR6RkJtNnh0TjQza0RBTnFVTjQ4S0h2Q1dVZzhvVnlHUTF3aGpCemV6ZzJKSWtPWm1XRXhQRDVYYnQ4U3I0T1JBZmhFNzBmZmJqR2IyX3pwWEdoMDh6TF8wMW5aVmJlM0w?oc=5",
      "publisherUrl": "https://www.suara.com",
      "source": "Suara.com",
      "summary": "apakah galbay paylater seperti spaylater dan kredivo masuk slik ojk suara com",
      "id": "32437cf3bdf0cf7c",
      "domain": "suara.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 64.7,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2f2f5eeaf22ccb53",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-04",
      "title": "Cucun Usulkan Seluruh Pinjol Dihentikan, Termasuk yang Legal - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxNN2o4VjJsT1ZSZkVIUmQ3Y0xBQ213dGpZRy1XVmdrSFZxUGU3R3h4RzFzc29NeEFWZnRvVUczTlNNSk5LdTRQdmsxR0dORy1BcGNGeG9MSDF4OV82ejBSUTBJVVQzM0lsY2lsWU1VR2Jac2pNek5rYXZUVElwdVM3dUYxR3BTQVRvbUQ4ZE1oSkRrdWFDOEdXYlBiMjc2a1BJQXprLWtYNkgweFhDS2s2V0haazA4UlRTQ2tIZjFR?oc=5",
      "publisherUrl": "https://nasional.kompas.com",
      "source": "Kompas.com",
      "summary": "cucun usulkan seluruh pinjol dihentikan termasuk yang legal kompas com",
      "id": "7a7b99ec3a194764",
      "domain": "nasional.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 46.5,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-48964a64956f276c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-04",
      "title": "Easycash Gandeng OK Bank, Perluas Akses Pendanaan Digital bagi Masyarakat yang Belum Terjangkau Perbankan - Tek.ID",
      "url": "https://news.google.com/rss/articles/CBMilwFBVV95cUxQQ29IR2ZLVEZwaDN0d0w0ZWV1UHBtQWlKVmpwdXpkTU9lVkhRejBlVTd4bTNKRHFlT2p3U3c1cUdjcEtXTnlnZzRIS0NTRlBsMlg4cUJ6VlZLb3dneEk3Q0FpUHJQM09iYnVMTUdITnRoVkZickxlc3JaMVc2SXVDNC1TRHBrWUFtMC1zOE0zWkIxb0g5MGVr?oc=5",
      "publisherUrl": "https://www.tek.id",
      "source": "Tek.ID",
      "summary": "easycash gandeng ok bank perluas akses pendanaan digital bagi masyarakat yang belum terjangkau perbankan tek id",
      "id": "534ed7a6e70f6bd6",
      "domain": "tek.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a9fba03f5177a06d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-04",
      "title": "Indonesia Darurat Pinjol: 42 Persen Jerat Utang Online Menimpa Guru, DPR Desak Kemendikdasmen Benahi Kesejahteraan hingga Usul Setop Seluruh Bisnis Pinjaman Daring - AFU.id",
      "url": "https://news.google.com/rss/articles/CBMikwJBVV95cUxQZi0xT3RoQUo0RUl5djdwZUZKOHhDeE5NWnZ1RHlieTZXLUUzM2lQZXprSTJBWElTVEtUOUMxWi1yYkFtWVVHVGRCbGpDUnBDRE5wSnpQUDh5OHJkdnh2el9zYUdHX01vM0VNTW5JRjI4NERjS3JWTlN0QVdhUzItQW0tRzI1Tmd5TkVFRG44bURyN0Fhc2V2NVlTLVNKTW52Qy12ajd6NGRBUGswdHlSUkwtYUJfY2tYcHY0bjJiWi01MnlkcjNGM25LaG9Md2pud1hreURLMHR2WVJTSE13QnFvbVpBX1h6R3BfWUk1R3Q5X0NFY056Z0lpT3h5SVVPUmRseGd3TWRnUXRDSFZwTkF2RQ?oc=5",
      "publisherUrl": "https://afu.id",
      "source": "AFU.id",
      "summary": "indonesia darurat pinjol 42 persen jerat utang online menimpa guru dpr desak kemendikdasmen benahi kesejahteraan hingga usul setop seluruh bisnis pinjaman daring afu id",
      "id": "170f56f3c64baed0",
      "domain": "afu.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 51.4,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2bf1a7c68ec871bb",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-04",
      "title": "Jokowi Punya Kekuatan Besar, KPK Tidak Akan Berani Periksa Bobby Nasution - Suara Pembaharuan",
      "url": "https://news.google.com/rss/articles/CBMiiwFBVV95cUxQOVNzZHVVVExYbUhmcmJvWDE2Y281WExObHR2YVpkY3RVdG9mYl9fWmN6cEFEcVVZNzJpMkNNS21LLVRDQV82MzRKS1I2ZUh1X3ZORnlPUzBxNDFFRlJ3SktoSzBLM3pDaE5vQjJYNkVOTUZfN2wyWGFFSkRVRU13U000WUJ6aWRITTBZ?oc=5",
      "publisherUrl": "https://www.suarapembaharuan.com",
      "source": "Suara Pembaharuan",
      "summary": "jokowi punya kekuatan besar kpk tidak akan berani periksa bobby nasution suara pembaharuan",
      "id": "80b0ca58b8d1d8c7",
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
      "eventId": "auto-6e02c5829634605f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-04",
      "title": "OJK Sebut 42 Persen Korban Pinjol Berprofesi Guru, DPR Minta Pemerintah Turun Tangan - Inilah.com",
      "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxOVkwyYXM2aHpYTS1iR0N6aDJwTHhUM2JsLTlVRjFLTHFEc0pVNXhLUHBEdmd6eEZiRDVlNFVmZlNhOFhGcFpnR3VjaTF4clowRWNlTVlUWm5mUkZxdl94aUFJTmhNTjd5N0NCT2NTS2Z2d1VZcThFeEVlenRLak9mVldtNGh1aWhjanFBOU9aVVJid3NVZ0tVYmEycVZtYXlhQ1hpWHk2d09zdw?oc=5",
      "publisherUrl": "https://www.inilah.com",
      "source": "Inilah.com",
      "summary": "ojk sebut 42 persen korban pinjol berprofesi guru dpr minta pemerintah turun tangan inilah com",
      "id": "a6bd9f5843baf051",
      "domain": "inilah.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.7,
        "positiveWeight": 0.7,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4042e145cc69a59a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-04",
      "title": "OJK edukasi ratusan kader PKK dan Dasawisma Pondok Bambu tentang bahaya pinjol dan judol - Elshinta",
      "url": "https://news.google.com/rss/articles/CBMi0AFBVV95cUxPdGlXeUd0T0ozVHFvWVA4V0V0LVhxLVB6endDa2JzM1dOWU0xMjNidDJ3SG1ieGtVZUNwSzk3dXgzX3hTMWhhUjc3UEdoTUUzenAxOG1UVG1WSWwwdE5MUmNTdFdlWkVrWFozQllkRnRlRnVBNmhZenZidURHTVdXbWdBbTVYUzhnRE8yUXlueVc4dnZoLV96Q01qUzJ0Y2c3bHBMY0FYc3plYWhCeldCOXNYby1wMmpiZ1lVSTRGcm1qM0pFclFlZjdaYW5YZHVj?oc=5",
      "publisherUrl": "https://elshinta.com",
      "source": "Elshinta",
      "summary": "ojk edukasi ratusan kader pkk dan dasawisma pondok bambu tentang bahaya pinjol dan judol elshinta",
      "id": "61da7d75fce5453d",
      "domain": "elshinta.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-98db6bbcf869297c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-04",
      "title": "Satgas PASTI Blokir 1.489 Entitas Keuangan Ilegal - Limapagi",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE9WamJCVVdzbE5GckJ5cDFqVGxqaHQyVXl5cDhSZ2E5WEtIYUY2RnNvZG9oTnhqZ3hGNVNja1BBeDJaUmFoZWkwNWktbmxMX0JxQVBYeWlWbGdjOUV3cU1vRlI5UDEycmVKZmc?oc=5",
      "publisherUrl": "https://www.limapagi.id",
      "source": "Limapagi",
      "summary": "satgas pasti blokir 1 489 entitas keuangan ilegal limapagi",
      "id": "a807e7188261ce5b",
      "domain": "limapagi.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3ffce22380067dea",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-04",
      "title": "Waspada Joki Pinjol! Begini Modus dan Bahaya yang Mengintai - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMivAFBVV95cUxObkNLcHh5QWJ1RkFwdHVtYk14S3U0cFM1amJvaEp1SVNQa2ZBXzdWVV9wQ3ZpZkxIN25wckFJYWtFa0Ytb1N0TW1jMVE0eGt5dVhObmhwTjc1aDRTdThMLXdXVmJzX0tDdnVBYmhsRDVZdTBFMmxCaGpJQ2tXNV9VdnNOOVA4SFNPOGlYbGRpVm5ueDkzbU1IMWJ2SzNfLV9mRW5tY3ZnVmZfbmpxYXNkd0ppeG5wTUw3dF9Wa9IBwgFBVV95cUxOOVEzMlIxbHllVDN3SlVhdXl1Zm5WUlhwR3MxYXhGa0FtSlVYQld5T3pURkZBN0J0WnlYQXVnUklOUDlseU56Y0o3SjBCeFN5SWh1WVYwQXJwYkw4YV9HN1hBODVRSHpSNW02eE1tSVY1Mm9UNWZTU3c1ZnJEcUx2d0hMdWVqeDU1NXhxdC02NG41aW1YWHFsb1lMbUxhTjFzWjY3UWxUb2hDN09DZXFMLWUxN1Rta3JPOU91YVRCRGVudw?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "waspada joki pinjol begini modus dan bahaya yang mengintai cnbc indonesia",
      "id": "f84b096bf532fd56",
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
      "eventId": "auto-29d26c627ff8ac74",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-05",
      "title": "DPR Minta Pinjol Ditutup, AFPI Singgung Dampak ke Ekonomi - Finansial - Bloomberg Technoz",
      "url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxOVW1wMHpZYV9SUkxiV0xDODhEOUxBQllaS0FlN1NJdHJxUk41WGpWbUZYb2hQM25uRXJGa0l6ZHdzdEtKU1NmV1l3cEV5LVdqYnlVclNRV0tyaHVFWFFJbEN2NWkwUXJ4TUR6blNZb1phT0h6MFdlUTBvYWt2d25xTXVhUkdxeWRoRGVLS29xZ1lOa3JZbGxDOERhYkJ0R25LNjJDWmxSMjBKZXJa?oc=5",
      "publisherUrl": "https://www.bloombergtechnoz.com",
      "source": "Bloomberg Technoz",
      "summary": "dpr minta pinjol ditutup afpi singgung dampak ke ekonomi finansial bloomberg technoz",
      "id": "d229ef178082f455",
      "domain": "bloombergtechnoz.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-db3bec39a1f3befc",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-05",
      "title": "OK Bank Gandeng Easycash Perluas Penyaluran Kredit - https://www.suaralandak.co.id/",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE81eVB0eUpCTGpDWE5KR1FpVUt3eUF6RE9HNGVTZHVvSTNKN3YtRE9XRkRIcFpsNjFkM0poSUtuLTl4eEhnZHJGX1FQSDBSTHI1RnVKS3BtdUpXcTltbWMwWkJPVEQ3ZGo4SHZoSDlB?oc=5",
      "publisherUrl": "https://www.suaralandak.co.id",
      "source": "https://www.suaralandak.co.id/",
      "summary": "ok bank gandeng easycash perluas penyaluran kredit https www suaralandak co id",
      "id": "c0aed52372f88104",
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
      "eventId": "auto-19435e9fe860041f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-05",
      "title": "Pinjol Ditutup, Pintu Daruratnya di Mana? - republika.co.id",
      "url": "https://news.google.com/rss/articles/CBMijwFBVV95cUxPS0hEdmxaS2VrY2pMWjdyaUhNaF91ejhDUnpjdHlMdXhTZTRRWHdCdFZ5eUJuMHRrVWdDWmFrcXJJLTJCQlRYeVJJNVlxVTlES3owUGplcFBPWU5UQUJ4RmRUSGJLOFZTNmZnNDQ4TnFyVk9RRXZkOUhwWmUzb1NaN2pQQmZtQ1VqYTJWZ0Iydw?oc=5",
      "publisherUrl": "https://opini.republika.co.id",
      "source": "republika.co.id",
      "summary": "pinjol ditutup pintu daruratnya di mana republika co id",
      "id": "6c92f1f20a33df48",
      "domain": "opini.republika.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-50a296c6266f952c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-05",
      "title": "Video: Cara OJK Cegah Gagal Bayar & Jaga Kualitas Kredit Fintech - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxOSFhJZU1Ha0lJTUljQXNIYkVYWVFKTE9zWVJ3bjR0NU1Kd1VVV0VnamMxUV9ycHRCamUtOEg2QXA5YWJRQWJ4c3hzZDdoYnVHcWxueXRPOGNNNWV4UnVCUWNGVE5TeEVvWlRBdnQ1MmQ4YnlHTlZTcmRtd1Q4SjdjLUQ5TXg4TFlORmtvclotc082ZGl2LVo5eW1DZkpZN3F6cEhGM0RiSXZFc3hKdzlLYmlmeWt1S1loWE9Zcld3?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "video cara ojk cegah gagal bayar jaga kualitas kredit fintech cnbc indonesia",
      "id": "babb7002989e63db",
      "domain": "cnbcindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 64.7,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-81d1d0b6859dd866",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-06",
      "title": "67 Persen Pinjaman Daring untuk Konsumsi, Komisi XI DPR Minta OJK Evaluasi Menyeluruh - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxNRVFJTXdhNkxkcXV4ZHBmUWRFUHVGVlV5d1o5Ri1uelVOTXNleHM0dS0wVF9FaGx3cmttbW9lUDBhWlhUeVlDbkhrTjBzQ2RKWkJXS2RyZFNXbWpyZmM4RFJQNGN3X1ZWTUJmTFVZT1F2M3FoQlN6dEhMZWhDdk5mSVo0VGNUZEJmREVNRmtwemZ4Q09jUHp4amZKcHdyUW1NejhUaTZBTlNhZkNXSE4tdFhfY3RRUXlZNlhaSDRheE5MaVpE?oc=5",
      "publisherUrl": "https://nasional.kompas.com",
      "source": "Kompas.com",
      "summary": "67 persen pinjaman daring untuk konsumsi komisi xi dpr minta ojk evaluasi menyeluruh kompas com",
      "id": "f95148b015eeda40",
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
      "eventId": "auto-7996517226319eab",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-06",
      "title": "DPR Minta OJK Evaluasi Total Pinjol - law-justice.co",
      "url": "https://news.google.com/rss/articles/CBMihAFBVV95cUxOOGN3WU9Hd0tmbG5nTF9UbENGQlNOb2NpaFIxdklFV0ctdEo0clJVWEUtbXFJVTI3c2FvR25BVlVQTmNLUXV3ZG93ajZ0YTFsWVhWZGxvenZuTFJoQk1kanlHdzdCVjZQRmF3c3JBNU9KSFk0Q2x0cWRQeTk0TUZzVm5DRms?oc=5",
      "publisherUrl": "https://www.law-justice.co",
      "source": "law-justice.co",
      "summary": "dpr minta ojk evaluasi total pinjol law justice co",
      "id": "c939d01cb1d4d11b",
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
      "eventId": "auto-6bf190a685693852",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-06",
      "title": "Foto : 67 Persen Pinjaman Daring untuk Konsumsi, Komisi XI DPR Minta OJK Evaluasi Menyeluruh Halaman 1 - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMizwFBVV95cUxPN1VWcW9rRGd4WkQyNkhHLXZYcmxTYkp2cU5XNDQxMVhLLXYtX1Nyc05pbm9KZC1SY3c1T0ZjcGt6b0hUWTlYMUZjX1czaWxTVTRLLVFjMjlSclM5S2lyT0RGUE1zOWlkUmYxeW1SUU5zZ0hWVDJWeWxiSzdkMC1pS1dEa1Zkbm0taHdHNmp0SVJmOTRqNmNfZzFnTjhYWjRLeDFOZF9uMkw3R2FRdEc3SDczeXVSMmNfV2lqbzBDY3ZpMjg4UGNyM09pMmMzVnM?oc=5",
      "publisherUrl": "https://nasional.kompas.com",
      "source": "Kompas.com",
      "summary": "foto 67 persen pinjaman daring untuk konsumsi komisi xi dpr minta ojk evaluasi menyeluruh halaman 1 kompas com",
      "id": "a4f65e36d5737cba",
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
      "eventId": "auto-530e17ce3b09a8bc",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-06",
      "title": "Foto : Jangan Asal Pinjam, Ini Daftar 94 Pinjol Legal OJK Desember 2026 Halaman 1 - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxQaExrRk9mYmozSjduVW53QmtWSVVLMHpma3UtY196S2dxa1dPWEg3RkJmRTZncEQzSDBBcEVKeGdnVTFnQS13QlFQdFd3ZlNPeC1rLV9vQXVaN0xDYURXb3Jkcm8wNFJGMkp5ajV6cW1VNnY0MlozVXd1YUtvRTBrU0RlRjFsNTF4NG9oSHJaNTRNTGl4c0F0dUpyTk12c3UzWGNEVl9IX2lQT3gwcmVkdGtGQWVLc0pwdmlNOUtiajI3Zw?oc=5",
      "publisherUrl": "http://www.kompas.com",
      "source": "Kompas.com",
      "summary": "foto jangan asal pinjam ini daftar 94 pinjol legal ojk desember 2026 halaman 1 kompas com",
      "id": "d9ffb50c5f6cf10c",
      "domain": "kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 40.9,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.3,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c11e4ac69a193a2a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-06",
      "title": "Pinjol Rp106 Triliun Disorot DPR, Hanif Dhakiri Desak OJK Evaluasi Total - Deteksi.co",
      "url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxPcVVRMWtuNkwxaGs1THlkbHBoMnl2eHV4QXFNaE5HR1Zhakx6VEJZQXhodlFqWmdkcUEwdVE5QXc0YzhVYUk5S3NPZWFFeFVBRm1xT19TUDFkT1dBZW1SYXhoVWlaVF8weTFlblV2UFFGTjZGZzdMSWY1d2JpNHEwMw?oc=5",
      "publisherUrl": "https://deteksi.co",
      "source": "Deteksi.co",
      "summary": "pinjol rp106 triliun disorot dpr hanif dhakiri desak ojk evaluasi total deteksi co",
      "id": "9836e3f5f041128a",
      "domain": "deteksi.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b2383f69c379c6bd",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
      "title": "42% Guru Terjerat Pinjol, DPR Sarankan Solusi Koperasi Guru - detikcom",
      "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxOMHRQQmN0c0oxQ0JFa0RjWXZHYWc1TndUMzVDR2tSTFdobnlkMURpajAwWlBaakI4cVpjY1Y0akF3eGNkYmQzYkZHb29WMURJSWttLW80ckZkOFNXYXF0SGxTem1FS3AyZWZmUUUwSmIxSEVOSjdkU05WUGFSMjRVM2xoVnNtWGkzQ0pUOTRrcUZnUkdqRnZYSk4yNExJMDdTS2lN0gGoAUFVX3lxTE0zdXIxMUVkZ2JaN3ZxOUtsMXVNUHBHa2pFMG44R1VVVk9kcjNZN0N0VEdUTUhyWGpDUlhuUWVENWR6VFI4Q0NWeHUxa0k4Qm5scEF6YnZ3OVctbEs2RHRkSnczRjBURDNfdXR1TWpEMmdWXzQ4VFZsV2RxM3N4OFRLU1VLaXhPOHlkNWVOcUtuTjh1bmI0UXFEdE9wQi1Wc0RaUkZ3b2dXVw?oc=5",
      "publisherUrl": "https://www.detik.com",
      "source": "detikcom",
      "summary": "42 guru terjerat pinjol dpr sarankan solusi koperasi guru detikcom",
      "id": "608bd5e3320f3577",
      "domain": "detik.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 64.0,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-86e2c984d85b36e9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
      "title": "Akun Dibobol Sales, Mahasiswi Ini Tanggung Tagihan Belanja Online hingga Rp17 Juta, Lapor Polisi - Tribunnews.com",
      "url": "https://news.google.com/rss/articles/CBMi3wFBVV95cUxPYnBFcDVzNnlmQlJrdmt6V2NjeDgwNXpVVEhiOHhpVmtIbHoyT2xmWGZFcGZMUTZkQVk3MUFia2s0RVBpQmQ5ZDlpTTVXa3N5Mm5IS3hTdW0yT0puMU5oc2tTZWdpVUM1dlpBR3VWOXg1SUVXTUQ5TjFxang1RjNJcFVDMHhGQ0QzUWZ6UGpnTjN0Q1RhZDFGTVVRYV9hMmlmMWtzakxmZ1ZZcGliMEFSRThRVzZPckJkZjNrZnRRcFEzWS1aUlRQUTQwekhDT3d4dEtpS3hoUjJxWlplenJB?oc=5",
      "publisherUrl": "https://banjarmasin.tribunnews.com",
      "source": "Tribunnews.com",
      "summary": "akun dibobol sales mahasiswi ini tanggung tagihan belanja online hingga rp17 juta lapor polisi tribunnews com",
      "id": "7b520b754b6bfdbd",
      "domain": "banjarmasin.tribunnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-521724bc8c7d7263",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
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
      "title": "Easycash Gandeng OK Bank Perluas Pembiayaan Digital - شبكة تواصل الإخبارية",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTFAyZFl3UUExWXRFTm85LTk0SURJVzctSEVPV1hYOS1qR0pHLUpDa0FOekIyUm4tSU9QVzJFZFFGV1hzdGxFU1hVLThPdTA1WktEQmZF?oc=5",
      "publisherUrl": "https://twaslnews1.twaslnews.com",
      "source": "شبكة تواصل الإخبارية",
      "summary": "easycash gandeng ok bank perluas pembiayaan digital",
      "id": "7d1195524ae9d85f",
      "domain": "twaslnews1.twaslnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f21dce013e574bf2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
      "title": "Easycash Gandeng OK Bank Perluas Pendanaan Digital - شبكة تواصل الإخبارية",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE40d3VtNXNOMjI2Ui1IWGwwVXhuUTNmVklTY0xqand6S1hSNl8zZGRsY0NtUVI2R0FfdVVGRVN1d0RzTnhOOTEzcjZfNzRWam90X3lr?oc=5",
      "publisherUrl": "https://twaslnews1.twaslnews.com",
      "source": "شبكة تواصل الإخبارية",
      "summary": "easycash gandeng ok bank perluas pendanaan digital",
      "id": "9004669a180a862b",
      "domain": "twaslnews1.twaslnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-590594e6d8b687e1",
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
      "title": "Easycash gandeng OK Bank perluas akses pendanaan digital - indotelko.com",
      "url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxQc0ZTRmhqS1MwZHJ3Z2YyZ1F4RmM1NlA2RFdoOWxRWWI4WEJFVHNlaHhTLTlzWnpNQkVIRGI3MGJCaV9uN0t6YmpQbTdGQzIyZ3RlcTNDdnFtR1NHNWpqWHZzQlR6MGFBSlcwNFJhVFJ1bEplZW5KQnF6RjNYUE1ucEFYQUVHMm9pU3ZMbzlNbndoUlV6azVzNnRpQTJPWlHSAaQBQVVfeXFMT0IxOFUtOTBuVWFlT24yeV84N25fUHVFallMUkFwYWZOUE9UVjN1U2I0T1BqNUp1ZV93c0p1VVotQWtNUmIwWkNTVy0xa05rTWxfdTRFUVhkMWN1ZEhaeFBfbnoxMHZ2ZEk1MTRCbFVnUnFLbXRTYUpVMloyeGJ0SzVBU1RabXFWWEF6UFhPQkpVTnJKdWVyWnNmOUw3ekVNa3p0Q1E?oc=5",
      "publisherUrl": "https://www.indotelko.com",
      "source": "indotelko.com",
      "summary": "easycash gandeng ok bank perluas akses pendanaan digital indotelko com",
      "id": "5991297a347dec2f",
      "domain": "indotelko.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3b4fc94ad9727ec4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
      "title": "Foto : Easycash dan OK Bank Kerja Sama Loan Channeling, Salurkan Pembiayaan Digital Halaman 3 - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMizwFBVV95cUxONUVVdUFOYUhqZkFiNkMzOGl4aUtjcTFUQnJ4QTJZUkx2Q3FDM2d5bU02bFVRZ09qVWpmQ2dTQ04zT2p2TG96b09xeElTT3NHOUJoOXZjQ0lPT2xGVU5IdUdhS0R1OEZFbURkTlNla3ZxQWQyQWxBSnNobTRwT3MtMWd3UExkWUJ1LUI3bm1uZFNOdjA3Q1N2dDZZQ1NEdUZISjdUSUw2TndKVGxnZ05nVmh6S0JpRjhlT1ozNWlZU3VqdjFOWGtGX1ViWWRIN1U?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "foto easycash dan ok bank kerja sama loan channeling salurkan pembiayaan digital halaman 3 kompas com",
      "id": "825fb8a9539244f9",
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
      "eventId": "auto-39a0aee7721e6eec",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
      "title": "Ketika Bom Waktu Pindar Mulai Berdetak - Kompas.id",
      "url": "https://news.google.com/rss/articles/CBMid0FVX3lxTE5LMC1faGdZWGdXTW9aTlFnMmJSLXlHcnljT2MyT3VXVEpHRzVONlR1VkJUNXFUckQ2ZWxaSkpuMjB1M01qdFJUWTJxT3NSUmdqMHhzcHlWc0hTNHgwTFVaNnVQd3BMTlRWcG1DT3RKOWVxMk1Rbldj?oc=5",
      "publisherUrl": "https://www.kompas.id",
      "source": "Kompas.id",
      "summary": "ketika bom waktu pindar mulai berdetak kompas id",
      "id": "dffa8eebe7833843",
      "domain": "kompas.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-dfe55954577a5449",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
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
      "date": "2026-12-07",
      "title": "Perluas Akses Pendanaan Masyarakat, Easycash Jalin Kolaborasi dengan OK Bank - Katadata.co.id",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxNallnMUVESkNjdXpoMDIwck54NFBOSjg1YU5XNkNPSUtwaHE5N01HNFdtMV9VS1htZGdET2d2bEc0TDdFamFBQUMyMHBxMnRGVnlYN3o1eTNxdlBLVUNLT0djcGNfNUhtb2Q3cGxXOVl6U0gwWEJXWktqNW44S0c0TVVtSHM5Z3ZGdXk1U3pWcWhMQXJXSDBadDFiZVY2TVl1el9CMGxBT0JEaExXVE1LdmxuVnZweFk10gG-AUFVX3lxTE5QWGFYdUEyVi1LdHM0NU5MYUp2YWQ1VjVvVHFDb19WWDNEdTBfdmNjRkJxSVl6UDA3bm0tZUdOUVJzam5RSTlWSFRCUkNiQWpXck1EdW1vbWpwbXl5UEF3dWw4dDRBVkRFX1VSczlveTUyLVFjbDV3a253NzY0UW03cXUzYU9Gd1Z4bDRwbFlvSU80U0hwdWNhUG9XTFAzRk1PMDQwQ21VRVBpRGIxMVpWZnM1cFFxUkVWU0dzY0E?oc=5",
      "publisherUrl": "https://katadata.co.id",
      "source": "Katadata.co.id",
      "summary": "perluas akses pendanaan masyarakat easycash jalin kolaborasi dengan ok bank katadata co id",
      "id": "769d7487e344b171",
      "domain": "katadata.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4518341906ffb72c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-07",
      "title": "Sales Kredivo di Metro Diduga Salahgunakan Data Konsumen, Tagihan Korban Tembus Rp17,7 Juta - Pikiran Lampung",
      "url": "https://news.google.com/rss/articles/CBMifkFVX3lxTE1ZMUdBU01RSXk0X016UGhxZXZIVHh1bDJGdzlQaEVybXB1MXI4QklTUkFFaHZqbmxoMlNzWWZMbXQtMGlIQ1dFcl9zbGMwcVBZSmdKcHhlYzNqd3Y2NTJ0c1ViLWdOSFc1OXMyTHBWLUVSYXB6SE01bG8tWDBTUQ?oc=5",
      "publisherUrl": "https://www.pikiranlampung.com",
      "source": "Pikiran Lampung",
      "summary": "sales kredivo di metro diduga salahgunakan data konsumen tagihan korban tembus rp17 7 juta pikiran lampung",
      "id": "f4480907d5f0e6be",
      "domain": "pikiranlampung.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 61.9,
        "label": "mixed",
        "negativeWeight": 1.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-bcccdc8c2d49396a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Cak Imin Minta OJK Evaluasi Pinjol, Moratorium Penyaluran Perlu Dipertimbangkan - Integritas News",
      "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxQYldpc3Vrby16bGFROGJkd0FuSEZnSThuLVU4NU53SEdtR2VveWtsTHQwRGRSUi1IbEZucUtxVXdJX0plb2JnaUx2b19STm5FY2RoNGlPd25Kekt3MFVRRzRWQS1IcUx5Z1lXbE9LcEpaejBvbERPOUVEaWpHVVIyanZCNjk3M2xVc0Q3RzMyVFowV183UUh6dVdEcUJNNDFIYTRrV0p6bTk0UQ?oc=5",
      "publisherUrl": "https://integritasnews.com",
      "source": "Integritas News",
      "summary": "cak imin minta ojk evaluasi pinjol moratorium penyaluran perlu dipertimbangkan integritas news",
      "id": "2c8bee6165fbd8da",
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
      "eventId": "auto-9805e7bc537b8dc6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Cucun Siapkan Koordinasi dengan OJK, Komdigi dan Polri, Bahas Pinjol - Bedanews",
      "url": "https://news.google.com/rss/articles/CBMikgFBVV95cUxQVXR4LUxoZW5HY3pzZWFneDl4RWR1N0lIazlZVW9lNThLdE1zYktSQjRpWlBzRFpraEdKbmVFc1NUYjc4Wk9RRDZHaXlYeW9XcHJONVIwWjFLSGRVYW9PNG01dks4QXBEbEM4ZDVqclI5QWtpUEM5S2t0eG0zNFZrSGZFUWNxWGNQV0VvYXExY1owUQ?oc=5",
      "publisherUrl": "https://bedanews.com",
      "source": "Bedanews",
      "summary": "cucun siapkan koordinasi dengan ojk komdigi dan polri bahas pinjol bedanews",
      "id": "08f9dd56944fce40",
      "domain": "bedanews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5096f9486e850e34",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Dorong OJK Berlakukan Moratorium Pindar, Hasanuddin Wahid: Audit dan Benahi Tata Kelola Industri Pinjaman Daring - Radarbangsa.com",
      "url": "https://news.google.com/rss/articles/CBMi4wFBVV95cUxNangySlVLaElJa1llYThGVkxoNWhuc0J6MV9HZERFUzY5eDlIVVZRbVVZT3Jkal9ETk9SQ2tGVkZabGlTRjVFZ2p0RGg3UDZGc2dWMm03d3ZRRFdIOWRBT1ZobDhMaEd1eTlMM3BqMHRMRXFOYnZCUXVtZG1KRVBMb1BFeGZma3dCSmtFOVphNXotUDVXX1NVUnkwbU5JX055Mnlsc3kzSWgxWFJhNFppRUZSLVJhWlhpLWZUUGlMWG5VdVdidUxpVFBuamVPOGRfSWxFQzV0WjY0ai0zRjBNMjh2QQ?oc=5",
      "publisherUrl": "https://www.radarbangsa.com",
      "source": "Radarbangsa.com",
      "summary": "dorong ojk berlakukan moratorium pindar hasanuddin wahid audit dan benahi tata kelola industri pinjaman daring radarbangsa com",
      "id": "90db7ea065f6ce16",
      "domain": "radarbangsa.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6abf2496a7e8faee",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Fraksi PKB Desak Pemerintah Setop Pinjol: Itu Bisnis Lintah Darat - CNN Indonesia",
      "url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxOaFRxek12ZEZlVnprYzlpMEczeU15emJRZzJFcFQ5dldrbzRFM01aZmZXeUhjV2hSQ3Zkc0c4WTl0U0l5ajVGUWs2ZVI1UkhoR3J3TjV3WDlfdE5HQ29FeW1lZHUyTEpaZEI2T1VObGtETEJiNmRhNzN6OFJocVNpV1B5QmZNeVE5eVRpQllUMDFGbzJONldjZFBrMjZOSnBoMjB1cnRRdW4wdlEtM2NIUmlFVk5VMGhvVXNUOEpIUHlXQUpkYWJv0gHMAUFVX3lxTE5YVkxOb0FuR0x4dUo4QXZHZlhXNU1BZmZ2U3FmYzNmV01OQVJ4MmdUWjJJVy1XbVRpandrVzFrS2NWVS1SaWhHVGRnaDgyYXRtaUFOQzRLTG1Obl9XNkoyQ2dSem1QWklYSXhDOXBvNVU4dUd6ZlRFZEJ4YWNBX0FxdTl4c1lRSDd1V3NfVnhMZkFZNXRhWWZnUE9YcThrbkJnaDM1Ry02QUIwVkppYldyVDVhaGFLaEN6MmZtLTJ2LUlUZlR6VmRfdEhNNw?oc=5",
      "publisherUrl": "https://www.cnnindonesia.com",
      "source": "CNN Indonesia",
      "summary": "fraksi pkb desak pemerintah setop pinjol itu bisnis lintah darat cnn indonesia",
      "id": "1aa7003cb0d76f52",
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
      "eventId": "auto-da11eac1a23e2498",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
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
      "title": "Guru Jadi Korban Terbanyak Pinjol Ilegal, MUI Desak Kenaikan Gaji Guru Honorer | MUI - Majelis Ulama Indonesia - MUI - Majelis Ulama Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxPUWltb3FmVTZwdzEzRnVKVlk2NXZSZ2NWcWR5ME9fQjJZZWVINGxhT1pDRWtpZlgxVU1jdWxENXE5VTJCd3RYUFRaN29PalhsbUNMaGtGUVQtTVhYMXotbnBwci1DazJrMU1TYksySVZxRkctam9Ed2dHMWptR3NPNG9LbXJtWnJ3UVF4cGthMVpnY3VRMnE1TlFDZUZvWUZQWmk0OXUyQk4wQmc?oc=5",
      "publisherUrl": "https://mui.or.id",
      "source": "MUI - Majelis Ulama Indonesia",
      "summary": "guru jadi korban terbanyak pinjol ilegal mui desak kenaikan gaji guru honorer mui majelis ulama indonesia mui majelis ulama indonesia",
      "id": "382e2b137e091e7d",
      "domain": "mui.or.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 66.8,
        "label": "mixed",
        "negativeWeight": 3.7,
        "positiveWeight": 1.3,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-dac7d7598072ca85",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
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
      "title": "Kapolresta Pontianak Tekankan Gaya Hidup Sederhana, Jauhi Pinjol dan Judi Online - Media Hub | POLRI",
      "url": "https://news.google.com/rss/articles/CBMi2AFBVV95cUxNWmY4eVZUVEtoT2gzYWEzYmNDcGFMNWhtYlpEeDNLTEs5d01yOUxianVscU9YNk9VNGVKN3Bmcjc3cjVXV3llRVR0TjRIV2xrU3RTNzZvdkdiT3NibzR6VzVIbmI5OVBtcHlRaEt5UWswRi1UV1RHMHRtV2J5bFJKX2lSMHdWbzZGcXhFTjh6RVhqRHVxcW1UMGdHTGRVQjliX19iNGlUUmhnSVdodnM1R0tkaDhaR1Q4cFN3T3ZhUUduTDVpY1F2OV9QRmFPS2REVXVGejJneUw?oc=5",
      "publisherUrl": "https://mediahub.polri.go.id",
      "source": "Media Hub | POLRI",
      "summary": "kapolresta pontianak tekankan gaya hidup sederhana jauhi pinjol dan judi online media hub polri",
      "id": "d5b628b68572e48b",
      "domain": "mediahub.polri.go.id",
      "sourceClass": "primary",
      "sourceFactor": 1.0,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-84df0dccd8822697",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Ketua MUI Siti Ma’rifah: Korban PHK Rentan Pinjol, Pemerintah Perlu Buka Lapangan Kerja - MUI - Majelis Ulama Indonesia",
      "url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxNaHNKdHNxRHFmcElaLTZYaHZMcU5GTmExdWQzeF9vX3hLVjlCbklMZFZsWEtvamd2NTNpOEdTQ2dsZkExdmhZYXVLaUlaN19jMHY0RUgxVTBVZjNTd3dlSjZaR3g0VGd2Sm1DZlpoalFTZVEyd1BZMHVtWTIzeFMzTHFpeHdMd21aNHdsVkZ5SGJpM1FLdk1YZTd0NUFCNEdhUVZGUWctalZZNTJOTDJSYzR2OVc?oc=5",
      "publisherUrl": "https://mui.or.id",
      "source": "MUI - Majelis Ulama Indonesia",
      "summary": "ketua mui siti ma rifah korban phk rentan pinjol pemerintah perlu buka lapangan kerja mui majelis ulama indonesia",
      "id": "86bc2399ac6e2cc3",
      "domain": "mui.or.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 61.9,
        "label": "mixed",
        "negativeWeight": 1.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e4eca907baf9afe7",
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
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxOU1BOM1M4b3pqMERfUDRWVjdUSmJGdWFiQW5OSUVNeFRoOE9nLVg3QnRDZlVLTEJ0dGI4V1YyNVo5MVEydW5KNS1DbGMxLXE1U213OEU1VWludm9sSjIxUWJIMlAtU0xJZWhRdGpMUUhiUkg0UlhiaVBpbzJTZVVBeFB1VG0tRm90dG53RDFKR0xCbXQwM2JfdWVpUFFNcWlyWm9OLTlnZndReXBNMl9ERk0xTU5zaDhuQWVvTkZaN3E?oc=5",
      "publisherUrl": "https://nasional.kompas.com",
      "source": "Kompas.com",
      "summary": "korban pinjol mengadu ke dpr cucun ahmad janji tindak lanjuti aspirasi kompas com",
      "id": "99968d3ef73990ca",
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
      "title": "Kredit Macet Pinjol Makin Tinggi, Kini Dekati 6% - Bisnis.com",
      "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxPd2hrNS1TMEc5OWtINGpCcGhsSVUyS2JqNS1jcTRKcm84NDlyOWF6RGx6cUU5SHEyaUhmek42MzM2WjdmN2pKYUMzUDNnY3poeURSMHFRZVJ0M2hkZzRlcXYxRU11cDlRcHVROUZEek1GUmxTWDd2cU1MTmZkbTgxZ2xKdlZMZmVocFFLOUluNnVvSTRwbld2bkZxbkV3eFNhU2ZR?oc=5",
      "publisherUrl": "https://finansial.bisnis.com",
      "source": "Bisnis.com",
      "summary": "kredit macet pinjol makin tinggi kini dekati 6 bisnis com",
      "id": "f81385e932bed318",
      "domain": "finansial.bisnis.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 1.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-695d68a40e629412",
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
      "title": "Kredivo Pede NPF di Bawah 5% di Tengah Pelemahan Daya Beli Masyarakat, Begini Siasatnya! - Media Asuransi News",
      "url": "https://news.google.com/rss/articles/CBMi2gFBVV95cUxNbEtFb3gwUXJxeXhvd2xFeGxudy1MUEVfa28yWW5JTmh2cVY0bkNmN3lMcFlReXVucV9XaDNrT0VBN0Y4WUt2U18xREJqcjFDalVkdENlZzZEZnppSXp4eXJJWUFrNDFwS3Y0Qzg5TmpOMER5WGhYUm1VX25iVUtjWE01LVV5MTJHNm9LcVhBZUJaVU9QbGlqNmE2YzBfaVBJNzhyTzVWMlI4SzVuWU9WU2VQemlZMmxSTjJ2TlNLOFp1WjF0cEE4TFJNWHNGTE96UUNkSUpKMXNTUQ?oc=5",
      "publisherUrl": "https://mediaasuransinews.co.id",
      "source": "Media Asuransi News",
      "summary": "kredivo pede npf di bawah 5 di tengah pelemahan daya beli masyarakat begini siasatnya media asuransi news",
      "id": "5bf4205e343dd38b",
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
      "eventId": "auto-3a6d6f8d098ead17",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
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
      "title": "Kredivo Tingkatkan Kontribusi PDB Indonesia Menjadi Rp33 Triliun - cwibc.co.id",
      "url": "https://news.google.com/rss/articles/CBMiYkFVX3lxTE1qQkZ1QkJFNnUyT0YzMDRNV0J4OEdlUExNTEVFUWlBVFNzQ1lGdjdhbW5hZ3FDam5WTkk4VFM2aGV3WVpIOXRKSllKWFY4bU1yNm5fbUc2ODFTQWl1MmUwc0x3?oc=5",
      "publisherUrl": "https://cwibc.co.id",
      "source": "cwibc.co.id",
      "summary": "kredivo tingkatkan kontribusi pdb indonesia menjadi rp33 triliun cwibc co id",
      "id": "c481c84b66532c8e",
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
      "eventId": "auto-2337c30b0ea144bf",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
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
      "date": "2026-12-08",
      "title": "Mister Aladin Tawarkan Diskon Rp100.000 dan Cicilan 0% - cwibc.co.id",
      "url": "https://news.google.com/rss/articles/CBMifEFVX3lxTE5aM3p4TS1wb2ZPLVIwQWhuMHlUekZXeFhWenBZcXg2QVpNS0hPbnl3WjdTWnZBNDk4SHlwS0sxWEtLSkgtZHZROS1jMjlZVW02RTVWcVBGZ0FwaVdwVEVSNzB2RFgxWF9UWVFtU1J2ajJ6TldOdDJVWml1Y0E?oc=5",
      "publisherUrl": "https://cwibc.co.id",
      "source": "cwibc.co.id",
      "summary": "mister aladin tawarkan diskon rp100 000 dan cicilan 0 cwibc co id",
      "id": "09b2c01cbf0b5e14",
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
      "eventId": "auto-9fe6abf2c21d34a8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "OJK Cabut Izin Tiga BPR di Indonesia Sepanjang November 2026 - BeritaJejaring.co.id",
      "url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxQaFo3NUpPVUVOXzN0TGE0UGhSWmNubWh3OEpzbzhPZnhfdVAxTWpJRGprMVpJUmRrZjRSTnJDODR6UGtHdXVsME15Z3pwT3JDaUVUNEg5blhtdmJSLXVXSHNGZ2JrZVEyb3N5NUU4eHkzR1gzSlZwREVRdmZYckxHYXllVjNNb19TMTVSenlrdHlYVnhQWUpuT1BOcktQZ2hLWGc?oc=5",
      "publisherUrl": "https://beritajejaring.co.id",
      "source": "BeritaJejaring.co.id",
      "summary": "ojk cabut izin tiga bpr di indonesia sepanjang november 2026 beritajejaring co id",
      "id": "7c32e362ae15f4be",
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
      "eventId": "auto-84c28ec65f4e9799",
      "eventType": "regulatory_action",
      "eventSeverity": 0.92
    },
    {
      "date": "2026-12-08",
      "title": "OJK Cabut Izin Tiga BPR di Sumatera dan Kalimantan - BeritaJejaring.co.id",
      "url": "https://news.google.com/rss/articles/CBMiYkFVX3lxTFBIUFBYQmp0N0FEVlQ5YWhEWWZseFh6ZzZzTkVRVGR5djhDUG9GSHVJalc3b0tNMjJzVENibVJQMUQtaDJST2ZDOFpFc1dfOGY3RXFrY0RrMk5rblYwcy1sbVpR?oc=5",
      "publisherUrl": "https://beritajejaring.co.id",
      "source": "BeritaJejaring.co.id",
      "summary": "ojk cabut izin tiga bpr di sumatera dan kalimantan beritajejaring co id",
      "id": "27e6a321cc0bb812",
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
      "eventId": "auto-6709efe82e88dc6e",
      "eventType": "regulatory_action",
      "eventSeverity": 0.92
    },
    {
      "date": "2026-12-08",
      "title": "OJK Catat 795 Pengaduan Pindar Ilegal, Investasi Bodong Masih Jadi Momok - NUSABALI.com",
      "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxNZE4zWllRWHpzTkdPb2V5eGROWU5ndTZMcUNlTW1JaFBESUFZcWE3VVljYUJtcTFZNUd2b2wzaTFRYU9xUDlNRDMwaGdiYTBjWkV6YW0tSllFNFhfNU1VbFAxYVBaXzFpeFpEa0w5b0JPSWJvZ0w5eFFjTFp3TTdEX0o5Ui1OdXQ0T2FGQV8yWllaUVpfczRhV0hQRGt5Mk9lZGlwWGp3Nk9FQlpuZzMw?oc=5",
      "publisherUrl": "https://www.nusabali.com",
      "source": "NUSABALI.com",
      "summary": "ojk catat 795 pengaduan pindar ilegal investasi bodong masih jadi momok nusabali com",
      "id": "48553c0de636a21c",
      "domain": "nusabali.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5588c190bc2b9c77",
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
      "date": "2026-12-08",
      "title": "Upaya Membentengi Warga Lembang dari Pinjol dan Judi Online - detikcom",
      "url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxQZGN5THJZREI2a2FBQ3BaLTR3VHoxVjItX3B1dWRodlg3OFgxc1RkUmtDdVdpY203SkhKOEJNajV2SkQ2QXpaUHQ5YVVaZ1R5M3o4MXV2TDM3U1NRR2NKRjFsZHF2WkxZdHV2enB5cjh4cVoxVnJTV1dZMUFWY01iV0ZuNFVmSGkydWlfQmQxeWRTc3pHMXFCMkVHSkUxeUhMNEpuOUM3NNIBrAFBVV95cUxQa0tQOUlMYmNOVHQ1V2NhVU13V1BPUzZOMXA0T2JvNFdFSXNOUWQxaUd1S2ZOVEY2ZUs4dWdLdVFDQU5YbFpuSXV1RmsxdUoxQWUzdkgyZlduNHBUR2dWb3czU3JxMURmRzJ0WDY4dWJmSlE4U1BfbEc0WEtKSklDU056QjFXaHRhV2xINk1jblRnMHFkOWs5aFhHT3R5VmpZRzZNdHdZd0lmanlf?oc=5",
      "publisherUrl": "https://www.detik.com",
      "source": "detikcom",
      "summary": "upaya membentengi warga lembang dari pinjol dan judi online detikcom",
      "id": "7cc4d61b2f0b6a8f",
      "domain": "detik.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ca91bd84c029d52a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Utang Pinjol Warga RI Tembus Rp106 T, Kredit Macet Naik ke 5,93 Persen - CNN Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiywFBVV95cUxNVTNrc1FIT3hxb0VxTWNrZW5UU3RMbEZJTVJVTHhKUHdhcUtER01odlA0Z1VJMTZjRnNUb2hPcUlFRWlmVWNfNWNzRFJrbGExTU9mOEhxYjFiaVpycjVCaDB3cmJBM3dKMDE4MEdpMVJ4R0s1MU9IVTVacFVzLUt0dkxBWHMxUmNqQmZWbkFtaGxkYzR2cFpEQThCUGplYXdxcS1GUXlGc0loMTF4bm9MS3hVdHRWMXVWZ2lMNW1EYlZzc2VlaXdRVEE1VdIB0AFBVV95cUxPeEFWeXM1N25XZHQ3MkdnSE5FZmVzenZTQjhOcW41ckxYTlpkb3RZQlBEWmE5ekZkWWRKNmh1anBLUEpaRHRrdDlvZDE2TVQtLWNTd2x0UW9PbFVmTFlGTzZDeTc2ekx6bDBmRUtKSDBBbEV0VnlFZGgwRmVvVmFNWXpCTjZCRDY0dW5rS0FGdlBod19PeE1WTEY5SmpOYWM2Z00zdFl1U05BMHI5cG1pSHlBcTI3LVlYVWhjUFllUWF3ZWR4MDliMTg5eml3WEdR?oc=5",
      "publisherUrl": "https://www.cnnindonesia.com",
      "source": "CNN Indonesia",
      "summary": "utang pinjol warga ri tembus rp106 t kredit macet naik ke 5 93 persen cnn indonesia",
      "id": "16091c4ba767125f",
      "domain": "cnnindonesia.com",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 61.9,
        "label": "mixed",
        "negativeWeight": 2.5,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6f895e75d64f2577",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-08",
      "title": "Utang Tembus Rp106 Triliun, PKB Usul Penghentian Permanen Pinjol - Harian Jogja",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxPRE1uUndJank3RGJJaFNfN2wtT19aaWU5S3J0ejhEMVhrTlV1RWlfdUtjTnFxRm44TDdxWnhGS3hKVzVJZFFTbnhTVWRKWlVPOVZSbWNhT1pXQXVMMWs4dWNhdDc2VHA0ZlM1UFlQX0dJa3k1aFpsZ25BTERSdTVMeHIwdFBmMG9MNFlQc2JCMW5IY21jUWVHaVV6OHlIaEdRbS1XcVpn?oc=5",
      "publisherUrl": "https://ekbis.harianjogja.com",
      "source": "Harian Jogja",
      "summary": "utang tembus rp106 triliun pkb usul penghentian permanen pinjol harian jogja",
      "id": "95267166cb501be4",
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
      "title": "Waka DPR Minta OJK Evaluasi Bunga Pinjol: Jangan Tinggi-tinggi, Jangan Masuk SLIK - kumparan.com - Kumparan.com",
      "url": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxNMk81SkF6dUtxTlBDV1ZBWThMREhEUlN5VU5TYkVzUEZzU1JfNjRlRzhPOHpkVUJTVWNnMmg5REx6eFAtRVE5TVBCV1hDZW54MHhSa1Q2ZlRVMi1xdk9URHcyeWRNWF93Qy1PTVF5Z0VxY1Q5OUlGVjFxOG5EM1MwQTI2dkw5R3JsMEdEemJhX2NRa1ptX2tlLWdYdkp3ejhrZUZPUWJBajNNZDdqMHVValdiUVdFLTQyeDMySVFkSEJzbUHSAcsBQVVfeXFMTlFicHl5MTVzOUh1eGgxMkZCcnNQVDNScmZ5cUNlbE9iR1RaNjh4dE13TEh5LTBtRlFHZXhXaHRBcHBISHBsNFAzd2pUN1JjX2ZZZFlUMl9tMmxwYkJzQzF6U1lFLTRaYkF4WTgwRmNYSVoxRV9ySkRGUUtESWMxRXhxZ2JMZ0R2MzIyWC1pYVRIdmsya19DNi1uZUpXVGdLMUZ4U0FXdmtvZVhFa1dKLXJMaW1tT1lJMmpQM2lqa1UzUWYxaGVMSGZZZGc?oc=5",
      "publisherUrl": "https://kumparan.com",
      "source": "Kumparan.com",
      "summary": "waka dpr minta ojk evaluasi bunga pinjol jangan tinggi tinggi jangan masuk slik kumparan com kumparan com",
      "id": "a4e9257c6646e0bb",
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
      "eventId": "auto-96a999073d8ce344",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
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
      "date": "2026-12-09",
      "title": "Banyak Guru Terjerat Pinjaman Online - Tempo.co",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTFBYY2Fqc00wZzVZOHh1SjBZWjBuTExFdFY5U1NWMzJsZEpMVnVtR0xzOHg2N1lfQmpSQVp1UWo3aXVVamtqai1yN0VNUVdwVXZfOW1JeDc3MlZsZnlQTXZKa3BNc2NFWE1aZE5Ec3FsX0xKZVBP?oc=5",
      "publisherUrl": "https://www.tempo.co",
      "source": "Tempo.co",
      "summary": "banyak guru terjerat pinjaman online tempo co",
      "id": "91e374847aee0879",
      "domain": "tempo.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 58.4,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8a263c1bb397ae26",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "DPR Koordinasi OJK, Komdigi, dan Polri, Pengawasan Terhadap Pinjol Diperketat - GenPI.co",
      "url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxQdGpTWXBZQTVQb283NWFxWG45TDdrbkMxTGtCelZMN3F2Z2NLSkFMOXdXdlJXZlJWNVBEa21hMTA0SXJZZ3RicU9xZk5wR1p6UkJsdmpOU09xd3pEQTMzY2tIZG1BSGR1MDFUMUpkd2JIQTVLNERkZ2E4cVg3MjJ3dUJpQkhLbnlEZUcwZGM1XzRobkVYSGI5Y2xFaGMzeC1vU0R1QlFyWk9iWC1oRG01Tw?oc=5",
      "publisherUrl": "https://www.genpi.co",
      "source": "GenPI.co",
      "summary": "dpr koordinasi ojk komdigi dan polri pengawasan terhadap pinjol diperketat genpi co",
      "id": "8c4d9bbb02068a21",
      "domain": "genpi.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d4ec6b3e5239e60c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "DPR Koordinasi dengan OJK, Komdigi hingga Polri Bahas Pinjol - katakini.com",
      "url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxQT0tnb25UOUNNcGpyTWJxYllIRWRFQUJZd0xONDVsR09oNlJqdjRGSHBaMXQxTEVMTFMtYk5UOFhZcHJQNFNMYXhFQVFIbmlBUDVUUkd5aEpIVEVlMkItbVlKOWRYZDZXeDBxLXY4bEtMUWVmQ3JMQXFEd0htLUVJNE5QVkJaVzRRN0JSRWUxVGp5M0gxWmU1MW5TT2dHU3c?oc=5",
      "publisherUrl": "https://katakini.com",
      "source": "katakini.com",
      "summary": "dpr koordinasi dengan ojk komdigi hingga polri bahas pinjol katakini com",
      "id": "43d49ba303c90637",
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
      "eventId": "auto-52a63f1169bc94b6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "DPR kritik OJK minim empati hadapi meluasnya korban pinjol - Elshinta",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxPV0V1VjF2MHAwTjlmbzduSEQzV3FKb083NjdNYVMwZFJkSUJLQVVEdXBpSEt5OGZEY1Q3azNrN050VUo3RWstal9BWHAwdGZHc0twQnRjX3VHZGxHRlI5U0JZSmFmVnljaXRmZmtzX1FONWYxRGFKVjV0Q1BRRGhDa3ZwN1ZyRnU1WGVCcUlUQTdBTGRnUVc0U2ZYMlVLaFpXcWRDeHlMVXVKZll5Z3hNNXAzb0IyV1BB?oc=5",
      "publisherUrl": "https://elshinta.com",
      "source": "Elshinta",
      "summary": "dpr kritik ojk minim empati hadapi meluasnya korban pinjol elshinta",
      "id": "b20191e5962f36bd",
      "domain": "elshinta.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 61.9,
        "label": "mixed",
        "negativeWeight": 1.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6b96884473249845",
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
      "title": "Foto : Kredit Macet Pinjol Naik Jadi 5,93 Persen, OJK Beri Sanksi 3 Penyelenggara Halaman 1 - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMiywFBVV95cUxQa3o2dThzdGh1U0JDZGxuZnhvVV9WYkd4aWdycERHM1ZwUFFVdGhWQTNUVVhxRmpROGNLVU1SeHNQM2pFN3FidExYaGxqaFN3TkVGVUVVVGcwVFl0NGlWMEwxVWNCMlFIQ1BUeWNwNFozRXFON0tVUlNnZW1HcVJFQVh0eElQUWtUeVl2cHV6Y1lleWVWMHRnUV9ZT0RWcDljUGVJN1c5LVpoQnlKVmlrWVRiQk92ZWdEZzJITXJhRjEyYXAzdGVhX2ViUQ?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "foto kredit macet pinjol naik jadi 5 93 persen ojk beri sanksi 3 penyelenggara halaman 1 kompas com",
      "id": "ac3a0be72ff9b31e",
      "domain": "money.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 63.3,
        "label": "mixed",
        "negativeWeight": 3.5,
        "positiveWeight": 1.6,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d5e7700320fca6c3",
      "eventType": "regulatory_action",
      "eventSeverity": 0.92
    },
    {
      "date": "2026-12-09",
      "title": "Foto : Kredit Macet Pinjol Naik Jadi 5,93 Persen, OJK Beri Sanksi 3 Penyelenggara Halaman 4 - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMiywFBVV95cUxQQTFRX2ljaUw3dkZ3TmREY0lHampWV2FONnRnaUNZT2NiLXRnZlpyanU5dGN0ZFJQTEJYaVBlLVZRakZxRUQta1NzcnpDQWFudHhneE9YQVFfSGtsRC1qaV9qZnV6eHpZLVJpaXRMejBLaTg5SDFrQ2kyZmhXUHRjTkJkUkdoXzBweE5TTHI0YVV4MXFPbkFVRGVVWWt0N1BfNkFNMHo1TlBsR05idFk4NWdHV0toUjVRMThfWEx3Z0Z6YTllemNTdGx5WQ?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "foto kredit macet pinjol naik jadi 5 93 persen ojk beri sanksi 3 penyelenggara halaman 4 kompas com",
      "id": "f325fc4aea445785",
      "domain": "money.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 63.3,
        "label": "mixed",
        "negativeWeight": 3.5,
        "positiveWeight": 1.6,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d5e7700320fca6c3",
      "eventType": "regulatory_action",
      "eventSeverity": 0.92
    },
    {
      "date": "2026-12-09",
      "title": "Foto : Legislator Minta Pindar Tak Ikut Disalahkan akibat Pinjol Ilegal Halaman 4 - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxPRm9QcWRkdFJQWS0waVhOekQxZjFGS1pvdGpGd0JNUjRqM0R4OEdXMUsxR09nbG8xUEViX0ZpVktmOVZWS25KNkUydmk1TXY4aEVsWC1VR0V1NDNEeDFINmZUYlNPR1RER05hU3dXZGlCbUNkcVB6MUw1S3pYQUZBU2FMZUV1QUR4ZElVaGdMbldHb211RDRXTGFHbmlLdnZ5Ml9qQVFlR0FGNXdHYXp5d3FsOEllWS1GWXhOSEE2MXo?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "foto legislator minta pindar tak ikut disalahkan akibat pinjol ilegal halaman 4 kompas com",
      "id": "8bba9f0517d3ec07",
      "domain": "money.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 54.9,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 1.3,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b2ba455f7680b22a",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-09",
      "title": "Foto : Pinjol Resmi OJK Desember 2026, Ini Daftar Lengkapnya Halaman 2 - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxQN3pRbG4zdEMxaG9XcWpILXZiRUQ5YVFraVRPT3djSF9GcGZKOFcwbzItajRuMXJMb0daOGtyV28wM28xTmJMUUVIZDRhdF9mRS1Id1VXTmtoaWttemZFTDljRVhtZXVsbDUyMlZjY2E4WHVBc3U0LU01Z09iUGR4b2taSDVKdXNrbTlNc00wQUJLMDB0ZVVnVS0tU0R6OE9VV0F2Um5BTlpmMkpjcHdMVjlPMEZCby1NTkUtWkRUcw?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "foto pinjol resmi ojk desember 2026 ini daftar lengkapnya halaman 2 kompas com",
      "id": "e7bbcce6b2b0419c",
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
      "title": "Iman Sukri DPR Minta OJK Tindak Tegas Pinjol Nakal Teror Nasabah - katakini.com",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxNZGtDLWljdHc1dXR0cHFQZl9mZjdpR2lhakdRU2RZWlVKbjNFd2xscDIybUJnMnN3dU1lWGRhRkt5NTFGdWRzNHcwQnMtUEFBc3kyWFA3RVdGb0hfejFWc2dNVGxKUmVaQ2otZzNnNXdNaXBNajkyeTNqUWdwamZNMC1KMld1SDA5bWFHUDlha1FGbm1YVjVlcUdlMDJlb3dJSlBzeGx3?oc=5",
      "publisherUrl": "https://katakini.com",
      "source": "katakini.com",
      "summary": "iman sukri dpr minta ojk tindak tegas pinjol nakal teror nasabah katakini com",
      "id": "e17175dc6aca5a67",
      "domain": "katakini.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 2.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b407a83206011179",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-09",
      "title": "Iman Sukri Desak Komdigi Percepat Lembaga PDP, Amankan Data dari Pinjol Nakal - FPKB DPR RI",
      "url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxPeGRpTFM4Ynp4TERtUDJoU3dDWmRzT0lkZHQ1Y0Z5alFCUmZyV2pURG52UmRaM0pTVm9ScUptTXlrZFJ4TUQwYkUtOGVWTElSVEJRSlVBVnFYNG9FSU5SRkg1TXdXRnpLbzI3emJDU3dVUVl3VXBhczhzcEdjUzZlcUxyRFZuWjJRWUFPaDJ0Z05LRjljbmI5MDNYOHhreEVkLVhQWDdIY3BXMVhDTkliTnNGWC0?oc=5",
      "publisherUrl": "https://www.fraksipkb.com",
      "source": "FPKB DPR RI",
      "summary": "iman sukri desak komdigi percepat lembaga pdp amankan data dari pinjol nakal fpkb dpr ri",
      "id": "52ccad77c0a06bd0",
      "domain": "fraksipkb.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-dff82f174a6e1eb5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Isu Darurat Pinjol, Misbakhun Ajak Publik Cermat Bedakan Pindar Resmi - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxPSXVzU0M3TS1paGFpeXRGbWRiS2VPX3hmZkwxaV9MMkdVZ1BQS1psR1czY1c0cmxlcmhFNTlQajh3SnFTR3dMYVdQY2M4WFFSb29LSVNJY0dNSTJ5d3J2ZGNXc05TdzRFX2xzZVNscEQtZkNSTzM2R21wOFFQUzRVQ3lEVGhZb29oM1RIY3l2T2p6SFB1MGhjc2ZXUi1HcGprZ192MEI4SGdpSTZUYk1sbXdwbTBYQTNjdlB6RWNXQlRrcDZxSmfSAcsBQVVfeXFMTjQ5REdjSjNvX2pCZUlxOWUxeVMybFM2M0I0SGxQaXZtQmF1eHduYVRJNE5uZUhvY1hveTQ4X2VzX3NOMk5IbU5ELUt3S3FuSktycDJ3MXIwd0lOOHI2R0R0QXY3dDZDNW1BUTFJdG9aWnRhXy1Ja0pBam5pREwtcHNZMXI4TDJqUWhRXy1yY0Q0QUtMZlBvX0RlOWxncFd1VDJSbTVTWXVPZmFfVEdLMDBxei1KSTFIX0RISS11clRuZzM0M05KLTJYb2c?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "isu darurat pinjol misbakhun ajak publik cermat bedakan pindar resmi cnbc indonesia",
      "id": "d92819a943c70570",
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
      "eventId": "auto-69cdd6fde37e5a40",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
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
      "title": "Ketua Komisi XI DPR Sorot Kontribusi Pinjol Legal bagi UMKM - Suara Surabaya",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxPM0xOV2gwMUF5dHpUU052cjlnNWVUdGpETXpuN3NwS2dEcGgwNjBGN1d5ZFVzYUhIaGhfejdCQlNwSlQxSk1ldXdzWVZURG9KUkpoQTFINnRwS3JRNWNhV1dkekNhYjlkSGR5dXRwTGtlR3lzVDdBUUpXRGJfZEZnMjBuLWRwOFVETWZ1VWlUdE12SDM0anZKNks2N3YyMGdBbHVqOTRPS043ZWptVGc?oc=5",
      "publisherUrl": "https://www.suarasurabaya.net",
      "source": "Suara Surabaya",
      "summary": "ketua komisi xi dpr sorot kontribusi pinjol legal bagi umkm suara surabaya",
      "id": "5e1a71c80e8367cc",
      "domain": "suarasurabaya.net",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 46.5,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4ea38fe4f1095b8f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Kredit Macet Pinjol Hampir 6%, 3 Fintech Jadi Biang Kerok - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxPVW1XMm1BelFMVDg5NVpjQ185cEwwcDd0cnZqVm53cXJ4X3I4cHlhYWs5MUJHT0RmcVhKN1ZkRUxmdk9vSWZFeW1Wa2tVWHpOWER6WVNfbGtUVHRrSF9YNmJ2MDRnb1BudVBwUnhPV3VCR09JUkJSV1N1dHdxU1JFOHhsa3dBNlAtSi1UaUNpM21lQmlOZHdoYnhhazRZdVlVTFkxMG1QTVRKUWlpMzhZdXF6ZlRTMjha0gG-AUFVX3lxTE1KdURLRlNHWkR5UFlheVpnbkFIUFBRNFhYY0ZtZE41YlpDVEIyTXBkTFJwOXBteVBPNkFIMl9DQ0JNcE9kYlZmalpkYmZxME1UMnlWVVBVVWRSeG5JejIwTlhKN2ZNQkFWZS03NFdQN3M2TDVXVXQwaEJ4UDBuUGVfYTJibVNNWEdUS2ZVLUR1dy1paG5kV0hJLWRWbVZDSGxEeENPUEZ3cUtFSkNpM3Fxb2p6QnBOYUVud0ZFWnc?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "kredit macet pinjol hampir 6 3 fintech jadi biang kerok cnbc indonesia",
      "id": "68e2cf291e30a61e",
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
      "eventId": "auto-d015f4e81e7fb8a9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Kredit Macet Pinjol Naik Jadi 5,93 Persen, OJK Beri Sanksi 3 Penyelenggara - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxPOEx0WUdlUVRJOW9Rd1BTMnNERE56cXRSc1ZRbV9xWkdyWXlvUFQ0alg4MjdRQ1BEalg2TFB2SGhkZlQ5SWIwQUpGSXpTamk3TGRnXzh2U1ktVHZIZXVGWFdTNm11OHpvbHlKQ3NhVDFOdWZ3SWhHMnplYmUxWGRET2gwc1NJelVUcG9ZeHJKWjZIaWVKdlE4RjBDTFZHUlZwVVE2ZUJRUnlZZ0t2RFNlNGNic043ZWN4QVpFb1pVOUI?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "kredit macet pinjol naik jadi 5 93 persen ojk beri sanksi 3 penyelenggara kompas com",
      "id": "7ad1c358eadecc3c",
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
      "title": "Kredit Macet Pinjol Oktober 2026 Tembus 5,93%, Lampaui Batas Aman | Pusat Data Ekonomi dan Bisnis Indonesia - Databoks",
      "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxPYXhfTVNlRTJvckRlaHlBQ2wxcG9HTmpZR0NHeDl4anI2NUJwSnpSSGdxbTdEMURKeXpnOXNzakFWT1c4bktTVE1yRmFHdFFHcDhoV05yb1Q4cFBZRUU5VGZiZmxWN2NJM3V3LXM0OXh1eC0yMk10M29QS2ZhM1VaTmFROU55NGszUThObGdKTVhrWEVQQV9kUjlUaWh3NEpkRVFjRThPaEpsMDh4ZE9OZ29tQUdSUWI1ZlFVZ2VQdm1EQmxKRmc?oc=5",
      "publisherUrl": "https://databoks.katadata.co.id",
      "source": "Databoks",
      "summary": "kredit macet pinjol oktober 2026 tembus 5 93 lampaui batas aman pusat data ekonomi dan bisnis indonesia databoks",
      "id": "a59195ee0402e33f",
      "domain": "databoks.katadata.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 54.9,
        "label": "mixed",
        "negativeWeight": 1.5,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ac35eadd4d0356a7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Kredivo Catat Kontribusi Rp33 Triliun terhadap PDB Indonesia - BeritaJejaring.co.id",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFA1WXp5a0pncnZBSVFoRXF5MXplcWpuY3RiOFFxZHVhVXRuRXJQNU9sRFY5NGd2X19paHY3YTA3dUIySS1VSWVPMUZyMW9PbzdaN04xbjB0OEdRbERqbUkwdFNFc2stWk5iVG9JZVJR?oc=5",
      "publisherUrl": "https://beritajejaring.co.id",
      "source": "BeritaJejaring.co.id",
      "summary": "kredivo catat kontribusi rp33 triliun terhadap pdb indonesia beritajejaring co id",
      "id": "a2b29b9c2c78ddc9",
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
      "eventId": "auto-28062262027409c1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Kredivo Perluas Pembiayaan Digital UMKM, Kontribusi PDB Capai Rp33 Triliun - Selular.ID",
      "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxNdFFKMXpwUkJtckk2aDVnZFJ4WDl6SFlNYXAtN0ZhLU5ZTWZSeUpnYmVWSDJ1SzJsbUFzR24wV3IwMG9yZEsydDIxNmhlUjF5blZtSFVGNTlFYnIybGFWYkFyajdoV0E1azlaYTZKNWhBQXBhMjR6SWNVTXgtN1d0c0RFOGUtaDJFUDU5TlIzdzNTMXFGbDR3Wjc1M0NtcG41dzR3?oc=5",
      "publisherUrl": "https://selular.id",
      "source": "Selular.ID",
      "summary": "kredivo perluas pembiayaan digital umkm kontribusi pdb capai rp33 triliun selular id",
      "id": "5fcfa315e75f7f33",
      "domain": "selular.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-fada105834668bd6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Legislator Minta Pindar Tak Ikut Disalahkan akibat Pinjol Ilegal - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxOZUJQWGxMdE5DX2pfbEg2TURjaHBRT3F5WTVkTVcwQTNzb0VuZWtKbnZwOXRYZWhVdzBCdG1RUjhjMGhCcVRsQ0hFXzBlVzI5Z0dJNjdJcTZzS1d5V0hXVlB3OEJ6SGU5M3hqa1BnOGxST1FEWnlleEpld2k5SEhlZXVDMHNHQThTbmJzRllFLVdpbE1KdGlDMi10UzNrWFE5X2ZnYkIwSjhmVTZYNWQyRklFMVdLUQ?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "legislator minta pindar tak ikut disalahkan akibat pinjol ilegal kompas com",
      "id": "0704cfc2652f79c2",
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
      "title": "Misbakhun Ajak Publik Cermat Bedakan Pinjol Legal dan Ilegal - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxNN0pUdVIzc0NfVVVMam5FQTRldm11MFl1Q29Sb0puemxuSENxdUttQnFiNVdzM0NNY0c3MDQtUG1LV2xDNXc0OVkyaDJISkh1Yl9wcWpkcndtY21aUUZMc2ROMmFEQ2JmTEZsRnlvSjd5bVhSZjBwc0I2WHlER3dZYjBmZkY4Qmh3YXFGU192b0RHSklObHR2eld6YUF6MEVyQW14RW5YLXBvWDJXODhsSmVDWDFVV3ZCTE1leEt2VQ?oc=5",
      "publisherUrl": "https://nasional.kompas.com",
      "source": "Kompas.com",
      "summary": "misbakhun ajak publik cermat bedakan pinjol legal dan ilegal kompas com",
      "id": "6d6483f27c3c52f8",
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
      "eventId": "auto-1ac7b298f663b1ec",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Misbakhun Minta Polemik Pinjol Tak Disamaratakan, Soroti Beda Pinjol Legal dan Ilegal - Warta Ekonomi",
      "url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxQSlJUX1ZrVXZ0MzRVMUpGaHJkVkQtQmtxYWQ2MnNzbXdqaDdkVHB1TnctTE1fZFRFc2RaRFU0Q1ZkTlhGaVVBWElRMEEzYzRjWHpvU05DQjBiWUV5VkdFaU5Sc2hReGI3SGpQUjA5a05ieWJkN2ctTVVJVkdEUV9oRm45ck1yLUwxS0J3MndrQVhzNFdBQVBKemZpZmI1RHN5b0Q0MW0tS2FjcjhTYlJJNTNIZGRiOHh2UW1vZDh1NNIBxAFBVV95cUxQeWN3WjRMQ0xsTXNoRnRCZnF1NGRGTWw3bURzZEc0VWJOT0R0c2ZYMlpvUlRMOW9oeFRDTjlzYnM3aFZWTDFJNUhQT0FFNFRoWFA1MG9tTUFzc1JBRk1FSm5RVGxYNEt0TkRoOUxKUTdVVUdxSEpaMUV6dFNZQ2R1WFlFRlJzLTZWVy1sQzEwVE9HbVBKUlNUVGlmUkRiaVBIWmh5Vzh4WkV6d3FGNnpxTDdVbjBtLWhSc2JpaDl3aVBhUldf?oc=5",
      "publisherUrl": "https://wartaekonomi.co.id",
      "source": "Warta Ekonomi",
      "summary": "misbakhun minta polemik pinjol tak disamaratakan soroti beda pinjol legal dan ilegal warta ekonomi",
      "id": "dde53c3369a049ef",
      "domain": "wartaekonomi.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9f8ccd771f05a713",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Misbakhun Minta Publik Bedakan Pindar Legal dan Ilegal - Limapagi",
      "url": "https://news.google.com/rss/articles/CBMiY0FVX3lxTE13VTU2X3RPVGZvaEhyWjNLQWp0NUxHeFpQOWRhSHlWTXp1UzhqNk9sdXBEOWR5OTdqaGd5dU50WU9fOVFuUW1yMU9jdlVXbEFCQnd4azdnc3NaVU00UFR6aFFYVQ?oc=5",
      "publisherUrl": "https://www.limapagi.id",
      "source": "Limapagi",
      "summary": "misbakhun minta publik bedakan pindar legal dan ilegal limapagi",
      "id": "b62d8d21e31ee584",
      "domain": "limapagi.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-395c05ec6c8fd430",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Misbakhun Minta Publik Bedakan Pinjol Legal dan Ilegal - MediaKompeten",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE4ySU0xLVlRbl9XVklqdHJvMzNHNUVjU2pvYlg4M1RoRVFPbnFhWkFtTlJfS0RlWjlNVVBTUldYS0Q3MGpyenFGeTlaVldlZlg4YjdTR2l4ZTNMcUZveS1xUHZEbFN2S044MThvZUh1aEc?oc=5",
      "publisherUrl": "https://www.mediakompeten.co.id",
      "source": "MediaKompeten",
      "summary": "misbakhun minta publik bedakan pinjol legal dan ilegal mediakompeten",
      "id": "5cb1b4ba3374e44a",
      "domain": "mediakompeten.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b236a86b9683de41",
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
      "title": "OJK Catat 94 Pinjol Resmi yang Telah Mengantongi Izin - شبكة تواصل الإخبارية",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTFBndnJhWmtqcXcwZ3dRbWI2TjJ1SWk2S3o0dmZZMGpzZzBOcWZHUVY5QjAzWVhIQmhWSXJacVdCeFR6T1p1Y19DT01nYmdrZTZGZUs4?oc=5",
      "publisherUrl": "https://twaslnews1.twaslnews.com",
      "source": "شبكة تواصل الإخبارية",
      "summary": "ojk catat 94 pinjol resmi yang telah mengantongi izin",
      "id": "08ac129f4de04da6",
      "domain": "twaslnews1.twaslnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-87ff7cbcc50c2046",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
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
      "date": "2026-12-09",
      "title": "OJK Catat Kredit Macet Pinjol Naik Jadi 5,93 Persen - Demokratis.co.id",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE1rcVcyX1pZalRfOFV3QkR2WHpSbGNJN2RxTDEyUkNrWWJBLVVod1Z4Y1N1bE12cmthQUR6TXBfZWxKOTNUUjNmMDZUYUZFVk9xOGdvRlZTZ0tYV3p4bEZvOEE4MEc0WnM?oc=5",
      "publisherUrl": "https://demokratis.co.id",
      "source": "Demokratis.co.id",
      "summary": "ojk catat kredit macet pinjol naik jadi 5 93 persen demokratis co id",
      "id": "27113c214fe09f70",
      "domain": "demokratis.co.id",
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
      "date": "2026-12-09",
      "title": "OJK Catat Kredit Macet Pinjol Naik Jadi 5,93 Persen - Limapagi",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9LQlczRVRkdHBGMFpjbWd2Nml2MFdzSGgwaENJaUczb2U2LUFnX3JUM1N4SmY2NDg2eE16R1diMHpacWRPZllLeFh6WGR5REd3Tk9CX2hIY2ZyZlJIYjkwNloxWmVWd1pPZFd2TQ?oc=5",
      "publisherUrl": "https://www.limapagi.id",
      "source": "Limapagi",
      "summary": "ojk catat kredit macet pinjol naik jadi 5 93 persen limapagi",
      "id": "5c8c0c3ec3811012",
      "domain": "limapagi.id",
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
      "date": "2026-12-09",
      "title": "OJK Catat Kredit Macet Pinjol Naik Jadi 5,93 Persen - MediaKompeten",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBXUjVtRElMR2JfUFg3VUE1QVM0QjA3c2ltdzJXbVgzWU15M1p2TVprRDBwN2R5RGRWZjA3SjRFRDRWY2F4dVlIVUtUNUFJZkliQTVyWWxPN3o1R2QxLXZWUXlibWFPNEdoUVBXUW5XaHE?oc=5",
      "publisherUrl": "https://www.mediakompeten.co.id",
      "source": "MediaKompeten",
      "summary": "ojk catat kredit macet pinjol naik jadi 5 93 persen mediakompeten",
      "id": "c4b2d2fd3a52e2b0",
      "domain": "mediakompeten.co.id",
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
      "date": "2026-12-09",
      "title": "OJK Catat Kredit Macet Pinjol Naik Jadi 5,93 Persen - شبكة تواصل الإخبارية",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTFBpaENTNUFxbW1rMlZiNEM5OVRYSTBZZFRCQ0NxUWdUWldQUzhJMWZpQWpTWEtmNmx5WVlqcWNEc0FtbVJldV9pT1ByclAtY1I3UE1N?oc=5",
      "publisherUrl": "https://twaslnews1.twaslnews.com",
      "source": "شبكة تواصل الإخبارية",
      "summary": "ojk catat kredit macet pinjol naik jadi 5 93 persen",
      "id": "24cfe18d7c66aef8",
      "domain": "twaslnews1.twaslnews.com",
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
      "title": "OJK Catat Pembiayaan Pinjol Tumbuh 14,25 Persen - BeritaJejaring.co.id",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1YUDZiOG80dkRkTHRVNjY5eEpJVjJRN3BrQ2YtU1VfeU14UGdldjgxTTB3azN4bXd5cC1pTVZwYkszak82d0V1d0Z3aDBNWk5JZktIUTl5WndzNm9IVTBsVHFtNlQweTdXdWNQQUlGaU8?oc=5",
      "publisherUrl": "https://beritajejaring.co.id",
      "source": "BeritaJejaring.co.id",
      "summary": "ojk catat pembiayaan pinjol tumbuh 14 25 persen beritajejaring co id",
      "id": "615bd2e307d1ff3b",
      "domain": "beritajejaring.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 40.2,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.4,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-98c0615e9c140542",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "date": "2026-12-09",
      "title": "OJK Catat Pembiayaan Pinjol Tumbuh 14,25 Persen - MediaKompeten",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE84aGhIeExwYlpBbHhWLTdRUkJwVEIxV2R3WXpzdzJaRHBNbGV5QTM2UnlLdDZNRG5rRkZCOTQzWjBWcWNwM0J3dEFPUmhBcXdnR0hlUzNwenBHaUJieXpuRHpQYmM5dTlJajdaVA?oc=5",
      "publisherUrl": "https://www.mediakompeten.co.id",
      "source": "MediaKompeten",
      "summary": "ojk catat pembiayaan pinjol tumbuh 14 25 persen mediakompeten",
      "id": "5297643ba358b087",
      "domain": "mediakompeten.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 40.2,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.4,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4b0a9358b08a4303",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "date": "2026-12-09",
      "title": "OJK Catat Pembiayaan Pinjol Tumbuh 14,25 Persen - شبكة تواصل الإخبارية",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE1RcG14RDF5ekJkcGY1LVRBRTZ2MDJNVENDbEEwWS1iNllHcTNWNTAxUWpXcUE2SDAwRXlfWEZib0JXQU5hU2J4STZicE04S3RfWXpr?oc=5",
      "publisherUrl": "https://twaslnews1.twaslnews.com",
      "source": "شبكة تواصل الإخبارية",
      "summary": "ojk catat pembiayaan pinjol tumbuh 14 25 persen",
      "id": "3aeed61ef049586f",
      "domain": "twaslnews1.twaslnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 40.2,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.4,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-173517a8d6b4efb5",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "date": "2026-12-09",
      "title": "OJK Catat Premi Asuransi Komersial Rp278,05 Triliun - Limapagi",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTFAwRVNtYlQxT2J0OE82VjhodjJ4WWV6d3RtaHE5MlRuNUxfR0ZiejQxWm90Z1hnUGw4SUtvS1N4MEJWNGhmUWZqamxHV2ZHdklrQXkzQ0xaaXhDRlpTNTVqVzRreWxpa2hIbnJVVEJGQkdnd28?oc=5",
      "publisherUrl": "https://www.limapagi.id",
      "source": "Limapagi",
      "summary": "ojk catat premi asuransi komersial rp278 05 triliun limapagi",
      "id": "8ef0fb47a83716c5",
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
      "eventId": "auto-b7ae71d3f1bc005a",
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
      "title": "OJK Mencatat 94 Pinjol Resmi hingga Desember 2026 - شبكة تواصل الإخبارية",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE9seHdENV96YXhHbzU3bHZKZ1BXSnl2cGNTRmZ4RFM3TVRvNmJRdEwwYlB6R0ZpcmVBYXRpZEx0dzlJWXRlbmRKbkJobE1SYVdJeTNB?oc=5",
      "publisherUrl": "https://twaslnews1.twaslnews.com",
      "source": "شبكة تواصل الإخبارية",
      "summary": "ojk mencatat 94 pinjol resmi hingga desember 2026",
      "id": "871f4760ee58a363",
      "domain": "twaslnews1.twaslnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7fc17bd076511e27",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "OJK Setop 1.529 Entitas Keuangan Ilegal, Mayoritas Pinjol - Bisnis.com",
      "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxQeURJcm14eDZQRlNhWjdhVXk3cUVYel9wV05SZnYwZmRYSFNZTE43cDh3Vmx5TDlpYjlSNkdrZDhTSjI5ZmF4ZllEbDhLTVg5Qk5TaDk0c25XUU5WWXJhakhhd0diWlR1SF85ZlpGb2RrUnVvalJ3RHB5Y0RITi1NeXZfYXJWSUVPdlBMaWo3QzZ0VlVPSVNmUk9LVnhONEdBck9zOWRIQ1IyZThpM0Ew?oc=5",
      "publisherUrl": "https://finansial.bisnis.com",
      "source": "Bisnis.com",
      "summary": "ojk setop 1 529 entitas keuangan ilegal mayoritas pinjol bisnis com",
      "id": "9182d0d5493dfc54",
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
      "eventId": "auto-0a1967798503a905",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "OJK Terima 110.345 Pengaduan Konsumen Jasa Keuangan hingga November, Mayoritas Pinjol - TradingView",
      "url": "https://news.google.com/rss/articles/CBMiZkFVX3lxTFBCTmNXd3BvdlN1MGRnQXMyN2taU25EUE5pSjJYZWMxRWRjdUVkMF9GNWFNcW9DM08wb0dtNGV2MzhEamRjMm0ydjY1R1Q0aUpESTd3WG15cE5xVkM0MF9LOGRZNnRwUQ?oc=5",
      "publisherUrl": "https://fr.tradingview.com",
      "source": "TradingView",
      "summary": "ojk terima 110 345 pengaduan konsumen jasa keuangan hingga november mayoritas pinjol tradingview",
      "id": "4e6b8c1ac0456725",
      "domain": "fr.tradingview.com",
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
      "title": "OJK Terima 110.345 Pengaduan Konsumen Jasa Keuangan hingga November, Mayoritas Pinjol - TradingView",
      "url": "https://news.google.com/rss/articles/CBMiZkFVX3lxTE9CejFZbktlWTN0ZVYzS0xlb1gyWmJaTUZEbVdDTTJ4U3BrU2VnM25DbFBtOWtOaEs0UFpLaERqX3QwRVBmOHNtVVdiTWZOR0gtbVJseXZuUHhJa1dyYlZraGhRWGdFUQ?oc=5",
      "publisherUrl": "https://es.tradingview.com",
      "source": "TradingView",
      "summary": "ojk terima 110 345 pengaduan konsumen jasa keuangan hingga november mayoritas pinjol tradingview",
      "id": "7b5043178b4a6e04",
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
      "eventId": "auto-3cd1acbeb8333fc7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "OJK Terima 110.345 Pengaduan Konsumen Jasa Keuangan hingga November, Mayoritas Pinjol - kontan.co.id",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxOX0ZPbFAyWGVnLWhTYWFwdDJOT3RrMWFYY0sycmtrVGdXMUNxRmxnejJ5eTVxamtiaVJySkdoY1hPb3IwMWFiZjRQdDR4WUREVmZ6QXJJdTZTRV9IOTlQRkx4TW0tUjRmOWhsbFdTNmFjV1RvU2JiZ0pjZ2VvbFdKeEp6UkxDR3ItYndtSVNINXJTUVEtdHgtbXlxa210bU5pRFIxRGNNRWFJcG82LUo1Y2hpdHhmLW5oU2fSAbMBQVVfeXFMTUZ3bnNKOUNyY015VFNiUkh4Ui1xajBUUG5NbnNUMmduNTRXZUZHb043eDYxODhNeTdjbFUtaEtLYjNDc21IQWxtVFJiajgyZDlIbW90RE5DOFpIY2txUXNFZkVqZ2x0OUc3d0FoOEdkYVJMRVV4QW9Qa2hEV0g3cnh3RHp5cnVuU1JjM1RyTVBORWk3TVIyVnNVWTRQMFNDQ2tKMFpmZ2otWVRVdXg4cDVzRnc?oc=5",
      "publisherUrl": "https://keuangan.kontan.co.id",
      "source": "kontan.co.id",
      "summary": "ojk terima 110 345 pengaduan konsumen jasa keuangan hingga november mayoritas pinjol kontan co id",
      "id": "11fc3ce8eae0fab3",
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
      "eventId": "auto-3cd1acbeb8333fc7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "OJK Terima 225 Pengaduan Jasa Keuangan di Gorontalo, Pinjol Paling Banyak - Bisnis.com",
      "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxPVlViSDktUGlMLWxOZ0g3YS1pbm44ZENsdGZjMFpvbk9pdkJNQnZ2S1lES2dOVXZBakYtbHk4R2JxUDRSNGs0Yzd0LUhsTy1rcFd1NFlCNERuQ2d3QXM3Mks5N25LM2l1YzBoMzZ5akd1dFFYTmxfV3lKRFJibXl5TGJ4Zmp2NHZ2alo5Z0g2QmF1U181c2NiNEtwejlYaDcxWGxiYzlIQ1hseUNMWXJ6Mk9DaWJWaXRFc09NdUp3OXNVWW1KRUE?oc=5",
      "publisherUrl": "https://finansial.bisnis.com",
      "source": "Bisnis.com",
      "summary": "ojk terima 225 pengaduan jasa keuangan di gorontalo pinjol paling banyak bisnis com",
      "id": "2a230d25f4d0c3cc",
      "domain": "finansial.bisnis.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-24649219194a8274",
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
      "title": "OJK Waspadai Risiko Pinjaman Daring, TWP90 di Bali Naik Tajam - Bali Tribune",
      "url": "https://news.google.com/rss/articles/CBMimgFBVV95cUxQcEtuWFZuZlhrMUNTSUZ2Z2xyUWg4Wmpnb2RJNF96NWZzM1lnX0tKNnQ4bUFUZ3VyZGFLTEo3Z2xtLTViUHotT2xvOXBqNkxyT3hCd21lUkFGRW0xenVPZEVrN3BCZC1RN1VGdkJfYlF4TzEzZktnd3YwdmU1WVFfd0ZVcVAxRDRRNkNNZnN3SmZzSzhpRXV6emVR?oc=5",
      "publisherUrl": "https://balitribune.co.id",
      "source": "Bali Tribune",
      "summary": "ojk waspadai risiko pinjaman daring twp90 di bali naik tajam bali tribune",
      "id": "ef98e6f08aaa464b",
      "domain": "balitribune.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 51.4,
        "label": "mixed",
        "negativeWeight": 1.8,
        "positiveWeight": 1.6,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-73f6de6a927369d4",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-09",
      "title": "PKB Usulkan 5 Langkah Atasi Pinjol, dari Audit hingga Rehabilitasi Korban - kumparan.com - Kumparan.com",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxQYlNwNHMxT3A5VEVOT3JNdi1ndjFLSmNjY1VwaUVaVV83bmJUQ1hkRFJzQkx4bXR6NjlJYUU0c2NLaTIxMkNpOXZPaVdzM0ZfYmZZMmFMMzZkcnlvb3ZqUXYwVWI1WHE1NzBXeEZhYWxzSzRObVc2Nkx3QUlLY2tkYnFkbEhhcEdaOHREMXhYcmM0a0FBYWpEQVlpdl9vMVNHd2FvYXU5MTRheEZNVENvelFqaktaNjduOVHSAcIBQVVfeXFMTXdLQXA0dFNXeHJZN1RnMUZ3NUxxN19pdkJXc2FOTHdvMWFFNmtHb3BfVXJpazByT2FmN09Xd1lsTlJTQWYwVzE2LVl2RDJ2YmcyajhvUUY1RVcxUjliZ1BHUDVSdXlsN3N0Umh0WlZ3U1BleldjMFZYTzFSaFhQTTdTaERucVA1cmpTc3BRVXFQTVVKSTZrTXhEMm5Rdm8wQ1d2TjI2Q00zSXhJS1RJOTJSUUE4cllPUkN6dk1iU0pqVkE?oc=5",
      "publisherUrl": "https://kumparan.com",
      "source": "Kumparan.com",
      "summary": "pkb usulkan 5 langkah atasi pinjol dari audit hingga rehabilitasi korban kumparan com kumparan com",
      "id": "2828b52898d8e26d",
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
      "eventId": "auto-a7f99a8faaf736d3",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Pembiayaan Pinjol Tembus Rp 106 Triliun, Kredit Macet Ikut Naik - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxQQnJaR1VsYXhycGdkRGp5bFJKMF9YbmxwQ0xfQWZWeUZtNVVRRkZwUENVN1R6d3o2VVJhdHRnNW91SGlFemR4dmxXb012UDJtT0EyZWtiUW1KdGMzQS1taXlST19Bd1oydUl6cmRndzZrMEVnYTVtRk55VFRzYk9XLUlRMU40eXJadzJLQ0pxUWdWZlhmOVllTTJQU3RXNGJtSDN3NXhCdUV1NE9jOWphOW5PTQ?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "pembiayaan pinjol tembus rp 106 triliun kredit macet ikut naik kompas com",
      "id": "221a6f7ee34fede3",
      "domain": "money.kompas.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 54.9,
        "label": "mixed",
        "negativeWeight": 1.5,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-812be43656a2a1f7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Perkuat Pengawasan Pinjol, DPR Rencanakan Koordinasi dengan... - Langit7.id",
      "url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxNTjJKNFozQW1PYWFNN0xmaFhHN1AySHpuVjNaRDZJYm04alRMMjdSby1HMkRQWU0tM1JJaE04NV9pOVI1eGswcU42WDhuaVByV0RoWXBhb3RwZE82NXpxZTV5eEVta2VWNjhYa1ZBMEUtZ3BZRzJGM05odENJLXZXaGtyeGY0SHJyY2pxcE1id25hWUVVT3FSNWxpMDljUTNUZm90Ynh0Vng1WkI3Q053NDliVUlEYkplMjRCeGhtUmZoY01N0gHLAUFVX3lxTE1TUUpNRWMyUllMbFBEMWtrb0ZkczBxZzh3amdkbW01dmptM09CNXhtVy1EaHJuaG5wdG5DZ1hoM3dFQ21qRHBFSWc4bUJDWm5fWFl5eHQxUTRUbzh4QktKUmJnMW1SUHl5Z3BJelZaTkhiNWkzbXFZWE1sRDRpUEx0NEprSG01ZHFva1ZUS1BZNmw0bWFESS12X2lIQTlXQU5WU0tjb3RUQmFUbzgwVWV6bFBpRlNsM0JvVFA5aVk2WklOdHBNOU81Rm44?oc=5",
      "publisherUrl": "https://langit7.id",
      "source": "Langit7.id",
      "summary": "perkuat pengawasan pinjol dpr rencanakan koordinasi dengan langit7 id",
      "id": "e2408ecdb34dbce3",
      "domain": "langit7.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9dd9d63aef13b01b",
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
      "title": "Polda Metro Selidiki Postingan Seseorang Bunuh Diri Karena Diteror Pinjol - Tribratanews",
      "url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxQVmVCbmsyeUF2MEJyOVFQLWJpMGRGM3NjSm1Ed05POG1ueGFJMThFbWl4dC00Vk16VzVpb0RNRnZ1VmFSR1YxSHhqcmhqR3RmX3N1enNCbFBsYTV3QVhVZXNVSGFJM0k5LWhpRGEtNWd6NWFjc19zOTRWcVBTLWM4NEhFbVhscFI1NWMzQm94N1lXUU5ZTzdFWGxvQ2pmUElLa29TMDM5enNCRkMtOEl6T19CVVg?oc=5",
      "publisherUrl": "https://tribratanews.polri.go.id",
      "source": "Tribratanews",
      "summary": "polda metro selidiki postingan seseorang bunuh diri karena diteror pinjol tribratanews",
      "id": "388c76e63e5531bb",
      "domain": "tribratanews.polri.go.id",
      "sourceClass": "primary",
      "sourceFactor": 1.0,
      "sentiment": {
        "risk": 95.0,
        "label": "negative",
        "negativeWeight": 8.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-790a4addf137763a",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-09",
      "title": "Rakyat jadi pasar utang, PKB desak pinjol dihentikan total - CNA.id",
      "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTFBzamhPVmI5cDFaQlB1UWV1c3pRYmY3eUs1a3VyU2RMZlZ1eUJQY1MzSHcwVkNfN1YzUGRjSDFUTjVfZW9ZZnA5R0tXR3hnVW1EamVwaU5iZWFhcVF6TW0yREVQUXRSNnZtNnBVTFMyTllLRjhaNnlzVmZHN3dUNjA?oc=5",
      "publisherUrl": "https://www.cna.id",
      "source": "CNA.id",
      "summary": "rakyat jadi pasar utang pkb desak pinjol dihentikan total cna id",
      "id": "ab2e611c7fe555a5",
      "domain": "cna.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cd28ab64da1761b2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Satgas PASTI Stop 1.199 Entitas Pinjol Ilegal& 267 Investasi Ilegal per November 2026 - TradingView",
      "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTE5hTEZSUVBlWWFxNV8yNWdTTExOLUw0M2ZvSUNXWnd6VUE2a1NjWWZpZlZjOTR0dmxaU2dXUmRHQUR6TnRiMXZlNVBWSm9rcG9fQXdjYUFucnJweERNWm9jXzVfNEljSW1tYW5yZVVqQmVjT0wtVXhwTjN5XzVqTVE?oc=5",
      "publisherUrl": "https://es.tradingview.com",
      "source": "TradingView",
      "summary": "satgas pasti stop 1 199 entitas pinjol ilegal 267 investasi ilegal per november 2026 tradingview",
      "id": "2b69576273e56639",
      "domain": "es.tradingview.com",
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
      "title": "Satgas PASTI Stop 1.199 Entitas Pinjol Ilegal& 267 Investasi Ilegal per November 2026 - kontan.co.id",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxNNjhfc04xM2xTd3BNYlltbWdWYmlTbnB5ZGJVX0FBT3dWNFJSNVh2ZkVtdGlaYVEtV0dwcExZT1k0LVlsVTdkaDBPYXF3MTM1Y2RwWlU1VXRPY3JxVEE4RWZwMl9FVnA5RmxXVVRDVTBLTzZIbWFZUi1qMUZHSjVmTDhpLU1hblR1Tk85S2V6Tm04bE9CNGJ5cWM1dFdXanZvQ1RKaW1XNXBQT3FpbUpoVVJqdEVmdW1rNEHSAbMBQVVfeXFMTnQzeHItNTMtdlB2ck1BRjh0N0RsamtSVEYzci03eFV3b1p3cG1NUDE2RjVyN0NKelNTdXEwcGpmZURHMjlRem5LaTFnVHhPdTNzLUFDWDduMGxnNGx1Ujg2aDZlVjRKM2hTdFZndjAyejVPX05wRjltUHlheHN6RU15djh3RXQwVjh3Q2gwMHBHVzV6cmgxM0FkRS15bUFyQVhMbDd6SDFwLU1NODNCa3JNd2c?oc=5",
      "publisherUrl": "https://keuangan.kontan.co.id",
      "source": "kontan.co.id",
      "summary": "satgas pasti stop 1 199 entitas pinjol ilegal 267 investasi ilegal per november 2026 kontan co id",
      "id": "6f3d9d7bf0e21804",
      "domain": "keuangan.kontan.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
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
      "title": "Utang Pinjol Masyarakat Turun Tipis secara Bulanan pada Oktober 2026 - Databoks",
      "url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxQNFh2U1FlaVk1c2wzeWVJOEVZR0tBZ3hJZ2xTc2lQamVxSnJMVGFXUnVBTmVmRkZmLXpEZzV4Mk9hSzF1SXZIYVVXWXVPbGdHLUw5aF9sblBEOHl1RU92ODlNSTlOMmFHV0dDZVRSYm9aMW1tVGhOR3lUazdaYWhkSmJocWkxdlFpT0FyNzd3RjdadU9uYjM5Q0VlRThzSW5vMmNLbHlhalR0WURWVWNYd2p1QWo4X095QWRVTFV0S1JqWjBud3pkVnp5WS1HUQ?oc=5",
      "publisherUrl": "https://databoks.katadata.co.id",
      "source": "Databoks",
      "summary": "utang pinjol masyarakat turun tipis secara bulanan pada oktober 2026 databoks",
      "id": "ee4ac4764816b718",
      "domain": "databoks.katadata.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 52.1,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.7,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-569e63660b53afdc",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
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
      "date": "2026-12-09",
      "title": "Waketum MUI Nilai Praktik Pinjol Sudah Seperti Perampok, Bukan Lintah Darat | MUI - Majelis Ulama Indonesia - MUI - Majelis Ulama Indonesia",
      "url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxQTkt5QjNlbW9pRk9qOFpCMUlxSEVPXzY4ZU9TWVY2Z1dNbGNuNEtIT2FuSU9OZEhTekQ3ekhGT2JFMUJ1SnB5WTEwbjBDVTJ1Z2NoNEZWY1NrTE10TGFBMWZDVnpmeldGZkdfV1VHR2R3YWpZN0VUMjNtOUxCZHo5dExLU3lreTBQR1E2b196M3JIUTcyYzVwZlhzZlhoaUVnQWlBSUNNWQ?oc=5",
      "publisherUrl": "https://mui.or.id",
      "source": "MUI - Majelis Ulama Indonesia",
      "summary": "waketum mui nilai praktik pinjol sudah seperti perampok bukan lintah darat mui majelis ulama indonesia mui majelis ulama indonesia",
      "id": "d4ceb1ee1e5a73df",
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
      "eventId": "auto-690fcd4dbd484c04",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-09",
      "title": "Wakil Ketua DPR Terima Aduan Korban Pinjol, Anak Ikut Jadi Korban Teror Debt Collector - Integritas News",
      "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxNX2hZcFhOaWJ3N2lBU0l4QnlTM1NkRkJ0anVaS015N3k2c3d4Um9ZVXV6LUxLRHdQSnloUHBGcE9uWmY5ZnI1Q0pFc0hYRDhDbUpZLTFTX0ZYVmt3alU4Z2RLYUF3cUNCVEFYZ3dNMGJwaDFhbEFBOGtqZWlibUk0T1RxclR2SWw5R09qUFAwd3czV1dfd1NhdW9iZUNFUkk0N0o3aVo3b0U0Xzh6MFkzWThZZw?oc=5",
      "publisherUrl": "https://integritasnews.com",
      "source": "Integritas News",
      "summary": "wakil ketua dpr terima aduan korban pinjol anak ikut jadi korban teror debt collector integritas news",
      "id": "0b391ff7b44329e3",
      "domain": "integritasnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 93.4,
        "label": "negative",
        "negativeWeight": 6.2,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-594453de24482e15",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "date": "2026-12-10",
      "title": "Cak Imin Ajak Dudung sampai OJK Rapatkan Wacana Setop Pinjol - CNN Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxOWDg0MHFNbEhSRzljT0ZmV1hlVThvWWNrS0dSRG9JZzUzQjBZN0VSbllMSV9Sb2wxdkVJS2RrMWNRYWhxT1k1MlJGMXhrOW1ibWNZV3JESnBhakNUWHllNldHZWhQUlNnajRRM2E4M1pfTENVV1FnTUVsT3hwbE1wRGJkdmExMlhVQ2FMeUhWUjdrUXY1bEtIcVFhMndlMTFraUFfcUdvOHdkdEE5TmN0WDFsRjZYZld1dW80ajRLU3dxZ9IBxwFBVV95cUxQNm1yVnFJUEJxWjhwS21iYm9kR05NLTlqd3RSWDBkaDBDNDhnblJqU2p3SklrejZySEEyR3lsYVNRckVUNVZ4cGVCZlNGdlROQzd3RTBpSTRvWFAySXVoeV9Zd09NemdfN0VHTVI3Mm9nMkxqQ0tMUGJvOXBoNVVRN2RxYkg4ay1Ub2dmcHRyeExvQzctQjFEQUJSTXY5ek5IRmJxdDRybU5TNFM0Z2VIT3psMTg2ZUp3dW9lMFQ2Q2tKTFN5UFZj?oc=5",
      "publisherUrl": "https://www.cnnindonesia.com",
      "source": "CNN Indonesia",
      "summary": "cak imin ajak dudung sampai ojk rapatkan wacana setop pinjol cnn indonesia",
      "id": "068262305e99b270",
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
      "eventId": "auto-df0f9914045b98dc",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Cak Imin Ungkap Langkah Konkret Setop Pinjol: Legal dan Ilegal Sangat Menyiksa - Konteks.co.id - Konteks.co.id",
      "url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxQMy1veG1PTTNNalJkdnMzX2E0SEFWWXdrS0tFNmF2a0RJWWtjU2JyV2p0MjFrSG5ZQnlUODF0ZzcwRXM1NFJvSW91SnBxQnQ3amdEdE81MFdsdERRNndHY09QbmJtdU9MU21VUV85c1A4ajdIdFppcnFITFpHWXhaQWFtZ0tUMGVNd2dTVzFqWFZpcjJUMy0zRlZpNHBidGY4VkNjZlVqMm5WcndxbTdZUGNpaEFkQmxhakl2dUExTdIBxAFBVV95cUxQN1ZsQjU5WWlKc3M3UDBxY2RhdGdXeU84ak53Tk1DdkpITGNsQ0hyMlVLcHpvNXgxdVoxclRONDA5RWFiYnJNTzh4U2E0bkFjdHBteHZuOURpbl9LY1NRaVVDYVk2MXQxZEE2UThXY19kbEx1S2lGTnRSNldLbVo3WlAxYmROZ0t2ZGF4SWpWQVI2M1ptZjF3MmxzdTRhZGlCTHVCSW94NXhUejJaNHRDWDBodG9kTnRrWUl3SmxQeE9feFh6?oc=5",
      "publisherUrl": "https://www.konteks.co.id",
      "source": "Konteks.co.id",
      "summary": "cak imin ungkap langkah konkret setop pinjol legal dan ilegal sangat menyiksa konteks co id konteks co id",
      "id": "76c4d50955152302",
      "domain": "konteks.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1bbc92ac45af5f03",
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
      "title": "DPR RI Beda Sikap soal Penutupan Industri Pinjaman Online - Integritas News",
      "url": "https://news.google.com/rss/articles/CBMijgFBVV95cUxPOTlxd1NBMWt3YTdjNVN2MnpLLXRRaUhpUUJnbDBkME1VejFXZzNyaERCcmhEUlNvWGJycHA5TlpBakRjMzQ0eXk1M1ZwLXBaTnl1bUpsLXRjdFY5TVR2TUZNc3pJQm1DWHR6b3ppVC1JOGMyOENxLXRSTG16d3RUeEVlWG04bHlLaHJNTEV3?oc=5",
      "publisherUrl": "https://integritasnews.com",
      "source": "Integritas News",
      "summary": "dpr ri beda sikap soal penutupan industri pinjaman online integritas news",
      "id": "091dfe5a42f29731",
      "domain": "integritasnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-206aeaaa45447975",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Easycash Perkuat Literasi Keuangan Digital di Manado, Sasar 300 Mahasiswa dan Pelaku UMKM - Manadoku",
      "url": "https://news.google.com/rss/articles/CBMi2wFBVV95cUxNZG1OcThsNUl6V0pxZVVERDVCWnhiRVJ1U0FYVF9uYjhwa3FLd1VNZHNmQWlHd0hYZ0VGYmNTSks2djlYWXR5UVBJZVpOeGpWVlFrUVlGUzRVcnBXTVhrdTJBZzBETTkxcmdaZGlqeTQ5RkRBVHgyMl9renJBWDV4NElDbjVNem9DWG55bnZTeGFQOGpCNWdaVU9YNlBoQmE1WFVicFJHaDVLenl2RUhuM1BwRWhjankxZWp3R1ZMbklOa2JEZERlVktNYmpkNTdtOENvdk9fdV9hLWc?oc=5",
      "publisherUrl": "https://manado.pikiran-rakyat.com",
      "source": "Manadoku",
      "summary": "easycash perkuat literasi keuangan digital di manado sasar 300 mahasiswa dan pelaku umkm manadoku",
      "id": "06ce39666dd18c03",
      "domain": "manado.pikiran-rakyat.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4d082c6513126dfe",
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
      "title": "Gagal Bayar Pinjol Tembus Rp106 Triliun, Sudah Saatnya Indonesia Menutup Industri Pinjaman Online? - Mashable Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiywFBVV95cUxOeVRVUlNySTRNc1BRazZ2cUhJeFNmVVlwUFlqc2hjdy1PcVNzZlRNd3ZUd0dvd09ISW15RXQ2SDdidk40YjNpMFo3SFExRUIyMktoX3UxQ21JamhyZ2MxSWQwU041dFM0U1E1OFd5MDJQbzZWRGRfczV4RHBBRlhRcFBiamhzRlhjQ05JTUhDSE5JOWtJUHNfVTVpT2diQ3NZZl9KYlRUSGtzdnVJMHNPZjJLc3o1Y1dZQ0JyamF0SDBFcWk2VWhBWlJhaw?oc=5",
      "publisherUrl": "https://id.mashable.com",
      "source": "Mashable Indonesia",
      "summary": "gagal bayar pinjol tembus rp106 triliun sudah saatnya indonesia menutup industri pinjaman online mashable indonesia",
      "id": "c06ece2ed387b268",
      "domain": "id.mashable.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 59.1,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b0dbd82370c64b0f",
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
      "title": "Kenaikan Upah Kalah oleh Inflasi, Ekonom UGM Ingatkan PHK dan Gagal Bayar Pinjol - IDN Times Jogja",
      "url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxOMTN4cnFJOWRzRDcwYTNDV3JZVU05N1lHNFMydXFZdm50THMySGlWUkR1Z3NIRjNWVGdPT0s1NVJjUDlKQTF2RThKQk5rcnMyc1BDWHpySl9MTHBMR0wxN2pETThNNXkyR1dfRzVYSXRZWVpTSUV4SzhnUUh3bjEtYV9hd0stb1YyeWZKTnNmUWVCbW9XTEFHN0loRFBkQ3Rkc0pGSWRvNWRlakN3VU1nM002T3dEWFhnV3RHYzlxRnVUSzB3SHg2dzJySzdXUdIB0wFBVV95cUxPUmZCVndFcEU1VTV0Q1U0aDBXZk5DWHE2VERQMU84eWptcm41QjJWekFKN1JieUsyWWZGU2Q5U0ZlYTRxNXZ1aUk3MENHU3FrcTlBRUZVUFN1NHhKOGlRZ0pMRFo1VmZYTFVzSUpqVGJrRlZfMVdFMFF6OUk1d1dUcTgyeHBuSkd5c1ZaUXBFRFZUa1owSDdyX2lHLWJucUU5OFByMWVWaVpDU3NPaUFKR1p0WlFCanVTYnpLRnB3U2NYWXFmaUVRZVROQkREWFZ3cTJr?oc=5",
      "publisherUrl": "https://jogja.idntimes.com",
      "source": "IDN Times Jogja",
      "summary": "kenaikan upah kalah oleh inflasi ekonom ugm ingatkan phk dan gagal bayar pinjol idn times jogja",
      "id": "9621c1d5fcdeef33",
      "domain": "jogja.idntimes.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 59.1,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3cf7aac6387277f0",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-10",
      "title": "Kontribusi Kredivo Tembus Rp33 Triliun ke PDB, Bantu UMKM Perluas Akses Pembiayaan Digital - tvbangsa.id",
      "url": "https://news.google.com/rss/articles/CBMiyAFBVV95cUxOd0dhUHBBM2ZUemRfOHIzYmZhbkZvcFB0anhDTHdHU25kYzkxUmt5dHYtQjcyY1A5eTNHeXR4dm1iRTJwNkVfT2Nibkp6YkI3MXhFTjRHOHJGb3BFWFpLbVF1aHUyN0RhYjZWOUlIVjZWSGdfZURCT0o0emJhSGNWZ2wyZDFrT1p3UjNRdzlFc1VvdmtCQXZ6UWlpVW1pTnk5VHBNd1lHYXRrZjV2RTRYbTZvSHd4ekx5YUZkdWRVWGtuZzRKTXpwTA?oc=5",
      "publisherUrl": "https://www.tvbangsa.id",
      "source": "tvbangsa.id",
      "summary": "kontribusi kredivo tembus rp33 triliun ke pdb bantu umkm perluas akses pembiayaan digital tvbangsa id",
      "id": "57e8e37712a7b83f",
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
      "eventId": "auto-83c771c113668a4f",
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
      "url": "https://news.google.com/rss/articles/CBMiZkFVX3lxTE9PMlVFdlVQVWxMYWVjdWJYYUdjSmM1SG0wak5HcEMxcGxmbnU5b0FfeHZ1eWYzN1phZHM3T0NkMEdZMFp5czJDa2RTSUx4Z2dMOWVPWExzZTQ3SDZhek52RjR5aG45Zw?oc=5",
      "publisherUrl": "https://es.tradingview.com",
      "source": "TradingView",
      "summary": "kredivo perluas akses kredit digital untuk dorong pertumbuhan umkm tradingview",
      "id": "3fe2dfb8f8c0017e",
      "domain": "es.tradingview.com",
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
      "title": "Kredivo Perluas Pembiayaan UMKM dan Dorong Ekonomi Nasional - CentralBatam",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBfSEltek45RC00U3pkdHZVcl9TV21QY3VZV2VFT2g1Q1VWVzFaTXhhZmEwd25oME82dlhDaDlWWVBxanBVcEUySC1jMmFGdHNuYURBQy01WThJNXJYN25WTGlLTE9vWHh3OWc?oc=5",
      "publisherUrl": "https://centralbatam.co.id",
      "source": "CentralBatam",
      "summary": "kredivo perluas pembiayaan umkm dan dorong ekonomi nasional centralbatam",
      "id": "7160e304e14835bc",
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
      "eventId": "auto-83243b14e0c1b509",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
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
      "title": "Menko PM Muhaimin Iskandar Dorong Penanganan Pinjol Lewat Sinergi Lintas Sektor – Kalimantan Kita - Kaki News",
      "url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxOTjFlWVZvNmZ6dGRHSWJnT3JuUEl5LXlXZHp4Z3BaYWRKVmh4ekVobER4QmZyUzZWeVhobU9idmlGRC10RTg4bzJtMW9EZ1c2cWJ1cmtvVzZDX3I0VjNWd25rQWlYMUlKczV0OTRCeTVHYVRWWkhsaDF5Sk01Rkk5R0xjMTF6QWxJYmN3YjhWeEJ4MWdxWmxvSXhWU3hBR3g0Tmc?oc=5",
      "publisherUrl": "https://kakinews.id",
      "source": "Kaki News",
      "summary": "menko pm muhaimin iskandar dorong penanganan pinjol lewat sinergi lintas sektor kalimantan kita kaki news",
      "id": "136cd2d77fb95ffa",
      "domain": "kakinews.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-100dc68d99b2a040",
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
      "title": "Misbakhun Minta Masyarakat Bedakan Pinjol Legal dan Ilegal - BeritaJejaring.co.id",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE9scEdEbkx5M1NQNGZkN2drcFFIN1lhdmxzejFGMVIzTm1QaFZTRzc3dGd0SlpLUTBFX0hMVS1ON21nb2JhQkZ2RVB4SG5HNElYS1RvcGJ5Y2h5Tmk5blhISkY2OV9LQk9Lb3c?oc=5",
      "publisherUrl": "https://beritajejaring.co.id",
      "source": "BeritaJejaring.co.id",
      "summary": "misbakhun minta masyarakat bedakan pinjol legal dan ilegal beritajejaring co id",
      "id": "21357a87abf75b05",
      "domain": "beritajejaring.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8259b3fc6c7f31ca",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Nobar Film \"Menang untuk Kalah\", Kapolres Lampung Utara Ajak Masyarakat Jauhi Judi Online dan Pinjol Ilegal - Tribratanews Polda Lampung",
      "url": "https://news.google.com/rss/articles/CBMi7gFBVV95cUxORldrMkFiSDJJeExQMnl4enYyaVVaU1B4aE9KQkhhc1VHNXlZS1ZzM2oxaDNzbzdsb1c3TmgwbWxVcWFKeG1SREdLc0ZmbTlyV2FxOGdaVl9KbUNTc2RWVXRldmtoTXJTNlMyb0hIV09teXpnZ3ZrMHpaRzg0R095eThsZU8yaTVkOFZ4OEp4ZDR0eVdwLTRTVjZ3eGwzSmF4RVdKTlJ6UndxMlNSNkhfTjBNZWZfamVKdXdzMVZHUm5WUFFsOFc4MXBINUFTNWpiR0dYTm4wbVV6d1JGYUVjMjNDTUF4T3pqZ2p2MHpR?oc=5",
      "publisherUrl": "https://tribratanews.lampung.polri.go.id",
      "source": "Tribratanews Polda Lampung",
      "summary": "nobar film menang untuk kalah kapolres lampung utara ajak masyarakat jauhi judi online dan pinjol ilegal tribratanews polda lampung",
      "id": "3124d0a6725a470c",
      "domain": "tribratanews.lampung.polri.go.id",
      "sourceClass": "primary",
      "sourceFactor": 1.0,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-723d0f1e9766aab4",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-10",
      "title": "OJK Blokir 1.529 Entitas Keuangan Ilegal sampai November 2026, Pinjol Terbanyak - Databoks",
      "url": "https://news.google.com/rss/articles/CBMi2gFBVV95cUxPb1lGaGdhaWdLajdEVEh6b2FUdmdzRDAwbEJHSmVHRWtYRndienRkTkZta2NZRlVSeVZkVFVyVGlYck93TWN6akdmSzR4WktBNkg1bzllbGEwQm5IWlM4RTlCWXpCUEVuTklrUWpfdUkyRHQ5aDFYcm01YVVCX3c2UDEyRV9CeE5aTzQ4LWd1b3REZElDU2o1dzN1RE1rMmJTREcwYUt1U0VVOGJMLXB0R2M5NDYtb1Q2UFIxZG9yME44MmtNT0xEXzZvRDdqTzNnWXFkcVhkRUdRQQ?oc=5",
      "publisherUrl": "https://databoks.katadata.co.id",
      "source": "Databoks",
      "summary": "ojk blokir 1 529 entitas keuangan ilegal sampai november 2026 pinjol terbanyak databoks",
      "id": "87b29bd724e5ebd9",
      "domain": "databoks.katadata.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-bb607debb4d980e0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "OJK Catat 94 Pinjol Resmi hingga Desember 2026 - شبكة تواصل الإخبارية",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE85ajg3YzJ4SjBvTzF0Qm4wcDMyRGhDRG1LaC0zSm1jTzkxdlNrWjR1aFcxb2t0VnNzYWNuNDVIM1Q3aDNfdS1XOXpuZFZOUkZMaXRn?oc=5",
      "publisherUrl": "https://twaslnews1.twaslnews.com",
      "source": "شبكة تواصل الإخبارية",
      "summary": "ojk catat 94 pinjol resmi hingga desember 2026",
      "id": "8ea3e1e38236c3b0",
      "domain": "twaslnews1.twaslnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ce42fad58554ccfa",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "OJK Mencatat 94 Pinjol Resmi hingga Desember 2026 - MediaKompeten",
      "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxNcnV3d1JpalJwUjFfWE95V0FMc2xVT1BMSnFrVG40Qzg5N3BlWTFZYjFhbm1HVEk4QktfeXlpVGVYcnFvenBmcVpYZWxfSmpEX2pCUjdoM2paNmhONkFOM1BxMGNGenhNNWpIYzNUd3NpYzM3d1lyZUlhdzFCQm9xZEVWVkVhZWlO?oc=5",
      "publisherUrl": "https://www.mediakompeten.co.id",
      "source": "MediaKompeten",
      "summary": "ojk mencatat 94 pinjol resmi hingga desember 2026 mediakompeten",
      "id": "251e6c4e1f166fb4",
      "domain": "mediakompeten.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e3b6566a034f16b3",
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
      "title": "PHK Meningkat! Kredit Macet Pinjol Terancam Meledak pada 2027 - Kontan TV",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE5QRTZiRHVhSVNnZng4dTBkeE95OTJ0TWljam1MdEE5T1VLSWNXcWx3QU5JQzJ1Z0t3b1ZBMUFNRGpXczBLTXlKVmFyZ2xtM1pqTV80?oc=5",
      "publisherUrl": "https://tv.kontan.co.id",
      "source": "Kontan TV",
      "summary": "phk meningkat kredit macet pinjol terancam meledak pada 2027 kontan tv",
      "id": "3a0c76af8a3f7f0b",
      "domain": "tv.kontan.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 76.6,
        "label": "negative",
        "negativeWeight": 3.8,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ae8ec60dac86789c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "PHK Meningkat, Risiko Lonjakan Kredit Macet Pinjol Membayangi pada 2027 - KONTAN",
      "url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxPbTFKZS1TOFdIZ3luUGl1UE96VVhfLWRaVm1ST01XOXhyUTJyTFhQTHZNdk9wUDVBSEJnQXZYQUVVZ215dUllNDZrZ2ttQ0JvaG0wWVZSVlpFbVZHQ0dvbldFMzNZY2pEc28wRXdhNHQyUVVQNVVBNS16RUtBVnZrUnQ0a3pNMW9UN0F0MmJSZHZfUVJpdkl6M3BFTUR1YUZEODJOaVMybw?oc=5",
      "publisherUrl": "https://insight.kontan.co.id",
      "source": "KONTAN",
      "summary": "phk meningkat risiko lonjakan kredit macet pinjol membayangi pada 2027 kontan",
      "id": "a3c084bbd204e789",
      "domain": "insight.kontan.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
      "sentiment": {
        "risk": 67.5,
        "label": "negative",
        "negativeWeight": 2.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9d7b4619b3462900",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "PLN Bangun Transmisi Antarpulau, Hubungkan Potensi Energi Berbagai Wilayah - tvbangsa.id",
      "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxPODJaRnlPc3pYNTJNZ0NIeGhiOTVqaUY4TG1ULVlqUkM0c0o1RWtaY2E2OU05Yy1sZnY3NGt3cjM0RVVPb2E0RkhjNlVOQjF2ZEtzQmhQN3R3bUxNUWk1RHZoTHZTU3FqYUNuZTh5RXJvNGFxZEdMWHRia0l4ZkI5NTEyRkpKd1VxcE5ZY05Dd25VeFpqZ3Nia2xqV0cteHJmUEVWdkxJTjBJY0xPTDlTNy1mWQ?oc=5",
      "publisherUrl": "https://www.tvbangsa.id",
      "source": "tvbangsa.id",
      "summary": "pln bangun transmisi antarpulau hubungkan potensi energi berbagai wilayah tvbangsa id",
      "id": "2ec5914dfbe3a49f",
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
      "eventId": "auto-d61f7161179c5cca",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Pembiayaan Digital Bantu UMKM Jaga Arus Kas dan Perluas Pasar - شبكة تواصل الإخبارية",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE5DREw1a2FwcHprUElYUDVTc2NiWU9CN2hIRjc4cjBuZzFJaWE1cE1nZFZaUTd6NmxSczlHQ0NoZWdWdWVDNU41TjYyTWdmRkJ5RWlR?oc=5",
      "publisherUrl": "https://twaslnews1.twaslnews.com",
      "source": "شبكة تواصل الإخبارية",
      "summary": "pembiayaan digital bantu umkm jaga arus kas dan perluas pasar",
      "id": "8f0e2391339859bc",
      "domain": "twaslnews1.twaslnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-87bfe87b7aba7631",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
      "title": "Pemerintah Matangkan Aksi Nyata Berantas Praktik Pinjol yang Siksa Warga - pekanbaruexpress.com",
      "url": "https://news.google.com/rss/articles/CBMiuwFBVV95cUxNMDBkNzUtWVB0UDBMTVo4YkhNLUxER3JacTNONjU5SW5jNlRjSm04UjhRNXJDVjZvQU5MTGFFNWc2LU9nang2LXF5bmFhdHRfbXBHd0hZZkpLRDQ5YUxJUW45RjdaeVc4RVJmNGd0MVljSXJiQ1c2ZWdYNk9ZX29yWUVNQkI1aWV3VWd5MHM5eS11U2tsbThmZ1hEN1FKd1FRZ004aXplMzBOOTRwXzJlWlhvYWFjc0h4SENJ?oc=5",
      "publisherUrl": "https://pekanbaruexpress.com",
      "source": "pekanbaruexpress.com",
      "summary": "pemerintah matangkan aksi nyata berantas praktik pinjol yang siksa warga pekanbaruexpress com",
      "id": "7c1a2f0b5994f703",
      "domain": "pekanbaruexpress.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-248fb6157e41561b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-10",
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
      "date": "2026-12-10",
      "title": "Pinjol Ilegal Bukan Lagi Lintah Darat, tapi Perampok - Hidayatullah.com",
      "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxPNFhZa3FIdWF0bTVrNXI5WExGaGw4eThKLWU0OVE2MWhsd2JHbWZ1WTZmSXNBbU5wZVRBTFZDN0xNQVllcUdFZWhUTTFUUWlrVGFGQ0h3dzFjUVBIeXlObFFXNVhTYldlNVlHcFd2X0U3R3luTkxTQ09YTDI1X2w4blIzWUhDX1JySzZtaC13NU5mTHRIMUQtZ0M3QU5Ba2N1di1haVdTM3ljUQ?oc=5",
      "publisherUrl": "https://hidayatullah.com",
      "source": "Hidayatullah.com",
      "summary": "pinjol ilegal bukan lagi lintah darat tapi perampok hidayatullah com",
      "id": "0363e9e51375d092",
      "domain": "hidayatullah.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6881c0189bc5fdfb",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-10",
      "title": "Pinjol Masih Meresahkan Masyarakat | - Republika.id",
      "url": "https://news.google.com/rss/articles/CBMie0FVX3lxTE8wcG5sa1oydl9jSWI4dVByOVU2QWNZeWFKQzMtcnBFYm5ldVNDUDNnbndaLXhXZ2FPVkdENTY0YUNLbTJ2WUVUOTh5NC04S01UYWJOcEdnWUhBLUlqc2dQNFlCajF2UURiWlVVZW9UUTczS3VnZ2tmQVBkaw?oc=5",
      "publisherUrl": "https://www.republika.id",
      "source": "Republika.id",
      "summary": "pinjol masih meresahkan masyarakat republika id",
      "id": "528233c5e8528aca",
      "domain": "republika.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8a1b1287639e716b",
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
      "title": "Tekanan Biaya Hidup Ancam Kelas Menengah Turun Kasta, Ekonom Ingatkan Risiko PHK dan Lonjakan Galbay Pinjol - Konteks.co.id - Konteks.co.id",
      "url": "https://news.google.com/rss/articles/CBMi5gFBVV95cUxNaUtXZEZISmxhTENtTUplTmd1M3BrQnRzYnhINkR6bnp2Q0tDX190MXRYZFJfSnFMaDA4VkVIRzB5Mm9lZjRDOHZuUG1RM2dfeDhJd2pKbVdaWjNBb2dUV0s2Zkt1UUI5eDhpZnJCRzd2RU9PQjZubXQtdlNjYUZ5M3l3TU1VU2xXVE83MnNSZnM3NjB6S3BoazVuNVJPeEx4blNDMmo3Z21ZbzcxNnUzY1p3dWVrUkxudHVrYzNfVmxEUVF4b2ZUTUw2VnYycENPY1MzOGp5NlhLNGF2cHJiQ3p0WjVsUdIB6wFBVV95cUxOWG9nbWFBaTdGV2ZWNWxSZzZSZ296c2FqOEVIUkdvamdWSDMzcEh0WmZMaWY4MjNyWmJiNnkyS1M1VUhzUlRGZWRESV9lSjBpeWFpcXdSX1dwbWZIOXU4ck1Ld3VGcUh3M1Z0NVZJQ2EtZU13ZktTY2FlQ3JtUUFQTnIwTVlKeEVOamx2aVRIRVFyOG1LMS1sMXFCY3gybWxuNER1Zmp5TUptWWpnTEg1UXNvMEswYUJHTlJPM0puQVdSRGNiMHo2cWs2RU5VX29pNENUZzlvaTBTV1VPUGo5TkFpS3hVa2dWWElB?oc=5",
      "publisherUrl": "https://www.konteks.co.id",
      "source": "Konteks.co.id",
      "summary": "tekanan biaya hidup ancam kelas menengah turun kasta ekonom ingatkan risiko phk dan lonjakan galbay pinjol konteks co id konteks co id",
      "id": "ecc26a579fc99c49",
      "domain": "konteks.co.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 89.9,
        "label": "negative",
        "negativeWeight": 6.4,
        "positiveWeight": 0.7,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-383f0b9f9736e5a1",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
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
      "url": "https://news.google.com/rss/articles/CBMiywFBVV95cUxQaXlSTlZRQU5MeE1XUU9MTVFGUFYwOFpLa0dKYlB6OW9BNm4yRUNNQnI0ZU1KNEpYRjVTN1B0MDNQMGROYmhiVjZydHNQOFZtQ0NyQ3dDbThqN0NXTDNXRGFoQlpqTjJ2eHFWYUtYeV91UnFmSXZtdVd2b3lfelBFQzB3SmR4dVdQYXBuSTdaRGJ6MC1iOVJ5V3NLRGNNempqQ3cxcUllcF9vamdOZEt4NjJYME4wT1o5QlozZXZ3aWVYZ2xObmNZQy1rSQ?oc=5",
      "publisherUrl": "https://ngawi.pikiran-rakyat.com",
      "source": "Jurnal Ngawi",
      "summary": "7 cara menghapus data pribadi di aplikasi pinjol simak langkah langkahnya jurnal ngawi",
      "id": "ced2b3889e44ab4a",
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
      "title": "8 Daftar Pinjol Bunga Rendah Tenor Panjang dengan Pencairan Dana Cepat - beritakini.co.id",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxOTk5wS2NPMllKaXdXNmlzRmxEanktRVA1RFRwTlprM0dnRkZ0OEFYd1lfbmZ6LTBFX0FkX2RBMjFjZndLZHBlTVIyckR6b2VNeEpZWTZkYTVlTEl0TXZHM0g1MlAyb1l2VUY0RmozUFR4clE3dXk2cE1jQzVNeFg5YU1XQ3Ricm9SUVF4MDFVczdqajdrWVdLNDQ5bEI1TkhSZl9rT2EtZFViRC1YbVE?oc=5",
      "publisherUrl": "https://beritakini.co.id",
      "source": "beritakini.co.id",
      "summary": "8 daftar pinjol bunga rendah tenor panjang dengan pencairan dana cepat beritakini co id",
      "id": "8df1ee93efc4c08e",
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
      "eventId": "auto-6af52a65d2ec2b81",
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
      "title": "Beda Proyeksi Ekonom: Danamon Perkirakan BI Rate 6,75 Persen, Mandiri Bidik Kenaikan Moderat 25 Bps - Stabilitas.id",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxOOG5JSGdBZFJORUpYMlZubDRpVFR4ZVdueExQT2tMcUNIT1hmWlRjdmF4TlJWSkRhbElNN19seEVSc054ZFVPWkhGM1FnZENYU0VSNDNQNGdEbTZoUXVrWmEwc0dkX21JOUc5cmlOMldWQkpBWWJpSE56YVRNUkg4X19oNlZhOVptNVhuSGhiVGxaeTRVT2d5NjEzd0l4ZFRQb2tJSXBJbkNNYUFidldaanFVX1ZyWnRLd2RRbVdZbDk?oc=5",
      "publisherUrl": "https://www.stabilitas.id",
      "source": "Stabilitas.id",
      "summary": "beda proyeksi ekonom danamon perkirakan bi rate 6 75 persen mandiri bidik kenaikan moderat 25 bps stabilitas id",
      "id": "7eda167b583608a6",
      "domain": "stabilitas.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e865374d833f33a2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "Buya Anwar Abbas: Praktik Pinjol Ilegal Sudah Masuk Kategori Perampok - Jurnal Islam",
      "url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxPUUFhZ1FpclRaYnc2dUlOOEpiY1pyTC1PVU1IOHl6NFMtWkRDTjYtcllIUWJCTzBPOFlYYmgzOTgyWWFMei1nS2J4YUNJMXNjYUxnYkRHX2dqYXhzR3FzZDRPeWRTVnlHMUtWUEtaenBiaXM5M24wckF2WUVGc1lJS2hSbTN1X0ZnTk9EU2xpMWhiRXgzYnpvMg?oc=5",
      "publisherUrl": "https://jurnalislam.com",
      "source": "Jurnal Islam",
      "summary": "buya anwar abbas praktik pinjol ilegal sudah masuk kategori perampok jurnal islam",
      "id": "c1dfaa0fb6745174",
      "domain": "jurnalislam.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-144fcccb4ba4d6dc",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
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
      "title": "Daftar Pinjol Legal OJK Desember 2026, Cek Nama Aplikasi Sebelum Mengajukan Pinjaman - Jurnal Ngawi",
      "url": "https://news.google.com/rss/articles/CBMi1gFBVV95cUxNa0FGdUptRTRCUGV6NHhYTndWc2RzZVh0bFZtcFEtS2Z4MUs2X3hkTndDbXFLVXRndktNa1dPM3hXOWR6WWVlb21kdWVTTGFOMEYzX3hSSlZRZ1E5MDhiYTRsb0R2aURYbm5wNDVxTHl0OUhWa0l5MXNQbUItczZXUTJ0WWlUQnhIcnRJOTlxSTZNOHZzcXVQWEtZRXpHc204Yjd5RnlBSVpSbXZEbHo3QldlUGdFTUpxZEpsV1BrUUM1QUUtSlV4dy1FajN3X3VuVlYtbkxn?oc=5",
      "publisherUrl": "https://ngawi.pikiran-rakyat.com",
      "source": "Jurnal Ngawi",
      "summary": "daftar pinjol legal ojk desember 2026 cek nama aplikasi sebelum mengajukan pinjaman jurnal ngawi",
      "id": "2931710f227b5830",
      "domain": "ngawi.pikiran-rakyat.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 40.9,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.3,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2d788a6fa2e2060b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "Dosen Magister Hukum UNILAK Edukasi Hukum Fidusia dan Pinjol terhadap TP PKK Sidomulyo Barat - riaureview.com",
      "url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxPY3Q0R3YtOG1sN3FMWXhqUkFVbTV6YzY1REtRT2djOWhDTEtmYXU0WjFvdUNFYnRJYVdGMVd4WnBMTUhZZGxrZ3lEclhyXzdEM214VE4xS1B5eEhPZllsRGk2bjM3Z21mSUJHcGtHQTVRemFvYS12OTBtOV90LVBtVno0U1pxWUN2bUZaeUdBaFJVVnhuandmZGFWSWpQQm15WkpNNWxuc2RQYVBtRWRiN2NuWU9sWUtRbllBNF9PbERqckxoUjJNem42OXY1Z9IBzAFBVV95cUxOeWpCTkdLalg4T1BqcHZ3Z2s0YzNNZnkwMDZnRDk3bWpFZXFwb0hyeWt6S2s1Ti1XYjhNWWxCWEZFOHh6cE5SRjlXZ1ZoeEpMVFF5UUJQclUxWEU4aTMtUjNTdjlYaXBXUmdTMERndjI3RG55NFk5azQ5Nkw1emMwTGg2cVpzRjJ0cGRybktRSWFsZlV1aVZQSXZERDBDUkt2bU0yNHBFaVFjcnFlYWllZjRiLWQ5MWpSenV0WXNGcnA2U2cyR3hoN3F6c2w?oc=5",
      "publisherUrl": "https://riaureview.com",
      "source": "riaureview.com",
      "summary": "dosen magister hukum unilak edukasi hukum fidusia dan pinjol terhadap tp pkk sidomulyo barat riaureview com",
      "id": "28b7e4ed46a7a27f",
      "domain": "riaureview.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-055329a3ae9a1fac",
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
      "title": "Ekonom Ungkap PR Besar Amran Sulaiman Sebagai Wapres: Lapangan Kerja dan Sektor Pangan - Konteks.co.id - Konteks.co.id",
      "url": "https://news.google.com/rss/articles/CBMiygFBVV95cUxNQkdkWlBUdnJ5WjRKa0c2bmU3ZDlfYmkzSWpHSDlZekhNSDVIZmZuU2xaUkhDbDAxaVhLSWFVcFNvQTlzWTY2VE9mcDJLOEh6MnpSNnBaWS1TTWRBZnRzb1RwM3dRdlJfalhJcTcwdy1TUHNJUzE4dkM2cEVtcFhGQllNSC1RWVBJQTkyUjFnLUZ5NHhSTmtzbWd1VnA5QkJyNGR5bEJZUUZsLWthZUVvSXp1RmQ1S1Z5dHl0Z0pLRzl0LXpSaHFnMndB0gHPAUFVX3lxTE16X3VfamN2SkxZNERJbnR4Zkc2WVpGRjBMSGZIa3g3eG5kb0RsZ3R4RHhReUFPUDhsWTl0ZzZkaDVjU1c0aHJFT2R4dGxac1BWTjdQc00zVVhtQ00xSmVWenFDUG1ucEJCdU5PbHE3WGMzT3dCak5haWFvd0JnX3pORi10ZG04ZmNjb3VFVDlZdGVRR3NyOXFzbjRtdG0wLWFkVTFEbUwybHFkZWtRT3NRLXRkOVBvQnZjcUMzallIaWdCdjdvbDVUbklWdDNOWQ?oc=5",
      "publisherUrl": "https://www.konteks.co.id",
      "source": "Konteks.co.id",
      "summary": "ekonom ungkap pr besar amran sulaiman sebagai wapres lapangan kerja dan sektor pangan konteks co id konteks co id",
      "id": "58baaf37bda6b454",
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
      "eventId": "auto-b2bff57350e0a467",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "Gagal Bayar Pinjol Melonjak Dua Kali Lipat ke 5,93 Persen, Utang Tembus Rp106,16 Triliun - Stabilitas.id",
      "url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxNNTh0ZjU1b0s0QnpSZVRtM1IzcFRZRDFNYklhbHU4UHJrOHpEMThFZ21lbmJZYTE0TW1KYmZJYmRsYW4xN0dqWlJ6NHMwaHlKRmZGbm93aThBMWZ5ZWdUX1c0RFJ4bTlUV2p1UFhFdTlVVUEwSEdxNm1NRzRESFNWcVpZVVRSLWhnN1V6M09DaHRwc05wU09ZS2FDRkVNVFRiME5UempBR0l0c2o2NU1qaHpB?oc=5",
      "publisherUrl": "https://www.stabilitas.id",
      "source": "Stabilitas.id",
      "summary": "gagal bayar pinjol melonjak dua kali lipat ke 5 93 persen utang tembus rp106 16 triliun stabilitas id",
      "id": "3ce85745c1288836",
      "domain": "stabilitas.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 71.7,
        "label": "negative",
        "negativeWeight": 3.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-32e6d8886f591310",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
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
      "title": "Legislator PKB di MPR Bawa Poster Dukung Wapres Berani Hapus Pinjol - CNN Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiywFBVV95cUxQRUEzSmNaY1BkcjhFejNvZ1RCM2xMWXdpd0llMU9qc2dzekF0V21YRE42bzZSQ0NjMUE1Nmk0TGhWa2QwUFZVZ210MGFzTWl0Vzc1TGhHVWNVdjVaYlFmLXVlMzJ4bjNWWXRFcjFuV0xYcFRiWnQyanRUY1QtSGhVQ2Rnc2VsTlpLV0xLbWJRSlVtbGxQVTJmdmFVSlU1VlR0RjctY01JMlZSNnVybF95R3JNZW9iN3h2QUpDTTgyak1ZZjhRTURJSmRjVdIB0AFBVV95cUxPVUx0eGFxRC10bmNVcnRLUFN4cDhNTkQyTTJYTGhQOUdCTmdzc0xXVzN3OXNzZm55TWhOSTRDdEtkaVRRYUkzLVhaM2hYMlFsQ1Q3cDV4UXpPNDdleXZma19USklJOGhITzgyWU12OWtQOWxBdWdXWXA2a201TXNqRm9IM0Rucnlua0NiMkNQV1R3NXR0ZWxyUUhta3U1ZkNrall4WEJGY1pNV1FEd2RxaldLREEtbzJQcWI3VG5Mc1ppSFVrRUNaMW9RbDYyZFp6?oc=5",
      "publisherUrl": "https://www.cnnindonesia.com",
      "source": "CNN Indonesia",
      "summary": "legislator pkb di mpr bawa poster dukung wapres berani hapus pinjol cnn indonesia",
      "id": "a302054976ba2913",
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
      "eventId": "auto-f3a6d8f680492144",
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
      "title": "OJK Dorong Literasi Keuangan Masyarakat Sulawesi Utara - شبكة تواصل الإخبارية",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE9DWHItdG1NaUFXcVZ0a0UxZjlOdlZsNzIzU3NETzVMNDJmY01iUm9Sa2Z6N1FfV3V0bDFJS0tSU3EzcUg5eTE2TmJ6d0UwVEhvRkRv?oc=5",
      "publisherUrl": "https://twaslnews1.twaslnews.com",
      "source": "شبكة تواصل الإخبارية",
      "summary": "ojk dorong literasi keuangan masyarakat sulawesi utara",
      "id": "ef13a156eecefd17",
      "domain": "twaslnews1.twaslnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ad868f0595fc8dfd",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "PKB Pilih Wapres yang Berani Hapus Pinjol dan Naikkan Gaji Guru - Scientia Indonesia",
      "url": "https://news.google.com/rss/articles/CBMimwFBVV95cUxOcDJDYjhvRTYzV2pDN0VNZDI4N1JLUVVkS1kwRTRGN1ZTNm4tTFU0eHFwWWNIUlJON1BsZnJBSVNZQTd6TW14eF95RFVCcVZXNFBjNXZzcGYta2FDRk15b2tkRkVvcFNhOHdBZHZtXzByWFRiZWkwS2xERlRWRXZxYVpuQmZDaUQ4ejBjY1BXbGlDZzNUNzhMcHY3SQ?oc=5",
      "publisherUrl": "https://scientia.id",
      "source": "Scientia Indonesia",
      "summary": "pkb pilih wapres yang berani hapus pinjol dan naikkan gaji guru scientia indonesia",
      "id": "dfd5dcd51a266acc",
      "domain": "scientia.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b26f26c4e6bb1750",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "PKB Usulkan Pusat Rehabilitasi Korban Pinjaman Online - Integritas News",
      "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxNWFBSTk1mUzZIb05FZ3d2N2twUWwybng4Sk9rVUNYODk1T0tBekNyby14a2w5a05mazhHX1Q2eWJsYjdpZ3hQQ1ZoeEh3cXhiMWhLR1JWMm1fZDFCSjNWY1BzLXRCWDBFa1lKd0l1eGtVdnY0UGhhajNyVi1GVWpveGlOQW9wX1Rw?oc=5",
      "publisherUrl": "https://integritasnews.com",
      "source": "Integritas News",
      "summary": "pkb usulkan pusat rehabilitasi korban pinjaman online integritas news",
      "id": "1f0ddcdd0c531c50",
      "domain": "integritasnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 56.3,
        "label": "mixed",
        "negativeWeight": 1.7,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9632ecaf2563c38f",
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
      "title": "Pembiayaan Digital Punya Peran Penting Ini bagi Pelaku UMKM - TradingView",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBvbWxzTElleXQyYUowQkN2S2dFRmhnX1QxM3hyV2phbHp4V1pqakM0R3l4ak1yOTVuaFdyd3hwNmhFTDd5RzBZSGxpUGFjcUpYS2tYTFNpLTc0SmJpVjVhY2ktaEtvQlE?oc=5",
      "publisherUrl": "https://www.tradingview.com",
      "source": "TradingView",
      "summary": "pembiayaan digital punya peran penting ini bagi pelaku umkm tradingview",
      "id": "0b7cc79df9cbb9fa",
      "domain": "tradingview.com",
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
      "title": "Pembiayaan Digital Punya Peran Penting Ini bagi Pelaku UMKM - kontan.co.id",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxNX29aNGJOXzByY1JLc0E5QlM0WjJJNUt4ZGd0emlFdWpLZU5LelZqWkUxWTNCbXlrVzZBYWdCaTVZMFp6UE5ZZWRWRm5EcGJEMjljRjhkRFBOQndwZ3RyUEsxeVR4SjhsREgtS01UNkNTamRvSHZza3NURzVUUDZzWUo1UE1TekdNUXZrLXNOOFNicUR5NlZ6ZVZvY3NVNWpvM0I5YjJ0eVMzNVhOMG4yMUp2OW5jUW1n?oc=5",
      "publisherUrl": "https://momsmoney.kontan.co.id",
      "source": "kontan.co.id",
      "summary": "pembiayaan digital punya peran penting ini bagi pelaku umkm kontan co id",
      "id": "6d54178734f77a35",
      "domain": "momsmoney.kontan.co.id",
      "sourceClass": "established_media",
      "sourceFactor": 0.85,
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
      "title": "Pinjol Mengintai Generasi Muda: Saat Qanun LKS No. 11 Tahun 2018 Diuji di Era Keuangan Digital - JurnalPost",
      "url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxONHpqTFdWeTl1OFdRZjkxMmc2d1VmcExzUVR2ZnRaTjVIVjhvWS1YVGNaS1lfdEtKcGVKc0d3NnJBQ2o4VnNSeUJBOHJwVWxialV4VmJaUFNTUEFJSTdMLS04OEpXSzZZZEdlNkJUNHpMQVk2Ul9ocHU1MW1vbmN6cVl0NldLSTcyVTJLNXdfTXZMUk9VbzNsSHQ3T3dGN1RjOTRUUkNGbHBsV1VjRlg1dnNJS1VLVmI2NnhlcGx5VQ?oc=5",
      "publisherUrl": "https://jurnalpost.com",
      "source": "JurnalPost",
      "summary": "pinjol mengintai generasi muda saat qanun lks no 11 tahun 2018 diuji di era keuangan digital jurnalpost",
      "id": "0a6d61698aafbaad",
      "domain": "jurnalpost.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a8dc335fc7ea4d85",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "Pinjol Sebar Data ke Semua Kontak HP? Ini 5 Cara Melaporkannya - Jurnal Ngawi",
      "url": "https://news.google.com/rss/articles/CBMiuwFBVV95cUxOZUljdnpJQ2tza0RHeUszeTRhdEtreFdSX21aQ2cxV1VGMXFGbWdnSFk4cXQtMEh5bk5mRFFDTkR5Um5LVkxmWEd3d2ZsTTdGdk5CZ0laMTkzclR4OGhXc212OWZQaTIyR294cTF2WEQ3emNqTklQcUZQWW5nd3pWSV9zaWozWTZvQWhzYWJnU25lMk1fd25JLXFGTDZTOGh4NTZLbEZ0TlVpUDZ2S0tpOHFzNXRRYlBwNXVv?oc=5",
      "publisherUrl": "https://ngawi.pikiran-rakyat.com",
      "source": "Jurnal Ngawi",
      "summary": "pinjol sebar data ke semua kontak hp ini 5 cara melaporkannya jurnal ngawi",
      "id": "3a82a6d24248e7fe",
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
      "title": "Polda Banten Ajak Masyarakat Jauhi Judi Online dan Pinjaman Online Ilegal, Wujudkan Masa Depan Lebih Baik - Tribrata News Banten",
      "url": "https://news.google.com/rss/articles/CBMi3gFBVV95cUxPbEFZQTJESHkyNGdpVFAtd3pMVnp0NXJrRzRHVTdBVjVjSXpaeFBNckZhaEFoSTI0aWFYazhOMXhkTHlubmJISnZrcFF3QWs0Rk5SaExuN19XT2NfSzRlYjhjdzhRNEVYMnJ5QnJzVC1jYnZlNG1PbVVjejlkU1Vjd3cyYzl1ZGgwWUI4VUdnYkx5TWtWVGpCekdKV1RVakdOMnFjcjR0YzktM3dGT3dhNFZNRGdIdk9kSmRUVm81TGRkZk93S0Q4RnBuZVhHaU5BbXNCTEkwRDBSekQtWmc?oc=5",
      "publisherUrl": "https://tribratanews.banten.polri.go.id",
      "source": "Tribrata News Banten",
      "summary": "polda banten ajak masyarakat jauhi judi online dan pinjaman online ilegal wujudkan masa depan lebih baik tribrata news banten",
      "id": "1b200bfc37ff1d84",
      "domain": "tribratanews.banten.polri.go.id",
      "sourceClass": "primary",
      "sourceFactor": 1.0,
      "sentiment": {
        "risk": 54.9,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 1.3,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ca9bd51149baccf2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "Punya Riwayat Galbay, Apakah Wacana Pemerintah Setop Pinjol Jadi Kabar Baik? Ini Penjelasannya - Ayo Bandung - Ayo Bandung",
      "url": "https://news.google.com/rss/articles/CBMi0AFBVV95cUxQZm1MX2VHN0hnWTRocFFjWUpQcHlEZkRlX3FuMnFrTTcyZVYzMHBjU3NBZ0hRRHZFZ2VfT3paUjFMLUZ2dXg4a3BHVTVubnJ0MEpsRkJCN2gzNEdUVVZQRzFzQ1VVVkNkU2VvR3NObm9Ea2ppUzd0U3VPVHhFbVdhYllobW5GVFpCT3E1T3JiVTlHMEpXUmJYTlVxZFFKamZzZ0hnaFFOc2MtYXNrUXJ2X0FFVlBxR0xXWTRMLVhWeE1ZS2Q5UjlkZW1qYy1JMFZJ0gHWAUFVX3lxTE1JNXBiSlQ5b25VYWppY1k1WjFSV0tNMnJ1WUVqZjAydFZKX1A0ejk5LWdGMTdDY0dFd1k4dFVEaG1INnBZM2V5c3VCT3JDMmdZTkljcFZPM0VBaFVKMjI4aUU1R1RQZ3hBblR2ODY2c3lKamwxUDRZMHdBbk5EVVF6d1Fpdl9qcEpkSjJHNXdnWXowZm1FM0Y5QTFkNXJOSmJBQmNGd0s5cmVBVDdBeFNqUlhzLTdXaGVERjJWcnRrT2hqQk95czF4d1l4cGdvaHBxWVlEcFE?oc=5",
      "publisherUrl": "https://www.ayobandung.com",
      "source": "Ayo Bandung",
      "summary": "punya riwayat galbay apakah wacana pemerintah setop pinjol jadi kabar baik ini penjelasannya ayo bandung ayo bandung",
      "id": "79ea90ac26785ada",
      "domain": "ayobandung.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 64.7,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8bb949f0e1431211",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-11",
      "title": "Rakyat Bukan Obyek Bisnis Utang, Hanif Dhakiri Desak Moratorium Izin Pindar - Suara Merdeka Jakarta - Suara Merdeka Jakarta",
      "url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxPUkFTcWVQTVR4T3Jza09pWW5kcVVRTHhBT0pRZnRqX2pLdGFWTkcta1NWaUc3cmZCc3NZM01pSk1uT0psdl8xZUU0cW51enBzV2gwTDl1UlN4VXR1R0dPWUx3Q2pfY21aSHB4TmdhTFFCWEZfNjQ5NGtLOGplbnU2U2tFeDMtZUxweWwyWVdMajhpT2N6TjU2U0JxRENUazN2VEdiNy02ZWNEb0JKaW9PRmJQanpLaFRpamoyY3FFaVlseFRGOFNZ0gHMAUFVX3lxTE9HY2RscENxcGZvWVlQdHJTcmx2T01iQi1fVFh3VEZ1bkNTS3lNZ3h1b01TekZTNldTMzZvSmRvN19VbHJHV1UtQUE0Yk8yYXQ3UWc1SmU4bThTTlgzdVNXR04zdFkxV042eVRNOEQ2c1BjXzR5eFJ0eUg4UF9kZlR4NndLLWJtT2lGeVV3VkNOUUdQV1hJNktzYndBd2RLMHBKMklEZnlTNF9LcEhQVHNWaDhXRXFodXF4a2JqYW1icGRkbW1iMXAxVmpoag?oc=5",
      "publisherUrl": "https://jakarta.suaramerdeka.com",
      "source": "Suara Merdeka Jakarta",
      "summary": "rakyat bukan obyek bisnis utang hanif dhakiri desak moratorium izin pindar suara merdeka jakarta suara merdeka jakarta",
      "id": "0e4dcc0e215820a3",
      "domain": "jakarta.suaramerdeka.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ec80380d843279e1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "Remaja, Paylater, dan Gagal Bayar: Ketika Kemudahan Jadi Jebakan - Kompasiana.com",
      "url": "https://news.google.com/rss/articles/CBMiygFBVV95cUxObDYtczZWZFVqSUJ1Mi1ycnBMejBuelBtMTBzeW02MEhjMnVYZXZReTdzc1JwM0pRRlljU0dRaHh0LWF2czBTaUNhRG1taW50RXhQRWR3MHNoRFZWMUlpVnpsRDJoV3B6TnVPcnJwb2lGMjRRekFodkdqY1dmeGZoMEktN0dfcDE0VjEtQWlYZFpCWGVzUkJmRFlBX1d1RUUzV1pwaUpsbnM2YmpxenZsMGRVZnRSa0poeUdlbVVsdlZ1Um5VdC1HcF9B?oc=5",
      "publisherUrl": "https://www.kompasiana.com",
      "source": "Kompasiana.com",
      "summary": "remaja paylater dan gagal bayar ketika kemudahan jadi jebakan kompasiana com",
      "id": "e897c5e73f173e7e",
      "domain": "kompasiana.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 64.7,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f04cb357c30b15c6",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-11",
      "title": "Sampaikan Pesan Kamtibmas, Kapolda Banten Ingatkan Bahaya Judol dan Pinjol Ilegal - koranpelita.co",
      "url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxPLWlORlM0aWp1SzNaM2I2NW1NNlJiUjVxYVVieE81WklJd1YyNkJsTGV4cm9GV2xGVmdsbkJQTzRHN0d6b0RYX0xTOWc3ZUMyZmNNTW5SMWF5RzlzTERTU1o5UXRfOXcwaDFtalI4ZVlKRzJncHVkWXoyNHJJSnJNVzhkRnRJY1Y4SkVtc3QyNmNnWUo3VkJGajFrVlRqcXFkbWxJS2Fqa053U3d5RGZFQzR3?oc=5",
      "publisherUrl": "https://koranpelita.co",
      "source": "koranpelita.co",
      "summary": "sampaikan pesan kamtibmas kapolda banten ingatkan bahaya judol dan pinjol ilegal koranpelita co",
      "id": "417b81f613954c79",
      "domain": "koranpelita.co",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-fb1efdb29688e023",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-11",
      "title": "Subhan Fahmi Dorong Pembiayaan UMKM yang Aman di Tengah Tingginya Utang Pinjol Rp106 Triliun - StatusJabar",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxOT0wzLVYtdGthM1FZVklSUXhXQmNwc1ZGVWZxTDZLd2hsZWduYXMxY09YMGRhRG9uSlRkdlNyVmNPbzV2c2tjRTU0NllFT25rUlpLRTlHelhRRXRlWVJaVEQtQ3hYTzVBSjBFSHhBZUtnWWJGaEJ6bUVjTlBYaTdGUThEOE5YNFpqWG0zQXE1ZDJxZDBCbUpSSTNlT210ZWZTLVplSHpHN3BIUi00dmZQUmJFM1VxclE0?oc=5",
      "publisherUrl": "https://statusjabar.com",
      "source": "StatusJabar",
      "summary": "subhan fahmi dorong pembiayaan umkm yang aman di tengah tingginya utang pinjol rp106 triliun statusjabar",
      "id": "286d9b61229fa039",
      "domain": "statusjabar.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 51.4,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cc282445ae6279f7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-11",
      "title": "Wacana DPR Tutup Pindar, Ekonom Ingatkan Risiko PHK dan Akses Pinjaman - Kompas.com",
      "url": "https://news.google.com/rss/articles/CBMivAFBVV95cUxQOW9YeDVHSDlVSV9LOEVFaHJRNlp4QjdtNjhtYTVfZkp4WkNLLXA1Yl9POXljQ1pZZTN5aTZRYmc5b1M3VmVDQTA3TFRJcE1sN25JX2wtUHU5Mzh4VGRacFZXM2JpNUsxX1pQX1Y2UWlRY0c3bVlMWldzOGd2MkZwRkI0UGptV05qdktUb0Y3ZXFjamFlcDVNdkVTWDQyM2tUbmJLdUUzM2Z1dWtFZGd4V01iT0FtQU0yNEFwdQ?oc=5",
      "publisherUrl": "https://money.kompas.com",
      "source": "Kompas.com",
      "summary": "wacana dpr tutup pindar ekonom ingatkan risiko phk dan akses pinjaman kompas com",
      "id": "3e21961e8c1b97f0",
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
      "date": "2026-12-11",
      "title": "Wapres Amran Diminta Ambil Langkah Serius Berantas Pinjol Ilegal - Waspada.id",
      "url": "https://news.google.com/rss/articles/CBMimgFBVV95cUxNekZWczRIX1hwdHhidktBYXJRUDYzVXcyT19XMW1KRXJJY3J5czBvbTZMRTNhNld0UXVBZlVaeVE2N3NaVTdjMC1LY3FqaThJSUM2NmtCWmloUFFBYVBBUHM4UGtOOVN2aTZ2QXdFOVlOcHYtRkVqeHJQbDdHeXVFUmdGaFJ0M1VRN1N1VEZfUHlHdElPRjFBMnJ3?oc=5",
      "publisherUrl": "https://www.waspada.id",
      "source": "Waspada.id",
      "summary": "wapres amran diminta ambil langkah serius berantas pinjol ilegal waspada id",
      "id": "6362225be5152411",
      "domain": "waspada.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1c23caab2ed2e516",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-12",
      "title": "5 Modus Tipu-Tipu 'Kekinian', Loker Palsu hingga Incar Limit Paylater - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMizAFBVV95cUxNMXZVdWVLOVowRnpMeVdBalBkVmo0ZWpNTVYzbnhwWnBBQjZHekxPSVBkZWlLMi1pMzdfcndqRDJpR3J2MWNRRnM2VVpJVzY5TXJGSVFjbURKeFBObEtNR1pva3hpOEpFZ3N3SzFrV1BsQkFvLWZiWGlyOWYwVFJ2OEVHOFMxVFEyOE9oYl9rSV9mNTdGSDZDUjFONmJCMHdlMEdhbF9lZzE1YzBVbnZWb1ZvRWFPVkxCbk41Vy10amZzQk54bHhXM0NMM3LSAcwBQVVfeXFMTTF2VXVlSzlaMEZ6THlXQWpQZFZqNGVqTU1WM254cFpwQUI2R3pMT0lQZGVpSzItaTM3X3J3akQyaUdydjFjUUZzNlVaSVc2OU1yRklRY21ESnhQTmxLTUdab2t4aThKRWdzd0sxa1dQbEJBby1mYlhpcjlmMFRSdjhFRzhTMVRRMjhPaGJfa0lfZjU3Rkg2Q1IxTjZiQjB3ZTBHYWxfZWcxNWMwVW52Vm9Wb0VhT1ZMQm5ONVctdGpmc0JOeGx4VzNDTDNy?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "5 modus tipu tipu kekinian loker palsu hingga incar limit paylater cnbc indonesia",
      "id": "a30b5014628dae60",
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
      "title": "5.173 Aduan Pinjol Ilegal di Jatim, FPKB DPRD Gelar Forum Kebijakan - Liputan Jatim",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxNSy1fLTRwM1FSS051Z2s4R0tSMWZINTdTT3NGazVGSjZQQTRkckJhano5TlNoWEsxLXF1MkJ0WG9TYWpFa1JSQm5qU1JuWk1aTlF1cjZKS2hOZFNxU3VneWpoa3Zqb1dIdkJrNGxmVUdOT1hyMDJNRWhSeDNCSGNicHNiQUlLLXlZN1h1dEFYdzNGY0pTWWEycjFfT2VTZw?oc=5",
      "publisherUrl": "https://liputanjatim.com",
      "source": "Liputan Jatim",
      "summary": "5 173 aduan pinjol ilegal di jatim fpkb dprd gelar forum kebijakan liputan jatim",
      "id": "6e71e441208ee892",
      "domain": "liputanjatim.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a0fc1d0e9ef4c8ae",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-12",
      "title": "Ashari Sampaikan Tiga Agenda kepada Wapres Amran: Berantas Judol-Pinjol, Reforma Agraria, dan Lapangan Kerja - https://dprd.jatimprov.go.id",
      "url": "https://news.google.com/rss/articles/CBMijwFBVV95cUxOX3J6UDRnRzBhN0Z4N1Y4WmdTRjdNV0hyQVNPX0c0TDROMVdsZ0tfbGhwbXZMc3FnNXl6NmYtcG52UEg0R1ZoNG0zYkkyMjlRVEVaUUVSa0dOQ2R6aVN0SkF3YjYxMUxnNXdpNnhLUmVMZlFLb2t5OVozeTVFY0I0V3phNXNQVWxfR19iNXVSSQ?oc=5",
      "publisherUrl": "https://dprd.jatimprov.go.id",
      "source": "https://dprd.jatimprov.go.id",
      "summary": "ashari sampaikan tiga agenda kepada wapres amran berantas judol pinjol reforma agraria dan lapangan kerja https dprd jatimprov go id",
      "id": "7199391ccb44f0a4",
      "domain": "dprd.jatimprov.go.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3eb7d284d2bce790",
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
      "title": "Daniel Johan: Wapres Amran Fokus Atasi Kemiskinan, Pinjol Ilegal dan Judi Online - Bela Rakyat",
      "url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxQQXNhZ2xVWFc5Z1ZxcS1ReGxYT0hEMzR5T1BreGoyekhTcGVDRWVxcVRieHdIa1M0OG1xaDJHakRCbGNtWUVaNy1wcUZaVkNKRXBhUVgyT1g3cVVDdS1EamNmZlZEWmwzTFVOV3JCS055VGlFalQ0dnpqTnRVZ0dTN2RpYW1zQmdweTN4eVBDdTNubldadHlYTEVINmRnaVc0b1FERQ?oc=5",
      "publisherUrl": "https://belarakyat.com",
      "source": "Bela Rakyat",
      "summary": "daniel johan wapres amran fokus atasi kemiskinan pinjol ilegal dan judi online bela rakyat",
      "id": "56febfdd1d2692c9",
      "domain": "belarakyat.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5972148e911fbe13",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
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
      "title": "Legislator PKB Minta Pemerintah Sikat Judol dan Pinjol Ilegal - Kabarindoraya.com",
      "url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxNQ01KNjVfNm5OWm84OHZubVZoUzhqa0d0eURlcXltTGZhZVZwQUx3R0lucVRnZk5rMVdfNll0NmlkNkJ4T0RlZGRpQThKanZ6YXBvTjBmYjY1Umg4OW94MVJwamFtcThfMk01eENWWkdrcmdibjRsRXdZemNwZ1FGd0NxMGx6eF9SVkZ1cVliOGI?oc=5",
      "publisherUrl": "https://kabarindoraya.com",
      "source": "Kabarindoraya.com",
      "summary": "legislator pkb minta pemerintah sikat judol dan pinjol ilegal kabarindoraya com",
      "id": "b76b0230ed0dafb2",
      "domain": "kabarindoraya.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8dcecc8bffddd404",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "date": "2026-12-12",
      "title": "Mitos Anak Muda Gagal Bayar Pinjol demi Gaya Hidup - Kompasiana.com",
      "url": "https://news.google.com/rss/articles/CBMivAFBVV95cUxPQW5PVGtNQ0JrRWJTYi1YbWtUU1draUdwSERmM1ZIQ2RhLWJyNG4xQUVXY2JYdEE1SWFnWXl5TkdTSFVhaUFDSFBFbFB0ZnVoaFBQRHRIQTRuRFY5c0JlZF9nUFVLUmt4ZTU1aW9PZkFiNk9EUGNESDFjdkE4dTRYdjlwNFpkM0V5Y1N6dDQyY0NCRkUyQndMT2VNT0FOXzdJd3ZaSVNZTFFJaTFoVWpBOHdLajJKNFB1QlMycA?oc=5",
      "publisherUrl": "https://www.kompasiana.com",
      "source": "Kompasiana.com",
      "summary": "mitos anak muda gagal bayar pinjol demi gaya hidup kompasiana com",
      "id": "35e1159b836fe6ec",
      "domain": "kompasiana.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 64.7,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d52b030807d5138b",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "date": "2026-12-12",
      "title": "Pendampingan bagi Masyarakat Terdampak Pinjaman Online - TemaNews",
      "url": "https://news.google.com/rss/articles/CBMihAFBVV95cUxNZmRVbVpSZUxMX1lVd2FaUUdhOS0xd25TeDRUUTM0UmNKXzNiSUE5anpuUmRvQndBUHBiYVZwZUx0eFEtU3ZsWk1IOVQzOXhmYVVoV0dWdm5oUUUzZUMxMENiRDQ1cnVpWVRETGpMRkVLQUh6Tm9Tb3VvN25rUGZ5X0xJUDQ?oc=5",
      "publisherUrl": "https://www.temanews.id",
      "source": "TemaNews",
      "summary": "pendampingan bagi masyarakat terdampak pinjaman online temanews",
      "id": "a31b92abb38fde48",
      "domain": "temanews.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-454389da6d380816",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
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
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE5jSHJLWVRCbmZxQVBDSUZSMjlpb0RHUGZmdmxTM21UVEJSWXdJMDctRzFCT0YzTUctV2dBODg5dURiOXJ3MEtLZVdMbVM1TG1hMmJQc3Qzd2Z0a0ZVc1lVOEhiZzJqS2hiX3ZwNnpUMXJpTWFfZEE?oc=5",
      "publisherUrl": "https://suaramuhammadiyah.id",
      "source": "Suara Muhammadiyah",
      "summary": "pinjol ilegal bencana bagi rakyat suara muhammadiyah",
      "id": "a78cc6e0d02497c5",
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
      "title": "Sosialisasikan Raperda Pinjol Ilegal dan Judol, Hj Nanik Ingatkan Warga Waspadai Kemudahan Transaksi Digital - Harian Nusa",
      "url": "https://news.google.com/rss/articles/CBMi2gFBVV95cUxOLWFsY0QzQ0tUNzZXeWk5U1BJTXh5NFlLOFpjWFg0S01jMHpiNWFOWEg3MUxIRWJHOExZcHlJV0JYUENxMmJOOHJGRWVveFotZTJPRjVyU0dUUlZpR3ZtNDRNMHgwQlNrVDdRM1FnZHNNS1lDQXE1VDk3eVlCY1Fzbjl0NnFNMDhSVndUem15SHp2ZDN5SmgyV2RvQnVOQjhLaVJxb216dmxxdmZicC12aHFpblRzOXdhNVVreDNVcm1VSzBYbm1FU2hCWFZ3dU1uZkdxcHE1a2o4QQ?oc=5",
      "publisherUrl": "https://hariannusa.com",
      "source": "Harian Nusa",
      "summary": "sosialisasikan raperda pinjol ilegal dan judol hj nanik ingatkan warga waspadai kemudahan transaksi digital harian nusa",
      "id": "a0a4ef68844ccf07",
      "domain": "hariannusa.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8e6183ed00ed3328",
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
      "date": "2026-12-12",
      "title": "Waspada Joki Galbay Pinjol Menjamur, Risiko Ini Bisa Mengintai Anda - Head Topics",
      "url": "https://news.google.com/rss/articles/CBMilgFBVV95cUxPd0NRZDV1TFRqTnNjelBTc3RmaDY0eWpyQ3lDWkZ3QW5ZSzFVb3pyUXpnOTNjRWlIV1FuQWd1Z0ZNZWhJRVlva1lES3NxM1dncW1aQVhZUHpqZHUwckJGdkpWRTlCR1RtU2VfQjJoZjJPUm8tYUQ1ZEgzVGlvSm1CbnY3cEdsa2htUGMzQm0xSTM0NG1lMXc?oc=5",
      "publisherUrl": "https://id.headtopics.com",
      "source": "Head Topics",
      "summary": "waspada joki galbay pinjol menjamur risiko ini bisa mengintai anda head topics",
      "id": "7dc5db62fdbb82e6",
      "domain": "id.headtopics.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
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
      "title": "Komisi XI DPR Desak OJK Moratorium Izin dan Penyaluran Pindar, Soroti Kenaikan TWP90 Jadi 5,93 Persen - KoranIndopos.com",
      "url": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxPUS1tOVUybURlN2ZCWEl1UmRpOE5FX3BSNDk2Qk5kWW1OTk1aRVdpb3R5U3NCMEFIb0RZZ0FvdHFGYUUwRmdLZzVCUjVJYkJMYjhMaDdEWFUwT2RrVkFNbWpMMG16QkhLVkR1dU9HeVpObFdLQkNWTDQ5TUhLTmItcUl5QngyVkl3WHVZd0JvMlAxWWJIbjJzMlE3ZDFNV2dLWTBKbVVNRUxsM3EwUkRKajVfU0ZvSzR0bWFCSmhxVjZ1dmc?oc=5",
      "publisherUrl": "https://koranindopos.com",
      "source": "KoranIndopos.com",
      "summary": "komisi xi dpr desak ojk moratorium izin dan penyaluran pindar soroti kenaikan twp90 jadi 5 93 persen koranindopos com",
      "id": "bff529aa0a5d537c",
      "domain": "koranindopos.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.8,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ca367828d3a881e1",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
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
      "title": "Pengamat Desak Pemerintah Basmi Pinjol Ilegal yang Menjerat Generasi Muda dan Guru - Head Topics",
      "url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxNcHJlaXNsNEE0UGRrbFFZcGd4MUR5b2Z4SWJkaVJSQ2N0VVcyU3pDLUdzdktuR2JFQ0dYNUtpVDBJN296d2xWcEZrU3RJZS04aXNkUlRCLXJLOHd0aVJOVXl0bk5NX3lsT3cyMzFQUWZXQkd5SkdjTThET1FaOFZXckNESU9ySXlBT3lKelBwbEJNdkExT2N5ajJQQUl6dDJX?oc=5",
      "publisherUrl": "https://id.headtopics.com",
      "source": "Head Topics",
      "summary": "pengamat desak pemerintah basmi pinjol ilegal yang menjerat generasi muda dan guru head topics",
      "id": "642ade72fa627899",
      "domain": "id.headtopics.com",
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
      "title": "Wakil Ketua DPR Cucun Sebut Korban Pinjol Terjerat Lewat Aplikasi Legal, Desak Tunda Izin Baru - kumparan.com - Kumparan.com",
      "url": "https://news.google.com/rss/articles/CBMi1gFBVV95cUxNMkd5cGxMRUhJWDNUeE1ZVFJGakRHUGR0Wkw0cTNGcW1rXzVCWUxCaWFIaG1aemtjOWxvT2o1Y0RvVENHYnRXZVh3bDhuQU1aSU1wM1JxZ3YzeGZQazAzUHFVVE5qalZndlFLZE1QVUI1b2VSMFNqT0VZZGFKSjU5RGd3TktoLTN2RWZteHUweE9jOVExMGFsWXNnb0lzWWxJNDhfaWwzOVZGRmJESGJqZTVqalZYY3JIVFo5WmhjSlpOV1dNclQ2WGRrRnNUTm9oZUhnNnZR0gHeAUFVX3lxTFB5b2pMblRIZ3BNTUhES1B1RHotNmhIa2lFZXBKZm1qSEs2X3Q3Um5EVVhHYVgtZDkwX2s5azRJdGlpZFItN3lqNUpJbU15NTQwTktCYXh1VHNhYWRsU2o3NmpBRGpLb2J1NktXQTlxQ2NGOUdSbnRGTnZBQXl5dkxlMVZISG9ITkFmYlQ4Nl9rUlFQRnNXN0VwZGJmUWVzUjE5ZnVTeml0TUJ6ZktKLTFEQ2xobFlaUkdqdnZfcF9laHc0dHA0aHBHa2RsWkRhcFYwaS1ZLTFTVWpzZkFmQQ?oc=5",
      "publisherUrl": "https://kumparan.com",
      "source": "Kumparan.com",
      "summary": "wakil ketua dpr cucun sebut korban pinjol terjerat lewat aplikasi legal desak tunda izin baru kumparan com kumparan com",
      "id": "22f5b347fdd135c5",
      "domain": "kumparan.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 72.4,
        "label": "negative",
        "negativeWeight": 3.7,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1abbfc549f6c3f99",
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
      "title": "18 Pinjol Tersandung Kredit Macet Tinggi, OJK Beberkan Biang Keroknya - Head Topics",
      "url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxOSDBKV2dpeXNPZVVNYUlxN0ktek9yQ1lVbnROMVdRMGRBaDFULS1TWFE0elVTZ0hLLXZpRkRwVlNhS2xHbzF3NERuMnBFa1RJdXkzYXd6dGxka1hoU1VkaWZrMU5lczdDZ2tUZl9DSnROa0dYbjlSbjJFck1SSFJwRDdUZzJ0ZkxTZjlXX2R1c3Vka1ZBajRRTw?oc=5",
      "publisherUrl": "https://id.headtopics.com",
      "source": "Head Topics",
      "summary": "18 pinjol tersandung kredit macet tinggi ojk beberkan biang keroknya head topics",
      "id": "ababa7e3c3748b36",
      "domain": "id.headtopics.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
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
      "title": "Cara Cek NIK KTP Terdaftar Pinjol atau Tidak Lewat OJK - MerahPutih",
      "url": "https://news.google.com/rss/articles/CBMihAFBVV95cUxOcFhJdGtKN3pha29HYUhnZU1BSUd5STVPYnBzZDBxVVptdDBETkx3bFlXUGo2Ylp3R0FCUnFmTkoteEhGWExqMGlkc0p5R3JEcXpmQk4xODU4X1RKT0p3NnJ0SXNfaGhUa0dlcEtPc3FwWnJsT2VhNnRCbXlvSTFUUlNXYTTSAYQBQVVfeXFMTnBYSXRrSjd6YWtvR2FIZ2VNQUlHeUk1T2Jwc2QwcVVabXQwRE5Md2xZV1BqNmJad0dBQlJxZk5KLXhIRlhMajBpZHNKeUdyRHF6ZkJOMTg1OF9USk9KdzZydElzX2hoVGtHZXBLT3NxcFpybE9lYTZ0Qm15b0kxVFJTV2E0?oc=5",
      "publisherUrl": "https://www.merahputih.com",
      "source": "MerahPutih",
      "summary": "cara cek nik ktp terdaftar pinjol atau tidak lewat ojk merahputih",
      "id": "c4a63f0fcafa3ac3",
      "domain": "merahputih.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6a52d2149770544c",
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
      "title": "KTP Anda Sudah Dipakai Pinjol? Cek Sekarang! - Media Alkhairaat",
      "url": "https://news.google.com/rss/articles/CBMie0FVX3lxTE00NERCX0U0T0dBNFhmMjBnWjR0Yi1WdThCNVFaclhyYjRpRXZoNUJlRUhza3k0aGt5d016SVB5Tkp0VXphTU5JSnRLR2Y2Q3B1ZUhwRVliQ2ZsbUExLU02ck9vaGt2Y1JDcXQtVEJ1N3cwNXZVRzZLNmFLWQ?oc=5",
      "publisherUrl": "https://media.alkhairaat.id",
      "source": "Media Alkhairaat",
      "summary": "ktp anda sudah dipakai pinjol cek sekarang media alkhairaat",
      "id": "cfc11c4373ab5fb7",
      "domain": "media.alkhairaat.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-52ce2dab7663a9e8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-14",
      "title": "Kartu Tanda Penduduk Dicatut untuk Pinjol, Tiba-tiba Ditagih Utang? Ini Cara Mengatasinya - AFU.id",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxPRkdMQzROcjRMLWR1WE1TVzZJVjZOTEJ6WTFCWnlHNElfYUlBaW9Gb3ZBcmZVNGlsdlg4OVdKcWpZWi0zYmQ0LXdYWjhpbFRvbGVSeWYwQ1lQZ3NDQnM4d01MekZOOUg1bkkyVmtFcW9sZ3BDeHl0bk9wWlFwWGZMbzkyaGFvX3N4a2RzYWhkSXNEbGFCWThVYVkwQURGVlVxejd2UWo5VkRSX1duNWc?oc=5",
      "publisherUrl": "https://afu.id",
      "source": "AFU.id",
      "summary": "kartu tanda penduduk dicatut untuk pinjol tiba tiba ditagih utang ini cara mengatasinya afu id",
      "id": "8097d19ec06ae78d",
      "domain": "afu.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6ac0699134aa7c30",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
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
      "title": "Marak Fenomena Pinjol, Wali Kota Depok Ajak Generasi Muda Teladani Filosofi Hidup Leluhur - Pemerintah Kota Depok",
      "url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxPR3ZSNkRYNkt0cTBOUmFsdU9TOV9NMkVMbkZVWklYMWpVbXI5aVNEcGJ0YllmRlpxck1tRUk4TVg5ektRMXhVVGptckI3QXY5V21qRzBGQ24zaE4wLVp5V0RGYldYeFhaeE4wbTU2NktjcmRZdFFnZ0FKUzV1TkU5ZUxzVGRRMEtJQ1dHVmZ1OGVKMEJ4RDU5VzJjRkFEcC1feC1WbTcxUDVjTkR1YXp3dEcyWjVPdw?oc=5",
      "publisherUrl": "https://berita.depok.go.id",
      "source": "Pemerintah Kota Depok",
      "summary": "marak fenomena pinjol wali kota depok ajak generasi muda teladani filosofi hidup leluhur pemerintah kota depok",
      "id": "8d1a39fe45dc4601",
      "domain": "berita.depok.go.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3f4bae95690a225c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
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
      "title": "OJK Catat Pembiayaan Kendaraan Listrik Rp 27,96 Triliun - Limapagi",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE1CdENMM2ttN3NsQTB0XzZNS2NKTWRrTXkyVTdnSVF6NGNDY1RJMXNRbzlzSDg0TksweHhIbjJ1U2hBV1A3eWE2SGFpVlVEX0dpZTBKUVNsWTJyck9XRjM1azVRb3pqRHM?oc=5",
      "publisherUrl": "https://www.limapagi.id",
      "source": "Limapagi",
      "summary": "ojk catat pembiayaan kendaraan listrik rp 27 96 triliun limapagi",
      "id": "58ee810a71f099c5",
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
      "eventId": "auto-23fc913a0d1d05c0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "date": "2026-12-14",
      "title": "OJK Catat Pertumbuhan Pembiayaan Pergadaian Melambat pada 2026 - Limapagi",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE5GOG8tci0yZkI0R1o1aU5rZVhhN2hOVGd6OWtWWTBhcmVSbmdFTXpkQnIxeTV4OTZQV2M4WHFGTXpWOTh5QTdzbk5iNjk5SVJYZzY0dGd2ZkhvNHV3Q3hOS0FkQTRWMG5rY0trRS1R?oc=5",
      "publisherUrl": "https://www.limapagi.id",
      "source": "Limapagi",
      "summary": "ojk catat pertumbuhan pembiayaan pergadaian melambat pada 2026 limapagi",
      "id": "50f42adbb8fb397f",
      "domain": "limapagi.id",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 40.2,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.4,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a1672873bbdfbeea",
      "eventType": "industry_update",
      "eventSeverity": 0.18
    },
    {
      "date": "2026-12-14",
      "title": "OJK Sediakan Layanan Cek KTP untuk Penyalahgunaan Pinjol - شبكة تواصل الإخبارية",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE0xanF4dGtzcTNFMUYwLXhSaElSbkhKelhUR0hRYV90eWJLbkMyNkl1OEdCeDZ3Vk85X0JaaEJiX0lJM2FfRHAxZk5oNUM1NDA2Smk4?oc=5",
      "publisherUrl": "https://twaslnews1.twaslnews.com",
      "source": "شبكة تواصل الإخبارية",
      "summary": "ojk sediakan layanan cek ktp untuk penyalahgunaan pinjol",
      "id": "1f29af82f7c79ce2",
      "domain": "twaslnews1.twaslnews.com",
      "sourceClass": "other_media",
      "sourceFactor": 0.7,
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9cd675b2a560c812",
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
      "title": "Warga RI Pakai Pindar dan Pay Later Buat Nataru, Bos OJK Buka Suara - CNBC Indonesia",
      "url": "https://news.google.com/rss/articles/CBMiyAFBVV95cUxPNjJSRlkzWmxDS0UtZVVQTlhuYmVuQWtUNzZXSlB5M2pCTk0wbHZVQVNrQUlEVE9YVnRkUkJJcHZQUWVhMjV3UGFIb05ETV9fME9ZdGFGU1FjZzgxMThfZFFTZUViRmJOTVlNU0NXTVEzZmJ0WS1odzJ3YVl2TkNydGxlZTRta1U5UWlFdHlPbFNhdWVsdmNNSVJ0M2lWaS1VVHItb3FFTi1VcVZQTHdKZWNESEhUQUp1TS1Xd1lUMlFRNDM1emU1bdIBzgFBVV95cUxPX0RZR0dZMkpXWk1SNnlPa3JEMkotUFZva3dEUjRERkVLTW91NmZvTUdwWTdCV0JtY0x3dHhXUXFGZV9DclA3c0lxSGo3bjVZMzZQWklCT0t0eVdtNzJiSTFuRUJmUTVGWE9DcDVkNzBSQjU2cVNOX0hWdnpwc3RGV0pXbXJvZERYWi10YllTZkIxc05BV182UmctNndrSGZzRmZ0Z2gzakU4WFBSR09tY0NSSmRxWENDN3BMWTUyRVJaOXYyWlJ2X2VmcWNGQQ?oc=5",
      "publisherUrl": "https://www.cnbcindonesia.com",
      "source": "CNBC Indonesia",
      "summary": "warga ri pakai pindar dan pay later buat nataru bos ojk buka suara cnbc indonesia",
      "id": "a7b6034112602725",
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
    }
  ],
  "socialItems": [
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugyr5IVZbS1egXMZ41x4AaABAg",
      "date": "2026-11-30",
      "text": "Bismillahirrahmanirrahim ❤",
      "url": "https://www.youtube.com/watch?v=9tK2HGLP1VM",
      "engagement": 0,
      "id": "b11c3ef1abb70e90",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-69695cc05268a62e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxm6CMW1hzt2zZOKmB4AaABAg",
      "date": "2026-11-30",
      "text": "Buat beli quokta biar bisa nongton video Abang yg bermanfaat",
      "url": "https://www.youtube.com/watch?v=9tK2HGLP1VM",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.65,
        "lexiconRisk": 50.0
      },
      "id": "ab0e1e0eec53dfb6",
      "eventId": "auto-54756b93ac7fa3eb",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzxybsOG7iKFsAHg6x4AaABAg",
      "date": "2026-11-30",
      "text": "Mau dapat daget Rp300.000 juga seperti 10 nama pemenang di video?\r\nSebutkan alasan mau saldo dana disini, Nanti saya kasih saldo dana gratis !",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 44,
      "id": "3b1bb1aef696c35b",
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
      "externalId": "UgwXWdnIXO-Q_AXigrN4AaABAg",
      "date": "2026-11-30",
      "text": "Semoga dapat daget buat kebutuhan sehari hari🙏🙏🙏🙏",
      "url": "https://www.youtube.com/watch?v=9tK2HGLP1VM",
      "engagement": 1,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "f880e1562bdd8c49",
      "eventId": "auto-b6c6c2928bbbada7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "9tK2HGLP1VM",
      "date": "2026-11-30",
      "text": "TANPA BI CHECKING❗ PINJOL MUDAH CAIR 2026 KE DANA - PINJOL DATA PINJAMAN ONLINE LANGSUNG CAIR",
      "url": "https://www.youtube.com/watch?v=9tK2HGLP1VM",
      "engagement": 30572,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 44.4
      },
      "id": "12800b6a71dec962",
      "eventId": "auto-5bb290eedc9250ff",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxEs9fDnqLxP0SNFN14AaABAg",
      "date": "2026-11-30",
      "text": "mantap min video tutorialnya",
      "url": "https://www.youtube.com/watch?v=9tK2HGLP1VM",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "82308c372a5143ea",
      "eventId": "auto-e84f52737fd3365b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwbcjnHx-EruWf8_R54AaABAg",
      "date": "2026-12-01",
      "text": "Bagus,tapi jangan cari pinjaman lagi dan tak sanggup bayar....",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 4,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.65,
        "lexiconRisk": 44.4
      },
      "id": "876b712ec470690a",
      "eventId": "auto-aa5c441de620b3da",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz7VAh1bOw9yaB0Oex4AaABAg",
      "date": "2026-12-01",
      "text": "Bos nya sudah untung besar ,penjarakan ,impas kan",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 3,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "2e122cb18baf8c29",
      "eventId": "auto-9f8e17e16a221a58",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxbs--bq1Ija-ybTdJ4AaABAg",
      "date": "2026-12-01",
      "text": "Bpk kapolri baru  baru PIMPINAN POLRI SEBENARNYA BUKAN ABAL\"",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 1,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "4181eba4b039cd79",
      "eventId": "auto-c53b9f17658925b2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugzw1L4oHH1aYWDiOIl4AaABAg",
      "date": "2026-12-01",
      "text": "Brantas perusak rakyat",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 3,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "fac80ac45cf9124d",
      "eventId": "auto-8d3d6ca3176e7453",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwcm3ESpLSNhwmqPXV4AaABAg",
      "date": "2026-12-01",
      "text": "Buat setoran bang",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 1,
      "id": "86d5e7fa91a96a0e",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-41b77de3e10ba276",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwlWif7cY2R587xaKB4AaABAg",
      "date": "2026-12-01",
      "text": "Dukung yg ilegal berantas",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 48,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.8,
        "lexiconRisk": 60.5
      },
      "id": "a344ee0c6d9d0f5c",
      "eventId": "auto-75c045f25213f3d0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyjD7h3pePZRSQ_kah4AaABAg",
      "date": "2026-12-01",
      "text": "Gas terus pak \nBersihkan dari perusak2 negara",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 43,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "592dadcce1d7eba3",
      "eventId": "auto-e092fa5a57a89b2e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyY-K2kdtEWgGLP5I94AaABAg",
      "date": "2026-12-01",
      "text": "Hoaks sdh dicobagagal",
      "url": "https://www.youtube.com/watch?v=9tK2HGLP1VM",
      "engagement": 1,
      "id": "0a20f4e31f81c745",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c86e287736e11987",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "czhsNvnNq_4",
      "date": "2026-12-01",
      "text": "KAPOLRI RESMI TUTUP PINJAMAN ONLINE #shorts #news #kapolri #pinjamanonline",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 479575,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 44.4
      },
      "id": "126d3eaf27afc1a8",
      "eventId": "auto-b7b73dbc75bc3713",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyQZFiQaNOCYyFDpsB4AaABAg",
      "date": "2026-12-01",
      "text": "Keluargaku dan tetanggaku banyak yg rusak ekonominya,karena pinjol,merusak sangatlah merusak setuju sekali",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 16,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "8d5e728cfdc60388",
      "eventId": "auto-fa4d92de3ac2f00c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwlA_qzM0hp4zU8oGd4AaABAg",
      "date": "2026-12-01",
      "text": "Mantap",
      "url": "https://www.youtube.com/watch?v=9tK2HGLP1VM",
      "engagement": 0,
      "id": "0472efc882c786a6",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-03c5b5bdae5bff03",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz71eU8Mp32DTgW4T14AaABAg",
      "date": "2026-12-01",
      "text": "Mau bang aku, buat beli paket😁",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 0,
      "id": "d24bacee6b2a0d05",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-83687bb399671882",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwoR3esJ_zoxXTF8414AaABAg",
      "date": "2026-12-01",
      "text": "Polri lindungi rakyat Indonesia",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 5,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "d37080d9e34b9be4",
      "eventId": "auto-3d035d4aca32b008",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwRB6qUDjRULD_kRJx4AaABAg",
      "date": "2026-12-01",
      "text": "Pulang kerja duit g megang bang , bensin pun habis😢\nAlhasil dorong",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 5,
      "id": "ebb6c523e471dfab",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9b9c8f2c815ee458",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzCHqvVMAwRCAh9AXZ4AaABAg",
      "date": "2026-12-01",
      "text": "Saya sebagai rakyat sangat setuju semua yang menyengsarakan rakyat di bersihkan semua salam waras",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 75,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "8cceb711a53bc8cb",
      "eventId": "auto-a9c2488bdbfaa623",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "gvqHlAp3Zfs",
      "date": "2026-12-01",
      "text": "TANPA BI CECKING! PINJOL MUDAH CAIR KE DANA 2026 - PINJOL DATA PINJAMAN ONLINE LANGSUNG CAIR",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 20240,
      "id": "90e5e5150a00cf9c",
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f004b55e0c0ac1c4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxy1i1RcJ9N9tI24R14AaABAg",
      "date": "2026-12-01",
      "text": "Teruskan pak Kapolri.",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 9,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "81cbe518b6b32991",
      "eventId": "auto-2d4555803373ac25",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwj5c7t74nya3N1f4Z4AaABAg",
      "date": "2026-12-01",
      "text": "alasan saya ingin buat tambah” modal usaha jualan di pasar",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 3,
      "id": "9b17e06a2c86f557",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-16a82a69e9b3fc68",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxPYkZrIncqHEHakv94AaABAg",
      "date": "2026-12-01",
      "text": "bissmillah, buat bayar kos bang🙏🏻",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 0,
      "id": "45628fe1be453324",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7979703d7e830666",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxF9FHO4PxAvH1mPQF4AaABAg",
      "date": "2026-12-02",
      "text": "Alhamdulilah bapak Kapolri bapak Suyudi.",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 1,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "3b1fb574e096f1b6",
      "eventId": "auto-e040e1d11eafe24c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwU6_X9sOEVH1lg_Ix4AaABAg",
      "date": "2026-12-02",
      "text": "Alhamdulillah BPK Kapolri Suyudi SDH menghapus\"pinjol rakyat kecil aman damai dlm lindungan mu...",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 1,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.8,
        "lexiconRisk": 44.4
      },
      "id": "ed15e237805740d3",
      "eventId": "auto-151983af753b7aa7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwhoOuWH8zrKTXY7zx4AaABAg",
      "date": "2026-12-02",
      "text": "Alhamdulillah..smoga bnr bnr di brantas para mafia pinjol",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 14,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "a967407fda1e9cb8",
      "eventId": "auto-8d333d9d68cf57d8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzYddL3ECiTjmPLph14AaABAg",
      "date": "2026-12-02",
      "text": "Belum dapet kerja bang, sudah mau dua bulan nganggur",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 1,
      "id": "eb694deb1bfe5f84",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b06563bc7ef0efca",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyLK6WwSX__xQHO-tx4AaABAg",
      "date": "2026-12-02",
      "text": "Buat ongkos nyari kerja bang bantuin",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 0,
      "id": "f17251cc0dada7bd",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3bec534a799eee04",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzkI3uBtRvmP2_NQQR4AaABAg",
      "date": "2026-12-02",
      "text": "Klo dapet ea lsng buat bayar wifie..kebetulan besok jatuh tempo...udh q subscribe ea bang🎉",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 4,
      "id": "28c4b42fd5549248",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0ebc85ab7d29edcd",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyGkYQwrQBuxVPxZWx4AaABAg",
      "date": "2026-12-02",
      "text": "Mantap bang",
      "url": "https://www.youtube.com/watch?v=9tK2HGLP1VM",
      "engagement": 0,
      "id": "4e1d0845c2f00ccd",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b52321e37d8d8291",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxs6kXaqyAjWqx2Mt54AaABAg",
      "date": "2026-12-02",
      "text": "Mau dapat daget Rp300.000 juga seperti 10 nama pemenang di video?\r\nSebutkan alasan mau saldo dana disini, Nanti saya kasih saldo dana gratis !",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 56,
      "id": "ab35bfa64fc38da7",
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
      "externalId": "__X-IYWebOI",
      "date": "2026-12-02",
      "text": "Nekat Pinjol Demi Dihargai Tetangga, Akhirnya Malah Dipermalukan dan Hidup Sengsara!",
      "url": "https://www.youtube.com/watch?v=__X-IYWebOI",
      "engagement": 44264,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "0152fc81428b584b",
      "eventId": "auto-e474ea36b4090941",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugyxv9UJ7ecQ9GlF7vV4AaABAg",
      "date": "2026-12-02",
      "text": "Oke bang.",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 0,
      "id": "0ecd8ddbdae37fc4",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-70159982220ec53f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx6hjk9zuIlv-JmD9B4AaABAg",
      "date": "2026-12-02",
      "text": "Persis Kya istri paman aq.. \nBaru kemarin tuh kebongkar semua nya, istri nya gengsi bngt ma temen2 ibu sekolahan.. Dia utang tebrek di mana2, hanya buat beli barang2 dan makan2 an yg enak,, bang plecit juga banyak bngt krna buat hal yg nggak di butuhkan gitu..",
      "url": "https://www.youtube.com/watch?v=__X-IYWebOI",
      "engagement": 5,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 51.4
      },
      "id": "ab1ab9d6ea676f71",
      "eventId": "auto-6d352fbff9869e9b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyA1YkWFzdWtbjphy14AaABAg",
      "date": "2026-12-02",
      "text": "Pinjol , Judol ,  Narkoboy dan ..... Preman, harus dihilangkan, karena sangat meresahkan masyarakat , terutama rakyat. Terima kasih ..... Bpk KAPOLRI  🙏🙏🙏💚💚💚",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 2,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "91f145998f00e143",
      "eventId": "auto-94b2475945ed3039",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "tLr12BbQNMI",
      "date": "2026-12-02",
      "text": "Pinjol Mudah Cair 2026 ke DANA - Cara Pinjam Uang Di Dana Langsung Cair",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 19034,
      "id": "51fd7249bc6ba2d1",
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
      "externalId": "UgwYF4jwWKEBiEIl08R4AaABAg",
      "date": "2026-12-02",
      "text": "Sehat lancar selalu bang",
      "url": "https://www.youtube.com/watch?v=9tK2HGLP1VM",
      "engagement": 0,
      "id": "1236081342740893",
      "sentiment": {
        "risk": 43.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3cd598bf06e8a099",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyFv5zGnmqnKS3iXe54AaABAg",
      "date": "2026-12-02",
      "text": "Semoga lanycar jaya bang",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 0,
      "id": "a7d6f66df9c87c41",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1e33c8a7c66c86f0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzMxHIBZOziz_3Rlch4AaABAg",
      "date": "2026-12-02",
      "text": "Sikat habis praktik praktik gelap,tangkap penjara",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "eec908c73f786ddf",
      "eventId": "auto-8c8724e95b802a37",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzLUzRJxlZrLeImu2x4AaABAg",
      "date": "2026-12-02",
      "text": "Smoga dapat kak gw udah subscribe buat beli beras untuk nenek😇",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 0,
      "id": "3a6b14cb9bdcbb0c",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5995406a876c8fef",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw__HNkObB6EdF82ud4AaABAg",
      "date": "2026-12-02",
      "text": "Tapi kok gagal bang, emang sih nama saya di ojk udah jelek gara² kredit pintar",
      "url": "https://www.youtube.com/watch?v=9tK2HGLP1VM",
      "engagement": 3,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "7f67ea09e18ca420",
      "eventId": "auto-d562e7f923c2e0af",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzIeTpzLjlgDYayXXh4AaABAg",
      "date": "2026-12-02",
      "text": "Terima kasih pak kapolri telah membuat napas lega para korban pinjol",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 9,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.85,
        "lexiconRisk": 61.9
      },
      "id": "520c1c87c5cc517f",
      "eventId": "auto-d6f4aba62deb72b7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzIUPI6nKoirby5ZR94AaABAg",
      "date": "2026-12-02",
      "text": "Video yg bermanfaat bagi gw yg bnr2 lg butuh tambahan dana.\nMakasih bang",
      "url": "https://www.youtube.com/watch?v=9tK2HGLP1VM",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "d8e063f23e8653e9",
      "eventId": "auto-84127831fbb57962",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy7gJF_kfxjfUNREs14AaABAg",
      "date": "2026-12-02",
      "text": "mantap sekali vidio tutor ini",
      "url": "https://www.youtube.com/watch?v=9tK2HGLP1VM",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "9a54df05a583c3dd",
      "eventId": "auto-139c2224eeca16a9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzpAesBQ0vL5n_xAER4AaABAg",
      "date": "2026-12-03",
      "text": "Alhamdulillah ini br aparat yg hebat",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 1,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "36e2f632ae0050af",
      "eventId": "auto-744155c2a19a7a9b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzW3IEyHTOxjbewAox4AaABAg",
      "date": "2026-12-03",
      "text": "Alhamdulillah, \nGembong Narkoba, blom smuanya di musnahin, \nSmoga kerja Kapolri Bp suyudi lbh cpt lbh baik dan semakin merakyat🤲❤❤❤💪✊👍👍👍👍👍👍👍👍👍🤝🙏",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 1,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "e6a6300e94b2b58c",
      "eventId": "auto-eae7f8b4461f5827",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwH_GgRU0TopbePJ2V4AaABAg",
      "date": "2026-12-03",
      "text": "Bismilah buat beli hp baru 🎉",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 1,
      "id": "69908e2eee60f0f4",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-341b1e155221791c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxVM82tnzkwN2dPfNR4AaABAg",
      "date": "2026-12-03",
      "text": "Bng isikan  buat bayar cicilan.. Makasih❤",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 0,
      "id": "a3446ae62bba8b87",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e0323a14eff707dd",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwzun7KxZOyrRAXG4p4AaABAg",
      "date": "2026-12-03",
      "text": "Buat bayar sekolh bang",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 0,
      "id": "272a31fa1035da49",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-460f5ada9dbc1ab7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy7SB3Ds5zeKrGqoft4AaABAg",
      "date": "2026-12-03",
      "text": "Buat beresin motor bang supaya bisa buat cari duit",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 0,
      "id": "84270f5f5eec0b7b",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-54e507076841bf5e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "wEKg6xqxeXs",
      "date": "2026-12-03",
      "text": "Kabar Gembira Pinjol Akan Dihapus",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 273852,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 50.0
      },
      "id": "1d07338507bd730f",
      "eventId": "auto-8e3aea9662235873",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyL0m56ngqqshXXPuB4AaABAg",
      "date": "2026-12-03",
      "text": "Mantabbb pak..\nMulai Indonesia bersih dari sampah judol dan pinjol.. kasihan para korban nya..merusak abak2 bangsa 😢😢",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 1,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 61.9
      },
      "id": "6a6aba31d430f20d",
      "eventId": "auto-93268b67bce61221",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwS3mRbi23ZxVUhZBt4AaABAg",
      "date": "2026-12-03",
      "text": "Mantap min👏🏼",
      "url": "https://www.youtube.com/watch?v=9tK2HGLP1VM",
      "engagement": 0,
      "id": "cfe67602bda63e00",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8b27cb7f4323b4f2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgynlloMf1f2QOm0idF4AaABAg",
      "date": "2026-12-03",
      "text": "Mau bg buat keperluan rumah tangga...",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 0,
      "id": "7f30069e6fb960dd",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-de11223c7385cd3f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "YTh9wR1iJ0U",
      "date": "2026-12-03",
      "text": "Pamer Barang Mewah Hasil Pinjol, Akhirnya Malu dan Menyesal!",
      "url": "https://www.youtube.com/watch?v=YTh9wR1iJ0U",
      "engagement": 49839,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "e645367631b6e4cd",
      "eventId": "auto-d54d0df5d475b08d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwYVGMphxf2fFmV67J4AaABAg",
      "date": "2026-12-03",
      "text": "Selama puluhan tahun belakangan ini ,rakyat sengaja dibikin mlarat spy terjebak dlm lingkaran mereka ,spy ketergantungan sehingga mudah dikendalikan dgn uang utk menuruti kehendak mereka...",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 139,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "3a61036ee6d66e4b",
      "eventId": "auto-d7bdf7681ca9aaef",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxyqUGX1tKuBa3wxy54AaABAg",
      "date": "2026-12-03",
      "text": "Semoga beruntung paket lengkap kak😢\n\n\nAku gak banyak drama yg penting suport kk terus dan semua channel nya makin maju❤",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 0,
      "id": "371dece98064ff0d",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-279c60053114900a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyXSWHfpkevO08j5Zl4AaABAg",
      "date": "2026-12-03",
      "text": "Setujuuu banget....pinjol sangat menyengsarakan...Mantab....",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 195,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "9ae069cfd0df1fc1",
      "eventId": "auto-0648eb073c6a9cef",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw_bR1WYfZA1T8Z3ZJ4AaABAg",
      "date": "2026-12-03",
      "text": "Smoga dapat bang...  Lumayan untuk berobat... 🙏",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 1,
      "id": "98e50252c2abafc4",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-242271aa3d8d7975",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwSVVH0-BEe_JcpwpV4AaABAg",
      "date": "2026-12-03",
      "text": "Udh paket lengkap abangku semoga sukse",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 1,
      "id": "a1d655729e3044fc",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-762e08daf0fc259a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyM6gMY0meMPDpUTWp4AaABAg",
      "date": "2026-12-03",
      "text": "Waduh gak bisa bisa bang semua syaratnya udah saya lakuin",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 0,
      "id": "22adb1936cab87a2",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3baf6b91191b4c3d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgydqDMDZy5elWPKX7d4AaABAg",
      "date": "2026-12-03",
      "text": "buat beli bensin Bg,smoga dapat",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 1,
      "id": "f2814fa9ffb595c4",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7172d78ae7991a02",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzvMj7jMzcca9wYDMB4AaABAg",
      "date": "2026-12-03",
      "text": "mantap",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 0,
      "id": "44042e4f4cf0df2a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-03c5b5bdae5bff03",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwF76QG5XjuRqOGEkF4AaABAg",
      "date": "2026-12-04",
      "text": "ALASANNYA KARENA KEBUTUHAN BANG NGANGGUR MAU DAFTAR KERJA BUAT BIKIN LAMARAN +ONGKOS SEMOGA KEPILIH, ALHAMDULILLAH",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 0,
      "id": "f72732b446212212",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-323230263ca9bb54",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "FPhFtdD2lbE",
      "date": "2026-12-04",
      "text": "Ada Duit &quot;Salah Transfer&quot;? Jangan Langsung Balikin!  #faktaunik  #jadigini",
      "url": "https://www.youtube.com/watch?v=FPhFtdD2lbE",
      "engagement": 27208,
      "id": "9d67e826ca677fa4",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-364ef58ebf1121f9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxZx77fmxGh7MqDaDF4AaABAg",
      "date": "2026-12-04",
      "text": "Akhsmdulillah ,, terima kasih pak prediden,, pinjol ini menyengsarakan rakyat,,  luar biasa efek menyengsarakan",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 52,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "d691b39778bb336a",
      "eventId": "auto-b77b792b27d5061d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwW7_QiP-aLcB9zYQN4AaABAg",
      "date": "2026-12-04",
      "text": "Akun bi fast gk mau hidup gmn bos",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 0,
      "id": "ea44d7297d277360",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c19d153362d9061d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy7-X0m3ZQbYdzFem54AaABAg",
      "date": "2026-12-04",
      "text": "Alhamdulilah mantap pak presiden",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 14,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "79f506533954d89d",
      "eventId": "auto-42ba539c67a8c38f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzFYxn8bWznjimVzNV4AaABAg",
      "date": "2026-12-04",
      "text": "Alhamdulilah sangat meresahkan masyarakat ini baru pemimpin yg. Mencintai umat ❤❤❤❤",
      "url": "https://www.youtube.com/watch?v=czhsNvnNq_4",
      "engagement": 1,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "2a51b21ed22590ea",
      "eventId": "auto-bf7b5fecbd922936",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwz16Pdv1VufxxnhrB4AaABAg",
      "date": "2026-12-04",
      "text": "Alhamdulillah pak Prabowo betul2 baik tindakannya.",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 8,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "c458110f29bb4590",
      "eventId": "auto-4069674c2663327c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyTy8j2PeLWOkjn7aZ4AaABAg",
      "date": "2026-12-04",
      "text": "Alhamdulillah terimakasih bpk presiden",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 384,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "88fdf4489be6e3cb",
      "eventId": "auto-92832a86976c7d43",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy9uCTnBzf7be5CXUB4AaABAg",
      "date": "2026-12-04",
      "text": "Alhamdulillah, terimakasih pak Prabowo saya adalah korban dari pinjol",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 18,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 61.9
      },
      "id": "d4362da472f26014",
      "eventId": "auto-8345eaf2eecf62c5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx8SGFVjNR3lPaUp7d4AaABAg",
      "date": "2026-12-04",
      "text": "Bag liat vt gw plis",
      "url": "https://www.youtube.com/watch?v=FPhFtdD2lbE",
      "engagement": 2,
      "id": "de51c0e5823ac19e",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7c37744dd2c08ab2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzbLjWxxNZJRcERoCJ4AaABAg",
      "date": "2026-12-04",
      "text": "Betul, rakyat, banyak yang terjerat hutang, harus di tertibkan.",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 6,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 78.0
      },
      "id": "927e42d183315418",
      "eventId": "auto-7b643c1afe2f86ca",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyG4HkaK1Jn0RTQ7FB4AaABAg",
      "date": "2026-12-04",
      "text": "Bismilaah",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 0,
      "id": "69d4f86689dea39f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-fccda75e57a74848",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxLO-afbf0Laqnw2GB4AaABAg",
      "date": "2026-12-04",
      "text": "Buat bantu adik adik saya yang masih sekolah bang",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 0,
      "id": "01b630b8397f9b59",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-51860f85396a6060",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyMtIt6L_NnOrd0_nR4AaABAg",
      "date": "2026-12-04",
      "text": "Buat beli beras dirumah kak🙏",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 0,
      "id": "7eca4eadb7e2a8a7",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b38f13c1a1f55bf3",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw4yKJTBoHwGYV3TdJ4AaABAg",
      "date": "2026-12-04",
      "text": "Butuh dana bang buat berobat anak.. Kalau di kasih alhamdulillah kalau engk iya sudah",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 0,
      "id": "6316dd98089f675f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b7e9dc134979e6b5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "Mgm3W5H0cuM",
      "date": "2026-12-04",
      "text": "Cak Imin Respons Arahan Prabowo soal Pinjol: Negara Tak Boleh Kalah dari Lintah Udara!",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 19213,
      "id": "a7367c2c23ca2c34",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d6e0a3b1e60f5413",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxUPPyC4AdnD5RNlfB4AaABAg",
      "date": "2026-12-04",
      "text": "Ganti mentri komdigi...kayana tidak begitu gerak cepat menerjemahkan keinginan presiden...",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 5,
      "id": "dbcf3ee598ed9adb",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-53804e22b1989385",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzlLKvFIBQfkMxx2iV4AaABAg",
      "date": "2026-12-04",
      "text": "Gini pak selama program bapak pro rakyat dan sistem pengawasannya baik dan benar kami dukung pak . . \nKami mengkritik bukan membenci bapa tapi kami ingin rakyat sejahtera dengan program dan kebijakan yang bapa buat untuk rakyat",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 5,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 50.0
      },
      "id": "0db03c254c5cbc8e",
      "eventId": "auto-8ce1b1e2595afc4d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwyzsPnHEvvCoI8SX54AaABAg",
      "date": "2026-12-04",
      "text": "Jauhkan negeri ini dari riba bapak presiden..ku...❤❤❤❤❤❤",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 5,
      "id": "50c336139bcce930",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2e8c4c428af1724b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwlK_2XIx1LRFn-aQx4AaABAg",
      "date": "2026-12-04",
      "text": "Jeruk makan jeruk😂😂😂",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 3,
      "id": "a57f74110657aa53",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1e443a7f06ce655b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyyfjQHxyAaEd6nXvl4AaABAg",
      "date": "2026-12-04",
      "text": "Jgn hanya pinjol tetapi renternir2 yg menyebar dimasyarakat..dan kredit2 motor/mobil, bahkan kredit rumah pun bunganya menyiksa rakyat yg seperti renternir terlalu banyak mengambil keuntungan perlu di atasi lagi karena mencekik ekonomi rakyat",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 19,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "4c2cfe6814480147",
      "eventId": "auto-6da9d9b5e71beee2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzVg_xqgI8OxsFBj7R4AaABAg",
      "date": "2026-12-04",
      "text": "Lintah udara😂",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 0,
      "id": "72185c95b545fc39",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-47afdc4323b9ed99",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyqeShWeZR4L5w1u5F4AaABAg",
      "date": "2026-12-04",
      "text": "Maju terus cak Imin  mantap",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 0,
      "id": "34f6b6f811d8c08c",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c3f7c02cd58356eb",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxqTtOQL4vHYofk1BB4AaABAg",
      "date": "2026-12-04",
      "text": "Mantaaaapp Pak presiden... Menyala terus..",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 14,
      "id": "355ab766b694913a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cf6bbc78ce65adb5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxCQyXsOwr2iwe_5894AaABAg",
      "date": "2026-12-04",
      "text": "Mantaap pak prabowo❤❤❤👍👍👍 hapuskan rentenir on line hihihihi",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 72,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "d3fca9f5b0e974de",
      "eventId": "auto-c853288b21394eab",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwf3cWF7mAX6_43fYt4AaABAg",
      "date": "2026-12-04",
      "text": "Mau bang, untuk berobat orang tua:), udah di subscribe",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 1,
      "id": "350958cc6eaa4d04",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7ba76a81d5fe4d6a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxv0o7kdsXpXg97NmF4AaABAg",
      "date": "2026-12-04",
      "text": "Mau dong kak untuk jajan sepatu anak",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 0,
      "id": "f827551a9a0895cf",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d7294916ad7763b0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwu6ih-sluQWx3bcJt4AaABAg",
      "date": "2026-12-04",
      "text": "Mau kak buat bayar kontrakan. Bismillah semoga ada rejekinya",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 0,
      "id": "a66c34503f8d0a4d",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f0eec1e798d36cab",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzVtsfZ7Qe3ZVUthXh4AaABAg",
      "date": "2026-12-04",
      "text": "Mau saldo dana gratis seperti 10 Nama Pemenang di video?\r\nBales pin komentar ini, kasih tau kebutuhan untuk apa👇\r\n\r\nALTERNATIF PINJOL :\r\n\r\n- Daftar doang, Dapat Rp310.000 : https://s.id/7lZka\r\n- Daftar doang, Dapat Rp680.000 : https://s.id/nDefh",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 72,
      "id": "8926677434d561a4",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a2c6befd9f888363",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxUfujuDybLhfX7bIZ4AaABAg",
      "date": "2026-12-04",
      "text": "OMON OMON",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 1,
      "id": "f2b300fcfd31be3a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e71ce08d2e1dd11e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwbsmbWsrXNs-5ME-x4AaABAg",
      "date": "2026-12-04",
      "text": "SELESAIKAN JUGA SEMUA TAGIHAN KRIDIT YG MACETNYA PAK, SEBELUM DI TUTUP, KARNA KAMI TAKUT NANTI DITUNTUT DIAKHIRAT,OLEH RENTENIR , KAMI BUKAN NGAK MAU BAYAR TAPI KAMI MASIH BUTUH WAKTU UTK DAPAT MEMBAYAR NY😢😢",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 8,
      "id": "61d684b60ae6d213",
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 1.5,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4e9e85aba6f75d7c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwQKUmm3CqQXzeDpnd4AaABAg",
      "date": "2026-12-04",
      "text": "Sama judol pak mohon di hapus yg sangat meresahkan dan menyengsarakan generasi penerus bangsa Indonesia",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 73,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "617c66b3a0a02794",
      "eventId": "auto-8559001cf322c22c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxFHtHwUI-cL8HJDpt4AaABAg",
      "date": "2026-12-04",
      "text": "Saya butuh dana bang , buat nambahin bayar kontrakan",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 0,
      "id": "3845eacfe5692434",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-eeb51a4d86d1dcad",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwByCviyt-jxE8DMax4AaABAg",
      "date": "2026-12-04",
      "text": "Sepertinya sistem SDH dibuat untuk merusak rakyat,menghancurkan rkyat, agar rakyat mudah marah dan terjadi huru hara. \nPejabat Mentri...baru tergerak jika diperintah presiden. \n........\nBravo Prabowo...\n Brantas tegas pinjol yg tersistem ini.",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 58,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "6052344b844254db",
      "eventId": "auto-b79a09bfea7a3f2f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw8ls9Y1P2vLj1u_3x4AaABAg",
      "date": "2026-12-04",
      "text": "Smoga gua dpt",
      "url": "https://www.youtube.com/watch?v=9tK2HGLP1VM",
      "engagement": 1,
      "id": "272704eb2c72e533",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7215afd1379c2e13",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "ZRvDZXfIqkY",
      "date": "2026-12-04",
      "text": "TANPA SLIK OJK?! PINJOL MUDAH CAIR KE DANA 2026 - PINJOL DATA BUSUK CAIR",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 28648,
      "id": "4eb6004f1385ce0c",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-de8e845f92e1b3a8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz4HoE4gkcwONQdU4B4AaABAg",
      "date": "2026-12-04",
      "text": "Terima kasih bapak , benar pak jangan biarkan pinjol hidup di indonesia karena kebanyakan Pemodal nya hidup diluar negeri .",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 44,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "e1df83929ba35d7d",
      "eventId": "auto-0564e3a1d2c9fcf6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwIyuVG7n2_ZQIST-p4AaABAg",
      "date": "2026-12-04",
      "text": "Terima kasih pinjol dihapus tp mohon utk diberikan solusi pengganti utk masyarakat yg butuh dana darurat",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 7,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.65,
        "lexiconRisk": 50.0
      },
      "id": "23d80804feefcd2c",
      "eventId": "auto-9eca248bbefefb22",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw-ECXfyiAYW0A0_m94AaABAg",
      "date": "2026-12-04",
      "text": "Trimaksh pak prabowo.. Mngkin slama ini emang rakyat di dsuruh miskin sama pemerintahan dulu selama 10th",
      "url": "https://www.youtube.com/watch?v=wEKg6xqxeXs",
      "engagement": 31,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "a136ccc3c5fc5c9f",
      "eventId": "auto-a4787da85c8ffb8a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzJwWdrVYkDb3HKTz14AaABAg",
      "date": "2026-12-04",
      "text": "Tutorial yang sangat bermanfaat,pas buat kita yang serba BU, semangat terus kasih info bermanfaat bang🙏",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 0,
      "id": "3aadf2d2ad8fc108",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-be718d3883f7267e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugyhgjwm1DaLQ9c3f1d4AaABAg",
      "date": "2026-12-04",
      "text": "semoga saya bisa dapet soalnya ga prnh prcaya tentang give away",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 0,
      "id": "d534a7dcc4a68c5d",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-59201d582b1a6ee4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwg1Rnzfk46dBUmwqR4AaABAg",
      "date": "2026-12-05",
      "text": "9 dari 10 iklan di medsos diisi oleh pinjol.  Kurang gercep sih pemerintah soal pinjol ini, memang harus ditertibkan",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 59,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "aae00e28c1ce37b7",
      "eventId": "auto-9f4af4d079714481",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy97eCmk2l2HRf9-Q94AaABAg",
      "date": "2026-12-05",
      "text": "Ada alumni UI yang nawarkan jual ginjal utk lunasi pinjol",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 6,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "f0f5ac9986d27223",
      "eventId": "auto-ba451192c64326a5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxMZsmWe7GBMHfiOzp4AaABAg",
      "date": "2026-12-05",
      "text": "Aku setuju agar gak ada lagi kasus gonta ganti gali lubang tutup lubang dan permasalahan keluarga pekara judi",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 123,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "861e481be79c43b9",
      "eventId": "auto-e01908d9e90310c7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "WWuKyGTmNT0",
      "date": "2026-12-05",
      "text": "Baru Rilis Data Busuk Cair ?! Pinjol Mudah Cair 2026 ke DANA - Pinjaman Online Langsung Cair",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 21204,
      "id": "6d02346c0575b4d1",
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d63a42dce6761c5c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxBL0njfWWDmLffNVN4AaABAg",
      "date": "2026-12-05",
      "text": "Bismilah buat makan di kontrkan udh ga punya uang sama sekali",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 0,
      "id": "437b621e195ed281",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4d1485a3b703df3d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxGAEYTjLusMu9Us414AaABAg",
      "date": "2026-12-05",
      "text": "Bismillah\nBuat bayar listrik bng... Sudah lewat 1 bulan",
      "url": "https://www.youtube.com/watch?v=gvqHlAp3Zfs",
      "engagement": 0,
      "id": "9133b1648cdb8065",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-bff3932c99ce63e1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy62iWV37dnqVXanph4AaABAg",
      "date": "2026-12-05",
      "text": "Bismillah buat makan bang, 2minggu lgi sepi kerjaan",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 0,
      "id": "aad8fd639ddbd418",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c6486d40bb2ccefb",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzREAV6aoM1ipRUbZV4AaABAg",
      "date": "2026-12-05",
      "text": "Bismillah ya Allah semoga dapet rejeki disini buat beobat jalan kanker anak saya 🙂",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 1,
      "id": "b3734d63c0f97d4e",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-906b9b19261af104",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx0JMNPMzozZJD35LN4AaABAg",
      "date": "2026-12-05",
      "text": "Bismillah,,semoga abangnya dilapangkan rejekinya dan selalu diberkahi amiin",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 1,
      "id": "3a48379fc9156f46",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c9066531e8d36096",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyE4poGZtglVU5NVLV4AaABAg",
      "date": "2026-12-05",
      "text": "Bismillahirrahmanirrahim buat beli pempers anak lagi nganggur blum ada panggilan kerja udah 4bln 🥹😇",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 2,
      "id": "f587c23e620cf51c",
      "sentiment": {
        "risk": 59.8,
        "label": "mixed",
        "negativeWeight": 1.4,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-486e6c543980b7d9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw6ngztSKDvnkiDT954AaABAg",
      "date": "2026-12-05",
      "text": "Bismillahirrahmanirrahim semoga berkah rejeki buat beli bensin",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 1,
      "id": "ab1795edb1477257",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-92fe6234db23602c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwR59Pod7yIxcFj1fl4AaABAg",
      "date": "2026-12-05",
      "text": "Boleh bg buat beli susu anak dirumah😊",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 0,
      "id": "52107c52c7f41fba",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5e8f0d3b81bf759c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzyGECqcxyB4sKuRFl4AaABAg",
      "date": "2026-12-05",
      "text": "Buat ongkos pulang dari surabaya ke magelang",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 0,
      "id": "a1be0dde469fc9d0",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-74a01187d7977434",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzHP9EbupMnSQlpCV94AaABAg",
      "date": "2026-12-05",
      "text": "Bubarkan pinjol. Utamakan koperasi simpan pinjam.",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 0,
      "id": "d02c95dce34e1a1d",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-18939a2cad3fe476",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "uVdorOTlR04",
      "date": "2026-12-05",
      "text": "Cara Pinjam Uang di Dana | Cara Pinjam Dana Cicil di Dana",
      "url": "https://www.youtube.com/watch?v=uVdorOTlR04",
      "engagement": 21052,
      "id": "4c3e0639476133c2",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c810e703b313ced1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "mKYL0CqtVJQ",
      "date": "2026-12-05",
      "text": "DPR Minta Semua Pinjol Legal Ditutup #pinjol",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 129113,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 46.5
      },
      "id": "aedd3dbcdcba1e43",
      "eventId": "auto-489b8fbb9d07b7df",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugzms1J3Kgf_dIsk5sB4AaABAg",
      "date": "2026-12-05",
      "text": "Ditutup saja sangat setuju👍👍👍",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 7,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "a0a8fcf0b60ebb87",
      "eventId": "auto-8d8995e765ebf853",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "drMP8XJSCos",
      "date": "2026-12-05",
      "text": "Gaji 2 Juta, Utang Pinjol 200 Juta. Tiap Malam Dia Menulis 1 Kalimat Ini",
      "url": "https://www.youtube.com/watch?v=drMP8XJSCos",
      "engagement": 294289,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 57.0
      },
      "id": "869d50d3c6780256",
      "eventId": "auto-a9119165c3fbe857",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxvJpEbCR2WtkaeDxd4AaABAg",
      "date": "2026-12-05",
      "text": "Gegara pinjol, karir hancur Krn di teror di kantor. Ada itikad baik tapi karena diteror sampe bikin malu, akhirnya malas bayar.",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 27,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.95,
        "lexiconRisk": 87.1
      },
      "id": "abb156babdae7f19",
      "eventId": "auto-77af91dc424f49ad",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzzOTgsmWMI2tsXCRZ4AaABAg",
      "date": "2026-12-05",
      "text": "Gw jadiin pinjol ini bahasan skripsi gw, bahas benar ga fenomena gali tutup lobangnya ini. gw downloadin semua buat jadi ngumpulin data. Sumpah parah banget, 70% pinjol di playstore hampir pakai skema tadpole (cicilan pertama udah hampir 80% dari jumlah total pinjaman, itu bahkan cuma rentang 10 - 15 hari dari tanggal pinjaman), bahkan ada yang ga masuk akal pinjaman 180 hari tapi udah harus lunasin 99% nya di dua bulan, terakhir cuma bayar 10rb. Kan gila skema begini. Belum lagi ada yang terang²an kasih informasi palsu kayak jumlah persentase bunga padahal kalau dihitung manual benar² tidak sesuai. Intinya seburuk itu memang bisnis pinjol ini",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 6,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.95,
        "lexiconRisk": 44.4
      },
      "id": "c7925461c9c577c3",
      "eventId": "pindar-tadpole-practice-2026-07",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxcRqdRrbiRptsqIZl4AaABAg",
      "date": "2026-12-05",
      "text": "Hadir bangg, penonton setia.. semoga ada rezeki nya buat ongkos berangkat kerja.",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 3,
      "id": "51a571f02eba3b03",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-658072632d3f5304",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz-k-k_ew3D0deVSeB4AaABAg",
      "date": "2026-12-05",
      "text": "Kalau rakyat sejahtera tdk akan pinjol......",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 0,
      "id": "db2fe0cd4981603c",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2c91ba168d383de0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw2Vco_fEgxU1SwVix4AaABAg",
      "date": "2026-12-05",
      "text": "Kasih rakyat ekonomi yang baik Pak",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 0,
      "id": "224e1920183856d8",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9cc1e173f98733f2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzUbz0J2v8vLjGB02V4AaABAg",
      "date": "2026-12-05",
      "text": "Kasih solusi rakyat pak, rakyat pinjam di bank kur tidak dikasih, yang ada non kur bunganya tinggi komersil...",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 1,
      "id": "23f1c152f9c709c3",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-30a904933d0e0d1b",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw19ixw4Y2GugS3oNl4AaABAg",
      "date": "2026-12-05",
      "text": "Kenapa tidak ada demon besar, ya ada pinjol 😂",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 5,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 50.0
      },
      "id": "134534c21be92274",
      "eventId": "auto-94d7a92ff706597d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxploOGbqrfEQM_Q7d4AaABAg",
      "date": "2026-12-05",
      "text": "Klau SDH pinjol dan narkoba di brantas kami yakin Indonesia akn damai dan makmur karna dampak hal ygdua ini sgt berbahaya pk presiden ,kami menyampekan sgt merasakan dampak di masyarakat hingga terjadi kejahatan,prestasi dll",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 1,
      "id": "5e9c56863c8ee2f4",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-498aa656624f5718",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxWPGWpoBicmXX0Slt4AaABAg",
      "date": "2026-12-05",
      "text": "Klo merunut gw pinjol bukan masalah utamanya, malah di kondisi tertentu pinjol bisa membantu. Menurut gw permasalahan yg perlu lebih di kaji itu \"alasan mereka melakukan pinjaman?\". Hutan karena pengeluaran kebutuhan dasar lebih tinggi dr pendapatan? Kurangnya pemahaman penduduk akan kemampuan daya beli? Atau perilaku memprioritaskan gengsi diatas kondisinya?. Mungkin hal itu yg perlu  diutamakan lewat perbaikan ekonomi, edukasi management keuangan, dan edukasi untuk menurunkan gengsi di skala prioritas dalam menggunakan uang (karena banyak temen gw yg pinjol cuma buat beli iphone, seri lama lg. Kaya bro, beli HP biasa aj knp harus iphone seri lama gitu yg ga lama lg peformanya sudah turun terlalu jauh dan harus ganti hp lg dalam waktu dekat)",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 7,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.85,
        "lexiconRisk": 33.9
      },
      "id": "93642ab584330ddb",
      "eventId": "auto-1028d61d1a3cc3cb",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzDxaGFJ1_FPuwDV-p4AaABAg",
      "date": "2026-12-05",
      "text": "Mau bang buat bantai kakek zeus",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 1,
      "id": "8a05f94eab302e6a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-12addc3f3dd74fa0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwLIJxSBMv1UsbxLVZ4AaABAg",
      "date": "2026-12-05",
      "text": "Mau ngutang semangat. Saat bayar ngaku di intimidasi. Ini mental miskin.",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 22,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 74.5
      },
      "id": "0642e4b9137d75db",
      "eventId": "auto-639c20ec84ce39d9",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzLehWbuO6T54Fzv1p4AaABAg",
      "date": "2026-12-05",
      "text": "Moga dapat bwt susu si kembar..\nSemoga berkah bang",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 0,
      "id": "873aaa104e61b946",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3096299debbbd3e2",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwzpYgDndmBc4C7vRV4AaABAg",
      "date": "2026-12-05",
      "text": "Mudah mudahan saya dapet rezekinya amin",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 0,
      "id": "f931670a0066e35e",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6c440fd5c69437d5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxGlWc8WUB4HR_hGUN4AaABAg",
      "date": "2026-12-05",
      "text": "Negara 60% amburadul",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 7,
      "id": "81922e73c0c3acdf",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-8361bb34c54a2b44",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzouAincEDmZyp_x3B4AaABAg",
      "date": "2026-12-05",
      "text": "Negara harus berani membubar kan PINJOL dan JUDOL.\n\nINSYAALLAH Indonesia Sejahtera.",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 13,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "37344478b8cf9ddd",
      "eventId": "auto-8c6639c0be94d0e1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx5TkMkDK96d-bp9Vl4AaABAg",
      "date": "2026-12-05",
      "text": "PINJOL bubarkan saja bikin rakyat sengsara terjerat utang tidak sepengatuan istri maupun suami tau tau punya utang PINJOL",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 7,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.95,
        "lexiconRisk": 71.0
      },
      "id": "9d8823dccc9f238e",
      "eventId": "auto-d6c9c76550edc6c0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxn1tgjWI7qKEpURlN4AaABAg",
      "date": "2026-12-05",
      "text": "Pinjol emang bukan solusi, tapi solusi terkadang butuh pinjol, itu harus dipikirin juga pak. \nIni rakyat banyak menjerit, perbaikin dulu aja pendapatannya, yakin dah mereka gak mau ngutang. Itu banyak yg menghutang tanda tanda mereka kekurangan uang dengan biaya hidup sekarang yg Mungkin lebih tinggi",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 10,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.85,
        "lexiconRisk": 64.0
      },
      "id": "439dac68f7e39b0d",
      "eventId": "auto-c55b18055db30bf7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxT1ITfJI12leIYFER4AaABAg",
      "date": "2026-12-05",
      "text": "Pinjol itu satu hal tapi judol wajib di musnahkam",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 6,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "6f3fb068fabe4a9d",
      "eventId": "auto-f5c07c564f3f79ff",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyBFgHpyTsAorTdgiZ4AaABAg",
      "date": "2026-12-05",
      "text": "Pinjol n Judol ditutup ...wajib",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 83,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "559fb4f464f17538",
      "eventId": "auto-62c9d8e8ba09813f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwsX3bMG52JIWVFtHR4AaABAg",
      "date": "2026-12-05",
      "text": "Pinjol yg juga berkontribusi menjamurnya judol.. banyak korbannya menderita double...",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 7,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 61.9
      },
      "id": "03f693f770134778",
      "eventId": "auto-2cfb010a0b15787e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzwIkhDg_VWWfAswT94AaABAg",
      "date": "2026-12-05",
      "text": "Sangat mendukung memberantas semua pinjol di negara ini yang sangat mencekik rakyat lemah.🎉🎉🎉",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 4,
      "id": "b26badf3d56e1f01",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-540f49da6145f547",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgweGCCPRWUvddq5x714AaABAg",
      "date": "2026-12-05",
      "text": "Saya juga mohon tutup PINJOL...... bunganya nyekek, nagihnya teror .... mohon banyak orang lagi kesulitan terjebak pinjol !!!!",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 13,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.95,
        "lexiconRisk": 67.5
      },
      "id": "07de6611f5361952",
      "eventId": "auto-bce6d690eaa88a5d",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyEfnDhBpji_CAvZiR4AaABAg",
      "date": "2026-12-05",
      "text": "Saya mohon dg sangaaat، Tutup Pinjol ini.",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 19,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "c892a43f582b4c3d",
      "eventId": "auto-57c8741d850fd80c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxx-acBW4rQ4tcFx054AaABAg",
      "date": "2026-12-05",
      "text": "Sebenarnya kalo ke adaan darurat pinjol selusi nya , ya gitu banyak pinjam mudah banyak merka utang , kalo gua pinjol kalo kepepet misa nya gak ada duit belum gajian atau mendadak orang tua sakit bisa mkae itu , kalo ke adaan biasa aja gak berani ambil",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 4,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.75,
        "lexiconRisk": 57.0
      },
      "id": "d067a2e7b78d0a9d",
      "eventId": "auto-3495cc2360e55a30",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyNmEWUAjauW4XZzYp4AaABAg",
      "date": "2026-12-05",
      "text": "Setuju pinjol dan payleter bubarkan saja,bunganya sangat mencekik",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 31,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "bc5a4dfda8682994",
      "eventId": "auto-5a1b509f64d602fb",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyYzQr9CxLZWHZ7UoZ4AaABAg",
      "date": "2026-12-05",
      "text": "Setuju, bubarkan saja transaksi Riba, paylater, pinjam pinjam itu.",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 9,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "97c474907a2448fe",
      "eventId": "auto-d168f47d4f93b0c8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyIaQY2FMBtV9b5ahZ4AaABAg",
      "date": "2026-12-05",
      "text": "Setuju, pinjol legal / ilegal di tutup permanen, program rusak ajari orang gali lubang tutup lubang, ngajari orang males kerja",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 7,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 60.5
      },
      "id": "23f7dfdb0ec464b3",
      "eventId": "auto-b6df6593663943b8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxPdztDvdu08PeGUpR4AaABAg",
      "date": "2026-12-05",
      "text": "Setuju, tapi perlu juga bank menentukan syarat pinjaman yang mudah.",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 17,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.75,
        "lexiconRisk": 44.4
      },
      "id": "50d269eb119f4a65",
      "eventId": "auto-a01c210bf770ad4a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwU_dFf5CQR21--_j14AaABAg",
      "date": "2026-12-05",
      "text": "Sudahlah bebaskan sajalah hutangnya para nasabah pinjol. Mereka yang terjebak pinjol adalah rakyat miskin. Toh masih jauh lebih besar uang yang dikorupsi para koruptor.",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 11,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 64.0
      },
      "id": "76eab7c4ba2a2c97",
      "eventId": "auto-bf82ebd37c60296d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "tBkTtbx_I2M",
      "date": "2026-12-05",
      "text": "TUTUP SAJA PINJOL?! Ultimatum Keras Ekonom: 3 Tahun Gagal Berubah, BUBARKAN! | Wijayanto Samirin",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 38232,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "dc6762d879fea86b",
      "eventId": "auto-7c887f9fec2156c1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw_KWFnh9Swpb_ovtZ4AaABAg",
      "date": "2026-12-05",
      "text": "Untuk bayar SPP anak saya bang udh 2 bulan blm bayar suami blm dpt kerja 😭",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 2,
      "id": "2a1dce405a41793a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-fc434d53954e6e7c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzIfLXpM52kn8yVJNx4AaABAg",
      "date": "2026-12-05",
      "text": "Wowo mah gk ngerti dan gk peduli jerat keuangan yg ngerusak rakyat seperti pinjol yg dia pikir ya koperasi merah putih dan mbg harus terlihat seperti sukses bantu rakyat,biar jadi bahan kampanye di pilpres 2029🤡",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 5,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "812270a98add67a9",
      "eventId": "auto-ac1a60e0fcc303f7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgykXFfWGXGRvY7u0bJ4AaABAg",
      "date": "2026-12-05",
      "text": "ada yang belum kebagian dana ?\r\nsilahkan balas pin komentar ini mau buat apa\r\ndan join ke tele buat info lebih cepat \r\nsemua link download apk juga ada disini \r\nhttps://t.me/+yAYEglhlFX5jNGE1",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 51,
      "id": "64ea6579295a2cf5",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c1dea6510bc4aea4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxB0d2gadk4ppFwfgF4AaABAg",
      "date": "2026-12-05",
      "text": "fintech ini cmn ngundang masalah \nmending larang aja buat apaan ga kontribusi ke ekonomi kok \nmereka itu pemburu rente \npemburu rente harus di hajar \n\nkasih insentif untuk pengusaha yg produksi  menghasilkan barang",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 4,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "0d53d1383f9358e9",
      "eventId": "auto-40e07d212587e742",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwe5WWTSeD14fY6fn54AaABAg",
      "date": "2026-12-05",
      "text": "gathel gak onok nyatane",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 2,
      "id": "401bb5d150801e6c",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9416ac0bb981c807",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx9d480vxJOJMEKBY54AaABAg",
      "date": "2026-12-05",
      "text": "iklan pinjol di hp sangat masive, dan sangat merusak moral,mebuat yang miskin semakin miskin.",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 11,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "438358723bb4c51a",
      "eventId": "auto-5bd64ad273b91081",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzVNGxkpFoR-qeprBJ4AaABAg",
      "date": "2026-12-05",
      "text": "keren bangg konsisten teruss",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 3,
      "id": "eb89ce2e1b97e985",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ce62352f312300ca",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxQSfyGIwa7Xy0ZgRB4AaABAg",
      "date": "2026-12-05",
      "text": "ojk wajib dibubarkan terus dipriksa semua pimpinan dan karyawannya",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 37,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "6371744d3718f2a1",
      "eventId": "auto-ffb4131a0ae33bbf",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy56V2McKlv2a_hq_94AaABAg",
      "date": "2026-12-05",
      "text": "👍👍👍",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.6,
        "lexiconRisk": 50.0
      },
      "id": "f99fef4e160704be",
      "eventId": "auto-e3b0c44298fc1c14",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgypwVdkfIhnaSKU3s94AaABAg",
      "date": "2026-12-06",
      "text": "\"Berani berjuang itu hebat\"\nSetidaknya ada sudah bersuara pak 🎉🎉🎉",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 1,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "c06dfa7aae9ae651",
      "eventId": "auto-0f799afc5e4cf33c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwITWV3BPryVlwy_C54AaABAg",
      "date": "2026-12-06",
      "text": "1 bln sblm galbay untung saya sudah dpt ilmu ini..jd selamat dr teroran dan tidak pernah isi pulsa orang lain kecuali no xl sendiri sudah tidak aktif",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 21,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.75,
        "lexiconRisk": 82.2
      },
      "id": "d1774a632154df0c",
      "eventId": "auto-87637f9cb3afc5d1",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "jIDLhlmXp6w",
      "date": "2026-12-06",
      "text": "2027!! JANGAN SEMBARANGAN GALBAY SHOPEE PAYLATER &amp; SPINJAM!",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 90514,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 64.7
      },
      "id": "c68539d1092e5717",
      "eventId": "auto-e2e606f7c88ca126",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz2KD02o8YPV3sSdY54AaABAg",
      "date": "2026-12-06",
      "text": "Ada yg bisa menerangkan, bahwa pemilik no. HP yg diminta balikin yang itu adalah juga pemilik no rekening yg katanya salah kirim? Ada jual-beli data itu?",
      "url": "https://www.youtube.com/watch?v=iWrlo41vDK4",
      "engagement": 59,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "a519cd5ea214cce4",
      "eventId": "auto-b401e91f0d6cadfa",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwgfCO5sLlSCcyjYSZ4AaABAg",
      "date": "2026-12-06",
      "text": "Aplikasinya download dimana bg",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 3,
      "id": "6bf710114f4bbda8",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1a7c2a8ed88ff632",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgywTDg8sL0W7i-aEox4AaABAg",
      "date": "2026-12-06",
      "text": "Aseli butuh banget om baru awal bulan buat beli kebutuhan hidup😢",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 3,
      "id": "6ab971085587ba67",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cb4ca4bf86cf2d49",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxysEcEjl3FP9zSK3B4AaABAg",
      "date": "2026-12-06",
      "text": "Bang ga ada lgi di WA blast apa akan ada kunjungan gaa yahh ke rumah bang \nKemarin2 sering WA blast skrng udah reda aman ga bang bkln kunjungan ga yahh",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 11,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.7,
        "lexiconRisk": 44.4
      },
      "id": "c7672b5a88092b29",
      "eventId": "auto-57e38ce805e82f00",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxXDv10PhzgitA80RN4AaABAg",
      "date": "2026-12-06",
      "text": "Bang kok gua gak DA limit nyah Harus isi saldo dulu kenapa ya",
      "url": "https://www.youtube.com/watch?v=uVdorOTlR04",
      "engagement": 6,
      "id": "73466eb7a786f904",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-18014e4055553b59",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy_SsFbz6p5ju505R14AaABAg",
      "date": "2026-12-06",
      "text": "Bang saya belum bang, saya buat beli paket internet bang",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 0,
      "id": "5ecf38f2a8ee9826",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f0577b791b65e695",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx2wqbmCVmxWbyBGFR4AaABAg",
      "date": "2026-12-06",
      "text": "Beli alat poles bang",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 1,
      "id": "83a09a01eda84b17",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7947e19a15d00fc6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwne1u7AJR9YASSJN14AaABAg",
      "date": "2026-12-06",
      "text": "Bismillahirrahmanirrahim semoga dapet buat bapak yg lagi di rawat di rs😊",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 1,
      "id": "9a54647c9946400f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a0f6bc44a62b0677",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzgeaCDj4G1Hno1cRt4AaABAg",
      "date": "2026-12-06",
      "text": "Coba tanyakan kpd yg salah kirim dan atau yg mendesak agar segera transfer balik, bgmn bisa tahu pemilik no. HP salah transfer juga adalah pemilik rekening yg katanya 'disalah transfer', padahal tdk  kenal.",
      "url": "https://www.youtube.com/watch?v=iWrlo41vDK4",
      "engagement": 3,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "75e9f555e88543f8",
      "eventId": "auto-49f3dca5e6702d5c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxpKuTj0cB1xu5cCdJ4AaABAg",
      "date": "2026-12-06",
      "text": "Dri dulu kepengen bgt buka usaha sendiri bismillah",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 0,
      "id": "65228c7e15988ab4",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cc78632f64aa3372",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugyx8YNGJjvB-pZpRGZ4AaABAg",
      "date": "2026-12-06",
      "text": "Hadir bang blm kebagian dana kaget nya",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 3,
      "id": "fedcb2f373f59a8f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-efb108606c73ec5e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxiMWJCQ3ZT9R_lO714AaABAg",
      "date": "2026-12-06",
      "text": "Hadir bang mau dana buat beli minyak",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 3,
      "id": "a0f24dc16c298750",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7542257579055849",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxOFQz2VEjTR92loeh4AaABAg",
      "date": "2026-12-06",
      "text": "Hallo bang",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 1,
      "id": "76106ba81ceb02eb",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4344ac405c4319d7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxTHx8_2UruFwDxvwx4AaABAg",
      "date": "2026-12-06",
      "text": "Hari minggu apa bisa om?",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 3,
      "id": "d1f6f7c43f384ee6",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-26aa74188746f40e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz8CO7CYAeZ7DfHwXt4AaABAg",
      "date": "2026-12-06",
      "text": "Kenapa ya data data kita malah bocor .diapke sembarang orang😢",
      "url": "https://www.youtube.com/watch?v=iWrlo41vDK4",
      "engagement": 420,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 64.0
      },
      "id": "16e497b52b82bccd",
      "eventId": "auto-2b0c72b5d611ec74",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw2AhkU7Ow1IWkaCGR4AaABAg",
      "date": "2026-12-06",
      "text": "Knp tdk bisa muncul",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 0,
      "id": "920520673e13dbdd",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c57daf1519cbe131",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxz-Wh-JZExDcTiENR4AaABAg",
      "date": "2026-12-06",
      "text": "Ko pas mau mausin Qris nyh.harus isi saldo dulu y",
      "url": "https://www.youtube.com/watch?v=uVdorOTlR04",
      "engagement": 2,
      "id": "bd9e0e3db9264538",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2b029b5cc830abdc",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyZpUcL3hepninOWvp4AaABAg",
      "date": "2026-12-06",
      "text": "Makasih kak tutor nya☺️",
      "url": "https://www.youtube.com/watch?v=uVdorOTlR04",
      "engagement": 1,
      "id": "fc8c91f2eb82d95d",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f20df522df94a0a6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxLCUdPxaFFNIv1B894AaABAg",
      "date": "2026-12-06",
      "text": "Mau saldo dana gratis seperti 10 Nama Pemenang di video?\r\nBales pin komentar ini, kasih tau kebutuhan untuk apa👇",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 67,
      "id": "f42b68c2150ba89a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a2c6befd9f888363",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwUkT6Xy2Sm9Eqzut54AaABAg",
      "date": "2026-12-06",
      "text": "Nyoba kirain ACC ternyata ditolak😂",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 1,
      "id": "0e9f7021560cc24a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c0e9e4b598523b66",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzeZly8ZjS_3S-AJUZ4AaABAg",
      "date": "2026-12-06",
      "text": "Pertanyaan gw keknya harus pake verif wajah ga si",
      "url": "https://www.youtube.com/watch?v=FPhFtdD2lbE",
      "engagement": 1,
      "id": "4fa6701f754eeb76",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-540f8f32bf3bfa40",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw6ZQiJGirZqNYvozZ4AaABAg",
      "date": "2026-12-06",
      "text": "Punya saya tetap di tolak bang pake aplikasi itu",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 0,
      "id": "2345adae3021b567",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c10c75c5e0fc513f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzjJvqyUO-yU8SV2_F4AaABAg",
      "date": "2026-12-06",
      "text": "Rakyat mah akan melakukan apapun demi kebutuhan dan keinginan.",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 0,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 50.0
      },
      "id": "3c8ca58c5211f25b",
      "eventId": "auto-ca8349e2bb3c6310",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzdSaGuzmK9pWBejKB4AaABAg",
      "date": "2026-12-06",
      "text": "Scripting.. pernah melakukannya dan benar terjadi apa yg aku tulis",
      "url": "https://www.youtube.com/watch?v=drMP8XJSCos",
      "engagement": 253,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 50.0
      },
      "id": "9d372c6817fad2c9",
      "eventId": "auto-953d33c5b94a7778",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzkxyZXpdmGSqByy-t4AaABAg",
      "date": "2026-12-06",
      "text": "Selalu di tolak KA pdhl GK pernah minjem",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 0,
      "id": "092af2586f70cc40",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3e1775d40be224af",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugzm8XL_XXj40jLkxj94AaABAg",
      "date": "2026-12-06",
      "text": "Semangat ngontennya bang",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 1,
      "id": "219aa3417267d57f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-91551005305c4ad5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxcVAsEkVuDctvxAst4AaABAg",
      "date": "2026-12-06",
      "text": "Setuju aja, tapi apa alternatif nya? Saya sebagai masyarakat yang kerjaannya mengandalkan harian pendapatan nggak nentu, kalau darurat kadang pusing cari pinjaman.\nTolong lah",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 2,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.8,
        "lexiconRisk": 44.4
      },
      "id": "01daa16aa4da5db4",
      "eventId": "auto-a75bb4db4d211fe0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxoqVDSzmKre7zS2eN4AaABAg",
      "date": "2026-12-06",
      "text": "Setuju, karena rakyat tidak salah....\nPentingkan kepentingan rakyat,  jangan rakyat di paksa...",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 3,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "cfc1cd95a89d1c8a",
      "eventId": "auto-bdf4616776e6868c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw1kRwU4On1X0Fx2fR4AaABAg",
      "date": "2026-12-06",
      "text": "Sukses ya bang channelnya",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 3,
      "id": "92b6aff6c8837ff4",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ef394578a2cd44e8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgysVJbwjN-hwWuRZcZ4AaABAg",
      "date": "2026-12-06",
      "text": "Tetep ja klu blacklis ojk ditolak bos",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 0,
      "id": "5366326b207f222d",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-aa32b48d546d3db1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyCHI8-JmF--kdFH2t4AaABAg",
      "date": "2026-12-06",
      "text": "Yg lintah darat itu pejabat & yg disenayan..",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 1,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "4aeefc69e901a458",
      "eventId": "auto-56c0b47d50705bba",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzOiNFCdWUw8fgKnI14AaABAg",
      "date": "2026-12-06",
      "text": "bismillah untuk bayar kosan",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 0,
      "id": "2a1b549f34cd9889",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-da3ba51e5a4cd37a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgypUqAcJ78KVgkKPxN4AaABAg",
      "date": "2026-12-06",
      "text": "hadir mase..",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 3,
      "id": "aeed4b90737c989e",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1ecaaeebec2d0ca4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzkV2ZaG0qvKYogjQZ4AaABAg",
      "date": "2026-12-06",
      "text": "malam bang,buat beli token bang",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 1,
      "id": "63b8616eb370cc78",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b005d7c79e7222f5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwbStwPCflWSzKHVol4AaABAg",
      "date": "2026-12-06",
      "text": "setuju pak sekalian kpk cek oknum ojk pasti ada yg main legal smaa ilegal smaa aja bunga nya gila",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 3,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 60.5
      },
      "id": "15d8799a344a1656",
      "eventId": "auto-871d4e03803da464",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxfFH8sMPjsf6fSHiZ4AaABAg",
      "date": "2026-12-07",
      "text": "BPK pejabat.  Lebih baik pinjol nya di tutup aja mengyusah kan rakyat",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 2,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "bbbf9ce170245ef3",
      "eventId": "auto-264db7e9bae6e588",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy-L7aL0DwRmCcom_B4AaABAg",
      "date": "2026-12-07",
      "text": "Beneran gak data busuk cair",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 1,
      "id": "9f759a81e1a095c6",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3a1aed74c06271ab",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzOhupWkZ3GYDwpM0N4AaABAg",
      "date": "2026-12-07",
      "text": "Berhasil bang makasihh trik nya membantu banget pas lagi butuh uang",
      "url": "https://www.youtube.com/watch?v=uVdorOTlR04",
      "engagement": 2,
      "id": "558b76def6ffca26",
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-90a8d83d8cd5175d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgymFRiNazVHd9v2PNF4AaABAg",
      "date": "2026-12-07",
      "text": "Betul.. rakyat di daerah sudah makan dengan pinjol dan rentenir karena dagang sepi usaha lesu, tabungan sudah ludes..",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 2,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "32f2e5c396a189c4",
      "eventId": "auto-55f4de00b34839c8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyRylFdlKiwq4meaaZ4AaABAg",
      "date": "2026-12-07",
      "text": "Bismilah smoga dapet buat bayar sekolah",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 0,
      "id": "11a78256edf2ae51",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-719c7c8bd74176fc",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgweNgCIRMurpIeS7c54AaABAg",
      "date": "2026-12-07",
      "text": "Cerita ini bukan hanya ttg cara berfikir positif \nTapi juga semangat dia untuk membayar utang makanya Allah bukakan pintu rejeki untuk orang yg punya niat jujur ( ini dalam pandangan Islam )",
      "url": "https://www.youtube.com/watch?v=drMP8XJSCos",
      "engagement": 196,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 57.0
      },
      "id": "76f326fc78f344b4",
      "eventId": "auto-f057c7ff90f0d74f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxQaUM8EjRhXwIN5sN4AaABAg",
      "date": "2026-12-07",
      "text": "Ini versi cerpennya tapi di real life si laras (nama samaran) dgn utang menggunung itu hidupnya cuma ada 3 kemungkinan:\n1. Hidup hancur karena utang\n2. Suicide silence\n3. Dapat pertolongan Tuhan",
      "url": "https://www.youtube.com/watch?v=drMP8XJSCos",
      "engagement": 76,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 57.0
      },
      "id": "7a25951e520a43de",
      "eventId": "auto-83a7ef5e16a7913f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy2YZBiHs1W7sdhdJJ4AaABAg",
      "date": "2026-12-07",
      "text": "Intinya kita harus positif thinking dan mengupayakan dg sungguh2 apa tujuan dan niat kita.\nApa yg kita tulis,apa yg kita ucapkan itu semua doa.",
      "url": "https://www.youtube.com/watch?v=drMP8XJSCos",
      "engagement": 38,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 50.0
      },
      "id": "1ba24ac4c9158a93",
      "eventId": "auto-dafe312f4ad240d1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxbgUxMiy04zYlh3xF4AaABAg",
      "date": "2026-12-07",
      "text": "Judol n pinjol ....Sangat amat meresahkan sekali...semoga pinjol di bubar kan atau di tumpas...\nKarna sangat meresahkan ...",
      "url": "https://www.youtube.com/watch?v=iWrlo41vDK4",
      "engagement": 6,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "98f16861ff9f4a9d",
      "eventId": "auto-639e5c1b768c75da",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxVAcV_KsBa5pkDfX14AaABAg",
      "date": "2026-12-07",
      "text": "Kalau daerah Subang datang GX dc shope paylater s.pinjm",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 6,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 50.0
      },
      "id": "c6aa909426f36bd3",
      "eventId": "auto-a775c15a6622a9aa",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy0538QIQf3BE3MfJl4AaABAg",
      "date": "2026-12-07",
      "text": "Sama kaya aq ,  3 bln lalu, utang 250 jt, gaji cm 4,5 jt, utang pinjol sm kartu kredit numpuk,  baca baca do'a aja dr yt.sambil berharap ada ke ajaiban..3 bln kemudian..utangku belum lunas juga   tapi minimal tidak bertambah besar, dan berkurang setengahnya..ajaib belajar do'a dr yt..alhamdulillah, semoga utangku segera lunas  tuntas semuanya...aamiinn..",
      "url": "https://www.youtube.com/watch?v=drMP8XJSCos",
      "engagement": 51,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.7,
        "lexiconRisk": 57.0
      },
      "id": "aacab7779fd4c231",
      "eventId": "auto-24924fec27d90a78",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw4HD6nQ4bVZK6rzAJ4AaABAg",
      "date": "2026-12-07",
      "text": "Semoga berkah abangkuh",
      "url": "https://www.youtube.com/watch?v=9tK2HGLP1VM",
      "engagement": 0,
      "id": "f60ed7baa8ddd58b",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5ffe4218e36c0778",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "sWRxosXWO_I",
      "date": "2026-12-07",
      "text": "TANPA BI CECKING! PINJOL MUDAH CAIR KE DANA 2026 - PINJOL DATA PINJAMAN ONLINE LANGSUNG CAIR",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 19330,
      "id": "8300269d1009dc4e",
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f004b55e0c0ac1c4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxnR7UUGkGyA4dzVlx4AaABAg",
      "date": "2026-12-07",
      "text": "Terima kasih ya Allah,  presiden indo orang yg jujur dan perduli rakyat.....😢",
      "url": "https://www.youtube.com/watch?v=drMP8XJSCos",
      "engagement": 220,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "6df6638e8639d5d8",
      "eventId": "auto-76cf362869beddf3",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx3UrkVGIo7uUr9CPJ4AaABAg",
      "date": "2026-12-07",
      "text": "Ya mawu isi saldo juga",
      "url": "https://www.youtube.com/watch?v=uVdorOTlR04",
      "engagement": 1,
      "id": "d3f03b9950cddeb8",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c4639b1984085a4d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxZQSyiEiGuZWC6HzJ4AaABAg",
      "date": "2026-12-07",
      "text": "Yaallah semoga dapet..saya do'akan tambah lancar rezekinya dan tambah lancar usahanya",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 2,
      "id": "db3da4f035d606be",
      "sentiment": {
        "risk": 43.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0e17400ee2e235b1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyQkABv4-jP6bIeibl4AaABAg",
      "date": "2026-12-07",
      "text": "Yg wajib, niat bayar utang. \nNulis utang udah lunas, tapi g ada niatan bayar utang itu yg bikin orang lain susah.",
      "url": "https://www.youtube.com/watch?v=drMP8XJSCos",
      "engagement": 0,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 57.0
      },
      "id": "a2c624e8941d858d",
      "eventId": "auto-05366ba87ba95036",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxRl3WaXn1jzgDElrx4AaABAg",
      "date": "2026-12-07",
      "text": "banyak pinjol busuk yg katanya di bawah pengawasan OJK.. tapi kenyataannya OJK tidak bisa melindungi konsumen.. kalo macet pelunasan cicilannya konsumen kena blacklist BI selama 2 THN (dulu)... hanya dikatakan agar berdamai dengan pinjolnya..  mau pinjaman 2 JT .. yg cair 20 JT.. mau dibatalkan tidak bisa..  harus mengangsur cicilan menjadi 35 JT dalam 2,5 bulan... di mana ketidak adilannya.... ya.. 😱😱😓😓😓😓😓😓🙏",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 0,
      "id": "b6816d7efe54e97e",
      "sentiment": {
        "risk": 54.9,
        "label": "mixed",
        "negativeWeight": 1.5,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-69d7b07ed3c7f1aa",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx5sWcgYHtgY18xiV14AaABAg",
      "date": "2026-12-07",
      "text": "lah kl akun dibekukan dan g bs blanja ya yg rugi dia sendiri ga ada pembeli jd sepi trs bangkrut 😂",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 6,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 50.0
      },
      "id": "e128ab8148682ad1",
      "eventId": "auto-6b32b908287822b6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwvLeGcXisum7cDjZx4AaABAg",
      "date": "2026-12-08",
      "text": "Banyak PNS yang terlilit hutang di bank himbara, mohon perhatiannya Pak Presiden",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 0,
      "id": "62b360461e0a1693",
      "sentiment": {
        "risk": 64.0,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4da5927a5c91c657",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxBFI3CTPSjMdCd-aV4AaABAg",
      "date": "2026-12-08",
      "text": "Bismillah semoga dapet, buat biaya berobat sendiri soalnya udah lama sakit, kerja udah gak bisa bg😭😭",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 0,
      "id": "5733c472f7da2623",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2b8db7b919bbe57d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwANNWB9gCpuRE_RT94AaABAg",
      "date": "2026-12-08",
      "text": "Buat bayar kosan bang minta bantuannya",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 0,
      "id": "83098a1bd2e9148f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d6b7a163e9237277",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx3kFc4gukUROjTG_F4AaABAg",
      "date": "2026-12-08",
      "text": "Dulu pernah ada nyasar 50ribu ke rek Seabank, lgs ku balikin krn blm ngerti.. Kl nominal nya kecil juga sama? Tlp call center juga?",
      "url": "https://www.youtube.com/watch?v=iWrlo41vDK4",
      "engagement": 1,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 50.0
      },
      "id": "1eb7a78cffdd8d08",
      "eventId": "auto-d1d980c20cf3897c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzWfYYyTBQGglMwlDx4AaABAg",
      "date": "2026-12-08",
      "text": "Pernah saya waktu itu wawancara kerja lewat video call,wawancara kok disuruh hadap kanan hadap kiri, mangap,manggut-manggut tau beberapa bulan di email suruh bayar hutang dan banyak nomer WA gak jelas,nagih hutang,kan gila ya Nerima uangnya aja gak pernah🤦🤦🤦",
      "url": "https://www.youtube.com/watch?v=iWrlo41vDK4",
      "engagement": 4,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 64.0
      },
      "id": "4099cd912e2b841c",
      "eventId": "auto-a7a59f59b8ea0897",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgykHpjAwnJuJ8FPUT14AaABAg",
      "date": "2026-12-08",
      "text": "Pinjol memang luar biasa harus di hapuskan...😢😢😢",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 0,
      "id": "c403730b6f02dd0f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0b42107d56320911",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwfklaLCnWrc5H2Rph4AaABAg",
      "date": "2026-12-08",
      "text": "Sebenarnya mau sedikit tanggung jawab mencicil.. tapi berat denda 5% per bulan.. kecuali dibuat angka mati dan kemudian dicicil biar jelas berkurangnya hutang.. apakah itu bisa bang? Soalnya percuma kalo denda jalan cicilan kita cuma buat bayar denda saja..",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 8,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 72.4
      },
      "id": "95bb721fd5cdbd48",
      "eventId": "auto-9d4d4485f29ce92d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugyw9vG2VKYS3hdIFBp4AaABAg",
      "date": "2026-12-08",
      "text": "Semoga dapat berkah slalu bang",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 0,
      "id": "b3f8c0cd64399862",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9d7713dbd36c450c",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwNo9keImP6CBu0-j14AaABAg",
      "date": "2026-12-08",
      "text": "Tks bro ❤",
      "url": "https://www.youtube.com/watch?v=iWrlo41vDK4",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "de765fdfb164872a",
      "eventId": "auto-fc7952fe9c82d97f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxJhZDS0-opC_DI62l4AaABAg",
      "date": "2026-12-08",
      "text": "Tutup apaan?\nAkulaku baru aja dapet suntikan dana 200M dari Panin Bank 😂😂😂",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 3,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 50.0
      },
      "id": "6afe1db87d7889ab",
      "eventId": "auto-fc6ac7de77094b87",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwYmGNG8YuL0NfyEXt4AaABAg",
      "date": "2026-12-08",
      "text": "aku pernah di tf temen ayah ku lewat konter, trs pas udh ke kirim itu konter minta di balikin, trs ngirim bukti transfer nya, gila jahat bgt sii",
      "url": "https://www.youtube.com/watch?v=iWrlo41vDK4",
      "engagement": 1,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "68b6419742d84a35",
      "eventId": "auto-ae557d126fa583d0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw5gmf-6YMzr9D9h0p4AaABAg",
      "date": "2026-12-08",
      "text": "ya allah Mudah2an dapat...rejeki dr abangnya...buat biaya lahiran anak 🤲",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 3,
      "id": "0c303458ba71825a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1d30167e33f1ea91",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxsBvecjG0bW06RYQ94AaABAg",
      "date": "2026-12-08",
      "text": "yq Allah semoga dapet buat bayar kosan sama makan sehari\"😢",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 0,
      "id": "3b51b0b54110bfc0",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-41016b35a3bec228",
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
      "engagement": 48,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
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
      "externalId": "Ugwsxf5KjrB_2wRviTZ4AaABAg",
      "date": "2026-12-09",
      "text": "Area Jawa timur aman tidak bank galbay 750rb udah 3 bulan galbay,hari ini udah ada wa 2 x tapi Ndak pernah ku buka Wanya saya arsipan...akun shopee izin aplikasi nya udah saya nonaktifkan kan.",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 11,
      "id": "f4bac5449114f370",
      "sentiment": {
        "risk": 59.1,
        "label": "mixed",
        "negativeWeight": 2.1,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e56cc28b67e6f2ef",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxOlX-dzrALvp5mTWt4AaABAg",
      "date": "2026-12-09",
      "text": "Assalamualaikum,\nKang minta penawaran di pinjol apakah bisa ya? Saya desil 5 belum pernah dapat bantuan dari pemerintah, jadi saya minta keringanan sama pindarnya lunas semua utang sebagai bansos buat saya,😂😂",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 6,
      "id": "44ccc682777e4f8a",
      "sentiment": {
        "risk": 57.0,
        "label": "mixed",
        "negativeWeight": 1.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0d38e0c9840ad9a3",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwLE4DrHi1VMJqsvjd4AaABAg",
      "date": "2026-12-09",
      "text": "Bang ..apa pengaturan kunci ketat di WhatsApp pengaruh ke pesan yg masuk?   Soalnya saya tidak ada pesan blast sama sekali dari awal gablay ampei sekarang sudah mau jalan 3 bulan",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 5,
      "id": "67ba7a05d9de71ae",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ce8bd81e0048586f",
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
      "externalId": "Ugw7XLLQsc8s2APrlr94AaABAg",
      "date": "2026-12-09",
      "text": "Bismillah cairr",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 0,
      "id": "c2b5e9ad65484af6",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-c7ce4ef5d8b8c4a4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy9Y9nBU42Xi6ZxwaV4AaABAg",
      "date": "2026-12-09",
      "text": "Bismillah semoga bisa buat anak2 di panti ❤",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 0,
      "id": "2606e02b646f876b",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-54fef1639b30771d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzdewWRAhwoR6MoBZt4AaABAg",
      "date": "2026-12-09",
      "text": "Bismillah semoga dpt buat tambahan buat beli kendaraan buat sekolah karena blum ada kendaraan 🥹☺️",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 0,
      "id": "8e44aca05cc73812",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-94a63c605a4677e4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw5x0nNn3-B1yldsc94AaABAg",
      "date": "2026-12-09",
      "text": "Bismillah semoga saya beruntung berkah barokah amin",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 0,
      "id": "7ff51b9bd36f9d55",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1ad7c0173237182e",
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
      "externalId": "UgxuyXc5fU_p4FQoTMx4AaABAg",
      "date": "2026-12-09",
      "text": "Bismillahirrahmanirrahim semoga dapet buat makan",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 2,
      "id": "1b3ba0d6a25dac6f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6ce416d6f35743bd",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw8CHD0QMBq3oZhybd4AaABAg",
      "date": "2026-12-09",
      "text": "Buat bayar tunggakan daftar ulang anak sekolah sama spo bos mohon bantuannya. ❤❤❤❤❤",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 0,
      "id": "3a9792ad389b48fc",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ce43e8bbb03054a8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy6LDUplNfNVejdyKp4AaABAg",
      "date": "2026-12-09",
      "text": "Bubarkan pinjol,menyengsarakan masyarakat, tdk manfaat sama sekali\nSemoga bpk Kapolri baru bertindak cepat, krn pinjol masyarakat kecil makin tercekik",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 2,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.95,
        "lexiconRisk": 50.0
      },
      "id": "9e7f93bd2ee2957e",
      "eventId": "auto-c897d1b55f8d24a5",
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
      "engagement": 4,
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
      "externalId": "UgyOv_6uaa-XOncDjzp4AaABAg",
      "date": "2026-12-09",
      "text": "Kak mau tanya , ini tbtb teror berhenti gak tlp gak wa, apa ni mau ke lokasi kak ? \nTolong jawab ya kak terima kasih 🙏🏻",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 3,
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
      "externalId": "UgzykIs2GwbyjmYaSyl4AaABAg",
      "date": "2026-12-09",
      "text": "Kalau pinjol 2 teror lewat WA atau email, kita teror balik dengan gagal bayar, mereka ga bisa berkutik, dengan sendirinya mereka akan hancur luruh lantah, karena banyak yg gagal bayar, jadi ga usah takut, hidup para dc dc pinjol ada di tangan para nasabah.",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 13,
      "id": "4a489bb6058a987c",
      "sentiment": {
        "risk": 82.2,
        "label": "negative",
        "negativeWeight": 4.6,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b8d8cd29d6e98428",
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
      "engagement": 256,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.7,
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
      "contentType": "comment",
      "externalId": "UgwkwjFgeDISYBvNgyR4AaABAg",
      "date": "2026-12-09",
      "text": "Ko saya di tolok terus ya kenapa",
      "url": "https://www.youtube.com/watch?v=ZRvDZXfIqkY",
      "engagement": 0,
      "id": "0589bd8eed4f6913",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1019ea123b282216",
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
      "engagement": 233632,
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
      "externalId": "UgwF1Dm916yFQfNKVEZ4AaABAg",
      "date": "2026-12-09",
      "text": "Korban pinjol sdh terlalu banyak,hancur semuanya krn pinjol",
      "url": "https://www.youtube.com/watch?v=tBkTtbx_I2M",
      "engagement": 2,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.95,
        "lexiconRisk": 61.9
      },
      "id": "5db939b14eff71cb",
      "eventId": "auto-1b849a1d3a5b1501",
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
      "contentType": "comment",
      "externalId": "Ugyh2nEOilKugLwwEeB4AaABAg",
      "date": "2026-12-09",
      "text": "Pin buat beli sepatu bola bang🙏😁",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 0,
      "id": "935799b5a558872e",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1b0771232afb0985",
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
      "engagement": 18594,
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
      "externalId": "Ugxx9IeLOC9guRE9cZx4AaABAg",
      "date": "2026-12-09",
      "text": "Saya setuju pak",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 0,
      "id": "a63536cecb582219",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0adaf8420c694ace",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyLpXwM_1PtBc4QrRZ4AaABAg",
      "date": "2026-12-09",
      "text": "Semoga d mudahkan rezekinya amin..",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 0,
      "id": "cf6a3e178a4bc60a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6bf352a1156ccfb9",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxb597JiyF4Ak0yITN4AaABAg",
      "date": "2026-12-09",
      "text": "Semoga dapet buat biaya nyelot",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 0,
      "id": "a5d07b5cf7416c6b",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-5329dab38a8b3e01",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwaqT_Fz4cK8yC--hd4AaABAg",
      "date": "2026-12-09",
      "text": "Subcref ber x x TPI masih yooong jg bang",
      "url": "https://www.youtube.com/watch?v=tLr12BbQNMI",
      "engagement": 0,
      "id": "696273810e37a88b",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-2aa72df5cae59bfc",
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
      "engagement": 23927,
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
        "modelConfidence": 0.9,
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
      "externalId": "UgyLuVsPU8diAU3OqYt4AaABAg",
      "date": "2026-12-09",
      "text": "semoga dapat Untuk Bayar cicilan",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 0,
      "id": "9a9734c7d586504b",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-1c49a4b04dbce984",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgynHGR6pwr_sVJGyVZ4AaABAg",
      "date": "2026-12-09",
      "text": "sy baru di wa blas masa dia ancam ke jalur hukum dr pihak management ny padahal sy gak kabur",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 7,
      "id": "d7e78ad20a7432d1",
      "sentiment": {
        "risk": 66.1,
        "label": "mixed",
        "negativeWeight": 2.3,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-07f136dc52f0effc",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugwd6c-_sIMUwoQuQwF4AaABAg",
      "date": "2026-12-09",
      "text": "tutup kn pinjol bungga lintah darat",
      "url": "https://www.youtube.com/watch?v=Mgm3W5H0cuM",
      "engagement": 0,
      "id": "455b62332a9e7de4",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-759c6eb39ae9c598",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwOvTwx8I-IPXl3_M94AaABAg",
      "date": "2026-12-09",
      "text": "yg penting ad niad utk melunaSi n ikhtiar konsisten byr walaw sedikid2\n\ninsya AlLoh lunasS n AlLoh mudahkan rezekiy🤲🏻",
      "url": "https://www.youtube.com/watch?v=drMP8XJSCos",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "8c967bc534c90534",
      "eventId": "auto-5ce4aa49090062d5",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwxWCBCL3HdVHGQAVJ4AaABAg",
      "date": "2026-12-09",
      "text": "👍👍👍",
      "url": "https://www.youtube.com/watch?v=iWrlo41vDK4",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.6,
        "lexiconRisk": 50.0
      },
      "id": "f97a0cb4df231908",
      "eventId": "auto-e3b0c44298fc1c14",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy8_tbqwbkiicAqCTF4AaABAg",
      "date": "2026-12-09",
      "text": "😂😂😂dulu aku ilang hp kbtilan ad paylater 350rb ...ya nama nya ilang hp ya mw gmn ya lupa pasword dll... eh d tlp semua dong x suami temen dll ngancem.mw dtg dc it d thn 2023 ud ad ancaman gt bng",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 2,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.95,
        "lexiconRisk": 60.5
      },
      "id": "73eae67543a5c335",
      "eventId": "auto-7bb1b934881d0147",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugysdl146jBzCFv8zS54AaABAg",
      "date": "2026-12-10",
      "text": "Aminn makasi kak, video ai yg sukses bikin gua nangis. Mungkin,mulai detik ini gua akan coba tips laras dan dengan beberapa niat lainya :)",
      "url": "https://www.youtube.com/watch?v=drMP8XJSCos",
      "engagement": 2,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.65,
        "lexiconRisk": 50.0
      },
      "id": "5ae2f6699897d4a8",
      "eventId": "auto-a5457bf369fd78c2",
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
      "externalId": "UgyvycERawbKvflYVUt4AaABAg",
      "date": "2026-12-10",
      "text": "Bismillah semoga dapet,kebutuhan nya buat nambahin anak sekolah kurang sedikit biayanya",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 0,
      "id": "6f078b905a65bc6b",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-6a21c743be36a9f7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy17ny4L-vAFPWdN2V4AaABAg",
      "date": "2026-12-10",
      "text": "Bismillah ya Allah aku mau nerapin hal ini buat lunasin utang org tua ku. Untuk yg lain yg masih punya utang aku yakin kita semua bisa lunasin utang gimana pun cara nya rezeki nya pasti ada semangat semuanya❤",
      "url": "https://www.youtube.com/watch?v=drMP8XJSCos",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.65,
        "lexiconRisk": 57.0
      },
      "id": "a1c8417db5a3d232",
      "eventId": "auto-cb075b881438c66d",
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
      "engagement": 62673,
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
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 50.0
      },
      "id": "1e320e1e9d10cd9a",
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
      "engagement": 40880,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 50.0
      },
      "id": "5a8c0f908d492e35",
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
      "externalId": "UgzKLDIeH4NeFsyP5JN4AaABAg",
      "date": "2026-12-10",
      "text": "Pinjeman ilegal kebnyakan konten, rentan data",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 0,
      "id": "ecce035c02c08098",
      "sentiment": {
        "risk": 60.5,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.5,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-bb458c66ca304769",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxmivn8Tp27BF-CVcl4AaABAg",
      "date": "2026-12-10",
      "text": "Risiko Pinjol Ilegal\n\n• Bunga dan potongan tidak wajar: Pinjol ilegal sering menerapkan bunga jauh di atas aturan OJK serta potongan dana besar sejak awal pencairan.\n• Penyalahgunaan data pribadi: Akses kontak, galeri, atau data ponsel berisiko disalahgunakan untuk menyebarkan data atau meneror peminjam dan orang terdekat.\n• Penagihan intimidatif: Praktik penagihan kerap disertai ancaman atau tekanan di luar batas aturan.",
      "url": "https://www.youtube.com/watch?v=Z5OsuuNRhn4",
      "engagement": 0,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.95,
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
      "externalId": "UgzViu9LilWvBuzoLtZ4AaABAg",
      "date": "2026-12-10",
      "text": "Semoga dpt ya Allah buat bayar kontrakan dah kelewat",
      "url": "https://www.youtube.com/watch?v=sWRxosXWO_I",
      "engagement": 0,
      "id": "531998afd9c84ead",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-7dd2fb1026533750",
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
      "contentType": "comment",
      "externalId": "Ugyg5IdoVyAmZ2SNK5p4AaABAg",
      "date": "2026-12-10",
      "text": "Sudah berapa banyak berita kasus pinjol dan judol tapi pemerintah seakan tutup mata tutup telinga. Sebenarnya sangat mudah bagi pemerintah untuk menutup semuanya.",
      "url": "https://www.youtube.com/watch?v=iWrlo41vDK4",
      "engagement": 0,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "913207b12426d961",
      "eventId": "auto-112a45284d092fbc",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxoNLoi_cvq6D-liV54AaABAg",
      "date": "2026-12-10",
      "text": "Terima kasih kak,infonya🙏",
      "url": "https://www.youtube.com/watch?v=iWrlo41vDK4",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "25e6f40669ff2c5f",
      "eventId": "auto-6f75ee8e6ce2386d",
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
      "engagement": 228920,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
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
      "externalId": "Ugwayd61bvksLoqu2G54AaABAg",
      "date": "2026-12-10",
      "text": "jangan coba2 dengan riba, karena riba itu bukan cuma haram tapi kejam",
      "url": "https://www.youtube.com/watch?v=drMP8XJSCos",
      "engagement": 6,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "65bf5410209cfd9a",
      "eventId": "auto-6331e9551e96ab30",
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
        "modelConfidence": 0.75,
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
      "externalId": "UgxuiE4IN_d2E5xQTL94AaABAg",
      "date": "2026-12-11",
      "text": "Apakah anda sering membuat animasi ini",
      "url": "https://www.youtube.com/watch?v=QOuCgd2te5U",
      "engagement": 2,
      "id": "822e1c61cfae0360",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b9c1a5f6c5b8794e",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwkWRseV6d33CE3AOR4AaABAg",
      "date": "2026-12-11",
      "text": "Assalamualaikum, bg mau nanya, wilayah jawa timur Kabupaten Banyuwangi, itu Ada DC Shopeenya enggk, soalnya saya pinjaman 2 juta galbay baru 1 minggu.. Kira² aman ga bg galbay apa ada DC dateng kerumah..?",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 11,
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
      "externalId": "UgxUEKSo2i6R4_TLkul4AaABAg",
      "date": "2026-12-11",
      "text": "Gini aj, coba ente baca aturan agreement jika ente mau buat pinjol atau bayar nanti,,,,\nAntara pemerintah dan perusahaan pinjol udah lengkap banget, point utamanya, jika nasabah galbay kembalikan ke negara,,,,bukan urusan perusahaan pinjol lagi,,,\nPaham,,ya\nIni menyangkut hak hidup hajat rakyat di jamin UUD, cakupannya luas sampai ke akarnya khususnya menengah ke bawah dan lebih bawah lagi.\nOrang banyak uang buat apa pinjam,,\n\nIngat ini pinjol tanpa anggunan,,,, aturannya beda dengan Bank.😊",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 6,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.7,
        "lexiconRisk": 59.1
      },
      "id": "9100e7be5745409e",
      "eventId": "auto-219ccdd71a75add1",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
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
      "externalId": "UgzKu5kiDDCJi7duXVl4AaABAg",
      "date": "2026-12-11",
      "text": "Hutang seharusnya dibayar,,,,jika mampu, jika tidak ,,,,jika kondisi negatif, suiitnya tidak ada jalan solusi kedua pihak, satu kepentingan menambah untung dari bunga,,,,satu bertambah beban membayar hutangnya, seperti lomba tarik tambang tapi pakai karet,,,,\nJika galbay ,,,,stop bayar dan stop ribba,  urusan dunia,,ada regulasi yang buat pemerintah,,,bukan perusahaan yang kasih pinjaman, disitu ada asuransi,\nBuat DC,,,,itu kerjaannya ada yang baik ada yang nggak, bagi yang gak,,,resiko ya diterima dilapangan, intinya,,,,baca jelas-jelas Undang undang dan aturan resmi negara",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 5,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 73.1
      },
      "id": "b4706a97328b537a",
      "eventId": "auto-bd091aab0be7a922",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwIzrj80SnNKQtoqmx4AaABAg",
      "date": "2026-12-11",
      "text": "Kalo dipikir pikir kalo shopee membekukan akun shopee belanja yang galbay itu sama aja shopee mematikan pendapatan shopee sendiri secara sadar ya ga sih?",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 12,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.65,
        "lexiconRisk": 64.7
      },
      "id": "6e26dc638a45068b",
      "eventId": "auto-56c96d0afe07ba69",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyOeuxE8c4yLraQcsR4AaABAg",
      "date": "2026-12-11",
      "text": "Makasih infonya ya",
      "url": "https://www.youtube.com/watch?v=iWrlo41vDK4",
      "engagement": 0,
      "sentiment": {
        "risk": 25.0,
        "label": "positive",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "POS",
        "modelConfidence": 0.7,
        "lexiconRisk": 50.0
      },
      "id": "11ff2511acb104ad",
      "eventId": "auto-e01abe30c3d69ae8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgytW5Wylnnq7cZkdcR4AaABAg",
      "date": "2026-12-11",
      "text": "Mau kak😅",
      "url": "https://www.youtube.com/watch?v=l1phTNDNDEg",
      "engagement": 0,
      "id": "52568c3bf6a749c6",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-94f0ba7a2c24b6aa",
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
      "engagement": 29196,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "d351649621996d79",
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
      "engagement": 23465,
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
      "externalId": "UgyXNKv6_BRxXcxlTt54AaABAg",
      "date": "2026-12-11",
      "text": "Pernah di posisi Laras. \n\nLebih parah mungkin , bangkrut bisnis , dikejar hutang  , hamil tua masih terus bekerja dalam kondisi rumahtangga berantakan dan belum punya rumah sendiri. \nMelahirkan anak dg Cesar , tidak cukup uang , sampai harus berhutang unt melahirkan. \nRutin kubaca ayat Qur'an pelunasan hutang yg kutemukan di majalah Islami, rutin kubaca tiap habis sholat dg ikhtiar harian bekerja keras sbg single parent . \nAlhamdulillah perlahan hutang lunas , bisa beli tanah dan membangun rumah dan hidup berlanjut dg mental problem solving yang lebih kuat dalam menghadapi ujian hidup.\n\nIntinya :  positive vibes memang nyata WORK OUT saat ujian hidup datang bertubi-tubi. \nTetap husnudzon apapun bentuk ujian hidup kita.",
      "url": "https://www.youtube.com/watch?v=drMP8XJSCos",
      "engagement": 7,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.65,
        "lexiconRisk": 64.0
      },
      "id": "d25a33c00731787a",
      "eventId": "auto-9d0e441cef396c1a",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "z0rsR6bk6-w",
      "date": "2026-12-11",
      "text": "SAMPAI NEKAT GADAI HP!😱 demi lunasin hutang pinjol!!",
      "url": "https://www.youtube.com/watch?v=z0rsR6bk6-w",
      "engagement": 20356,
      "id": "abd9296885023be1",
      "sentiment": {
        "risk": 64.0,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3e8f3242ba1907af",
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
      "externalId": "UgxgWakxkiDVJDsvvuV4AaABAg",
      "date": "2026-12-11",
      "text": "Setuju..pinjol harus di hentikan...",
      "url": "https://www.youtube.com/watch?v=mKYL0CqtVJQ",
      "engagement": 1,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "b12435faa2fbd75c",
      "eventId": "auto-15bb308aa188513f",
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
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.55,
        "lexiconRisk": 50.0
      },
      "id": "f228292b3421e79c",
      "eventId": "auto-cf9f0c24a63934ab",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy1JzAk2Io5GMtRhzN4AaABAg",
      "date": "2026-12-11",
      "text": "Sukurin yang demen hutang lu pada harus bayar hutang nya jangan sampai lu di kejar-kejar DC sampai rumah lu saat udah jatuh temponya",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 5,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 64.0
      },
      "id": "2002a66e5ac9e06f",
      "eventId": "auto-17df4f667d2bb583",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz3fV_YwNLRtKkQV3V4AaABAg",
      "date": "2026-12-11",
      "text": "Sy sangat butuh bang untuk bayar hutang",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 3,
      "id": "8b5f634560756cc3",
      "sentiment": {
        "risk": 64.0,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-601dfebbdb782ddb",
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
      "externalId": "UgzR66xRjY6NIhOYqtp4AaABAg",
      "date": "2026-12-11",
      "text": "jgn hutanggg3 binjolll bahayaa",
      "url": "https://www.youtube.com/watch?v=z0rsR6bk6-w",
      "engagement": 2,
      "id": "1d00fa884bc92db8",
      "sentiment": {
        "risk": 64.0,
        "label": "mixed",
        "negativeWeight": 2.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cbf8db238ae160f0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgyFPxenwt5Tbym4PEl4AaABAg",
      "date": "2026-12-11",
      "text": "sekarang banyak buzzer yg komen \"berani hutang harus bayar\" / \"di akhirat di siska karena ga byr hutang\"  oke, gw hargai karna kerjaan lu ya emng kaya gini 😂",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 23,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 64.0
      },
      "id": "9a4b43415182cd84",
      "eventId": "auto-ddf8fb4650b452e7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzXBkkI6-gk4oTUsmZ4AaABAg",
      "date": "2026-12-12",
      "text": "Aku dulu pernah galbay di shopee, tapi udah aku lunasin semua... Puji Tuhan...",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 22,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.65,
        "lexiconRisk": 64.7
      },
      "id": "c5c8b481743cbaa0",
      "eventId": "auto-94a5e8d90ee0578e",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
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
      "externalId": "UgyTd0GCMy53aJD3nfh4AaABAg",
      "date": "2026-12-12",
      "text": "Bang kan Spinjam gua tenor 3× .. Nah itu baru lunas .. Trus mau pinjam lagi kenapa gabisa? Itu kenapa ya?",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 4,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.65,
        "lexiconRisk": 50.0
      },
      "id": "5447caa4ae825f92",
      "eventId": "auto-480000c2f49cc5e0",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxZC6ab3LsUXU7DinZ4AaABAg",
      "date": "2026-12-12",
      "text": "Bismillah",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 2,
      "id": "11687582d3f0d1bb",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a1dd395c19f3a1f7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxzhk5KKrodQX7oUDZ4AaABAg",
      "date": "2026-12-12",
      "text": "Buat obat ibuku",
      "url": "https://www.youtube.com/watch?v=WWuKyGTmNT0",
      "engagement": 0,
      "id": "2f2a7b9e5eb3ef85",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-dac8ee717d10288a",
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
      "externalId": "UgyXi_kKxYlVVs8z6CF4AaABAg",
      "date": "2026-12-12",
      "text": "Hadir Bangg,,mau dana kaget nya buat beli rokok nihh",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 0,
      "id": "6e539d00132d7aa9",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-bffa0267d4d508dd",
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
      "externalId": "UgzMA6jNseknlMAhUnd4AaABAg",
      "date": "2026-12-12",
      "text": "Hadir bang, semangat semangat",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 0,
      "id": "c69dbbf5176a3935",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-72937fb7a9736306",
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
      "engagement": 18001,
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
      "externalId": "Ugwoi4LhY6aSKPtD6lp4AaABAg",
      "date": "2026-12-12",
      "text": "Ko gua udh berhasil bang tapi uangnya ga masuk ke dana",
      "url": "https://www.youtube.com/watch?v=uVdorOTlR04",
      "engagement": 0,
      "id": "84971df5a33ac1c7",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-73d5d0625f8a187d",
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
      "externalId": "UgzNlPy56adGP1REWXt4AaABAg",
      "date": "2026-12-12",
      "text": "Mau DC lapangan kek DC jalanan kek bahkan DC kebon pun kalo kerumah trus gada duitnya mau apa 😅 paling pulang tangan hampa mereka , dan pihak aplikasi rugi bayar jasa doang, lagian , logic nya kalo kita pinjam d bank jaminan bpkb dll kan kalo galbay ancaman nya d sita barang jaminanya , lah ini pinjol jaminanya poto ktp dan muka  dg ancaman blacklist data supaya tdk bs pinjam lagi , kalo ush galbay udh d blacklist ,udh beres dong urusan 😅",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 3,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.7,
        "lexiconRisk": 75.2
      },
      "id": "10a4f7517542267b",
      "eventId": "auto-f999e2931f8cb813",
      "eventType": "credit_quality_stress",
      "eventSeverity": 0.58
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy2561XuO60XijOLHB4AaABAg",
      "date": "2026-12-12",
      "text": "Mau dapat daget Rp300.000 juga seperti 10 nama pemenang di video?\r\nSebutkan alasan mau saldo dana disini, Nanti saya kasih saldo dana gratis !",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 59,
      "id": "77339268f6320c97",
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
      "externalId": "Ugw2ocE-26ibSmhh9G54AaABAg",
      "date": "2026-12-12",
      "text": "Mau ngutang tapi ga mau bayar 😅",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 9,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.7,
        "lexiconRisk": 57.0
      },
      "id": "5536c2df535daac6",
      "eventId": "auto-77ac418d3e3dc451",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgwNgPjYM_GI7ztSrKF4AaABAg",
      "date": "2026-12-12",
      "text": "Saya gk bisa download shpie lgi mau byar juga gk bisa",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 6,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.8,
        "lexiconRisk": 50.0
      },
      "id": "229484c4528e4d70",
      "eventId": "auto-5d2d6ee960141b11",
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
      "externalId": "Ugznd6kA2dxgoC-oDs14AaABAg",
      "date": "2026-12-12",
      "text": "Shoppe itu juga jual data nasabah loh ke pihak ketiga buat tujuan penipuan, aku pernah kena, syukur belum kirim uang ke mereka",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 7,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.9,
        "lexiconRisk": 67.5
      },
      "id": "89fe76a061307229",
      "eventId": "auto-f468589ab3855fc5",
      "eventType": "fraud_or_illegal_practice",
      "eventSeverity": 0.74
    },
    {
      "platform": "youtube",
      "contentType": "video",
      "externalId": "C6p442l-k8w",
      "date": "2026-12-12",
      "text": "TANPA BI CECKING! PINJOL MUDAH CAIR KE DANA 2026 - PINJOL DATA PINJAMAN ONLINE LANGSUNG CAIR",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 17757,
      "id": "5224cbbbb121227b",
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-f004b55e0c0ac1c4",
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
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 50.0
      },
      "id": "bc9a5410b1687169",
      "eventId": "auto-5a668bb320651744",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzDknzDV6hvbotDauV4AaABAg",
      "date": "2026-12-12",
      "text": "bang kenapa harus topup dulu dan pembayaran dana cicil nya tidak tersedia pas udah pake qr",
      "url": "https://www.youtube.com/watch?v=uVdorOTlR04",
      "engagement": 0,
      "id": "ec0d72fcc1cb3adc",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-129311291f131517",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugws1cRGfzWAkxjwBZJ4AaABAg",
      "date": "2026-12-12",
      "text": "bismillah semoga dapett,buatt makan dan kebutuhan lainn🔥🔥",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 0,
      "id": "efe16b6e3fdb86db",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-239210faf9906b7d",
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
      "externalId": "UgzS2QR3gcCICK_HvrV4AaABAg",
      "date": "2026-12-12",
      "text": "hadir bang semoga rejeki nya tambah lancar bang,buat tambah modal buka usaha bangg",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 0,
      "id": "d6d24cc8f3d7f6d2",
      "sentiment": {
        "risk": 43.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b6f266e04a7b3aaf",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzHatuozceLsdGXANZ4AaABAg",
      "date": "2026-12-12",
      "text": "knp app pinjol gada fitur bayar pokoknya saja dg catatan ttp masuk slik ojk gpp ,\nsebagian org contoh saya sndri masih ada niatan bayar tp kalo bayar sama bunga dan denda yg udh numpuk jd satu kan ogah 😅\n\noi para pinjol2 semua kita ga takut hukum negara ga takut teror admin2 lu , ga takut Para DC lu dteng , sebagian kita cuma yakin utang wajib d bayar , tp bunga dan denda? eits tidak wajib itu 😅",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 4,
      "id": "dd13032b00f9d435",
      "sentiment": {
        "risk": 82.9,
        "label": "negative",
        "negativeWeight": 4.7,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a673ec7eab71fa31",
      "eventType": "consumer_harm",
      "eventSeverity": 0.86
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
      "externalId": "Ugy0nrcX3VrmyoMm8h14AaABAg",
      "date": "2026-12-13",
      "text": "Assalamu'alaikum\nMau saya bang, buat biaya pendidikan anak bang",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 0,
      "id": "5a098eb4b400ec6b",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-30ecbab25fd3390f",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx9Dh9CI-F2rxrZsx94AaABAg",
      "date": "2026-12-13",
      "text": "Assalamualaikum,\nSaya pernah kejadian di telepon dari pihak shopylat, saya g pernah pakai aplikasi itu ko dipaksa hidupkan kan aneh.",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 5,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.85,
        "lexiconRisk": 50.0
      },
      "id": "a81f687a40ca6883",
      "eventId": "auto-ab82087a4240a217",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw26unW7q4cVa-xzBF4AaABAg",
      "date": "2026-12-13",
      "text": "Berdoala dijauhkan dari makhluk yang suka berhutang dan tidak membayar\nApalagi sudah diniatkan tidak membayar",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 2,
      "sentiment": {
        "risk": 82.0,
        "label": "negative",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "NEG",
        "modelConfidence": 0.75,
        "lexiconRisk": 64.0
      },
      "id": "3a585fbb1092cc21",
      "eventId": "auto-63ec5982a6c6eeb4",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxCjJQPt8sxk2W5y2B4AaABAg",
      "date": "2026-12-13",
      "text": "Bismillah sudah paket lengkap untuk beli Pampers anak",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 6,
      "id": "f4fd645466ad900f",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-45c3b8ff6443d365",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugx_CqTGx05TU_YWjuR4AaABAg",
      "date": "2026-12-13",
      "text": "Bismillahirrahmanirrahim semoga dapet buat anak saya yang mau ambil rapot sekolah harus ada uang 500rb sedangkan saya lagi GE kerja habis kena PHK bismilah bang",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 1,
      "id": "8178475291d1e06c",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9dc754f45ac3c1d6",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz6wozVknnE9GLJfXR4AaABAg",
      "date": "2026-12-13",
      "text": "Bukan tanpa BI cheking itumah bi cheking lu aja bagus makanya di ACC",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 0,
      "id": "4d39f3949a9994d6",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-a5eafa630dca05b1",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugyi_uCMwz0sk2OLJPl4AaABAg",
      "date": "2026-12-13",
      "text": "Hadir udah 3 minggu lebih nguli belum di bayar sama kantor, semoga dapet rezeki dsni",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 1,
      "id": "0fbcbfc204d68baf",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-9aacd29c7c8b1e83",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgzOqznlNkPVbRBVdqp4AaABAg",
      "date": "2026-12-13",
      "text": "Hadir,. Saya mau untk tambah biaya Rumah Sakit",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 0,
      "id": "98a733505bf4d9e6",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-868fcb629effcd5f",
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
      "externalId": "UgzJcsV8uhOzQDRZ5Tt4AaABAg",
      "date": "2026-12-13",
      "text": "Mau bang untuk beli beras dan minyak goreng",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 0,
      "id": "81f6dabd64d4a6eb",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-74442743f7f42576",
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
      "externalId": "Ugx4fRjbLbs1NbIb_st4AaABAg",
      "date": "2026-12-13",
      "text": "bissmillah buat tambahan biaya persalinan istri saya yg melahirkan,bantu doa nya teman teman semoga lancar😊🙏🏻",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 1,
      "id": "5101b10e1a6672c2",
      "sentiment": {
        "risk": 43.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 1.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ba52e4b4d83456a2",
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
      "contentType": "comment",
      "externalId": "UgwGc0nrY71BteMLyQJ4AaABAg",
      "date": "2026-12-14",
      "text": "Bingung mau cari pinjaman kemana lagi buat orang tua di rumah, semoga pintu rejeki terbuka disini",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 1,
      "id": "75c1ace875db8510",
      "sentiment": {
        "risk": 44.4,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.8,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-cef61cf96b8d6349",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugxvo42UJPie-bOaxFx4AaABAg",
      "date": "2026-12-14",
      "text": "Bismillah buat beli beras semoga abangnya sehat selalu",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 0,
      "id": "9aee0452a80200fe",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-d54ff8d21783cf73",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugw3691gkNCyd14LmkV4AaABAg",
      "date": "2026-12-14",
      "text": "Daerah banjarnegara Jawa Tengah sudah ada dc lapangan belum ya bang,, soalnya sudah di wa blast katanya mau ada dc lapangan,, apakah akan ada dc lapangan ke rumah? \nMohon pencerahannya bang",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 3,
      "id": "a140215be8ee321d",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-336c95e2fb589acb",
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
      "externalId": "UgzlPOnDLhmGnXChfiJ4AaABAg",
      "date": "2026-12-14",
      "text": "Hadir bang,buat bayar pengobatan mertua yang lagi sakit",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 0,
      "id": "eaa97ce68f9b332c",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-e7607a39163ef625",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgxtXILuUkAoR3h4uap4AaABAg",
      "date": "2026-12-14",
      "text": "Hadir mas..semoga sukses selalu",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 0,
      "id": "04d0a09dfa227e13",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-3b47167cace67bb2",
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
      "externalId": "UgyvwaviSpF-grCoCcN4AaABAg",
      "date": "2026-12-14",
      "text": "kok harus top up",
      "url": "https://www.youtube.com/watch?v=uVdorOTlR04",
      "engagement": 0,
      "id": "4b22cedaadacefe3",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-b78d1080badcca73",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz00-zNiiTdL1PnArt4AaABAg",
      "date": "2026-12-14",
      "text": "rezeki tidak ada yang tau datangnya darimana yang penting berusaha dulu",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 0,
      "id": "4843cde81efad71a",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-4e5f6a5a0cebc0ec",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "kaskus",
      "contentType": "thread",
      "externalId": "6b1dc6a89cdcae644903f508",
      "date": "2026-12-15",
      "text": "Belanja Online RI Rp2,1 Kuadriliun, Kok Pinjol Naik 22%",
      "url": "https://www.kaskus.co.id/thread/6b1dc6a89cdcae644903f508",
      "engagement": 824,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 44.4
      },
      "id": "e2aac8e9713a9e74",
      "eventId": "auto-5950f9522ae9cbe8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugy3G6M0hnNN_ax2IVx4AaABAg",
      "date": "2026-12-15",
      "text": "Hadir bang butuh banget buat bayar hutanv orang tua",
      "url": "https://www.youtube.com/watch?v=C6p442l-k8w",
      "engagement": 0,
      "id": "0f3adcb6acae948d",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0bb03342801e4f5d",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "UgykRac1ypWSXp-fL8R4AaABAg",
      "date": "2026-12-15",
      "text": "Klw daerah Sidoarjo ada DC lapangan ngga kak?",
      "url": "https://www.youtube.com/watch?v=jIDLhlmXp6w",
      "engagement": 0,
      "sentiment": {
        "risk": 52.0,
        "label": "mixed",
        "method": "deepseek_credit_social_v1",
        "modelLabel": "MIX",
        "modelConfidence": 0.6,
        "lexiconRisk": 50.0
      },
      "id": "060b18eeafb6e69f",
      "eventId": "auto-88735b6092b81ac7",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz1zb1IrVBqfQCOE0J4AaABAg",
      "date": "2026-12-15",
      "text": "Klw di Sidoarjo Jawatimur ada DC lapanganta ngga kak? Mohon dijawab kak",
      "url": "https://www.youtube.com/watch?v=_b74ksFmJbk",
      "engagement": 0,
      "id": "d6561017c6ffe031",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-63a2f539dfc0a630",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz1X2Vi9bUZZDqNrQ14AaABAg",
      "date": "2026-12-15",
      "text": "Ko harus top up dulu",
      "url": "https://www.youtube.com/watch?v=uVdorOTlR04",
      "engagement": 0,
      "id": "b52c4c6e3aa07647",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-ef40b787a45a9403",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    },
    {
      "platform": "youtube",
      "contentType": "comment",
      "externalId": "Ugz9mhsNXn4b59e_Mql4AaABAg",
      "date": "2026-12-15",
      "text": "Konten pembodohan",
      "url": "https://www.youtube.com/watch?v=uVdorOTlR04",
      "engagement": 0,
      "id": "fef2a69ece2ed54e",
      "sentiment": {
        "risk": 50.0,
        "label": "mixed",
        "negativeWeight": 0.0,
        "positiveWeight": 0.0,
        "method": "deterministic_id_lexicon_v2"
      },
      "eventId": "auto-0738dddc8fd19da8",
      "eventType": "general_sentiment",
      "eventSeverity": 0.35
    }
  ],
  "reviewRequired": true,
  "collectionDiagnostics": {
    "mode": "live_multi_source_v2",
    "successfulChannels": [
      "google_news",
      "google_trends",
      "kaskus",
      "youtube"
    ],
    "failedOrUnavailableChannels": {
      "media_rss": "Collector ran successfully but found no relevant records.",
      "gdelt": "HTTP Error 429: Too Many Requests",
      "reddit": "Reddit searches failed: indonesia: HTTP Error 403: Blocked | finansial: HTTP Error 403: Blocked",
      "x": "X_BEARER_TOKEN is not configured"
    },
    "socialClassifier": {
      "method": "deepseek_credit_social_v1",
      "status": "ok",
      "inputCount": 475,
      "classifiedCount": 151,
      "irrelevantDropped": 89,
      "model": "deepseek-chat",
      "fallbackCount": 235,
      "labelCounts": {
        "NEG": 79,
        "MIX": 36,
        "POS": 36
      }
    }
  },
  "sourceMode": "live:multi-source-v2.1"
};
