// AI-EMS · ask-assistant. Only non-secret generation options are returned.
const DEEPSEEK_MODEL = "deepseek-chat";
const ALLOWED_PROVIDERS = new Set(["deepseek", "openai"]);

function normalizeApiSettings(settings) {
  const provider = ALLOWED_PROVIDERS.has(String(settings.provider || "").trim())
    ? String(settings.provider || "").trim()
    : "deepseek";
  const model =
    String(settings.model || DEEPSEEK_MODEL)
      .trim()
      .slice(0, 80) || DEEPSEEK_MODEL;
  const rawTemperature = Number(settings.temperature ?? 0.7);
  const temperature = Number.isFinite(rawTemperature) ? Math.max(0, Math.min(2, rawTemperature)) : 0.7;
  const rawMaxTokens = Number(settings.maxTokens ?? 2048);
  const maxTokens = Number.isFinite(rawMaxTokens) ? Math.max(256, Math.min(4096, Math.round(rawMaxTokens))) : 2048;
  return {
    provider,
    model,
    temperature,
    maxTokens
  };
}

module.exports = { normalizeApiSettings };
