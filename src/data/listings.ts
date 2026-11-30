// All 40 accommodation cards of https://www.dragobrat.biz/dragobrat.html (fetched and re-checked 2026-11-30), in page order.
// Prices are copied as published (hyphen replaced by an en dash); nothing is rounded or added.
// Name fixes: «Aipin» -> «Alpin» (card URL alpin.html), missing bracket/space in Veloria and Diamant; «+ завтрак» -> «+ сніданок».
export type Unit = "person" | "room";
export type Kind = "hotel" | "sadyba" | "cottage" | "villa" | "glamping";

export interface Listing {
  id: string;
  name: string;
  kind: Kind;
  kindLabel: string;
  unit: Unit;
  /** Unit as published; empty when the card gives none. */
  unitLabel: string;
  /** Lower bound in UAH, used for sorting; null = «договірна». */
  min: number | null;
  /** Price text as published, without the currency. */
  price: string | null;
  includes: string | null;
  /** Extra line under the price, e.g. what «за глемпінг» means. */
  note?: string;
  img: string;
  /** Size of the 400 px rendition and real width of the large one. */
  w: number;
  h: number;
  big: number;
}

export const kinds: { id: Kind; label: string }[] = [
  { id: "hotel", label: "Готелі" },
  { id: "sadyba", label: "Приватні садиби" },
  { id: "cottage", label: "Котеджі" },
  { id: "villa", label: "Вілла" },
  { id: "glamping", label: "Глемпінг" },
];

