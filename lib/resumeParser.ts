import * as pdfLib from "pdf-parse";

export async function extractTextFromPdf(pdfUrl: string): Promise<string> {
  const res = await fetch(pdfUrl);

  if (!res.ok) {
    throw new Error(`Failed to fetch PDF: ${res.status}`);
  }

  const buffer = Buffer.from(await res.arrayBuffer());

  // @ts-expect-error – CJS/ESM compatibility
  const pdfParse = pdfLib.default || pdfLib;

  const data = await pdfParse(buffer);
  return data.text || "";
}
