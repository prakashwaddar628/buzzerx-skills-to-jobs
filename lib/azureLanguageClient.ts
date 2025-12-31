import { AzureKeyCredential, TextAnalyticsClient } from "@azure/ai-text-analytics";


const endpoint = process.env.AZURE_LANGUAGE_ENDPOINT!;
const apiKey = process.env.AZURE_LANGUAGE_KEY!;

export const languageClient = new TextAnalyticsClient(
    endpoint,
    new AzureKeyCredential(apiKey)
);