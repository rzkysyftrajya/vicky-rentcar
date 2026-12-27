import type { KnowledgeItem } from "./types";

export type GeographicArea = {
  id: string;
  name: string;
  level: "province" | "city" | "regency" | "district";
  parentArea: string | null;
  regionalGroup: "Banjar Bakula" | null;
  aliases: string[];
};

export const localGeographicAreas: GeographicArea[] = [
  {
    id: "kalimantan-selatan",
    name: "Kalimantan Selatan",
    level: "province",
    parentArea: null,
    regionalGroup: null,
    aliases: ["Kalimantan Selatan", "Kalsel"],
  },
  {
    id: "banjarmasin-kota-banjarmasin",
    name: "Kota Banjarmasin",
    level: "city",
    parentArea: "Kalimantan Selatan",
    regionalGroup: "Banjar Bakula",
    aliases: ["Kota Banjarmasin", "Banjarmasin"],
  },
  {
    id: "banjarmasin-banjarmasin-utara",
    name: "Banjarmasin Utara",
    level: "district",
    parentArea: "Kota Banjarmasin",
    regionalGroup: null,
    aliases: ["Banjarmasin Utara"],
  },
  {
    id: "banjarmasin-banjarmasin-selatan",
    name: "Banjarmasin Selatan",
    level: "district",
    parentArea: "Kota Banjarmasin",
    regionalGroup: null,
    aliases: ["Banjarmasin Selatan"],
  },
  {
    id: "banjarmasin-banjarmasin-tengah",
    name: "Banjarmasin Tengah",
    level: "district",
    parentArea: "Kota Banjarmasin",
    regionalGroup: null,
    aliases: ["Banjarmasin Tengah"],
  },
  {
    id: "banjarmasin-banjarmasin-timur",
    name: "Banjarmasin Timur",
    level: "district",
    parentArea: "Kota Banjarmasin",
    regionalGroup: null,
    aliases: ["Banjarmasin Timur"],
  },
  {
    id: "banjarmasin-banjarmasin-barat",
    name: "Banjarmasin Barat",
    level: "district",
    parentArea: "Kota Banjarmasin",
    regionalGroup: null,
    aliases: ["Banjarmasin Barat"],
  },
  {
    id: "banjar-bakula-kota-banjarbaru",
    name: "Kota Banjarbaru",
    level: "city",
    parentArea: "Kalimantan Selatan",
    regionalGroup: "Banjar Bakula",
    aliases: ["Kota Banjarbaru", "Banjarbaru"],
  },
  {
    id: "banjar-bakula-kabupaten-banjar",
    name: "Kabupaten Banjar",
    level: "regency",
    parentArea: "Kalimantan Selatan",
    regionalGroup: "Banjar Bakula",
    aliases: ["Kabupaten Banjar"],
  },
  {
    id: "banjar-bakula-kabupaten-barito-kuala",
    name: "Kabupaten Barito Kuala",
    level: "regency",
    parentArea: "Kalimantan Selatan",
    regionalGroup: "Banjar Bakula",
    aliases: ["Kabupaten Barito Kuala", "Barito Kuala"],
  },
  {
    id: "banjar-bakula-kabupaten-tanah-laut",
    name: "Kabupaten Tanah Laut",
    level: "regency",
    parentArea: "Kalimantan Selatan",
    regionalGroup: "Banjar Bakula",
    aliases: ["Kabupaten Tanah Laut", "Tanah Laut"],
  },
  {
    id: "banjar-bakula-kabupaten-tapin",
    name: "Kabupaten Tapin",
    level: "regency",
    parentArea: "Kalimantan Selatan",
    regionalGroup: "Banjar Bakula",
    aliases: ["Kabupaten Tapin", "Tapin"],
  },
];

function normalizeLocationText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("id-ID")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function inferKnowledgeLocation(query: string) {
  return [...localGeographicAreas]
    .sort(
      (left, right) =>
        Math.max(...right.aliases.map((alias) => alias.length)) -
        Math.max(...left.aliases.map((alias) => alias.length)),
    )
    .find(({ aliases }) =>
      aliases.some((alias) =>
        ` ${query} `.includes(` ${normalizeLocationText(alias)} `),
      ),
    )?.name;
}

export function getKnowledgeLocationTerms(location: string) {
  return (
    localGeographicAreas.find(
      (area) => normalizeLocationText(area.name) === normalizeLocationText(location),
    )?.aliases ?? [location]
  );
}

export function knowledgeItemMatchesLocation(
  item: KnowledgeItem,
  location: string,
) {
  const normalizedLocation = normalizeLocationText(location);
  const values = [
    item.city,
    item.region,
    item.administrative_area,
    item.name,
    item.address,
  ]
    .filter((value): value is string => Boolean(value))
    .map(normalizeLocationText);
  const area = localGeographicAreas.find(
    (candidate) =>
      normalizeLocationText(candidate.name) === normalizedLocation,
  );

  if (area?.level === "city") {
    return values.some(
      (value) =>
        value === normalizedLocation ||
        value === normalizeLocationText(area.name) ||
        (area.name === "Kota Banjarmasin" &&
          (value === "banjarmasin" || value.startsWith("banjarmasin "))),
    );
  }
  return values.some(
    (value) =>
      value === normalizedLocation ||
      value.endsWith(` ${normalizedLocation}`) ||
      value.startsWith(`${normalizedLocation} `),
  );
}
