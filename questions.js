// ============================================================
//  MPG2026 – L05C Question Bank
//  End-of-Class Quiz – Lesson 5C: Subject-Verb Agreement
// ============================================================

const QUIZ_META = {
  courseID: "MPG2026",
  lessonID: "L05C",
  quizID:   "MPG2026_L05C",
  title:    "Modern Pronunciation and Grammar 2026",
  subtitle: "End-of-Class Quiz – Lesson 5C: Subject-Verb Agreement",
};

const SECTIONS = [
  { name: "Each & Every",          questions: [1,2] },
  { name: "Both, All & No",        questions: [3,4,5,6,7] },
  { name: "Compound Subjects",     questions: [8,9,10,11,12,13] },
  { name: "Review & Key Concept",  questions: [14,15,16,17] },
  { name: "Word Order",            questions: [18,19] },
  { name: "Dictation + Analysis",  questions: [20] },
];

const COMMENT_BANDS = [
  { min: 18, max: 20, comment: "Excellent work. You have a strong grasp of subject-verb agreement rules." },
  { min: 15, max: 17, comment: "Good job. You understand most agreement patterns. Keep refining your accuracy." },
  { min: 11, max: 14, comment: "Nice try. Review how each, every, both, all, and no affect verb choice." },
  { min:  7, max: 10, comment: "Keep working. Focus on singular vs. plural subjects and the proximity rule." },
  { min:  0, max:  6, comment: "Work harder next time. Review all agreement rules, especially either/or and neither/nor." },
];
const CLOSING_NOTE = "Subject-verb agreement helps you speak and write clearly and precisely. Keep practising.";

