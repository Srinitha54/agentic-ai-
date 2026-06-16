import React, { useState } from "react";
import { chatWithAI } from "../api";
import { Bot, Send } from "lucide-react";

export default function AIChat() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;

    setLoading(true);

    try {
      const res = await chatWithAI(message);
      setResponse(res.data.response);
    } catch (err) {
      setResponse("Failed to get response.");
    }

    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">
          AI Energy Assistant
        </h2>
        <p className="text-slate-400">
          Ask general energy questions using Bedrock
        </p>
      </div>

      <textarea
        className="w-full h-40 bg-slate-800 border border-slate-700 rounded-xl p-4"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="How can solar reduce grid consumption?"
      />

      <button
        onClick={handleSend}
        className="flex items-center gap-2 px-5 py-3 bg-blue-600 rounded-xl"
      >
        <Send size={18} />
        Ask AI
      </button>

      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Bot />
          <span>Response</span>
        </div>

        {loading ? (
          <p>Thinking...</p>
        ) : (
          <p>{response}</p>
        )}
      </div>
    </div>
  );
}