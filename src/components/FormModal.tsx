"use client";

import { useEffect, useRef, useState } from "react";

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export default function FormModal({
  isOpen,
  onClose,
  title = "Получить презентацию",
}: FormModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setSubmitted(false);
      setName("");
      setPhone("");
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.55)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        backdropFilter: "blur(3px)",
        animation: "fadeInOverlay 0.2s ease",
      }}
    >
      <div
        style={{
          background: "#1C2B1A",
          border: "1px solid rgba(255,255,255,.12)",
          borderRadius: "16px",
          padding: "52px 48px 48px",
          width: "100%",
          maxWidth: "480px",
          position: "relative",
          animation: "slideUpModal 0.25s ease",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Закрыть"
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            background: "none",
            border: "none",
            fontSize: "22px",
            cursor: "pointer",
            color: "#6B8C64",
            lineHeight: 1,
            padding: "4px 8px",
          }}
        >
          ×
        </button>

        {!submitted ? (
          <>
            <h3
              className="font-serif text-[#E8F0E8]"
              style={{ fontSize: "28px", lineHeight: 1.2, margin: "0 0 8px" }}
            >
              {title}
            </h3>
            <p
              className="font-sans"
              style={{ fontSize: "14px", color: "rgba(200,220,200,.62)", margin: "0 0 32px" }}
            >
              Оставьте контакты — мы пришлём материалы и ответим на вопросы.
            </p>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "16px" }}>
                <input
                  type="text"
                  placeholder="Ваше имя"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="font-sans"
                  style={{
                    width: "100%",
                    border: "1px solid rgba(255,255,255,.15)",
                    borderRadius: "8px",
                    padding: "14px 16px",
                    fontSize: "15px",
                    outline: "none",
                    boxSizing: "border-box",
                    transition: "border-color 0.2s",
                    background: "rgba(255,255,255,.07)",
                    color: "#E8F0E8",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#CAA45B")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,.12)")}
                />
              </div>
              <div style={{ marginBottom: "24px" }}>
                <input
                  type="tel"
                  placeholder="Телефон"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="font-sans"
                  style={{
                    width: "100%",
                    border: "1px solid rgba(255,255,255,.15)",
                    borderRadius: "8px",
                    padding: "14px 16px",
                    fontSize: "15px",
                    outline: "none",
                    boxSizing: "border-box",
                    transition: "border-color 0.2s",
                    background: "rgba(255,255,255,.07)",
                    color: "#E8F0E8",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#CAA45B")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,.12)")}
                />
              </div>
              <button
                type="submit"
                className="font-sans"
                style={{
                  width: "100%",
                  background: "linear-gradient(135deg, #EDD090, #CAA45B)",
                  color: "#0F1A0E",
                  border: "none",
                  borderRadius: "8px",
                  padding: "15px",
                  fontSize: "15px",
                  fontWeight: 500,
                  cursor: "pointer",
                  letterSpacing: "0.5px",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "#1C2B1A")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "#0F1A0E")}
              >
                Отправить заявку
              </button>
              <p
                className="font-sans"
                style={{ fontSize: "11px", color: "#6B8C64", marginTop: "14px", textAlign: "center" }}
              >
                Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
              </p>
            </form>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "24px 0" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>✓</div>
            <h3
              className="font-serif text-[#E8F0E8]"
              style={{ fontSize: "26px", margin: "0 0 12px" }}
            >
              Спасибо!
            </h3>
            <p className="font-sans" style={{ fontSize: "15px", color: "rgba(200,220,200,.62)" }}>
              Мы свяжемся с вами в ближайшее время.
            </p>
            <button
              onClick={onClose}
              className="font-sans text-[#E8F0E8]"
              style={{
                marginTop: "28px",
                background: "none",
                border: "1px solid #0F1A0E",
                borderRadius: "8px",
                padding: "12px 32px",
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              Закрыть
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeInOverlay {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUpModal {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
