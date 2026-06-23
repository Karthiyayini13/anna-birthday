/* eslint-disable */
/* @ts-nocheck */
"use client";

import { useEffect, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Balloon {
  id: number;
  emoji: string;
  left: string;
  duration: number;
  delay: number;
  size: number;
}

interface Confetti {
  id: number;
  left: string;
  color: string;
  width: number;
  height: number;
  duration: number;
  delay: number;
  round: boolean;
}

interface Sparkle {
  id: number;
  emoji: string;
  left: string;
  top: string;
  duration: number;
  delay: number;
}

interface BurstDot {
  id: number;
  dx: number;
  dy: number;
  color: string;
  x: number;
  y: number;
}

interface Popper {
  id: number;
  emoji: string;
  x: number;
  y: number;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const rand = (min: number, max: number) => Math.random() * (max - min) + min;
const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const BALLOON_EMOJIS = ["🎈", "🎀", "💜", "🩷", "🩵", "🫧", "🎊", "✨", "🌸"];
const SPARKLE_EMOJIS = ["✨", "⭐", "🌟", "💫", "⚡"];
const CONFETTI_COLORS = [
  "#ff79c6",
  "#bd93f9",
  "#ffd700",
  "#50fa7b",
  "#8be9fd",
  "#ffb86c",
  "#ff5555",
  "#f1fa8c",
];
const BURST_COLORS = ["#ff79c6", "#ffd700", "#bd93f9", "#50fa7b", "#8be9fd"];
const POPPER_EMOJIS = ["🎉", "🎊", "✨", "💜", "🌟"];

// ─── Component ────────────────────────────────────────────────────────────────
export default function BirthdayAnne() {
  const [revealed, setRevealed] = useState(false);
  const [burstDots, setBurstDots] = useState<BurstDot[]>([]);
  const [poppers, setPoppers] = useState<Popper[]>([]);
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [confetti, setConfetti] = useState<Confetti[]>([]);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const noBtnRef = useRef<HTMLButtonElement>(null);
  const noPos = useRef({ x: 0, y: 0 });
  const [noStyle, setNoStyle] = useState<React.CSSProperties>({
    right: 0,
    top: 0,
  });
  const idRef = useRef(0);
  const nextId = () => ++idRef.current;

  // Generate static particles once on mount
  useEffect(() => {
    const b: Balloon[] = Array.from({ length: 18 }, () => ({
      id: nextId(),
      emoji: pick(BALLOON_EMOJIS),
      left: rand(1, 95) + "%",
      duration: rand(5, 11),
      delay: rand(-8, 0),
      size: rand(28, 52),
    }));
    setBalloons(b);

    const c: Confetti[] = Array.from({ length: 40 }, () => ({
      id: nextId(),
      left: rand(0, 100) + "%",
      color: pick(CONFETTI_COLORS),
      width: rand(6, 14),
      height: rand(6, 14),
      duration: rand(3, 7),
      delay: rand(-6, 0),
      round: Math.random() > 0.5,
    }));
    setConfetti(c);

    const s: Sparkle[] = Array.from({ length: 15 }, () => ({
      id: nextId(),
      emoji: pick(SPARKLE_EMOJIS),
      left: rand(1, 95) + "%",
      top: rand(5, 90) + "%",
      duration: rand(1.5, 3.5),
      delay: rand(-3, 0),
    }));
    setSparkles(s);
  }, []);

  // Runaway No button
  const handleNoHover = () => {
    const card = noBtnRef.current?.closest(
      ".btn-wrapper",
    ) as HTMLElement | null;
    if (!card) return;
    const cw = card.offsetWidth;
    const nx = Math.random() > 0.5 ? rand(5, 50) : rand(180, cw - 80);
    const ny = Math.random() > 0.5 ? -44 : 44;
    const rot = (Math.random() - 0.5) * 20;
    setNoStyle({
      position: "absolute",
      left: Math.min(Math.max(nx, 5), cw - 90) + "px",
      top: ny + "px",
      transform: `rotate(${rot}deg)`,
      transition: "all 0.12s ease",
    });
  };

  // Burst effect
  const triggerBurst = (cx: number, cy: number) => {
    const dots: BurstDot[] = Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * 360;
      const dist = rand(40, 80);
      return {
        id: nextId(),
        dx: Math.cos((angle * Math.PI) / 180) * dist,
        dy: Math.sin((angle * Math.PI) / 180) * dist,
        color: pick(BURST_COLORS),
        x: cx,
        y: cy,
      };
    });
    setBurstDots((prev) => [...prev, ...dots]);
    setTimeout(() => {
      setBurstDots((prev) =>
        prev.filter((d) => !dots.find((nd) => nd.id === d.id)),
      );
    }, 900);

    const pops: Popper[] = Array.from({ length: 5 }, (_, i) => ({
      id: nextId(),
      emoji: pick(POPPER_EMOJIS),
      x: cx + (Math.random() - 0.5) * 80,
      y: cy + (Math.random() - 0.5) * 50,
    }));
    setPoppers((prev) => [...prev, ...pops]);
    setTimeout(() => {
      setPoppers((prev) =>
        prev.filter((p) => !pops.find((np) => np.id === p.id)),
      );
    }, 1600);
  };

  const handleYes = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!rootRef.current) return;
    const rootRect = rootRef.current.getBoundingClientRect();
    const btnRect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const cx = btnRect.left - rootRect.left + btnRect.width / 2;
    const cy = btnRect.top - rootRect.top + btnRect.height / 2;
    for (let i = 0; i < 5; i++) {
      setTimeout(
        () =>
          triggerBurst(
            cx + (Math.random() - 0.5) * 60,
            cy + (Math.random() - 0.5) * 40,
          ),
        i * 120,
      );
    }
    setTimeout(() => setRevealed(true), 500);
  };

