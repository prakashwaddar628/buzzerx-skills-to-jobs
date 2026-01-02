import { BlobServiceClient } from "@azure/storage-blob";
import PDFParser from "pdf2json";

export async function extractTextFromPdf(pdfUrl: string): Promise<string> {
  console.log("Starting secure download for:", pdfUrl);

  try {
    const blobServiceClient = BlobServiceClient.fromConnectionString(
      process.env.AZURE_STORAGE_CONNECTION_STRING!
    );

    const urlObj = new URL(pdfUrl);
    const pathParts = urlObj.pathname.split("/").filter(Boolean);
    const containerName = pathParts[0];
    const blobName = pathParts.slice(1).join("/");

    if (!containerName || !blobName) {
      throw new Error(`Invalid PDF URL format: ${pdfUrl}`);
    }

    const containerClient = blobServiceClient.getContainerClient(containerName);
    const blobClient = containerClient.getBlockBlobClient(blobName);

    if (!(await blobClient.exists())) {
      throw new Error(`Blob not found: ${blobName}`);
    }

    const downloadResponse = await blobClient.download(0);
    
    const readableStream = downloadResponse.readableStreamBody;
    if (!readableStream) {
      throw new Error("Failed to download blob stream");
    }

    const chunks: Buffer[] = [];
    for await (const chunk of readableStream) {
      chunks.push(chunk as Buffer);
    }
    const buffer = Buffer.concat(chunks);

    return new Promise((resolve, reject) => {
      const pdfParser = new PDFParser(null, true);

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      pdfParser.on("pdfParser_dataError", (errData: any) => {
        const errorMsg = errData.parserError?.message || errData.parserError || errData;
        console.error("PDF Parser Error:", errorMsg);
        reject(new Error(String(errorMsg)));
      });

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      pdfParser.on("pdfParser_dataReady", (_pdfData: any) => {
        try {
          const rawText = pdfParser.getRawTextContent();
          resolve(rawText);
        } catch (err) {
          reject(err);
        }
      });

      pdfParser.parseBuffer(buffer);
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("Resume Processing Error:", errorMessage);
    throw new Error(`Failed to parse resume: ${errorMessage}`);
  }
}