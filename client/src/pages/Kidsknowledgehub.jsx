import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Lightbulb, ChevronLeft, ChevronRight, Phone, Sparkles, RotateCcw } from "lucide-react";
import {
  sections,
  tips,
  stories,
  words,
  questions,
  helpCards,
  safetySteps,
  helpNote,
} from "../components/Kidshub/Kidshubcontent.js";
import "./Kidsknowledgehub.css";

function Owl({ size = 104 }) {
  const ink = "#24204A";
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} role="img"
      aria-label="Ollie the owl, your guide" className="kh-owl">
      <g stroke={ink} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M26 44 L32 14 L54 32 Z" fill="#8B6CFF" />
        <path d="M94 44 L88 14 L66 32 Z" fill="#8B6CFF" />
        <ellipse cx="60" cy="70" rx="38" ry="40" fill="#8B6CFF" />
        <ellipse cx="22" cy="78" rx="9" ry="20" fill="#6C4CF5" />
        <ellipse cx="98" cy="78" rx="9" ry="20" fill="#6C4CF5" />
        <ellipse cx="60" cy="90" rx="20" ry="17" fill="#E4DCFF" />
        <circle cx="44" cy="58" r="14" fill="#fff" />
        <circle cx="76" cy="58" r="14" fill="#fff" />
        <path d="M53 68 L67 68 L60 80 Z" fill="#FFC93C" />
        <ellipse cx="48" cy="112" rx="10" ry="4" fill="#FFC93C" />
        <ellipse cx="72" cy="112" rx="10" ry="4" fill="#FFC93C" />
      </g>
      <circle cx="46" cy="59" r="6" fill={ink} />
      <circle cx="74" cy="59" r="6" fill={ink} />
      <circle cx="48" cy="57" r="2" fill="#fff" />
      <circle cx="76" cy="57" r="2" fill="#fff" />
    </svg>
  );
}

function tipOfTheDay() {
  const now = new Date();
  const day = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
  return tips[day % tips.length];
}

