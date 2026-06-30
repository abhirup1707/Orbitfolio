import { useState } from "react";
import "./Astronaut.css";
import ChatBox from "./chat/ChatBox";
import { useNavigate } from "react-router-dom";
export default function Astronaut() {

  const [open, setOpen] = useState(false);
const [chatOpen, setChatOpen] = useState(false);
const navigate = useNavigate();
  return(

    <>
    
<div className="astronaut-wrapper">

  <div className="click-me">
     Click Me 👉
  </div>

  <img
    src="/astronaut.png"
    className="astronaut"
    alt="astronaut"
    onClick={() => setOpen(!open)}
  />

</div>

    {open && (

      <div className="astro-menu">

        <h2>👋 Hello!</h2>

<button
onClick={() => {
  setOpen(false);
  setChatOpen(true);
  document.body.classList.add("chat-open");
}}
>
  💬 Talk with Abhirup
</button>

<button
  onClick={() => window.open("/resume.pdf", "_blank")}
>
  📄 Resume
</button>

<button
  onClick={() => {
    setOpen(false);
    navigate("/contact");
  }}
>
  📧 Hire Me
</button>

      </div>

    )}
{chatOpen && (
  <ChatBox
    onClose={() => {
  setChatOpen(false);
  document.body.classList.remove("chat-open");
}}
  />
)}
    </>

  );

}