/* Pocetni sadrzaj za 14 demo biznisa. */
export const SEED = {
 "chic": {
  "key": "chic",
  "kind": "butik",
  "name": "Butik Chic",
  "tagline": "Butik obuće i tašni",
  "phone": "+38267005114",
  "email": "",
  "address": "Ivana Vujoševića 27, Podgorica",
  "maps": "https://www.google.com/maps?cid=4024232758887836001",
  "instagram": "",
  "facebook": "",
  "rating": 4.9,
  "reviews": 52,
  "theme": {
   "style": "editorial",
   "accent": "#7A1F2B",
   "bg": "#F3F1EC",
   "text": "#141414",
   "surface": "#FFFFFF"
  },
  "logo": {
   "mode": "text",
   "mark": "",
   "image": "",
   "text": "Butik Chic"
  },
  "hero": {
   "title": "Obuća i tašne koje se nose svaki dan.",
   "subtitle": "Ženska i muška obuća, tašne i aksesoari. Pogledajte šta je stiglo, a probajte kod nas u radnji.",
   "img": "/img/chic-zenska.jpg",
   "cta": "Novo stiglo",
   "ctaTarget": "katalog"
  },
  "about": "Mali butik u Ivana Vujoševića sa pažljivo biranom obućom i tašnama. Svaki par možete probati, a mi pomažemo oko broja i kombinacije.",
  "hours": [
   [
    "08:00",
    "20:00"
   ],
   [
    "08:00",
    "20:00"
   ],
   [
    "08:00",
    "20:00"
   ],
   [
    "08:00",
    "20:00"
   ],
   [
    "08:00",
    "20:00"
   ],
   [
    "08:00",
    "20:00"
   ],
   null
  ],
  "demoBanner": true,
  "sales": false,
  "sections": [
   {
    "id": "s5",
    "type": "tiles",
    "on": true,
    "nav": "Kategorije",
    "eyebrow": "Kolekcija",
    "title": "Šta ćete naći kod nas",
    "text": "",
    "items": [
     {
      "name": "Ženska obuća",
      "text": "Sandale, štikle, baletanke",
      "img": "/img/chic-zenska.jpg",
      "id": "ti1"
     },
     {
      "name": "Muška obuća",
      "text": "Kožne cipele i mokasine",
      "img": "/img/chic-muska.jpg",
      "id": "ti2"
     },
     {
      "name": "Tašne",
      "text": "Za svaki dan i za veče",
      "img": "/img/chic-tasne.jpg",
      "id": "ti3"
     },
     {
      "name": "Aksesoari",
      "text": "Kaiševi, marame",
      "img": "",
      "id": "ti4"
     }
    ],
    "anchor": "s5"
   },
   {
    "id": "s13",
    "type": "catalog",
    "on": true,
    "nav": "Novo stiglo",
    "eyebrow": "Novo stiglo",
    "title": "Ove sedmice u radnji",
    "text": "Cijene važe u radnji. Pozovite da provjerimo vaš broj.",
    "anchor": "katalog",
    "cats": [
     "Ženska obuća",
     "Muška obuća",
     "Tašne",
     "Aksesoari"
    ],
    "delivery": true,
    "showPrices": true,
    "items": [
     {
      "id": "p6",
      "name": "Sandale na potpeticu",
      "cat": "Ženska obuća",
      "price": 89,
      "sale": 69,
      "img": "/img/chic-zenska.jpg",
      "desc": "Prozirni remen, potpetica 9 cm. Brojevi 36–41.",
      "stock": true
     },
     {
      "id": "p7",
      "name": "Kožne cipele na pertle",
      "cat": "Muška obuća",
      "price": 120,
      "sale": null,
      "img": "/img/chic-muska.jpg",
      "desc": "Prirodna koža. Brojevi 40–46.",
      "stock": true
     },
     {
      "id": "p8",
      "name": "Tašna sa preklopom",
      "cat": "Tašne",
      "price": 75,
      "sale": null,
      "img": "/img/chic-tasne.jpg",
      "desc": "Čvrsta forma, kraći i dugi kaiš.",
      "stock": true
     },
     {
      "id": "p9",
      "name": "Baletanke",
      "cat": "Ženska obuća",
      "price": 49,
      "sale": null,
      "img": "",
      "desc": "Mekana koža, više boja.",
      "stock": true
     },
     {
      "id": "p10",
      "name": "Mokasine",
      "cat": "Muška obuća",
      "price": 95,
      "sale": 79,
      "img": "",
      "desc": "Brušena koža.",
      "stock": true
     },
     {
      "id": "p11",
      "name": "Mala tašna za veče",
      "cat": "Tašne",
      "price": 55,
      "sale": null,
      "img": "",
      "desc": "Zlatni lančić.",
      "stock": false
     },
     {
      "id": "p12",
      "name": "Kožni kaiš",
      "cat": "Aksesoari",
      "price": 35,
      "sale": null,
      "img": "",
      "desc": "Širina 3,5 cm.",
      "stock": true
     }
    ]
   },
   {
    "id": "s17",
    "type": "features",
    "on": true,
    "nav": "",
    "eyebrow": "Kupovina kod nas",
    "title": "Zašto u radnju",
    "text": "",
    "items": [
     {
      "name": "Probajte prije kupovine",
      "text": "Pomažemo oko broja i kombinacije.",
      "id": "f14"
     },
     {
      "name": "Zamjena",
      "text": "[Uslovi zamjene: npr. 14 dana uz račun]",
      "id": "f15"
     },
     {
      "name": "Plaćanje karticom",
      "text": "Primamo sve kartice.",
      "id": "f16"
     }
    ],
    "anchor": "s17"
   },
   {
    "id": "s21",
    "type": "gallery",
    "on": false,
    "nav": "Galerija",
    "eyebrow": "Instagram",
    "title": "Iz radnje",
    "text": "",
    "items": [
     {
      "img": "/img/chic-zenska.jpg",
      "caption": "",
      "id": "g18"
     },
     {
      "img": "/img/chic-muska.jpg",
      "caption": "",
      "id": "g19"
     },
     {
      "img": "/img/chic-tasne.jpg",
      "caption": "",
      "id": "g20"
     }
    ],
    "anchor": "s21"
   },
   {
    "id": "s24",
    "type": "faq",
    "on": true,
    "nav": "Pitanja",
    "eyebrow": "Pitanja",
    "title": "Često pitate",
    "text": "",
    "items": [
     {
      "q": "Da li mogu rezervisati par?",
      "a": "Da, pozovite ili pošaljite poruku i čuvamo ga do kraja dana.",
      "id": "q22"
     },
     {
      "q": "Imate li veće brojeve?",
      "a": "[Odgovor vlasnika]",
      "id": "q23"
     }
    ],
    "anchor": "s24"
   }
  ],
  "inbox": [],
  "login": {
   "email": "vlasnik@chic.me",
   "password": "demo123"
  }
 },
 "alfa": {
  "key": "alfa",
  "kind": "market",
  "name": "Alfa Market",
  "tagline": "Komšijski market",
  "phone": "+38267562789",
  "email": "",
  "address": "Jovana Popovića Lipovca, Podgorica",
  "maps": "https://www.google.com/maps?cid=13296924001517538552",
  "instagram": "",
  "facebook": "",
  "rating": 4.9,
  "reviews": 12,
  "theme": {
   "style": "smjelo",
   "accent": "#D6331F",
   "bg": "#FFF7E1",
   "text": "#1D1D1B",
   "surface": "#FFFFFF"
  },
  "logo": {
   "mode": "mark",
   "mark": "<svg role=\"img\" aria-label=\"Logo Alfa Market\" viewBox=\"0 0 44 44\"><circle cx=\"22\" cy=\"22\" r=\"21\" fill=\"#FFD23F\"></circle><text x=\"22\" y=\"31\" text-anchor=\"middle\" font-family=\"Lilita One, sans-serif\" font-size=\"28\" fill=\"#D6331F\">α</text></svg>",
   "image": "",
   "text": "Alfa Market"
  },
  "hero": {
   "title": "Sve za kuću, iza ćoška.",
   "subtitle": "Svježe namirnice i akcije svake sedmice. Pošaljite spisak, a mi vam spremimo kesu.",
   "img": "",
   "cta": "Akcije sedmice",
   "ctaTarget": "akcije"
  },
  "about": "Komšijski market u ulici Jovana Popovića Lipovca: hljeb, mlijeko, voće i povrće, piće i kućna hemija.",
  "hours": [
   [
    "07:00",
    "22:00"
   ],
   [
    "07:00",
    "22:00"
   ],
   [
    "07:00",
    "22:00"
   ],
   [
    "07:00",
    "22:00"
   ],
   [
    "07:00",
    "22:00"
   ],
   [
    "07:00",
    "22:00"
   ],
   [
    "07:00",
    "22:00"
   ]
  ],
  "demoBanner": true,
  "sales": true,
  "sections": [
   {
    "id": "s25",
    "type": "notice",
    "on": true,
    "nav": "",
    "eyebrow": "",
    "title": "Akcije važe od ponedjeljka do nedjelje",
    "text": "Svake sedmice nove cijene. Dok traju zalihe.",
    "anchor": "s25",
    "items": []
   },
   {
    "id": "s33",
    "type": "catalog",
    "on": true,
    "nav": "Akcije",
    "eyebrow": "Letak",
    "title": "Akcije ove sedmice",
    "text": "",
    "anchor": "akcije",
    "cats": [
     "Voće i povrće",
     "Hljeb i peciva",
     "Mliječni proizvodi",
     "Piće",
     "Kućna hemija"
    ],
    "delivery": true,
    "showPrices": true,
    "items": [
     {
      "id": "p26",
      "name": "Jabuke, 1 kg",
      "cat": "Voće i povrće",
      "price": 1.49,
      "sale": 1.19,
      "img": "",
      "desc": "",
      "stock": true
     },
     {
      "id": "p27",
      "name": "Paradajz, 1 kg",
      "cat": "Voće i povrće",
      "price": 1.99,
      "sale": null,
      "img": "",
      "desc": "",
      "stock": true
     },
     {
      "id": "p28",
      "name": "Kifle, 6 kom",
      "cat": "Hljeb i peciva",
      "price": 1.2,
      "sale": 0.99,
      "img": "",
      "desc": "",
      "stock": true
     },
     {
      "id": "p29",
      "name": "Mlijeko 2,8% 1 l",
      "cat": "Mliječni proizvodi",
      "price": 1.15,
      "sale": null,
      "img": "",
      "desc": "",
      "stock": true
     },
     {
      "id": "p30",
      "name": "Jogurt 1 kg",
      "cat": "Mliječni proizvodi",
      "price": 1.6,
      "sale": 1.35,
      "img": "",
      "desc": "",
      "stock": true
     },
     {
      "id": "p31",
      "name": "Mineralna voda 1,5 l",
      "cat": "Piće",
      "price": 0.75,
      "sale": null,
      "img": "",
      "desc": "",
      "stock": true
     },
     {
      "id": "p32",
      "name": "Deterdžent za suđe",
      "cat": "Kućna hemija",
      "price": 2.4,
      "sale": 1.99,
      "img": "",
      "desc": "",
      "stock": true
     }
    ]
   },
   {
    "id": "s34",
    "type": "form",
    "on": true,
    "nav": "Spisak",
    "eyebrow": "Brza kupovina",
    "title": "Pošaljite spisak",
    "text": "Napišite šta vam treba, spremimo i javimo kad je gotovo.",
    "topicLabel": "Preuzimanje",
    "topics": [
     "Preuzimam u marketu",
     "Dostava u kvartu"
    ],
    "messageLabel": "Vaš spisak",
    "button": "Pošalji spisak",
    "label": "Spisak",
    "anchor": "s34",
    "items": []
   },
   {
    "id": "s38",
    "type": "features",
    "on": true,
    "nav": "",
    "eyebrow": "Usluga",
    "title": "Komšijski, ali brz",
    "text": "",
    "items": [
     {
      "name": "Otvoreno svaki dan",
      "text": "07–22h, i vikendom.",
      "id": "f35"
     },
     {
      "name": "Dostava u kvartu",
      "text": "[Uslovi: minimalan iznos, zona]",
      "id": "f36"
     },
     {
      "name": "Plaćanje karticom",
      "text": "Na kasi i pri dostavi.",
      "id": "f37"
     }
    ],
    "anchor": "s38"
   }
  ],
  "inbox": [],
  "login": {
   "email": "vlasnik@alfa.me",
   "password": "demo123"
  }
 },
 "marun": {
  "key": "marun",
  "kind": "cvjecara",
  "name": "Marunove biljke",
  "tagline": "Cvjećara i sobne biljke",
  "phone": "+38268007698",
  "email": "",
  "address": "Bratstva i Jedinstva, Podgorica",
  "maps": "https://www.google.com/maps?cid=10196247391967524149",
  "instagram": "",
  "facebook": "",
  "rating": 5.0,
  "reviews": 39,
  "theme": {
   "style": "toplo",
   "accent": "#2F6B3F",
   "bg": "#F4F0E6",
   "text": "#17301F",
   "surface": "#FFFFFF"
  },
  "logo": {
   "mode": "mark",
   "mark": "<svg role=\"img\" aria-label=\"Logo list monstere\" viewBox=\"0 0 44 44\"><path d=\"M22 41C10 36 4 26 6 14 14 6 30 6 38 14c2 12-4 22-16 27z\" fill=\"#9CC98A\"></path><path d=\"M22 41V12M22 20l-9-5M22 26l-11-3M22 20l9-5M22 26l11-3M22 32l-8 0M22 32l8 0\" stroke=\"#17301F\" stroke-width=\"2\" stroke-linecap=\"round\"></path></svg>",
   "image": "",
   "text": "Marunove biljke"
  },
  "hero": {
   "title": "Cvijeće za svaki povod, biljke koje ostaju.",
   "subtitle": "Buketi po porudžbini, sobne biljke i saksije. Dostava cvijeća po Podgorici.",
   "img": "/img/marun-buket.jpg",
   "cta": "Naruči buket",
   "ctaTarget": "ponuda"
  },
  "about": "Cvjećara i rasadnik sobnih biljaka. Uz svaku biljku dobijate savjet kako da je održite.",
  "hours": [
   [
    "08:00",
    "20:00"
   ],
   [
    "08:00",
    "20:00"
   ],
   [
    "08:00",
    "20:00"
   ],
   [
    "08:00",
    "20:00"
   ],
   [
    "08:00",
    "20:00"
   ],
   [
    "08:00",
    "20:00"
   ],
   null
  ],
  "demoBanner": true,
  "sales": true,
  "sections": [
   {
    "id": "s39",
    "type": "notice",
    "on": true,
    "nav": "",
    "eyebrow": "",
    "title": "Dostava cvijeća isti dan",
    "text": "Za porudžbine do [14h] dostavljamo istog dana na teritoriji Podgorice.",
    "anchor": "s39",
    "items": []
   },
   {
    "id": "s44",
    "type": "tiles",
    "on": true,
    "nav": "Prilike",
    "eyebrow": "Povod",
    "title": "Za koju priliku?",
    "text": "",
    "items": [
     {
      "name": "Rođendan",
      "text": "Šareni sezonski buketi",
      "img": "/img/marun-buket.jpg",
      "id": "ti40"
     },
     {
      "name": "Ljubav i godišnjica",
      "text": "Ruže i aranžmani",
      "img": "",
      "id": "ti41"
     },
     {
      "name": "Vjenčanje",
      "text": "Bidermajer i dekoracija",
      "img": "",
      "id": "ti42"
     },
     {
      "name": "Saučešće",
      "text": "Vijenci i ikebane",
      "img": "",
      "id": "ti43"
     }
    ],
    "anchor": "s44"
   },
   {
    "id": "s50",
    "type": "catalog",
    "on": true,
    "nav": "Ponuda",
    "eyebrow": "Ponuda",
    "title": "Buketi i biljke",
    "text": "",
    "anchor": "ponuda",
    "cats": [
     "Buketi",
     "Sobne biljke",
     "Saksije"
    ],
    "delivery": true,
    "showPrices": true,
    "items": [
     {
      "id": "p45",
      "name": "Sezonski buket",
      "cat": "Buketi",
      "price": 30,
      "sale": null,
      "img": "/img/marun-buket.jpg",
      "desc": "Složen od cvijeća koje je danas stiglo.",
      "stock": true
     },
     {
      "id": "p46",
      "name": "Buket ruža, 11 kom",
      "cat": "Buketi",
      "price": 25,
      "sale": null,
      "img": "",
      "desc": "",
      "stock": true
     },
     {
      "id": "p47",
      "name": "Monstera deliciosa",
      "cat": "Sobne biljke",
      "price": 35,
      "sale": null,
      "img": "/img/marun-biljka.jpg",
      "desc": "Visina oko 70 cm.",
      "stock": true
     },
     {
      "id": "p48",
      "name": "Set biljaka za policu",
      "cat": "Sobne biljke",
      "price": 60,
      "sale": 49,
      "img": "/img/marun-police.jpg",
      "desc": "Tri manje biljke.",
      "stock": true
     },
     {
      "id": "p49",
      "name": "Keramička saksija 20 cm",
      "cat": "Saksije",
      "price": 18,
      "sale": null,
      "img": "",
      "desc": "",
      "stock": true
     }
    ]
   },
   {
    "id": "s53",
    "type": "faq",
    "on": true,
    "nav": "Njega",
    "eyebrow": "Njega biljaka",
    "title": "Kako da biljka potraje",
    "text": "",
    "items": [
     {
      "q": "Koliko često zalivati monsteru?",
      "a": "Kad se gornji sloj zemlje osuši, obično jednom sedmično.",
      "id": "q51"
     },
     {
      "q": "Koliko traje buket?",
      "a": "Uz svježu vodu i potkresivanje stabljika, 5–7 dana.",
      "id": "q52"
     }
    ],
    "anchor": "s53"
   },
   {
    "id": "s57",
    "type": "gallery",
    "on": true,
    "nav": "Galerija",
    "eyebrow": "Iz radnje",
    "title": "Naši radovi",
    "text": "",
    "items": [
     {
      "img": "/img/marun-buket.jpg",
      "caption": "",
      "id": "g54"
     },
     {
      "img": "/img/marun-biljka.jpg",
      "caption": "",
      "id": "g55"
     },
     {
      "img": "/img/marun-police.jpg",
      "caption": "",
      "id": "g56"
     }
    ],
    "anchor": "s57"
   }
  ],
  "inbox": [],
  "login": {
   "email": "vlasnik@marun.me",
   "password": "demo123"
  }
 },
 "bascarsija": {
  "key": "bascarsija",
  "kind": "restoran",
  "name": "Baščaršija",
  "tagline": "Tradicionalna kuhinja",
  "phone": "+38267885777",
  "email": "",
  "address": "13. jula bb, Podgorica",
  "maps": "https://www.google.com/maps?cid=15671660839081602808",
  "instagram": "",
  "facebook": "",
  "rating": 4.7,
  "reviews": 945,
  "theme": {
   "style": "elegant",
   "accent": "#B8733A",
   "bg": "#0E2A47",
   "text": "#F7EFE3",
   "surface": "#173A5E"
  },
  "logo": {
   "mode": "mark",
   "mark": "<svg role=\"img\" aria-label=\"Logo Baščaršija\" viewBox=\"0 0 44 52\"><path d=\"M4 50V26C4 14 12 6 22 2c10 4 18 12 18 24v24z\" fill=\"none\" stroke=\"#D08C4F\" stroke-width=\"2\"></path><path d=\"M12 50V30c0-6 4-11 10-14 6 3 10 8 10 14v20\" fill=\"none\" stroke=\"#D08C4F\" stroke-width=\"1.4\"></path><circle cx=\"22\" cy=\"9\" r=\"1.8\" fill=\"#D08C4F\"></circle></svg>",
   "image": "",
   "text": "Baščaršija"
  },
  "hero": {
   "title": "Burek iz tepsije i kafa iz džezve.",
   "subtitle": "Tradicionalna kuhinja u Podgorici. Rezervišite sto ili organizujte proslavu kod nas.",
   "img": "/img/bascarsija-burek.jpg",
   "cta": "Pogledaj meni",
   "ctaTarget": "meni"
  },
  "about": "Restoran sa tradicionalnom bosanskom kuhinjom: pite iz tepsije, roštilj, jela ispod sača i domaći kolači.",
  "hours": [
   [
    "08:00",
    "23:00"
   ],
   [
    "08:00",
    "23:00"
   ],
   [
    "08:00",
    "23:00"
   ],
   [
    "08:00",
    "23:00"
   ],
   [
    "08:00",
    "23:00"
   ],
   [
    "08:00",
    "23:00"
   ],
   [
    "08:00",
    "23:00"
   ]
  ],
  "demoBanner": true,
  "sales": false,
  "sections": [
   {
    "id": "s68",
    "type": "menu",
    "on": true,
    "nav": "Meni",
    "eyebrow": "Meni",
    "title": "Šta nudimo",
    "text": "",
    "anchor": "meni",
    "reservations": true,
    "cats": [
     "Pite i burek",
     "Roštilj",
     "Jela ispod sača",
     "Kafa i deserti"
    ],
    "specials": [
     {
      "id": "d58",
      "name": "Teleća čorba",
      "price": 4.5,
      "note": "danas do 16h"
     },
     {
      "id": "d59",
      "name": "Sarma",
      "price": 9.0,
      "note": "dok ima"
     }
    ],
    "items": [
     {
      "id": "m60",
      "name": "Burek sa mesom",
      "cat": "Pite i burek",
      "price": 3.5,
      "desc": "Porcija iz tepsije",
      "tag": ""
     },
     {
      "id": "m61",
      "name": "Sirnica",
      "cat": "Pite i burek",
      "price": 3.0,
      "desc": "",
      "tag": ""
     },
     {
      "id": "m62",
      "name": "Zeljanica",
      "cat": "Pite i burek",
      "price": 3.0,
      "desc": "",
      "tag": "posno"
     },
     {
      "id": "m63",
      "name": "Ćevapi, 10 kom",
      "cat": "Roštilj",
      "price": 9.0,
      "desc": "Sa lukom i kajmakom",
      "tag": ""
     },
     {
      "id": "m64",
      "name": "Pljeskavica",
      "cat": "Roštilj",
      "price": 8.5,
      "desc": "",
      "tag": ""
     },
     {
      "id": "m65",
      "name": "Teletina ispod sača",
      "cat": "Jela ispod sača",
      "price": 16.0,
      "desc": "Za dvije osobe, porudžbina dan ranije",
      "tag": ""
     },
     {
      "id": "m66",
      "name": "Bosanska kafa",
      "cat": "Kafa i deserti",
      "price": 2.0,
      "desc": "Džezva i ratluk",
      "tag": ""
     },
     {
      "id": "m67",
      "name": "Tufahija",
      "cat": "Kafa i deserti",
      "price": 3.5,
      "desc": "",
      "tag": ""
     }
    ]
   },
   {
    "id": "s71",
    "type": "gallery",
    "on": true,
    "nav": "Ambijent",
    "eyebrow": "Ambijent",
    "title": "Kod nas",
    "text": "",
    "items": [
     {
      "img": "/img/bascarsija-burek.jpg",
      "caption": "Pite iz tepsije",
      "id": "g69"
     },
     {
      "img": "/img/bascarsija-kafa.jpg",
      "caption": "Kafa iz džezve",
      "id": "g70"
     }
    ],
    "anchor": "s71"
   },
   {
    "id": "s72",
    "type": "form",
    "on": true,
    "nav": "Proslave",
    "eyebrow": "Proslave i grupe",
    "title": "Slavite kod nas",
    "text": "Rođendani, krštenja, poslovni ručkovi. Pošaljite datum i broj gostiju, a mi šaljemo predlog menija.",
    "topicLabel": "Vrsta proslave",
    "topics": [
     "Rođendan",
     "Krštenje",
     "Poslovni ručak",
     "Drugo"
    ],
    "messageLabel": "Datum, broj gostiju i želje",
    "button": "Pošalji upit",
    "label": "Proslava",
    "anchor": "s72",
    "items": []
   },
   {
    "id": "s75",
    "type": "links",
    "on": false,
    "nav": "",
    "eyebrow": "Dostava",
    "title": "Naručite za kuću",
    "text": "Dostavljamo preko partnera:",
    "items": [
     {
      "name": "Wolt",
      "url": "",
      "id": "l73"
     },
     {
      "name": "Glovo",
      "url": "",
      "id": "l74"
     }
    ],
    "anchor": "s75"
   }
  ],
  "inbox": [],
  "login": {
   "email": "vlasnik@bascarsija.me",
   "password": "demo123"
  }
 },
 "coffee": {
  "key": "coffee",
  "kind": "kafic",
  "name": "Coffee Circus",
  "tagline": "Specialty kafa",
  "phone": "+38267043123",
  "email": "",
  "address": "Vuka Karadžića 9, Podgorica",
  "maps": "https://www.google.com/maps?cid=15903991121941485389",
  "instagram": "",
  "facebook": "",
  "rating": 5.0,
  "reviews": 209,
  "theme": {
   "style": "smjelo",
   "accent": "#C62F1C",
   "bg": "#FFF4E0",
   "text": "#1C1310",
   "surface": "#FFFFFF"
  },
  "logo": {
   "mode": "mark",
   "mark": "<svg role=\"img\" aria-label=\"Logo šator\" viewBox=\"0 0 48 44\"><path d=\"M24 2 2 40h44z\" fill=\"#C62F1C\"></path><path d=\"M24 2 14 40h10zM24 2l10 38H24z\" fill=\"#FFF4E0\"></path><path d=\"M24 2V0\" stroke=\"#1B1B1F\" stroke-width=\"2\"></path><path d=\"M24 0l8 3-8 3\" fill=\"#1B1B1F\"></path><path d=\"M20 40c0-6 8-6 8 0\" fill=\"#1B1B1F\"></path></svg>",
   "image": "",
   "text": "Coffee Circus"
  },
  "hero": {
   "title": "Drži & Prži.",
   "subtitle": "Specialty kafa, napici koje pamtite i mjesto gdje se ostaje. Pogledajte današnji program.",
   "img": "/img/coffee-barista.jpg",
   "cta": "Program kafe",
   "ctaTarget": "meni"
  },
  "about": "Mali kafić u Vuka Karadžića sa kafom koju pažljivo biramo i pripremamo.",
  "hours": [
   [
    "07:30",
    "22:00"
   ],
   [
    "07:30",
    "22:00"
   ],
   [
    "07:30",
    "22:00"
   ],
   [
    "07:30",
    "22:00"
   ],
   [
    "07:30",
    "22:00"
   ],
   [
    "07:30",
    "22:00"
   ],
   [
    "09:00",
    "20:00"
   ]
  ],
  "demoBanner": true,
  "sales": false,
  "sections": [
   {
    "id": "s85",
    "type": "menu",
    "on": true,
    "nav": "Kafa",
    "eyebrow": "Program",
    "title": "Na šanku danas",
    "text": "",
    "anchor": "meni",
    "reservations": false,
    "cats": [
     "Espresso",
     "Filter i hladno",
     "Slatko"
    ],
    "specials": [
     {
      "id": "d76",
      "name": "Kafa dana: Etiopija",
      "price": 3.2,
      "note": "filter, cvjetne note"
     }
    ],
    "items": [
     {
      "id": "m77",
      "name": "Espresso",
      "cat": "Espresso",
      "price": 1.5,
      "desc": "",
      "tag": ""
     },
     {
      "id": "m78",
      "name": "Cappuccino",
      "cat": "Espresso",
      "price": 2.2,
      "desc": "",
      "tag": ""
     },
     {
      "id": "m79",
      "name": "Flat white",
      "cat": "Espresso",
      "price": 2.6,
      "desc": "",
      "tag": ""
     },
     {
      "id": "m80",
      "name": "Latte",
      "cat": "Espresso",
      "price": 2.5,
      "desc": "",
      "tag": "biljno mlijeko"
     },
     {
      "id": "m81",
      "name": "V60 filter",
      "cat": "Filter i hladno",
      "price": 3.0,
      "desc": "",
      "tag": ""
     },
     {
      "id": "m82",
      "name": "Cold brew",
      "cat": "Filter i hladno",
      "price": 3.2,
      "desc": "",
      "tag": ""
     },
     {
      "id": "m83",
      "name": "Kroasan",
      "cat": "Slatko",
      "price": 2.0,
      "desc": "",
      "tag": ""
     },
     {
      "id": "m84",
      "name": "Banana bread",
      "cat": "Slatko",
      "price": 2.5,
      "desc": "",
      "tag": ""
     }
    ]
   },
   {
    "id": "s89",
    "type": "features",
    "on": true,
    "nav": "",
    "eyebrow": "Kod nas",
    "title": "Više od kafe za poneti",
    "text": "",
    "items": [
     {
      "name": "Zrno iz specijalne pržionice",
      "text": "[Porijeklo i pržionica]",
      "id": "f86"
     },
     {
      "name": "Wi-Fi i utičnice",
      "text": "Mjesto za laptop i sastanak.",
      "id": "f87"
     },
     {
      "name": "Kafa za poneti",
      "text": "Ponesite svoju šolju.",
      "id": "f88"
     }
    ],
    "anchor": "s89"
   },
   {
    "id": "s93",
    "type": "catalog",
    "on": true,
    "nav": "Zrno",
    "eyebrow": "Za kuću",
    "title": "Kafa u zrnu",
    "text": "Kupite zrno koje pijete kod nas, mi ga sameljemo po želji.",
    "anchor": "zrno",
    "cats": [
     "Zrno"
    ],
    "delivery": false,
    "showPrices": true,
    "items": [
     {
      "id": "p90",
      "name": "Etiopija, 250 g",
      "cat": "Zrno",
      "price": 12,
      "sale": null,
      "img": "",
      "desc": "",
      "stock": true
     },
     {
      "id": "p91",
      "name": "Kolumbija, 250 g",
      "cat": "Zrno",
      "price": 11,
      "sale": null,
      "img": "",
      "desc": "",
      "stock": true
     },
     {
      "id": "p92",
      "name": "Espresso blend, 1 kg",
      "cat": "Zrno",
      "price": 32,
      "sale": null,
      "img": "",
      "desc": "",
      "stock": true
     }
    ]
   },
   {
    "id": "s95",
    "type": "gallery",
    "on": true,
    "nav": "Galerija",
    "eyebrow": "Atmosfera",
    "title": "Iza šanka",
    "text": "",
    "items": [
     {
      "img": "/img/coffee-barista.jpg",
      "caption": "",
      "id": "g94"
     }
    ],
    "anchor": "s95"
   }
  ],
  "inbox": [],
  "login": {
   "email": "vlasnik@coffee.me",
   "password": "demo123"
  }
 },
 "rod": {
  "key": "rod",
  "kind": "pekara",
  "name": "Pekara Rod",
  "tagline": "Zanatska pekara",
  "phone": "+38267474743",
  "email": "",
  "address": "Bulevar Peka Dapčevića 28, Podgorica",
  "maps": "https://www.google.com/maps?cid=5930556667259029882",
  "instagram": "",
  "facebook": "",
  "rating": 4.9,
  "reviews": 57,
  "theme": {
   "style": "toplo",
   "accent": "#7A4A1E",
   "bg": "#F3E9DA",
   "text": "#3A2416",
   "surface": "#FFF8EE"
  },
  "logo": {
   "mode": "mark",
   "mark": "<svg role=\"img\" aria-label=\"Pečat Rod\" viewBox=\"0 0 64 64\"><defs><path id=\"rc\" d=\"M32 32m-24 0a24 24 0 1 1 48 0a24 24 0 1 1 -48 0\"></path></defs><circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"></circle><circle cx=\"32\" cy=\"32\" r=\"17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"></circle><text font-size=\"6.4\" letter-spacing=\"2.2\" fill=\"currentColor\" font-family=\"DM Sans, sans-serif\"><textPath href=\"#rc\">ZANATSKA PEKARA · PODGORICA ·</textPath></text><text x=\"32\" y=\"38\" text-anchor=\"middle\" font-family=\"DM Serif Display, serif\" font-size=\"17\" fill=\"currentColor\">Rod</text></svg>",
   "image": "",
   "text": "Pekara Rod"
  },
  "hero": {
   "title": "Hljeb sa korom kakav se pamti.",
   "subtitle": "Kiselo tijesto, spori rast, pečeno svako jutro. Naručite za sutra i preuzmite toplo.",
   "img": "/img/rod-hljeb.jpg",
   "cta": "Danas iz peći",
   "ctaTarget": "meni"
  },
  "about": "Zanatska pekara na Bulevaru Peka Dapčevića. Hljeb od kiselog tijesta, peciva i slatko, bez žurbe.",
  "hours": [
   [
    "06:30",
    "20:00"
   ],
   [
    "06:30",
    "20:00"
   ],
   [
    "06:30",
    "20:00"
   ],
   [
    "06:30",
    "20:00"
   ],
   [
    "06:30",
    "20:00"
   ],
   [
    "06:30",
    "20:00"
   ],
   [
    "07:00",
    "13:00"
   ]
  ],
  "demoBanner": true,
  "sales": true,
  "sections": [
   {
    "id": "s96",
    "type": "notice",
    "on": true,
    "nav": "",
    "eyebrow": "",
    "title": "Iz peći u 7h i 11h",
    "text": "Topli hljeb dvaput dnevno. Kad nestane, nestane.",
    "anchor": "s96",
    "items": []
   },
   {
    "id": "s106",
    "type": "menu",
    "on": true,
    "nav": "Ponuda",
    "eyebrow": "Danas iz peći",
    "title": "Ponuda",
    "text": "",
    "anchor": "meni",
    "reservations": false,
    "cats": [
     "Hljeb",
     "Peciva",
     "Slatko"
    ],
    "specials": [
     {
      "id": "d97",
      "name": "Raženi hljeb sa sjemenkama",
      "price": 3.8,
      "note": "iz peći u 8h"
     },
     {
      "id": "d98",
      "name": "Cimet rolnice",
      "price": 1.8,
      "note": "od 10h"
     }
    ],
    "items": [
     {
      "id": "m99",
      "name": "Hljeb od kiselog tijesta",
      "cat": "Hljeb",
      "price": 3.5,
      "desc": "750 g",
      "tag": ""
     },
     {
      "id": "m100",
      "name": "Integralni hljeb",
      "cat": "Hljeb",
      "price": 3.2,
      "desc": "",
      "tag": ""
     },
     {
      "id": "m101",
      "name": "Bageta",
      "cat": "Hljeb",
      "price": 1.5,
      "desc": "",
      "tag": ""
     },
     {
      "id": "m102",
      "name": "Kroasan sa puterom",
      "cat": "Peciva",
      "price": 1.6,
      "desc": "",
      "tag": ""
     },
     {
      "id": "m103",
      "name": "Pogačice sa čvarcima",
      "cat": "Peciva",
      "price": 2.2,
      "desc": "6 kom",
      "tag": ""
     },
     {
      "id": "m104",
      "name": "Cimet rolnica",
      "cat": "Slatko",
      "price": 1.8,
      "desc": "",
      "tag": ""
     },
     {
      "id": "m105",
      "name": "Pita sa jabukama",
      "cat": "Slatko",
      "price": 2.0,
      "desc": "",
      "tag": ""
     }
    ]
   },
   {
    "id": "s110",
    "type": "steps",
    "on": true,
    "nav": "Kako pečemo",
    "eyebrow": "Zanat",
    "title": "Kako nastaje naš hljeb",
    "text": "",
    "items": [
     {
      "name": "Kvasac",
      "text": "Domaći kvasac koji hranimo svaki dan.",
      "id": "t107"
     },
     {
      "name": "24 sata",
      "text": "Tijesto polako raste preko noći.",
      "id": "t108"
     },
     {
      "name": "Peć",
      "text": "Pečemo rano ujutro, za vas.",
      "id": "t109"
     }
    ],
    "anchor": "s110"
   },
   {
    "id": "s111",
    "type": "form",
    "on": true,
    "nav": "Proslave",
    "eyebrow": "Za proslave",
    "title": "Pogače, kiflice i peciva za slavlje",
    "text": "Pošaljite datum i količinu, a mi javljamo cijenu.",
    "topicLabel": "Šta vam treba",
    "topics": [
     "Pogača",
     "Slane kiflice",
     "Mješana peciva",
     "Drugo"
    ],
    "messageLabel": "Datum, količina i napomena",
    "button": "Pošalji narudžbu",
    "label": "Narudžba za proslavu",
    "anchor": "s111",
    "items": []
   }
  ],
  "inbox": [],
  "login": {
   "email": "vlasnik@rod.me",
   "password": "demo123"
  }
 },
 "extradent": {
  "key": "extradent",
  "kind": "zubar",
  "name": "Extradent",
  "tagline": "Stomatološka ordinacija",
  "phone": "+38269642892",
  "email": "",
  "address": "Njegoševa 18, Podgorica",
  "maps": "https://www.google.com/maps?cid=879280479213971105",
  "instagram": "",
  "facebook": "",
  "rating": 5.0,
  "reviews": 202,
  "theme": {
   "style": "moderno",
   "accent": "#0F8C7A",
   "bg": "#F2FAF8",
   "text": "#0B2530",
   "surface": "#FFFFFF"
  },
  "logo": {
   "mode": "mark",
   "mark": "<svg role=\"img\" aria-label=\"Logo Extradent\" viewBox=\"0 0 40 40\"><rect width=\"40\" height=\"40\" rx=\"12\" fill=\"#0B2530\"></rect><path d=\"M12 13c0-3 3-4 5-3l3 1 3-1c2-1 5 0 5 3 0 4-1 6-2 10-1 4-2 6-3 6s-1-3-3-3-2 3-3 3-2-2-3-6c-1-4-2-6-2-10z\" fill=\"none\" stroke=\"#7FE0C9\" stroke-width=\"1.8\" stroke-linejoin=\"round\"></path></svg>",
   "image": "",
   "text": "Extradent"
  },
  "hero": {
   "title": "Zdrav osmijeh, bez straha.",
   "subtitle": "Stomatološka ordinacija u Njegoševoj 18. Preventiva, popravke i estetska stomatologija.",
   "img": "",
   "cta": "Zakaži pregled",
   "ctaTarget": "termin"
  },
  "about": "Ordinacija sa 202 recenzije i ocjenom 5,0 na Google-u.",
  "hours": [
   [
    "09:00",
    "20:00"
   ],
   [
    "09:00",
    "20:00"
   ],
   [
    "09:00",
    "20:00"
   ],
   [
    "09:00",
    "20:00"
   ],
   [
    "09:00",
    "20:00"
   ],
   [
    "09:00",
    "14:00"
   ],
   null
  ],
  "demoBanner": true,
  "sales": true,
  "sections": [
   {
    "id": "s112",
    "type": "notice",
    "on": true,
    "nav": "",
    "eyebrow": "",
    "title": "Boli vas zub?",
    "text": "Za hitne slučajeve pozovite odmah, primamo isti dan kad god je moguće.",
    "anchor": "s112",
    "items": []
   },
   {
    "id": "s119",
    "type": "booking",
    "on": true,
    "nav": "Usluge",
    "eyebrow": "Usluge i cijene",
    "title": "Zakažite pregled",
    "text": "",
    "anchor": "termin",
    "step": 30,
    "services": [
     {
      "id": "v113",
      "name": "Pregled i savjet",
      "group": "Pregledi",
      "minutes": 30,
      "price": 20,
      "desc": "",
      "online": true
     },
     {
      "id": "v114",
      "name": "Uklanjanje kamenca",
      "group": "Preventiva",
      "minutes": 30,
      "price": 30,
      "desc": "",
      "online": true
     },
     {
      "id": "v115",
      "name": "Plomba (kompozit)",
      "group": "Popravke",
      "minutes": 60,
      "price": 40,
      "desc": "Cijena po zubu",
      "online": true
     },
     {
      "id": "v116",
      "name": "Izbjeljivanje zuba",
      "group": "Estetika",
      "minutes": 90,
      "price": 150,
      "desc": "",
      "online": true
     },
     {
      "id": "v117",
      "name": "Vađenje zuba",
      "group": "Hirurgija",
      "minutes": 30,
      "price": 30,
      "desc": "",
      "online": true
     },
     {
      "id": "v118",
      "name": "Implantat",
      "group": "Hirurgija",
      "minutes": 60,
      "price": 650,
      "desc": "Konsultacija obavezna",
      "online": false
     }
    ],
    "items": []
   },
   {
    "id": "s123",
    "type": "team",
    "on": true,
    "nav": "Tim",
    "eyebrow": "Tim",
    "title": "Ko vas prima",
    "text": "",
    "items": [
     {
      "id": "tm120",
      "name": "[Ime i prezime]",
      "role": "Doktor stomatologije",
      "bio": "",
      "img": ""
     },
     {
      "id": "tm121",
      "name": "[Ime i prezime]",
      "role": "Specijalista ortodoncije",
      "bio": "",
      "img": ""
     },
     {
      "id": "tm122",
      "name": "[Ime i prezime]",
      "role": "Stomatološka sestra",
      "bio": "",
      "img": ""
     }
    ],
    "anchor": "s123"
   },
   {
    "id": "s127",
    "type": "features",
    "on": true,
    "nav": "",
    "eyebrow": "Zašto mi",
    "title": "Kod nas",
    "text": "",
    "items": [
     {
      "name": "Bez bola",
      "text": "Lokalna anestezija za svaku intervenciju.",
      "id": "f124"
     },
     {
      "name": "Jasna cijena",
      "text": "Plan i cijena prije početka.",
      "id": "f125"
     },
     {
      "name": "Plaćanje na rate",
      "text": "[Uslovi]",
      "id": "f126"
     }
    ],
    "anchor": "s127"
   },
   {
    "id": "s131",
    "type": "faq",
    "on": true,
    "nav": "Pitanja",
    "eyebrow": "Pitanja",
    "title": "Često pitate",
    "text": "",
    "items": [
     {
      "q": "Koliko traje uklanjanje kamenca?",
      "a": "Oko 30 minuta.",
      "id": "q128"
     },
     {
      "q": "Da li boli plomba?",
      "a": "Ne, radimo uz lokalnu anesteziju.",
      "id": "q129"
     },
     {
      "q": "Primate li djecu?",
      "a": "[Odgovor ordinacije]",
      "id": "q130"
     }
    ],
    "anchor": "s131"
   }
  ],
  "inbox": [],
  "login": {
   "email": "vlasnik@extradent.me",
   "password": "demo123"
  }
 },
 "better": {
  "key": "better",
  "kind": "salon",
  "name": "Better Look",
  "tagline": "Frizerski salon",
  "phone": "+38267999973",
  "email": "",
  "address": "Gojka Radonjića 7, Podgorica",
  "maps": "https://www.google.com/maps?cid=13846346747598762261",
  "instagram": "",
  "facebook": "",
  "rating": 4.9,
  "reviews": 89,
  "theme": {
   "style": "editorial",
   "accent": "#1A1A1A",
   "bg": "#F6E9E4",
   "text": "#1A1A1A",
   "surface": "#FFFFFF"
  },
  "logo": {
   "mode": "mark",
   "mark": "<svg role=\"img\" aria-label=\"Monogram BL\" viewBox=\"0 0 46 58\"><ellipse cx=\"23\" cy=\"29\" rx=\"21\" ry=\"27\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"></ellipse><text x=\"23\" y=\"36\" text-anchor=\"middle\" font-family=\"Bodoni Moda, serif\" font-size=\"20\" font-style=\"italic\" fill=\"currentColor\">BL</text></svg>",
   "image": "",
   "text": "Better Look"
  },
  "hero": {
   "title": "Kosa koja izgleda kao vi, samo bolje.",
   "subtitle": "Frizerski salon u Gojka Radonjića 7. Šišanje, boja i svečane frizure.",
   "img": "/img/better-frizura.jpg",
   "cta": "Cjenovnik",
   "ctaTarget": "termin"
  },
  "about": "Salon za šišanje, farbanje i svečane frizure.",
  "hours": [
   [
    "09:00",
    "20:00"
   ],
   [
    "09:00",
    "20:00"
   ],
   [
    "09:00",
    "20:00"
   ],
   [
    "09:00",
    "20:00"
   ],
   [
    "09:00",
    "20:00"
   ],
   [
    "09:00",
    "15:00"
   ],
   null
  ],
  "demoBanner": true,
  "sales": false,
  "sections": [
   {
    "id": "s138",
    "type": "booking",
    "on": true,
    "nav": "Cjenovnik",
    "eyebrow": "Cjenovnik",
    "title": "Usluge i cijene",
    "text": "",
    "anchor": "termin",
    "step": 30,
    "services": [
     {
      "id": "v132",
      "name": "Žensko šišanje i feniranje",
      "group": "Šišanje",
      "minutes": 60,
      "price": 25,
      "desc": "",
      "online": true
     },
     {
      "id": "v133",
      "name": "Muško šišanje",
      "group": "Šišanje",
      "minutes": 30,
      "price": 10,
      "desc": "",
      "online": true
     },
     {
      "id": "v134",
      "name": "Feniranje",
      "group": "Styling",
      "minutes": 30,
      "price": 12,
      "desc": "",
      "online": true
     },
     {
      "id": "v135",
      "name": "Svečana frizura",
      "group": "Styling",
      "minutes": 60,
      "price": 40,
      "desc": "",
      "online": true
     },
     {
      "id": "v136",
      "name": "Farbanje izrastka",
      "group": "Boja",
      "minutes": 90,
      "price": 35,
      "desc": "",
      "online": true
     },
     {
      "id": "v137",
      "name": "Pramenovi",
      "group": "Boja",
      "minutes": 150,
      "price": 70,
      "desc": "",
      "online": true
     }
    ],
    "items": []
   },
   {
    "id": "s140",
    "type": "gallery",
    "on": true,
    "nav": "Radovi",
    "eyebrow": "Radovi",
    "title": "Naše frizure",
    "text": "",
    "items": [
     {
      "img": "/img/better-frizura.jpg",
      "caption": "Svečana punđa",
      "id": "g139"
     }
    ],
    "anchor": "s140"
   },
   {
    "id": "s143",
    "type": "team",
    "on": true,
    "nav": "Tim",
    "eyebrow": "Tim",
    "title": "Stilisti",
    "text": "",
    "items": [
     {
      "id": "tm141",
      "name": "[Ime]",
      "role": "Vlasnica i stilistkinja",
      "bio": "",
      "img": ""
     },
     {
      "id": "tm142",
      "name": "[Ime]",
      "role": "Kolorista",
      "bio": "",
      "img": ""
     }
    ],
    "anchor": "s143"
   },
   {
    "id": "s144",
    "type": "notice",
    "on": true,
    "nav": "",
    "eyebrow": "",
    "title": "Poklon vaučer",
    "text": "Poklonite tretman: vaučer bilo kog iznosa kupujete u salonu.",
    "anchor": "s144",
    "items": []
   }
  ],
  "inbox": [],
  "login": {
   "email": "vlasnik@better.me",
   "password": "demo123"
  }
 },
 "naz": {
  "key": "naz",
  "kind": "salon",
  "name": "NÖ Beauty",
  "tagline": "Nails, brows & lashes",
  "phone": "+38268732608",
  "email": "",
  "address": "Hercegovačka 60, Podgorica",
  "maps": "https://www.google.com/maps?cid=1907408707649464411",
  "instagram": "",
  "facebook": "",
  "rating": 4.8,
  "reviews": 49,
  "theme": {
   "style": "editorial",
   "accent": "#8E3B5A",
   "bg": "#FBF1F2",
   "text": "#2A1E24",
   "surface": "#FFFFFF"
  },
  "logo": {
   "mode": "mark",
   "mark": "<svg role=\"img\" aria-label=\"Logo Naz Özdal\" viewBox=\"0 0 46 46\"><circle cx=\"23\" cy=\"23\" r=\"22\" fill=\"#2A1E24\"></circle><path d=\"M11 25c4-6 20-6 24 0\" fill=\"none\" stroke=\"#F2C9CF\" stroke-width=\"1.6\" stroke-linecap=\"round\"></path><path d=\"M14 22l-2-4M18 20.5l-1-4.5M23 20l0-4.6M28 20.5l1-4.5M32 22l2-4\" stroke=\"#F2C9CF\" stroke-width=\"1.4\" stroke-linecap=\"round\"></path><text x=\"23\" y=\"35\" text-anchor=\"middle\" font-family=\"Italiana, serif\" font-size=\"9\" fill=\"#F2C9CF\">NÖ</text></svg>",
   "image": "",
   "text": "NÖ Beauty"
  },
  "hero": {
   "title": "Nokti, obrve i trepavice.",
   "subtitle": "Naz Özdal Beauty u Hercegovačkoj 60. Izaberite tretman i slobodan termin.",
   "img": "/img/naz-nokti.jpg",
   "cta": "Zakaži tretman",
   "ctaTarget": "termin"
  },
  "about": "Studio za nokte, obrve i trepavice.",
  "hours": [
   [
    "09:00",
    "20:00"
   ],
   [
    "09:00",
    "20:00"
   ],
   [
    "09:00",
    "20:00"
   ],
   [
    "09:00",
    "20:00"
   ],
   [
    "09:00",
    "20:00"
   ],
   [
    "09:00",
    "15:00"
   ],
   null
  ],
  "demoBanner": true,
  "sales": true,
  "sections": [
   {
    "id": "s150",
    "type": "booking",
    "on": true,
    "nav": "Tretmani",
    "eyebrow": "Online zakazivanje",
    "title": "Izaberite tretman",
    "text": "",
    "anchor": "termin",
    "step": 30,
    "services": [
     {
      "id": "v145",
      "name": "Gel lak",
      "group": "Nokti",
      "minutes": 60,
      "price": 20,
      "desc": "",
      "online": true
     },
     {
      "id": "v146",
      "name": "Nadogradnja noktiju",
      "group": "Nokti",
      "minutes": 120,
      "price": 35,
      "desc": "",
      "online": true
     },
     {
      "id": "v147",
      "name": "Oblikovanje obrva",
      "group": "Obrve",
      "minutes": 30,
      "price": 10,
      "desc": "",
      "online": true
     },
     {
      "id": "v148",
      "name": "Laminacija obrva",
      "group": "Obrve",
      "minutes": 60,
      "price": 25,
      "desc": "",
      "online": true
     },
     {
      "id": "v149",
      "name": "Lash lift",
      "group": "Trepavice",
      "minutes": 60,
      "price": 30,
      "desc": "",
      "online": true
     }
    ],
    "items": []
   },
   {
    "id": "s154",
    "type": "gallery",
    "on": true,
    "nav": "Radovi",
    "eyebrow": "Radovi",
    "title": "Iz studija",
    "text": "",
    "items": [
     {
      "img": "/img/naz-nokti.jpg",
      "caption": "Nokti",
      "id": "g151"
     },
     {
      "img": "/img/naz-obrve.jpg",
      "caption": "Obrve",
      "id": "g152"
     },
     {
      "img": "/img/naz-trepavice.jpg",
      "caption": "Njega",
      "id": "g153"
     }
    ],
    "anchor": "s154"
   },
   {
    "id": "s157",
    "type": "faq",
    "on": true,
    "nav": "Pitanja",
    "eyebrow": "Prije tretmana",
    "title": "Dobro je znati",
    "text": "",
    "items": [
     {
      "q": "Koliko traje gel lak?",
      "a": "Obično 2–3 sedmice.",
      "id": "q155"
     },
     {
      "q": "Mogu li otkazati termin?",
      "a": "Da, javite najkasnije [24h] ranije.",
      "id": "q156"
     }
    ],
    "anchor": "s157"
   }
  ],
  "inbox": [],
  "login": {
   "email": "vlasnik@naz.me",
   "password": "demo123"
  }
 },
 "big": {
  "key": "big",
  "kind": "teretana",
  "name": "BIG Fitness",
  "tagline": "Premium fitness centar",
  "phone": "+38268707170",
  "email": "",
  "address": "Pete Proleterske brigade, Podgorica",
  "maps": "https://www.google.com/maps?cid=1380303675710461280",
  "instagram": "",
  "facebook": "",
  "rating": 4.9,
  "reviews": 214,
  "theme": {
   "style": "smjelo",
   "accent": "#C6F432",
   "bg": "#0A0A0A",
   "text": "#F5F5F5",
   "surface": "#161616"
  },
  "logo": {
   "mode": "text",
   "mark": "",
   "image": "",
   "text": "BIG Fitness"
  },
  "hero": {
   "title": "Go big.",
   "subtitle": "Velika sala, grupni treninzi i treneri. Prvi trening je besplatan.",
   "img": "/img/big-sala.jpg",
   "cta": "Članarine",
   "ctaTarget": "clanarine"
  },
  "about": "Velika sala sa opremom za snagu i kardio, grupni i personalni treninzi.",
  "hours": [
   [
    "07:00",
    "23:00"
   ],
   [
    "07:00",
    "23:00"
   ],
   [
    "07:00",
    "23:00"
   ],
   [
    "07:00",
    "23:00"
   ],
   [
    "07:00",
    "23:00"
   ],
   [
    "09:00",
    "21:00"
   ],
   [
    "10:00",
    "18:00"
   ]
  ],
  "demoBanner": true,
  "sales": true,
  "sections": [
   {
    "id": "s161",
    "type": "plans",
    "on": true,
    "nav": "Članarine",
    "eyebrow": "Članarine",
    "title": "Izaberite paket",
    "text": "",
    "anchor": "clanarine",
    "items": [
     {
      "name": "Mjesečna",
      "price": 40,
      "period": "mjesec",
      "features": "Neograničen dolazak\nSvlačionica i tuševi",
      "id": "pl158"
     },
     {
      "name": "Tromjesečna",
      "price": 105,
      "period": "3 mjeseca",
      "features": "Neograničen dolazak\nJedan personalni trening",
      "id": "pl159"
     },
     {
      "name": "Studentska",
      "price": 30,
      "period": "mjesec",
      "features": "Uz indeks\nDolazak do 16h",
      "id": "pl160"
     }
    ]
   },
   {
    "id": "s167",
    "type": "schedule",
    "on": true,
    "nav": "Raspored",
    "eyebrow": "Grupni treninzi",
    "title": "Raspored",
    "text": "",
    "items": [
     {
      "day": "Ponedjeljak",
      "time": "18:00",
      "name": "Funkcionalni trening",
      "coach": "[Trener]",
      "id": "sc162"
     },
     {
      "day": "Utorak",
      "time": "19:00",
      "name": "Pilates",
      "coach": "[Trener]",
      "id": "sc163"
     },
     {
      "day": "Srijeda",
      "time": "18:00",
      "name": "Funkcionalni trening",
      "coach": "[Trener]",
      "id": "sc164"
     },
     {
      "day": "Četvrtak",
      "time": "19:00",
      "name": "Pilates",
      "coach": "[Trener]",
      "id": "sc165"
     },
     {
      "day": "Subota",
      "time": "10:00",
      "name": "Kružni trening",
      "coach": "[Trener]",
      "id": "sc166"
     }
    ],
    "anchor": "s167"
   },
   {
    "id": "s170",
    "type": "booking",
    "on": true,
    "nav": "Probni",
    "eyebrow": "Probni i personalni",
    "title": "Zakažite trening",
    "text": "",
    "anchor": "termin",
    "step": 60,
    "services": [
     {
      "id": "v168",
      "name": "Probni trening",
      "group": "Probni",
      "minutes": 60,
      "price": 0,
      "desc": "Besplatno, sa trenerom",
      "online": true
     },
     {
      "id": "v169",
      "name": "Personalni trening",
      "group": "Personalni",
      "minutes": 60,
      "price": 20,
      "desc": "",
      "online": true
     }
    ],
    "items": []
   },
   {
    "id": "s173",
    "type": "team",
    "on": true,
    "nav": "Treneri",
    "eyebrow": "Treneri",
    "title": "Ko vas vodi",
    "text": "",
    "items": [
     {
      "id": "tm171",
      "name": "[Ime]",
      "role": "Kondicioni trener",
      "bio": "",
      "img": ""
     },
     {
      "id": "tm172",
      "name": "[Ime]",
      "role": "Instruktor pilatesa",
      "bio": "",
      "img": ""
     }
    ],
    "anchor": "s173"
   },
   {
    "id": "s175",
    "type": "gallery",
    "on": true,
    "nav": "Sala",
    "eyebrow": "Sala",
    "title": "Oprema",
    "text": "",
    "items": [
     {
      "img": "/img/big-sala.jpg",
      "caption": "",
      "id": "g174"
     }
    ],
    "anchor": "s175"
   }
  ],
  "inbox": [],
  "login": {
   "email": "vlasnik@big.me",
   "password": "demo123"
  }
 },
 "phenix": {
  "key": "phenix",
  "kind": "servis",
  "name": "Phenix Guma",
  "tagline": "Vulkanizer",
  "phone": "+38269012349",
  "email": "",
  "address": "Marka Mašanovića 9, Podgorica",
  "maps": "https://www.google.com/maps?cid=10418693912206905031",
  "instagram": "",
  "facebook": "",
  "rating": 4.5,
  "reviews": 212,
  "theme": {
   "style": "smjelo",
   "accent": "#F5B800",
   "bg": "#111111",
   "text": "#F5F5F5",
   "surface": "#1C1C1C"
  },
  "logo": {
   "mode": "mark",
   "mark": "<svg role=\"img\" aria-label=\"Logo Phenix Guma\" viewBox=\"0 0 48 48\"><circle cx=\"24\" cy=\"28\" r=\"18\" fill=\"none\" stroke=\"#F5B800\" stroke-width=\"5\" stroke-dasharray=\"5 3\"></circle><circle cx=\"24\" cy=\"28\" r=\"8\" fill=\"#F5B800\"></circle><path d=\"M24 2c4 6 9 8 9 15-3-3-6-3-9 0-3-3-6-3-9 0 0-7 5-9 9-15z\" fill=\"#E4572E\"></path></svg>",
   "image": "",
   "text": "Phenix Guma"
  },
  "hero": {
   "title": "Zima ne čeka. Ni mi.",
   "subtitle": "Zamjena i balansiranje, krpljenje, nove gume i čuvanje guma preko sezone.",
   "img": "",
   "cta": "Cjenovnik",
   "ctaTarget": "termin"
  },
  "about": "Vulkanizerska radnja u Marka Mašanovića 9.",
  "hours": [
   [
    "08:00",
    "18:00"
   ],
   [
    "08:00",
    "18:00"
   ],
   [
    "08:00",
    "18:00"
   ],
   [
    "08:00",
    "18:00"
   ],
   [
    "08:00",
    "18:00"
   ],
   [
    "08:00",
    "18:00"
   ],
   null
  ],
  "demoBanner": true,
  "sales": true,
  "sections": [
   {
    "id": "s176",
    "type": "notice",
    "on": true,
    "nav": "",
    "eyebrow": "",
    "title": "Sezona zimskih guma",
    "text": "U sezoni je gužva. Zakažite termin i preskočite red.",
    "anchor": "s176",
    "items": []
   },
   {
    "id": "s181",
    "type": "booking",
    "on": true,
    "nav": "Usluge",
    "eyebrow": "Usluge i cijene",
    "title": "Zakažite zamjenu",
    "text": "",
    "anchor": "termin",
    "step": 30,
    "services": [
     {
      "id": "v177",
      "name": "Zamjena guma (4 kom)",
      "group": "Zamjena",
      "minutes": 30,
      "price": 20,
      "desc": "",
      "online": true
     },
     {
      "id": "v178",
      "name": "Balansiranje (4 kom)",
      "group": "Zamjena",
      "minutes": 30,
      "price": 16,
      "desc": "",
      "online": true
     },
     {
      "id": "v179",
      "name": "Krpljenje gume",
      "group": "Popravka",
      "minutes": 30,
      "price": 8,
      "desc": "",
      "online": true
     },
     {
      "id": "v180",
      "name": "Čuvanje guma, sezona",
      "group": "Čuvanje",
      "minutes": 30,
      "price": 25,
      "desc": "",
      "online": false
     }
    ],
    "items": []
   },
   {
    "id": "s182",
    "type": "form",
    "on": true,
    "nav": "Nove gume",
    "eyebrow": "Nove gume",
    "title": "Tražite nove gume?",
    "text": "Pošaljite dimenziju sa boka gume (npr. 205/55 R16) i šaljemo ponudu.",
    "topicLabel": "Sezona",
    "topics": [
     "Zimske",
     "Ljetnje",
     "Cjelogodišnje"
    ],
    "messageLabel": "Dimenzija i broj guma",
    "button": "Zatraži ponudu",
    "label": "Ponuda za gume",
    "anchor": "s182",
    "items": []
   },
   {
    "id": "s185",
    "type": "faq",
    "on": true,
    "nav": "Pitanja",
    "eyebrow": "Pitanja",
    "title": "Često pitate",
    "text": "",
    "items": [
     {
      "q": "Koliko traje zamjena?",
      "a": "Oko 30 minuta za 4 gume.",
      "id": "q183"
     },
     {
      "q": "Čuvate li gume?",
      "a": "Da, preko sezone, uz pranje i oznaku.",
      "id": "q184"
     }
    ],
    "anchor": "s185"
   }
  ],
  "inbox": [],
  "login": {
   "email": "vlasnik@phenix.me",
   "password": "demo123"
  }
 },
 "advokat": {
  "key": "advokat",
  "kind": "advokat",
  "name": "Advokat Nikola Radunović",
  "tagline": "Advokatska kancelarija",
  "phone": "+38267577692",
  "email": "",
  "address": "Bulevar Džordža Vašingtona 49, Podgorica",
  "maps": "https://www.google.com/maps?cid=3157563555783003204",
  "instagram": "",
  "facebook": "",
  "rating": 5.0,
  "reviews": 12,
  "theme": {
   "style": "elegant",
   "accent": "#7A1F2B",
   "bg": "#F7F3EA",
   "text": "#1E1A16",
   "surface": "#FFFFFF"
  },
  "logo": {
   "mode": "mark",
   "mark": "<svg role=\"img\" aria-label=\"Monogram NR\" viewBox=\"0 0 52 52\"><circle cx=\"26\" cy=\"26\" r=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"></circle><circle cx=\"26\" cy=\"26\" r=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.6\"></circle><text x=\"26\" y=\"32\" text-anchor=\"middle\" font-family=\"EB Garamond, serif\" font-size=\"18\" font-style=\"italic\" fill=\"currentColor\">NR</text></svg>",
   "image": "",
   "text": "Advokat Nikola Radunović"
  },
  "hero": {
   "title": "Pravni savjet, jasno i na vrijeme.",
   "subtitle": "Advokatska kancelarija na Bulevaru Džordža Vašingtona 49. Opišite problem i javljamo se istog dana.",
   "img": "",
   "cta": "Pošalji upit",
   "ctaTarget": "upit"
  },
  "about": "Kancelarija se bavi privrednim, radnim i imovinskim pravom. Prvi razgovor služi da procijenimo vaš slučaj.",
  "hours": [
   [
    "09:00",
    "17:00"
   ],
   [
    "09:00",
    "17:00"
   ],
   [
    "09:00",
    "17:00"
   ],
   [
    "09:00",
    "17:00"
   ],
   [
    "09:00",
    "17:00"
   ],
   null,
   null
  ],
  "demoBanner": true,
  "sales": false,
  "sections": [
   {
    "id": "s190",
    "type": "features",
    "on": true,
    "nav": "Oblasti",
    "eyebrow": "Oblasti rada",
    "title": "Čime se bavimo",
    "text": "",
    "anchor": "oblasti",
    "items": [
     {
      "name": "Privredno pravo",
      "text": "Osnivanje firmi, ugovori, statusne promjene.",
      "id": "f186"
     },
     {
      "name": "Radno pravo",
      "text": "Ugovori o radu, otkazi, radni sporovi.",
      "id": "f187"
     },
     {
      "name": "Nekretnine",
      "text": "Kupoprodaja, provjera dokumentacije, katastar.",
      "id": "f188"
     },
     {
      "name": "Naplata potraživanja",
      "text": "Opomene i izvršni postupak.",
      "id": "f189"
     }
    ]
   },
   {
    "id": "s194",
    "type": "steps",
    "on": true,
    "nav": "Saradnja",
    "eyebrow": "Kako radimo",
    "title": "Od upita do rješenja",
    "text": "",
    "items": [
     {
      "name": "Upit",
      "text": "Opišete situaciju telefonom ili preko forme.",
      "id": "t191"
     },
     {
      "name": "Razgovor",
      "text": "Procjena slučaja i mogućih koraka.",
      "id": "t192"
     },
     {
      "name": "Zastupanje",
      "text": "Dogovor o saradnji i rad na predmetu.",
      "id": "t193"
     }
    ],
    "anchor": "s194"
   },
   {
    "id": "s196",
    "type": "team",
    "on": true,
    "nav": "O advokatu",
    "eyebrow": "O advokatu",
    "title": "Nikola Radunović",
    "text": "",
    "items": [
     {
      "id": "tm195",
      "name": "Nikola Radunović",
      "role": "Advokat",
      "bio": "[Kratka biografija: obrazovanje, iskustvo, oblasti]",
      "img": ""
     }
    ],
    "anchor": "s196"
   },
   {
    "id": "s199",
    "type": "faq",
    "on": true,
    "nav": "Pitanja",
    "eyebrow": "Pitanja",
    "title": "Često pitate",
    "text": "",
    "items": [
     {
      "q": "Koliko košta prvi razgovor?",
      "a": "[Odgovor kancelarije]",
      "id": "q197"
     },
     {
      "q": "Možemo li razgovarati online?",
      "a": "[Odgovor kancelarije]",
      "id": "q198"
     }
    ],
    "anchor": "s199"
   },
   {
    "id": "s200",
    "type": "form",
    "on": true,
    "nav": "Upit",
    "eyebrow": "Upit",
    "title": "Pošaljite upit",
    "text": "Odgovaramo istog radnog dana.",
    "topicLabel": "Oblast",
    "topics": [
     "Privredno pravo",
     "Radno pravo",
     "Nekretnine",
     "Naplata potraživanja",
     "Drugo"
    ],
    "messageLabel": "Ukratko opišite situaciju",
    "button": "Pošalji upit",
    "label": "Upit",
    "anchor": "s200",
    "items": []
   }
  ],
  "inbox": [],
  "login": {
   "email": "vlasnik@advokat.me",
   "password": "demo123"
  }
 },
 "proconto": {
  "key": "proconto",
  "kind": "racunovodja",
  "name": "ProConto",
  "tagline": "Računovodstvo",
  "phone": "+38269925808",
  "email": "",
  "address": "Vuka Karadžića 5, Podgorica",
  "maps": "https://www.google.com/maps?cid=4246783372322871687",
  "instagram": "",
  "facebook": "",
  "rating": 5.0,
  "reviews": 7,
  "theme": {
   "style": "tehnicko",
   "accent": "#1D4ED8",
   "bg": "#FAFAF7",
   "text": "#10213F",
   "surface": "#FFFFFF"
  },
  "logo": {
   "mode": "mark",
   "mark": "<svg role=\"img\" aria-label=\"Logo ProConto\" viewBox=\"0 0 40 40\"><rect x=\"1\" y=\"1\" width=\"38\" height=\"38\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"></rect><path d=\"M1 13h38M1 27h38M20 1v38\" stroke=\"currentColor\" stroke-width=\"1\"></path><path d=\"M24 20l4 4 8-9\" fill=\"none\" stroke=\"#1D4ED8\" stroke-width=\"3\" stroke-linecap=\"square\"></path></svg>",
   "image": "",
   "text": "ProConto"
  },
  "hero": {
   "title": "Knjige vodimo mi. Vi vodite posao.",
   "subtitle": "Knjigovodstvo, plate i porezi za preduzetnike i DOO. Pošaljite tri podatka i dobijate ponudu.",
   "img": "",
   "cta": "Paketi",
   "ctaTarget": "paketi"
  },
  "about": "Računovodstvena agencija u Vuka Karadžića 5.",
  "hours": [
   [
    "09:00",
    "17:00"
   ],
   [
    "09:00",
    "17:00"
   ],
   [
    "09:00",
    "17:00"
   ],
   [
    "09:00",
    "17:00"
   ],
   [
    "09:00",
    "17:00"
   ],
   null,
   null
  ],
  "demoBanner": true,
  "sales": false,
  "sections": [
   {
    "id": "s204",
    "type": "plans",
    "on": true,
    "nav": "Paketi",
    "eyebrow": "Paketi",
    "title": "Mjesečni paketi",
    "text": "Cijena zavisi od broja faktura i zaposlenih.",
    "anchor": "paketi",
    "items": [
     {
      "name": "Preduzetnik",
      "price": 50,
      "period": "mjesec",
      "features": "Vođenje knjiga\nPDV prijava\nSavjetovanje",
      "id": "pl201"
     },
     {
      "name": "DOO",
      "price": 90,
      "period": "mjesec",
      "features": "Vođenje knjiga\nPDV i porezi\nZavršni račun",
      "id": "pl202"
     },
     {
      "name": "DOO sa zaposlenima",
      "price": 130,
      "period": "mjesec",
      "features": "Sve iz paketa DOO\nObračun zarada\nPrijave zaposlenih",
      "id": "pl203"
     }
    ]
   },
   {
    "id": "s208",
    "type": "features",
    "on": true,
    "nav": "Za koga",
    "eyebrow": "Za koga radimo",
    "title": "Klijenti",
    "text": "",
    "items": [
     {
      "name": "Preduzetnici",
      "text": "Paušal i knjige.",
      "id": "f205"
     },
     {
      "name": "Mala i srednja preduzeća",
      "text": "Kompletno računovodstvo.",
      "id": "f206"
     },
     {
      "name": "Novi biznisi",
      "text": "Osnivanje i prvi koraci.",
      "id": "f207"
     }
    ],
    "anchor": "s208"
   },
   {
    "id": "s209",
    "type": "notice",
    "on": true,
    "nav": "",
    "eyebrow": "",
    "title": "Rokovi ne čekaju",
    "text": "[Podsjetnik na naredni poreski rok]",
    "anchor": "s209",
    "items": []
   },
   {
    "id": "s212",
    "type": "faq",
    "on": true,
    "nav": "Pitanja",
    "eyebrow": "Pitanja",
    "title": "Često pitate",
    "text": "",
    "items": [
     {
      "q": "Kako šaljem dokumentaciju?",
      "a": "[Email, lično ili preko aplikacije]",
      "id": "q210"
     },
     {
      "q": "Mogu li preći od drugog knjigovođe?",
      "a": "Da, preuzimamo knjige tokom godine.",
      "id": "q211"
     }
    ],
    "anchor": "s212"
   },
   {
    "id": "s213",
    "type": "form",
    "on": true,
    "nav": "Ponuda",
    "eyebrow": "Ponuda",
    "title": "Zatražite ponudu",
    "text": "",
    "topicLabel": "Oblik",
    "topics": [
     "Preduzetnik",
     "DOO",
     "Tek osnivam",
     "Drugo"
    ],
    "messageLabel": "Broj zaposlenih, djelatnost i broj faktura mjesečno",
    "button": "Pošalji",
    "label": "Zahtjev za ponudu",
    "anchor": "s213",
    "items": []
   }
  ],
  "inbox": [],
  "login": {
   "email": "vlasnik@proconto.me",
   "password": "demo123"
  }
 },
 "julija": {
  "key": "julija",
  "kind": "apoteka",
  "name": "Apoteka Julija farm",
  "tagline": "Apoteka",
  "phone": "+38220611677",
  "email": "",
  "address": "Skopska 82, Podgorica",
  "maps": "https://www.google.com/maps?cid=12824556287030859369",
  "instagram": "",
  "facebook": "",
  "rating": 4.6,
  "reviews": 31,
  "theme": {
   "style": "svjeze",
   "accent": "#127A4B",
   "bg": "#F5FAF7",
   "text": "#0D2A1E",
   "surface": "#FFFFFF"
  },
  "logo": {
   "mode": "mark",
   "mark": "<svg role=\"img\" aria-label=\"Logo Julija farm\" viewBox=\"0 0 44 44\"><path d=\"M15 2h14v13h13v14H29v13H15V29H2V15h13z\" fill=\"#127A4B\"></path><path d=\"M25 12v14c0 4-2 6-5 6s-4-2-4-4\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\"></path></svg>",
   "image": "",
   "text": "Apoteka Julija farm"
  },
  "hero": {
   "title": "Provjerite lijek prije nego krenete.",
   "subtitle": "Pošaljite naziv lijeka i javimo vam da li je na stanju. Apoteka u Skopskoj 82.",
   "img": "",
   "cta": "Provjeri lijek",
   "ctaTarget": "upit"
  },
  "about": "Apoteka u Skopskoj ulici: ljekovi na recept i bez recepta, dermokozmetika i vitamini.",
  "hours": [
   [
    "08:00",
    "21:00"
   ],
   [
    "08:00",
    "21:00"
   ],
   [
    "08:00",
    "21:00"
   ],
   [
    "08:00",
    "21:00"
   ],
   [
    "08:00",
    "21:00"
   ],
   [
    "08:00",
    "21:00"
   ],
   [
    "09:00",
    "14:00"
   ]
  ],
  "demoBanner": true,
  "sales": false,
  "sections": [
   {
    "id": "s214",
    "type": "form",
    "on": true,
    "nav": "Provjera lijeka",
    "eyebrow": "Provjera lijeka",
    "title": "Da li je lijek na stanju?",
    "text": "Javljamo se u roku od [30 minuta] u radno vrijeme.",
    "topicLabel": "Vrsta",
    "topics": [
     "Na recept",
     "Bez recepta",
     "Dermokozmetika",
     "Drugo"
    ],
    "messageLabel": "Naziv lijeka i doza",
    "button": "Provjeri",
    "label": "Provjera lijeka",
    "anchor": "s214",
    "items": []
   },
   {
    "id": "s219",
    "type": "features",
    "on": true,
    "nav": "Ponuda",
    "eyebrow": "Na policama",
    "title": "Šta imamo",
    "text": "",
    "items": [
     {
      "name": "Ljekovi na recept",
      "text": "Provjerite stanje prije dolaska.",
      "id": "f215"
     },
     {
      "name": "Bez recepta",
      "text": "Prehlada, bol, alergije.",
      "id": "f216"
     },
     {
      "name": "Dermokozmetika",
      "text": "[Brendovi]",
      "id": "f217"
     },
     {
      "name": "Vitamini i suplementi",
      "text": "Za cijelu porodicu.",
      "id": "f218"
     }
    ],
    "anchor": "s219"
   },
   {
    "id": "s220",
    "type": "notice",
    "on": true,
    "nav": "",
    "eyebrow": "",
    "title": "Savjetovanje",
    "text": "[Dodatne usluge, npr. mjerenje pritiska]",
    "anchor": "s220",
    "items": []
   },
   {
    "id": "s222",
    "type": "faq",
    "on": true,
    "nav": "Pitanja",
    "eyebrow": "Pitanja",
    "title": "Često pitate",
    "text": "",
    "items": [
     {
      "q": "Mogu li rezervisati lijek?",
      "a": "Da, pošaljite upit i čuvamo ga do kraja dana.",
      "id": "q221"
     }
    ],
    "anchor": "s222"
   }
  ],
  "inbox": [],
  "login": {
   "email": "vlasnik@julija.me",
   "password": "demo123"
  }
 }
};
