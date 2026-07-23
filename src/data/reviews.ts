export type Review = {
  id: string;
  name: string;
  rating: number;
  /** ISO date when the review was written (YYYY-MM-DD) */
  date: string;
  /** Review body text shown on the site */
  text: string;
};

export const reviews: Review[] = [
  {
    id: "1",
    name: "Wojciech Sapieha",
    rating: 5,
    date: "2026-07-18",
    text: "Gdyby nie pomoc Auto.Hunt, kupiłbym pierwszy lepszy samochód, zupełnie nieświadomy jego stanu. Skontrolowaliśmy ponad 20 samochodów w różnych lokalizacjach. W końcu znaleźliśmy sensowną opcję.",
  },
  {
    id: "2",
    name: "Jadwiga Kowalska",
    rating: 5,
    date: "2026-07-16",
    text: "Wielkie podziękowania za pomoc. Pomogli mi i mojemu mężowi wybrać nasz pierwszy samochód. Wszystko odbyło się profesjonalnie, szybko i sprawnie.",
  },
  {
    id: "3",
    name: "Kacper Wadowski",
    rating: 5,
    date: "2026-07-16",
    text: "Jestem bardzo wdzięczny firmie za pomoc w sprowadzeniu samochodu z Belgii, sprawdzeniu jego stanu technicznego i sporządzeniu dokumentów.",
  },
  {
    id: "4",
    name: "Mateusz Wysocki",
    rating: 4,
    date: "2026-06-23",
    text: "Konkurencyjne ceny! Ceny samochodów są naprawdę atrakcyjne w porównaniu do innych firm. Dzięki temu mogłem nabyć wymarzone auto w bardzo korzystnej cenie!",
  },
  {
    id: "5",
    name: "Amelia Szymańska",
    rating: 5,
    date: "2026-06-23",
    text: "Szybka realizacja zamówienia! Po złożeniu zamówienia, samochód został dostarczony wyjątkowo szybko. Zdecydowanie polecam tę firmę!",
  },
  {
    id: "6",
    name: "Benedykt Wałęsa",
    rating: 5,
    date: "2026-04-23",
    text: "Samochód został dostarczony z Niemiec w ciągu zaledwie tygodnia. Pomogli we wszystkich formalnościach, aż do odprawy celnej i odpowiednich dokumentów.",
  },
];
