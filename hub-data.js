// Add new subjects and activities here. Paths are relative to index.html.
window.TEACHING_HUB = [
  {
    form: 1,
    subjects: [
      {
        id: 'science', title: '科学', english: 'Science', icon: '⚗',
        description: '三语生字卡、口头练习、拼写与词汇总结',
        activities: [
          { title: 'Bab 1 · Part 1', subtitle: 'Hazard Symbols · 危险标志', href: 'science-f1.html?part=1' },
          { title: 'Bab 1 · Part 2', subtitle: 'Personal Safety Equipment · 个人防护用品', href: 'science-f1.html?part=2' },
          { title: 'Bab 1 · Part 3', subtitle: 'Accidents in the Lab · 实验室意外', href: 'science-f1.html?part=3' },
          { title: 'Bab 1 · Introduction, Measurement & Density', subtitle: '科学简介、测量与密度', href: 'science-f1.html?bab=1' },
          { title: 'Bab 2 · Cell', subtitle: '细胞与细胞组织', href: 'science-f1.html?bab=2' },
          { title: 'Bab 3 · Coordination and Response', subtitle: '协调与反应', href: 'science-f1.html?bab=3' },
          { title: 'Bab 4 · Reproduction', subtitle: '生殖', href: 'science-f1.html?bab=4' },
          { title: 'Bab 5 · Matter', subtitle: '物质', href: 'science-f1.html?bab=5' }
        ]
      }
    ]
  },
  { form: 2, subjects: [] },
  {
    form: 3,
    subjects: [
      {
        id: 'science', title: '科学', english: 'Science', icon: '⚗',
        description: '三语生字卡与课堂抢答',
        activities: [
          { title: 'Bab 2', subtitle: 'Respiration & Gas Exchange · 呼吸与气体交换', href: 'science-f3.html' }
        ]
      }
    ]
  },
  { form: 4, subjects: [] },
  { form: 5, subjects: [] }
];

// Additional KSSM Science chapters for Forms 2–5.
const otherScienceChapters = {
  2: ['Biodiversiti · 生物多样性', 'Ekosistem · 生态系统', 'Nutrisi · 营养', 'Kesihatan Manusia · 人类健康', 'Air dan Larutan · 水与溶液'],
  3: ['Rangsangan dan Gerak Balas · 刺激与反应', 'Respirasi · 呼吸', 'Pengangkutan · 运输', 'Kereaktifan Logam · 金属的活泼性', 'Termokimia · 热化学'],
  4: ['Langkah Keselamatan di dalam Makmal · 实验室安全', 'Bantuan Kecemasan · 紧急援助', 'Teknik Mengukur Parameter Kesihatan Badan · 健康参数测量', 'Teknologi Hijau · 绿色科技', 'Genetik · 遗传学'],
  5: ['Mikroorganisma · 微生物', 'Nutrisi dan Teknologi Makanan · 营养与食品科技', 'Kelestarian Alam Sekitar · 环境可持续性', 'Kadar Tindak Balas · 反应速率', 'Sebatian Karbon · 碳化合物']
};
for (const form of [2, 3, 4, 5]) {
  const entry = window.TEACHING_HUB.find(item => item.form === form);
  const activities = otherScienceChapters[form].map((subtitle, index) => ({
    title: `Bab ${index + 1}`, subtitle,
    href: `science-other.html?form=${form}&bab=${index + 1}&part=1`
  }));
  if (form === 3) activities.push({ title: 'Bab 2 · 额外练习', subtitle: 'Respiration & Gas Exchange · 呼吸与气体交换', href: 'science-f3.html' });
  entry.subjects = [{ id: 'science', title: '科学', english: 'Science', icon: '⚗',
    description: '三语词卡、口头练习、拼写与词汇总结', activities }];
  if (form === 5) entry.subjects[0].activities.push({
    title: 'The Malaysian Food War', subtitle: 'Bab 2 · 营养调查 · Team PK',
    href: 'food-war-f5.html'
  });
}
