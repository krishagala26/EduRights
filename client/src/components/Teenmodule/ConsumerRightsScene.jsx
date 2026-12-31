import React, { useEffect, useMemo, useState } from "react";
// Consumer Rights content is kept inline so this scene is self-contained.
// Content for Teen Module 5: "The Consumer Teen" (Scams & E-Commerce).
// Pure data, no logic. Matches the structure of Modules 1 and 2.
//
// REVIEW BEFORE LAUNCH:
//  - Check Consumer Protection Act, 2019 & E-Commerce Rules, 2020 wording
//  - Guidelines for Prevention and Regulation of Dark Patterns, 2023 (CCPA)
//  - National Consumer Helpline (1915) and Cyber Crime Helpline (1930)

const consumerRights = {
  slug: 'consumer-rights',
  number: 5,
  emoji: '🛒',
  tone: 'grape',
  title: 'The Consumer Teen',
  topic: 'Digital Consumer Rights',
  coreTheme: 'Consumer Protection Act, 2019 · E-Commerce Rules, 2020 · Spotting scams & dark patterns',
  minutes: '8-10',
  sensitive: false,
  scene: null,

  hook: {
    label: 'Picture this',
    text: 'You order limited-edition sneakers from an Instagram store for ₹999 using UPI. The page vanishes, the tracking link is fake, and a message pops up asking you to scan a QR code for a “instant refund”. What is your next move?',
  },
  note: null,

  /* ---------------- Scenarios ---------------- */
  scenarios: [
    {
      id: 's1',
      title: 'The “too good to be true” sneaker drop',
      context: 'You see a flashy ad on social media: “80% OFF branded sneakers — today only! DM to order, no Cash on Delivery.”',
      messages: [
        { from: 'SneakerDrop_India', side: 'them', text: 'Bro last 1 pair left in your size 🔥 Pay ₹999 on UPI right now to lock it!' },
        { from: 'SneakerDrop_India', side: 'them', text: 'Sorry your payment is stuck in server. Scan this QR code and enter your UPI PIN to receive your ₹999 refund.' },
        { side: 'system', text: 'You are being asked to scan a QR code and enter a UPI PIN to “receive” money.' },
      ],
      steps: [
        {
          id: 'st1',
          prompt: 'The seller asks you to scan a QR code and type your UPI PIN to get a refund. What do you do?',
          choices: [
            {
              id: 'a',
              text: 'Scan it quickly before the refund link expires.',
              rating: 'risky',
              feedback:
                'Never! You NEVER need to scan a QR code or enter a UPI PIN to receive money. Entering your PIN always sends money out of the account.',
            },
            {
              id: 'b',
              text: 'Refuse to scan, take screenshots of the chat and UPI transaction ID, and tell a parent immediately.',
              rating: 'best',
              feedback:
                'Spot on. Recognizing the QR refund trap saves you from losing even more money, and keeping the transaction ID is essential for reporting.',
            },
            {
              id: 'c',
              text: 'Send them another ₹100 to “verify” the bank account like they asked.',
              rating: 'risky',
              feedback:
                'Scammers often ask for a “verification fee” or “release charge” after stealing the first payment. Never send more money to recover lost money.',
            },
          ],
        },
        {
          id: 'st2',
          prompt: 'The page blocks you after taking the initial ₹999. What is the strongest way to act?',
          choices: [
            {
              id: 'a',
              text: 'Report the UPI fraud immediately on 1930 or cybercrime.gov.in and flag the transaction in the UPI app with a parent.',
              rating: 'best',
              feedback:
                'Yes! Reporting financial cyber fraud quickly on 1930 gives banks the best chance to freeze the scammer’s account before the money is withdrawn.',
            },
            {
              id: 'b',
              text: 'Search comments on Instagram for “hackers” who promise to recover stolen money for a fee.',
              rating: 'risky',
              feedback:
                '“Recovery agents” in comment sections are almost always a second wave of scammers targeting people who are already panicked.',
            },
            {
              id: 'c',
              text: 'Do nothing because ₹999 is too small to report.',
              rating: 'okay',
              feedback:
                'It feels easier to let it go, but scammers steal small amounts from thousands of teens. Reporting helps shut down the mule account.',
            },
          ],
        },
      ],
      remember: [
        'You NEVER need to enter a UPI PIN or scan a QR code to receive money or a refund.',
        'Check for a real company name, customer care details and return policy before buying online.',
        'Report payment scams immediately to 1930 or cybercrime.gov.in with a parent.',
      ],
    },
    {
      id: 's2',
      title: 'The fake parcel & defective gadget',
      context: 'You ordered wireless earbuds from a known shopping site, but the box arrives with a cheap plastic toy inside. The app says “No Returns”.',
      messages: [
        { from: 'Support Bot', side: 'them', text: 'This item is marked non-returnable. Ticket closed.' },
        { from: 'Unknown SMS', side: 'them', text: 'IndiaPost Alert: Your replacement parcel is held at warehouse. Click bit.ly/ind-post-kyc to update address in 10 mins.' },
      ],
      steps: [
        {
          id: 'st1',
          prompt: 'First, look at that SMS link (`bit.ly/ind-post-kyc`). What should you do with it?',
          choices: [
            {
              id: 'a',
              text: 'Click it and fill in my address and card details so the parcel arrives.',
              rating: 'risky',
              feedback:
                'That SMS is a classic “smishing” (SMS phishing) trap! Delivery companies do not use random shortened links or ask for card details to fix an address.',
            },
            {
              id: 'b',
              text: 'Do not click the link. Check order status only inside the official shopping app.',
              rating: 'best',
              feedback:
                'Exactly. Always verify delivery updates directly inside the official app or website, never through urgent SMS links.',
            },
            {
              id: 'c',
              text: 'Reply “STOP” to the SMS number.',
              rating: 'okay',
              feedback:
                'Replying confirms to scammers that your number is active. It is safer to ignore, block and report the message.',
            },
          ],
        },
        {
          id: 'st2',
          prompt: 'What about the shopping app saying “No Returns” even though they sent a fake/defective item?',
          choices: [
            {
              id: 'a',
              text: 'Use the unboxing video/photos to escalate to the platform’s Grievance Officer, and if unresolved, file a complaint on the National Consumer Helpline (1915).',
              rating: 'best',
              feedback:
                'Under the Consumer Protection Act, 2019, a “No Return” tag cannot protect a seller who sends a counterfeit, wrong or defective product!',
            },
            {
              id: 'b',
              text: 'Accept it because the page wrote “No Returns” in small print.',
              rating: 'risky',
              feedback:
                'A seller cannot legally refuse a refund or replacement if the product delivered is defective, fake or completely different from what was advertised.',
            },
            {
              id: 'c',
              text: 'Write an angry review and forget about the money.',
              rating: 'okay',
              feedback:
                'A review warns others, but using the Grievance Officer and National Consumer Helpline (1915) actually helps get your refund.',
            },
          ],
        },
      ],
      remember: [
        '“No returns” does NOT apply if the item delivered is fake, damaged or different from the description.',
        'Always record a quick unboxing video when opening expensive online orders.',
        'Every e-commerce platform in India must display a Grievance Officer’s contact details.',
      ],
    },
  ],

  /* ---------------- Facts, cards and bonus ---------------- */
  learn: {
    heading: 'Know the facts',
    intro: 'Online shopping and digital payments are convenient, but the law gives you strong shields against fraud and unfair tricks.',
    cards: [
      {
        id: 'rights',
        emoji: '🛡️',
        title: 'Your 6 Consumer Rights',
        text: 'Under the Consumer Protection Act, 2019, you have the Right to Safety, Right to be Informed, Right to Choose, Right to be Heard, Right to Seek Redressal, and Right to Consumer Awareness.',
      },
      {
        id: 'phishing',
        emoji: '🎣',
        title: 'Phishing & Smishing',
        text: 'Fake emails, DMs or SMS messages pretending to be banks, delivery couriers or game servers. They create fake urgency (“account blocked in 10 mins!”) to steal passwords or OTPs.',
      },
      {
        id: 'upi-trap',
        emoji: '📲',
        title: 'UPI & QR Code Scams',
        text: 'Scanning a QR code or entering a UPI PIN is ONLY for sending money. If someone sends a “collect request” or QR code claiming it will credit a prize or refund, it is a scam.',
      },
      {
        id: 'dark-patterns',
        emoji: '🕸️',
        title: 'Dark Patterns',
        text: 'Sneaky app designs that trick you: fake countdown timers (“Only 1 left!”), hidden extra fees added at the last step (“drip pricing”), or making a subscription easy to join but hard to cancel.',
      },
      {
        id: 'influencers',
        emoji: '📢',
        title: 'Influencer Ads & Fake Reviews',
        text: 'Paid promotions must be clearly labelled as #Ad or #Sponsored. Hiding paid promotions or posting fake 5-star reviews to mislead buyers violates consumer guidelines.',
      },
      {
        id: 'redressal',
        emoji: '🧾',
        title: 'Right to Refund & Redressal',
        text: 'Even if a website says “No Refund”, they are legally required to take back defective, counterfeit or wrong items. Keep invoices, screenshots and unboxing videos as proof.',
      },
    ],
    laws: {
      title: 'The law in plain words',
      rows: [
        {
          law: 'Consumer Protection Act, 2019',
          plain:
            'Protects buyers shopping offline and online. It covers unfair trade practices, misleading advertisements, and defective goods, and set up the Central Consumer Protection Authority (CCPA).',
        },
        {
          law: 'E-Commerce Rules, 2020',
          plain:
            'Requires online shopping platforms to show clear seller details, return/refund rules, country of origin, and the name and contact of a Grievance Officer who must acknowledge complaints within 48 hours.',
        },
        {
          law: 'Dark Patterns Guidelines, 2023',
          plain:
            'Issued under the Consumer Protection Act, these rules ban deceptive UI tricks like false urgency, basket sneaking (adding items without consent), subscription traps, and forced action.',
        },
        {
          law: 'IT Act, 2000 (Section 66D)',
          plain:
            'Makes cheating by personation using a computer or phone (such as fake shopping websites, phishing links and impersonating bank officials) a punishable cyber offence.',
        },
      ],
    },
    bonus: {
      title: 'Level up: bonus facts',
      items: [
        {
          id: 'unboxing',
          emoji: '📦',
          title: 'The Unboxing Video Rule',
          text: 'Before opening an online parcel, take a continuous video showing the shipping label and seal clearly. It is the strongest proof if the box is empty or has the wrong item.',
        },
        {
          id: 'https',
          emoji: '🔒',
          title: 'Myth or fact: “A padlock icon means a website is 100% honest”',
          text: 'Myth. The padlock (HTTPS) only means the connection is encrypted—scammers can buy a padlock for a fake website too! Always check the exact spelling of the web address.',
        },
        {
          id: 'otp-delivery',
          emoji: '🔢',
          title: 'Delivery Cancellation OTPs',
          text: 'Scammers pretend to be delivery agents and ask for an OTP to “cancel or reschedule” an order you never placed. That OTP actually gives them access to your account or wallet.',
        },
        {
          id: 'lootbox',
          emoji: '🎮',
          title: 'In-Game Purchases & Subscriptions',
          text: 'Many “free trial” apps auto-renew into paid monthly plans. Always check active subscriptions in your app store and never save a parent’s card without permission.',
        },
        {
          id: 'nch',
          emoji: '🏛️',
          title: 'How the 1915 Helpline Works',
          text: 'With a parent or guardian, you can log a complaint on the National Consumer Helpline (1915 or consumerhelpline.gov.in) for free before ever needing to go to consumer court.',
        },
        {
          id: 'grievance-time',
          emoji: '⏳',
          title: 'The 48-Hour Rule',
          text: 'Under India’s E-Commerce Rules, an online shopping site’s Grievance Officer must acknowledge your complaint within 48 hours and resolve it within 1 month.',
        },
      ],
    },
    helplines: [
      { label: 'National Consumer Helpline', value: '1915', note: 'Call or use the NCH app for disputes with online stores, refunds and defective goods.' },
      { label: 'Cyber Crime Helpline', value: '1930', note: 'Call immediately for UPI scams, phishing fraud or unauthorised money transfers.' },
      { label: 'Emergency', value: '112', note: 'If someone is in immediate physical danger.' },
    ],
    links: [
      {
        label: 'National Consumer Helpline Portal',
        href: 'https://consumerhelpline.gov.in',
        note: 'Official government portal to register consumer grievances online.',
      },
      {
        label: 'National Cyber Crime Reporting Portal',
        href: 'https://cybercrime.gov.in',
        note: 'Official portal to report online financial fraud and phishing.',
      },
    ],
    disclaimer:
      'This is learning material, not legal or financial advice. Always involve a parent or guardian when making digital payments or filing official consumer complaints.',
  },

  /* ---------------- Quiz ---------------- */
  quiz: {
    title: 'The Consumer Teen: quiz',
    questions: [
      {
        id: 'q1',
        prompt: 'A seller sends you a QR code and asks you to enter your UPI PIN to receive a ₹500 refund. What is happening?',
        options: [
          { id: 'a', text: 'It is a fast way to get a refund' },
          { id: 'b', text: 'It is a scam: entering a UPI PIN always deducts money from your account' },
          { id: 'c', text: 'It works only on weekends' },
          { id: 'd', text: 'It is required by the RBI for refunds' },
        ],
        correctOptionId: 'b',
        explanation: 'You never need to scan a QR code or type your UPI PIN to receive money. Entering your PIN authorizes money to leave your account.',
        xp: 20,
      },
      {
        id: 'q2',
        prompt: 'What is a “dark pattern” on a shopping app or website?',
        options: [
          { id: 'a', text: 'Turning on dark mode to save battery' },
          { id: 'b', text: 'A sneaky design trick that manipulates users into buying things or sharing data they did not intend to' },
          { id: 'c', text: 'A discount coupon for night-time shopping' },
          { id: 'd', text: 'An encrypted payment gateway' },
        ],
        correctOptionId: 'b',
        explanation: 'Dark patterns include fake countdown timers, hidden extra fees at checkout, and making subscriptions nearly impossible to cancel.',
        xp: 15,
      },
      {
        id: 'q3',
        prompt: 'You receive a damaged or fake item from an online store, but the page says “No Returns”. Do you still have a right to a refund?',
        options: [
          { id: 'a', text: 'No, “No Returns” overrides every law' },
          { id: 'b', text: 'Yes, under the Consumer Protection Act, 2019, sellers cannot refuse a remedy for defective or counterfeit goods' },
          { id: 'c', text: 'Only if the item costs more than ₹10,000' },
          { id: 'd', text: 'Only if you know the seller personally' },
        ],
        correctOptionId: 'b',
        explanation: 'A “No Return” policy only applies to change-of-mind returns—not when the seller delivers a defective, damaged or fake product.',
        xp: 15,
      },
      {
        id: 'q4',
        prompt: 'Under India’s E-Commerce Rules, 2020, how quickly must a platform’s Grievance Officer acknowledge your complaint?',
        options: [
          { id: 'a', text: 'Within 48 hours' },
          { id: 'b', text: 'Within 6 months' },
          { id: 'c', text: 'Within 1 year' },
          { id: 'd', text: 'They do not have to reply' },
        ],
        correctOptionId: 'a',
        explanation: 'Every e-commerce platform must appoint a Grievance Officer who must acknowledge consumer complaints within 48 hours and resolve them within 1 month.',
        xp: 15,
      },
      {
        id: 'q5',
        prompt: 'Which two helpline numbers should you remember for (1) online UPI/payment fraud and (2) defective e-commerce orders?',
        options: [
          { id: 'a', text: '1930 for cyber payment fraud, and 1915 for the National Consumer Helpline' },
          { id: 'b', text: '101 and 102' },
          { id: 'c', text: '139 and 108' },
          { id: 'd', text: '1800 and 1900' },
        ],
        correctOptionId: 'a',
        explanation: '1930 is the National Cyber Crime Helpline for financial fraud, and 1915 is the National Consumer Helpline for consumer disputes.',
        xp: 20,
      },
      {
        id: 'q6',
        prompt: 'Myth or fact: If a website URL starts with “https://” and shows a padlock icon, the store cannot be a scam.',
        options: [
          { id: 'a', text: 'Fact' },
          { id: 'b', text: 'Myth: scammers can set up HTTPS on fake websites too' },
        ],
        correctOptionId: 'b',
        explanation: 'HTTPS only means the connection between your browser and the site is encrypted; it does not prove the business itself is legitimate.',
        xp: 10,
      },
    ],
  },

  /* ---------------- After the quiz ---------------- */
  action: {
    title: 'Smart shopper checklist',
    intro: 'Build habits that keep your wallet and accounts safe. Tick them off as you go.',
    items: [
      'Save 1915 (National Consumer Helpline) and 1930 (Cyber Crime Helpline) in your phone.',
      'Check your app store and UPI app for any forgotten auto-renewing subscriptions or autopay mandates.',
      'Make it a rule to record an unboxing video whenever a prepaid parcel arrives.',
      'Never click shortened delivery or bank links sent via SMS or WhatsApp.',
      'Show a family member how to spot the “QR code refund” scam.',
    ],
  },
  credential: {
    emoji: '🛒',
    name: 'Smart Consumer',
    text: 'You know your rights under the Consumer Protection Act and can spot online scams and dark patterns.',
  },
};

