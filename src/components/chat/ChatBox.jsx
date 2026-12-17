import { useState } from "react";
import "./ChatBox.css";
import { askAbhirup } from "../../api/chat";
export default function ChatBox({ onClose }) {
 const [message, setMessage] = useState("");
const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! 👋 I'm Abhirup. Welcome to my Orbitfolio. Feel free to ask me anything about my projects, skills, education or experience.",
    },
  ]);

async function sendMessage() {
  if (loading || !message.trim()) return;

  const userText = message;

  setMessages((prev) => [
    ...prev,
    {
      role: "user",
      content: userText,
    },
  ]);

  setMessage("");

  setLoading(true);

  const reply = await askAbhirup(userText);

  setMessages((prev) => [
    ...prev,
    {
      role: "assistant",
      content: reply,
    },
  ]);

  setLoading(false);
}

  return (
    <div className="chatbox">

      <div className="chat-header">

        <h2>Talk with Abhirup</h2>

        <button onClick={onClose}>
          ✕
        </button>

      </div>

      <div className="chat-body">

        {messages.map((msg, index) => (

          <div
            key={index}
            className={
              msg.role === "user"
                ? "user-message"
                : "ai-message"
            }
          >
            {msg.content}
          </div>

        ))}

        {loading && (
  <div className="ai-message">
    Thinking...
  </div>
)}

      </div>

      <div className="chat-footer">

<input maxLength={1200}
  value={message}
  onChange={(e) => setMessage(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  }}
  placeholder="Ask me anything..."
/>

        <button onClick={sendMessage}>
          Send
        </button>

      </div>

    </div>
  );
}
