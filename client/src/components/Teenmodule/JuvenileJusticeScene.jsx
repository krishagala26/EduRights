import React, { useEffect, useState } from "react";

const POINTS_PER_ANSWER = 20;

const scenes = [
  {
    title: "A Video Starts Spreading",
    place: "School corridor",
    emoji: "📱",
    character: "🧑",
    narration:
      "A video of a 15-year-old student being taken to a police station starts spreading among students. Nobody knows the full story.",
    dialogue:
      "Did you see this video? Everyone is sharing it and calling him a criminal!"
  },
  {
    title: "Before You Judge",
    place: "Classroom discussion",
    emoji: "⚖️",
    character: "🤔",
    narration:
      "Your classmates begin making jokes and sharing the student's name, school and photograph. You realise this could seriously affect the child's privacy.",
    dialogue:
      "Come on, share it! Everyone should know who he is."
  },
  {
    title: "A Better Way Forward",
    place: "After-school conversation",
    emoji: "🤝",
    character: "🧑‍🤝‍🧑",
    narration:
      "A friend asks why you are defending someone whose situation you do not know. You decide to explain why children deserve fairness, dignity and protection.",
    dialogue:
      "But if a child makes a mistake, shouldn't everyone know about it?"
  }
];

const quizQuestions = [
  {
    prompt: "What is the main purpose of the Juvenile Justice Act, 2015?",
    options: [
      { id: "a", text: "To publicly shame children who make mistakes" },
      { id: "b", text: "To provide care, protection, rehabilitation and social reintegration for children" },
      { id: "c", text: "To treat every child exactly like an adult" },
      { id: "d", text: "To prevent children from returning to school" }
    ],
    answer: "b",
    explanation:
      "The Act focuses on care, protection, development, rehabilitation and social reintegration, using a child-friendly approach."
  },
  {
    prompt: "Under the Juvenile Justice Act, who is considered a child?",
    options: [
      { id: "a", text: "A person below 14 years only" },
      { id: "b", text: "A person below 16 years only" },
      { id: "c", text: "A person who has not completed 18 years of age" },
      { id: "d", text: "A person below 21 years only" }
    ],
    answer: "c",
    explanation:
      "The Juvenile Justice Act defines a child as a person who has not completed 18 years of age."
  },
  {
    prompt: "What should you do if a video identifies a child involved in a legal matter?",
    options: [
      { id: "a", text: "Forward it to more groups" },
      { id: "b", text: "Add the child's name and school" },
      { id: "c", text: "Avoid sharing it and respect the child's privacy" },
      { id: "d", text: "Make jokes about the child" }
    ],
    answer: "c",
    explanation:
      "Section 74 protects the identity of children involved in matters under the Act. Do not circulate identifying details or photographs."
  },
  {
    prompt: "What does rehabilitation mean in the juvenile justice system?",
    options: [
      { id: "a", text: "Helping a child learn, develop and reintegrate into society" },
      { id: "b", text: "Making a child feel ashamed forever" },
      { id: "c", text: "Sharing the child's personal information" },
      { id: "d", text: "Ignoring the child's needs" }
    ],
    answer: "a",
    explanation:
      "Rehabilitation supports a child's development and return to society through services such as education, counselling and skill development."
  },
  {
    prompt: "Which body deals with matters involving children alleged to be in conflict with law under the Act?",
    options: [
      { id: "a", text: "Juvenile Justice Board (JJB)" },
      { id: "b", text: "School Student Council" },
      { id: "c", text: "Election Commission" },
      { id: "d", text: "Local sports club" }
    ],
    answer: "a",
    explanation:
      "The Juvenile Justice Board is established under the Act to deal with matters involving children alleged to be in conflict with law."
  },
  {
    prompt: "A friend says a child should be labelled a criminal forever. What is the best response?",
    options: [
      { id: "a", text: "Agree and spread the label" },
      { id: "b", text: "Share the child's photograph online" },
      { id: "c", text: "Remind them that children deserve dignity, fairness and an opportunity for rehabilitation" },
      { id: "d", text: "Make the situation into a meme" }
    ],
    answer: "c",
    explanation:
      "The Act follows principles such as dignity, privacy, best interest and rehabilitation. A child's identity and future deserve protection."
  }
];

