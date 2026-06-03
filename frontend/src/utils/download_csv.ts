// eslint-disable-next-line no-restricted-imports
import { unparse } from "papaparse";

export function createCsvHref(
  fileName: string,
  data: Map<string, string>[],
): string {
  const properties = { type: "text/csv" };
  const csvData = unparse(data.map((row) => Object.fromEntries(row)));
  const file = new File([csvData], fileName, properties);
  return URL.createObjectURL(file);
}

export function downloadCsv(fileName: string, data: Map<string, string>[]) {
  const a = document.createElement("a");
  a.setAttribute("href", createCsvHref(fileName, data));
  a.setAttribute("download", fileName);
  a.click();
}
