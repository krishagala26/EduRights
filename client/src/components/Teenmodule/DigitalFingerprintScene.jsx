// import React, { useState } from "react";

// const h = React.createElement;

// export default function DigitalFingerprintScene() {
//   const [mode, setMode] = useState("idle");

//   const nodes = [
//     { id: 1, x: 215, y: 35, label: "Friend 1" },
//     { id: 2, x: 315, y: 45, label: "Group B" },
//     { id: 3, x: 340, y: 115, label: "Screenshots" },
//     { id: 4, x: 270, y: 165, label: "Other School" },
//   ];

//   return h(
//     "div",
//     {
//       className: "card tint-mint",
//       style: { padding: "1rem", borderRadius: "14px" },
//     },
//     h(
//       "div",
//       {
//         style: {
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           flexWrap: "wrap",
//           gap: "0.5rem",
//           marginBottom: "0.75rem",
//         },
//       },
//       h("b", null, "Interactive Simulation: The Digital Ripple"),
//       h(
//         "span",
//         { className: "chip light" },
//         mode === "idle"
//           ? "📱 Waiting for your move"
//           : mode === "forwarded"
//           ? "🚨 Exponential spread: 42 → 500+ views"
//           : "🛡️ Chain broken & reported (1930)"
//       )
//     ),
//     h(
//       "svg",
//       {
//         viewBox: "0 0 400 200",
//         width: "100%",
//         height: "185",
//         role: "img",
//         "aria-label": "Digital footprint spread simulation",
//         style: {
//           background: "#ffffff",
//           borderRadius: "10px",
//           display: "block",
//           marginBottom: "0.75rem",
//         },
//       },
//       h("line", {
//         x1: 65,
//         y1: 100,
//         x2: 140,
//         y2: 100,
//         stroke: "#24204A",
//         strokeWidth: 3,
//         strokeDasharray: "4 4",
//       }),
//       ...nodes.map((n) =>
//         h("line", {
//           key: `l-${n.id}`,
//           x1: 140,
//           y1: 100,
//           x2: n.x,
//           y2: n.y,
//           stroke:
//             mode === "forwarded"
//               ? "#FF5C5C"
//               : mode === "stopped"
//               ? "#2BB673"
//               : "#D5D2E8",
//           strokeWidth: mode === "forwarded" ? 3 : 2,
//           strokeDasharray: mode === "stopped" ? "5 5" : undefined,
//         })
//       ),
//       h(
//         "g",
//         { transform: "translate(65, 100)" },
//         h("circle", { r: 24, fill: "#FFC93C", stroke: "#24204A", strokeWidth: 3 }),
//         h("text", { x: 0, y: 5, textAnchor: "middle", fontSize: 15 }, "💬"),
//         h(
//           "text",
//           { x: 0, y: 40, textAnchor: "middle", fontSize: 9, fontWeight: "bold", fill: "#24204A" },
//           "Class Chat (42)"
//         )
//       ),
//       h(
//         "g",
//         { transform: "translate(140, 100)" },
//         h("circle", {
//           r: 26,
//           fill: mode === "forwarded" ? "#FFE3E3" : mode === "stopped" ? "#D6F5E3" : "#8B6CFF",
//           stroke: "#24204A",
//           strokeWidth: 3,
//         }),
//         h(
//           "text",
//           { x: 0, y: 6, textAnchor: "middle", fontSize: 16 },
//           mode === "forwarded" ? "😰" : mode === "stopped" ? "🛡️" : "📱"
//         ),
//         h(
//           "text",
//           { x: 0, y: 42, textAnchor: "middle", fontSize: 9, fontWeight: "bold", fill: "#24204A" },
//           "Your Phone"
//         )
//       ),
//       ...nodes.map((n) =>
//         h(
//           "g",
//           {
//             key: `n-${n.id}`,
//             transform: `translate(${n.x}, ${n.y})`,
//             style: { opacity: mode === "stopped" ? 0.35 : 1 },
//           },
//           h("circle", {
//             r: 17,
//             fill: mode === "forwarded" ? "#FF5C5C" : "#E4DCFF",
//             stroke: "#24204A",
//             strokeWidth: 2.5,
//           }),
//           h(
//             "text",
//             { x: 0, y: 5, textAnchor: "middle", fontSize: 11 },
//             mode === "forwarded" ? "🔥" : "👤"
//           ),
//           h(
//             "text",
//             { x: 0, y: 29, textAnchor: "middle", fontSize: 9, fontWeight: "bold", fill: "#24204A" },
//             n.label
//           )
//         )
//       )
//     ),
//     h(
//       "div",
//       { className: "btnrow" },
//       h(
//         "button",
//         {
//           type: "button",
//           className: `btn sm ${mode === "forwarded" ? "" : "ghost"}`,
//           onClick: () => setMode("forwarded"),
//         },
//         "Forward to 1 friend"
//       ),
//       h(
//         "button",
//         {
//           type: "button",
//           className: `btn sm ${mode === "stopped" ? "" : "ghost"}`,
//           onClick: () => setMode("stopped"),
//         },
//         "Block & Report (1930)"
//       ),
//       mode !== "idle" &&
//         h(
//           "button",
//           {
//             type: "button",
//             className: "btn ghost sm",
//             onClick: () => setMode("idle"),
//           },
//           "Reset"
//         )
//     ),
//     mode !== "idle" &&
//       h(
//         "p",
//         { className: "small", style: { marginTop: "0.65rem", marginBottom: 0 } },
//         mode === "forwarded"
//           ? "Forwarding to 'just one person' creates permanent copies and screenshots out of your control."
//           : "Stopping the chain and reporting triggers the 2-hour takedown rule under the IT Rules."
//       )
//   );
// }


