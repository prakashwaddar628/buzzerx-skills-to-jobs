import { SearchClient, AzureKeyCredential } from "@azure/search-documents";

const endpoint = process.env.AZURE_SEARCH_ENDPOINT;
const apiKey = process.env.AZURE_SEARCH_KEY;
const indexName = process.env.AZURE_SEARCH_INDEX || "opportunities";

if (!endpoint || !apiKey) {
  throw new Error("Missing Azure Search Environment Variables (AZURE_SEARCH_ENDPOINT or AZURE_SEARCH_KEY)");
}

export const searchClient = new SearchClient(
  endpoint,
  indexName,
  new AzureKeyCredential(apiKey)
);