export default function KidsKnowledgeHub() {
  const navigate = useNavigate();
  const [section, setSection] = useState("stories");
  const [storyIndex, setStoryIndex] = useState(0);
  const [storyStep, setStoryStep] = useState(0);
  const [openWord, setOpenWord] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [done, setDone] = useState({});

  const story = stories[storyIndex];
  const question = questions[questionIndex];
  const storyFinished = storyStep >= story.body.length;

  const changeSection = (id) => {
    setSection(id);
    setShowAnswer(false);
  };

  const nextStory = () => {
    if (!storyFinished) setStoryStep((step) => step + 1);
    else {
      setStoryIndex((index) => (index + 1) % stories.length);
      setStoryStep(0);
    }
  };

  const restartStory = () => setStoryStep(0);

  return (
    <div className="kh">
      <div className="kh-inner">
        <button type="button" className="kh-back" onClick={() => navigate("/dashboard")}>
          <ArrowLeft size={18} /> Back to Dashboard
        </button>

        <section className="kh-hero">
          <Owl />
          <div>
            <span className="kh-eyebrow">📚 Knowledge Hub</span>
            <h1>Ollie’s Little Learning World</h1>
            <p className="kh-bubble">Let’s learn with tiny stories, fun words and quick challenges!</p>
          </div>
        </section>

        <aside className="kh-tip" aria-label="Ollie's tip of the day">
          <span className="kh-tip__icon" aria-hidden="true"><Lightbulb size={22} /></span>
          <div><b>Ollie’s little tip</b><p>{tipOfTheDay()}</p></div>
        </aside>

        <div className="kh-tabs" role="group" aria-label="Choose a section">
          {sections.map((s) => (
            <button key={s.id} type="button"
              className={`kh-tab ${section === s.id ? "is-active" : ""}`}
              aria-pressed={section === s.id} onClick={() => changeSection(s.id)}>
              <span aria-hidden="true">{s.emoji}</span> {s.label}
            </button>
          ))}
        </div>

        {section === "stories" && (
          <section className="kh-panel" aria-label="Story adventures">
            <div className="kh-card kh-tone-sun kh-adventure">
              <div className="kh-adventure__top">
                <span className="kh-card__emoji">{story.emoji}</span>
                <span className="kh-meta">STORY {storyIndex + 1} OF {stories.length}</span>
              </div>
              <h2>{story.title}</h2>
              <div className="kh-progress" aria-label={`Story step ${Math.min(storyStep + 1, story.body.length)} of ${story.body.length}`}>
                {story.body.map((_, i) => (
                  <span key={i} className={i <= storyStep ? "is-done" : ""} />
                ))}
              </div>
              <div className="kh-scene" key={`${story.id}-${storyStep}`}>
                {storyStep < story.body.length ? (
                  <>
                    <span className="kh-scene__emoji" aria-hidden="true">
                      {storyStep === 0 ? "🌈" : storyStep === 1 ? "✨" : "🎉"}
                    </span>
                    <p>{story.body[storyStep]}</p>
                  </>
                ) : (
                  <>
                    <span className="kh-scene__emoji" aria-hidden="true">🦉</span>
                    <h3>Ollie’s lesson</h3>
                    <p>{story.lesson}</p>
                  </>
                )}
              </div>
              <div className="kh-adventure__actions">
                {storyStep > 0 && (
                  <button type="button" className="kh-btn kh-btn--light"
                    onClick={() => setStoryStep((step) => step - 1)}>
                    <ChevronLeft size={16} /> Back
                  </button>
                )}
                <button type="button" className="kh-btn" onClick={nextStory}>
                  {storyFinished ? "Next story" : storyStep === story.body.length - 1 ? "See Ollie’s lesson" : "Next scene"}
                  <ChevronRight size={16} />
                </button>
              </div>
              <p className="kh-meta kh-story-hint">Little steps, big learning! 🌟</p>
            </div>
          </section>
        )}

        {section === "words" && (
          <section className="kh-panel" aria-label="Big words">
            <p className="kh-section-hint">Tap a card to flip it and discover what the word means.</p>
            <ul className="kh-grid kh-grid--words">
              {words.map((w) => {
                const open = openWord === w.id;
                return (
                  <li key={w.id} className={`kh-word ${open ? "is-open" : ""}`}>
                    <button type="button" className="kh-word__flip"
                      aria-expanded={open} onClick={() => setOpenWord(open ? null : w.id)}>
                      <span className="kh-word__emoji" aria-hidden="true">{w.emoji}</span>
                      <h2>{w.word}</h2>
                      {open ? (
                        <>
                          <p>{w.meaning}</p>
                          <p className="kh-example"><b>Example:</b> {w.example}</p>
                          <span className="kh-meta">Tap to hide</span>
                        </>
                      ) : <span className="kh-meta">Tap to reveal ✨</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {section === "questions" && (
          <section className="kh-panel" aria-label="Ollie's quick questions">
            <div className="kh-card kh-tone-sky kh-quiz">
              <span className="kh-card__emoji">🦉</span>
              <span className="kh-meta">OLLIE’S QUICK QUESTIONS · {questionIndex + 1} / {questions.length}</span>
              <div className="kh-progress">
                {questions.map((item, i) => <span key={item.id} className={i <= questionIndex ? "is-done" : ""} />)}
              </div>
              <h2>{question.q}</h2>
              <p className="kh-quiz__prompt">What do you think? Have a guess, then reveal Ollie’s answer.</p>
              {!showAnswer ? (
                <button type="button" className="kh-btn" onClick={() => setShowAnswer(true)}>
                  Show Ollie’s answer <Sparkles size={16} />
                </button>
              ) : (
                <div className="kh-answer" role="status">
                  <span className="kh-answer__owl" aria-hidden="true">💡</span>
                  <p>{question.a}</p>
                </div>
              )}
              <div className="kh-adventure__actions">
                <button type="button" className="kh-btn kh-btn--light"
                  disabled={questionIndex === 0}
                  onClick={() => { setQuestionIndex((i) => i - 1); setShowAnswer(false); }}>
                  <ChevronLeft size={16} /> Back
                </button>
                <button type="button" className="kh-btn"
                  onClick={() => {
                    setQuestionIndex((i) => (i + 1) % questions.length);
                    setShowAnswer(false);
                  }}>
                  {questionIndex === questions.length - 1 ? "Start again" : "Next question"}
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </section>
        )}

        {section === "help" && (
          <section className="kh-panel" aria-label="Who can help">
            <p className="kh-section-hint">You never have to solve a big worry alone. These helpers are here for you.</p>
            <ul className="kh-grid kh-grid--help">
              {helpCards.map((h) => (
                <li key={h.id} className={`kh-card kh-tone-${h.tone}`}>
                  <span className="kh-card__emoji" aria-hidden="true">{h.emoji}</span>
                  <h2>{h.title}</h2>
                  {h.number && <span className="kh-number"><Phone size={16} aria-hidden="true" /> {h.number}</span>}
                  <p>{h.text}</p>
                </li>
              ))}
            </ul>
            <div className="kh-steps">
              <h2>🛡️ My safety stars</h2>
              <p>Tick the things you know. Can you collect all five stars?</p>
              <ul>
                {safetySteps.map((step) => (
                  <li key={step}>
                    <label>
                      <input type="checkbox" checked={!!done[step]}
                        onChange={() => setDone((d) => ({ ...d, [step]: !d[step] }))} />
                      <span>{step}</span>
                      {done[step] && <b aria-label="Completed"> ⭐</b>}
                    </label>
                  </li>
                ))}
              </ul>
              <p className="kh-steps__note">{helpNote}</p>
              <p className="kh-stars-count">{Object.values(done).filter(Boolean).length} / {safetySteps.length} safety stars collected ⭐</p>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
