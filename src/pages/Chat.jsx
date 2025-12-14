import React, { useState, useEffect, useRef } from "react";
import { apiFetch } from "../utils/api";

export default function Chat({ user, onLogout }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  // ------------------------------------
  // LOAD CHAT HISTORY
  // ------------------------------------
  useEffect(() => {
    loadHistory();
  }, []);

  async function loadHistory() {
    try {
      const res = await apiFetch("/chat/history", {
        method: "GET"
      });

      if (res?.chats) {
        const formatted = res.chats.map((c) => ({
          from: c.from,
          text: c.message,
          id: c._id
        }));
        setMessages(formatted);
      }
    } catch (err) {
      console.error("History error:", err);
    }
  }

  // Auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  // ------------------------------------
  // SEND MESSAGE
  // ------------------------------------
  async function sendMessage() {
    if (!input.trim()) return;

    const text = input.trim();
    setInput("");

    // Show user message instantly
    setMessages((prev) => [
      ...prev,
      { from: "user", text, id: Date.now() }
    ]);

    setTyping(true);

    try {
      // 🔥 CALL AI BACKEND
      const res = await apiFetch("/ai/send", {
        method: "POST",
        body: JSON.stringify({ message: text })
      });

      setTyping(false);

      if (res?.reply) {
        setMessages((prev) => [
          ...prev,
          { from: "soul", text: res.reply, id: Date.now() + 1 }
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            from: "soul",
            text: "Hmm… I didn’t get that properly. Try again? 😔",
            id: Date.now() + 2
          }
        ]);
      }
    } catch (err) {
      setTyping(false);
      console.error("Send error:", err);
    }
  }

  // ------------------------------------
  // UI
  // ------------------------------------
  return (
    <div className="chat-page">
      {/* TOP BAR */}
      <div className="top-bar">
        <div className="header-left">
          <img src="/src/assets/logo.png" className="logo" alt="logo" />
          <span className="user-name">{user.name}</span>
        </div>
        <button className="logout" onClick={onLogout}>
          Logout
        </button>
      </div>

      {/* CHAT AREA */}
      <div className="chat-area">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`msg ${m.from === "user" ? "me" : "soul"}`}
          >
            {m.text}
          </div>
        ))}

        {typing && <div className="typing">SoulSync is typing…</div>}
        <div ref={bottomRef} />
      </div>

      {/* INPUT BAR */}
      <div className="send-bar">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Talk to me…"
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