import React, { useEffect, useState } from "react";

const POINTS_PER_ANSWER = 20;

const scenes = [
  {
    title: "One Small Forward",
    place: "Class group chat",
    emoji: "📱",
    character: "🧑‍💻",
    narration:
      "A classmate shares an embarrassing screenshot in your class group. Someone asks you to forward it to just one more friend. It seems harmless, but you pause before tapping Forward.",
    dialogue:
      "Just send it to one person! Nobody will know it came from you."
  },
  {
    title: "The Digital Ripple",
    place: "Online social network",
    emoji: "🌐",
    character: "😟",
    narration:
      "Your friend forwards the screenshot to another group. Someone saves it, takes another screenshot and shares it elsewhere. You realise that digital content can travel far beyond its original audience.",
    dialogue:
      "I only shared it once. How did it reach so many people?"
  },
  {
    title: "Take Control",
    place: "After-school conversation",
    emoji: "🛡️",
    character: "🤝",
    narration:
      "You decide not to forward the content further. You save relevant evidence safely, block the account if needed and seek help from a trusted adult or the appropriate reporting channel.",
    dialogue:
      "Can we report this instead of spreading it further?"
  }
];

const quizQuestions = [
  {
    prompt: "What is a digital footprint?",
    options: [
      { id: "a", text: "Only the photos you upload" },
      { id: "b", text: "The trail of information and activities you leave online" },
      { id: "c", text: "The storage space on your phone" },
      { id: "d", text: "Only your passwords" }
    ],
    answer: "b",
    explanation:
      "A digital footprint is the trail of information you leave online through posts, comments, searches, interactions and other digital activities."
  },
  {
    prompt: "What can happen when you forward an embarrassing screenshot?",
    options: [
      { id: "a", text: "It automatically disappears" },
      { id: "b", text: "Only the original sender can see it" },
      { id: "c", text: "It can be copied, saved and shared beyond your control" },
      { id: "d", text: "It cannot be downloaded" }
    ],
    answer: "c",
    explanation:
      "Screenshots and forwarded content can create copies that are difficult to control. Think before sharing someone else's private information."
  },
  {
    prompt: "Which of these is the safest way to protect your accounts?",
    options: [
      { id: "a", text: "Use the same password everywhere" },
      { id: "b", text: "Share passwords with online friends" },
      { id: "c", text: "Use strong, unique passwords and enable two-factor authentication" },
      { id: "d", text: "Write your password in a public profile" }
    ],
    answer: "c",
    explanation:
      "Strong, unique passwords reduce the risk of account compromise. Two-factor authentication adds another layer of protection."
  },
  {
    prompt: "Someone is sharing your private images or threatening you online. What should you do?",
    options: [
      { id: "a", text: "Forward the images to everyone" },
      { id: "b", text: "Pay them immediately" },
      { id: "c", text: "Preserve relevant evidence safely, stop engaging and seek help from a trusted adult and appropriate reporting channel" },
      { id: "d", text: "Keep it secret and handle everything alone" }
    ],
    answer: "c",
    explanation:
      "You do not have to handle online threats alone. Do not forward the content. Seek help, preserve relevant evidence safely and report the incident."
  },
  {
    prompt: "What is the purpose of blocking and reporting an account?",
    options: [
      { id: "a", text: "To encourage the person to contact you elsewhere" },
      { id: "b", text: "To limit unwanted contact and alert the platform to harmful behaviour" },
      { id: "c", text: "To delete every copy from the internet automatically" },
      { id: "d", text: "To make the account more popular" }
    ],
    answer: "b",
    explanation:
      "Blocking helps prevent further contact from an account. Reporting alerts the platform so it can review the content or behaviour under its policies."
  },
  {
    prompt: "Which official Indian portal can be used to report cybercrime?",
    options: [
      { id: "a", text: "cybercrime.gov.in" },
      { id: "b", text: "india.gov.in/sports" },
      { id: "c", text: "uidai.gov.in" },
      { id: "d", text: "parivahan.gov.in" }
    ],
    answer: "a",
    explanation:
      "The National Cyber Crime Reporting Portal is the Government of India's official online platform for reporting cybercrime. The 1930 helpline is specifically used for reporting financial cyber fraud."
  }
];

