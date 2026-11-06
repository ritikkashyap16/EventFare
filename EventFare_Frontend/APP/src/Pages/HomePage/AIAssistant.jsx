import { useEffect, useRef, useState } from "react";
import { X, ImagePlus, Send } from "lucide-react";
import launcherImg from "../../assets/AI-Launcher-Button-Fixed-Bottom-Right.png";
import profileImg from "../../assets/AI_Profile_logo.png";

const getBotReply = async (text, image) => {
  await new Promise((resolve) => setTimeout(resolve, 900));

  if (image) {
    return "That looks like F1 the movie. It is showing at Regal Gallery this week. Would you like me to check for availability for tomorrow?";
  }
  return "Sure! I can help you with that. Could you tell me the movie or event name and your preferred time?";
};

const formatTime = (date = new Date()) =>
  date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

const Logo = ({ size = 28 }) => (
  <img
    src={profileImg}
    alt="EF Assistant"
    style={{ width: size, height: size }}
    className="shrink-0 rounded-full object-cover"
  />
);

const WELCOME_MESSAGES = [
  {
    id: "w1",
    role: "bot",
    text: "Hey there, welcome to EvensFare! I'm your EF Assistant. I can help you find movies, concerts and shows, sort out a booking, or answer questions about your tickets and wallet.",
    bold: "Hey there, welcome to EvensFare!",
  },
  {
    id: "w2",
    role: "bot",
    text: "Take your time and type below whenever you are ready. I'm here to help!",
  },
];

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [messages, setMessages] = useState(WELCOME_MESSAGES);
  const [input, setInput] = useState("");
  const [image, setImage] = useState(null);
  const [typing, setTyping] = useState(false);

  const fileRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  const canSend = (input.trim() || image) && !typing;

  const openChat = () => {
    setOpen(true);
    setShowHint(false);
  };

  const handleImagePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSend = async () => {
    if (!canSend) return;

    const text = input.trim();
    const sentImage = image;

    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: "user", text, image: sentImage, time: formatTime() },
    ]);
    setInput("");
    setImage(null);
    setTyping(true);

    try {
      const reply = await getBotReply(text, sentImage);
      setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "bot", text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "bot", text: "Sorry, something went wrong. Please try again." },
      ]);
    } finally {
      setTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const lastBotId = [...messages].reverse().find((m) => m.role === "bot")?.id;

  return (
    <div className="fixed bottom-6 right-6 z-[9000] flex flex-col items-end gap-4">
     
      {open && (
        <div className="flex h-[min(780px,80vh)] w-[min(521px,92vw)] flex-col overflow-hidden rounded-[24px] border border-[#2B2B36] bg-[#121218] text-white shadow-2xl">
          
          <div className="flex items-center justify-between border-b border-[#2B2B36] px-6 py-4">
            <div className="flex items-center gap-4">
              <Logo size={52} />
              <div>
                <h3 className="m-0 text-[20px] font-bold leading-tight">EF Assistant</h3>
                <div className="mt-1 flex items-center gap-2 text-[13px] text-[#9A9AA8]">
                  <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                  Online
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="cursor-pointer border-0 bg-transparent text-white"
            >
              <X size={28} />
            </button>
          </div>

        
          <div className="flex-1 overflow-y-auto px-5 py-6 [scrollbar-width:thin] [scrollbar-color:#3b3b46_transparent]">
            {messages.length <= WELCOME_MESSAGES.length && (
              <div className="mb-6 text-center">
                <h2 className="m-0 text-[26px] font-bold">Welcome to EventsFare</h2>
                <p className="mt-2 mb-5 text-[15px] text-[#9A9AA8]">Your friendly guide to movies, events & bookings</p>
                <span className="inline-block rounded-full border border-[#9A9AA8] px-5 py-1 text-[13px] font-semibold">
                  Today
                </span>
              </div>
            )}

            <div className="flex flex-col gap-5">
              {messages.map((msg) =>
                msg.role === "bot" ? (
                  <div key={msg.id} className="flex items-start gap-3">
                    <Logo size={28} />
                    <div className="max-w-[80%]">
                      <div className="rounded-[14px] bg-[#1E1E26] px-5 py-4 text-[16px] leading-[1.4]">
                        {msg.bold && msg.text.startsWith(msg.bold) ? (
                          <>
                            <strong>{msg.bold}</strong>
                            {msg.text.slice(msg.bold.length)}
                          </>
                        ) : (
                          msg.text
                        )}
                      </div>
                      {msg.id === lastBotId && (
                        <div className="mt-2 text-[12px] text-[#8C8C9A]">EF Assistant · Just now</div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div key={msg.id} className="flex flex-col items-end">
                    <div className="max-w-[78%] rounded-[16px] bg-gradient-to-b from-[#F6C744] to-[#D9A21B] p-[10px] text-[16px] leading-[1.35] text-black">
                      {msg.image && (
                        <img
                          src={msg.image}
                          alt="Uploaded"
                          className="mb-3 max-h-[220px] w-full rounded-[14px] border-[3px] border-black object-cover"
                        />
                      )}
                      {msg.text && <div className="px-1 pb-1">{msg.text}</div>}
                    </div>
                    <div className="mt-2 text-[12px] text-[#8C8C9A]">You · {msg.time}</div>
                  </div>
                )
              )}

              {typing && (
                <div className="flex items-start gap-3">
                  <Logo size={28} />
                  <div className="rounded-[14px] bg-[#1E1E26] px-5 py-4 text-[#9A9AA8]">Typing...</div>
                </div>
              )}
            </div>
            <div ref={bottomRef} />
          </div>

          {/* INPUT BAR */}
          <div className="border-t border-[#2B2B36] px-5 pt-5 pb-4">
            {image && (
              <div className="relative mb-3 h-16 w-16">
                <img src={image} alt="Preview" className="h-full w-full rounded-[8px] object-cover" />
                <button
                  type="button"
                  onClick={() => setImage(null)}
                  aria-label="Remove image"
                  className="absolute -right-2 -top-2 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border-0 bg-white text-black"
                >
                  <X size={12} />
                </button>
              </div>
            )}

            <div className="flex items-center gap-3 rounded-[16px] border border-[#2B2B36] bg-black px-3 py-3">
              <input ref={fileRef} type="file" accept="image/*" hidden onChange={handleImagePick} />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                aria-label="Upload image"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#3B3B46] bg-transparent text-white"
              >
                <ImagePlus size={18} />
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message"
                className="min-w-0 flex-1 border-0 bg-transparent text-[16px] text-white outline-none placeholder:text-[#8C8C9A]"
              />

              <button
                type="button"
                onClick={handleSend}
                disabled={!canSend}
                aria-label="Send message"
                className="flex h-11 w-12 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border-0 bg-gradient-to-b from-[#F6C744] to-[#D9A21B] text-black transition disabled:cursor-not-allowed disabled:bg-none disabled:bg-[#25252F] disabled:text-[#5A5A68]"
              >
                <Send size={20} fill="currentColor" />
              </button>
            </div>

            <p className="mt-3 mb-0 text-center text-[12px] text-[#6E6E7C]">
              EF Assistant can make mistakes. Please double-check important details.
            </p>
          </div>
        </div>
      )}

      {/* ================= LAUNCHER + HINT BUBBLE ================= */}
      <div className="flex items-center">
        {!open && showHint && (
          <div className="relative mr-1 w-[min(260px,60vw)] rounded-[16px] border border-[#2B2B36] bg-[#1E1E26] px-4 py-3 text-white shadow-xl">
            <button
              type="button"
              onClick={() => setShowHint(false)}
              aria-label="Dismiss"
              className="absolute right-3 top-3 cursor-pointer border-0 bg-transparent text-[#9A9AA8]"
            >
              <X size={16} />
            </button>

            <p className="m-0 pr-4 text-[14px] font-bold leading-[1.3]">
              Hi! Need help finding something to watch?
            </p>
            <button
              type="button"
              onClick={openChat}
              className="mt-2 block cursor-pointer border-0 bg-transparent p-0 ml-auto text-[12px] text-[#D9A21B]"
            >
              Ask EF Assistant
            </button>

            {/* pointer */}
            <span className="absolute right-[-7px] top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-r border-t border-[#2B2B36] bg-[#1E1E26]" />
          </div>
        )}

        <button
          type="button"
          onClick={() => (open ? setOpen(false) : openChat())}
          aria-label={open ? "Close assistant" : "Open assistant"}
          className="h-[70px] w-[70px] shrink-0 cursor-pointer border-0 bg-transparent p-0 transition hover:scale-105"
        >
          <img src={launcherImg} alt="" className="h-full w-full object-contain" />
        </button>
      </div>
    </div>
  );
}