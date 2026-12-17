import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiFileText, FiMail, FiMessageCircle } from "react-icons/fi";
import "./Astronaut.css";
import ChatBox from "./chat/ChatBox";
import { useNavigate } from "react-router-dom";
import Ambience from "./Ambience";

export default function Astronaut() {
  const [open, setOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const wrapper = useRef(null);
  const toggle = useRef(null);
  const navigate = useNavigate();
  useEffect(() => {
    function dismiss(event) {
      if (!wrapper.current.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key !== "Escape") return;
      if (open || chatOpen) toggle.current.focus();
      setOpen(false);
      setChatOpen(false);
    }
    document.body.classList.toggle("chat-open", chatOpen);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
      document.body.classList.remove("chat-open");
    };
  }, [open, chatOpen]);

  return <>
    <div className="astronaut-wrapper" ref={wrapper}>
      <Ambience />
      <button ref={toggle} className="astro-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{open ? "Close" : "Menu"} <b>{open ? "−" : "+"}</b></span>
        <img src="/astronaut.png" className="astronaut" alt="" />
      </button>
      {open && <div className="astro-menu glass">
        <button onClick={() => {setOpen(false); setChatOpen(true);}}>
          <FiMessageCircle />Talk with Abhirup
        </button>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          <FiFileText />Resume <FiArrowUpRight />
        </a>
        <button onClick={() => {setOpen(false); navigate("/contact");}}>
          <FiMail />Hire me
        </button>
      </div>}
    </div>
    {chatOpen && <ChatBox onClose={() => setChatOpen(false)} />}
  </>;
}
