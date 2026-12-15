import AdolescentLabourScene from "./AdolescentLabourScene.jsx";

const questions = [
  {
    scenario:
      "MISSION 01: THE DANGEROUS OFFER 🏭\n\nRohan is 15. A factory owner offers him a weekend job operating a heavy cutting machine. The salary is attractive, but the machine has exposed moving parts.",
    prompt: "What should Rohan do?",
    options: [
      { id: "a", text: "Accept because it is only a weekend job." },
      { id: "b", text: "Ask for more salary before accepting." },
      { id: "c", text: "Refuse the hazardous work and discuss it with a trusted adult." },
      { id: "d", text: "Operate the machine only when nobody is watching." }
    ],
    answer: "c",
    explanation:
      "Correct! Adolescents aged 14–18 are prohibited from working in hazardous occupations and processes under Indian law. Safety comes before salary."
  },
  {
    scenario:
      "MISSION 02: YOUR FRIEND NEEDS HELP 📚\n\nYour 13-year-old friend tells you that he has started working at a garage after school to earn money. He is missing homework and feels exhausted.",
    prompt: "What would be the most responsible action?",
    options: [
      { id: "a", text: "Encourage him because earning money is always good." },
      { id: "b", text: "Ignore it because it is his personal decision." },
      { id: "c", text: "Talk to a trusted adult and help him understand his rights and educational options." },
      { id: "d", text: "Ask him to work longer hours." }
    ],
    answer: "c",
    explanation:
      "Correct! Employment of children below 14 is generally prohibited in India, subject to limited legal exceptions. A trusted adult can help protect the child's rights and education."
  },
  {
    scenario:
      "MISSION 03: THE EDUCATION DILEMMA 🎓\n\nMeera is 16. She receives a job offer at a bookstore. The employer tells her that she must skip school regularly to complete her work shifts.",
    prompt: "What should Meera consider before making a decision?",
    options: [
      { id: "a", text: "Leave school because earning money is more important." },
      { id: "b", text: "Check the work conditions and legal requirements, and protect her education." },
      { id: "c", text: "Skip classes whenever the employer asks." },
      { id: "d", text: "Accept without asking any questions." }
    ],
    answer: "b",
    explanation:
      "Correct! Adolescents need protection from exploitative work conditions. Work must comply with applicable legal restrictions, and education should not be sacrificed."
  },
  {
    scenario:
      "MISSION 04: THE CHEMICAL WARNING ☣️\n\nA 17-year-old is offered a job handling industrial chemicals. The employer says that gloves are enough and no special training is needed.",
    prompt: "What is the safest response?",
    options: [
      { id: "a", text: "Accept because gloves solve every safety problem." },
      { id: "b", text: "Handle the chemicals carefully without asking questions." },
      { id: "c", text: "Avoid the hazardous work and seek help from a trusted adult or appropriate authority." },
      { id: "d", text: "Ask another teenager to do the work instead." }
    ],
    answer: "c",
    explanation:
      "Correct! Adolescents cannot be employed in hazardous occupations and processes. Protective equipment does not make prohibited hazardous work legal."
  },
  {
    scenario:
      "MISSION 05: A SUSPICIOUS JOB OFFER 📱\n\nAn employer offers your 15-year-old classmate a job but asks him to hide his real age and provide false documents.",
    prompt: "What should your classmate do?",
    options: [
      { id: "a", text: "Provide false documents to get the job." },
      { id: "b", text: "Ask friends to help hide his age." },
      { id: "c", text: "Reject the request, avoid the suspicious offer and inform a trusted adult." },
      { id: "d", text: "Accept because the employer promised a high salary." }
    ],
    answer: "c",
    explanation:
      "Correct! Never hide your age or provide false information to obtain employment. Seek help from a trusted adult if an employer pressures you."
  },
  {
    scenario:
      "MISSION 06: SPEAK UP! 🚨\n\nDuring a visit to a workplace, you notice a young worker near dangerous machinery without proper protection. Other workers tell you to mind your own business.",
    prompt: "What is the best way to respond?",
    options: [
      { id: "a", text: "Ignore the situation and walk away." },
      { id: "b", text: "Record a video and share it for entertainment." },
      { id: "c", text: "Approach the dangerous machinery yourself." },
      { id: "d", text: "Inform a trusted adult or appropriate authority so the danger can be addressed." }
    ],
    answer: "d",
    explanation:
      "Correct! Speaking up can prevent injuries and protect vulnerable workers. Never put yourself in danger while trying to help."
  }
];

const adolescentLabour = {
  standaloneScene: true,
  scene: AdolescentLabourScene,
};

export default adolescentLabour;
