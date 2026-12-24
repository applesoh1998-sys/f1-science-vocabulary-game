// Questions and note answers adapted from the user's Form 3 Chapter 2 slides.
const addNote = (part, ms, en) => steps.push({ part, ms, en });
const addPair = (part, questionMs, questionEn, answerMs, answerEn) => {
  prompts.push([questionMs, questionEn]);
  addNote(part, answerMs, answerEn);
};

// 2.1 Breathing structure and mechanism
addPair('2.1', 'Apakah fungsi otot interkosta?', 'What is the function of the intercostal muscles?',
  'Otot interkosta menaikkan dan menurunkan sangkar rusuk semasa pernafasan.', 'Intercostal muscles move the rib cage upward and downward during breathing.');
addPair('2.1', 'Di manakah pertukaran gas berlaku?', 'Where does gaseous exchange take place?',
  'Pertukaran gas berlaku di alveolus.', 'Gaseous exchange takes place in the alveoli.');
addPair('2.1', 'Apakah fungsi sangkar rusuk?', 'What is the function of the rib cage?',
  'Sangkar rusuk melindungi peparu.', 'The rib cage protects the lungs.');
addPair('2.1', 'Apakah peranan diafragma dalam mekanisme pernafasan?', 'What is the role of the diaphragm in breathing?',
  'Pergerakan diafragma mengubah isi padu rongga toraks dan tekanan udara semasa pernafasan.',
  'Movement of the diaphragm changes thoracic volume and air pressure during breathing.');
addPair('2.1', 'Apakah yang dibawa oleh kapilari darah di alveolus?', 'What do the blood capillaries around the alveoli carry?',
  'Kapilari membawa darah beroksigen dari alveolus dan darah terdeoksigen ke alveolus.',
  'The capillaries carry oxygenated blood from the alveoli and deoxygenated blood to the alveoli.');
addPair('2.1', 'Apakah yang berlaku semasa tarikan nafas?', 'What happens during inhalation?',
  'Sangkar rusuk bergerak ke atas dan ke luar. Diafragma mengecut dan menjadi rata. Isi padu rongga toraks bertambah, tekanan udara berkurang, lalu udara masuk ke peparu.',
  'The rib cage moves upward and outward. The diaphragm contracts and flattens. Thoracic volume increases, air pressure decreases, and air enters the lungs.');
addPair('2.1', 'Apakah yang berlaku semasa hembusan nafas?', 'What happens during exhalation?',
  'Sangkar rusuk bergerak ke bawah dan ke dalam. Diafragma mengendur dan melengkung ke atas. Isi padu rongga toraks berkurang, tekanan udara bertambah, lalu udara keluar dari peparu.',
  'The rib cage moves downward and inward. The diaphragm relaxes and curves upward. Thoracic volume decreases, air pressure increases, and air leaves the lungs.');
addPair('2.1', 'Dalam model sistem respirasi, apakah yang diwakili oleh setiap bahagian?', 'What does each part represent in the breathing model?',
  'Tiub kaca mewakili trakea. Tiub Y mewakili bronkus. Belon mewakili peparu. Balang kaca mewakili rongga toraks. Kepingan getah mewakili diafragma.',
  'The glass tube represents the trachea. The Y-tube represents the bronchi. The balloons represent the lungs. The glass jar represents the thoracic cavity. The rubber sheet represents the diaphragm.');
addPair('2.1', 'Apakah kesan menggerakkan kepingan getah ke atas atau ke bawah?', 'What happens when the rubber sheet is pushed up or pulled down?',
  'Apabila kepingan getah ditolak ke atas, belon menjadi kecil. Apabila kepingan getah ditarik ke bawah, belon menjadi besar.',
  'When the rubber sheet is pushed up, the balloons become smaller. When it is pulled down, the balloons become bigger.');

// 2.2 Movement and gaseous exchange
addPair('2.2', 'Apakah proses yang menyebabkan gas bergerak antara alveolus dan kapilari darah?', 'What process moves gases between the alveoli and blood capillaries?',
  'Resapan ialah pergerakan zarah dari kawasan berkepekatan tinggi ke kawasan berkepekatan rendah.',
  'Diffusion is the movement of particles from an area of higher concentration to an area of lower concentration.');
addPair('2.2', 'Ke manakah oksigen dan karbon dioksida meresap semasa pertukaran gas?', 'In which directions do oxygen and carbon dioxide diffuse during gaseous exchange?',
  'Oksigen meresap dari alveolus ke kapilari darah. Karbon dioksida meresap dari kapilari darah ke alveolus.',
  'Oxygen diffuses from the alveoli into the blood capillaries. Carbon dioxide diffuses from the blood capillaries into the alveoli.');
addPair('2.2', 'Apakah ciri alveolus yang membantu pertukaran gas berlaku dengan cekap?', 'Which features help the alveoli exchange gases efficiently?',
  'Alveolus mempunyai permukaan yang lembap, luas permukaan yang besar, dinding yang nipis setebal satu sel, dan banyak kapilari darah.',
  'Alveoli have a moist surface, a large surface area, walls one cell thick, and many blood capillaries.');
addPair('2.2', 'Bagaimanakah oksigen dibawa ke sel-sel badan?', 'How is oxygen transported to the body cells?',
  'Oksigen meresap ke dalam darah dan bergabung dengan hemoglobin membentuk oksihemoglobin. Apabila darah sampai ke tisu, oksihemoglobin terurai dan membebaskan oksigen. Oksigen kemudian meresap ke dalam tisu badan.',
  'Oxygen diffuses into the blood and combines with haemoglobin to form oxyhaemoglobin. At the body tissues, oxyhaemoglobin breaks down and releases oxygen. Oxygen then diffuses into the body tissues.');
