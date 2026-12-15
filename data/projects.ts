export type Treatment = "fullbleed" | "video" | "split" | "editorial" | "centered" | "logowall";

export type Project = {
  slug: string;
  title: string;
  url: string;
  categories: string[];
  year: string;
  services: string[];
  excerpt: string;
  text: string;
  cover: string;
  images: string[];
  clients?: string[];
  featured?: boolean;      // shown as a full-screen plate in the cinematic scroll
  treatment?: Treatment;   // how a featured project is presented; default derived
  video?: string;          // optional mp4 path for the video plate (falls back to cover)
  youtube?: string;        // optional YouTube id/url; adds a play button + fullscreen player
  caseTitle?: string;      // client/case name shown on the plate instead of the project title
  slim?: boolean;          // shorter plate (~62vh) instead of the full 100vh
  hidden?: boolean;        // exclude from the cinematic scroll entirely (folded into another case)
  forceChapter?: "animation" | "graphics" | "print"; // override the auto medium bucket
};


export const projects = [
  {
    "slug": "asw-kursprogramm",
    "featured": true,
    "treatment": "split",
    "title": "ASW Kursprogramm Ausbildung 2026/27",
    "url": "",
    "categories": ["print", "magazine", "graphics"],
    "year": "2026",
    "services": ["Editorial Design", "Grafik & Layout", "Typografie", "Infografik"],
    "excerpt": "48-seitiger Kurskatalog der Akademie der Steuerberater:innen und Wirtschaftsprüfer:innen — Editorial Design, Karrierepfad-Infografik und farbcodiertes Diplom-System.",
    "text": "",
    "cover": "/projekte/asw-kursprogramm/01-cover.png",
    "images": [
      "/projekte/asw-kursprogramm/01-cover.png",
      "/projekte/asw-kursprogramm/02.png",
      "/projekte/asw-kursprogramm/03.png",
      "/projekte/asw-kursprogramm/04.png",
      "/projekte/asw-kursprogramm/05.png",
      "/projekte/asw-kursprogramm/06.png",
      "/projekte/asw-kursprogramm/07.png",
      "/projekte/asw-kursprogramm/08.png"
    ],
    "clients": ["Akademie der Steuerberater und Wirtschaftsprüfer"],
  },
  {
    "slug": "burgenland-energie",
    "featured": true,
    "treatment": "fullbleed",
    "caseTitle": "Burgenland Energie",
    "title": "Burgenland Energie — Energie. Von hier.",
    "url": "",
    "categories": ["video", "animation", "graphics"],
    "year": "2026",
    "services": ["Konzept", "Key Visual", "Bewegtbild"],
    "excerpt": "Konzeptpräsentation für Burgenland Energie — die Umrisslinie des Landes als leuchtende Energielinie. Zwei Filme zeigen das Key Visual als Loop und im Hochformat.",
    "text": "",
    "cover": "/projekte/burgenland-energie/01-cover.jpg",
    "images": [
      "/projekte/burgenland-energie/01-cover.jpg",
      "/projekte/burgenland-energie/still-loop.jpg",
      "/projekte/burgenland-energie/loop.mp4",
      "/projekte/burgenland-energie/still-umriss.jpg",
      "/projekte/burgenland-energie/umriss-hoch.mp4"
    ],
    "clients": ["Burgenland Energie"]
  },
  {
    "slug": "moot-court-ksw",
    "featured": true,
    "treatment": "split",
    "forceChapter": "graphics",
    "caseTitle": "Moot Court Steuerrecht",
    "title": "Moot Court Steuerrecht — Kampagne",
    "url": "",
    "categories": ["graphics", "print", "video", "logo"],
    "year": "2026",
    "services": [],
    "excerpt": "Kampagne zum KSW Moot Court Steuerrecht — Key Visual und Sujet rund um „Ein Fall. Zwei Seiten.“, zwei Story-Spots fürs Hochformat und die Logoentwicklung von den ersten Entwürfen bis zur gewählten Marke.",
    "text": "",
    "cover": "/projekte/moot-court-ksw/01-cover.jpg",
    "images": [
      "/projekte/moot-court-ksw/01-cover.jpg",
      "/projekte/moot-court-ksw/still-typo.jpg",
      "/projekte/moot-court-ksw/story-typo.mp4",
      "/projekte/moot-court-ksw/still-paper.jpg",
      "/projekte/moot-court-ksw/story-paper.mp4",
      "/projekte/moot-court-ksw/02-sujet.jpg",
      "/projekte/moot-court-ksw/logo-1.jpg",
      "/projekte/moot-court-ksw/logo-3.jpg",
      "/projekte/moot-court-ksw/logo-4.jpg",
      "/projekte/moot-court-ksw/logo-6.jpg",
      "/projekte/moot-court-ksw/logo-8.jpg"
    ],
    "clients": ["KSW Kammer der Steuerberater und Wirtschaftsprüfer"]
  },
  {
    "slug": "ksw-leitfaden",
    "featured": true,
    "treatment": "split",
    "forceChapter": "print",
    "caseTitle": "KSW-Leitfaden",
    "title": "KSW-Leitfaden Aufsichtsrat & Abschlussprüfer:in",
    "url": "",
    "categories": ["print", "graphics"],
    "year": "2026",
    "services": ["Key Visual", "Grafik & Layout", "Typografie"],
    "excerpt": "Leitfaden der KSW zur Zusammenarbeit von Aufsichtsrat, Prüfungsausschuss und Prüfer:innen — Titelmotiv mit verflochtenen Linien und aufsteigendem Pfeil, dazu ein sechsseitiger Leporello, der die Inhalte als Fragen aufschlüsselt.",
    "text": "",
    "cover": "/projekte/ksw-leitfaden/01-cover.jpg",
    "images": [
      "/projekte/ksw-leitfaden/01-cover.jpg",
      "/projekte/ksw-leitfaden/02-leporello-aussen.jpg",
      "/projekte/ksw-leitfaden/03-leporello-innen.jpg"
    ],
    "clients": ["KSW Kammer der Steuerberater und Wirtschaftsprüfer"]
  },
  {
    "slug": "heuteraus-stories",
    "featured": true,
    "treatment": "fullbleed",
    "caseTitle": "heuteRAUS",
    "title": "heuteRAUS — Story-Spots",
    "url": "",
    "categories": ["video", "animation"],
    "year": "2026",
    "services": [],
    "excerpt": "Story-Spots für heuteRAUS.at — animierte Figuren im herbstlichen Park, Ausspielung im Hochformat für Instagram.",
    "text": "",
    "cover": "/projekte/heuteraus-stories/01-cover.jpg",
    "images": [
      "/projekte/heuteraus-stories/01-cover.jpg",
      "/projekte/heuteraus-stories/still-herbst.jpg",
      "/projekte/heuteraus-stories/story-herbst.mp4",
      "/projekte/heuteraus-stories/still-papier.jpg",
      "/projekte/heuteraus-stories/story-papier.mp4"
    ],
    "clients": ["heuteRAUS"]
  },
  {
    "slug": "hiller-spot",
    "featured": true,
    "treatment": "video",
    "caseTitle": "Hiller",
    "video": "/projekte/hiller-spot/loop.mp4",
    "title": "Hiller — Imagefilm",
    "url": "",
    "categories": ["video", "animation"],
    "year": "2026",
    "services": [],
    "excerpt": "Imagefilm für Hiller — 54 Sekunden zwischen Rauchtypografie, Interieur und Architektur.",
    "text": "",
    "cover": "/projekte/hiller-spot/01-cover.jpg",
    "images": [
      "/projekte/hiller-spot/01-cover.jpg",
      "/projekte/hiller-spot/still-spot.jpg",
      "/projekte/hiller-spot/loop.mp4"
    ],
    "clients": ["Hiller"]
  },
  {
    "slug": "athletics1",
    "featured": true,
    "treatment": "split",
    "title": "Athletics Eyewear",
    "url": "",
    "categories": ["graphics", "video"],
    "year": "",
    "services": [],
    "excerpt": "",
    "text": "",
    "cover": "/projekte/athletics1/01-cover.gif",
    "images": ["/projekte/athletics1/01-cover.gif"],
"clients": ["Athletics Eyewear"],

  },
  {
    "slug": "gruenderbonus-asw",
    "title": "Gründerbonus Folder für ASW",
    "url": "",
    "categories": ["print", "graphics"],
    "year": "",
    "services": [],
    "excerpt": "Gründerbonus Folder für ASW, verschieden Entwürfe",
    "text": "",
    "cover": "/projekte/gruenderbonus-asw/01-cover.png",
    "images": [
      "/projekte/gruenderbonus-asw/01-cover.png",
      "/projekte/gruenderbonus-asw/02.png",
      "/projekte/gruenderbonus-asw/03.png"
    ],
"clients": ["Akademie der Steuerberater und Wirtschaftsprüfer"],

  },

  {
    "slug": "weihnachtskarte-wireg",
    "title": "Weihnachtskarte Wireg",
    "url": "",
    "categories": ["print", "graphics"],
    "year": "",
    "services": [],
    "excerpt": "Weihnachtskarte Wireg zum selberbasteln",
    "text": "",
    "cover": "/projekte/weihnachtskarte-wireg/01-cover.png",
    "images": [
      "/projekte/weihnachtskarte-wireg/01-cover.png",
      "/projekte/weihnachtskarte-wireg/02.png"
    ],
"clients": ["Wireg"],
  },
  {
    "slug": "hello-familiii",
    "featured": true,
    "treatment": "fullbleed",
    "title": "hello familiii",
    "url": "https://mischgo.com/portfolio_page/hello-familiii/",
    "categories": [
      "books",
      "graphics",
      "magazine"
    ],
    "year": "",
    "services": [],
    "excerpt": " familiii Kindermagazin mit Eltern und Kinderheft erscheint 1 mal im Monat",
    "text": "hello familiii\nTags\nfamiliii\nCategory\nbooks\n,\ngraphics\n,\nmagazine\nAbout This Project\nKindermagazin mit Eltern und Kinderheft\nerscheint 1 mal im Monat",
    "cover": "/projekte/hello-familiii/01-cover.jpg",
    "images": [
      
      "/projekte/hello-familiii/01-cover.jpg",
      "/projekte/hello-familiii/03.jpg",
      "/projekte/hello-familiii/04.png",
      "/projekte/hello-familiii/05.jpg",
      "/projekte/hello-familiii/06.jpg",
      "/projekte/hello-familiii/07.jpg",
      "/projekte/hello-familiii/08.jpg",
      "/projekte/hello-familiii/09.jpg",
      "/projekte/hello-familiii/10.jpg",
      "/projekte/hello-familiii/11.jpg",
      "/projekte/hello-familiii/12.jpg",
      "/projekte/hello-familiii/13.jpg",
      "/projekte/hello-familiii/14.jpg",
      "/projekte/hello-familiii/15.jpg",
      "/projekte/hello-familiii/16.jpg",
      "/projekte/hello-familiii/17.jpg",
      "/projekte/hello-familiii/18.jpg",
      "/projekte/hello-familiii/19.jpg",
      "/projekte/hello-familiii/20.jpg",
      "/projekte/hello-familiii/21.jpg",
      "/projekte/hello-familiii/22.jpg",
      "/projekte/hello-familiii/23.jpg",
      "/projekte/hello-familiii/24.jpg",
      "/projekte/hello-familiii/25.jpg",
      "/projekte/hello-familiii/26.jpg"

    ],
"clients": ["Familiii"]

  },
  {
    "slug": "athletics2",
    "title": "Athletics Eyewear",
    "url": "",
    "categories": ["graphics", "video"],
    "year": "",
    "services": [],
    "excerpt": "",
    "text": "",
    "cover": "/projekte/athletics2/01-cover.gif",
    "images": ["/projekte/athletics2/01-cover.gif"],
"clients": ["Athletics Eyewear"],

  },


  {
    "slug": "silvias-stueberl",
    "title": "Silvias Stüberl",
    "url": "",
    "categories": ["print", "graphics"],
    "year": "",
    "services": [],
    "excerpt": "Silvias Stüberl, LOGO für ein kleine Restaurant mit guter Küche",
    "text": "",
    "cover": "/projekte/silvias-stueberl/01-cover.png",
    "images": [
      "/projekte/silvias-stueberl/01-cover.png",
      "/projekte/silvias-stueberl/02.png",
      "/projekte/silvias-stueberl/03.png",
      "/projekte/silvias-stueberl/04.png",
      "/projekte/silvias-stueberl/05.png",
      "/projekte/silvias-stueberl/06.png"
    ],
"clients": ["Silvias Stüberl"],
  },

  {
    "slug": "wiregzuckerl",
    "title": "Wireg Zuckerl",
    "url": "",
    "categories": ["print", "graphics"],
    "year": "",
    "services": [],
    "excerpt": "Marketing Geschenke Zuckerl Gestaltung",
    "text": "",
    "cover": "/projekte/wiregzuckerl/01-cover.jpg",
    "images": [
      "/projekte/wiregzuckerl/01-cover.jpg",
      "/projekte/wiregzuckerl/02.jpg",
      "/projekte/wiregzuckerl/03.jpg"
    ],
"clients": ["Wireg"]

  },
  {
    "slug": "eod-plakat",
    "featured": true,
    "treatment": "fullbleed",
    "caseTitle": "EOD Munitionsbergung",
    "title": "EOD Plakat",
    "url": "",
    "categories": ["print", "graphics"],
    "year": "",
    "services": [],
    "excerpt": "Plakat Gestaltung für EOD Munitionsbergung",
    "text": "",
    "cover": "/projekte/eod-plakat/01-cover.jpg",
    "images": [
      "/projekte/eod-plakat/01-cover.jpg",
      "/projekte/eod-plakat/02.png",
      "/projekte/eod-plakat/03.png",
      "/projekte/eod-plakat/04.png",
      "/projekte/eod-plakat/05.jpg",
      "/projekte/eod-plakat/06.jpg",
      "/projekte/auto-eod/01-cover.jpg",
      "/projekte/auto-eod/03.jpg",
      "/projekte/auto-eod/04.jpg",
      "/projekte/eod-munitionsbergung/01-cover.png",
      "/projekte/eod-munitionsbergung/03.jpg",
      "/projekte/eod-munitionsbergung/04.png",
      "/projekte/eod-munitionsbergung/05.png",
      "/projekte/eod-munitionsbergung/06.png",
      "/projekte/eod-munitionsbergung/07.png",
      "/projekte/eod-munitionsbergung/08.png",
      "/projekte/eod-munitionsbergung/10.png",
      "/projekte/eod-munitionsbergung/12.png",
      "/projekte/eod-munitionsbergung/14.png"
    ],
"clients": ["EOD Munitionsbergung"]

  },
  {
    "slug": "social-media-muttertag",
    "title": "Muttertag POST",
    "url": "",
    "categories": ["graphics"],
    "year": "",
    "services": [],
    "excerpt": "Social Media Apfolterer, Post zum Muttertag",
    "text": "",
    "cover": "/projekte/social-media-muttertag/01-cover.jpg",
    "images": [
      "/projekte/social-media-muttertag/01-cover.jpg"
    ],
"clients": ["Die Schönheitschirurgin Apfolterer"]
  },


  {
    "slug": "socialmedia-apfolterer",
    "title": "Social Media Apfolterer",
    "url": "",
    "categories": ["graphics"],
    "year": "",
    "services": [],
    "excerpt": "Social Media Apfolterer gestaltung",
    "text": "Social Media Apfolterer",
    "cover": "/projekte/socialmedia-apfolterer/01-cover.jpg",
    "images": [
      "/projekte/socialmedia-apfolterer/01-cover.jpg",
      "/projekte/socialmedia-apfolterer/02.jpg",
      "/projekte/socialmedia-apfolterer/03.jpg"
    ],
"clients": ["Die Schönheitschirurgin Apfolterer"]
  },
  {
    "slug": "vienna-vikings",
    "title": "Vienna Vikings",
    "url": "",
    "categories": ["print", "graphics"],
    "year": "",
    "services": [],
    "excerpt": "Entwurf für social Media Posts",
    "text": "",
    "cover": "/projekte/vienna-vikings/01-cover.png",
    "images": [
      "/projekte/vienna-vikings/01-cover.png",
      "/projekte/vienna-vikings/02.png",
      "/projekte/vienna-vikings/03.png",
      "/projekte/vienna-vikings/04.png",
      "/projekte/vienna-vikings/05.png"
    ],
"clients": ["Vienna Vikings"]
  },
  {
    "slug": "folder-arbeitstagung",
    "title": "Folder Arbeitstagung ASW",
    "url": "",
    "categories": ["print", "graphics"],
    "year": "",
    "services": [],
    "excerpt": "Folder für Akademie der Steuerberater und Wirtschaftsprüfer Arbeitstagung",
    "text": "",
    "cover": "/projekte/folder-arbeitstagung/01-cover.png",
    "images": [
      "/projekte/folder-arbeitstagung/01-cover.png",
      "/projekte/folder-arbeitstagung/02.png",
      "/projekte/folder-arbeitstagung/03.png",
      "/projekte/folder-arbeitstagung/04.png",
      "/projekte/folder-arbeitstagung/05.png"
    ],
"clients": ["Akademie der Steuerberater und Wirtschaftsprüfer"],
  },
  {
    "slug": "eventkompass-k4k",
    "title": "Eventkompass K4K",
    "url": "",
    "categories": ["print", "graphics"],
    "year": "",
    "services": [],
    "excerpt": "Kinderveranstaltungen im Land Niederösterreich Folder",
    "text": "",
    "cover": "/projekte/eventkompass-k4k/01-cover.png",
    "images": [
      "/projekte/eventkompass-k4k/01-cover.png",
      "/projekte/eventkompass-k4k/02.jpg",
      "/projekte/eventkompass-k4k/03.png",
      "/projekte/eventkompass-k4k/04.png"
    ],
"clients": ["Land Niederösterreich"]

  },
  {
    "slug": "ksw-lesezeichen",
    "title": "Lesezeichen KSW",
    "url": "",
    "categories": ["print", "graphics"],
    "year": "",
    "services": [],
    "excerpt": "Lesezeichen für die KSW Kammer der Steuerberater und Wirtschaftsprüfer",
    "text": "",
    "cover": "/projekte/ksw-lesezeichen/01-cover.png",
    "images": [
      "/projekte/ksw-lesezeichen/01-cover.png",
      "/projekte/ksw-lesezeichen/02.png",
      "/projekte/ksw-lesezeichen/03.png"
    ],
"clients": ["KSW Kammer der Steuerberater und Wirtschaftsprüfer"]

  },
  {
    "slug": "rollup-ksw-3",
    "title": "Rollup KSW",
    "url": "",
    "categories": ["print", "graphics"],
    "year": "",
    "services": [],
    "excerpt": "Roll Ups für eine Veranstalltung des KSW Kammer der Steuerberater und Wirtschaftsprüfer",
    "text": "",
    "cover": "/projekte/rollup-ksw-3/01-cover.png",
    "images": [
      "/projekte/rollup-ksw-3/01-cover.png",
      "/projekte/rollup-ksw-3/02.png",
      "/projekte/rollup-ksw-3/03.png"
    ],
"clients": ["KSW Kammer der Steuerberater und Wirtschaftsprüfer"]

  },
  {
    "slug": "rollup-ksw-2",
    "title": "Rollup KSW",
    "url": "",
    "categories": ["print", "graphics"],
    "year": "",
    "services": [],
    "excerpt": "Roll Ups für eine Veranstalltung des KSW Kammer der Steuerberater und Wirtschaftsprüfer",
    "text": "",
    "cover": "/projekte/rollup-ksw-2/01-cover.png",
    "images": [
      "/projekte/rollup-ksw-2/01-cover.png",
      "/projekte/rollup-ksw-2/02.png",
      "/projekte/rollup-ksw-2/03.png",
      "/projekte/rollup-ksw-2/04.png"
    ],
"clients": ["KSW Kammer der Steuerberater und Wirtschaftsprüfer"]

  },
  {
    "slug": "wasserfall",
    "video": "/projekte/wasserfall/loop.mp4",
    "title": "Wasserfall",
    "url": "",
    "categories": ["video", "animation"],
    "year": "",
    "services": [],
    "excerpt": "Konzept und Idee für eigen Marketing  ",
    "text": "",
    "cover": "/projekte/wasserfall/01-cover.gif",
    "images": [
      "/projekte/wasserfall/01-cover.gif"
    ],
"clients": ["büro flatland"]

  },
  {
    "slug": "logo-flatland",
    "title": "Logo Flatland",
    "url": "",
    "categories": ["graphics", "logo"],
    "year": "",
    "services": [],
    "excerpt": "spielereien für ein LOG Entwurf",
    "text": "",
    "cover": "/projekte/logo-flatland/01-cover.png",
    "images": [
      "/projekte/logo-flatland/01-cover.png",
      "/projekte/logo-flatland/02.png",
      "/projekte/logo-flatland/03.png",
      "/projekte/logo-flatland/04.png",
      "/projekte/logo-flatland/05.png",
      "/projekte/logo-flatland/06.png",
      "/projekte/logo-flatland/08.png",
      "/projekte/logo-flatland/09.png",
      "/projekte/logo-flatland/10.png",
      "/projekte/logo-flatland/11.png",
      "/projekte/logo-flatland/13.png"
    ],
"clients": ["büro flatland"]
  },
  {
    "slug": "volleyballanimation",
    "title": "Volleyball Animation",
    "url": "",
    "categories": ["video", "animation"],
    "year": "",
    "services": [],
    "excerpt": "Inserts für Voleyballspiele mit Tabellen, Zeitlupen, Punktestand, usw...",
    "text": "",
    "cover": "/projekte/volleyballanimation/01-cover.gif",
    "images": [
      "/projekte/volleyballanimation/01-cover.gif"
    ],
"clients": ["Österreichischer Volleyball Verband"]
  },
  {
    "slug": "logo-skillsprout",
    "title": "Logo skillsprout",
    "url": "https://mischgo.com/portfolio_page/logo-skillsprout/",
    "categories": [
      "graphics",
      "logo"
    ],
    "year": "",
    "services": [],
    "excerpt": "Logo für SkillSprout ein Unternehmen für online Sportkurse für Kinder. Der Wunsch war das Wachsen und das Kindliche soll im Logo herüberkommen.",
    "cover": "/projekte/logo-skillsprout/01-cover.png",
    "images": [
      
      "/projekte/logo-skillsprout/01-cover.png",
      "/projekte/logo-skillsprout/03.png",
      "/projekte/logo-skillsprout/04.png",
      "/projekte/logo-skillsprout/05.png",
      "/projekte/logo-skillsprout/06.png",
      "/projekte/logo-skillsprout/07.png",
      "/projekte/logo-skillsprout/08.png",
      "/projekte/logo-skillsprout/09.png",
      "/projekte/logo-skillsprout/10.png",
      "/projekte/logo-skillsprout/11.png",
      "/projekte/logo-skillsprout/12.png",
      "/projekte/logo-skillsprout/13.png"

    ],
"clients": ["Skillsprout"]
  },
  {
    "slug": "folder-kammer-fuer-steuerberater-und-wirtschaftspruefer",
    "featured": true,
    "treatment": "editorial",
    "title": "folder kammer für steuerberater und wirtschaftsprüfer",
    "url": "https://mischgo.com/portfolio_page/folder-kammer-fuer-steuerberater-und-wirtschaftspruefer/",
    "categories": [
      "graphics"
    ],
    "year": "",
    "services": [],
    "excerpt": "Folder für den KSW (Kammer für Steuerberater und Wirtschaftsprüfer). Jugendliches, frischeres Design — der Folder soll Maturanten den Beruf des Steuerberaters und Wirtschaftsprüfers näherbringen.",
    "cover": "/projekte/folder-kammer-fuer-steuerberater-und-wirtschaftspruefer/01-cover.png",
    "images": [
      
      "/projekte/folder-kammer-fuer-steuerberater-und-wirtschaftspruefer/01-cover.png",
      "/projekte/folder-kammer-fuer-steuerberater-und-wirtschaftspruefer/03.png",
      "/projekte/folder-kammer-fuer-steuerberater-und-wirtschaftspruefer/04.png",
      "/projekte/folder-kammer-fuer-steuerberater-und-wirtschaftspruefer/05.png",
      "/projekte/folder-kammer-fuer-steuerberater-und-wirtschaftspruefer/06.png",
      "/projekte/folder-kammer-fuer-steuerberater-und-wirtschaftspruefer/07.png"

    ],
"clients": ["KSW Kammer der Steuerberater und Wirtschaftsprüfer"]

  },
  {
    "slug": "vg-getreideverarbeitung-folder",
    "title": "vg getreideverarbeitung FOLDER",
    "url": "https://mischgo.com/portfolio_page/vg-getreideverarbeitung-folder/",
    "categories": [
      "graphics",
      "magazine"
    ],
    "year": "",
    "services": [],
    "excerpt": "Folder für die VG Versuchsanstalt für Getreideverarbeitung. 6-seitiges Infomaterial.",
    "cover": "/projekte/vg-getreideverarbeitung-folder/01-cover.jpg",
    "images": [
      
      "/projekte/vg-getreideverarbeitung-folder/01-cover.jpg",
      "/projekte/vg-getreideverarbeitung-folder/03.jpg",
      "/projekte/vg-getreideverarbeitung-folder/04.jpg",
      "/projekte/vg-getreideverarbeitung-folder/05.jpg",
      "/projekte/vg-getreideverarbeitung-folder/06.jpg"

    ],
"clients": ["VG Getreideverarbeitung"]
  },
  {
    "slug": "athelthics-eyewear-ski-googles",
    "featured": true,
    "treatment": "video",
    "youtube": "h_i8XMTw84I",
    "title": "Athletics Eyewear Ski Goggles",
    "url": "https://mischgo.com/portfolio_page/athelthics-eyewear-ski-googles/",
    "categories": [
      "video"
    ],
    "year": "",
    "services": [],
    "excerpt": "Story-Format Videos für Instagram — Athletics Eyewear Ski Goggles Promotion.",
    "cover": "/projekte/athelthics-eyewear-ski-googles/01-cover.gif",
    "images": [
      "/projekte/athelthics-eyewear-ski-googles/01-cover.gif"
    ],
"clients": ["Athletics Eyewear"]
  },
  {
    "slug": "infografik",
    "title": "infografik",
    "url": "https://mischgo.com/portfolio_page/infografik/",
    "categories": [
      "graphics"
    ],
    "year": "",
    "services": [],
    "excerpt": "infografiken für Kultur 4 Kids Land Niederösterreich",
    "text": "infografik\nTags\nKultur 4 Kids\nLand Niederösterreich\nCategory\ngraphics\nAbout This Project\ninfografik für k4k niederösterreich",
    "cover": "/projekte/infografik/01-cover.png",
    "images": [
      
      "/projekte/infografik/01-cover.png",
      "/projekte/infografik/03.png",
      "/projekte/infografik/04.png",
      "/projekte/infografik/05.png",
      "/projekte/infografik/06.png",
      "/projekte/infografik/07.png"

    ],
"clients": ["Land Niederösterreich"]

  },
  {
    "slug": "zahntechnik-guenther",
    "title": "zahntechnik günther",
    "url": "https://mischgo.com/portfolio_page/zahntechnik-guenther/",
    "categories": [
      "graphics",
      "logo"
    ],
    "year": "",
    "services": [],
    "excerpt": "zahntechnik günther Logo Entwürfe",
    "text": "zahntechnik günther\nTags\nzahntechnik günther\nCategory\ngraphics\n,\nlogo\nAbout This Project\nlogo für zahntechnik",
    "cover": "/projekte/zahntechnik-guenther/01-cover.png",
    "images": [
      
      "/projekte/zahntechnik-guenther/01-cover.png",
      "/projekte/zahntechnik-guenther/03.png",
      "/projekte/zahntechnik-guenther/04.png",
      "/projekte/zahntechnik-guenther/05.png",
      "/projekte/zahntechnik-guenther/06.png",
      "/projekte/zahntechnik-guenther/07.png",
      "/projekte/zahntechnik-guenther/08.png",
      "/projekte/zahntechnik-guenther/09.png"

    ],
"clients": ["Zahntechnik Günther"]

  },
  {
    "slug": "dr-david-doerfler",
    "featured": true,
    "treatment": "video",
    "forceChapter": "graphics",
    "caseTitle": "Dr. David Dörfler",
    "video": "/projekte/dr-david-doerfler/loop.mp4",
    "title": "dr david dörfler",
    "url": "https://mischgo.com/portfolio_page/dr-david-doerfler/",
    "categories": [
      "graphics",
      "logo",
      "video",
      "web"
    ],
    "year": "",
    "services": [],
    "excerpt": " Dr. David Dörfler | Lungenfacharzt, Homepage und Drucksorten",
    "text": "dr david dörfler\nTags\ndr david dörfler\nCategory\ngraphics\n,\nlogo\n,\nvideo\n,\nweb\nAbout This Project\nDr. David Dörfler | Lungenfacharzt",
    "cover": "/projekte/dr-david-doerfler/01-cover.png",
    "images": [
      "/projekte/dr-david-doerfler/03.png",
      "/projekte/dr-david-doerfler/04.jpg"
    ],
"clients": ["Dr. David Dörfler"]

  },
  {
    "slug": "digital-campus-a1",
    "title": "digital campus A1",
    "url": "https://mischgo.com/portfolio_page/digital-campus-a1/",
    "categories": [
      "books",
      "graphics",
      "magazine"
    ],
    "year": "",
    "services": [],
    "excerpt": "digital campus A1 Heft",
    "text": "digital campus A1\nTags\nA1\nCategory\nbooks\n,\ngraphics\n,\nmagazine\nAbout This Project\nmagazin für das digital campus A1",
    "cover": "/projekte/digital-campus-a1/01-cover.png",
    "images": [
      
      "/projekte/digital-campus-a1/01-cover.png",
      "/projekte/digital-campus-a1/04.png",
      "/projekte/digital-campus-a1/05.png",
      "/projekte/digital-campus-a1/06.png",
      "/projekte/digital-campus-a1/07.png"

    ],
"clients": ["A1"]

  },
  {
    "slug": "kultur-4-kids",
    "featured": true,
    "treatment": "fullbleed",
    "title": "kultur 4 kids",
    "url": "https://mischgo.com/portfolio_page/kultur-4-kids/",
    "categories": [
      "graphics",
      "video"
    ],
    "year": "",
    "services": [],
    "excerpt": "Messestand mit Wänden und Video für kultur 4 kids  Land Niederösterreich",
    "text": "kultur 4 kids\nTags\nKultur 4 Kids\nLand Niederösterreich\nCategory\ngraphics\n,\nvideo\nAbout This Project\nMesseaufbau für kultur4 kids niederösterreich\nplakatwände\nbroschüre\nbeachflag\ngewinnbox gewinnkarten\nvideo",
    "cover": "/projekte/kultur-4-kids/01-cover.jpg",
    "images": [
      
      "/projekte/kultur-4-kids/01-cover.jpg",
      "/projekte/kultur-4-kids/03.jpg",
      "/projekte/kultur-4-kids/04.jpg",
      "/projekte/kultur-4-kids/05.png",
      "/projekte/kultur-4-kids/10.png",
      "/projekte/kultur-4-kids/11.png"

    ],
"clients": ["Land Niederösterreich"]

  },
  {
    "slug": "update",
    "featured": true,
    "treatment": "editorial",
    "title": "update",
    "url": "https://mischgo.com/portfolio_page/update/",
    "categories": [
      "books",
      "magazine"
    ],
    "year": "",
    "services": [],
    "excerpt": "Mietglieder zeitschrift für update KSW Kammer der Steuerberater und Wirtschaftsprüfern",
    "text": "update\nTags\nKSW Kammer der Steuerberater und Wirtschaftsprüfer\nCategory\nbooks\n,\nmagazine\nAbout This Project\nup:date\nMitgliederzeitschrift der Kammer\nder Steuerberater:innen und Wirtschaftsprüfer:innen",
    "cover": "/projekte/update/01-cover.png",
    "images": [
      
      "/projekte/update/01-cover.png",
      "/projekte/update/03.jpg",
      "/projekte/update/04.jpg",
      "/projekte/update/05.jpg",
      "/projekte/update/06.jpg",
      "/projekte/update/07.jpg",
      "/projekte/update/08.jpg",
      "/projekte/update/09.jpg"

    ],
"clients": ["KSW Kammer der Steuerberater und Wirtschaftsprüfer"]

  },
  {
    "slug": "knaekke-brot",
    "title": "knäkke brot",
    "url": "https://mischgo.com/portfolio_page/knaekke-brot/",
    "categories": [
      "graphics",
      "logo"
    ],
    "year": "",
    "services": [],
    "excerpt": "knäkke brot entwurf Logo und verpackung",
    "cover": "/projekte/knaekke-brot/01-cover.png",
    "images": [
      "/projekte/knaekke-brot/01-cover.png",
      "/projekte/knaekke-brot/02.png",
      "/projekte/knaekke-brot/04.png",
      "/projekte/knaekke-brot/05.png",
      "/projekte/knaekke-brot/06.png",
      "/projekte/knaekke-brot/07.jpg",
      "/projekte/knaekke-brot/08.png"
    ],
"clients": ["Knäkke-Brot"]
  },
  {
    "slug": "grafik-inserts-animationen",
    "title": "grafik inserts animationen",
    "url": "https://mischgo.com/portfolio_page/grafik-inserts-animationen/",
    "categories": [
      "video"
    ],
    "year": "",
    "services": [],
    "excerpt": "grafik inserts animationen Österreichischer Volleyball Verband ",
    "text": "grafik inserts animationen\nTags\nÖsterreichischer Volleyball Verband\nCategory\nvideo\nAbout This Project\nanimieren der grafik inserats für live volleyball übertragung auf laola und ORF\nGestaltung der Grafiken von Brandsetter ( ausgenommen wipes die sind von Büro flatland)",
    "cover": "/projekte/grafik-inserts-animationen/01-cover.gif",
    "images": [
      "/projekte/grafik-inserts-animationen/01-cover.gif",
      "youtube:o0vIPQT4IH8"
    ],
"clients": ["Österreichischer Volleyball Verband"]

  },
  {
    "slug": "auto-eod",
    "hidden": true,
    "title": "auto EOD",
    "url": "https://mischgo.com/portfolio_page/auto-eod/",
    "categories": [
      "graphics"
    ],
    "year": "",
    "services": [],
    "excerpt": "Fuhrpark EOD Munitionsbergung ",
    "text": "auto EOD\nTags\nEOD munitionsbergung\nCategory\ngraphics\nAbout This Project\nAuto Gestaltung für EOD Munitionsbergung",
    "cover": "/projekte/auto-eod/01-cover.jpg",
    "images": [
      
      "/projekte/auto-eod/01-cover.jpg",
      "/projekte/auto-eod/03.jpg",
      "/projekte/auto-eod/04.jpg"

    ],
"clients": ["EOD Munitionsbergung"]

  },
  {
    "slug": "wave-logo",
    "title": "wave logo",
    "url": "https://mischgo.com/portfolio_page/wave-logo/",
    "categories": [
      "graphics",
      "logo"
    ],
    "year": "",
    "services": [],
    "excerpt": "wave logo, double surf pool, Logo für eine statische SURF Welle",
    "text": "wave logo\nTags\ndouble surf pool\nCategory\ngraphics\n,\nlogo\nAbout This Project\nLogo für eine statische SURF welle\nNAMESMÖGLICHKEITEN\nDROP IN\n2 WAVES\nBARREL SURF",
    "cover": "/projekte/wave-logo/01-cover.png",
    "images": [
      
      "/projekte/wave-logo/01-cover.png",
      "/projekte/wave-logo/04.png",
      "/projekte/wave-logo/05.png",
      "/projekte/wave-logo/06.png",
      "/projekte/wave-logo/07.png",
      "/projekte/wave-logo/08.png",
      "/projekte/wave-logo/09.png",
      "/projekte/wave-logo/10.png",
      "/projekte/wave-logo/11.png",
      "/projekte/wave-logo/12.png"

    ],
"clients": ["Double Surf Pool"]

  },
  {
    "slug": "kneipp-bewegt-magazin-entwurf",
    "title": "kneipp bewegt Magazin Entwurf",
    "url": "https://mischgo.com/portfolio_page/kneipp-bewegt-magazin-entwurf/",
    "categories": [
      "books",
      "graphics",
      "magazine"
    ],
    "year": "",
    "services": [],
    "excerpt": "Teilnahme Pitch Entwurf für das bewegt Magazin des Kneipp Verlags",
    "text": "kneipp bewegt Magazin Entwurf\nTags\nkneipp Magazin\nCategory\nbooks\n,\ngraphics\n,\nmagazine\nAbout This Project\nTeilnahme Pitch Entwurf für das bewegt Magazin des Kneipp Verlags",
    "cover": "/projekte/kneipp-bewegt-magazin-entwurf/01-cover.jpg",
    "images": [
      
      "/projekte/kneipp-bewegt-magazin-entwurf/01-cover.jpg",
      "/projekte/kneipp-bewegt-magazin-entwurf/04.jpg",
      "/projekte/kneipp-bewegt-magazin-entwurf/05.jpg",
      "/projekte/kneipp-bewegt-magazin-entwurf/06.jpg",
      "/projekte/kneipp-bewegt-magazin-entwurf/07.jpg",
      "/projekte/kneipp-bewegt-magazin-entwurf/08.jpg",
      "/projekte/kneipp-bewegt-magazin-entwurf/09.jpg",
      "/projekte/kneipp-bewegt-magazin-entwurf/10.jpg",
      "/projekte/kneipp-bewegt-magazin-entwurf/11.jpg",
      "/projekte/kneipp-bewegt-magazin-entwurf/12.jpg",
      "/projekte/kneipp-bewegt-magazin-entwurf/13.jpg",
      "/projekte/kneipp-bewegt-magazin-entwurf/14.jpg",
      "/projekte/kneipp-bewegt-magazin-entwurf/15.jpg",
      "/projekte/kneipp-bewegt-magazin-entwurf/16.jpg"

    ],
"clients": ["Kneipp Magazin"]

  },
  {
    "slug": "social-media",
    "hidden": true,
    "title": "social media Die schöhnheitschirurgin",
    "url": "https://mischgo.com/portfolio_page/social-media/",
    "categories": [
      "graphics",
      "social media"
    ],
    "year": "",
    "services": [],
    "excerpt": "social media Die schöhnheitschirurgin Apfolterer Post für die Schönheistchirurgin Instagram",
    "text": "social media Die schöhnheitschirurgin\nTags\ndie schöhnheitschirurgin\nCategory\ngraphics\n,\nsocial media\nAbout This Project\neinige Post für die Schönheistchirurgin\nInstagram",
    "cover": "/projekte/social-media/01-cover.jpg",
    "images": [
      
      "/projekte/social-media/01-cover.jpg",
      "/projekte/social-media/03.jpg",
      "/projekte/social-media/04.jpg",
      "/projekte/social-media/05.jpg",
      "/projekte/social-media/06.jpg",
      "/projekte/social-media/07.jpg"

    ],
"clients": ["Die Schönheitschirurgin Apfolterer"]

  },
  {
    "slug": "logo-die-schoenheitschirurgin",
    "title": "LOGO die Schönheitschirurgin",
    "url": "https://mischgo.com/portfolio_page/logo-die-schoenheitschirurgin/",
    "categories": [
      "graphics",
      "logo"
    ],
    "year": "",
    "services": [],
    "excerpt": "LOGO die Schönheitschirurgin Apfolterer",
    "cover": "/projekte/logo-die-schoenheitschirurgin/01-cover.png",
    "images": [
      
      "/projekte/logo-die-schoenheitschirurgin/01-cover.png",
      "/projekte/logo-die-schoenheitschirurgin/03.png",
      "/projekte/logo-die-schoenheitschirurgin/04.png",
      "/projekte/logo-die-schoenheitschirurgin/05.png",
      "/projekte/logo-die-schoenheitschirurgin/06.png"

    ],
"clients": ["Die Schönheitschirurgin Apfolterer"]

  },
  {
    "slug": "preisfolder-beauty",
    "hidden": true,
    "title": "preisfolder BEAUTY",
    "url": "https://mischgo.com/portfolio_page/preisfolder-beauty/",
    "categories": [
      "books",
      "graphics"
    ],
    "year": "",
    "services": [],
    "excerpt": "preisfolder BEAUTY DIE SCHÖNHEITSCHIRURGIN VARIANTEN",
    "text": "preisfolder BEAUTY\nTags\ndie schöhnheitschirurgin\nCategory\nbooks\n,\ngraphics\nAbout This Project\nPreisliste für DIE SCHÖNHEITSCHIRURGIN\n2 VARIANTEN",
    "cover": "/projekte/preisfolder-beauty/01-cover.png",
    "images": [
      
      "/projekte/preisfolder-beauty/01-cover.png",
      "/projekte/preisfolder-beauty/03.png",
      "/projekte/preisfolder-beauty/04.png",
      "/projekte/preisfolder-beauty/05.png",
      "/projekte/preisfolder-beauty/06.png",
      "/projekte/preisfolder-beauty/07.png",
      "/projekte/preisfolder-beauty/08.png",
      "/projekte/preisfolder-beauty/09.png"

    ],
"clients": ["Die Schönheitschirurgin Apfolterer"]

  },
  {
    "slug": "animierter-apfel",
    "hidden": true,
    "title": "animierter Apfel",
    "url": "https://mischgo.com/portfolio_page/animierter-apfel/",
    "categories": [
      "social media",
      "video"
    ],
    "year": "",
    "services": [],
    "excerpt": "animierter Apfel die schöhnheitschirurgin video für Instagram für eine botox behandlung",
    "text": "animierter Apfel\nTags\ndie schöhnheitschirurgin\nCategory\nsocial media\n,\nvideo\nAbout This Project\nvideo für Instagram\nfür eine botox behandlung",
    "cover": "/projekte/animierter-apfel/01-cover.gif",
    "images": [
      "/projekte/animierter-apfel/01-cover.gif"
    ],
"clients": ["Die Schönheitschirurgin Apfolterer"]

  },
  {
    "slug": "t-shirts",
    "title": "T-SHIRTs",
    "url": "https://mischgo.com/portfolio_page/t-shirts/",
    "categories": [
      "art",
      "graphics"
    ],
    "year": "",
    "services": [],
    "excerpt": "T-SHIRTs ENTWURF T-shirts für KLOSTERneuBURG",
    "text": "T-SHIRTs\nTags\nbrandsetter\nCategory\nart\n,\ngraphics\nAbout This Project\nENTWURF T-shirts für KLOSTERneuBURG",
    "cover": "/projekte/t-shirts/01-cover.png",
    "images": [
      
      "/projekte/t-shirts/01-cover.png",
      "/projekte/t-shirts/03.png",
      "/projekte/t-shirts/04.png",
      "/projekte/t-shirts/05.png",
      "/projekte/t-shirts/06.png",
      "/projekte/t-shirts/07.png",
      "/projekte/t-shirts/08.png"

    ],
"clients": ["Brandsetter"]

  },
  {
    "slug": "auslage-beauty",
    "featured": true,
    "treatment": "fullbleed",
    "caseTitle": "Die Schönheitschirurgin",
    "slim": true,
    "title": "AUSLAGE BEAUTY",
    "url": "https://mischgo.com/portfolio_page/auslage-beauty/",
    "categories": [
      "graphics"
    ],
    "year": "",
    "services": [],
    "excerpt": "Auslagengestaltung für eine Schönheitschirurgin. Blätter auf Innen- und Außenseite für einen räumlichen Effekt. Schrift in Spiegelfolie und Matt-Weiß. In der Auslage war ein Fernseher eingeplant.",
    "text": "AUSLAGE BEAUTY\nTags\ndie schöhnheitschirurgin\nCategory\ngraphics\nAbout This Project\nauslagen gestaltung für eine schöhnheitschirurgin\nes war geplant ein paar blätter auf die innenseite ein paar auf die außenseite zu kleben um dadurch noch einen räumlichen Effekt zu erzielen\nschrift teilweise in spiegelfolie und in matt weiß\nin der auslage war ein fernseher eingeplant : die mit dem magenta rechteck markierte stelle",
    "cover": "/projekte/auslage-beauty/01-cover.jpg",
    "images": [
      
      "/projekte/auslage-beauty/01-cover.jpg",
      "/projekte/auslage-beauty/03.png",
      "/projekte/auslage-beauty/04.png",
      "/projekte/auslage-beauty/05.jpg",
      "/projekte/auslage-beauty/06.jpg",
      "/projekte/auslage-beauty/07.jpg",
      "/projekte/auslage-beauty/08.jpg",
      "/projekte/auslage-beauty/09.jpg",
      "/projekte/auslage-beauty/10.jpg",
      "/projekte/auslage-beauty/11.jpg",
      "/projekte/auslage-beauty/12.jpg",
      "/projekte/auslage-beauty/13.png",
      "/projekte/social-media/01-cover.jpg",
      "/projekte/social-media/03.jpg",
      "/projekte/social-media/04.jpg",
      "/projekte/social-media/05.jpg",
      "/projekte/social-media/06.jpg",
      "/projekte/social-media/07.jpg",
      "/projekte/social-media-sabine-apfolterer/01-cover.mp4",
      "/projekte/social-media-sabine-apfolterer/03.jpg",
      "/projekte/social-media-sabine-apfolterer/04.mp4",
      "/projekte/social-media-sabine-apfolterer/05.mp4",
      "/projekte/social-media-sabine-apfolterer/06.mp4",
      "/projekte/social-media-sabine-apfolterer/07.mp4",
      "/projekte/social-media-sabine-apfolterer/08.mp4",
      "/projekte/social-media-sabine-apfolterer/09.mp4",
      "/projekte/social-media-sabine-apfolterer/11.mp4",
      "/projekte/preisfolder-beauty/01-cover.png",
      "/projekte/preisfolder-beauty/03.png",
      "/projekte/preisfolder-beauty/04.png",
      "/projekte/preisfolder-beauty/05.png",
      "/projekte/preisfolder-beauty/06.png",
      "/projekte/preisfolder-beauty/07.png",
      "/projekte/preisfolder-beauty/08.png",
      "/projekte/preisfolder-beauty/09.png",
      "/projekte/animierter-apfel/01-cover.mp4"
    ],
"clients": ["Die Schönheitschirurgin Apfolterer"]

  },
  {
    "slug": "label-klosterneuburg",
    "title": "label klosterneuburg",
    "url": "https://mischgo.com/portfolio_page/label-klosterneuburg/",
    "categories": [
      "graphics",
      "logo"
    ],
    "year": "",
    "services": [],
    "excerpt": "Label-Entwurf für Klosterneuburg T-Shirts.",
    "text": "label klosterneuburg\nTags\nbrandsetter\nCategory\ngraphics\n,\nlogo\nAbout This Project\nlabel Entwurf für KLOSTERNEUBURG\nfür die T-SHIRTS\nund die T-shirts für KLOSTERNEUBURG",
    "cover": "/projekte/label-klosterneuburg/01-cover.png",
    "images": [
      
      "/projekte/label-klosterneuburg/01-cover.png",
      "/projekte/label-klosterneuburg/03.png",
      "/projekte/label-klosterneuburg/04.png",
      "/projekte/label-klosterneuburg/05.png",
      "/projekte/label-klosterneuburg/06.png"

    ],
"clients": ["Brandsetter"]

  },
  {
    "slug": "instagram-schoehnheitschirurgie-post",
    "title": "instagram schöhnheitschirurgie post",
    "url": "https://mischgo.com/portfolio_page/instagram-schoehnheitschirurgie-post/",
    "categories": [
      "video"
    ],
    "year": "",
    "services": [],
    "excerpt": "instagram schöhnheitschirurgie post short für Instagram",
    "text": "instagram schöhnheitschirurgie post\nTags\ndie schöhnheitschirurgin\nCategory\nvideo\nAbout This Project\nshort für Instagram",
    "cover": "/projekte/instagram-schoehnheitschirurgie-post/01-cover.gif",
    "images": [
      "/projekte/instagram-schoehnheitschirurgie-post/01-cover.gif"
    ],
"clients": ["Die Schönheitschirurgin Apfolterer"]

  },
  {
    "slug": "el-gourmet",
    "title": "el gourmet",
    "url": "https://mischgo.com/portfolio_page/el-gourmet/",
    "categories": [
      "graphics",
      "logo"
    ],
    "year": "",
    "services": [],
    "excerpt": "el gourmet di grillo Logo für Spanische Wurstspezialitäten",
    "text": "el gourmet\nTags\ndi grillo\nCategory\ngraphics\n,\nlogo\nAbout This Project\nLogo für Spanische Wurstspezialitäten",
    "cover": "/projekte/el-gourmet/01-cover.png",
    "images": [
      
      "/projekte/el-gourmet/01-cover.png",
      "/projekte/el-gourmet/03.png",
      "/projekte/el-gourmet/04.png",
      "/projekte/el-gourmet/05.png",
      "/projekte/el-gourmet/06.png",
      "/projekte/el-gourmet/07.png",
      "/projekte/el-gourmet/08.png",
      "/projekte/el-gourmet/09.png",
      "/projekte/el-gourmet/10.png",
      "/projekte/el-gourmet/11.png"

    ],
"clients": ["Di Grillo"]

  },
  
  {
    "slug": "social-media-sabine-apfolterer",
    "hidden": true,
    "title": "dr. sabine apfolterer",
    "url": "https://mischgo.com/portfolio_page/social-media-sabine-apfolterer/",
    "categories": [
      "graphics",
      "social media",
      "video"
    ],
    "year": "",
    "services": [],
    "excerpt": "dr. sabine apfolterer DIE SCHÖNHEITSCHIRURGIN Animationen für Instagram posts",
    "text": "dr. sabine apfolterer\nTags\ndie schöhnheitschirurgin\nCategory\ngraphics\n,\nsocial media\n,\nvideo\nAbout This Project\nbetreuung und content gestaltung für sabine apfolterer DIE SCHÖNHEITSCHIRURGIN\ngif Animationen für Instagram posts",
    "cover": "/projekte/social-media-sabine-apfolterer/01-cover.gif",
    "images": [
      "/projekte/social-media-sabine-apfolterer/01-cover.gif",
      "/projekte/social-media-sabine-apfolterer/03.jpg",
      "/projekte/social-media-sabine-apfolterer/04.gif",
      "/projekte/social-media-sabine-apfolterer/05.gif",
      "/projekte/social-media-sabine-apfolterer/06.gif",
      "/projekte/social-media-sabine-apfolterer/07.gif",
      "/projekte/social-media-sabine-apfolterer/08.gif",
      "/projekte/social-media-sabine-apfolterer/09.gif",
      "/projekte/social-media-sabine-apfolterer/11.gif"
    ],
"clients": ["Die Schönheitschirurgin Apfolterer"]

  },
  {
    "slug": "kiraly-logo",
    "title": "Kiraly LOGO",
    "url": "https://mischgo.com/portfolio_page/kiraly-logo/",
    "categories": [
      "graphics",
      "logo"
    ],
    "year": "",
    "services": [],
    "excerpt": "Kiraly LOGO, di grillo, Entwürfe für Verpackung diverser Wurstsorten aus Ungarn",
    "text": "Kiraly LOGO\nTags\ndi grillo\nCategory\ngraphics\n,\nlogo\nAbout This Project\nEntwürfe für Verpackung diverser Wurstsorten aus Ungarn",
    "cover": "/projekte/kiraly-logo/01-cover.png",
    "images": [
      
      "/projekte/kiraly-logo/01-cover.png",
      "/projekte/kiraly-logo/03.png",
      "/projekte/kiraly-logo/04.png",
      "/projekte/kiraly-logo/05.png",
      "/projekte/kiraly-logo/06.png",
      "/projekte/kiraly-logo/07.png"

    ],
"clients": ["Di Grillo"]

  },
  {
    "slug": "double-surf-pool",
    "title": "double surf pool",
    "url": "https://mischgo.com/portfolio_page/double-surf-pool/",
    "categories": [
      "graphics",
      "logo",
      "video"
    ],
    "year": "",
    "services": [],
    "excerpt": " ouble surf pool  stop motion video und logo entwürfe und eine event Einladungskarte für eine stand alone surf welle",
    "text": "double surf pool\nTags\ndouble surf pool\nCategory\ngraphics\n,\nlogo\n,\nvideo\nAbout This Project\ninsta stop motion video\nund logo entwürfe\nund eine event Einladungskarte\nfür eine stand alone surf welle",
    "cover": "/projekte/double-surf-pool/01-cover.gif",
    "images": [
      "/projekte/double-surf-pool/01-cover.gif",
      "/projekte/double-surf-pool/03.png",
      "/projekte/double-surf-pool/04.png",
      "/projekte/double-surf-pool/05.png",
      "/projekte/double-surf-pool/06.png",
      "/projekte/double-surf-pool/07.png",
      "/projekte/double-surf-pool/08.png",
      "/projekte/double-surf-pool/09.png",
      "/projekte/double-surf-pool/10.png",
      "/projekte/double-surf-pool/11.png",
      "/projekte/double-surf-pool/12.jpg"

    ],
"clients": ["Double Surf Pool"]

  },
  {
    "slug": "dr-said-albinni",
    "title": "dr. said albinni",
    "url": "https://mischgo.com/portfolio_page/dr-said-albinni/",
    "categories": [
      "graphics",
      "logo"
    ],
    "year": "",
    "services": [],
    "excerpt": " Logo Entwurf für OA Dr. Said Albinni",
    "text": "dr. said albinni\nTags\ndr said Albini\nCategory\ngraphics\n,\nlogo\nAbout This Project\nLogo Entwurf für\nOA Dr. Said Albinni",
    "cover": "/projekte/dr-said-albinni/01-cover.png",
    "images": [
      
      "/projekte/dr-said-albinni/01-cover.png",
      "/projekte/dr-said-albinni/03.png",
      "/projekte/dr-said-albinni/11.png",
      "/projekte/dr-said-albinni/12.png",
      "/projekte/dr-said-albinni/13.png"

    ],
"clients": ["Dr. Said Albinni"]

  },
  {
    "slug": "painting-into-picture-animation",
    "title": "painting into picture animation",
    "url": "https://mischgo.com/portfolio_page/painting-into-picture-animation/",
    "categories": [
      "video"
    ],
    "year": "",
    "services": [],
    "excerpt": "painting into picture animation, test for painting into picture animation instagramm. pimping up an old picture for instagram purpose",
    "text": "painting into picture animation\nTags\nbrandsetter\nCategory\nvideo\nAbout This Project\ntest for painting into picture animation inst.. pimping up an old picture for instagram purpose",
    "cover": "/projekte/painting-into-picture-animation/01-cover.gif",
    "images": [
      "/projekte/painting-into-picture-animation/01-cover.gif"
    ],
"clients": ["Brandsetter"]

  },
  {
    "slug": "eod-munitionsbergung",
    "hidden": true,
    "title": "EOD MUNITIONSBERGUNG",
    "url": "https://mischgo.com/portfolio_page/eod-munitionsbergung/",
    "categories": [
      "graphics",
      "web"
    ],
    "year": "",
    "services": [],
    "excerpt": "EOD MUNITIONSBERGUNG logo entwürfe plakte homepage heferl 😉",
    "text": "EOD MUNITIONSBERGUNG\nTags\nEOD munitionsbergung\nCategory\ngraphics\n,\nweb\nAbout This Project\nEOD MUNITIONSBERGUNG\nlogo entwürfe\nplakte\nhomepage\nheferl 😉",
    "cover": "/projekte/eod-munitionsbergung/01-cover.png",
    "images": [
      
      "/projekte/eod-munitionsbergung/01-cover.png",
      "/projekte/eod-munitionsbergung/03.jpg",
      "/projekte/eod-munitionsbergung/04.png",
      "/projekte/eod-munitionsbergung/05.png",
      "/projekte/eod-munitionsbergung/06.png",
      "/projekte/eod-munitionsbergung/07.png",
      "/projekte/eod-munitionsbergung/08.png",
      "/projekte/eod-munitionsbergung/10.png",
      "/projekte/eod-munitionsbergung/12.png",
      "/projekte/eod-munitionsbergung/14.png"

    ],
"clients": ["EOD Munitionsbergung"]

  },
  {
    "slug": "muttertagskarte",
    "title": "MuttertagsKarte",
    "url": "https://mischgo.com/portfolio_page/muttertagskarte/",
    "categories": [
      "graphics",
      "magazine"
    ],
    "year": "",
    "services": [],
    "excerpt": "MuttertagsKarte für den News Verlag als Beilage",
    "cover": "/projekte/muttertagskarte/01-cover.jpg",
    "images": [
      "/projekte/muttertagskarte/01-cover.jpg",
      "/projekte/muttertagskarte/03.jpg",
      "/projekte/muttertagskarte/04.jpg"
    ],
"clients": ["NEWS Verlag"]

  },
  {
    "slug": "hans-weigand-panorama",
    "title": "Hans Weigand Panorama",
    "url": "https://mischgo.com/portfolio_page/hans-weigand-panorama/",
    "categories": [
      "books"
    ],
    "year": "",
    "services": [],
    "excerpt": "Hans Weigand Panorama Buch mit Ausklappbildern",
    "cover": "/projekte/hans-weigand-panorama/01-cover.jpg",
    "images": [
      "/projekte/hans-weigand-panorama/01-cover.jpg",
      "/projekte/hans-weigand-panorama/03.jpg",
      "/projekte/hans-weigand-panorama/04.jpg",
      "/projekte/hans-weigand-panorama/05.jpg",
      "/projekte/hans-weigand-panorama/06.jpg",
      "/projekte/hans-weigand-panorama/07.jpg",
      "/projekte/hans-weigand-panorama/08.jpg",
      "/projekte/hans-weigand-panorama/09.jpg",
      "/projekte/hans-weigand-panorama/10.jpg",
      "/projekte/hans-weigand-panorama/11.jpg",
      "/projekte/hans-weigand-panorama/12.jpg",
      "/projekte/hans-weigand-panorama/13.jpg"
    ],
"clients": ["Hans Weigand"]

  },
  {
    "slug": "mccarthy",
    "title": "McCarthy",
    "url": "https://mischgo.com/portfolio_page/mccarthy/",
    "categories": [
      "books"
    ],
    "year": "",
    "services": [],
    "excerpt": "McCarthy Buch",
    "cover": "/projekte/mccarthy/01-cover.png",
    "images": [
      "/projekte/mccarthy/01-cover.png",
      "/projekte/mccarthy/02.png",
      "/projekte/mccarthy/03.jpg",
      "/projekte/mccarthy/04.jpg",
      "/projekte/mccarthy/05.jpg",
      "/projekte/mccarthy/07.jpg"
    ],
"clients": ["Sammlung Friedrichshof"]

  },
  {
    "slug": "hans-weigand",
    "title": "Hans Weigand",
    "url": "https://mischgo.com/portfolio_page/hans-weigand/",
    "categories": [
      "books"
    ],
    "year": "",
    "services": [],
    "excerpt": "Hans Weigand Neue Galerie Graz Kunstraum Innsbruck Verlag der Buchhandlung Walther König",
    "text": "Hans Weigand\nTags\nhans Weigand\nCategory\nbooks\nAbout This Project\nHans Weigand\nNeue Galerie Graz\nKunstraum Innsbruck\nVerlag der Buchhandlung Walther König",
    "cover": "/projekte/hans-weigand/01-cover.jpg",
    "images": [
      
      "/projekte/hans-weigand/01-cover.jpg",
      "/projekte/hans-weigand/03.jpg",
      "/projekte/hans-weigand/04.jpg",
      "/projekte/hans-weigand/05.jpg",
      "/projekte/hans-weigand/06.jpg",
      "/projekte/hans-weigand/07.jpg",
      "/projekte/hans-weigand/08.jpg"

    ],
"clients": ["Hans Weigand"]

  },
  {
    "slug": "heritrage",
    "title": "heritrage",
    "url": "https://mischgo.com/portfolio_page/heritrage/",
    "categories": [
      "books"
    ],
    "year": "",
    "services": [],
    "excerpt": "heritrage schlebrügge.editor learning matters Buch",
    "text": "heritrage\nTags\nschlebrügge.editor\nCategory\nbooks\nAbout This Project\nheritrage\nlearning matters\nschlebrügge editor\ngraphic design albert mayr",
    "cover": "/projekte/heritrage/01-cover.jpg",
    "images": [
      
      "/projekte/heritrage/01-cover.jpg",
      "/projekte/heritrage/03.jpg",
      "/projekte/heritrage/04.jpg",
      "/projekte/heritrage/05.jpg",
      "/projekte/heritrage/06.jpg",
      "/projekte/heritrage/07.jpg",
      "/projekte/heritrage/08.jpg"

    ],
"clients": ["schlebrügge.editor"]

  },
  {
    "slug": "magazin-lust-aufs-leben",
    "title": "magazin Lust aufs Leben",
    "url": "https://mischgo.com/portfolio_page/magazin-lust-aufs-leben/",
    "categories": [
      "books",
      "graphics",
      "magazine"
    ],
    "year": "",
    "services": [],
    "excerpt": "magazin Lust aufs Leben für den NEWS Verlag",
    "text": "magazin Lust aufs Leben\nTags\nnewsVerlag\nCategory\nbooks\n,\ngraphics\n,\nmagazine\nAbout This Project\nneugestaltung des magazin Lust aufs Leben",
    "cover": "/projekte/magazin-lust-aufs-leben/01-cover.jpg",
    "images": [
      
      "/projekte/magazin-lust-aufs-leben/01-cover.jpg",
      "/projekte/magazin-lust-aufs-leben/03.jpg",
      "/projekte/magazin-lust-aufs-leben/04.jpg",
      "/projekte/magazin-lust-aufs-leben/05.jpg",
      "/projekte/magazin-lust-aufs-leben/06.jpg",
      "/projekte/magazin-lust-aufs-leben/07.jpg",
      "/projekte/magazin-lust-aufs-leben/08.jpg",
      "/projekte/magazin-lust-aufs-leben/09.jpg"

    ],
"clients": ["NEWS Verlag"]

  },
  {
    "slug": "diverse-logo-entwuerfe",
    "featured": true,
    "treatment": "logowall",
    "title": "diverse logo entwürfe",
    "url": "https://mischgo.com/portfolio_page/diverse-logo-entwuerfe/",
    "categories": [
      "graphics",
      "logo"
    ],
    "year": "",
    "services": [],
    "excerpt": "diverse logo entwürfe für diverse firmen und personen",
    "text": "diverse logo entwürfe\nCategory\ngraphics\n,\nlogo\nAbout This Project\nlogo entwürfe für diverse firmen und personen",
    "cover": "/projekte/diverse-logo-entwuerfe/01-cover.jpg",
    "images": [
      "/projekte/diverse-logo-entwuerfe/01-cover.jpg",
      "/projekte/diverse-logo-entwuerfe/23.png",
      "/projekte/diverse-logo-entwuerfe/25.png",
      "/projekte/diverse-logo-entwuerfe/03.jpg",
      "/projekte/diverse-logo-entwuerfe/27.png",
      "/projekte/diverse-logo-entwuerfe/30.png",
      "/projekte/diverse-logo-entwuerfe/31.png",
      "/projekte/diverse-logo-entwuerfe/32.png",
      "/projekte/diverse-logo-entwuerfe/35.png",
      "/projekte/diverse-logo-entwuerfe/19.png",
      "/projekte/diverse-logo-entwuerfe/36.png",
      "/projekte/diverse-logo-entwuerfe/05.jpg",
      "/projekte/diverse-logo-entwuerfe/37.png",
      "/projekte/diverse-logo-entwuerfe/43.png",
      "/projekte/diverse-logo-entwuerfe/45.png",
      "/projekte/diverse-logo-entwuerfe/46.png",
      "/projekte/diverse-logo-entwuerfe/54.png",
      "/projekte/diverse-logo-entwuerfe/56.png",
      "/projekte/diverse-logo-entwuerfe/20.png",
      "/projekte/diverse-logo-entwuerfe/15.jpg",
      "/projekte/diverse-logo-entwuerfe/58.png",
      "/projekte/logo-skillsprout/01-cover.png",
      "/projekte/wireg/04.png",
      "/projekte/siliasstueberl/01-cover.png",
      "/projekte/zahntechnik-guenther/01-cover.png",
      "/projekte/diverse-logo-entwuerfe/17.jpg",
      "/projekte/diverse-logo-entwuerfe/21.png"
    ],
"clients": ["büro flatland"]

  },
  {
    "slug": "salon-kunst-wien",
    "title": "salon kunst wien",
    "url": "https://mischgo.com/portfolio_page/salon-kunst-wien/",
    "categories": [
      "graphics",
      "logo"
    ],
    "year": "",
    "services": [],
    "excerpt": "salon kunst wien",
    "cover": "/projekte/salon-kunst-wien/01-cover.jpg",
    "images": [
      "/projekte/salon-kunst-wien/01-cover.jpg",
      "/projekte/salon-kunst-wien/03.png",
      "/projekte/salon-kunst-wien/04.jpg",
      "/projekte/salon-kunst-wien/05.jpg"
    ],
"clients": ["Salon Kunst"]

  },
  {
    "slug": "fratelli",
    "title": "fratelli",
    "url": "https://mischgo.com/portfolio_page/fratelli/",
    "categories": [
      "graphics",
      "logo"
    ],
    "year": "",
    "services": [],
    "excerpt": "fratelli entwürfe für einen Eissalon",
    "cover": "/projekte/fratelli/01-cover.jpg",
    "images": [
      "/projekte/fratelli/01-cover.jpg",
      "/projekte/fratelli/03.jpg",
      "/projekte/fratelli/04.jpg",
      "/projekte/fratelli/05.jpg",
      "/projekte/fratelli/06.png",
      "/projekte/fratelli/07.jpg",
      "/projekte/fratelli/08.jpg",
      "/projekte/fratelli/09.jpg",
      "/projekte/fratelli/10.png",
      "/projekte/fratelli/11.png"
    ],
"clients": ["Fratelli"]

  },
  {
    "slug": "dotkind",
    "title": "dotkind",
    "url": "https://mischgo.com/portfolio_page/dotkind/",
    "categories": [
      "graphics",
      "logo"
    ],
    "year": "",
    "services": [],
    "excerpt": "dotkind, entwürfe für ein Kindermoden geschäft",
    "cover": "/projekte/dotkind/01-cover.png",
    "images": [
      "/projekte/dotkind/01-cover.png",
      "/projekte/dotkind/03.png",
      "/projekte/dotkind/04.png",
      "/projekte/dotkind/05.png",
      "/projekte/dotkind/06.jpg",
      "/projekte/dotkind/07.jpg"
    ],
"clients": ["Dotkind"]

  },
  {
    "slug": "west-kelly",
    "title": "Franz West Mike Kelly",
    "url": "https://mischgo.com/portfolio_page/west-kelly/",
    "categories": [
      "books"
    ],
    "year": "",
    "services": [],
    "excerpt": "Franz West Mike Kelly schlebrügge.editor January 03, 2016 ",
    "text": "Franz West Mike Kelly\nTags\nschlebrügge.editor\nCategory\nbooks\nDate\nJanuary 03, 2016\nAbout This Project\nvon jonny hawaii",
    "cover": "/projekte/west-kelly/01-cover.png",
    "images": [
      
      "/projekte/west-kelly/01-cover.png",
      "/projekte/west-kelly/03.jpg",
      "/projekte/west-kelly/04.jpg",
      "/projekte/west-kelly/05.jpg"

    ],
"clients": ["schlebrügge.editor"]

  },
  {
    "slug": "garten-magazin",
    "title": "GARTEN magazin",
    "url": "https://mischgo.com/portfolio_page/garten-magazin/",
    "categories": [
      "books",
      "graphics",
      "magazine"
    ],
    "year": "",
    "services": [],
    "excerpt": "GARTEN magazin NEWS Verlag, Beilage für NEWS WOMAN und TV MEDIA",
    "text": "GARTEN magazin\nTags\nnewsVerlag\nCategory\nbooks\n,\ngraphics\n,\nmagazine\nAbout This Project\nGarten magazin\nBeilage\nfür NEWS\nWOMAN\nund TV MEDIA",
    "cover": "/projekte/garten-magazin/01-cover.jpg",
    "images": [
      
      "/projekte/garten-magazin/01-cover.jpg",
      "/projekte/garten-magazin/03.jpg",
      "/projekte/garten-magazin/04.jpg",
      "/projekte/garten-magazin/05.jpg",
      "/projekte/garten-magazin/06.jpg",
      "/projekte/garten-magazin/07.jpg",
      "/projekte/garten-magazin/08.jpg",
      "/projekte/garten-magazin/09.jpg"

    ]
  },
  {
    "slug": "family-magazin",
    "title": "FAMILY magazin",
    "url": "https://mischgo.com/portfolio_page/family-magazin/",
    "categories": [
      "books",
      "graphics",
      "magazine"
    ],
    "year": "",
    "services": [],
    "excerpt": "FAMILY magazin NEWS Verlag, Beilage für NEWS WOMAN und TV MEDIA",
    "text": "FAMILY magazin\nTags\nnewsVerlag\nCategory\nbooks\n,\ngraphics\n,\nmagazine\nAbout This Project\nFAMILY magazin\nBeilage\nfür NEWS\nWOMAN\nund TV MEDIA",
    "cover": "/projekte/family-magazin/01-cover.jpg",
    "images": [
      
      "/projekte/family-magazin/01-cover.jpg",
      "/projekte/family-magazin/03.jpg",
      "/projekte/family-magazin/04.jpg",
      "/projekte/family-magazin/05.jpg",
      "/projekte/family-magazin/06.jpg",
      "/projekte/family-magazin/07.jpg",
      "/projekte/family-magazin/08.jpg"

    ],
"clients": ["NEWS Verlag"]

  },
  {
    "slug": "hans-weigand-surfing",
    "title": "Hans Weigand surfing",
    "url": "https://mischgo.com/portfolio_page/hans-weigand-surfing/",
    "categories": [
      "books"
    ],
    "year": "",
    "services": [],
    "excerpt": "Hans Weigand surfing 21erHaus Hans Weigand „surfing“ Ausstellungskatalog im 21er Haus des Belvederes Wien vom 17 Juni bis 13 September\ngrafik: albert mayr",
    "text": "Hans Weigand surfing\nTags\n21erHaus\nCategory\nbooks\nAbout This Project\nHans Weigand „surfing“\nAusstellungskatalog im 21er Haus des Belvederes Wien\nvom 17 Juni bis 13 September\ngrafik: albert mayr",
    "cover": "/projekte/hans-weigand-surfing/01-cover.jpg",
    "images": [
      
      "/projekte/hans-weigand-surfing/01-cover.jpg",
      "/projekte/hans-weigand-surfing/03.jpg",
      "/projekte/hans-weigand-surfing/04.jpg",
      "/projekte/hans-weigand-surfing/05.jpg",
      "/projekte/hans-weigand-surfing/06.jpg",
      "/projekte/hans-weigand-surfing/07.jpg",
      "/projekte/hans-weigand-surfing/08.jpg",
      "/projekte/hans-weigand-surfing/09.jpg",
      "/projekte/hans-weigand-surfing/10.jpg",
      "/projekte/hans-weigand-surfing/11.jpg",
      "/projekte/hans-weigand-surfing/12.jpg"

    ],
"clients": ["Hans Weigand", "21erHaus"]

  },
  {
    "slug": "wiener-aktionismus",
    "featured": true,
    "treatment": "centered",
    "title": "Wiener Aktionismus",
    "url": "https://mischgo.com/portfolio_page/wiener-aktionismus/",
    "categories": [
      "books"
    ],
    "year": "",
    "services": [],
    "excerpt": "Wiener Aktionismus Kunst und Aufbruch im Wien der 1960er-Jahre Gebundene Ausgabe – 1. Dezember 2011",
    "cover": "/projekte/wiener-aktionismus/01-cover.png",
    "images": [
      "/projekte/wiener-aktionismus/01-cover.png",
      "/projekte/wiener-aktionismus/03.jpg",
      "/projekte/wiener-aktionismus/04.jpg",
      "/projekte/wiener-aktionismus/05.jpg",
      "/projekte/wiener-aktionismus/06.jpg",
      "/projekte/wiener-aktionismus/07.jpg",
      "/projekte/wiener-aktionismus/08.jpg",
      "/projekte/wiener-aktionismus/09.jpg"
    ],
"clients": ["mumok"]

  },
  {
    "slug": "h4k2",
    "title": "h4k2",
    "url": "https://mischgo.com/portfolio_page/h4k2/",
    "categories": [
      "graphics",
      "logo"
    ],
    "year": "",
    "services": [],
    "excerpt": "h4k2 CD COVER",
    "cover": "/projekte/h4k2/01-cover.jpg",
    "images": [
      "/projekte/h4k2/01-cover.jpg",
      "/projekte/h4k2/03.jpg"
    ],
"clients": ["h4k2 BAND"]

  },
  {
    "slug": "modelling-space",
    "title": "Modelling Space",
    "url": "https://mischgo.com/portfolio_page/modelling-space/",
    "categories": [
      "books"
    ],
    "year": "",
    "services": [],
    "excerpt": "MODELLING SPACE: 10th Anniversary Kiesler Foundation Vienna / 10 Jahre Kiesler Stiftung Wien Taschenbuch – Ungekürzte Ausgabe, 21. September 2009",
    "cover": "/projekte/modelling-space/01-cover.jpg",
    "images": [
      "/projekte/modelling-space/01-cover.jpg",
      "/projekte/modelling-space/03.jpg",
      "/projekte/modelling-space/04.jpg"
    ]
  },
  {
    "slug": "katalog-brener-schurz",
    "title": "Katalog Brener Schurz Ausstellung Friedrichshof",
    "url": "https://mischgo.com/portfolio_page/katalog-brener-schurz/",
    "categories": [
      "books"
    ],
    "year": "",
    "services": [],
    "excerpt": "Katalog Brener Schurz",
    "text": "Katalog Brener Schurz",
    "cover": "/projekte/katalog-brener-schurz/01-cover.jpg",
    "images": [
      
      "/projekte/katalog-brener-schurz/01-cover.jpg",
      "/projekte/katalog-brener-schurz/03.jpg",
      "/projekte/katalog-brener-schurz/04.jpg",
      "/projekte/katalog-brener-schurz/05.jpg"

    ], 
"clients": ["Sammlung Friedrichshof"]

  },
  {
    "slug": "wireg",
    "featured": true,
    "treatment": "fullbleed",
    "title": "WIREG",
    "url": "https://mischgo.com/portfolio_page/wireg/",
    "categories": [
      "graphics",
      "logo",
      "web"
    ],
    "year": "",
    "services": [],
    "excerpt": "WIREG gestaltung der kompletten CI Logo Fasade LKws briefpapier usw...",
    "cover": "/projekte/wireg/01-cover.jpg",
    "images": [
      
      "/projekte/wireg/01-cover.jpg",
      "/projekte/wireg/03.jpg",
      "/projekte/wireg/04.png",
      "/projekte/wireg/05.png",
      "/projekte/wireg/06.png",
      "/projekte/wireg/07.png",
      "/projekte/wireg/08.png",
      "/projekte/wireg/09.jpg",
      "/projekte/wireg/10.jpg",
      "/projekte/wireg/11.jpg",
      "/projekte/wireg/12.jpg",
      "/projekte/wireg/13.jpg",
      "/projekte/wireg/14.jpg"

    ],
"clients": ["Wireg"]

  },
  {
    "slug": "leben-magazin",
    "title": "LEBEN Magazin",
    "url": "https://mischgo.com/portfolio_page/leben-magazin/",
    "categories": [
      "books",
      "graphics",
      "magazine"
    ],
    "year": "",
    "services": [],
    "excerpt": "LEBEN Magazin für den NEWS VERLAG",
    "cover": "/projekte/leben-magazin/01-cover.jpg",
    "images": [
      "/projekte/leben-magazin/01-cover.jpg",
      "/projekte/leben-magazin/03.jpg",
      "/projekte/leben-magazin/04.jpg",
      "/projekte/leben-magazin/05.jpg",
      "/projekte/leben-magazin/06.jpg"
    ],
"clients": ["NEWS Verlag"]

  },
  {
    "slug": "voyzz",
    "title": "voyzz",
    "url": "https://mischgo.com/portfolio_page/voyzz/",
    "categories": [
      "graphics",
      "logo"
    ],
    "year": "",
    "services": [],
    "excerpt": "voyzz LOGO. für eine Telefongesellschaft",
    "cover": "/projekte/voyzz/01-cover.png",
    "images": [
      "/projekte/voyzz/01-cover.png",
      "/projekte/voyzz/03.jpg",
      "/projekte/voyzz/04.png",
      "/projekte/voyzz/05.png"

    ],
"clients": ["onzoone"]

  },
  {
    "slug": "viennafair",
    "title": "viennafair",
    "url": "https://mischgo.com/portfolio_page/viennafair/",
    "categories": [
      "books"
    ],
    "year": "",
    "services": [],
    "excerpt": "Viennafair Katalog, Reed Messe Wien, 2005–2011.",
    "text": "viennafair\nTags\nMesseWien\nCategory\nbooks\nAbout This Project\nviennafair katalog\nin den Jahren 2005 bis 2011\nreed messe wien",
    "cover": "/projekte/viennafair/01-cover.png",
    "images": [
      
      "/projekte/viennafair/01-cover.png",
      "/projekte/viennafair/03.jpg",
      "/projekte/viennafair/04.jpg",
      "/projekte/viennafair/05.jpg",
      "/projekte/viennafair/06.jpg",
      "/projekte/viennafair/07.jpg",
      "/projekte/viennafair/08.jpg",
      "/projekte/viennafair/09.jpg",
      "/projekte/viennafair/10.jpg",
      "/projekte/viennafair/11.jpg",
      "/projekte/viennafair/12.jpg"

    ],
"clients": ["MesseWien"]

  },
  {
    "slug": "nach-kippenberger",
    "title": "Nach Kippenberger",
    "url": "https://mischgo.com/portfolio_page/nach-kippenberger/",
    "categories": [
      "books"
    ],
    "year": "",
    "services": [],
    "excerpt": "Nach Kippenberger  Autor/in Meyer-Hermann, Eva; Neuburger, Susanne Hrsg., Publiziert anlässlich der Ausstellung 'Nach Kippenberger' im Museum Moderner Kunst Stiftung Ludwig Wien",
    "cover": "/projekte/nach-kippenberger/01-cover.jpg",
    "images": [
      "/projekte/nach-kippenberger/01-cover.jpg",
      "/projekte/nach-kippenberger/04.jpg",
      "/projekte/nach-kippenberger/05.jpg",
      "/projekte/nach-kippenberger/06.jpg",
      "/projekte/nach-kippenberger/07.jpg",
      "/projekte/nach-kippenberger/08.jpg"
    ],
"clients": ["mumok"]

  },
  {
    "slug": "otto-muehl-material-struktur",
    "title": "Otto Muehl Material / Struktur",
    "url": "https://mischgo.com/portfolio_page/otto-muehl-material-struktur/",
    "categories": [
      "books"
    ],
    "year": "",
    "services": [],
    "excerpt": "Otto Muehl Material / Struktur",
    "cover": "/projekte/otto-muehl-material-struktur/01-cover.jpg",
    "images": [
      
      "/projekte/otto-muehl-material-struktur/01-cover.jpg",
      "/projekte/otto-muehl-material-struktur/03.jpg",
      "/projekte/otto-muehl-material-struktur/04.jpg",
      "/projekte/otto-muehl-material-struktur/05.jpg",
      "/projekte/otto-muehl-material-struktur/06.jpg",
      "/projekte/otto-muehl-material-struktur/07.jpg"

    ],
"clients": ["Sammlung Friedrichshof"]

  },
  {
    "slug": "staeck-klaus",
    "title": "Staeck Klaus",
    "url": "https://mischgo.com/portfolio_page/staeck-klaus/",
    "categories": [
      "books"
    ],
    "year": "",
    "services": [],
    "excerpt": " Nichts ist erledigt - Klaus Staeck : eine Retrospektive ; Beiträge von Christoph Tannert, Ludwig Seyfarth, Oskar Negt, Harald Falckenberg, Werner Hofmann und Lothar Romain 184 Seiten ",
    "text": "Staeck Klaus\nTags\nSammlungFalkenberg\nCategory\nbooks\nAbout This Project\nNichts ist erledigt\nKlaus Staeck\nEine Retrospektive",
    "cover": "/projekte/staeck-klaus/01-cover.jpg",
    "images": [
      
      "/projekte/staeck-klaus/01-cover.jpg",
      "/projekte/staeck-klaus/04.jpg",
      "/projekte/staeck-klaus/05.jpg",
      "/projekte/staeck-klaus/06.jpg",
      "/projekte/staeck-klaus/07.jpg",
      "/projekte/staeck-klaus/08.jpg",
      "/projekte/staeck-klaus/09.jpg",
      "/projekte/staeck-klaus/10.jpg",
      "/projekte/staeck-klaus/11.jpg",
      "/projekte/staeck-klaus/12.jpg",
      "/projekte/staeck-klaus/13.jpg"

    ],
"clients": ["Sammlung Falkenberg"]

  },
  {
    "slug": "martin-kippenberger",
    "title": "Martin Kippenberger",
    "url": "https://mischgo.com/portfolio_page/martin-kippenberger/",
    "categories": [
      "books"
    ],
    "year": "",
    "services": [],
    "excerpt": "Martin Kippenberger",
    "cover": "/projekte/martin-kippenberger/01-cover.jpg",
    "images": [
      "/projekte/martin-kippenberger/01-cover.jpg",
      "/projekte/martin-kippenberger/05.jpg",
      "/projekte/martin-kippenberger/06.jpg",
      "/projekte/martin-kippenberger/07.jpg",
      "/projekte/martin-kippenberger/08.jpg",
      "/projekte/martin-kippenberger/09.jpg"
    ],
"clients": ["mumok"]

  },
  {
    "slug": "der-ficker",
    "title": "der ficker",
    "url": "https://mischgo.com/portfolio_page/der-ficker/",
    "categories": [
      "books"
    ],
    "year": "",
    "services": [],
    "excerpt": "Der Ficker erschien anlässlich der Ausstellung in der Galerie Elisabeth & Klaus Thoman, Innsbruck (13. Februar – 23. April 2005). Eine von Franz West initiierte Wiederaufnahme des berühmten Brenner, der von Ludwig von Ficker herausgegebenen Zeitschrift, zu deren Kreis u.a. Georg Trakl und Ludwig Wittgenstein gehörten.",
    "cover": "/projekte/der-ficker/01-cover.jpg",
    "images": [
      "/projekte/der-ficker/01-cover.jpg",
      "/projekte/der-ficker/04.jpg",
      "/projekte/der-ficker/05.jpg",
      "/projekte/der-ficker/06.jpg",
      "/projekte/der-ficker/07.jpg",
      "/projekte/der-ficker/08.jpg",
      "/projekte/der-ficker/09.jpg",
      "/projekte/der-ficker/10.jpg",
      "/projekte/der-ficker/11.jpg"
    ],
"clients": ["schlebrügge.editor"]

  },
  {
    "slug": "vermessung-loschnigg",
    "title": "vermessung loschnigg",
    "url": "https://mischgo.com/portfolio_page/vermessung-loschnigg/",
    "categories": [
      "graphics",
      "logo"
    ],
    "year": "",
    "services": [],
    "excerpt": "Vermessung loschnigg Staatlich befugte und beeidete Ingenieurkonsulenten für Vermessungswesen",
    "text": "vermessung loschnigg\nTags\nvermessungLoschnigg\nCategory\ngraphics\n,\nlogo\nAbout This Project\nlogo entwurf für ein vermessungsbüro\ndesigned by jonnyhawaii",
    "cover": "/projekte/vermessung-loschnigg/01-cover.jpg",
    "images": [
      
      "/projekte/vermessung-loschnigg/01-cover.jpg",
      "/projekte/vermessung-loschnigg/03.jpg",
      "/projekte/vermessung-loschnigg/05.jpg",
      "/projekte/vermessung-loschnigg/06.jpg",
      "/projekte/vermessung-loschnigg/07.jpg"

    ],
"clients": ["vermessung-loschnigg"]

  }
] as const;
