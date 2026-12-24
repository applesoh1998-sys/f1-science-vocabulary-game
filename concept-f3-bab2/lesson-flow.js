// Each section follows the same teaching sequence.
const flowStages = ['意思', '结构 / 组成', '功能 / 作用', '重要性', '后果 / 影响'];
const customNote = (msQ, enQ, msA, enA) => ({ prompt: [msQ, enQ], answer: { ms: msA, en: enA } });
const lessonPlan = [
  ['2.1', [
    [2, 1],
    [4, 14],
    [3, 7, 8, 9, 10, 11, 5, 6],
    [customNote('Mengapakah pernafasan penting kepada badan?', 'Why is breathing important to the body?',
      'Pernafasan membekalkan oksigen dan membantu menyingkirkan karbon dioksida daripada badan.',
      'Breathing supplies oxygen and helps remove carbon dioxide from the body.')],
    [12, 13, 15]
  ]],
  ['2.2', [
    [16],
    [18],
    [17, 19, 20],
    [customNote('Mengapakah pertukaran gas penting kepada sel badan?', 'Why is gaseous exchange important to body cells?',
      'Pertukaran gas membolehkan oksigen masuk ke dalam darah dan karbon dioksida dikeluarkan.',
      'Gaseous exchange allows oxygen to enter the blood and carbon dioxide to be removed.')],
    [customNote('Apakah kesannya jika pertukaran gas terganggu?', 'What happens if gaseous exchange is impaired?',
      'Kurang oksigen boleh dibekalkan kepada sel badan.',
      'Less oxygen may be supplied to the body cells.')]
  ]],
  ['2.3', [
    [customNote('Apakah maksud kesihatan sistem respirasi?', 'What does respiratory health mean?',
      'Kesihatan sistem respirasi berkaitan dengan keadaan sistem yang membolehkan pernafasan dan pertukaran gas berlaku.',
      'Respiratory health concerns the condition of the system that enables breathing and gaseous exchange.')],
    [customNote('Apakah bahan dalam asap rokok yang boleh menjejaskan sistem respirasi?', 'Which substances in cigarette smoke can affect the respiratory system?',
      'Antaranya ialah nikotina, tar, karbon monoksida dan karsinogen.',
      'They include nicotine, tar, carbon monoxide and carcinogens.')],
    [21, 22, 23, 24, 25, 26],
    [customNote('Mengapakah kesihatan sistem respirasi perlu dijaga?', 'Why should we protect respiratory health?',
      'Sistem respirasi yang sihat membantu badan memperoleh oksigen dan menyingkirkan karbon dioksida.',
      'A healthy respiratory system helps the body obtain oxygen and remove carbon dioxide.')],
    [27, 28, 29, 30, 31, 32]
  ]]
];
const lessonEntries = lessonPlan.flatMap(([part, stages]) => stages.flatMap((items, stage) =>
  items.map(item => typeof item === 'number'
    ? { part, stage, source: item, prompt: prompts[item], answer: steps[item] }
    : { part, stage, ...item })));