const POINTS_PER_XP = 1;

const speak = (text) => {
  if (!("speechSynthesis" in window)) {
    window.alert("Voice narration is not supported in this browser.");
    return;
  }

  window.speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-IN";
  speech.rate = 0.92;
  speech.pitch = 1.05;
  window.speechSynthesis.speak(speech);
};

function ConsumerScenarioScene({ scenario, onComplete }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState({});
  const [showRemember, setShowRemember] = useState(false);

  const currentStep = scenario.steps[stepIndex];
  const selectedChoiceId = selectedChoices[stepIndex];
  const selectedChoice = currentStep.choices.find(
    (choice) => choice.id === selectedChoiceId
  );

  const choose = (choice) => {
    if (selectedChoiceId) return;
    setSelectedChoices((previous) => ({
      ...previous,
      [stepIndex]: choice.id,
    }));
  };

  const next = () => {
    if (stepIndex < scenario.steps.length - 1) {
      setStepIndex((previous) => previous + 1);
      return;
    }
    setShowRemember(true);
  };

  const sceneProp = scenario.id === "s1" ? "👟" : "📦";
  const sceneLocation = scenario.id === "s1" ? "YOUR SOCIAL FEED" : "AT YOUR DOORSTEP";
  const playerLine = scenario.id === "s1"
    ? "Wait… this seller wants my UPI PIN for a refund?"
    : "Hold on. I ordered earbuds… why is there a toy inside?";

  return (
    <section className="consumer-scene-card">
      <div className="consumer-scene-topline">
        <span className="consumer-eyebrow">REAL-LIFE SCENARIO</span>
        <span className="consumer-step-count">
          {showRemember
            ? "Scenario complete"
            : `Decision ${stepIndex + 1} of ${scenario.steps.length}`}
        </span>
      </div>

      <h3>{scenario.title}</h3>

      <div className={`consumer-story-stage ${scenario.id === "s1" ? "shop-stage" : "parcel-stage"}`}>
        <div className="consumer-stage-label">{sceneLocation} · YOU ARE THE MAIN CHARACTER</div>
        <div className="consumer-stage-world" aria-hidden="true">
          <span className="consumer-stage-prop">{sceneProp}</span>
          <div className="consumer-player">
            <span className="consumer-player-hair" />
            <span className="consumer-player-face">●</span>
            <span className="consumer-player-body" />
            <span className="consumer-player-legs" />
          </div>
          <span className="consumer-stage-spark">✦</span>
        </div>
        <div className="consumer-player-thought">
          <span className="consumer-you-tag">YOU</span>
          {playerLine}
        </div>
        <p className="consumer-stage-caption">{scenario.context}</p>
      </div>

      <div className="consumer-chat">
        <div className="consumer-chat-heading">📱 The messages coming in…</div>
        {scenario.messages.map((message, index) => (
          <div
            key={`${scenario.id}-message-${index}`}
            className={`consumer-message ${
              message.side === "system" ? "system" : "from-seller"
            }`}
          >
            {message.from && <strong>{message.from}</strong>}
            <span>{message.text}</span>
          </div>
        ))}
      </div>

      {!showRemember ? (
        <div className="consumer-decision">
          <h4>🧠 Make the smart move</h4>
          <p>{currentStep.prompt}</p>

          {currentStep.choices.map((choice) => {
            const isSelected = selectedChoiceId === choice.id;
            const isBest = choice.rating === "best";
            let className = "consumer-choice";

            if (selectedChoiceId && isBest) className += " correct";
            else if (isSelected && !isBest) className += " incorrect";

            return (
              <button
                key={choice.id}
                type="button"
                className={className}
                disabled={Boolean(selectedChoiceId)}
                onClick={() => choose(choice)}
              >
                <span className="consumer-choice-letter">
                  {choice.id.toUpperCase()}
                </span>
                {choice.text}
              </button>
            );
          })}

          {selectedChoice && (
            <div
              className={`consumer-feedback ${
                selectedChoice.rating === "best" ? "good" : "caution"
              }`}
            >
              <strong>
                {selectedChoice.rating === "best"
                  ? "✅ Smart choice!"
                  : selectedChoice.rating === "okay"
                  ? "🟡 There is a safer option."
                  : "⚠️ That choice puts you at risk."}
              </strong>
              <p>{selectedChoice.feedback}</p>
              <button type="button" className="consumer-btn" onClick={next}>
                {stepIndex === scenario.steps.length - 1
                  ? "Finish scenario →"
                  : "Next decision →"}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="consumer-remember">
          <h4>📌 Remember these points</h4>
          <ul>
            {scenario.remember.map((item, index) => (
              <li key={`${scenario.id}-remember-${index}`}>{item}</li>
            ))}
          </ul>
          <button type="button" className="consumer-btn" onClick={onComplete}>
            Continue to next scenario →
          </button>
        </div>
      )}
    </section>
  );
}

export default function ConsumerRightsScene() {
  const scenarios = consumerRights.scenarios;
  const questions = consumerRights.quiz.questions;
  const learn = consumerRights.learn;

  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [completedScenarios, setCompletedScenarios] = useState([]);
  const [quizStarted, setQuizStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [quizFinished, setQuizFinished] = useState(false);
  const [showFacts, setShowFacts] = useState(false);
  const [checkedItems, setCheckedItems] = useState({});

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  const currentQuestion = questions[questionIndex];
  const selectedAnswer = answers[questionIndex];

  const score = useMemo(
    () =>
      questions.reduce((total, question, index) => {
        return total + (answers[index] === question.correctOptionId
          ? question.xp * POINTS_PER_XP
          : 0);
      }, 0),
    [answers, questions]
  );

  const maxScore = questions.reduce(
    (total, question) => total + question.xp * POINTS_PER_XP,
    0
  );

  const performance =
    score >= maxScore * 0.85
      ? "Consumer Rights Champion 🏆"
      : score >= maxScore * 0.65
      ? "Smart Shopper ⭐"
      : score >= maxScore * 0.4
      ? "Learning to Shop Safely 💪"
      : "Keep Practising! 🌱";

  const finishScenario = () => {
    setCompletedScenarios((previous) =>
      previous.includes(scenarioIndex) ? previous : [...previous, scenarioIndex]
    );
    if (scenarioIndex < scenarios.length - 1) {
      setScenarioIndex((previous) => previous + 1);
    } else {
      setQuizStarted(true);
    }
  };

  const startQuiz = () => {
    setQuizStarted(true);
    setQuestionIndex(0);
    setAnswers({});
    setQuizFinished(false);
    setShowFacts(false);
  };

  const selectAnswer = (optionId) => {
    if (selectedAnswer !== undefined) return;
    setAnswers((previous) => ({
      ...previous,
      [questionIndex]: optionId,
    }));
  };

  const nextQuestion = () => {
    if (questionIndex === questions.length - 1) {
      setQuizFinished(true);
    } else {
      setQuestionIndex((previous) => previous + 1);
    }
  };

  const restart = () => {
    setScenarioIndex(0);
    setCompletedScenarios([]);
    setQuizStarted(false);
    setQuestionIndex(0);
    setAnswers({});
    setQuizFinished(false);
    setShowFacts(false);
    setCheckedItems({});
  };

  const toggleChecklistItem = (index) => {
    setCheckedItems((previous) => ({
      ...previous,
      [index]: !previous[index],
    }));
  };

  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <div className="consumer-game">
      <style>{`
        .consumer-game {
          --consumer-ink: #30264b;
          --consumer-purple: #6d4bc3;
          --consumer-purple-dark: #50358f;
          --consumer-lilac: #eee7ff;
          --consumer-bg: #f7f3ff;
          --consumer-line: #ded5ef;
          color: var(--consumer-ink);
          background: var(--consumer-bg);
          padding: 20px;
          border-radius: 18px;
          font-family: inherit;
        }
        .consumer-game * { box-sizing: border-box; }
        .consumer-header, .consumer-row, .consumer-scene-topline {
          display: flex; justify-content: space-between; align-items: center;
          flex-wrap: wrap; gap: 12px;
        }
        .consumer-header h2 { margin: 0; }
        .consumer-tag, .consumer-step-count, .consumer-eyebrow {
          display: inline-block; border-radius: 30px; padding: 7px 11px;
          background: #e8ddff; color: #56399a; font-size: 11px;
          font-weight: 800; letter-spacing: .4px;
        }
        .consumer-progress {
          height: 8px; border-radius: 20px; overflow: hidden;
          background: #e5def0; margin: 16px 0;
        }
        .consumer-progress > div {
          height: 100%; background: var(--consumer-purple);
          transition: width .25s ease;
        }
        .consumer-hook, .consumer-scene-card, .consumer-quiz-panel,
        .consumer-result, .consumer-facts, .consumer-checklist {
          background: white; border: 1px solid var(--consumer-line);
          border-radius: 16px; padding: 18px; margin-top: 16px;
        }
        .consumer-hook {
          background: linear-gradient(135deg, #f0eaff, #fff7e8);
          border: 2px solid #d9c9f7;
        }
        .consumer-hook h3, .consumer-scene-card h3 { margin: 8px 0; }
        .consumer-hook p, .consumer-context { line-height: 1.65; }
        .consumer-story-stage {
          position: relative; overflow: hidden; margin: 12px 0 16px;
          min-height: 245px; padding: 15px; border-radius: 17px;
          border: 1px solid #ded5ef; isolation: isolate;
          background: linear-gradient(145deg, #dff4ff 0%, #f2eaff 58%, #ffe8d7 100%);
        }
        .consumer-story-stage.parcel-stage {
          background: linear-gradient(145deg, #dff4ff 0%, #e9f7e8 55%, #fff0d8 100%);
        }
        .consumer-stage-label {
          position: relative; z-index: 2; font-size: 10px; letter-spacing: 1px;
          font-weight: 900; color: #55427e;
        }
        .consumer-stage-world {
          position: relative; height: 135px; display: flex; align-items: center;
          justify-content: center;
        }
        .consumer-stage-prop {
          position: absolute; right: 12%; bottom: 13px; font-size: 58px;
          filter: drop-shadow(0 7px 4px #5d477533);
          animation: consumer-prop-float 2.8s ease-in-out infinite;
        }
        .consumer-player {
          position: relative; width: 78px; height: 116px;
          animation: consumer-player-bob 2.2s ease-in-out infinite;
        }
        .consumer-player-hair {
          position: absolute; z-index: 2; top: 5px; left: 18px;
          width: 43px; height: 31px; border-radius: 50% 50% 35% 35%;
          background: #49304c; transform: rotate(-5deg);
        }
        .consumer-player-face {
          position: absolute; z-index: 3; top: 16px; left: 25px;
          width: 31px; height: 34px; border-radius: 45% 45% 48% 48%;
          background: #f2bd91; color: #49304c; font-size: 8px;
          text-align: center; line-height: 27px;
          box-shadow: inset 0 -4px #df9e78;
        }
        .consumer-player-body {
          position: absolute; top: 48px; left: 13px; width: 55px; height: 43px;
          border-radius: 18px 18px 10px 10px; background: #7656c8;
          border: 3px solid #fff; box-shadow: 0 4px 0 #4e368e;
        }
        .consumer-player-legs {
          position: absolute; top: 88px; left: 23px; width: 35px; height: 25px;
          border-left: 8px solid #3f426d; border-right: 8px solid #3f426d;
          border-radius: 0 0 7px 7px;
        }
        .consumer-stage-spark {
          position: absolute; left: 24%; top: 25px; color: #ffae45;
          font-size: 25px; animation: consumer-spark 1.8s ease-in-out infinite;
        }
        .consumer-player-thought {
          position: relative; z-index: 2; margin: -2px auto 8px;
          max-width: 420px; padding: 10px 13px; border-radius: 13px;
          background: white; color: #34264f; font-weight: 750;
          font-size: 13px; line-height: 1.45; box-shadow: 0 4px 14px #46336a18;
        }
        .consumer-you-tag {
          display: inline-block; margin-right: 7px; padding: 3px 7px;
          border-radius: 20px; background: #e9e0ff; color: #57399c;
          font-size: 9px; letter-spacing: .5px;
        }
        .consumer-stage-caption {
          position: relative; z-index: 2; margin: 7px 0 0;
          color: #554c68; font-size: 12px; line-height: 1.45;
        }
        @keyframes consumer-player-bob {
          0%, 100% { transform: translateY(0) rotate(-1deg); }
          50% { transform: translateY(-7px) rotate(1deg); }
        }
        @keyframes consumer-prop-float {
          0%, 100% { transform: translateY(0) rotate(-4deg); }
          50% { transform: translateY(-5px) rotate(4deg); }
        }
        @keyframes consumer-spark {
          0%, 100% { opacity: .45; transform: scale(.8) rotate(0); }
          50% { opacity: 1; transform: scale(1.2) rotate(18deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .consumer-player, .consumer-stage-prop, .consumer-stage-spark {
            animation: none;
          }
        }
        .consumer-chat {
          background: #f8f6fc; border: 1px solid #e8e1f2;
          border-radius: 13px; padding: 13px; margin: 16px 0;
        }
        .consumer-chat-heading { font-weight: 800; margin-bottom: 10px; }
        .consumer-message {
          display: flex; flex-direction: column; gap: 4px;
          padding: 10px 12px; border-radius: 11px; margin: 8px 0;
          line-height: 1.5; font-size: 14px;
        }
        .consumer-message.from-seller {
          background: white; border: 1px solid #e4dced; margin-right: 8%;
        }
        .consumer-message.system {
          background: #fff4d9; border: 1px solid #f1d48b;
          text-align: center; margin-left: 8%;
        }
        .consumer-decision { margin-top: 18px; }
        .consumer-decision h4, .consumer-remember h4 { margin: 0 0 8px; }
        .consumer-choice {
          display: flex; align-items: flex-start; gap: 10px; width: 100%;
          text-align: left; margin: 9px 0; padding: 13px;
          border: 2px solid #e5dfed; border-radius: 12px;
          background: white; color: var(--consumer-ink);
          cursor: pointer; font: inherit; line-height: 1.5;
        }
        .consumer-choice:hover:not(:disabled) {
          border-color: var(--consumer-purple); background: #faf7ff;
        }
        .consumer-choice:disabled { cursor: default; opacity: 1; }
        .consumer-choice.correct { background: #e5f7eb; border-color: #39a66b; }
        .consumer-choice.incorrect { background: #fff0ed; border-color: #df6b58; }
        .consumer-choice-letter {
          flex: 0 0 26px; height: 26px; display: grid; place-items: center;
          border-radius: 50%; background: var(--consumer-lilac);
          color: var(--consumer-purple-dark); font-weight: 800; font-size: 12px;
        }
        .consumer-btn {
          border: 0; border-radius: 10px; padding: 11px 16px;
          background: var(--consumer-purple); color: white; font-weight: 800;
          cursor: pointer; font: inherit;
        }
        .consumer-btn:hover { background: var(--consumer-purple-dark); }
        .consumer-btn.secondary {
          background: white; color: var(--consumer-purple-dark);
          border: 1px solid var(--consumer-purple);
        }
        .consumer-feedback, .consumer-remember {
          margin-top: 14px; padding: 14px; border-radius: 12px; line-height: 1.6;
        }
        .consumer-feedback.good { background: #e8f8ee; color: #185c37; }
        .consumer-feedback.caution { background: #fff4d9; color: #76520b; }
        .consumer-feedback p { margin: 7px 0 12px; }
        .consumer-remember { background: #f2edff; }
        .consumer-remember li { margin: 8px 0; line-height: 1.5; }
        .consumer-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
        .consumer-quiz-panel h3 { margin-top: 8px; }
        .consumer-quiz-option {
          width: 100%; display: block; text-align: left; margin: 8px 0;
          padding: 13px; border: 2px solid #e5dfed; border-radius: 11px;
          background: white; color: var(--consumer-ink); cursor: pointer;
          font: inherit; line-height: 1.5;
        }
        .consumer-quiz-option:disabled { cursor: default; opacity: 1; }
        .consumer-quiz-option.correct { background: #e5f7eb; border-color: #39a66b; }
        .consumer-quiz-option.wrong { background: #fff0ed; border-color: #df6b58; }
        .consumer-muted { color: #716982; font-size: 13px; }
        .consumer-result { text-align: center; padding: 25px 16px; }
        .consumer-score { font-size: 44px; font-weight: 900; color: #5d3da8; margin: 8px 0; }
        .consumer-facts { background: #fbfaff; }
        .consumer-fact, .consumer-law, .consumer-helpline {
          border: 1px solid #e7e0f0; border-radius: 11px;
          padding: 12px; margin: 9px 0; background: white; line-height: 1.55;
        }
        .consumer-fact p, .consumer-law p, .consumer-helpline p {
          margin: 5px 0 0; font-size: 14px;
        }
        .consumer-link {
          display: block; padding: 11px 13px; margin: 8px 0;
          background: #eee8ff; border-radius: 9px; color: #4e368e;
          font-weight: 800; text-decoration: none; overflow-wrap: anywhere;
        }
        .consumer-link:hover { background: #e1d6ff; }
        .consumer-checklist label {
          display: flex; align-items: flex-start; gap: 10px;
          padding: 10px 0; border-bottom: 1px solid #eee9f4; line-height: 1.5;
        }
        .consumer-checklist label:last-child { border-bottom: 0; }
        .consumer-checklist input { margin-top: 4px; accent-color: var(--consumer-purple); }
        @media (max-width: 600px) {
          .consumer-game { padding: 13px; }
          .consumer-scene-card, .consumer-quiz-panel, .consumer-result { padding: 14px; }
        }
      `}</style>

      <div className="consumer-header">
        <div>
          <h2>🛒 {consumerRights.title}</h2>
          <small>{consumerRights.topic} · Spot scams before they spot you.</small>
        </div>
        <span className="consumer-tag">
          LEVEL {String(consumerRights.number).padStart(2, "0")} · AGES 13–16
        </span>
      </div>

      {!quizStarted && (
        <>
          <div className="consumer-hook">
            <span className="consumer-eyebrow">{consumerRights.hook.label}</span>
            <h3>Would you fall for this online-shopping trap?</h3>
            <p>{consumerRights.hook.text}</p>
            <button
              type="button"
              className="consumer-btn secondary"
              onClick={() => speak(consumerRights.hook.text)}
            >
              🔊 Listen to the situation
            </button>
          </div>

          <div className="consumer-progress">
            <div
              style={{
                width: `${(completedScenarios.length / scenarios.length) * 100}%`,
              }}
            />
          </div>

          <div className="consumer-row">
            <strong>Scenario {scenarioIndex + 1} of {scenarios.length}</strong>
            <span className="consumer-muted">
              {completedScenarios.length} completed
            </span>
          </div>

          <ConsumerScenarioScene
            key={scenarios[scenarioIndex].id}
            scenario={scenarios[scenarioIndex]}
            onComplete={finishScenario}
          />
        </>
      )}

      {quizStarted && (
        <div className="consumer-quiz-panel">
          {!quizFinished ? (
            <>
              <div className="consumer-row">
                <h3>🧠 {consumerRights.quiz.title}</h3>
                <strong>{questionIndex + 1} / {questions.length}</strong>
              </div>
              <div className="consumer-progress">
                <div
                  style={{
                    width: `${((questionIndex + 1) / questions.length) * 100}%`,
                  }}
                />
              </div>
              <p className="consumer-muted">
                CURRENT SCORE: {score} / {maxScore} XP
              </p>
              <h3>{currentQuestion.prompt}</h3>
              <button
                type="button"
                className="consumer-btn secondary"
                onClick={() => speak(currentQuestion.prompt)}
              >
                🔊 Read question
              </button>

              <div style={{ marginTop: 14 }}>
                {currentQuestion.options.map((option) => {
                  const isCorrect = option.id === currentQuestion.correctOptionId;
                  const isSelected = option.id === selectedAnswer;
                  let className = "consumer-quiz-option";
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
                  className={`consumer-feedback ${
                    selectedAnswer === currentQuestion.correctOptionId
                      ? "good"
                      : "caution"
                  }`}
                >
                  <strong>
                    {selectedAnswer === currentQuestion.correctOptionId
                      ? `✅ Correct! +${currentQuestion.xp} XP`
                      : "❌ Not quite. Learn from this one!"}
                  </strong>
                  <p>{currentQuestion.explanation}</p>
                  <button type="button" className="consumer-btn" onClick={nextQuestion}>
                    {questionIndex === questions.length - 1
                      ? "See my final score 🏆"
                      : "Next question →"}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="consumer-result">
              <div style={{ fontSize: 54 }}>🏆</div>
              <h2>Challenge completed!</h2>
              <div className="consumer-score">
                {score}<span style={{ fontSize: 19 }}> / {maxScore} XP</span>
              </div>
              <h3>{performance}</h3>
              <p>
                You answered{" "}
                {questions.filter(
                  (question, index) =>
                    answers[index] === question.correctOptionId
                ).length}{" "}
                out of {questions.length} questions correctly.
              </p>
              <p>
                Remember: pause before paying, verify sellers and links, protect
                your UPI PIN and speak up when a seller violates your rights.
              </p>

              <div className="consumer-actions" style={{ justifyContent: "center" }}>
                <button type="button" className="consumer-btn" onClick={restart}>
                  🔄 Play again
                </button>
                <button
                  type="button"
                  className="consumer-btn secondary"
                  onClick={() => setShowFacts((previous) => !previous)}
                >
                  📚 {showFacts ? "Hide facts & resources" : "Know more facts"}
                </button>
              </div>

              {showFacts && (
                <div className="consumer-facts" style={{ textAlign: "left" }}>
                  <h3>📚 {learn.heading}</h3>
                  <p>{learn.intro}</p>

                  <h3>Consumer facts</h3>
                  {learn.cards.map((card) => (
                    <div className="consumer-fact" key={card.id}>
                      <strong>{card.emoji} {card.title}</strong>
                      <p>{card.text}</p>
                    </div>
                  ))}

                  <h3>⚖️ {learn.laws.title}</h3>
                  {learn.laws.rows.map((law) => (
                    <div className="consumer-law" key={law.law}>
                      <strong>{law.law}</strong>
                      <p>{law.plain}</p>
                    </div>
                  ))}

                  <h3>✨ {learn.bonus.title}</h3>
                  {learn.bonus.items.map((item) => (
                    <div className="consumer-fact" key={item.id}>
                      <strong>{item.emoji} {item.title}</strong>
                      <p>{item.text}</p>
                    </div>
                  ))}

                  <h3>☎️ Important helplines</h3>
                  {learn.helplines.map((line) => (
                    <div className="consumer-helpline" key={line.value}>
                      <strong>{line.label}: {line.value}</strong>
                      <p>{line.note}</p>
                    </div>
                  ))}

                  <h3>🌐 Official websites</h3>
                  {learn.links.map((link) => (
                    <a
                      className="consumer-link"
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={link.note}
                    >
                      🔗 {link.label} ↗
                      <div style={{ fontSize: 12, fontWeight: 500, marginTop: 3 }}>
                        {link.note}
                      </div>
                    </a>
                  ))}

                  <p className="consumer-muted">{learn.disclaimer}</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {quizFinished && (
        <div className="consumer-checklist">
          <div className="consumer-row">
            <h3>✅ {consumerRights.action.title}</h3>
            <strong>{checkedCount}/{consumerRights.action.items.length}</strong>
          </div>
          <p>{consumerRights.action.intro}</p>
          <div className="consumer-progress">
            <div
              style={{
                width: `${(checkedCount / consumerRights.action.items.length) * 100}%`,
              }}
            />
          </div>
          {consumerRights.action.items.map((item, index) => (
            <label key={index}>
              <input
                type="checkbox"
                checked={Boolean(checkedItems[index])}
                onChange={() => toggleChecklistItem(index)}
              />
              <span style={{ textDecoration: checkedItems[index] ? "line-through" : "none" }}>
                {item}
              </span>
            </label>
          ))}
          <div className="consumer-fact" style={{ marginTop: 16 }}>
            <strong>{consumerRights.credential.emoji} Badge unlocked: {consumerRights.credential.name}</strong>
            <p>{consumerRights.credential.text}</p>
          </div>
          <div className="consumer-actions">
            <button type="button" className="consumer-btn" onClick={restart}>
              🔄 Play again
            </button>
            <button
              type="button"
              className="consumer-btn secondary"
              onClick={() => setShowFacts((previous) => !previous)}
            >
              📚 {showFacts ? "Hide facts" : "Review facts & official links"}
            </button>
          </div>
          {showFacts && (
            <div className="consumer-facts">
              <h3>Official resources</h3>
              {learn.links.map((link) => (
                <a
                  className="consumer-link"
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🔗 {link.label} ↗
                  <div style={{ fontSize: 12, fontWeight: 500 }}>{link.note}</div>
                </a>
              ))}
              <p className="consumer-muted">{learn.disclaimer}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
