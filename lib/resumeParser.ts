import * as pdfLib from "pdf-parse";

// Helper function to retry fetches on 409 errors
async function fetchWithRetry(url: string, retries = 3, delay = 1000) {
  for (let i = 0; i < retries; i++) {
    const res = await fetch(url);

    // If successful, return the response
    if (res.ok) {
      return res;
    }

    // If it's NOT a 409, throw immediately (don't retry 404s or 500s)
    if (res.status !== 409) {
      const errorText = await res.text().catch(() => "No error details");
      console.error(`Fetch failed. Status: ${res.status}, Body: ${errorText}`);
      throw new Error(`Failed to fetch PDF: ${res.status}`);
    }

    // If it IS a 409, wait and retry
    console.warn(`Hit 409 Conflict for ${url}. Retrying in ${delay}ms... (${i + 1}/${retries})`);
    await new Promise((resolve) => setTimeout(resolve, delay));
  }

  throw new Error(`Failed to fetch PDF after ${retries} retries (Status: 409)`);
}

export async function extractTextFromPdf(pdfUrl: string): Promise<string> {
  console.log("Attempting to fetch PDF from:", pdfUrl);

  // Use the retry helper instead of direct fetch
  const res = await fetchWithRetry(pdfUrl);

  const buffer = Buffer.from(await res.arrayBuffer());

  // @ts-expect-error – CJS/ESM compatibility
  const pdfParse = pdfLib.default || pdfLib;

  const data = await pdfParse(buffer);
  return data.text || "";
}