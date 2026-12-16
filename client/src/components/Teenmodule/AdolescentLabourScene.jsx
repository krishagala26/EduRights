import React, { useEffect, useState } from "react";

const POINTS_PER_ANSWER = 20;

const questions = [
  {
    prompt: "Who is considered an adolescent under the Child & Adolescent Labour law?",
    options: [
      { id: "a", text: "Below 14 years" },
      { id: "b", text: "14 to 18 years" },
      { id: "c", text: "18 to 21 years" },
      { id: "d", text: "Above 21 years" },
    ],
    answer: "b",
    explanation:
      "An adolescent is a person aged 14 years and above but below 18 years."
  },
  {
    prompt: "Before accepting any job, what should a young person check first?",
    options: [
      { id: "a", text: "Whether friends are doing it" },
      { id: "b", text: "How quickly they will get paid" },
      { id: "c", text: "Safety and legality of the work" },
      { id: "d", text: "Whether it is close to home" },
    ],
    answer: "c",
    explanation:
      "Work should be legal, safe and must not put a young person's health or future at risk."
  },
  {
    prompt: "Why is continuing education important for adolescents?",
    options: [
      { id: "a", text: "It helps create future opportunities and skills" },
      { id: "b", text: "It is less tiring than work" },
      { id: "c", text: "It guarantees a job immediately" },
      { id: "d", text: "It is only important until age 15" },
    ],
    answer: "a",
    explanation:
      "Education develops knowledge, skills and opportunities for future careers."
  },
  {
    prompt: "What should you do if you notice unsafe conditions at a workplace?",
    options: [
      { id: "a", text: "Ignore it" },
      { id: "b", text: "Encourage others to take risks" },
      { id: "c", text: "Report concerns to a trusted adult or authority" },
      { id: "d", text: "Keep working without safety gear" },
    ],
    answer: "c",
    explanation:
      "Unsafe workplaces should be reported so injuries and accidents can be prevented."
  },
  {
    prompt: "Which of the following is considered a hazardous activity for adolescents?",
    options: [
      { id: "a", text: "Helping customers in a family shop" },
      { id: "b", text: "Organising books in a library" },
      { id: "c", text: "Operating dangerous industrial machinery" },
      { id: "d", text: "Helping with school projects" },
    ],
    answer: "c",
    explanation:
      "Hazardous work involving dangerous machinery, chemicals or unsafe environments can seriously harm health and safety."
  },
  {
    prompt: "What is the main goal of adolescent labour laws?",
    options: [
      { id: "a", text: "Increase factory production" },
      { id: "b", text: "Ensure adolescents work longer hours" },
      { id: "c", text: "Protect health, safety and education" },
      { id: "d", text: "Reduce school attendance" },
    ],
    answer: "c",
    explanation:
      "The law aims to protect adolescents from dangerous work and safeguard their health, education and development."
  }
];

const scenes = [
  {
    title: "An Unexpected Offer",
    place: "Outside Aarav's school",
    emoji: "🏫",
    character: "🧑‍🎓",
    narration:
      "Meet Aarav. He is 15 years old and studies in school. One afternoon, he receives an interesting job offer.",
    dialogue: "I can earn so much money just by working on weekends!"
  },
  {
    title: "Something Doesn't Feel Right",
    place: "Inside a local factory",
    emoji: "🏭",
    character: "😟",
    narration:
      "Aarav visits the factory. He notices large industrial machines, exposed moving parts and workers without proper protective equipment.",
    dialogue: "No training? And I have to operate these machines myself?"
  },
  {
    title: "The Big Decision",
    place: "A conversation with his friend",
    emoji: "👥",
    character: "🤔",
    narration:
      "His friend encourages him to take the job because the salary is attractive. But Aarav must think about his safety, rights and education.",
    dialogue: "Money matters, but is this job safe and legal for someone my age?"
  }
];

const factsAndLinks = [
  {
    title: "Who is an adolescent?",
    detail:
      "Under the Child and Adolescent Labour (Prohibition and Regulation) Act, a person aged 14 years or above but below 18 years is an adolescent."
  },
  {
    title: "Protection from hazardous work",
    detail:
      "Adolescents cannot be employed in the hazardous occupations and processes listed under the Act. Not every type of work is automatically prohibited."
  },
  {
    title: "Why workplace safety matters",
    detail:
      "Dangerous machinery, harmful substances and unsafe working conditions can put a young person's health and development at risk."
  },
  {
    title: "Education and your future",
    detail:
      "Education helps young people develop skills and opportunities. Work should never put their safety or education at risk."
  },
  {
    title: "Where to seek help",
    detail:
      "If you notice child labour or an unsafe situation, speak to a trusted adult or use an official reporting channel. Children needing care and protection can call Child Helpline 1098 in India."
  }
];