export const listings: Listing[] = [
  {"id": "alpin", "name": "Alpin Eco Chalet", "kind": "hotel", "kindLabel": "Готель", "unit": "room", "unitLabel": "за номер", "min": 2800, "price": "2800–3600", "includes": "+ 2-разове харчування", "img": "alpin", "w": 400, "h": 267, "big": 600},
  {"id": "freerider", "name": "Free Rider", "kind": "hotel", "kindLabel": "Готель", "unit": "room", "unitLabel": "за номер", "min": 3600, "price": "3600–7500", "includes": "+ 2-разове харчування", "img": "freerider", "w": 400, "h": 267, "big": 600},
  {"id": "milenium", "name": "Міленіум", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": 1400, "price": "1400–1800", "includes": "+ 2-разове харчування", "img": "milenium", "w": 400, "h": 267, "big": 800},
  {"id": "maryina", "name": "Марина", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": 1500, "price": "1500", "includes": "+ 2-разове харчування", "img": "maryina", "w": 400, "h": 267, "big": 800},
  {"id": "hatamagnata", "name": "Хата Магната", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": 1500, "price": "1500", "includes": "+ сніданок", "img": "hatamagnata", "w": 400, "h": 267, "big": 800},
  {"id": "adrenalin", "name": "Адреналін", "kind": "hotel", "kindLabel": "Готель", "unit": "room", "unitLabel": "за номер", "min": 4800, "price": "4800–6500", "includes": "+ сніданок", "img": "adrenalin", "w": 400, "h": 267, "big": 800},
  {"id": "villadrago", "name": "Вілла Драгобрат", "kind": "villa", "kindLabel": "Вілла", "unit": "room", "unitLabel": "за номер", "min": 3300, "price": "3300–19000", "includes": "+ сніданок і СПА", "img": "villadrago", "w": 400, "h": 267, "big": 800},
  {"id": "vvedmedytsya", "name": "Велика ведмедиця", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": 1200, "price": "1200", "includes": "+ 2-разове харчування", "img": "vvedmedytsya", "w": 400, "h": 267, "big": 800},
  {"id": "veloria", "name": "Veloria (Велорія)", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": 1200, "price": "1200–1400", "includes": "+ 2-разове харчування", "img": "veloria", "w": 400, "h": 267, "big": 800},
  {"id": "verhovyna", "name": "Верховина", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": 900, "price": "900", "includes": "+ сніданок", "img": "verhovyna", "w": 400, "h": 267, "big": 800},
  {"id": "votavilu", "name": "Вотавілю", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": 1450, "price": "1450–2080", "includes": "+ 2-разове харчування", "img": "votavilu", "w": 400, "h": 267, "big": 600},
  {"id": "grandlion", "name": "Grand Lion", "kind": "hotel", "kindLabel": "Готель", "unit": "room", "unitLabel": "за номер", "min": 2600, "price": "2600–5000", "includes": "+ 2-разове харчування", "img": "grandlion", "w": 400, "h": 267, "big": 800},
  {"id": "goryzont", "name": "Горизонт", "kind": "hotel", "kindLabel": "Готель", "unit": "room", "unitLabel": "за номер", "min": 3000, "price": "3000–7200", "includes": "+ 2-разове харчування", "img": "goryzont", "w": 400, "h": 267, "big": 800},
  {"id": "dvmisyatsiv", "name": "12 місяців", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": 1400, "price": "1400–1600", "includes": "+ 2-разове харчування", "img": "dvmisyatsiv", "w": 400, "h": 267, "big": 600},
  {"id": "dan", "name": "Дан", "kind": "hotel", "kindLabel": "Готель", "unit": "room", "unitLabel": "за номер", "min": 2800, "price": "2800–4400", "includes": "+ 2-разове харчування", "img": "dan", "w": 400, "h": 267, "big": 600},
  {"id": "diamant", "name": "Діамант (Diamant)", "kind": "hotel", "kindLabel": "Готель", "unit": "room", "unitLabel": "за номер", "min": 4600, "price": "4600–7800", "includes": "+ 2-разове харчування", "img": "diamant", "w": 400, "h": 255, "big": 800},
  {"id": "zatysokd", "name": "Затишок Драгобрат", "kind": "hotel", "kindLabel": "Готель", "unit": "room", "unitLabel": "за номер", "min": 3100, "price": "3100–6200", "includes": "+ сніданок", "img": "zatysokd", "w": 400, "h": 267, "big": 800},
  {"id": "kkarpat", "name": "Казка Карпат", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": 1500, "price": "1500–1750", "includes": "+ 2-разове харчування", "img": "kkarpat", "w": 400, "h": 267, "big": 800},
  {"id": "kalyna", "name": "Калина", "kind": "sadyba", "kindLabel": "Приватна садиба", "unit": "person", "unitLabel": "з особи", "min": 800, "price": "800", "includes": "+ 2-разове харчування", "img": "kalyna", "w": 400, "h": 267, "big": 800},
  {"id": "kremin", "name": "Кремінь", "kind": "hotel", "kindLabel": "Готель", "unit": "room", "unitLabel": "за номер", "min": null, "price": null, "includes": "+ 2-разове харчування", "img": "kremin", "w": 400, "h": 267, "big": 800},
  {"id": "kushavel", "name": "Кушавель", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": 1500, "price": "1500", "includes": "+ 2-разове харчування", "img": "kushavel", "w": 400, "h": 267, "big": 800},
  {"id": "laromani", "name": "La romani", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": 1200, "price": "1200–1300", "includes": "+ 2-разове харчування", "img": "laromani", "w": 400, "h": 267, "big": 800},
  {"id": "marika", "name": "Маріка", "kind": "hotel", "kindLabel": "Готель", "unit": "room", "unitLabel": "за номер", "min": 3700, "price": "3700–7430", "includes": "+ сніданок", "img": "marika", "w": 400, "h": 267, "big": 800},
  {"id": "panoramak", "name": "Панорама Карпат", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": 1000, "price": "1000", "includes": "+ сніданок", "img": "panoramak", "w": 400, "h": 267, "big": 800},
  {"id": "pipash", "name": "Піпаш", "kind": "hotel", "kindLabel": "Готель", "unit": "room", "unitLabel": "за номер", "min": 3100, "price": "3100–6200", "includes": "+ 2-разове харчування", "img": "pipash", "w": 400, "h": 267, "big": 800},
  {"id": "perlynak", "name": "Перлина Карпат", "kind": "glamping", "kindLabel": "Глемпінг", "unit": "room", "unitLabel": "за глемпінг", "min": 4000, "price": "4000", "includes": null, "note": "Ціна за весь об’єкт, не за номер", "img": "perlynak", "w": 400, "h": 267, "big": 800},
  {"id": "polonyna", "name": "Полонина", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": 1000, "price": "1000–1200", "includes": "+ 2-разове харчування", "img": "polonyna", "w": 400, "h": 267, "big": 800},
  {"id": "prolisok", "name": "Пролісок", "kind": "sadyba", "kindLabel": "Приватна садиба", "unit": "person", "unitLabel": "з особи", "min": 1000, "price": "1000–1500", "includes": "+ 2-разове харчування", "img": "prolisok", "w": 400, "h": 267, "big": 800},
  {"id": "smerekovah", "name": "Smerekova hata", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": 1200, "price": "1200", "includes": "+ сніданок", "img": "smerekovah", "w": 400, "h": 267, "big": 600},
  {"id": "smhata", "name": "Смерекова хата", "kind": "cottage", "kindLabel": "Котедж", "unit": "room", "unitLabel": "за номер", "min": null, "price": null, "includes": "+ 2-разове харчування", "img": "smhata", "w": 400, "h": 267, "big": 600},
  {"id": "smerichka", "name": "Смерічка", "kind": "hotel", "kindLabel": "Готель", "unit": "room", "unitLabel": "за номер", "min": null, "price": null, "includes": "+ 2-разове харчування", "img": "smerichka", "w": 400, "h": 267, "big": 600},
  {"id": "skelya", "name": "Скеля", "kind": "hotel", "kindLabel": "Туристичний комплекс", "unit": "person", "unitLabel": "з особи", "min": 1600, "price": "1600", "includes": "+ 2-разове харчування", "img": "skelya", "w": 400, "h": 267, "big": 800},
  {"id": "stupar", "name": "Ступар", "kind": "hotel", "kindLabel": "Готель", "unit": "room", "unitLabel": "за номер", "min": 3000, "price": "3000–4800", "includes": "+ 2-разове харчування і басейн", "img": "stupar", "w": 400, "h": 267, "big": 800},
  {"id": "uslavika", "name": "У Славіка", "kind": "cottage", "kindLabel": "Котедж", "unit": "person", "unitLabel": "з особи", "min": null, "price": null, "includes": null, "img": "uslavika", "w": 400, "h": 267, "big": 800},
  {"id": "ustepana", "name": "У Степана", "kind": "hotel", "kindLabel": "Міні-готель", "unit": "room", "unitLabel": "", "min": null, "price": null, "includes": null, "note": "Одиницю ціни заклад не вказав", "img": "ustepana", "w": 400, "h": 267, "big": 600},
  {"id": "ustozi", "name": "У Стозі", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": 1500, "price": "1500–1800", "includes": "+ 2-разове харчування", "img": "ustozi", "w": 400, "h": 267, "big": 600},
  {"id": "fafaita", "name": "Файна Файта", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": 1500, "price": "1500", "includes": "+ 2-разове харчування", "img": "fafaita", "w": 400, "h": 267, "big": 800},
  {"id": "shovkovak", "name": "Шовкова Косиця", "kind": "hotel", "kindLabel": "Готель", "unit": "person", "unitLabel": "з особи", "min": null, "price": null, "includes": "+ 2-разове харчування", "img": "shovkovak", "w": 400, "h": 267, "big": 800},
  {"id": "yalynka", "name": "Ялинка", "kind": "hotel", "kindLabel": "Гірський притулок", "unit": "person", "unitLabel": "з особи", "min": 1000, "price": "1000–1300", "includes": "+ 2-разове харчування", "img": "yalynka", "w": 400, "h": 267, "big": 800},
];
