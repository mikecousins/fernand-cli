export const BASE_URL = "https://api.getfernand.com";

let globalApiKey: string | undefined;

export function setApiKey(key: string) {
  globalApiKey = key;
}

export function getApiKey(): string {
  const key = globalApiKey || process.env.FERNAND_API_KEY;
  if (!key) {
    console.error(
      JSON.stringify({
        error:
          "No API key provided. Set FERNAND_API_KEY env var or use --api-key flag.",
      })
    );
    process.exit(1);
  }
  return key;
}