const officialLinks = [
  {
    label: "India Code — Child and Adolescent Labour Act",
    href: "https://www.indiacode.nic.in/handle/123456789/1848?view_type=search",
    note: "Official Government of India legislation database."
  },
  {
    label: "Ministry of Labour — The Act (PDF)",
    href: "https://www.labour.gov.in/static/uploads/2025/06/310fd9b07c8269501541d6fac9a750f4.pdf",
    note: "Act published on the Ministry of Labour website."
  },
  {
    label: "PENCIL Portal",
    href: "https://pencil.gov.in/",
    note: "Government portal for effective enforcement of child labour protections."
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

export default function AdolescentLabourScene() {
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
  const currentQuestion = questions[questionIndex];

  const maxPoints = questions.length * POINTS_PER_ANSWER;

const score = questions.reduce((total, question, index) => {
  return total +
    (answers[index] === question.answer ? POINTS_PER_ANSWER : 0);
 }, 0);

  const selectedAnswer = answers[questionIndex];

  const startQuiz = () => {
    setShowFacts(false);
    setGameStarted(true);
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
    if (questionIndex === questions.length - 1) {
      setFinished(true);
    } else {
      setQuestionIndex((previous) => previous + 1);
    }
  };

  const restart = () => {
    setShowFacts(false);
    setSceneIndex(0);
    setStoryChoice(null);
    setGameStarted(false);
    setQuestionIndex(0);
    setAnswers({});
    setFinished(false);
  };

  const performance =
  score >= 100
    ? "Safety Champion 🏆"
    : score >= 80
    ? "Smart Decision Maker ⭐"
    : score >= 60
    ? "Keep Learning 💪"
    : "Try Again! 🌱";

  return (
    <div className="labour-game">

      <style>{`
        .labour-game {
          font-family: inherit;
          color: #263044;
          background: #fffaf0;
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
          background: #fff0c2;
          color: #815300;
          padding: 7px 12px;
          border-radius: 30px;
          font-size: 12px;
          font-weight: 700;
        }

        .comic-scene {
          margin-top: 18px;
          padding: 20px;
          background: linear-gradient(145deg,#e0f2fe,#fce7f3);
          border: 3px solid #29354c;
          border-radius: 18px;
          box-shadow: 5px 5px 0 #29354c;
          overflow: hidden;
        }

        .comic-location {
          font-size: 12px;
          font-weight: 700;
          opacity: .7;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .comic-art {
          min-height: 175px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 24px;
          position: relative;
        }

        .comic-character {
          font-size: clamp(65px, 12vw, 100px);
          animation: characterBounce 2s ease-in-out infinite;
        }

        .comic-place {
          font-size: clamp(55px, 10vw, 85px);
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
          padding: 12px 18px;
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

        .game-btn:disabled {
          opacity: .5;
          cursor: not-allowed;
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
          margin-top: 24px;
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
          padding: 25px 12px;
          background: #f0fdf4;
          border-radius: 16px;
          margin-top: 15px;
        }

        .result-score {
          font-size: 48px;
          font-weight: 900;
          color: #15803d;
          margin: 10px 0;
        }

        .facts-box {
          margin-top: 20px;
          padding: 18px;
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
          line-height: 1.6;
        }

        .links-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 14px;
        }

        .official-link {
          display: inline-block;
          padding: 10px 14px;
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

        @media(max-width:500px) {
          .labour-game { padding: 12px; }
          .comic-scene { padding: 14px; }
          .game-actions > button { flex: 1; }
        }
      `}</style>

      <div className="game-header">
        <div>
          <h2 style={{ margin: 0 }}>⚙️ Work Smart, Stay Safe</h2>
          <small>Interactive workplace safety adventure</small>
        </div>
        <span className="game-tag">LEVEL 04 · AGES 13–16</span>
      </div>

      {!gameStarted && (
        <>
          <div className="comic-scene">
            <div className="comic-location">
              {currentScene.place}
            </div>

            <h3>{currentScene.title}</h3>

            <div className="comic-art">
              <span className="comic-character">
                {currentScene.character}
              </span>
              <span className="comic-place">
                {currentScene.emoji}
              </span>
            </div>

            <p>{currentScene.narration}</p>

            <div className="comic-dialogue">
              💬 {currentScene.dialogue}
            </div>

            <div className="game-actions">
              <button
                className="game-btn secondary"
                onClick={() =>
                  speak(
                    currentScene.narration + " " +
                    currentScene.dialogue
                  )
                }
              >
                🔊 Listen
              </button>

              {sceneIndex > 0 && (
                <button
                  className="game-btn secondary"
                  onClick={() => setSceneIndex((i) => i - 1)}
                >
                  ← Previous
                </button>
              )}

              {sceneIndex < scenes.length - 1 && (
                <button
                  className="game-btn"
                  onClick={() => setSceneIndex((i) => i + 1)}
                >
                  Next Scene →
                </button>
              )}
            </div>

            <div style={{ marginTop: 15, fontSize: 12 }}>
              Scene {sceneIndex + 1} of {scenes.length}
            </div>
          </div>

          {sceneIndex === scenes.length - 1 && (
            <div style={{ marginTop: 22 }}>
              <h3>🎮 What should Aarav do?</h3>
              <p>Choose the action you think is best.</p>

              {[
                {
                  id: "a",
                  text: "Accept the job immediately because the salary is good."
                },
                {
                  id: "b",
                  text: "Check the legal restrictions and workplace safety with a trusted adult."
                },
                {
                  id: "c",
                  text: "Leave school and work full-time."
                }
              ].map((option) => (
                <button
                  key={option.id}
                  disabled={storyChoice !== null}
                  className={
                    "decision-btn " +
                    (storyChoice === option.id
                      ? option.id === "b" ? "correct" : "wrong"
                      : "")
                  }
                  onClick={() => setStoryChoice(option.id)}
                >
                  {option.text}
                </button>
              ))}

              {storyChoice && (
                <div className={
                  "feedback-box " +
                  (storyChoice === "b" ? "good" : "bad")
                }>
                  {storyChoice === "b"
                    ? "✅ Excellent decision! Safety and legal protections come before money. Aarav should discuss the situation with a trusted adult."
                    : "⚠️ Think again! A job should never put a young person's safety or education at risk."}

                  <div className="game-actions">
                    <button
                      className="game-btn"
                      onClick={() => {
                        setStoryChoice(null);
                      }}
                    >
                      Try another decision
                    </button>

                    <button
                      className="game-btn secondary"
                      onClick={startQuiz}
                    >
                      Start the 6-question challenge →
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
                <h3>🧠 Safety Challenge</h3>
                <strong>{questionIndex + 1} / 6</strong>
              </div>

              <div className="quiz-progress">
                <div
                  className="quiz-progress-fill"
                  style={{
                    width:
                      `${((questionIndex + 1) / 6) * 100}%`
                  }}
                />
              </div>

              <p style={{ fontSize: 12, color: "#64748b" }}>
                YOUR CURRENT SCORE: {score} / {maxPoints}
              </p>

              <h3>{currentQuestion.prompt}</h3>

              <button
                className="game-btn secondary"
                onClick={() =>
                  speak(currentQuestion.prompt)
                }
              >
                🔊 Read Question
              </button>

              <div style={{ marginTop: 15 }}>
                {currentQuestion.options.map((option) => {
                  const isCorrect =
                    option.id === currentQuestion.answer;

                  const isSelected =
                    option.id === selectedAnswer;

                  let className = "quiz-option";

                  if (selectedAnswer !== undefined && isCorrect) {
                    className += " correct";
                  } else if (isSelected && !isCorrect) {
                    className += " wrong";
                  }

                  return (
                    <button
                      key={option.id}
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
                    className="game-btn"
                    onClick={nextQuestion}
                  >
                    {questionIndex === 5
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
    You answered {score / POINTS_PER_ANSWER} out of {questions.length} questions correctly.
    (+{POINTS_PER_ANSWER} points per correct answer)
  </p>

  <p>
    Remember: Your safety, education and rights matter.
    Always speak up when something feels unsafe.
  </p>

  <div className="game-actions" style={{ justifyContent: "center" }}>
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
      <h3 style={{ marginTop: 0 }}>📚 Know More Facts & Official Resources</h3>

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

      <p style={{ fontSize: 12, color: "#64748b", marginTop: 14 }}>
        These resources are provided for learning and awareness.
        Speak to a trusted adult if you need help with a real workplace safety concern.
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


