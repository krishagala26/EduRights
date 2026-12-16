import React, { useEffect, useState } from "react";

const POINTS_PER_ANSWER = 20;

const scenes = [
  {
    title: "The New Online Friend",
    place: "Gaming chat & private DMs",
    emoji: "💬",
    character: "🧑‍🎮",
    narration:
      "You have been chatting with someone on a gaming app for three weeks. They say they are just a bit older and want to move to a private app.",
    dialogue: "You are so mature for your age 😊 Let's move to a private app and don't tell your parents."
  },
  {
    title: "When 'No' Is Not Heard",
    place: "School & friend chats",
    emoji: "📱",
    character: "😟",
    narration:
      "You are 15. A classmate you like keeps pushing you to hand over your password and asks why you are texting other friends.",
    dialogue: "If you really liked me you would give me your password. Why are you texting Sam?"
  },
  {
    title: "A Friend Confides in You",
    place: "After school hallway",
    emoji: "🤝",
    character: "🫂",
    narration:
      "Your close friend pulls you aside after school looking upset and asks you to promise total secrecy.",
    dialogue: "Someone has been making me really uncomfortable. Promise you won't tell anyone?"
  }
];

const quizQuestions = [
  {
    prompt: "Which combination is a classic warning sign of grooming?",
    options: [
      { id: "a", text: "Asking to borrow a pen in class" },
      { id: "b", text: "Heavy flattery, pushing for private chats, and asking for secrecy" },
      { id: "c", text: "A teacher sharing homework reminders" },
      { id: "d", text: "A cousin inviting you to a birthday" }
    ],
    answer: "b",
    explanation:
      "Flattery, secrecy, and moving to private spaces together are red flags. A real friend does not ask you to hide from family."
  },
  {
    prompt: "Myth or fact: If a teen sends a private photo under pressure, it is their fault.",
    options: [
      { id: "a", text: "Fact" },
      { id: "b", text: "Myth — the person who pressures or misuses it is responsible" }
    ],
    answer: "b",
    explanation:
      "It is never your fault if someone pressures you. You can still get help without blame."
  },
  {
    prompt: "Which behaviour is a red flag between two people of the same age?",
    options: [
      { id: "a", text: "Asking before borrowing your phone" },
      { id: "b", text: "Respecting time with other friends" },
      { id: "c", text: "Demanding your password and controlling who you talk to" },
      { id: "d", text: "Listening when you say 'no'" }
    ],
    answer: "c",
    explanation:
      "Controlling passwords or friendships is unhealthy even between peers. Respect goes both ways."
  },
  {
    prompt: "Under the POCSO Act, 2012, who counts as a child?",
    options: [
      { id: "a", text: "Anyone under 12" },
      { id: "b", text: "Anyone under 16" },
      { id: "c", text: "Anyone under 18" },
      { id: "d", text: "Anyone under 21" }
    ],
    answer: "c",
    explanation:
      "Under the POCSO Act, 2012, anyone under 18 is a child, and 18 is the age of consent."
  },
  {
    prompt: "A friend confides that someone made them uncomfortable and begs for total secrecy. What is best?",
    options: [
      { id: "a", text: "Promise total secrecy and never mention it to an adult" },
      { id: "b", text: "Go confront the person by yourself" },
      { id: "c", text: "Listen, say 'it is not your fault', and help them reach a trusted adult" },
      { id: "d", text: "Tell everyone in the class" }
    ],
    answer: "c",
    explanation:
      "Believing your friend, saying it is not their fault, and helping them connect with a trusted adult keeps them safe."
  },
  {
    prompt: "Which number is India's free, 24-hour helpline for children who need care and protection?",
    options: [
      { id: "a", text: "1098" },
      { id: "b", text: "108" },
      { id: "c", text: "1930" },
      { id: "d", text: "101" }
    ],
    answer: "a",
    explanation:
      "Childline 1098 is free and open 24 hours in India for children needing care or protection."
  }
];

const factsAndLinks = [
  {
    title: "Personal Boundaries",
    detail: "Your body, phone, passwords, time, and secrets belong to you. You do not owe long explanations for saying no."
  },
  {
    title: "Real Consent",
    detail: "Consent is a free, clear 'yes' that can be taken back anytime. Pressure, guilt, threats, or secrecy are not consent."
  },
  {
    title: "POCSO Act, 2012 & Help",
    detail: "Protects everyone under 18. It is never your fault if someone pressures you. Trusted adults and Childline 1098 can help."
  }
];

