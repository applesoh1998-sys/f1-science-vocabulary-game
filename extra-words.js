// Curated from the Form 1 student science slides. Each line is Malay | English | Chinese.
(() => {
  const sets = [
    [1, 4, 'Introduction to Science', `Sains|Science|科学
Kajian|Investigation|研究
Sistematik|Systematic|有系统的
Fenomena|Phenomenon|现象
Fenomena alam|Natural phenomenon|自然现象
Pertumbuhan|Growth|成长
Pembentukan pelangi|Formation of a rainbow|彩虹的形成
Peleburan ais|Melting of ice|冰的融化
Kepentingan|Importance|重要性
Perubatan|Medicine|医药
Teknologi|Technology|科技
Merawat|Treat|治疗
Penyakit|Disease|疾病
Berkesan|Effective|有效的
Perindustrian|Industrialisation|工业化
Biologi|Biology|生物学
Fizik|Physics|物理学
Kimia|Chemistry|化学
Jirim|Matter|物质
Jurutera|Engineer|工程师`],
    [1, 5, 'Measurement and Errors', `Ralat|Error|误差
Pemerhati|Observer|观察者
Ralat sifar|Zero error|零误差
Ralat paralaks|Parallax error|视差
Mengendalikan|Handle|操作
Bacaan purata|Average reading|平均读数
Berserenjang|Perpendicular|垂直
Mempengaruhi|Affect|影响
Ayunan|Oscillation|振荡
Lengkap|Complete|完整的
Hubungan|Relationship|关系
Sudut|Angle|角度
Bahan|Material|材料
Radas|Apparatus|实验器具
Jam randik|Stopwatch|秒表
Panjang|Length|长度
Luas|Area|面积
Jisim|Mass|质量
Isi padu|Volume|体积
Suhu|Temperature|温度`],
    [1, 6, 'Density', `Ketumpatan|Density|密度
Jisim|Mass|质量
Isi padu|Volume|体积
Kurang tumpat|Less dense|密度较低
Lebih tumpat|Denser|密度较高
Terapung|Float|浮起
Tenggelam|Sink|下沉
Urutan menurun|Descending order|降序
Larutan|Solution|溶液
Eksperimen|Experiment|实验
Pekat|Concentrated|浓的
Plastisin|Plasticine|橡皮泥
Aplikasi|Application|应用
Belon udara panas|Hot air balloon|热气球
Penyiasatan|Investigation|调查
Air|Water|水
Minyak|Oil|油
Menyukat|Measure|测量
Silinder penyukat|Measuring cylinder|量筒
Neraca elektronik|Electronic balance|电子天平`],
    [2, 1, 'Cells and Cell Structure', `Sel|Cell|细胞
Unit asas|Basic unit|基本单位
Struktur|Structure|结构
Fungsi|Function|功能
Rangsangan|Stimulus|刺激
Berterusan|Continuously|持续地
Pembahagian sel|Cell division|细胞分裂
Sel kanser|Cancer cell|癌细胞
Sel haiwan|Animal cell|动物细胞
Sel tumbuhan|Plant cell|植物细胞
Membran sel|Cell membrane|细胞膜
Nukleus|Nucleus|细胞核
Sitoplasma|Cytoplasm|细胞质
Mitokondria|Mitochondrion|线粒体
Vakuol|Vacuole|液泡
Dinding sel|Cell wall|细胞壁
Kloroplas|Chloroplast|叶绿体
Mengawal|Control|控制
Tindak balas kimia|Chemical reaction|化学反应
Fotosintesis|Photosynthesis|光合作用`],
    [2, 2, 'Cell Organisation', `Unisel|Unicellular|单细胞的
Multisel|Multicellular|多细胞的
Aquatik|Aquatic|水生的
Paramesium|Paramecium|草履虫
Ameba|Amoeba|变形虫
Yis|Yeast|酵母菌
Euglena|Euglena|眼虫
Pleurokokkus|Pleurococcus|小球藻类
Klamidomonas|Chlamydomonas|衣藻
Hidra|Hydra|水螅
Spirogira|Spirogyra|水绵
Sel saraf|Nerve cell|神经细胞
Sel darah merah|Red blood cell|红血细胞
Sel darah putih|White blood cell|白血细胞
Sel epitelium|Epithelial cell|上皮细胞
Sel sperma|Sperm cell|精细胞
Sel otot|Muscle cell|肌肉细胞
Tisu|Tissue|组织
Organ|Organ|器官
Organisma|Organism|生物体`],
    [2, 3, 'Respiration and Photosynthesis', `Respirasi sel|Cellular respiration|细胞呼吸
Glukosa|Glucose|葡萄糖
Oksigen|Oxygen|氧气
Karbon dioksida|Carbon dioxide|二氧化碳
Tenaga|Energy|能量
Pengecutan|Contraction|收缩
Pengenduran|Relaxation|舒张
Fotosintesis|Photosynthesis|光合作用
Klorofil|Chlorophyll|叶绿素
Menyerap|Absorb|吸收
Membekalkan tenaga|Supply energy|供应能量
Membiak|Reproduce|繁殖
Bergerak|Move|移动
Berpeluh|Sweat|排汗
Bernafas|Breathe|呼吸
Berkumuh|Excrete|排泄
Rangsangan|Stimulus|刺激
Berespirasi|Respire|进行呼吸
Menyingkirkan|Remove|排出
Tisu otot|Muscle tissue|肌肉组织`],
    [3, 1, 'Homeostasis in Humans', `Homeostasis|Homeostasis|体内平衡
Persekitaran dalam|Internal environment|内部环境
Seimbang|Balanced|平衡的
Stabil|Stable|稳定的
Kawal atur kandungan air|Water regulation|水分调节
Suhu badan|Body temperature|体温
Sistem perkumuhan|Excretory system|排泄系统
Sistem endokrin|Endocrine system|内分泌系统
Ginjal|Kidneys|肾脏
Otak|Brain|脑
Meningkat|Increase|上升
Menurun|Decrease|下降
Mekanisme pembetulan|Corrective mechanism|纠正机制
Air kencing|Urine|尿液
Berasa dahaga|Feel thirsty|感到口渴
Otot rangka|Skeletal muscle|骨骼肌
Salur darah|Blood vessel|血管
Mengembang|Dilate|扩张
Mengecut|Constrict|收缩
Kelenjar peluh|Sweat gland|汗腺`],
    [3, 2, 'Homeostasis in Animals and Plants', `Bulu roma|Body hair|体毛
Menegak|Stand erect|竖立
Condong|Lie flat|伏平
Menggigil|Shiver|发抖
Peluh|Sweat|汗
Menjilat bulu|Lick fur|舔毛
Mengipaskan telinga|Flap ears|扇动耳朵
Berteduh|Shelter in the shade|在阴凉处休息
Menjelirkan lidah|Stick out the tongue|伸出舌头
Berendam|Immerse|浸泡
Bendalir|Mucus|黏液
Kadar metabolisme|Metabolic rate|代谢率
Lapisan lemak|Fat layer|脂肪层
Berhibernasi|Hibernate|冬眠
Transpirasi|Transpiration|蒸腾作用
Wap air|Water vapour|水蒸气
Stoma|Stoma|气孔
Sel pengawal|Guard cell|保卫细胞
Penyejatan|Evaporation|蒸发
Pertukaran gas|Gas exchange|气体交换`],
    [4, 1, 'Sexual and Asexual Reproduction', `Pembiakan|Reproduction|繁殖
Pembiakan seks|Sexual reproduction|有性生殖
Pembiakan aseks|Asexual reproduction|无性生殖
Gamet|Gamete|配子
Sel pembiakan|Reproductive cell|生殖细胞
Persenyawaan|Fertilisation|受精
Variasi|Variation|变异
Generasi baharu|New generation|新一代
Kepupusan|Extinction|灭绝
Pembelahan dedua|Binary fission|二分裂
Pertunasan|Budding|出芽生殖
Penjanaan semula|Regeneration|再生
Pembentukan spora|Spore formation|孢子形成
Pembiakan vegetatif|Vegetative reproduction|营养繁殖
Persenyawaan dalam|Internal fertilisation|体内受精
Persenyawaan luar|External fertilisation|体外受精
Induk|Parent|亲体
Anak|Offspring|后代
Gamet jantan|Male gamete|雄配子
Gamet betina|Female gamete|雌配子`],
    [4, 2, 'Human Reproduction', `Sistem pembiakan|Reproductive system|生殖系统
Testis|Testis|睾丸
Skrotum|Scrotum|阴囊
Sperma|Sperm|精子
Ovum|Ovum|卵细胞
Ovari|Ovary|卵巢
Uterus|Uterus|子宫
Tiub Falopio|Fallopian tube|输卵管
Serviks|Cervix|子宫颈
Faraj|Vagina|阴道
Akil baligh|Puberty|青春期
Hormon|Hormone|激素
Kitaran haid|Menstrual cycle|月经周期
Haid|Menstruation|月经
Lapisan rahim|Uterine lining|子宫内膜
Fasa pemulihan|Repair phase|修复期
Fasa subur|Fertile phase|易孕期
Ovulasi|Ovulation|排卵
Fasa prahaid|Premenstrual phase|经前期
Menopaus|Menopause|更年期`],
    [4, 3, 'Fertilisation and Hygiene', `Zigot|Zygote|合子
Embrio|Embryo|胚胎
Fetus|Foetus|胎儿
Implantasi|Implantation|着床
Plasenta|Placenta|胎盘
Tali pusat|Umbilical cord|脐带
Cecair amnion|Amniotic fluid|羊水
Perkembangan|Development|发育
Hamil|Pregnant|怀孕
Kebersihan diri|Personal hygiene|个人卫生
Tuala wanita|Sanitary pad|卫生棉
Jangkitan|Infection|感染
Mikroorganisma|Microorganism|微生物
Bakteria|Bacteria|细菌
Virus|Virus|病毒
Kulat|Fungus|真菌
Ketidakseimbangan hormon|Hormonal imbalance|激素失衡
Tekanan mental|Mental stress|精神压力
Ketidaksuburan|Infertility|不孕
Anemia|Anaemia|贫血`],
    [5, 1, 'Matter and Its Properties', `Jirim|Matter|物质
Memenuhi ruang|Occupy space|占据空间
Jisim|Mass|质量
Zarah|Particle|粒子
Tenaga kinetik|Kinetic energy|动能
Isi padu|Volume|体积
Tetap|Fixed|固定的
Bergetar|Vibrate|振动
Pepejal|Solid|固体
Cecair|Liquid|液体
Gas|Gas|气体
Bebas|Freely|自由地
Berlanggar|Collide|碰撞
Resapan|Diffusion|扩散
Peleburan|Melting|熔化
Pembekuan|Freezing|凝固
Pendidihan|Boiling|沸腾
Penyejatan|Evaporation|蒸发
Kondensasi|Condensation|凝结
Pemejalwapan|Sublimation|升华`],
    [5, 2, 'Changes of State', `Sifat fizik|Physical properties|物理性质
Sifat kimia|Chemical properties|化学性质
Bahan baharu|New substance|新物质
Boleh balik|Reversible|可逆的
Tidak boleh balik|Irreversible|不可逆的
Takat didih|Boiling point|沸点
Takat lebur|Melting point|熔点
Kadar keterlarutan|Solubility|溶解度
Kekonduksian haba|Thermal conductivity|导热性
Ketumpatan|Density|密度
Pengaratan|Rusting|生锈
Kebolehbakaran|Flammability|可燃性
Penguraian|Decomposition|分解
Asid|Acid|酸
Alkali|Alkali|碱
Air kapur|Limewater|石灰水
Tindak balas|Reaction|反应
Susunan zarah|Arrangement of particles|粒子排列
Kebolehmampatan|Compressibility|可压缩性
Keadaan jirim|State of matter|物质状态`]
  ];
  window.WORD_SETS.push(...sets.map(([bab, part, title, rows]) => ({
    id: `bab-${bab}-part-${part}`, chapter: `Bab ${bab}`, part,
    title, label: `Vocabulary Set ${part}`, description: '马来文、英文与华文课堂词汇',
    words: rows.split('\n').map(row => { const [bm, en, zh] = row.split('|'); return { bm, en, zh }; })
  })));
})();
