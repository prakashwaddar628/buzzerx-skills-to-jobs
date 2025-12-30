import { BlobServiceClient } from "@azure/storage-blob";

const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING!;
const containerName = process.env.AZURE_STORAGE_CONTAINER_NAME!;

export async function uploadResumeToBlob(
  file: File,
  userId: string
): Promise<string> {
  const blobServiceClient =
    BlobServiceClient.fromConnectionString(connectionString);

  const containerClient =
    blobServiceClient.getContainerClient(containerName);

  const buffer = Buffer.from(await file.arrayBuffer());

  const blobName = `resumes/${userId}-${Date.now()}.pdf`;
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);

  await blockBlobClient.uploadData(buffer, {
    blobHTTPHeaders: {
      blobContentType: "application/pdf",
    },
  });

  // Private blob → return URL (store this in DB)
  return blockBlobClient.url;
}
