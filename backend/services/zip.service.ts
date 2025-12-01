import centers from "../../src/data/zipCenters.json";

export function getAddressByZip(zipCode: string) {
  return centers[zipCode] || null;
}