const factsAndLinks = [
  {
    title: "Your Digital Footprint",
    detail:
      "Posts, comments, likes, shared photos and online interactions can contribute to your digital footprint. Think about what you share and who can see it."
  },
  {
    title: "Screenshots Can Travel",
    detail:
      "Deleting a message or post does not guarantee that every copy disappears. Someone may already have saved or forwarded it. Always respect another person's privacy."
  },
  {
    title: "Protect Your Accounts",
    detail:
      "Use strong and unique passwords, enable two-factor authentication, keep privacy settings updated and never share passwords or verification codes."
  },
  {
    title: "If Someone Harasses You Online",
    detail:
      "Do not blame yourself. Avoid engaging with threats, preserve relevant evidence safely, block the account where appropriate and ask a trusted adult for help."
  },
  {
    title: "Where Can You Report Cybercrime?",
    detail:
      "The National Cyber Crime Reporting Portal accepts online cybercrime complaints. Helpline 1930 is for financial cyber fraud. For children who need care and protection, Child Helpline 1098 is available."
  }
];

const officialLinks = [
  {
    label: "National Cyber Crime Reporting Portal",
    href: "https://cybercrime.gov.in/",
    note: "Official Government of India cybercrime reporting portal."
  },
  {
    label: "Cyber Fraud Helpline – 1930",
    href: "https://www.mha.gov.in/",
    note: "Ministry of Home Affairs information. 1930 is for financial cyber fraud."
  },
  {
    label: "CERT-In",
    href: "https://www.cert-in.org.in/",
    note: "Indian Computer Emergency Response Team."
  },
  {
    label: "Sanchar Saathi",
    href: "https://sancharsaathi.gov.in/",
    note: "Department of Telecommunications citizen security services."
  }
];

