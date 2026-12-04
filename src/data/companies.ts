// Company-wise preparation data.
// To add a company: add its tag to `CompanyTag`, then copy one object in
// `companies` and give it a new lowercase `slug` (used in the URL /companies/<slug>).
// Package ranges must stay approximate and labelled as such.

import type { DsaPattern } from "./dsa";

export type CompanyTag = "TCS" | "Infosys" | "Wipro" | "Accenture" | "Capgemini" | "Cognizant" | "Amazon";

export const companyTags: CompanyTag[] = ["TCS", "Infosys", "Wipro", "Accenture", "Capgemini", "Cognizant", "Amazon"];

export type CompanyType = "Service-Based" | "Product-Based";

export interface Company {
  slug: string;
  tag: CompanyTag;
  name: string;
  /** Short line shown on cards */
  cardLine: string;
  type: CompanyType;
  /** Brand-ish colour for the monogram tile (not a logo) */
  color: string;
  /** Official careers page */
  careersUrl: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  roles: { name: string; note: string }[];
  rounds: { name: string; detail: string }[];
  focus: {
    dsaPatterns: DsaPattern[];
    aptitude: string[];
    coreCS: string[];
  };
  tips: string[];
  /** Approximate fresher CTC seen in past campus seasons. Awareness only. */
  packages: { role: string; range: string }[];
  /** Optional link to a deeper standalone guide (avoids duplicating its content here). */
  mainGuide?: { href: string; title: string; text: string; label: string };
  /** Optional extra section, e.g. a technical skill-cluster table. */
  extra?: { title: string; intro?: string; rows: { name: string; detail: string }[] };
}

