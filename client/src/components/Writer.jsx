import React, { useState, useRef } from "react";
import "./Writer.css";

const TONES = ["friendly", "formal", "funny", "emotional", "professional", "romantic"];

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="white" width="32" height="32">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const CopyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" />
  </svg>
);

const RefreshIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.65 6.35A7.958 7.958 0 0012 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0112 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" />
  </svg>
);

const SendIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const StarIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
  </svg>
);

export default function Writer() {
  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState("hindi");
  const [length, setLength] = useState("medium");
  const [tone, setTone] = useState("friendly");
  const [generatedMessage, setGeneratedMessage] = useState("");
  const [displayedMessage, setDisplayedMessage] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const [showLinkSection, setShowLinkSection] = useState(false);
  const [toast, setToast] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const intervalRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2500);
  };

  const typeMessage = (text) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setDisplayedMessage("");
    const chars = [...text];
    let i = 0;
    intervalRef.current = setInterval(() => {
      if (i < chars.length) {
        const char = chars[i];
        i++;
        setDisplayedMessage((prev) => prev + char);
      } else {
        clearInterval(intervalRef.current);
        setShowLinkSection(true);
      }
    }, 18);
  };

  const generateMessage = async () => {
    if (!topic.trim()) {
      showToast("Please enter a topic first!");
      return;
    }

    setLoading(true);
    setError("");
    setShowOutput(true);
    setShowLinkSection(false);
    setDisplayedMessage("");
    setGeneratedMessage("");

    try {
      const response = await fetch("https://whatsapp-ai-writer-server.onrender.com/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, language, length, tone }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setGeneratedMessage(data.message);
      typeMessage(data.message);
    } catch (err) {
      setError("Error: " + (err.message || "Something went wrong. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  const copyMessage = () => {
    if (!generatedMessage) return;
    navigator.clipboard.writeText(generatedMessage).then(() => showToast("Message copied!"));
  };

  const getWaLink = () => {
    const encodedMsg = encodeURIComponent(generatedMessage);
    const phone = phoneNumber.replace(/\D/g, "");
    return phone
      ? `https://web.whatsapp.com/send?phone=${phone}&text=${encodedMsg}`
      : `https://web.whatsapp.com/send?text=${encodedMsg}`;
  };

  const getShareLink = () => {
    const encodedMsg = encodeURIComponent(generatedMessage);
    const phone = phoneNumber.replace(/\D/g, "");
    return phone
      ? `https://wa.me/${phone}?text=${encodedMsg}`
      : `https://wa.me/?text=${encodedMsg}`;
  };

  const openWhatsApp = () => {
    window.open(getWaLink(), "whatsapp_tab");
  };

  const copyLink = () => {
    navigator.clipboard.writeText(getShareLink()).then(() => showToast("Link copied!"));
  };

  const isTypingDone =
    displayedMessage.length === generatedMessage.length && generatedMessage.length > 0;

  return (
    <div className="page">
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <div className="container">
        <div className="header">
          <div className="logo-wrap">
            <WhatsAppIcon />
          </div>
          <h1>WhatsApp AI Writer</h1>
          <p className="tagline">
            Describe your topic — AI crafts the perfect message & generates your link
          </p>
        </div>

        <div className="card card-anim-1">
          <div className="section-label">Compose</div>

          <div className="field">
            <label>What's the message about?</label>
            <textarea
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Wish my friend happy birthday, remind client about payment, invite family for dinner..."
            />
          </div>

          <div className="row">
            <div className="field">
              <label>Language</label>
              <div className="select-wrap">
                <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                  <option value="hindi">Hindi</option>
                  <option value="hinglish">Hinglish</option>
                  <option value="english">English</option>
                  <option value="gujarati">Gujarati</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label>Message Length</label>
              <div className="select-wrap">
                <select value={length} onChange={(e) => setLength(e.target.value)}>
                  <option value="short">Short (1–2 lines)</option>
                  <option value="medium">Medium (3–5 lines)</option>
                  <option value="long">Detailed (6–10 lines)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="field">
            <label>Tone</label>
            <div className="tone-grid">
              {TONES.map((t) => (
                <span
                  key={t}
                  className={`tone-chip${tone === t ? " active" : ""}`}
                  onClick={() => setTone(t)}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </span>
              ))}
            </div>
          </div>

          <button className="btn-generate" onClick={generateMessage} disabled={loading}>
            {loading ? (
              <>
                <div className="spinner" />
                Generating...
              </>
            ) : (
              <>
                <StarIcon />
                Generate Message with AI
              </>
            )}
          </button>
        </div>

        {showOutput && (
          <div className="card card-anim-2">
            <div className="section-label">Generated Message</div>

            <div className="message-box">
              {displayedMessage}
              {!isTypingDone && !error && <span className="typing-cursor" />}
            </div>

            {isTypingDone && (
              <div className="char-count">{generatedMessage.length} characters</div>
            )}

            {error && <div className="error-msg">{error}</div>}

            {isTypingDone && (
              <div className="actions">
                <button className="btn-action" onClick={copyMessage}>
                  <CopyIcon /> Copy Message
                </button>
                <button className="btn-action" onClick={generateMessage}>
                  <RefreshIcon /> Regenerate
                </button>
                <button className="btn-action wa-btn" onClick={openWhatsApp}>
                  <SendIcon /> Send on WhatsApp
                </button>
              </div>
            )}
          </div>
        )}

        {showLinkSection && (
          <div className="card card-anim-3">
            <div className="section-label">WhatsApp Link</div>

            <div className="field">
              <label>
                Phone Number{" "}
                <span className="label-note">— enter number to send directly</span>
              </label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="+91 98765 43210"
              />
            </div>

            <div className="link-preview">
              <div className="link-label">Your WhatsApp link</div>
              <div className="link-text">{getShareLink()}</div>
            </div>

            <div className="actions" style={{ marginTop: "1rem" }}>
              <button className="btn-action" onClick={copyLink}>
                <CopyIcon /> Copy Link
              </button>
              {phoneNumber.replace(/\D/g, "").length >= 10 && (
                <button className="btn-action wa-btn" onClick={openWhatsApp}>
                  <SendIcon /> Send to WhatsApp
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className={`toast${toastVisible ? " show" : ""}`}>{toast}</div>
    </div>
  );
}