const speak = (text) => {
  if (!("speechSynthesis" in window)) {
    alert("Voice narration is not supported in this browser.");
    return;
  }

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-IN";
  speech.rate = 0.92;
  speech.pitch = 1.05;

  window.speechSynthesis.speak(speech);
};

function DigitalRippleSimulation() {
  const [mode, setMode] = useState("idle");

  const nodes = [
    { id: 1, x: 215, y: 35, label: "Friend 1" },
    { id: 2, x: 315, y: 45, label: "Group B" },
    { id: 3, x: 340, y: 115, label: "Screenshots" },
    { id: 4, x: 270, y: 165, label: "Other School" }
  ];

  return (
    <div className="ripple-box">
      <div className="ripple-heading">
        <strong>📲 Interactive Simulation: The Digital Ripple</strong>
        <span className="ripple-status">
          {mode === "idle"
            ? "Waiting for your move"
            : mode === "forwarded"
            ? "🚨 Content is spreading"
            : "🛡️ Chain stopped"}
        </span>
      </div>

      <svg
        viewBox="0 0 400 205"
        width="100%"
        role="img"
        aria-label="Simulation showing how a message can spread through online groups"
        style={{
          background: "#ffffff",
          borderRadius: 12,
          display: "block",
          marginTop: 12
        }}
      >
        <line
          x1="65"
          y1="100"
          x2="140"
          y2="100"
          stroke="#64748b"
          strokeWidth="3"
          strokeDasharray="4 4"
        />

        {nodes.map((node) => (
          <line
            key={`line-${node.id}`}
            x1="140"
            y1="100"
            x2={node.x}
            y2={node.y}
            stroke={
              mode === "forwarded"
                ? "#ef4444"
                : mode === "stopped"
                ? "#16a34a"
                : "#d5d2e8"
            }
            strokeWidth={mode === "forwarded" ? 3 : 2}
            strokeDasharray={mode === "stopped" ? "5 5" : undefined}
          />
        ))}

        <g transform="translate(65, 100)">
          <circle r="24" fill="#facc15" stroke="#263044" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontSize="16">💬</text>
          <text
            x="0"
            y="40"
            textAnchor="middle"
            fontSize="9"
            fontWeight="bold"
            fill="#263044"
          >
            Class Chat
          </text>
        </g>

        <g transform="translate(140, 100)">
          <circle
            r="26"
            fill={
              mode === "forwarded"
                ? "#fee2e2"
                : mode === "stopped"
                ? "#dcfce7"
                : "#a78bfa"
            }
            stroke="#263044"
            strokeWidth="3"
          />
          <text x="0" y="6" textAnchor="middle" fontSize="16">
            {mode === "forwarded" ? "😰" : mode === "stopped" ? "🛡️" : "📱"}
          </text>
          <text
            x="0"
            y="42"
            textAnchor="middle"
            fontSize="9"
            fontWeight="bold"
            fill="#263044"
          >
            Your Phone
          </text>
        </g>

        {nodes.map((node) => (
          <g
            key={`node-${node.id}`}
            transform={`translate(${node.x}, ${node.y})`}
            opacity={mode === "stopped" ? 0.45 : 1}
          >
            <circle
              r="17"
              fill={mode === "forwarded" ? "#f87171" : "#e4dcff"}
              stroke="#263044"
              strokeWidth="2.5"
            />
            <text x="0" y="5" textAnchor="middle" fontSize="11">
              {mode === "forwarded" ? "🔥" : "👤"}
            </text>
            <text
              x="0"
              y="29"
              textAnchor="middle"
              fontSize="9"
              fontWeight="bold"
              fill="#263044"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>

      <p style={{ fontSize: 14, lineHeight: 1.6 }}>
        Imagine a screenshot being forwarded from one person to another.
        What happens when more people save and share it?
      </p>

      <div className="game-actions">
        <button
          type="button"
          className="game-btn"
          onClick={() => setMode("forwarded")}
        >
          Forward to 1 friend
        </button>

        <button
          type="button"
          className="game-btn secondary"
          onClick={() => setMode("stopped")}
        >
          🛡️ Stop & Report
        </button>

        {mode !== "idle" && (
          <button
            type="button"
            className="game-btn secondary"
            onClick={() => setMode("idle")}
          >
            Reset
          </button>
        )}
      </div>

      {mode !== "idle" && (
        <div className={"feedback-box " + (mode === "stopped" ? "good" : "bad")}>
          {mode === "forwarded"
            ? "🚨 Forwarding content can create copies and screenshots that spread beyond your control. You cannot assume that it will stay with just one person."
            : "✅ Good choice! Stop forwarding the content. Use the platform's reporting tools, preserve relevant evidence safely and seek help when needed. Reporting does not automatically erase every copy."}
        </div>
      )}
    </div>
  );
}

export default function DigitalFingerprintScene() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [storyChoice, setStoryChoice] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);

  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [showFacts, setShowFacts] = useState(false);

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const currentScene = scenes[sceneIndex];
  const currentQuestion = quizQuestions[questionIndex];
  const maxPoints = quizQuestions.length * POINTS_PER_ANSWER;
  const selectedAnswer = answers[questionIndex];

  const score = quizQuestions.reduce((total, question, index) => {
    return total +
      (answers[index] === question.answer ? POINTS_PER_ANSWER : 0);
  }, 0);

  const startQuiz = () => {
    setGameStarted(true);
    setShowFacts(false);
    setQuestionIndex(0);
    setAnswers({});
    setFinished(false);
  };

  const selectAnswer = (optionId) => {
    if (selectedAnswer !== undefined) return;

    setAnswers((previous) => ({
      ...previous,
      [questionIndex]: optionId
    }));
  };

  const nextQuestion = () => {
    if (questionIndex === quizQuestions.length - 1) {
      setFinished(true);
    } else {
      setQuestionIndex((previous) => previous + 1);
    }
  };

  const restart = () => {
    setSceneIndex(0);
    setStoryChoice(null);
    setGameStarted(false);
    setQuestionIndex(0);
    setAnswers({});
    setFinished(false);
    setShowFacts(false);
  };

  const performance =
    score >= 100
      ? "Digital Safety Champion 🏆"
      : score >= 80
      ? "Smart Digital Citizen ⭐"
      : score >= 60
      ? "Learning to Stay Safe 💪"
      : "Keep Practising! 🌱";

  return (
    <div className="digital-game">
      <style>{`
        .digital-game {
          font-family: inherit;
          color: #263044;
          background: #f0fdf9;
          padding: 20px;
          border-radius: 18px;
        }

        .game-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .game-tag {
          background: #d1fae5;
          color: #065f46;
          padding: 7px 12px;
          border-radius: 30px;
          font-size: 12px;
          font-weight: 700;
        }

        .comic-scene {
          margin-top: 18px;
          padding: 20px;
          background: linear-gradient(145deg, #d1fae5, #dbeafe);
          border: 3px solid #29354c;
          border-radius: 18px;
          box-shadow: 5px 5px 0 #29354c;
          overflow: hidden;
        }

        .comic-location {
          font-size: 12px;
          font-weight: 700;
          opacity: .75;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .comic-art {
          min-height: 165px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 24px;
        }

        .comic-character {
          font-size: clamp(65px, 12vw, 96px);
          animation: digitalBounce 2s ease-in-out infinite;
        }

        .comic-place {
          font-size: clamp(55px, 10vw, 82px);
          animation: digitalFloat 3s ease-in-out infinite;
        }

        @keyframes digitalBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }

        @keyframes digitalFloat {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }

        .comic-dialogue {
          background: white;
          border: 2px solid #29354c;
          padding: 15px;
          border-radius: 14px;
          position: relative;
          margin-top: 10px;
          line-height: 1.6;
          font-weight: 600;
        }

        .comic-dialogue:before {
          content: "";
          position: absolute;
          top: -9px;
          left: 35px;
          width: 14px;
          height: 14px;
          background: white;
          border-left: 2px solid #29354c;
          border-top: 2px solid #29354c;
          transform: rotate(45deg);
        }

        .game-btn {
          border: 0;
          padding: 11px 17px;
          border-radius: 10px;
          background: #166b58;
          color: white;
          font-weight: 700;
          cursor: pointer;
          transition: transform .2s;
        }

        .game-btn:hover {
          transform: translateY(-2px);
        }

        .game-btn.secondary {
          background: white;
          color: #166b58;
          border: 1px solid #166b58;
        }

        .game-actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 16px;
        }

        .decision-btn {
          display: block;
          width: 100%;
          text-align: left;
          margin: 9px 0;
          padding: 14px;
          border: 2px solid #d7dce6;
          border-radius: 12px;
          background: white;
          color: #263044;
          cursor: pointer;
          font-weight: 600;
        }

        .decision-btn:hover:not(:disabled) {
          border-color: #166b58;
          background: #ecfdf5;
        }

        .decision-btn:disabled {
          cursor: default;
        }

        .decision-btn.correct {
          background: #dcfce7;
          border-color: #16a34a;
        }

        .decision-btn.wrong {
          background: #fee2e2;
          border-color: #dc2626;
        }

        .ripple-box {
          margin-top: 20px;
          padding: 16px;
          background: white;
          border: 2px solid #cbd5e1;
          border-radius: 16px;
        }

        .ripple-heading {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          align-items: center;
        }

        .ripple-status {
          font-size: 12px;
          background: #ecfdf5;
          padding: 6px 10px;
          border-radius: 20px;
          font-weight: 700;
        }

        .quiz-panel {
          margin-top: 22px;
          padding: 18px;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 16px;
        }

        .quiz-progress {
          height: 9px;
          background: #e5e7eb;
          border-radius: 20px;
          overflow: hidden;
          margin: 14px 0;
        }

        .quiz-progress-fill {
          height: 100%;
          background: #16a34a;
          transition: width .3s ease;
        }

        .quiz-option {
          width: 100%;
          text-align: left;
          padding: 13px;
          margin: 6px 0;
          border: 2px solid #e2e8f0;
          background: white;
          color: #263044;
          border-radius: 10px;
          cursor: pointer;
        }

        .quiz-option:hover:not(:disabled) {
          border-color: #166b58;
        }

        .quiz-option:disabled {
          cursor: default;
        }

        .quiz-option.correct {
          background: #dcfce7;
          border-color: #16a34a;
        }

        .quiz-option.wrong {
          background: #fee2e2;
          border-color: #dc2626;
        }

        .feedback-box {
          margin-top: 15px;
          padding: 14px;
          border-radius: 10px;
          line-height: 1.6;
        }

        .feedback-box.good {
          background: #dcfce7;
          color: #166534;
        }

        .feedback-box.bad {
          background: #fff0c2;
          color: #854d0e;
        }

        .result-card {
          text-align: center;
          padding: 24px 14px;
          background: #f0fdf4;
          border-radius: 16px;
          margin-top: 12px;
        }

        .result-score {
          font-size: 46px;
          font-weight: 900;
          color: #15803d;
          margin: 10px 0;
        }

        .facts-box {
          margin-top: 18px;
          padding: 16px;
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          border-radius: 14px;
          text-align: left;
        }

        .fact-item {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 12px;
          margin-bottom: 10px;
        }

        .links-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 10px;
        }

        .official-link {
          display: inline-block;
          padding: 9px 14px;
          background: #eef2ff;
          color: #1e3a8a;
          font-weight: 700;
          border-radius: 8px;
          text-decoration: none;
          font-size: 14px;
        }

        .official-link:hover {
          background: #dbeafe;
        }
      `}</style>

      <div className="game-header">
        <div>
          <h2 style={{ margin: 0 }}>👣 Digital Fingerprint</h2>
          <small>
            Think before you share. Your online actions leave a trail.
          </small>
        </div>
        <span className="game-tag">LEVEL 01 · AGES 13–16</span>
      </div>

      {!gameStarted && (
        <>
          <div className="comic-scene">
            <div className="comic-location">{currentScene.place}</div>
            <h3>{currentScene.title}</h3>

            <div className="comic-art">
              <span className="comic-character">{currentScene.character}</span>
              <span className="comic-place">{currentScene.emoji}</span>
            </div>

            <p>{currentScene.narration}</p>

            <div className="comic-dialogue">
              💬 {currentScene.dialogue}
            </div>

            <div className="game-actions">
              <button
                type="button"
                className="game-btn secondary"
                onClick={() =>
                  speak(`${currentScene.narration} ${currentScene.dialogue}`)
                }
              >
                🔊 Listen
              </button>

              {sceneIndex > 0 && (
                <button
                  type="button"
                  className="game-btn secondary"
                  onClick={() => {
                    setStoryChoice(null);
                    setSceneIndex((i) => i - 1);
                  }}
                >
                  ← Previous
                </button>
              )}

              {sceneIndex < scenes.length - 1 && (
                <button
                  type="button"
                  className="game-btn"
                  onClick={() => {
                    setStoryChoice(null);
                    setSceneIndex((i) => i + 1);
                  }}
                >
                  Next Scene →
                </button>
              )}
            </div>

            <div style={{ marginTop: 14, fontSize: 12 }}>
              Scene {sceneIndex + 1} of {scenes.length}
            </div>
          </div>

          {sceneIndex === 1 && <DigitalRippleSimulation />}

          {sceneIndex === scenes.length - 1 && (
            <div style={{ marginTop: 20 }}>
              <h3>
                🎮 Someone asks you to forward an embarrassing screenshot.
                What should you do?
              </h3>

              {[
                {
                  id: "a",
                  text: "Forward it because everyone else is doing it."
                },
                {
                  id: "b",
                  text: "Do not forward it. Respect the person's privacy and report harmful content if needed."
                },
                {
                  id: "c",
                  text: "Save it and send it to more groups later."
                }
              ].map((option) => (
                <button
                  key={option.id}
                  type="button"
                  disabled={storyChoice !== null}
                  className={
                    "decision-btn " +
                    (storyChoice === option.id
                      ? option.id === "b"
                        ? "correct"
                        : "wrong"
                      : "")
                  }
                  onClick={() => setStoryChoice(option.id)}
                >
                  {option.text}
                </button>
              ))}

              {storyChoice && (
                <div
                  className={
                    "feedback-box " +
                    (storyChoice === "b" ? "good" : "bad")
                  }
                >
                  {storyChoice === "b"
                    ? "✅ Excellent decision! Not forwarding harmful content helps stop its spread. Respect privacy and use reporting tools when needed."
                    : "⚠️ Think again! Once shared, content can be copied and spread. Do not contribute to the circulation of someone's private content."}

                  <div className="game-actions">
                    <button
                      type="button"
                      className="game-btn secondary"
                      onClick={() => setStoryChoice(null)}
                    >
                      Try another choice
                    </button>

                    <button
                      type="button"
                      className="game-btn"
                      onClick={startQuiz}
                    >
                      Start the 6-question challenge (+20 pts each) →
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {gameStarted && (
        <div className="quiz-panel">
          {!finished ? (
            <>
              <div className="game-header">
                <h3>🧠 Digital Safety Challenge</h3>
                <strong>
                  {questionIndex + 1} / {quizQuestions.length}
                </strong>
              </div>

              <div className="quiz-progress">
                <div
                  className="quiz-progress-fill"
                  style={{
                    width: `${
                      ((questionIndex + 1) / quizQuestions.length) * 100
                    }%`
                  }}
                />
              </div>

              <p style={{ fontSize: 12, color: "#64748b" }}>
                YOUR CURRENT SCORE: {score} / {maxPoints} (+20 per right answer)
              </p>

              <h3>{currentQuestion.prompt}</h3>

              <button
                type="button"
                className="game-btn secondary"
                onClick={() => speak(currentQuestion.prompt)}
              >
                🔊 Read Question
              </button>

              <div style={{ marginTop: 15 }}>
                {currentQuestion.options.map((option) => {
                  const isCorrect = option.id === currentQuestion.answer;
                  const isSelected = option.id === selectedAnswer;

                  let className = "quiz-option";

                  if (selectedAnswer !== undefined && isCorrect) {
                    className += " correct";
                  } else if (isSelected && !isCorrect) {
                    className += " wrong";
                  }

                  return (
                    <button
                      key={option.id}
                      type="button"
                      className={className}
                      disabled={selectedAnswer !== undefined}
                      onClick={() => selectAnswer(option.id)}
                    >
                      <strong>{option.id.toUpperCase()}.</strong>{" "}
                      {option.text}
                    </button>
                  );
                })}
              </div>

              {selectedAnswer !== undefined && (
                <div
                  className={
                    "feedback-box " +
                    (selectedAnswer === currentQuestion.answer
                      ? "good"
                      : "bad")
                  }
                >
                  <strong>
                    {selectedAnswer === currentQuestion.answer
                      ? `✅ Correct! +${POINTS_PER_ANSWER} points`
                      : "❌ Not quite! No points this time."}
                  </strong>

                  <p>{currentQuestion.explanation}</p>

                  <button
                    type="button"
                    className="game-btn"
                    onClick={nextQuestion}
                  >
                    {questionIndex === quizQuestions.length - 1
                      ? "See My Final Score 🏆"
                      : "Next Question →"}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="result-card">
              <div style={{ fontSize: 55 }}>🏆</div>
              <h2>Challenge Completed!</h2>

              <div className="result-score">
                {score}
                <span style={{ fontSize: 20 }}>/{maxPoints}</span>
              </div>

              <h3>{performance}</h3>

              <p>
                You answered {score / POINTS_PER_ANSWER} out of{" "}
                {quizQuestions.length} questions correctly.
                (+{POINTS_PER_ANSWER} points per correct answer)
              </p>

              <p>
                Remember: Your digital footprint matters. Think before you
                share, protect your privacy and treat others respectfully
                online.
              </p>

              <div
                className="game-actions"
                style={{ justifyContent: "center" }}
              >
                <button
                  type="button"
                  className="game-btn"
                  onClick={restart}
                >
                  🔄 Play Again
                </button>

                <button
                  type="button"
                  className="game-btn secondary"
                  onClick={() => setShowFacts((previous) => !previous)}
                >
                  📚 {showFacts ? "Hide Facts" : "Know More Facts"}
                </button>
              </div>

              {showFacts && (
                <div className="facts-box">
                  <h3 style={{ marginTop: 0 }}>
                    📚 Know More Facts & Official Resources
                  </h3>

                  {factsAndLinks.map((item) => (
                    <div key={item.title} className="fact-item">
                      <strong>{item.title}</strong>
                      <p style={{ margin: "4px 0 0", fontSize: 14 }}>
                        {item.detail}
                      </p>
                    </div>
                  ))}

                  <h3>🌐 Official Websites</h3>

                  <div className="links-row">
                    {officialLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="official-link"
                        title={link.note}
                      >
                        🔗 {link.label} ↗
                      </a>
                    ))}
                  </div>

                  <p
                    style={{
                      fontSize: 12,
                      color: "#64748b",
                      marginTop: 14
                    }}
                  >
                    1930 is specifically for financial cyber fraud. For other
                    cybercrime complaints, use the National Cyber Crime
                    Reporting Portal. If you are a child facing an unsafe
                    situation, speak to a trusted adult.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