addPair('2.2', 'Mengapakah pertukaran gas berlaku antara alveolus dan kapilari darah?', 'Why does gaseous exchange occur between the alveoli and blood capillaries?',
  'Pertukaran gas berlaku melalui resapan kerana terdapat perbezaan kepekatan oksigen dan karbon dioksida.',
  'Gaseous exchange occurs by diffusion because oxygen and carbon dioxide have different concentrations.');

// 2.3 Respiratory health and the slide's smoking experiment
addPair('2.3', 'Apakah kesan nikotina kepada badan?', 'What is the effect of nicotine on the body?',
  'Nikotina menyebabkan ketagihan.', 'Nicotine causes addiction.');
addPair('2.3', 'Apakah kesan tar kepada peparu?', 'What is the effect of tar on the lungs?',
  'Tar boleh menyebabkan peparu menjadi hitam.', 'Tar can blacken the lungs.');
addPair('2.3', 'Bagaimanakah karbon monoksida menjejaskan pengangkutan oksigen?', 'How does carbon monoxide affect oxygen transport?',
  'Karbon monoksida menghalang oksigen daripada bergabung dengan sel darah merah.', 'Carbon monoxide prevents oxygen from combining with red blood cells.');
addPair('2.3', 'Apakah kesan karsinogen?', 'What is the effect of carcinogens?',
  'Karsinogen membantu pertumbuhan sel kanser.', 'Carcinogens promote the growth of cancer cells.');
addPair('2.3', 'Apakah kesan sulfur dioksida kepada peparu?', 'What is the effect of sulfur dioxide on the lungs?',
  'Sulfur dioksida menghakis dinding peparu.', 'Sulfur dioxide corrodes the walls of the lungs.');
addPair('2.3', 'Apakah kesan debunga kepada sesetengah orang?', 'What effect can pollen have on some people?',
  'Debunga boleh menyebabkan alahan.', 'Pollen can cause allergies.');
addPair('2.3', 'Namakan empat penyakit sistem respirasi yang dinyatakan dalam slaid.', 'Name four respiratory diseases listed in the slides.',
  'Kanser peparu, asma, bronkitis dan emfisema.', 'Lung cancer, asthma, bronchitis and emphysema.');
addPair('2.3', 'Apakah tiga pemerhatian dalam eksperimen asap rokok?', 'What are three observations in the cigarette-smoke experiment?',
  'Suhu meningkat. Kapas menjadi hitam atau perang. Penunjuk bikarbonat berubah daripada merah kepada kuning.',
  'The temperature increases. The cotton turns black or brown. The bicarbonate indicator changes from red to yellow.');
addPair('2.3', 'Bagaimanakah jerebu boleh mencetuskan asma?', 'How can haze trigger asthma?',
  'Zarah halus dan debu yang terapung di udara boleh menjadi pencetus asma.',
  'Fine particles and dust floating in the air can trigger asthma.');
addPair('2.3', 'Siapakah yang lebih mudah mendapat bronkitis akut menurut nota tambahan?', 'Who is more at risk of acute bronchitis according to the extra notes?',
  'Kanak-kanak, orang tua dan individu yang mempunyai sistem imun yang lemah lebih berisiko.',
  'Children, older adults and people with weakened immune systems are at higher risk.');
addPair('2.3', 'Apakah perubahan pada alveolus yang dikaitkan dengan emfisema?', 'What change to the alveoli is associated with emphysema?',
  'Nota tambahan menyatakan bahawa batuk kronik boleh dikaitkan dengan kehilangan keanjalan alveolus, pengembangan dan kerosakan alveolus.',
  'The extra notes associate chronic coughing with loss of alveolar elasticity, expansion and damage to the alveoli.');
addPair('2.3', 'Apakah yang boleh dilakukan selepas emfisema berlaku menurut nota tambahan?', 'What can be done after emphysema develops according to the extra notes?',
  'Perubahan ini dinyatakan sebagai tidak boleh balik. Usaha memberi tumpuan kepada mencegah keadaan daripada bertambah buruk.',
  'The change is described as irreversible. Efforts focus on preventing the condition from getting worse.');

const bab2VideoFolder = 'https://onedrive.live.com/?id=%2Fpersonal%2F27a0390a73de9996%2FDocuments%2Fslide%2FSC%2FF3%2FChap%202%2Fvideo&listurl=%2Fpersonal%2F27a0390a73de9996%2FDocuments&ithint=folder&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8yN2EwMzkwYTczZGU5OTk2L0lnQ1dtZDV6Q2ptZ0lJQW5QZUFBQUFBQUFUTVdKbEZWYXN3M3V2YXpZNzJ6M0Nz';
const originalShowLinks = showLinks;
showLinks = function () {
  originalShowLinks();
  for (const [url, label] of [
    ['https://drive.google.com/file/d/1Xyqap2l3D0V5Q923AOB6-NTQfkbUtzVT/view', '📑 打开 F3 Bab 2 双语 Slides'],
    [bab2VideoFolder, '▶ F3 Bab 2 视频资料夹 · OneDrive']
  ]) {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = label;
    document.getElementById('resources').appendChild(a);
  }
};
showLinks();

document.getElementById('topicPicker').addEventListener('change', event => {
  const start = event.target.value === '2.1' ? 0 : steps.findIndex(step => step.part === event.target.value);
  if (start === undefined) return;
  summary = false;
  index = start;
  render();
});