const QUESTIONS = [

  // ── Section 1: Each & Every ────────────────────────────────
  {
    id: 1, section: 1, type: "mc",
    stem: "Which sentence sounds natural?",
    options: { A: "Each player are ready.", B: "Each player is ready.", C: "Each players are ready.", D: "Each players is ready." },
    correct: "B",
    explanation: "Teacher's Insight: 'Each' always takes a singular noun and a singular verb: 'each player is.' Plural forms like 'players' are wrong after 'each.' / 「each」は常に単数名詞・単数動詞と使います。「each player is」が正解。「each players」は誤りです。",
  },
  {
    id: 2, section: 1, type: "mc",
    stem: "Which sentence is correct?",
    options: { A: "Every room have a window.", B: "Every rooms have windows.", C: "Every room has a window.", D: "Every rooms has windows." },
    correct: "C",
    explanation: "Teacher's Insight: 'Every' always takes a singular noun and a singular verb: 'every room has.' Never use a plural noun after 'every.' / 「every」は常に単数名詞・単数動詞と使います。「every room has」が正解。「every rooms」は誤りです。",
  },

  // ── Section 2: Both, All & No ──────────────────────────────
  {
    id: 3, section: 2, type: "mc",
    stem: "Which sentence sounds natural?",
    options: { A: "Both dogs is sleeping.", B: "Both dog are sleeping.", C: "Both dogs are sleeping.", D: "Both dogs sleeps." },
    correct: "C",
    explanation: "Teacher's Insight: 'Both' always takes a plural noun and a plural verb: 'both dogs are.' / 「both」は常に複数名詞・複数動詞と使います。「both dogs are」が正解です。",
  },
  {
    id: 4, section: 2, type: "mc",
    stem: "Which sentence is correct?",
    options: { A: "All rice are expensive now.", B: "All rice is expensive now.", C: "All rices are expensive now.", D: "All rice have become expensive." },
    correct: "B",
    explanation: "Teacher's Insight: 'Rice' is an uncountable noun, so it takes a singular verb. 'All rice is' is correct. There is no plural form 'rices.' / 「rice」は不可算名詞なので単数動詞を使います。「all rice is」が正解。「rices」という複数形はありません。",
  },
  {
    id: 5, section: 2, type: "mc",
    stem: "Which sentence is correct?",
    options: { A: "All chairs is occupied.", B: "All chairs are occupied.", C: "All chair are occupied.", D: "All chairs has occupied." },
    correct: "B",
    explanation: "Teacher's Insight: 'All' with a countable plural noun takes a plural verb: 'all chairs are.' / 「all」は可算名詞の複数形と一緒に複数動詞を使います。「all chairs are」が正解です。",
  },
  {
    id: 6, section: 2, type: "mc",
    stem: "Which sentence sounds natural?",
    options: { A: "No employee are absent today.", B: "No employees is absent today.", C: "No employee is absent today.", D: "No employee were absent today." },
    correct: "C",
    explanation: "Teacher's Insight: 'No' with a singular noun takes a singular verb: 'no employee is.' This is the same pattern as 'every' and 'each.' / 「no」は単数名詞と一緒に単数動詞を使います。「no employee is」が正解。「every」や「each」と同じパターンです。",
  },
  {
    id: 7, section: 2, type: "mc",
    stem: "Which sentence is also correct?",
    options: { A: "No cars is allowed here.", B: "No car are allowed here.", C: "No cars are allowed here.", D: "No cars was allowed here." },
    correct: "C",
    explanation: "Teacher's Insight: 'No' with a plural noun takes a plural verb: 'no cars are.' 'No' is flexible — it can follow singular or plural nouns, but the verb must agree with the noun. / 「no」は複数名詞と一緒に複数動詞を使います。「no cars are」が正解。「no」は単数・複数名詞どちらでも使えますが、動詞は名詞に一致させます。",
  },

  // ── Section 3: Compound Subjects ───────────────────────────
  {
    id: 8, section: 3, type: "mc",
    stem: "Which sentence is correct?",
    options: { A: "Ken and his brother is visiting us.", B: "Ken and his brother are visiting us.", C: "Ken and his brother was visiting us.", D: "Ken and his brother visits us." },
    correct: "B",
    explanation: "Teacher's Insight: Two subjects joined by 'and' take a plural verb: 'Ken and his brother are.' / 「and」で結ばれた2つの主語は複数動詞と使います。「Ken and his brother are」が正解です。",
  },
  {
    id: 9, section: 3, type: "mc",
    stem: "Which sentence sounds natural?",
    options: { A: "Bread and butter are my favorite breakfast.", B: "Bread and butter is my favorite breakfast.", C: "Bread and butter were my favorite breakfast.", D: "Bread and butter have my favorite breakfast." },
    correct: "B",
    explanation: "Teacher's Insight: When two things are treated as one unit or concept, a singular verb is used. 'Bread and butter' is one classic combination, so 'is' is correct. / 2つのものが1つのまとまりとして扱われるとき、単数動詞を使います。「bread and butter」は定番の組み合わせで一つの概念なので「is」が正解です。",
  },
  {
    id: 10, section: 3, type: "mc",
    stem: "Which sentence is correct?",
    options: { A: "Either the manager or the workers is coming.", B: "Either the manager or the workers are coming.", C: "Either the manager or the workers has coming.", D: "Either the manager or the workers comes." },
    correct: "B",
    explanation: "Teacher's Insight: With 'either...or,' the verb agrees with the nearest subject. 'Workers' is nearest and plural, so 'are' is correct. This is called the proximity rule. / 「either...or」では、動詞は最も近い主語に一致します。「workers」が最も近く複数なので「are」が正解。これを近接ルールといいます。",
  },
  {
    id: 11, section: 3, type: "mc",
    stem: "Which sentence is correct?",
    options: { A: "Either the workers or the manager are coming.", B: "Either the workers or the manager is coming.", C: "Either the workers or the manager have coming.", D: "Either the workers or the manager come." },
    correct: "B",
    explanation: "Teacher's Insight: The verb agrees with the nearest subject. 'Manager' is nearest and singular, so 'is' is correct. Compare with Q10 where the order is reversed. / 動詞は最も近い主語に一致します。「manager」が最も近く単数なので「is」が正解。Q10と語順が逆になっています。",
  },
  {
    id: 12, section: 3, type: "mc",
    stem: "Which sentence sounds natural?",
    options: { A: "Neither my parents nor my sister are at home.", B: "Neither my parents nor my sister is at home.", C: "Neither my parents nor my sister were at home.", D: "Neither my parents nor my sister be at home." },
    correct: "B",
    explanation: "Teacher's Insight: With 'neither...nor,' apply the proximity rule. 'Sister' is nearest and singular, so 'is' is correct. / 「neither...nor」でも近接ルールを使います。「sister」が最も近く単数なので「is」が正解です。",
  },
  {
    id: 13, section: 3, type: "mc",
    stem: "Which sentence is correct?",
    options: { A: "Neither the teacher nor the students is ready.", B: "Neither the teacher nor the students are ready.", C: "Neither the teacher nor the students has ready.", D: "Neither the teacher nor the students was ready." },
    correct: "B",
    explanation: "Teacher's Insight: Apply the proximity rule. 'Students' is nearest and plural, so 'are' is correct. Compare with Q12 where the nearest noun is singular. / 近接ルールを使います。「students」が最も近く複数なので「are」が正解。Q12では最近接名詞が単数になっています。",
  },

  // ── Section 4: Review & Key Concept ────────────────────────
  {
    id: 14, section: 4, type: "mc",
    stem: "Which sentence sounds natural?",
    options: { A: "Every answer were different.", B: "Every answer was different.", C: "Every answers were different.", D: "Every answers was different." },
    correct: "B",
    explanation: "Teacher's Insight: 'Every' always takes a singular noun and singular verb. 'Every answer was' is correct. 'Every answers' is wrong — the noun must be singular. / 「every」は常に単数名詞・単数動詞と使います。「every answer was」が正解。「every answers」は誤り——名詞は単数でなければなりません。",
  },
  {
    id: 15, section: 4, type: "mc",
    stem: "Which sentence is correct?",
    options: { A: "Both of the windows is open.", B: "Both of the windows are open.", C: "Both of the window are open.", D: "Both of the windows was open." },
    correct: "B",
    explanation: "Teacher's Insight: 'Both of the' is always followed by a plural noun and a plural verb: 'both of the windows are.' / 「both of the」の後には常に複数名詞・複数動詞が続きます。「both of the windows are」が正解です。",
  },
  {
    id: 16, section: 4, type: "mc",
    stem: "Which sentence sounds natural?",
    options: { A: "All information are useful.", B: "All information is useful.", C: "All informations are useful.", D: "All information have useful." },
    correct: "B",
    explanation: "Teacher's Insight: 'Information' is an uncountable noun — it has no plural form. 'All information is' is correct. 'Informations' does not exist in English. / 「information」は不可算名詞——複数形はありません。「all information is」が正解。「informations」という形は英語に存在しません。",
  },
  {
    id: 17, section: 4, type: "mc",
    stem: "What is the key idea behind agreement in English?",
    options: { A: "verbs change randomly", B: "agreement reflects conceptualization of the subject", C: "plural verbs are more formal", D: "singular verbs are easier to pronounce" },
    correct: "B",
    explanation: "Teacher's Insight: Agreement is not just a mechanical rule — it reflects how speakers think about the subject. 'Bread and butter is' (one unit) vs. 'bread and cheese are' (two separate things) shows this clearly. / 一致はただの機械的なルールではなく、話者が主語をどう概念化するかを反映します。「bread and butter is」（一つのまとまり）と「bread and cheese are」（2つの別々のもの）がそれを示しています。",
  },

  // ── Section 5: Word Order ───────────────────────────────────
  {
    id: 18, section: 5, type: "dragdrop",
    instruction: "Arrange the words to make a correct sentence.",
    blocks: ["Both", "my cousins", "are", "engineers"],
    correct: ["Both", "my cousins", "are", "engineers"],
  },
  {
    id: 19, section: 5, type: "dragdrop",
    instruction: "Arrange the words to make a correct sentence.",
    blocks: ["Neither", "the teacher", "nor", "the students", "were", "late"],
    correct: ["Neither", "the teacher", "nor", "the students", "were", "late"],
  },

  // ── Section 6: Dictation + Analysis ────────────────────────
  {
    id: 20, section: 6, type: "dictation_analysis",
    audio: "audio/q20.mp3",
    correct: "Either the captain or the players are responsible for the mistake.",
    analysisQuestion: "Why is <em>are</em> used in this sentence?",
    options: { A: "because \"players\" is the nearest noun", B: "because \"captain\" is singular", C: "because \"either\" always takes plural verbs" },
    correctAnalysis: "A",
    explanation: "Teacher's Insight: The proximity rule: with 'either...or,' the verb agrees with the nearest subject. 'Players' is nearest and plural, so 'are' is correct. 'Either' itself does not determine the verb form. / 近接ルール：「either...or」では、動詞は最も近い主語に一致します。「players」が最も近く複数なので「are」が正解。「either」自体が動詞の形を決めるわけではありません。",
    note: "Focus on the proximity rule: with either...or and neither...nor, the verb always agrees with the noun closest to it.",
  },
];
