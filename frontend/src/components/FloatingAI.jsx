import { useState, useEffect, useRef } from "react";
import {
    Bot,
    FileQuestion,
    MessageSquare,
    X,
    Send,
    Trash2,
    Brain,
} from "lucide-react";
import {
    chatWithAI,
    askEnergyQuestion,
    askDeviceAgent,
} from "../api";

export default function FloatingAI() {
    const [open, setOpen] = useState(false);
    const [mode, setMode] = useState("chat");
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const [chatHistory, setChatHistory] = useState([]);
    const [qaHistory, setQaHistory] = useState([]);
    const [agentHistory, setAgentHistory] = useState([]);

    const messagesEndRef = useRef(null);

    // Load history from localStorage once on initial mount
    useEffect(() => {
        localStorage.removeItem("voltstream_chat_history");
        localStorage.removeItem("voltstream_qa_history");
        localStorage.removeItem("voltstream_agent_history");    
        
        const savedChat = localStorage.getItem("voltstream_chat_history");
        const savedQA = localStorage.getItem("voltstream_qa_history");
        const savedAgent = localStorage.getItem("voltstream_agent_history");

        if (savedChat) setChatHistory(JSON.parse(savedChat));
        if (savedQA) setQaHistory(JSON.parse(savedQA));
        if (savedAgent) setAgentHistory(JSON.parse(savedAgent));
    }, []);

    // Sync state variations safely to localStorage on update
    useEffect(() => {
        if (chatHistory.length > 0) {
            localStorage.setItem("voltstream_chat_history", JSON.stringify(chatHistory));
        }
    }, [chatHistory]);

    useEffect(() => {
        if (qaHistory.length > 0) {
            localStorage.setItem("voltstream_qa_history", JSON.stringify(qaHistory));
        }
    }, [qaHistory]);

    useEffect(() => {
        if (agentHistory.length > 0) {
            localStorage.setItem("voltstream_agent_history", JSON.stringify(agentHistory));
        }
    }, [agentHistory]);

    // Smooth scroll pinning to latest messages
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [chatHistory, qaHistory, agentHistory, loading]);

    const currentHistory =
        mode === "chat"
            ? chatHistory
            : mode === "qa"
                ? qaHistory
                : agentHistory;

    const handleAsk = async () => {
        if (!input.trim()) return;

        const prompt = input;
        const userMessage = { role: "user", content: prompt };

        if (mode === "chat") {
            setChatHistory((prev) => [...prev, userMessage]);
        } else if (mode === "qa") {
            setQaHistory((prev) => [...prev, userMessage]);
        } else {
            setAgentHistory((prev) => [...prev, userMessage]);
        }

        setInput("");
        setLoading(true);

        try {
            let answer = "";

            if (mode === "chat") {
                const res = await chatWithAI(prompt);
                answer = res.data.response;
                setChatHistory((prev) => [...prev, { role: "assistant", content: answer }]);
            } else if (mode === "qa") {
                const res = await askEnergyQuestion(prompt);
                answer = res.data.answer;
                setQaHistory((prev) => [...prev, { role: "assistant", content: answer }]);
            } else {
                const res = await askDeviceAgent(prompt);

                answer = res.data.response;

                setAgentHistory((prev) => [
                    ...prev,
                    {
                        role: "assistant",
                        content: answer,
                    },
                ]);

                window.dispatchEvent(
                    new Event("device-updated")
                );
            }
        } catch (error) {
            const errorMessage = {
                role: "assistant",
                content: "Unable to process request.",
            };

            if (mode === "chat") {
                setChatHistory((prev) => [...prev, errorMessage]);
            } else if (mode === "qa") {
                setQaHistory((prev) => [...prev, errorMessage]);
            } else {
                setAgentHistory((prev) => [...prev, errorMessage]);
            }
            console.error(error);
        }

        setLoading(false);
    };

    const clearHistory = () => {
        if (mode === "chat") {
            setChatHistory([]);
            localStorage.removeItem("voltstream_chat_history");
        } else if (mode === "qa") {
            setQaHistory([]);
            localStorage.removeItem("voltstream_qa_history");
        } else {
            setAgentHistory([]);
            localStorage.removeItem("voltstream_agent_history");
        }
    };

    return (
        <>
            {/* Floating Panel Anchor Toggle Button */}
            <button
                onClick={() => setOpen(!open)}
                className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-xl flex items-center justify-center hover:scale-110 transition text-white"
            >
                {open ? <X size={24} /> : <Brain size={24} />}
            </button>

            {/* Main Floating Terminal Workspace */}
            {open && (
                <div
                    className={`fixed bottom-24 right-6 w-[430px] h-[650px] rounded-3xl overflow-hidden shadow-2xl z-50 flex flex-col transition-colors duration-300 ${mode === "chat"
                            ? "bg-slate-900"
                            : mode === "qa"
                                ? "bg-emerald-950"
                                : "bg-purple-950"
                        }`}
                >
                    {/* Header Bar Area */}
                    <div className="p-4 border-b border-slate-700 flex justify-between items-center">
                        <div>
                            <h3 className="font-bold text-lg text-white">
                                {mode === "chat"
                                    ? "VoltStream AI Assistant"
                                    : mode === "qa"
                                        ? "VoltStream PDF Expert"
                                        : "VoltStream Device Agent"}
                            </h3>
                            <p className="text-xs text-slate-400">
                                {mode === "chat"
                                    ? "General Bedrock Assistant"
                                    : mode === "qa"
                                        ? "Energy PDF RAG Assistant"
                                        : "Smart Device Controller"}
                            </p>
                        </div>
                        <button
                            onClick={clearHistory}
                            className="text-red-400 hover:text-red-300 transition"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>

                    {/* Context Segment Switch Tabs */}
                    <div className="flex gap-2 p-3 border-b border-slate-700">
                        <button
                            onClick={() => setMode("chat")}
                            className={`flex-1 p-3 rounded-xl flex items-center justify-center gap-2 text-white font-medium transition ${mode === "chat" ? "bg-blue-600" : "bg-slate-800 hover:bg-slate-700"
                                }`}
                        >
                            <MessageSquare size={18} />
                            AI Chat
                        </button>

                        <button
                            onClick={() => setMode("qa")}
                            className={`flex-1 p-3 rounded-xl flex items-center justify-center gap-2 text-white font-medium transition ${mode === "qa" ? "bg-green-600" : "bg-slate-800 hover:bg-slate-700"
                                }`}
                        >
                            <FileQuestion size={18} />
                            PDF Expert
                        </button>

                        <button
                            onClick={() => setMode("agent")}
                            className={`flex-1 p-3 rounded-xl flex items-center justify-center gap-2 text-white font-medium transition ${mode === "agent" ? "bg-purple-600" : "bg-slate-800 hover:bg-slate-700"
                                }`}
                        >
                            <Bot size={18} />
                            Agent
                        </button>
                    </div>

                    {/* Dynamic Feed Window */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {currentHistory.length === 0 && (
                            <div className="text-center text-slate-400 mt-12">
                                {mode === "chat"
                                    ? "Start a conversation with AI"
                                    : mode === "qa"
                                        ? "Ask questions about your energy PDF"
                                        : "Control and monitor smart devices"}
                            </div>
                        )}

                        {currentHistory.map((msg, index) => (
                            <div
                                key={index}
                                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                            >
                                <div
                                    className={`max-w-[80%] px-4 py-3 rounded-2xl whitespace-pre-wrap dynamic-message ${msg.role === "user"
                                            ? "bg-blue-600 text-white"
                                            : mode === "chat"
                                                ? "bg-slate-800 text-slate-100"
                                                : mode === "qa"
                                                    ? "bg-emerald-900 text-emerald-50"
                                                    : "bg-purple-900 text-purple-50"
                                        }`}
                                >
                                    {msg.content}
                                </div>
                            </div>
                        ))}

                        {loading && (
                            <div className="text-slate-400 italic p-1 animate-pulse">
                                Thinking...
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Message Dispatch Frame */}
                    <div className="border-t border-slate-700 p-3">
                        <div className="flex gap-2">
                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        handleAsk();
                                    }
                                }}
                                placeholder={
                                    mode === "chat"
                                        ? "Ask the AI assistant..."
                                        : mode === "qa"
                                            ? "Ask about the PDF..."
                                            : "Turn on Water Heater..."
                                }
                                className="flex-1 bg-slate-800 text-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-600"
                            />

                            <button
                                onClick={handleAsk}
                                className={`px-4 rounded-xl text-white transition-colors duration-200 ${mode === "chat"
                                        ? "bg-blue-600 hover:bg-blue-500"
                                        : mode === "qa"
                                            ? "bg-green-600 hover:bg-green-500"
                                            : "bg-purple-600 hover:bg-purple-500"
                                    }`}
                            >
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}