export type Provider = "nvidia" | "groq" | "gemini" | "openrouter" | "mistral" | "together" | "cohere" | "huggingface" | "cerebras" | "ollama";

export interface LLMOptions {
  provider: Provider;
  model?: string;
  apiKey: string;
  stream?: boolean;
  maxTokens?: number;
}

const PROVIDER_CONFIGS: Record<Provider, { baseUrl: string; defaultModel: string; openAICompatible: boolean }> = {
  nvidia:      { baseUrl: "https://integrate.api.nvidia.com/v1",              defaultModel: "meta/llama-3.1-70b-instruct",    openAICompatible: true },
  groq:        { baseUrl: "https://api.groq.com/openai/v1",                   defaultModel: "llama-3.3-70b-versatile",        openAICompatible: true },
  openrouter:  { baseUrl: "https://openrouter.ai/api/v1",                     defaultModel: "meta-llama/llama-3.1-8b-instruct:free", openAICompatible: true },
  mistral:     { baseUrl: "https://api.mistral.ai/v1",                        defaultModel: "mistral-small-latest",           openAICompatible: true },
  together:    { baseUrl: "https://api.together.xyz/v1",                      defaultModel: "meta-llama/Llama-3.3-70B-Instruct-Turbo-Free", openAICompatible: true },
  cerebras:    { baseUrl: "https://api.cerebras.ai/v1",                       defaultModel: "llama3.3-70b",                   openAICompatible: true },
  ollama:      { baseUrl: "http://localhost:11434/v1",                        defaultModel: "llama3",                         openAICompatible: true },
  gemini:      { baseUrl: "https://generativelanguage.googleapis.com/v1beta", defaultModel: "gemini-2.0-flash",               openAICompatible: false },
  cohere:      { baseUrl: "https://api.cohere.ai/v2",                         defaultModel: "command-r-plus",                 openAICompatible: false },
  huggingface: { baseUrl: "https://api-inference.huggingface.co/models",      defaultModel: "mistralai/Mistral-7B-Instruct-v0.3", openAICompatible: false },
};

export async function callLLM(
  messages: { role: string; content: string }[],
  options: LLMOptions
): Promise<string> {
  const config = PROVIDER_CONFIGS[options.provider];
  const model = options.model ?? config.defaultModel;

  if (config.openAICompatible) {
    const res = await fetch(`${config.baseUrl}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${options.apiKey}` },
      body: JSON.stringify({ model, messages, max_tokens: options.maxTokens ?? 1000, stream: false }),
    });
    const data = await res.json();
    return data.choices?.[0]?.message?.content ?? "";
  }

  if (options.provider === "gemini") {
    const res = await fetch(`${config.baseUrl}/models/${model}:generateContent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": options.apiKey,
      },
      body: JSON.stringify({ contents: messages.map(m => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })) }),
    });
    const data = await res.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  }

  if (options.provider === "cohere") {
    const res = await fetch(`${config.baseUrl}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${options.apiKey}` },
      body: JSON.stringify({ model, messages }),
    });
    const data = await res.json();
    return data.message?.content?.[0]?.text ?? "";
  }

  return "";
}
