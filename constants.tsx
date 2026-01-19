
import { Subject, Exam, Question } from './types';

const QUESTION_BANK: Record<Subject, Partial<Question>[]> = {
  [Subject.QUANTITATIVE_APTITUDE]: [
    { text: "A can finish a work in 18 days and B can do the same work in half the time taken by A. Working together, what part of the work they can finish in a day?", options: ["1/6", "1/9", "2/5", "2/7"], correctAnswer: 0, topic: "Time & Work", explanation: "A's 1 day = 1/18. B's 1 day = 1/9. Total = 1/18 + 2/18 = 3/18 = 1/6." },
    { text: "The ratio of speeds of two trains is 7:8. If the second train runs 400 km in 4 hours, then the speed of the first train is:", options: ["70 km/h", "75 km/h", "84 km/h", "87.5 km/h"], correctAnswer: 3, topic: "Speed & Distance" },
    { text: "A sum of money at CI amounts to thrice itself in 3 years. In how many years will it be 9 times itself?", options: ["9 years", "6 years", "12 years", "15 years"], correctAnswer: 1, topic: "Compound Interest" },
    { text: "The average of 20 numbers is zero. Of them, at the most, how many may be greater than zero?", options: ["0", "1", "10", "19"], correctAnswer: 3, topic: "Average" },
    { text: "LCM of 5, 6, 7 and 8 is 840. What is the least number which when divided by these leaves remainder 3, but is divisible by 9?", options: ["1677", "1683", "2523", "3363"], correctAnswer: 1, topic: "Number System" },
    { text: "If 15% of 40 is greater than 25% of a number by 2, then the number is:", options: ["12", "16", "24", "32"], correctAnswer: 1, topic: "Percentage" },
    { text: "A shopkeeper cheats 10% buying and 10% selling. Total gain?", options: ["20%", "21%", "22%", "25%"], correctAnswer: 1, topic: "Profit & Loss" },
    { text: "Pipes A and B fill in 20 and 30 mins. Together?", options: ["10m", "12m", "15m", "25m"], correctAnswer: 1, topic: "Pipes & Cisterns" },
    { text: "Missing: 1, 4, 9, 16, 25, ?", options: ["30", "36", "40", "49"], correctAnswer: 1, topic: "Series" },
    { text: "Boat 8km/h with stream, 2km/h against. Still water speed?", options: ["2", "3", "4", "5"], correctAnswer: 3, topic: "Boats & Streams" },
    { text: "Area 460. Length 15% more than breadth. Breadth?", options: ["15", "20", "25", "30"], correctAnswer: 1, topic: "Mensuration" },
    { text: "Difference between CI and SI for 2 years at 10% is Rs 1. Sum?", options: ["80", "90", "100", "110"], correctAnswer: 2, topic: "CI & SI" },
    { text: "In a mixture of 60L, the ratio of milk and water is 2:1. If this ratio is to be 1:2, then the quantity of water to be further added is:", options: ["20L", "30L", "40L", "60L"], correctAnswer: 3, topic: "Ratio & Proportion" },
    { text: "A train 240 m long passes a pole in 24 seconds. How long will it take to pass a platform 650 m long?", options: ["65s", "89s", "100s", "150s"], correctAnswer: 1, topic: "Time & Distance" },
    { text: "A man buys a cycle for Rs. 1400 and sells it at a loss of 15%. What is the selling price of the cycle?", options: ["Rs. 1090", "Rs. 1160", "Rs. 1190", "Rs. 1202"], correctAnswer: 2, topic: "Profit & Loss" },
    { text: "The difference between a number and its three-fifth is 50. What is the number?", options: ["75", "100", "125", "150"], correctAnswer: 2, topic: "Simplification" },
    { text: "Simple interest on a certain sum is 16/25 of the sum. If rate percent and time are equal, then rate is:", options: ["6%", "8%", "10%", "12%"], correctAnswer: 1, topic: "Simple Interest" },
    { text: "If log 27 = 1.431, then the value of log 9 is:", options: ["0.934", "0.945", "0.954", "0.958"], correctAnswer: 2, topic: "Logarithms" },
    // Fix: Removed duplicate 'options' property
    { text: "What decimal of an hour is a second?", options: [".00027", ".00026", ".00025", ".00024"], correctAnswer: 0, topic: "Decimals" },
    { text: "The smallest prime number is:", options: ["0", "1", "2", "3"], correctAnswer: 2, topic: "Number System" }
  ],
  [Subject.REASONING_ABILITY]: [
    { text: "Statements: All bags are pockets. All pockets are pouches. Conclusions: I. All bags are pouches. II. Some pouches are bags.", options: ["Only I follows", "Only II follows", "Either I or II", "Both I and II"], correctAnswer: 3, topic: "Syllogism" },
    { text: "Man in photo: 'I have no siblings, but that man's father is my father's son.' Who?", options: ["Father", "Son", "Nephew", "Self"], correctAnswer: 1, topic: "Blood Relations" },
    { text: "If 'PEN' is 35, what is 'PAGE' (P=16, A=1, G=7, E=5)?", options: ["28", "29", "30", "31"], correctAnswer: 1, topic: "Coding" },
    { text: "A is 10th from left, B is 9th from right. Interchange: A is 15th from left. Total?", options: ["23", "27", "28", "31"], correctAnswer: 0, topic: "Ranking" },
    { text: "Odd one out:", options: ["Jan", "May", "July", "Nov"], correctAnswer: 3, topic: "Classification" },
    { text: "North 30m, Left 40m. Distance from start?", options: ["50m", "70m", "10m", "40m"], correctAnswer: 0, topic: "Direction" },
    { text: "1st Jan 2024 was Mon. 1st Jan 2025?", options: ["Tue", "Wed", "Thu", "Fri"], correctAnswer: 1, topic: "Calendar" },
    { text: "A, C, F, J, ?", options: ["L", "M", "N", "O"], correctAnswer: 3, topic: "Series" },
    { text: "Doctors are fools. Fools are rich. Doctors are rich?", options: ["Yes", "No", "Maybe", "None"], correctAnswer: 1, topic: "Syllogism" },
    { text: "3:00 clock. Minute hand NE. Hour hand?", options: ["SE", "SW", "NW", "NE"], correctAnswer: 0, topic: "Direction" },
    { text: "4, 18, ?, 100, 180 (n^3 - n^2)", options: ["32", "36", "48", "64"], correctAnswer: 2, topic: "Series" },
    { text: "If '+' means 'x', '-' means '+', 'x' means '/' and '/' means '-', then 6 + 7 x 3 - 8 / 20 = ?", options: ["-3", "7", "2", "1"], correctAnswer: 2, topic: "Mathematical Ops" },
    { text: "How many meaningful English words can be formed with the letters ADER using each letter only once?", options: ["None", "One", "Two", "Three"], correctAnswer: 3, topic: "Word Formation", explanation: "DEAR, DARE, READ." },
    { text: "In a code, LONDON is written as MPOEPO. How is DELHI written?", options: ["EFMIJ", "EFMIK", "EFMJK", "EFMHL"], correctAnswer: 0, topic: "Coding-Decoding" },
    { text: "If South-East becomes North, North-East becomes West and so on. What will West become?", options: ["North-East", "North-West", "South-East", "South-West"], correctAnswer: 2, topic: "Direction Sense" },
    { text: "Arrange in logical order: 1. Gold 2. Iron 3. Sand 4. Platinum 5. Diamond", options: ["3, 2, 1, 5, 4", "2, 4, 3, 5, 1", "3, 2, 1, 4, 5", "3, 2, 5, 1, 4"], correctAnswer: 0, topic: "Logical Order" },
    { text: "If 1st October is Sunday, then 1st November will be:", options: ["Monday", "Tuesday", "Wednesday", "Thursday"], correctAnswer: 2, topic: "Calendar" },
    { text: "Which of the following does not belong: 3, 5, 11, 14, 17, 21?", options: ["21", "17", "14", "3"], correctAnswer: 2, topic: "Number Series" },
    { text: "Pointing to K, M says, 'He is the son of the only son of my grandfather.' How is M related to K?", options: ["Brother", "Uncle", "Cousin", "Father"], correctAnswer: 0, topic: "Blood Relation" },
    { text: "Statements: Some actors are singers. All singers are dancers. Conclusions: I. Some actors are dancers. II. No singer is an actor.", options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"], correctAnswer: 0, topic: "Syllogism" }
  ],
  [Subject.ENGLISH_LANGUAGE]: [
    { text: "Synonym of 'Frugal':", options: ["Miserly", "Extravagant", "Economical", "Generous"], correctAnswer: 2, topic: "Vocabulary" },
    // Fix: Removed duplicate 'options' property
    { text: "Correct: He said, 'I am busy.'", options: ["He said, 'I am busy.'", "He said 'I am busy'.", "He said, I am busy.", "He said 'I am busy'!"], correctAnswer: 0, topic: "Grammar" },
    // Fix: Removed duplicate 'options' property
    { text: "Error: Neither of the / two brothers / are / going.", options: ["Neither of the", "two brothers", "are", "going"], correctAnswer: 2, topic: "Grammar" },
    { text: "Fill: He is ___ honor to his country.", options: ["a", "an", "the", "none"], correctAnswer: 1, topic: "Articles" },
    { text: "Antonym of 'Vigilant':", options: ["Alert", "Careless", "Watchful", "Cautious"], correctAnswer: 1, topic: "Vocabulary" },
    { text: "Idiom: Burn the candle at both ends", options: ["Rich", "Work hard", "Wasteful", "Double life"], correctAnswer: 1, topic: "Idioms" },
    { text: "Mankind hater:", options: ["Misanthrope", "Philanthropist", "Misogynist", "Optimist"], correctAnswer: 0, topic: "Vocabulary" },
    { text: "Tense: I have been studying.", options: ["Pres Perf", "Pres Perf Cont", "Past Perf", "Simple Pres"], correctAnswer: 1, topic: "Tenses" },
    { text: "Spelling:", options: ["Accommodation", "Acomodation", "Accomodation", "Acommodation"], correctAnswer: 0, topic: "Spelling" },
    { text: "Passive: Cat killed mouse.", options: ["Mouse was killed", "Mouse killed", "Mouse is killed", "Mouse being killed"], correctAnswer: 0, topic: "Voice" },
    { text: "Select the correctly spelt word:", options: ["Ocurrence", "Occurrence", "Occurence", "Occurance"], correctAnswer: 1, topic: "Spelling" },
    { text: "He is too ___ to be deceived easily.", options: ["strong", "modern", "intelligent", "kind"], correctAnswer: 2, topic: "Fillers" },
    { text: "Choose the word which is most opposite in meaning to 'ENORMOUS':", options: ["Soft", "Average", "Tiny", "Weak"], correctAnswer: 2, topic: "Antonyms" },
    { text: "A person who believes in the existence of God:", options: ["Atheist", "Theist", "Agnostic", "Fanatic"], correctAnswer: 1, topic: "One Word" },
    { text: "She has been crying ___ morning.", options: ["from", "since", "for", "till"], correctAnswer: 1, topic: "Prepositions" },
    { text: "Change the speech: He said, 'I am unwell.'", options: ["He said that he is unwell", "He said that he was unwell", "He says that he is unwell", "He said he unwell"], correctAnswer: 1, topic: "Narration" },
    { text: "Choose the synonym for 'ABANDON':", options: ["Keep", "Forsake", "Acquire", "Support"], correctAnswer: 1, topic: "Synonyms" },
    { text: "The study of ancient societies:", options: ["History", "Anthropology", "Archaeology", "Ethnology"], correctAnswer: 2, topic: "One Word" },
    { text: "Find the error: Unless you / do not work / hard, you / will fail.", options: ["Unless you", "do not work", "hard, you", "will fail"], correctAnswer: 1, topic: "Grammar" },
    { text: "Idiom: To kick the bucket", options: ["To be angry", "To die", "To get hurt", "To celebrate"], correctAnswer: 1, topic: "Idioms" }
  ],
  [Subject.GENERAL_AWARENESS]: [
    { text: "Governor of RBI?", options: ["Shaktikanta Das", "Urjit Patel", "Rajan", "Sitharaman"], correctAnswer: 0, topic: "Banking" },
    { text: "UNESCO HQ?", options: ["NY", "Geneva", "Paris", "London"], correctAnswer: 2, topic: "Static" },
    { text: "Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correctAnswer: 1, topic: "Science" },
    { text: "Capital Market refers to?", options: ["Short", "Long", "Forex", "Agri"], correctAnswer: 1, topic: "Economy" },
    { text: "Rights taken from?", options: ["UK", "USA", "USSR", "Canada"], correctAnswer: 1, topic: "Polity" },
    { text: "First woman Olympic medal?", options: ["Saina", "Sindhu", "Karnam", "Mary"], correctAnswer: 2, topic: "Sports" },
    { text: "Lender of last resort?", options: ["SBI", "RBI", "PNB", "HDFC"], correctAnswer: 1, topic: "Banking" },
    { text: "Vande Mataram novel?", options: ["Gitanjali", "Anandamath", "Discovery", "Durgesh"], correctAnswer: 1, topic: "History" },
    { text: "Currency of Japan?", options: ["Yuan", "Yen", "Won", "Baht"], correctAnswer: 1, topic: "Static" },
    { text: "Adam Smith wrote?", options: ["Keynes", "Wealth of Nations", "Marx", "Sen"], correctAnswer: 1, topic: "Economy" },
    { text: "DPT protects?", options: ["Diph, Polio, Tet", "Diph, Pert, Tet", "Diph, Polio, Typ", "None"], correctAnswer: 1, topic: "Science" },
    { text: "Who was the first President of Independent India?", options: ["Rajendra Prasad", "Nehru", "Radhakrishnan", "Ambedkar"], correctAnswer: 0, topic: "History" },
    { text: "The largest producer of gold in the world is:", options: ["China", "Australia", "Russia", "USA"], correctAnswer: 0, topic: "Geography" },
    { text: "The concept of 'Carbon Credit' originated from:", options: ["Earth Summit", "Kyoto Protocol", "Montreal Protocol", "G-7 Summit"], correctAnswer: 1, topic: "Environment" },
    { text: "National Science Day is celebrated on:", options: ["Feb 24", "Feb 28", "Mar 15", "Jan 12"], correctAnswer: 1, topic: "Dates" },
    { text: "Bihu is a popular dance of which state?", options: ["Bihar", "Assam", "Odisha", "Jharkhand"], correctAnswer: 1, topic: "Culture" },
    { text: "What is the full form of 'UPI' in banking?", options: ["Universal Payment Interface", "United Provider Interface", "Unified Payments Interface", "Unique Payment Index"], correctAnswer: 2, topic: "Banking" },
    { text: "Which gas is most abundant in Earth's atmosphere?", options: ["Oxygen", "Hydrogen", "Nitrogen", "Carbon Dioxide"], correctAnswer: 2, topic: "Science" },
    { text: "Who won the ICC Men's T20 World Cup 2024?", options: ["South Africa", "India", "Australia", "England"], correctAnswer: 1, topic: "Sports" },
    { text: "The 'Yellow Revolution' is associated with:", options: ["Poultry", "Oilseeds", "Gold", "Sunflower"], correctAnswer: 1, topic: "Economy" }
  ],
  [Subject.COMPUTER_KNOWLEDGE]: [
    { text: "RAM full form?", options: ["Read Access", "Random Access", "Read Any", "Randomly"], correctAnswer: 1, topic: "Basics" },
    { text: "OS example?", options: ["Chrome", "Windows 11", "Office 365", "Oracle"], correctAnswer: 1, topic: "OS" },
    { text: "1 TB = ?", options: ["1024 GB", "1000 GB", "1024 MB", "1024 KB"], correctAnswer: 0, topic: "Storage" },
    { text: "Father of Computers?", options: ["Alan", "Charles", "Bill", "Steve"], correctAnswer: 1, topic: "Basics" },
    { text: "Undo shortcut?", options: ["Ctrl+C", "Ctrl+V", "Ctrl+Z", "Ctrl+X"], correctAnswer: 2, topic: "Shortcuts" }
  ],
  [Subject.CURRENT_AFFAIRS]: []
};

const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const EXAMS: Exam[] = [
  {
    id: 'sbi-po-pre',
    category: 'Banking',
    series: 'SBI PO',
    name: 'SBI PO Prelims',
    phase: 'Prelims',
    durationMinutes: 30,
    totalQuestions: 30,
    subjects: [Subject.QUANTITATIVE_APTITUDE, Subject.REASONING_ABILITY, Subject.ENGLISH_LANGUAGE],
    syllabus: []
  },
  {
    id: 'ibps-clerk-pre',
    category: 'Banking',
    series: 'IBPS Clerk',
    name: 'IBPS Clerk Prelims',
    phase: 'Prelims',
    durationMinutes: 30,
    totalQuestions: 30,
    subjects: [Subject.QUANTITATIVE_APTITUDE, Subject.REASONING_ABILITY, Subject.ENGLISH_LANGUAGE],
    syllabus: []
  },
  {
    id: 'ssc-cgl-t1',
    category: 'SSC',
    series: 'SSC CGL',
    name: 'SSC CGL Tier-I',
    phase: 'Tier-I',
    durationMinutes: 30,
    totalQuestions: 30,
    subjects: [Subject.QUANTITATIVE_APTITUDE, Subject.REASONING_ABILITY, Subject.ENGLISH_LANGUAGE, Subject.GENERAL_AWARENESS],
    syllabus: []
  }
];

export const generateMockQuestions = (exam: Exam, seenIds: string[] = []): Question[] => {
  const finalQuestions: Question[] = [];
  const subjectsInExam = exam.subjects;
  const countPerSubject = Math.floor(exam.totalQuestions / subjectsInExam.length);
  const remainder = exam.totalQuestions % subjectsInExam.length;
  
  subjectsInExam.forEach((subject, idx) => {
    const pool = QUESTION_BANK[subject] || [];
    const targetCount = countPerSubject + (idx < remainder ? 1 : 0);
    
    // 1. Separate unseen and seen
    const unseenPool = pool.filter(q => !seenIds.includes(`${exam.id}-${subject}-${pool.indexOf(q)}`));
    const seenPool = pool.filter(q => seenIds.includes(`${exam.id}-${subject}-${pool.indexOf(q)}`));
    
    // 2. Shuffle both
    const shuffledUnseen = shuffleArray(unseenPool);
    const shuffledSeen = shuffleArray(seenPool);
    
    // 3. Pick from unseen first
    const selection = shuffledUnseen.slice(0, targetCount);
    
    // 4. If not enough unseen, fill from seen
    if (selection.length < targetCount) {
      const extraNeeded = targetCount - selection.length;
      selection.push(...shuffledSeen.slice(0, extraNeeded));
    }
    
    selection.forEach((template, i) => {
      finalQuestions.push({
        id: `${exam.id}-${subject}-${pool.indexOf(template)}`, // Stable ID based on pool index
        text: template.text!,
        options: template.options!,
        correctAnswer: template.correctAnswer!,
        subject: subject,
        topic: template.topic!,
        difficulty: 'Medium',
        explanation: template.explanation || "Review the core concepts of this topic."
      });
    });
  });

  return shuffleArray(finalQuestions);
};
