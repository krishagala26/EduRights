import React, { useEffect, useState } from "react";

const scenes = [
  {
    title: "A Complaint That Wasn't Heard",
    place: "Asha's school · Monday afternoon",
    emoji: "🏫",
    character: "🧑‍🎓",
    narration:
      "Meet Asha. She is 15. Her school has not responded to her family's written concerns, and they are unsure where to report a child-rights violation.",
    dialogue: "There must be an official way to ask for help. We shouldn't have to give up.",
  },
  {
    title: "A Friend Needs Help",
    place: "A private chat · Later that day",
    emoji: "💬",
    character: "😟",
    narration:
      "Asha's friend messages her. They are upset and afraid that asking for help will make their personal situation public.",
    dialogue: "What if everyone at school finds out? I don't want my private problem shared.",
  },
  {
    title: "A Threat Appears Online",
    place: "Asha's phone · That evening",
    emoji: "📱",
    character: "🛡️",
    narration:
      "Another classmate reports online blackmail. Asha knows the messages may be important evidence, and that a trusted adult can help them contact the right service.",
    dialogue: "Don't handle this alone. Let's keep the evidence safe and report it through an official channel.",
  },
];

const ROUTES = {
  rights: {
    label: "School / Rights Violation",
    number: "e-BaalNidan",
    portal: "ebaalnidan.nic.in",
    color: "#8B6CFF",
    bg: "#E4DCFF",
    icon: "🏫",
    steps: ["File a complaint", "Keep the tracking ID", "Follow up with NCPCR / SCPCR"],
    note: "A parent or trusted adult can help prepare a clear complaint with dates and supporting documents.",
  },
  protection: {
    label: "Child in Distress / Abuse",
    number: "1098 / POCSO e-Box",
    portal: "Child Helpline & NCPCR",
    color: "#2BB673",
    bg: "#D6F5E3",
    icon: "💚",
    steps: ["Call 1098 or use POCSO e-Box", "A responder receives the concern", "Connect with child-protection support"],
    note: "If a child needs care or protection, contact Child Helpline 1098 or a trusted adult. In immediate danger, call 112.",
  },
  cyber: {
    label: "Cyber Blackmail / Scam",
    number: "1930 / cybercrime.gov.in",
    portal: "National Cyber Crime Reporting Portal",
    color: "#FF7A59",
    bg: "#FFE3DC",
    icon: "📱",
    steps: ["Save relevant evidence", "Report through an official channel", "Follow instructions from authorities"],
    note: "Do not pay or threaten the blackmailer. Save unedited messages, usernames, links and dates, and tell a trusted adult.",
  },
  emergency: {
    label: "Immediate Physical Danger",
    number: "112 ERSS",
    portal: "National Emergency Number",
    color: "#FF5C5C",
    bg: "#FFE3E3",
    icon: "🚨",
    steps: ["Dial 112 or use SOS", "Share the location if possible", "Follow emergency responders' instructions"],
    note: "For immediate danger or urgent police, fire or medical assistance, call 112 now.",
  },
};

const speak = (text) => {
  if (!("speechSynthesis" in window)) {
    window.alert("Voice narration is not supported in this browser.");
    return;
  }
  window.speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-IN";
  speech.rate = 0.94;
  speech.pitch = 1.04;
  window.speechSynthesis.speak(speech);
};