export const companies: Company[] = [
  {
    slug: "tcs",
    tag: "TCS",
    name: "TCS",
    cardLine: "One NQT score decides Ninja, Digital or Prime. Aptitude speed matters most.",
    type: "Service-Based",
    color: "#1d4fd8",
    careersUrl: "https://www.tcs.com/careers",
    seoTitle: "TCS Placement Guide: Ninja, Digital and Prime | PlaceNivo",
    seoDescription:
      "TCS placement guide for freshers: how Ninja, Digital and Prime roles differ, what the technical, managerial and HR interviews ask, and approximate packages.",
    intro:
      "TCS hires most freshers through the TCS NQT (National Qualifier Test). Your NQT score decides whether you are considered for a Ninja, Digital or Prime interview. This page covers the roles, the interview rounds and what to expect after the test.",
    mainGuide: {
      href: "/tcs-nqt-preparation",
      title: "Preparing for the NQT itself?",
      text: "The full TCS NQT guide has the section-wise pattern, the syllabus, a 30-day plan, shortcuts and common mistakes.",
      label: "Open the TCS NQT guide",
    },
    roles: [
      { name: "Ninja", note: "Entry-level role. A good Foundation section score is enough." },
      { name: "Digital", note: "Needs a strong Advanced section and coding. The interview is more technical." },
      { name: "Prime", note: "The highest band. Needs strong coding and advanced aptitude." },
    ],
    rounds: [
      { name: "TCS NQT (online test)", detail: "A Foundation part (aptitude, verbal, reasoning) and an Advanced part (harder aptitude and coding). Your score here shortlists you for a Ninja, Digital or Prime interview. See the TCS NQT guide for the full pattern." },
      { name: "Technical Interview", detail: "Basics of one language, OOPs, DBMS/SQL, your resume projects and sometimes a short coding question. Digital and Prime interviews go deeper into DSA and your project's design." },
      { name: "Managerial Round", detail: "How you handle situations: a tight deadline, a disagreement in a team, learning a new technology quickly. Answer with a real example and what you did." },
      { name: "HR Round", detail: "Relocation, night shifts, documents and 'Tell me about yourself'. The technical, managerial and HR rounds often happen in one sitting on the same day." },
    ],
    focus: {
      dsaPatterns: ["Arrays", "Strings", "Two Pointers", "Linked List", "Binary Search"],
      aptitude: ["Number System", "Percentages", "Time and Work", "Time, Speed and Distance", "Series", "Reading Comprehension"],
      coreCS: ["The 4 pillars of OOPs", "DBMS basics and SQL queries", "Fundamentals of one language (C/C++/Java/Python)"],
    },
    tips: [
      "Prepare a 1-minute 'Tell me about yourself' that ends with your best project. Most TCS interviews start here.",
      "Be ready to write a short program on paper: reverse a string, check a palindrome, find the second largest number.",
      "Revise the 4 OOPs pillars with one real example each, and 5-6 SQL queries (JOIN, GROUP BY, second highest salary).",
      "For Digital and Prime, expect questions on the time complexity of your NQT coding approach and on your project's design.",
      "Keep all documents ready (mark sheets, ID, NQT registration). Missing documents delay the offer.",
    ],
    packages: [
      { role: "Ninja", range: "about 3.4 - 3.6 LPA" },
      { role: "Digital", range: "about 7 LPA" },
      { role: "Prime", range: "about 9 - 11.5 LPA" },
    ],
  },
  {
    slug: "infosys",
    tag: "Infosys",
    name: "Infosys",
    cardLine: "From System Engineer to Specialist Programmer. Pseudocode and puzzles are key.",
    type: "Service-Based",
    color: "#0e7490",
    careersUrl: "https://www.infosys.com/careers/",
    seoTitle: "Infosys Placement Prep: Test Pattern and Tips | PlaceNivo",
    seoDescription:
      "Infosys placement preparation for freshers: SE, DSE and Specialist Programmer roles, online test pattern, pseudocode, puzzles, DBMS and interview tips.",
    intro:
      "The Infosys online test mixes reasoning, maths, verbal ability and pseudocode. Higher roles (DSE, Specialist Programmer) have a separate coding test where the DSA level goes up.",
    roles: [
      { name: "System Engineer (SE)", note: "The most common fresher role." },
      { name: "Digital Specialist Engineer (DSE)", note: "Offered on a good coding round." },
      { name: "Specialist Programmer (SP)", note: "Strong DSA: medium to hard coding." },
    ],
    rounds: [
      { name: "Online Test", detail: "Logical reasoning, mathematical ability, verbal ability, pseudocode and puzzle-type questions. There may be negative marking, so read the instructions." },
      { name: "Coding Test (DSE / SP)", detail: "Usually 3 coding problems from easy to hard. Arrays, strings, greedy, DP and graphs can appear." },
      { name: "Technical + HR Interview", detail: "Projects, OOPs, DBMS/SQL, one language and HR basics. Often combined into a single interview." },
    ],
    focus: {
      dsaPatterns: ["Arrays", "Strings", "Hashing", "Dynamic Programming", "Graphs"],
      aptitude: ["Pseudocode output", "Puzzles", "Seating Arrangement", "Data Sufficiency", "Reading Comprehension", "Probability"],
      coreCS: ["DBMS and SQL MCQs", "OOPs", "Basic OS concepts"],
    },
    tips: [
      "Solve pseudocode questions by dry-running them. Write each loop step's values on paper.",
      "Do 2-3 puzzle and seating sets daily. These take the most time in the test.",
      "Practise basic SQL queries by hand (JOIN, GROUP BY, second highest salary).",
      "If you are targeting SP, solve medium DP and graph problems.",
    ],
    packages: [
      { role: "System Engineer", range: "about 3.6 LPA" },
      { role: "Digital Specialist Engineer", range: "about 6.25 LPA" },
      { role: "Specialist Programmer", range: "about 9.5 LPA (higher at upper levels)" },
    ],
  },
  {
    slug: "wipro",
    tag: "Wipro",
    name: "Wipro",
    cardLine: "Elite National Talent Hunt: aptitude, essay and coding. Don't ignore the essay.",
    type: "Service-Based",
    color: "#7c3aed",
    careersUrl: "https://careers.wipro.com/",
    seoTitle: "Wipro Elite NTH Prep: Pattern, Essay, Coding | PlaceNivo",
    seoDescription:
      "Wipro Elite NTH preparation guide: online assessment pattern, essay writing tips, two coding questions and technical and HR interview advice for freshers.",
    intro:
      "Wipro hires most freshers through the Elite National Talent Hunt (NTH). Along with aptitude there is a written essay and a coding section. Many students ignore the essay, and that mistake costs them.",
    roles: [
      { name: "Project Engineer (Elite)", note: "The standard fresher role." },
      { name: "Turbo / higher band", note: "Some seasons have a separate track for strong performers." },
    ],
    rounds: [
      { name: "Online Assessment", detail: "Aptitude (logical, quant, verbal), written communication (essay) and coding (usually 2 problems)." },
      { name: "Technical Interview", detail: "Projects, one language, OOPs, DBMS and basic coding logic." },
      { name: "HR Interview", detail: "Relocation, shifts, service agreement and career goals." },
    ],
    focus: {
      dsaPatterns: ["Arrays", "Strings", "Two Pointers", "Sliding Window", "Binary Search"],
      aptitude: ["Percentages", "Profit and Loss", "Time and Work", "Coding-Decoding", "Sentence Completion", "Essay Writing"],
      coreCS: ["OOPs", "DBMS basics", "One coding language, well"],
    },
    tips: [
      "Use a 3-part essay structure: introduction, 2 points with examples, conclusion. Keep grammar simple and clean.",
      "Practise writing one short essay (200-250 words) in 15 minutes every day.",
      "Stick to one coding language. String and array manipulation appear most.",
      "Read service agreement details in the official offer document, not from a senior's memory.",
    ],
    packages: [
      { role: "Project Engineer (Elite)", range: "about 3.5 LPA" },
      { role: "Turbo / higher band", range: "about 6.5 LPA" },
    ],
  },
  {
    slug: "accenture",
    tag: "Accenture",
    name: "Accenture",
    cardLine: "Cognitive + technical test, coding and a separate spoken English test.",
    type: "Service-Based",
    color: "#9333ea",
    careersUrl: "https://www.accenture.com/in-en/careers",
    seoTitle: "Accenture Placement Prep: Rounds and Tips | PlaceNivo",
    seoDescription:
      "Accenture placement preparation for freshers: cognitive and technical assessment, coding round, communication test, interview tips and ASE role details.",
    intro:
      "Accenture's process differs from other service companies: there is a separate Communication Assessment that checks your spoken English. The cognitive section also includes abstract reasoning, which students rarely practise.",
    roles: [
      { name: "Associate Software Engineer (ASE)", note: "The most common fresher role." },
      { name: "Advanced ASE / higher band", note: "Offered on strong coding performance." },
    ],
    rounds: [
      { name: "Cognitive and Technical Assessment", detail: "English ability, critical reasoning, abstract reasoning and technical MCQs (pseudocode, networking basics, cloud, MS Office)." },
      { name: "Coding Assessment", detail: "Usually 2 coding problems on arrays, strings and basic logic." },
      { name: "Communication Assessment", detail: "A spoken English test: repeating sentences, reading aloud and answering short questions. Fluency and clarity are checked." },
      { name: "Interview", detail: "A technical + HR mix. Questions on projects, basics and behaviour." },
    ],
    focus: {
      dsaPatterns: ["Arrays", "Strings", "Hashing", "Stack"],
      aptitude: ["Abstract Reasoning", "Critical Reasoning", "Reading Comprehension", "Sentence Completion", "Percentages"],
      coreCS: ["Networking basics", "Cloud fundamentals", "OOPs", "DBMS basics"],
    },
    tips: [
      "Do 10 abstract (figure-based) reasoning questions daily. Pattern spotting only comes with practice.",
      "For the communication test, record yourself speaking English for 5 minutes a day and listen back.",
      "For technical MCQs, remember basic networking and cloud terms (IP, DNS, IaaS/PaaS/SaaS).",
      "In coding, always check edge cases such as empty input and a single element.",
    ],
    packages: [
      { role: "Associate Software Engineer", range: "about 4.5 LPA" },
      { role: "Advanced ASE / higher band", range: "about 6.5 LPA" },
    ],
  },
  {
    slug: "capgemini",
    tag: "Capgemini",
    name: "Capgemini",
    cardLine: "Game-based aptitude, technical MCQs and English. Play the game demos first.",
    type: "Service-Based",
    color: "#0284c7",
    careersUrl: "https://www.capgemini.com/in-en/careers/",
    seoTitle: "Capgemini Prep: Game-Based Aptitude and Tips | PlaceNivo",
    seoDescription:
      "Capgemini placement preparation guide: game-based aptitude, pseudocode and technical MCQs, English communication test and practical interview tips.",
    intro:
      "Capgemini's process includes a game-based aptitude round that feels confusing the first time. The best tip is to play demo versions of such games beforehand. The other rounds cover pseudocode, English and core CS MCQs.",
    roles: [
      { name: "Analyst", note: "The standard fresher role." },
      { name: "Senior Analyst / higher band", note: "A separate track for strong performance." },
    ],
    rounds: [
      { name: "Technical / Pseudocode MCQ", detail: "Pseudocode output, C/OOPs basics, DBMS, OS and networking MCQs." },
      { name: "English Communication", detail: "A test of grammar, reading comprehension and vocabulary." },
      { name: "Game-Based Aptitude", detail: "Memory, pattern, logic and number games. Accuracy counts along with speed." },
      { name: "Technical + HR Interview", detail: "Projects, basics and behaviour, with attention to communication clarity." },
    ],
    focus: {
      dsaPatterns: ["Arrays", "Strings", "Linked List", "Binary Search"],
      aptitude: ["Game-based logic", "Series", "Number System", "Reading Comprehension", "Synonyms and Antonyms"],
      coreCS: ["Pseudocode", "OOPs", "DBMS", "OS basics", "CN basics"],
    },
    tips: [
      "Free demos of game-based rounds are available online. Play them at least 2-3 times before the test.",
      "Learn to dry-run loops and recursion for pseudocode questions.",
      "Make one-page short notes on OOPs, DBMS, OS and CN for core CS MCQs.",
      "In the interview, be ready to explain the 'why' of your project: why this tech, why this design.",
    ],
    packages: [
      { role: "Analyst", range: "about 4 - 4.25 LPA" },
      { role: "Senior Analyst / higher band", range: "about 7.5 LPA" },
    ],
  },
  {
    slug: "cognizant",
    tag: "Cognizant",
    name: "Cognizant",
    cardLine: "GenC, GenC Pro or GenC Next: a spoken English test, aptitude, then a Java/Python + SQL assessment.",
    type: "Service-Based",
    color: "#1e3a8a",
    careersUrl: "https://careers.cognizant.com/in-en/",
    seoTitle: "Cognizant GenC Preparation: Pattern and Rounds | PlaceNivo",
    seoDescription:
      "Cognizant GenC preparation for freshers: GenC, GenC Pro and GenC Next roles, communication and aptitude tests, skill clusters, interview tips and eligibility.",
    intro:
      "Cognizant hires freshers through its GenC (Generation Cognizant) programme. In recent campus drives everyone is first assessed for GenC, and strong academics, assessment scores and interview performance can move you up to GenC Pro or GenC Next. The spoken English test comes early and filters out many candidates, so don't prepare only for coding.",
    roles: [
      { name: "GenC (Programmer Analyst Trainee)", note: "The base fresher category. Everyone is first evaluated for this." },
      { name: "GenC Pro (Programmer Analyst)", note: "A higher category based on your profile and assessment performance." },
      { name: "GenC Next (Programmer Analyst)", note: "The highest fresher category. Recent drives asked for a stricter academic cut-off and strong technical scores." },
    ],
    rounds: [
      { name: "Registration and screening", detail: "You fill in your academic details, resume and certifications. Names, dates and marks must match your documents exactly, or you can be rejected later in verification." },
      { name: "Communication Assessment", detail: "An automated spoken and written English test: listening, repeating sentences, reading aloud and short answers. It is reported as an elimination round." },
      { name: "Aptitude Assessment", detail: "Quantitative aptitude, logical reasoning and verbal ability. Some recent drives have reported game-based reasoning questions too." },
      { name: "Technical Assessment", detail: "Based on your skill cluster (usually Java or Python with ANSI SQL). Expect coding questions plus SQL and web or cloud basics. Some drives hold this round offline at a centre." },
      { name: "Technical Interview", detail: "Your cluster language, SQL queries, your projects and anything on your resume. Be ready to write or explain code and answer follow-up questions." },
      { name: "Category mapping and LOI", detail: "Cognizant maps you to GenC, GenC Pro or GenC Next and sends a Letter of Intent (LOI) if you are selected. Clearing the tests does not guarantee a higher category." },
    ],
    focus: {
      dsaPatterns: ["Arrays", "Strings", "Hashing", "Stack", "Linked List"],
      aptitude: ["Percentages", "Ratio and Proportion", "Time and Work", "Seating Arrangement", "Reading Comprehension", "Sentence Completion"],
      coreCS: ["Core Java or Python fundamentals", "ANSI SQL: joins, subqueries, GROUP BY", "OOPs", "HTML, CSS and JavaScript basics", "Cloud basics (IaaS, PaaS, SaaS)"],
    },
    extra: {
      title: "Cognizant technical skill clusters",
      intro: "In recent campus drives, the technical assessment was based on a skill cluster. You can state a preference, but Cognizant decides the final cluster. Prepare the one in your assessment email.",
      rows: [
        { name: "Cluster 1 (default)", detail: "Java, ANSI SQL, HTML, CSS and JavaScript. Most questions are on Java and SQL." },
        { name: "Cluster 2", detail: "Python, ANSI SQL and cloud fundamentals." },
        { name: "Cluster 3", detail: "C#, ANSI SQL, HTML, CSS and JavaScript." },
      ],
    },
    tips: [
      "Practise speaking English aloud for 10 minutes a day: read a paragraph, then summarise it in your own words. The communication round removes many students who only practised coding.",
      "Pick the cluster language (usually Java or Python) and go deep in it, instead of studying three languages a little.",
      "Give SQL its own practice time. Write queries by hand: JOINs, GROUP BY with HAVING, subqueries and the second highest salary.",
      "Check the eligibility in your own drive's notification. Recent drives used about 60% for GenC and GenC Pro and about 70% with no standing arrears for GenC Next, but this can change.",
      "Cognizant does not charge any fee at any stage of hiring. Treat any request for money as a scam.",
    ],
    packages: [
      { role: "GenC", range: "about 4 LPA" },
      { role: "GenC Pro", range: "about 5.4 LPA" },
      { role: "GenC Next", range: "about 6.75 LPA" },
    ],
  },
  {
    slug: "amazon",
    tag: "Amazon",
    name: "Amazon",
    cardLine: "2 DSA problems in the online assessment, then 2-3 technical rounds and a Bar Raiser.",
    type: "Product-Based",
    color: "#ea580c",
    careersUrl: "https://www.amazon.jobs/",
    seoTitle: "Amazon SDE Fresher Prep: DSA, OA and Rounds | PlaceNivo",
    seoDescription:
      "Amazon SDE fresher preparation: online assessment, DSA patterns (Trees, Graphs, DP), technical rounds, Bar Raiser and STAR answers for Leadership Principles.",
    intro:
      "Product companies like Amazon expect a much higher DSA level than service companies. Medium-hard problems on Trees, Graphs and DP are common, and every round includes behavioural questions on the Leadership Principles.",
    roles: [
      { name: "SDE-1 (Software Development Engineer)", note: "Fresher / new grad role." },
      { name: "SDE Intern", note: "For pre-final year students. Strong performance can lead to a PPO." },
    ],
    rounds: [
      { name: "Online Assessment (OA)", detail: "Usually 2 medium DSA problems and a work-style / behavioural survey." },
      { name: "Technical Rounds (2-3)", detail: "1-2 DSA problems per round. Explaining your approach, stating complexity and writing clean code all matter." },
      { name: "Bar Raiser", detail: "A senior interviewer who checks the overall bar, with deep questions on DSA and Leadership Principles." },
    ],
    focus: {
      dsaPatterns: ["Trees", "Graphs", "Dynamic Programming", "Sliding Window", "Hashing", "Binary Search"],
      aptitude: ["Usually no separate aptitude round", "Logical thinking is tested through DSA"],
      coreCS: ["OOPs design basics", "DBMS", "OS (process, thread, deadlock)", "Basic system design concepts"],
    },
    tips: [
      "For every problem, state the brute force first, then optimise. The interviewer wants to see how you think.",
      "Read Amazon's Leadership Principles and prepare a STAR story (Situation, Task, Action, Result) for each.",
      "After writing code, dry-run it yourself and call out edge cases.",
      "Aim to solve medium problems in 30-35 minutes.",
      "Before applying via referral or off-campus, make sure every number on your resume is true and verifiable.",
    ],
    packages: [
      { role: "SDE-1 (fresher)", range: "about 18 - 30+ LPA total compensation (base + bonus + stock; varies a lot by location and year)" },
    ],
  },
];

export function getCompany(slug: string): Company | undefined {
  return companies.find((c) => c.slug === slug);
}

export const packageNote = "This is an approximate range for preparation awareness only. It is not a guarantee.";
