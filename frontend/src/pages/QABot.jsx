import React, { useState } from "react";
import { askEnergyQuestion } from "../api";
import { FileQuestion, Search } from "lucide-react";

export default function QABot() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!question.trim()) return;

    setLoading(true);

    try {
      const res = await askEnergyQuestion(question);
      setAnswer(res.data.answer);
    } catch (err) {
      setAnswer("Unable to retrieve answer.");
    }

    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">
          Energy PDF Q&A
        </h2>
        <p className="text-slate-400">
          Answers are retrieved from your energy PDF
        </p>
      </div>

      <textarea
        className="w-full h-40 bg-slate-800 border border-slate-700 rounded-xl p-4"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="What is the minimum efficiency rating required for grid-connected inverters?"
      />

      <button
        onClick={handleAsk}
        className="flex items-center gap-2 px-5 py-3 bg-green-600 rounded-xl"
      >
        <Search size={18} />
        Ask PDF
      </button>

      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileQuestion />
          <span>Answer</span>
        </div>

        {loading ? (
          <p>Searching PDF...</p>
        ) : (
          <p>{answer}</p>
        )}
      </div>
    </div>
  );
}