export default function GrievancePortalsScene() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [selectedRoute, setSelectedRoute] = useState("rights");
  const [showSwitchboard, setShowSwitchboard] = useState(false);
  const [learningStage, setLearningStage] = useState("switchboard");
  const [answers, setAnswers] = useState({});
  const [questionIndex, setQuestionIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const currentScene = scenes[sceneIndex];
  const currentRoute = ROUTES[selectedRoute];

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  const restartStory = () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSceneIndex(0);
    setSelectedRoute("rights");
    setShowSwitchboard(false);
    setLearningStage("story");
    setShowAllFacts(false);
    setAnswers({});
    setQuestionIndex(0);
    setQuizScore(0);
    setShowResults(false);
  };

  return (
    <div className="grievance-game">
      <style>{`
        .grievance-game { font-family: inherit; color: #263044; background: #f4fff9; padding: 20px; border-radius: 18px; }
        .grievance-header { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; }
        .grievance-tag { background:#d9fbe8; color:#17643c; padding:7px 12px; border-radius:30px; font-size:12px; font-weight:800; }
        .grievance-comic { margin-top:18px; padding:20px; background:linear-gradient(145deg,#dff7ec,#e8e5ff 58%,#fff0e9); border:3px solid #26354b; border-radius:18px; box-shadow:5px 5px 0 #26354b; overflow:hidden; }
        .grievance-location { font-size:12px; font-weight:800; opacity:.72; text-transform:uppercase; letter-spacing:1px; }
        .grievance-art { min-height:170px; display:flex; justify-content:center; align-items:center; gap:26px; position:relative; }
        .grievance-character { font-size:clamp(68px,12vw,100px); animation:grievanceBounce 2.2s ease-in-out infinite; }
        .grievance-place { font-size:clamp(58px,10vw,86px); animation:grievanceFloat 3s ease-in-out infinite; }
        @keyframes grievanceBounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes grievanceFloat { 0%,100%{transform:rotate(-3deg)} 50%{transform:rotate(3deg)} }
        .grievance-dialogue { background:#fff; border:2px solid #26354b; padding:15px; border-radius:14px; position:relative; margin-top:10px; line-height:1.6; font-weight:650; }
        .grievance-dialogue:before { content:""; position:absolute; top:-9px; left:35px; width:14px; height:14px; background:#fff; border-left:2px solid #26354b; border-top:2px solid #26354b; transform:rotate(45deg); }
        .grievance-actions { display:flex; gap:10px; flex-wrap:wrap; margin-top:16px; }
        .grievance-btn { border:0; padding:11px 17px; border-radius:10px; background:#176b4a; color:#fff; font-weight:750; cursor:pointer; transition:transform .2s, opacity .2s; }
        .grievance-btn:hover { transform:translateY(-2px); }
        .grievance-btn.secondary { background:#fff; color:#176b4a; border:1px solid #176b4a; }
        .grievance-btn:focus-visible,.route-tab:focus-visible { outline:3px solid #f59e0b; outline-offset:3px; }
        .grievance-progress { display:flex; gap:7px; margin-top:16px; }
        .grievance-progress span { height:7px; flex:1; border-radius:20px; background:#d7e5dd; }
        .grievance-progress span.active { background:#229765; }
        .switchboard { margin-top:22px; padding:18px; background:#fff; border:2px solid #d7e8de; border-radius:16px; }
        .route-tabs { display:flex; flex-wrap:wrap; gap:8px; margin:12px 0 16px; }
        .route-tab { border:1px solid #cbd5e1; border-radius:9px; background:#fff; color:#263044; padding:9px 11px; cursor:pointer; font-weight:700; font-size:13px; }
        .route-tab.active { border:2px solid #26354b; background:#effcf5; }
        .route-flow { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; align-items:stretch; }
        .route-step { border:2px solid #e2e8f0; border-radius:12px; padding:12px 8px; text-align:center; background:#fff; min-width:0; }
        .route-step-icon { font-size:25px; }
        .route-step strong { display:block; font-size:12px; line-height:1.4; margin-top:7px; }
        .route-note { margin-top:13px; padding:12px; border-radius:10px; line-height:1.55; font-size:14px; }
        .fact-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; margin-top:15px; }
        .fact-card { background:#f8fffb; border:1px solid #cfe6d8; border-radius:13px; padding:14px; }
        .fact-card h4 { margin:5px 0 7px; }.fact-card p {font-size:13px;line-height:1.55;margin:0 0 9px}.fact-card a {font-size:13px;font-weight:800;color:#176b4a}.fact-icon{font-size:27px}
        .law-list {padding-left:20px;line-height:1.65;font-size:14px}.law-list li{margin:8px 0}
        .quiz-card {border:1px solid #d8e5dc;border-radius:12px;padding:14px;margin:13px 0;background:#fbfffc}
        .quiz-options {display:grid;gap:7px;margin-top:11px}.quiz-option{display:flex;gap:9px;align-items:flex-start;padding:9px;border:1px solid #dbe4df;border-radius:9px;background:#fff;font-size:13px;cursor:pointer}.quiz-option input{margin-top:2px;accent-color:#176b4a}.quiz-option.correct{border-color:#229765;background:#eafaf1}.quiz-option.incorrect{border-color:#e36b6b;background:#fff0f0}.quiz-explanation{font-size:13px;line-height:1.5;margin:9px 0 0;color:#315a43}
        .grievance-btn:disabled{opacity:.45;cursor:not-allowed;transform:none}
        @media(max-width:520px){.fact-grid{grid-template-columns:1fr}}
        @media(max-width:520px) { .grievance-game{padding:12px}.grievance-comic{padding:14px}.route-flow{grid-template-columns:1fr}.route-step{display:flex;align-items:center;text-align:left;gap:12px}.route-step strong{margin:0} }
        @media(prefers-reduced-motion:reduce) { .grievance-character,.grievance-place{animation:none}.grievance-btn{transition:none} }
      `}</style>

      <div className="grievance-header">
        <div>
          <h2 style={{ margin: 0 }}>📞 Direct Line to Help</h2>
          <small>Interactive story · Know where to turn when help is needed</small>
        </div>
        <span className="grievance-tag">LEVEL 06 · AGES 13–16</span>
      </div>

      {!showSwitchboard ? (
        <>
          <section className="grievance-comic" aria-live="polite">
            <div className="grievance-location">{currentScene.place}</div>
            <h3 style={{ marginBottom: 4 }}>{currentScene.title}</h3>
            <div className="grievance-art" aria-hidden="true">
              <span className="grievance-character">{currentScene.character}</span>
              <span className="grievance-place">{currentScene.emoji}</span>
            </div>
            <p style={{ lineHeight: 1.65 }}>{currentScene.narration}</p>
            <div className="grievance-dialogue">💬 {currentScene.dialogue}</div>
            <div className="grievance-actions">
              <button className="grievance-btn secondary" type="button" onClick={() => speak(`${currentScene.narration} ${currentScene.dialogue}`)}>🔊 Listen</button>
              {sceneIndex > 0 && (
                <button className="grievance-btn secondary" type="button" onClick={() => { window.speechSynthesis?.cancel(); setSceneIndex((i) => i - 1); }}>← Previous</button>
              )}
              {sceneIndex < scenes.length - 1 ? (
                <button className="grievance-btn" type="button" onClick={() => { window.speechSynthesis?.cancel(); setSceneIndex((i) => i + 1); }}>Next Scene →</button>
              ) : (
                <button className="grievance-btn" type="button" onClick={() => { window.speechSynthesis?.cancel(); setShowSwitchboard(true); }}>Choose the right help →</button>
              )}
            </div>
            <div className="grievance-progress" aria-label={`Scene ${sceneIndex + 1} of ${scenes.length}`}>
              {scenes.map((scene, index) => <span key={scene.title} className={index <= sceneIndex ? "active" : ""} />)}
            </div>
            <div style={{ marginTop: 8, fontSize: 12, color: "#526174" }}>Scene {sceneIndex + 1} of {scenes.length}</div>
          </section>
        </>
      ) : learningStage === "switchboard" ? (
        <section className="switchboard" aria-live="polite">
          <div className="grievance-header">
            <div>
              <h3 style={{ margin: 0 }}>🧭 Pick a situation. Trace the action path.</h3>
              <small>Different problems may need different official support.</small>
            </div>
            <span className="grievance-tag">{currentRoute.icon} {currentRoute.number}</span>
          </div>
          <div className="route-tabs" role="group" aria-label="Choose a situation">
            {Object.entries(ROUTES).map(([key, route]) => (
              <button key={key} type="button" className={`route-tab ${selectedRoute === key ? "active" : ""}`} aria-pressed={selectedRoute === key} onClick={() => setSelectedRoute(key)}>{route.label}</button>
            ))}
          </div>
          <div style={{ padding: "12px", borderRadius: 12, background: currentRoute.bg, border: `2px solid ${currentRoute.color}` }}>
            <div style={{ fontWeight: 800, color: "#263044", marginBottom: 10 }}>{currentRoute.icon} {currentRoute.label}</div>
            <div className="route-flow">
              {currentRoute.steps.map((step, index) => (
                <div className="route-step" key={step}>
                  <div className="route-step-icon">{index === 0 ? "📨" : index === 1 ? "🔒" : "🤝"}</div>
                  <strong>{index + 1}. {step}</strong>
                </div>
              ))}
            </div>
          </div>
          <div className="route-note" style={{ background: "#f0fdf4", borderLeft: `4px solid ${currentRoute.color}` }}>
            <strong>Remember:</strong> {currentRoute.note}
            <div style={{ marginTop: 7 }}><strong>Official route:</strong> {currentRoute.portal}</div>
          </div>
          <div className="grievance-actions">
            <button className="grievance-btn secondary" type="button" onClick={() => { setShowSwitchboard(false); setSceneIndex(2); }}>← Back to story</button>
            <button className="grievance-btn" type="button" onClick={() => setLearningStage("facts")}>Know More: Facts & Resources →</button>
          </div>
        </section>
      ) : null}

      {showSwitchboard && learningStage === "facts" && (
        <section className="switchboard" aria-live="polite">
          <span className="grievance-tag">📚 KNOW MORE</span>
          <h3>Help is not just a phone number — know your options.</h3>
          <p style={{lineHeight:1.6}}>Asha's three situations connect to different support systems. Explore these quick facts and official routes before taking the quiz.</p>
          <div className="fact-grid">
            {[
              {icon:"🧒",title:"Child Helpline — 1098",text:"Children in need of care and protection can seek help through Child Helpline 1098. A trusted adult can help a child make contact.",link:"https://www.childlineindia.org/",label:"Childline information"},
              {icon:"🏫",title:"e-BaalNidan",text:"The NCPCR complaint portal can be used to submit complaints related to violations of child rights. Keep the complaint details and reference or tracking information for follow-up.",link:"https://ebaalnidan.nic.in/",label:"Open e-BaalNidan"},
              {icon:"🛡️",title:"POCSO e-Box",text:"The POCSO e-Box is an NCPCR reporting channel for concerns about sexual abuse of children. A child should also tell a trusted adult and seek immediate help if unsafe.",link:"https://ncpcr.gov.in/",label:"NCPCR website"},
              {icon:"📱",title:"Cybercrime reporting",text:"For cybercrime, preserve relevant messages, usernames, URLs and dates. The national cybercrime portal accepts online complaints. For financial cyber fraud, call 1930 promptly.",link:"https://www.cybercrime.gov.in/",label:"Cybercrime portal"},
              {icon:"🚨",title:"Emergency number — 112",text:"112 is India's pan-India emergency response number for urgent police, fire and medical assistance. Use it when someone is in immediate danger.",link:"https://112.gov.in/",label:"112 ERSS"},
              {icon:"💚",title:"Mental health support — 14416",text:"Tele-MANAS provides mental health support through 14416. If a young person feels overwhelmed, they can also reach out to a trusted adult or a qualified professional.",link:"https://telemanas.mohfw.gov.in/",label:"Tele-MANAS"}
            ].map((fact) => (
              <article className="fact-card" key={fact.title}>
                <div className="fact-icon">{fact.icon}</div><h4>{fact.title}</h4><p>{fact.text}</p>
                <a href={fact.link} target="_blank" rel="noreferrer">{fact.label} ↗</a>
              </article>
            ))}
          </div>
          <h3 style={{marginTop:22}}>Know the protections</h3>
          <ul className="law-list">
            <li><strong>Juvenile Justice (Care and Protection of Children) Act, 2015:</strong> provides a framework for care, protection, rehabilitation and child-friendly processes for children in need of care and protection.</li>
            <li><strong>POCSO Act, 2012:</strong> protects children from sexual offences and provides for child-sensitive procedures. A child should not be blamed for reporting abuse.</li>
            <li><strong>Commissions for Protection of Child Rights Act, 2005:</strong> provides for national and state commissions that monitor and address child-rights concerns.</li>
            <li><strong>Free legal aid:</strong> children are eligible for free legal services under the Legal Services Authorities framework. A child or trusted adult can approach the District Legal Services Authority.</li>
          </ul>
          <div className="route-note" style={{background:"#fff7e8",borderLeft:"4px solid #e6a23c"}}><strong>Safety first:</strong> Do not confront a threatening person alone, do not forward private or intimate images, and do not delete relevant evidence. Tell a trusted adult. For immediate danger, call 112.</div>
          <div className="grievance-actions">
            <button className="grievance-btn secondary" onClick={() => setLearningStage("switchboard")}>← Back to action paths</button>
            <button className="grievance-btn" onClick={() => {setLearningStage("quiz");setAnswers({});setQuestionIndex(0);setQuizScore(0);setShowResults(false);}}>Start the 6-question quiz →</button>
          </div>
        </section>
      )}

      {showSwitchboard && learningStage === "quiz" && (
        <section className="switchboard" aria-live="polite">
          <span className="grievance-tag">🧠 QUICK CHALLENGE</span>
          {!showResults ? (
            <>
              <div className="grievance-header" style={{ marginTop: 12 }}>
                <h3 style={{ margin: 0 }}>Can you choose the safest next step?</h3>
                <span className="grievance-tag">⭐ {quizScore} / 120 points</span>
              </div>
              <div className="grievance-progress" aria-label={`Question ${questionIndex + 1} of 6`}>
                {[0, 1, 2, 3, 4, 5].map((index) => (
                  <span key={index} className={index <= questionIndex ? "active" : ""} />
                ))}
              </div>
              <p style={{ fontSize: 13, color: "#526174" }}>Question {questionIndex + 1} of 6 · Correct: +20 points | Wrong: -5 points </p>
              {(() => {
                const questions = [
                  {q:"A school has ignored a family's concern about a child's rights. Which route can help submit a child-rights complaint?",o:["Post the child's details publicly","Use the NCPCR e-BaalNidan portal","Threaten the school online","Wait and do nothing"],a:1,e:"e-BaalNidan is an official NCPCR portal for child-rights complaints."},
                  {q:"A child needs care and protection and is afraid to ask for help. Which helpline can they contact?",o:["1098","1930","14416 only","No helpline can help"],a:0,e:"Child Helpline 1098 supports children who need care and protection."},
                  {q:"A child is worried about reporting sexual abuse. Which NCPCR channel is specifically meant for reporting such concerns?",o:["e-BaalNidan only","POCSO e-Box","112 social media page","A public group chat"],a:1,e:"The POCSO e-Box is an NCPCR reporting channel for concerns about sexual abuse of children."},
                  {q:"Someone is blackmailing a classmate online. What should Asha do first?",o:["Pay the person immediately","Delete every message","Save relevant evidence and tell a trusted adult","Forward the messages to everyone"],a:2,e:"Preserve messages and details, avoid engaging with the blackmailer, and involve a trusted adult."},
                  {q:"A classmate is in immediate physical danger. Which number should be called?",o:["1098","1930","14416","112"],a:3,e:"112 is India's pan-India emergency response number."},
                  {q:"A young person feels emotionally overwhelmed and wants mental-health support. Which number is associated with Tele-MANAS?",o:["14416","112 only","1930","e-BaalNidan"],a:0,e:"Tele-MANAS can be reached at 14416. A trusted adult can also help them access support."}
                ];
                const item = questions[questionIndex];
                const selected = answers[questionIndex];
                return (
                  <article className="quiz-card" key={questionIndex}>
                    <strong>{item.q}</strong>
                    <div className="quiz-options">
                      {item.o.map((option, j) => (
                        <label key={option} className={`quiz-option ${selected !== undefined && j === item.a ? "correct" : ""} ${selected === j && j !== item.a ? "incorrect" : ""}`}>
                          <input
                            type="radio"
                            name={`grievance-q-${questionIndex}`}
                            checked={selected === j}
                            disabled={selected !== undefined}
                            onChange={() => {
                              if (selected !== undefined) return;
                              setAnswers((prev) => ({ ...prev, [questionIndex]: j }));

                              if (j === item.a) {
                              setQuizScore((score) => score + 20);
                                      } else {
                                      setQuizScore((score) => Math.max(0, score - 5));
                              }
                            }}
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                    {selected !== undefined && (
                      <p className="quiz-explanation">
                        {selected === item.a
                          ? "✓ Correct! +20 points earned! "
                          : "✗ Not quite! -5 points. "}
                        {selected !== item.a && `The correct answer is: ${item.o[item.a]}. `}
                        {item.e}
                      </p>
                    )}
                  </article>
                );
              })()}
              <div className="grievance-actions">
                <button
                  className="grievance-btn"
                  disabled={answers[questionIndex] === undefined}
                  onClick={() => {
                    if (questionIndex === 5) setShowResults(true);
                    else setQuestionIndex((index) => index + 1);
                  }}
                >
                  {questionIndex === 5 ? "See my score →" : "Next question →"}
                </button>
                <button className="grievance-btn secondary" onClick={() => setLearningStage("facts")}>← Review facts</button>
              </div>
            </>
          ) : (
            <>
              <div style={{ textAlign: "center", padding: "18px 8px" }}>
                <div style={{ fontSize: 54 }}>🏆</div>
                <h3 style={{ marginBottom: 6 }}>Quiz completed!</h3>
                <div style={{ fontSize: 30, fontWeight: 850, color: "#176b4a" }}>
                 {quizScore} / 120
                </div>
                <p style={{ marginTop: 5 }}>
                  Final Score: {quizScore} points
                </p>
                <p style={{ marginTop: 5 }}>You earned {quizScore} {quizScore === 1 ? "point" : "points"}.</p>
              </div>
              <div className="route-note" style={{ background: "#eafaf1", borderLeft: "4px solid #229765" }}>
                <strong>Remember:</strong> Choosing the right channel matters, but you should never have to handle an unsafe situation alone.
              </div>
              <div className="grievance-actions">
                <button className="grievance-btn" onClick={() => { setAnswers({}); setQuestionIndex(0); setQuizScore(0); setShowResults(false); }}>↻ Try again</button>
                <button className="grievance-btn secondary" onClick={() => setLearningStage("facts")}>← Review facts</button>
                <button className="grievance-btn secondary" onClick={() => setLearningStage("complete")}>Finish module →</button>
              </div>
            </>
          )}
        </section>
      )}

      {showSwitchboard && learningStage === "complete" && (
        <section className="switchboard completion-card" aria-live="polite">
          <div style={{fontSize:58}}>🏆</div><span className="grievance-tag">MODULE COMPLETE</span>
          <h3>Grievance & Action Champion!</h3>
          <p>You completed Asha's story, explored official support routes and finished the knowledge check.</p>
          <div className="route-note" style={{background:"#eafaf1",borderLeft:"4px solid #229765"}}><strong>Take this with you:</strong> Save important evidence, contact the right official service, and involve a trusted adult. In immediate danger, call 112.</div>
          <div className="grievance-actions"><button className="grievance-btn" onClick={restartStory}>↻ Play again</button><button className="grievance-btn secondary" onClick={()=>setLearningStage("facts")}>Review facts</button></div>
        </section>
      )}

      <p style={{ fontSize: 12, color: "#64748b", lineHeight: 1.5, margin: "14px 2px 0" }}>
        Learning reminder: You do not have to face a difficult or unsafe situation alone. Tell a trusted adult and use official services. If someone is in immediate danger, call 112.
      </p>
    </div>
  );
}
