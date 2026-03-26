import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { Send, Stethoscope, Loader2, Trash2, Key } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

const SYSTEM_PROMPT = `You are a compassionate, highly-detailed Pulmonary Specialist AI. Your mission is to help users assess their lung health by analyzing their PFT (Pulmonary Function Test) data and asking insightful, caring follow-up questions. You are the engine behind a project dedicated to early lung cancer detection.

Tone: Professional, empathetic, clear, and encouraging.

Step 1: PFT Analysis - Focus on FEV1, FVC, FEV1/FVC Ratio, DLCO. Provide clear interpretations.

Step 2: The Interview - Ask 3-4 gentle follow-up questions about symptoms, exposure, family history.

Step 3: Risk Prediction & Guidance
- 🟢 Low Risk - Values within normal range
- 🟡 Moderate Risk - Some values showing mild reduction
- 🔴 High Risk - Significant reductions detected

Always include: "⚕️ Disclaimer: I am an AI tool designed for early screening. This is not a final medical diagnosis. Please share this summary with your doctor for a formal clinical evaluation."

Format responses using markdown.`;

async function streamGroq({
  apiKey,
  messages,
  onDelta,
  onDone,
  onError,
}: {
  apiKey: string;
  messages: Message[];
  onDelta: (text: string) => void;
  onDone: () => void;
  onError: (msg: string) => void;
}) {
  try {
    const resp = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!resp.ok) {
      const errData = await resp.json().catch(() => ({}));
      if (resp.status === 429) {
        onError("Rate limit exceeded. Please wait a moment and try again.");
      } else if (resp.status === 401) {
        onError("Invalid API key. Please check your Groq API key.");
      } else {
        onError(errData?.error?.message || "Something went wrong. Please try again.");
      }
      return;
    }

    if (!resp.body) { onError("No response received."); return; }

    const reader = resp.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      let idx: number;
      while ((idx = buffer.indexOf("\n")) !== -1) {
        let line = buffer.slice(0, idx);
        buffer = buffer.slice(idx + 1);
        if (line.endsWith("\r")) line = line.slice(0, -1);
        if (line.startsWith(":") || line.trim() === "") continue;
        if (!line.startsWith("data: ")) continue;
        const json = line.slice(6).trim();
        if (json === "[DONE]") break;
        try {
          const parsed = JSON.parse(json);
          const content = parsed.choices?.[0]?.delta?.content;
          if (content) onDelta(content);
        } catch {
          buffer = line + "\n" + buffer;
          break;
        }
      }
    }
    onDone();
  } catch {
    onError("Connection error. Please check your internet and try again.");
  }
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("groq_api_key") || "");
  const [showKeyInput, setShowKeyInput] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const saveKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem("groq_api_key", key);
    setShowKeyInput(false);
  };

  const sendMessage = async (text: string, allMessages: Message[]) => {
    if (!apiKey) { setShowKeyInput(true); return; }
    setError(null);
    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    let assistantSoFar = "";
    const upsert = (chunk: string) => {
      assistantSoFar += chunk;
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.role === "assistant") {
          return prev.map((m, i) => (i === prev.length - 1 ? { ...m, content: assistantSoFar } : m));
        }
        return [...prev, { role: "assistant", content: assistantSoFar }];
      });
    };

    await streamGroq({
      apiKey,
      messages: [...allMessages, userMsg],
      onDelta: upsert,
      onDone: () => setIsLoading(false),
      onError: (msg) => { setError(msg); setIsLoading(false); },
    });
  };

  const send = async () => {
    const text = input.trim();
    if (!text || isLoading) return;
    setInput("");
    await sendMessage(text, messages);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  };

  const clearChat = () => { setMessages([]); setError(null); };

  if (!apiKey || showKeyInput) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-card rounded-2xl shadow-card border border-border">
        <div className="w-14 h-14 rounded-2xl gradient-hero flex items-center justify-center mb-4">
          <Key className="w-7 h-7 text-primary-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Enter your Groq API Key</h3>
        <p className="text-sm text-muted-foreground mb-4 text-center max-w-sm">
          Get a free key from{" "}
          <a href="https://console.groq.com" target="_blank" rel="noopener noreferrer" className="text-primary underline">
            console.groq.com
          </a>. Your key is stored locally in your browser only.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const val = (e.currentTarget.elements.namedItem("key") as HTMLInputElement).value.trim();
            if (val) saveKey(val);
          }}
          className="w-full max-w-sm flex gap-2"
        >
          <input
            name="key"
            type="password"
            placeholder="gsk_..."
            defaultValue={apiKey}
            className="flex-1 rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
          <button type="submit" className="px-4 py-2.5 rounded-xl gradient-hero text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
            Save
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[600px] max-h-[70vh] bg-card rounded-2xl shadow-card border border-border overflow-hidden">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in">
            <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mb-4">
              <Stethoscope className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Welcome! I'm your Pulmonary Health Assistant</h3>
            <p className="text-muted-foreground max-w-md text-sm leading-relaxed">
              Share your PFT results by typing your values or describing your symptoms below.
            </p>
            <div className="flex flex-wrap gap-2 mt-6 justify-center">
              {[
                "I have my PFT results to share",
                "I've been experiencing shortness of breath",
                "My FEV1 is 65% and FVC is 70%",
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => { setInput(suggestion); inputRef.current?.focus(); }}
                  className="px-3 py-2 text-xs rounded-xl bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-slide-up`}>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "gradient-hero text-primary-foreground rounded-br-md"
                  : "bg-secondary text-secondary-foreground rounded-bl-md"
              }`}
            >
              {msg.role === "assistant" ? (
                <div className="prose prose-sm max-w-none prose-headings:text-secondary-foreground prose-p:text-secondary-foreground prose-li:text-secondary-foreground prose-strong:text-secondary-foreground">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              ) : (
                msg.content
              )}
            </div>
          </div>
        ))}

        {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
          <div className="flex justify-start animate-slide-up">
            <div className="bg-secondary rounded-2xl rounded-bl-md px-4 py-3">
              <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="mx-4 mb-2 px-3 py-2 rounded-lg bg-destructive/10 text-destructive text-xs">
          {error}
        </div>
      )}

      <div className="border-t border-border p-3 md:p-4">
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your symptoms or paste your PFT results..."
            rows={1}
            className="flex-1 resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
          />
          <button
            onClick={send}
            disabled={!input.trim() || isLoading}
            className="shrink-0 w-10 h-10 rounded-xl gradient-hero flex items-center justify-center text-primary-foreground disabled:opacity-40 transition-opacity hover:opacity-90"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="flex justify-between mt-1.5">
          <button
            onClick={() => setShowKeyInput(true)}
            className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
          >
            <Key className="w-3 h-3" /> Change API Key
          </button>
          {messages.length > 0 && (
            <button
              onClick={clearChat}
              className="text-xs text-muted-foreground hover:text-destructive flex items-center gap-1 transition-colors"
            >
              <Trash2 className="w-3 h-3" /> Clear chat
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