const factsAndLinks = [
  {
    title: "Who is a child under the Act?",
    detail:
      "Under the Juvenile Justice (Care and Protection of Children) Act, 2015, a child is a person who has not completed 18 years of age."
  },
  {
    title: "Children in conflict with law",
    detail:
      "The Act provides a separate child-friendly system for children alleged or found to be in conflict with law. It focuses on fairness, care, protection and rehabilitation."
  },
  {
    title: "Right to privacy and confidentiality",
    detail:
      "Section 74 prohibits publishing identifying details or pictures of children involved in matters covered by the Act, subject to the legal exception provided in that section."
  },
  {
    title: "Rehabilitation, not humiliation",
    detail:
      "The Act supports rehabilitation and social reintegration. Services can include education, healthcare, counselling, vocational training and skill development."
  },
  {
    title: "Every child deserves dignity",
    detail:
      "The Act recognises principles such as dignity, participation, the best interest of the child, safety, equality and the right to privacy."
  }
];

const officialLinks = [
  {
    label: "India Code – Juvenile Justice Act, 2015",
    href: "https://www.indiacode.nic.in/indiacode/handle/123456789/2148?view_type=browse",
    note: "Official Government of India legislation database."
  },
  {
    label: "NCPCR – Juvenile Justice Act",
    href: "https://pocso.ncpcr.gov.in/public/juvenile-justice-act",
    note: "National Commission for Protection of Child Rights."
  },
  {
    label: "Mission Vatsalya – Child Protection",
    href: "https://spniwcd.wcd.gov.in/detail-mission-vatsalya/faqs",
    note: "Ministry of Women and Child Development information."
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

export default function JuvenileJusticeScene() {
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
      ? "Rights Champion 🏆"
      : score >= 80
      ? "Justice Advocate ⭐"
      : score >= 60
      ? "Fairness Learner 💪"
      : "Keep Learning! 🌱";

  return (
    <div className="juvenile-game">
      <style>{`
        .juvenile-game {
          font-family: inherit;
          color: #263044;
          background: #f0f9ff;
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
          background: #dbeafe;
          color: #1e40af;
          padding: 7px 12px;
          border-radius: 30px;
          font-size: 12px;
          font-weight: 700;
        }

        .comic-scene {
          margin-top: 18px;
          padding: 20px;
          background: linear-gradient(145deg, #dbeafe, #e0f2fe);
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
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }

        @keyframes floatScene {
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

        .official-link:hover {
          background: #dbeafe;
        }
      `}</style>

      <div className="game-header">
        <div>
          <h2 style={{ margin: 0 }}>⚖️ Juvenile Justice</h2>
          <small>
            Interactive fairness & child rights game (+20 pts per right answer)
          </small>
        </div>
        <span className="game-tag">LEVEL 03 · AGES 13–16</span>
      </div>

      {!gameStarted && (
        <>
          <div className="comic-scene">
            <div className="comic-location">{currentScene.place}</div>
            <h3>{currentScene.title}</h3>

            <div className="comic-art">
              <span className="comic-character">
                {currentScene.character}
              </span>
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

          {sceneIndex === scenes.length - 1 && (
            <div style={{ marginTop: 20 }}>
              <h3>
                🎮 What should you do when a video of a child involved in a
                legal matter is being shared?
              </h3>

              {[
                {
                  id: "a",
                  text: "Share the video and reveal the child's identity."
                },
                {
                  id: "b",
                  text: "Avoid sharing it, respect the child's privacy and encourage others not to judge without facts."
                },
                {
                  id: "c",
                  text: "Make jokes and call the child a criminal."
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
                    ? "✅ Great decision! A child's identity, dignity and privacy deserve protection. The juvenile justice system focuses on fairness and rehabilitation."
                    : "⚠️ Think again! Sharing identifying details or humiliating a child can cause harm. Respect privacy and avoid spreading unverified claims."}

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
                <h3>🧠 Juvenile Justice Challenge</h3>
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
                Remember: Every child deserves dignity, fairness, privacy
                and an opportunity to grow. Justice should protect children,
                not humiliate them.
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
                    These resources are for learning and awareness. If a
                    child needs help or protection, speak to a trusted adult
                    or contact an appropriate child-protection authority.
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