// const audioRef = useRef<any>(null);
//   // const rootRef = useRef(null);

// useEffect(() => {
//   const handleFirstClick = () => {
//     if (audioRef.current) {
//       audioRef.current.play().catch((e) => console.log("Play prevented"));
//     }
//     document.removeEventListener("click", handleFirstClick);
//   };

//   document.addEventListener("click", handleFirstClick);
//   return () => document.removeEventListener("click", handleFirstClick);
// }, []);
  return (
    <>
      {/* Global styles injected via style tag */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Pacifico&family=Nunito:wght@400;600;700;900&display=swap');

        @keyframes floatUp {
          0%   { transform: translateY(0) rotate(-5deg); opacity: 0.9; }
          50%  { transform: translateY(-300px) rotate(5deg); opacity: 0.8; }
          100% { transform: translateY(-700px) rotate(-3deg); opacity: 0; }
        }
        @keyframes confettiFall {
          0%   { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(700px) rotate(720deg); opacity: 0; }
        }
        @keyframes sparkleAnim {
          0%, 100% { transform: scale(0.5) rotate(0deg); opacity: 0.3; }
          50%       { transform: scale(1.3) rotate(180deg); opacity: 1; }
        }
        @keyframes bounce {
          0%   { transform: translateY(0) scale(1); }
          100% { transform: translateY(-12px) scale(1.05); }
        }
        @keyframes shimmer {
          0%   { background-position: 0% 50%; }
          100% { background-position: 300% 50%; }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50%       { transform: scale(1.1); }
        }
        @keyframes revealCard {
          0%   { opacity: 0; transform: translateY(30px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes popperBurst {
          0%   { transform: scale(0) rotate(-30deg); opacity: 1; }
          50%  { transform: scale(1.5) rotate(15deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg) translateY(-20px); opacity: 0; }
        }
        @keyframes burstOut {
          0%   { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(var(--dx), var(--dy)) scale(0); opacity: 0; }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(-1deg); }
          50%       { transform: rotate(1deg); }
        }

        .bday-root {
          font-family: 'Nunito', sans-serif;
          min-height: 100vh;
          background: linear-gradient(135deg, #1a0533 0%, #3d0d6b 30%, #7b1fa2 60%, #e91e8c 100%);
          overflow: hidden;
          position: relative;
          text-align: center;
        }
        .cake-emoji {
          font-size: 72px;
          display: block;
          animation: bounce 1s ease-in-out infinite alternate;
          filter: drop-shadow(0 0 20px rgba(255,200,0,0.6));
        }
        .title-main {
          font-family: 'Pacifico', cursive;
          font-size: clamp(28px, 6vw, 52px);
          background: linear-gradient(90deg, #ffe066, #ff79c6, #a29bfe, #ffe066);
          background-size: 300% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3s linear infinite;
          line-height: 1.2;
          margin: 12px 0 4px;
        }
        .emoji-row {
          font-size: 26px;
          margin: 10px 0 18px;
          animation: pulse 2s ease-in-out infinite;
        }
        .bottom-emojis {
          font-size: 22px;
          padding: 14px 0 20px;
          animation: wiggle 2s ease-in-out infinite;
        }
        .btn-yes:hover {
          transform: scale(1.08);
          box-shadow: 0 6px 28px rgba(255,121,198,0.7) !important;
        }
        .btn-yes:active { transform: scale(0.96); }
        .message-reveal {
          animation: revealCard 0.6s ease forwards;
        }
      `}</style>

      <div className="bday-root" ref={rootRef}>
        {/* Background Music - Auto-playing and Hidden */}
        {/* <audio
          ref={audioRef} // ✅ Add ref
          className="song"
          autoPlay
          loop
          muted={false}
          style={{ display: "none" }}
        >
          <source src="/music.mp3" type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio> */}

        {/* ── Balloons ── */}
        {balloons.map((b) => (
          <div
            key={b.id}
            style={{
              position: "absolute",
              bottom: "-80px",
              left: b.left,
              fontSize: b.size + "px",
              animation: `floatUp ${b.duration}s linear ${b.delay}s infinite`,
              userSelect: "none",
              filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))",
              pointerEvents: "none",
            }}
          >
            {b.emoji}
          </div>
        ))}

        {/* ── Confetti ── */}
        {confetti.map((c) => (
          <div
            key={c.id}
            style={{
              position: "absolute",
              top: "-20px",
              left: c.left,
              width: c.width + "px",
              height: c.height + "px",
              background: c.color,
              borderRadius: c.round ? "50%" : "2px",
              animation: `confettiFall ${c.duration}s linear ${c.delay}s infinite`,
              pointerEvents: "none",
            }}
          />
        ))}

        {/* ── Sparkles ── */}
        {sparkles.map((s) => (
          <div
            key={s.id}
            style={{
              position: "absolute",
              left: s.left,
              top: s.top,
              fontSize: "18px",
              animation: `sparkleAnim ${s.duration}s ease-in-out ${s.delay}s infinite`,
              userSelect: "none",
              pointerEvents: "none",
            }}
          >
            {s.emoji}
          </div>
        ))}

        {/* ── Burst dots ── */}
        {burstDots.map((d) => (
          <div
            key={d.id}
            style={
              {
                position: "absolute",
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: d.color,
                left: d.x - 4 + "px",
                top: d.y - 4 + "px",
                // @ts-ignore CSS custom properties
                "--dx": d.dx + "px",
                "--dy": d.dy + "px",
                animation: "burstOut 0.8s ease-out forwards",
                pointerEvents: "none",
                zIndex: 20,
              } as React.CSSProperties
            }
          />
        ))}

        {/* ── Poppers ── */}
        {poppers.map((p) => (
          <div
            key={p.id}
            style={{
              position: "absolute",
              fontSize: "32px",
              left: p.x - 16 + "px",
              top: p.y - 16 + "px",
              animation: "popperBurst 1.5s ease-out forwards",
              pointerEvents: "none",
              zIndex: 20,
            }}
          >
            {p.emoji}
          </div>
        ))}

        {/* ── Hero ── */}
        <div
          style={{
            padding: "40px 20px 20px",
            position: "relative",
            zIndex: 10,
          }}
        >
          <span className="cake-emoji">🎂</span>
          <div className="title-main">Happy Birthday Anne! 🎉</div>
          <div
            style={{
              fontSize: "14px",
              color: "rgba(255,255,255,0.75)",
              letterSpacing: "2px",
              textTransform: "uppercase",
              margin: "6px 0 8px",
            }}
          >
            ★ Wishing you the very best ★
          </div>
          <div className="emoji-row">🎈 🎀 🌟 🎊 🌸 💜 🎁 ✨ 🎈</div>
          <div
            style={{
              fontSize: "22px",
              color: "rgba(255,255,255,0.5)",
              margin: "4px 0 8px",
            }}
          >
            {"💗 ⭐ 💜 ⭐ 💗"}
          </div>
        </div>

        {/* ── Question Card ── */}
        {!revealed && (
          <div
            style={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.25)",
              borderRadius: "20px",
              padding: "28px 24px 32px",
              margin: "0 auto 20px",
              maxWidth: "420px",
              position: "relative",
              zIndex: 10,
            }}
          >
            <div
              style={{
                fontSize: "18px",
                fontWeight: 700,
                color: "#fff",
                marginBottom: "20px",
              }}
            >
              🔮 Want to know more about you? 💌
            </div>
            <div
              className="btn-wrapper"
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "16px",
                position: "relative",
                height: "60px",
              }}
            >
              <button
                className="btn-yes"
                onClick={handleYes}
                style={{
                  background: "linear-gradient(135deg, #ff79c6, #bd93f9)",
                  color: "#fff",
                  border: "none",
                  padding: "12px 32px",
                  borderRadius: "50px",
                  fontSize: "16px",
                  fontWeight: 700,
                  fontFamily: "'Nunito', sans-serif",
                  cursor: "pointer",
                  boxShadow: "0 4px 20px rgba(255,121,198,0.5)",
                  transition: "transform 0.15s, box-shadow 0.15s",
                  position: "relative",
                  zIndex: 2,
                }}
              >
                ❤️ Yes, tell me! 🥹
              </button>

              <button
                ref={noBtnRef}
                onMouseOver={handleNoHover}
                onTouchStart={handleNoHover}
                style={{
                  background: "rgba(255,255,255,0.15)",
                  color: "#fff",
                  border: "1.5px solid rgba(255,255,255,0.4)",
                  padding: "12px 32px",
                  borderRadius: "50px",
                  fontSize: "16px",
                  fontWeight: 700,
                  fontFamily: "'Nunito', sans-serif",
                  cursor: "not-allowed",
                  whiteSpace: "nowrap",
                  ...noStyle,
                }}
              >
                😒 No
              </button>
            </div>
          </div>
        )}

        {/* ── Message Card ── */}
        {revealed && (
          <div
            className="message-reveal"
            style={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "20px",
              padding: "28px 24px",
              margin: "0 auto 20px",
              maxWidth: "520px",
              textAlign: "left",
              position: "relative",
              zIndex: 10,
            }}
          >
            <div
              style={{
                fontFamily: "'Pacifico', cursive",
                fontSize: "20px",
                color: "#ffd700",
                marginBottom: "14px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              💌 Hii Anneh!
            </div>
            <div
              style={{
                fontSize: "14.5px",
                color: "rgba(255,255,255,0.92)",
                lineHeight: 1.75,
                fontWeight: 600,
              }}
            >
              <span style={{ color: "#ffd700", fontWeight: 900 }}>
                Very Very Happiest Birthday Anna!
              </span>{" "}
              🌟
              <br />
              <br />
              Enaku{" "}
              <span style={{ color: "#ff79c6", fontWeight: 900 }}>anna</span> na
              rombha pidikum — apo apo tension aagum tha, aana athukulam thitita
              apram vituruven tha. 😄
              <br />
              <br />
              Un alavuku yaarum En mela  thangachi nu {" "}
              <span style={{ color: "#ffd700", fontWeight: 900 }}>
                paasamah
              </span>{" "}
              irunthathilla, including en sonthathula ulla anna nga kooda.{" "}
              <span style={{ color: "#ff79c6", fontWeight: 900 }}>
                Unna neraiya thadava aluga vachuruken
              </span>{" "}
              — athu venum nu panathilla, but{" "}
              <span style={{ color: "#ffd700", fontWeight: 900 }}>
                nee apo tha oru silathu purinjukuva
              </span>{" "}
              ndra nambikai. 🤗
              <br />
              <br />
              Epovumeh solrathu tha —{" "}
              <span style={{ color: "#ff79c6", fontWeight: 900 }}>
                unnoda santhosathuku yaaraium depend pani irukatha pls.
              </span>{" "}
              Athu unnaiye romba{" "}
              <span style={{ color: "#ffd700", fontWeight: 900 }}>
                weak aagirum.
              </span>{" "}
              💪
              <br />
              <br />
              Chinna pilla thanama irukura maari ullatha maathiko — olunga mokka
              podamah{" "}
              <span style={{ color: "#ff79c6", fontWeight: 900 }}>
                mature ah behave pannu.
              </span>{" "}
              Athigamah pesatha seyal la kaami. Oru vishayam{" "}
              <span style={{ color: "#ffd700", fontWeight: 900 }}>
                confirm aagatha vara
              </span>{" "}
              velia yaartaiumeh solatha including amma appa enta kooda.{" "}
              <span style={{ color: "#ff79c6", fontWeight: 900 }}>
                Jeyichutu, saathichutu pesu
              </span>{" "}
              — atha epovumeh nallathu! 🏆
              <br />
              <br />
              <span style={{ color: "#ffd700", fontWeight: 900 }}>
                Takkunu aluguratha maathiko.
              </span>{" "}
              Yaaru pesalana enaku enna ndra mindset ku vaa. Na pesa maten nu lam
              solla maten, but{" "}
              <span style={{ color: "#ff79c6", fontWeight: 900 }}>
                avanuku pidikathatha mostly panna maten.
              </span>{" "}
              🙅‍♀️
              <br />
              <br />
              Avan illathapo and nerla pakurapo pesuven — vera ofc poita enaku
              therla irunthalum mostly{" "}
              <span style={{ color: "#ffd700", fontWeight: 900 }}>
                contact la iruka try panren.
              </span>{" "}
              Unaku ethachum thevana kandipa{" "}
              <span style={{ color: "#ff79c6", fontWeight: 900 }}>
                enta kelu
              </span>{" "}
              — na mudinja avalvuku help panren. 💞
              <br />
              <br />
              <span style={{ color: "#ffd700", fontWeight: 900 }}>
                New year resolution eduthuruka mata so konjam change ku Birthday
                Resolution edu!
              </span>{" "}
              🎯 Epovumeh{" "}
              <span style={{ color: "#ff79c6", fontWeight: 900 }}>
                happy ah iru Annaneh!
              </span>
              <br />
              <br />
              Enala ipothaiku athigamah selavu panna mudiyalanalum — etho
              mudinja alavuku{" "}
              <span style={{ color: "#ffd700", fontWeight: 900 }}>
                efforts potukuren.
              </span>{" "}
              Adjust paniko! 🙏
              <br />
              <br />
              Thanks for everything. Enakaga neraiya panita irunthalum —
              naanum unaku panna try panren.
              <br />
              <br />
              <span style={{ color: "#ff79c6", fontWeight: 900 }}>
                Nandrigal pala Anneh.
              </span>{" "}
              🌸
            </div>
            <div
              style={{
                marginTop: "16px",
                paddingTop: "14px",
                borderTop: "1px solid rgba(255,255,255,0.2)",
                fontSize: "15px",
                color: "#a29bfe",
                fontWeight: 700,
                textAlign: "center",
              }}
            >
              💗 Thanks for being with me 💜 Happy Birthday again, Anand Anna! 🎂✨ 💗
            </div>
          </div>
        )}

        <div className="bottom-emojis">🎊 🎉 🎈 🥳 🎁 🌟 💃 🎶 🎊 🎉 🎈</div>
      </div>
    </>
  );
}