const officialLinks = [
  {
    label: "POCSO e-Box (NCPCR)",
    href: "https://ncpcr.gov.in/pocso/",
    note: "Official reporting portal (best opened with a trusted adult)."
  },
  {
    label: "National Commission for Protection of Child Rights (NCPCR)",
    href: "https://ncpcr.gov.in",
    note: "Official child rights and protection site."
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

export default function ConsentBoundariesScene() {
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

  const score = quizQuestions.reduce((total, question, index) => {
    return total + (answers[index] === question.answer ? POINTS_PER_ANSWER : 0);
  }, 0);

  const selectedAnswer = answers[questionIndex];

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
    setShowFacts(false);
    setQuestionIndex(0);
    setAnswers({});
    setFinished(false);
  };

  const performance =
    score >= 100
      ? "Boundary Boss 🏆"
      : score >= 80
      ? "Smart Protector ⭐"
      : score >= 60
      ? "Getting Stronger 💪"
      : "Keep Practising! 🌱";

  return (
    <div className="boundary-game">
      <style>{`
        .boundary-game {
          font-family: inherit;
          color: #263044;
          background: #fff5f5;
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
          background: #ffe3e3;
          color: #9b1c1c;
          padding: 7px 12px;
          border-radius: 30px;
          font-size: 12px;
          font-weight: 700;
        }

        .comic-scene {
          margin-top: 18px;
          padding: 20px;
          background: linear-gradient(145deg,#ffe3e3,#e0f2fe);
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
          animation: characterBounce 2s ease-in-out infinite;
        }

        .comic-place {
          font-size: clamp(55px, 10vw, 82px);
          animation: floatScene 3s ease-in-out infinite;
        }

        @keyframes characterBounce {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }

        @keyframes floatScene {
          0%,100% { transform: rotate(-3deg); }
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
          background: #263c67;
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
          color: #263c67;
          border: 1px solid #263c67;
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
          border-color: #526caa;
          background: #f1f5ff;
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
          border-color: #526caa;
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
      `}</style>

      <div className="game-header">
        <div>
          <h2 style={{ margin: 0 }}>🛡️ Consent & Boundaries</h2>
          <small>Interactive boundary & safety game (+20 pts per right answer)</small>
        </div>
        <span className="game-tag">LEVEL 02 · AGES 13–16</span>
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

            <div className="comic-dialogue">💬 {currentScene.dialogue}</div>

            <div className="game-actions">
              <button
                type="button"
                className="game-btn secondary"
                onClick={() => speak(`${currentScene.narration} ${currentScene.dialogue}`)}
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

          {sceneIndex === scenes.length - 1 && (
            <div style={{ marginTop: 20 }}>
              <h3>🎮 What should you do when someone pushes past your limits?</h3>

              {[
                {
                  id: "a",
                  text: "Keep secrets or share passwords so nobody gets upset with you."
                },
                {
                  id: "b",
                  text: "Say no clearly, keep your boundary, and talk to a trusted adult or call 1098."
                },
                {
                  id: "c",
                  text: "Promise total secrecy for a friend even if they are unsafe."
                }
              ].map((option) => (
                <button
                  key={option.id}
                  type="button"
                  disabled={storyChoice !== null}
                  className={
                    "decision-btn " +
                    (storyChoice === option.id ? (option.id === "b" ? "correct" : "wrong") : "")
                  }
                  onClick={() => setStoryChoice(option.id)}
                >
                  {option.text}
                </button>
              ))}

              {storyChoice && (
                <div className={"feedback-box " + (storyChoice === "b" ? "good" : "bad")}>
                  {storyChoice === "b"
                    ? "✅ Great call! Your boundaries belong to you, and trusted adults or Childline 1098 can help."
                    : "⚠️ Think again! Your safety, privacy, and support come first—it is never your fault."}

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
                <h3>🧠 Boundary Challenge</h3>
                <strong>{questionIndex + 1} / {quizQuestions.length}</strong>
              </div>

              <div className="quiz-progress">
                <div
                  className="quiz-progress-fill"
                  style={{
                    width: `${((questionIndex + 1) / quizQuestions.length) * 100}%`
                  }}
                />
              </div>

              <p style={{ fontSize: 12, color: "#64748b" }}>
                YOUR CURRENT SCORE: {score} / {maxPoints} (+{POINTS_PER_ANSWER} per right answer)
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
                      <strong>{option.id.toUpperCase()}.</strong> {option.text}
                    </button>
                  );
                })}
              </div>

              {selectedAnswer !== undefined && (
                <div
                  className={
                    "feedback-box " + (selectedAnswer === currentQuestion.answer ? "good" : "bad")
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
              <div style={{ fontSize: 52 }}>🏆</div>
              <h2>Challenge Completed!</h2>

              <div className="result-score">
                {score}
                <span style={{ fontSize: 20 }}>/{maxPoints}</span>
              </div>

              <h3>{performance}</h3>

              <p>
                You answered {score / POINTS_PER_ANSWER} out of {quizQuestions.length} questions
                correctly (+{POINTS_PER_ANSWER} points each).
              </p>

              <p>
                Remember: Your boundaries belong to you. It is never your fault, and Childline
                <strong> 1098</strong> is free 24/7.
              </p>

              <div className="game-actions" style={{ justifyContent: "center" }}>
                <button type="button" className="game-btn" onClick={restart}>
                  🔄 Play Again
                </button>

                <button
                  type="button"
                  className="game-btn secondary"
                  onClick={() => setShowFacts((prev) => !prev)}
                >
                  📚 Know More Facts
                </button>
              </div>

              {showFacts && (
                <div className="facts-box">
                  <h3 style={{ marginTop: 0 }}>Know More Facts & Official Links</h3>
                  {factsAndLinks.map((item) => (
                    <div key={item.title} className="fact-item">
                      <strong>{item.title}</strong>
                      <p style={{ margin: "4px 0 0", fontSize: 14 }}>{item.detail}</p>
                    </div>
                  ))}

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
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}