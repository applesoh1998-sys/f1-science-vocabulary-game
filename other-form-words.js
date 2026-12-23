// Form 2–5 science vocabulary. Malay | English | Chinese.
(() => {
  const chapters = [
    [2,1,'Biodiversiti · Biodiversity',`Biodiversiti|Biodiversity|生物多样性
Organisma|Organism|生物体
Habitat|Habitat|栖息地
Spesies|Species|物种
Mikroorganisma|Microorganism|微生物
Haiwan vertebrata|Vertebrate animal|脊椎动物
Haiwan invertebrata|Invertebrate animal|无脊椎动物
Mamalia|Mammal|哺乳动物
Reptilia|Reptile|爬行动物
Amfibia|Amphibian|两栖动物
Burung|Bird|鸟类
Ikan|Fish|鱼类
Serangga|Insect|昆虫
Tumbuhan berbunga|Flowering plant|开花植物
Tumbuhan tidak berbunga|Non-flowering plant|不开花植物
Monokotiledon|Monocotyledon|单子叶植物
Dikotiledon|Dicotyledon|双子叶植物
Pengelasan|Classification|分类
Pemuliharaan|Conservation|保育
Kepupusan|Extinction|灭绝`],
    [2,2,'Ekosistem · Ecosystem',`Ekosistem|Ecosystem|生态系统
Komuniti|Community|群落
Populasi|Population|种群
Habitat|Habitat|栖息地
Pengeluar|Producer|生产者
Pengguna primer|Primary consumer|初级消费者
Pengguna sekunder|Secondary consumer|次级消费者
Pengguna tertier|Tertiary consumer|三级消费者
Pengurai|Decomposer|分解者
Rantai makanan|Food chain|食物链
Siratan makanan|Food web|食物网
Piramid nombor|Pyramid of numbers|数量金字塔
Persaingan|Competition|竞争
Pemangsaan|Predation|捕食
Simbiosis|Symbiosis|共生
Mutualisme|Mutualism|互利共生
Komensalisme|Commensalism|片利共生
Parasitisme|Parasitism|寄生
Kitar nutrien|Nutrient cycle|养分循环
Keseimbangan alam|Balance of nature|自然平衡`],
    [2,3,'Nutrisi · Nutrition',`Nutrisi|Nutrition|营养
Karbohidrat|Carbohydrate|碳水化合物
Protein|Protein|蛋白质
Lemak|Fat|脂肪
Vitamin|Vitamin|维生素
Mineral|Mineral|矿物质
Pelawas|Fibre|纤维
Gizi seimbang|Balanced diet|均衡饮食
Nilai kalori|Calorific value|热值
Pencernaan|Digestion|消化
Enzim|Enzyme|酶
Amilase|Amylase|淀粉酶
Protease|Protease|蛋白酶
Lipase|Lipase|脂肪酶
Esofagus|Oesophagus|食道
Perut|Stomach|胃
Usus kecil|Small intestine|小肠
Vilus|Villus|绒毛
Penyerapan|Absorption|吸收
Penyahtinjaan|Defecation|排遗`],
    [2,4,'Kesihatan Manusia · Human Health',`Penyakit berjangkit|Infectious disease|传染病
Penyakit tidak berjangkit|Non-infectious disease|非传染病
Patogen|Pathogen|病原体
Vektor|Vector|病媒
Jangkitan|Infection|感染
Titisan air|Droplets|飞沫
Sentuhan|Contact|接触
Pencegahan|Prevention|预防
Pertahanan badan|Body defence|身体防御
Kulit|Skin|皮肤
Mukus|Mucus|黏液
Sel darah putih|White blood cell|白血细胞
Fagositosis|Phagocytosis|吞噬作用
Antibodi|Antibody|抗体
Antigen|Antigen|抗原
Keimunan|Immunity|免疫力
Vaksin|Vaccine|疫苗
Imunisasi|Immunisation|免疫接种
Keimunan aktif|Active immunity|主动免疫
Keimunan pasif|Passive immunity|被动免疫`],
    [2,5,'Air dan Larutan · Water and Solution',`Pelarut|Solvent|溶剂
Zat terlarut|Solute|溶质
Larutan|Solution|溶液
Ampaian|Suspension|悬浮液
Larutan tepu|Saturated solution|饱和溶液
Larutan cair|Dilute solution|稀溶液
Larutan pekat|Concentrated solution|浓溶液
Keterlarutan|Solubility|溶解度
Kadar pelarutan|Rate of dissolving|溶解速率
Pelarutan|Dissolving|溶解
Penyejatan|Evaporation|蒸发
Pendidihan|Boiling|沸腾
Pembekuan|Freezing|凝固
Peleburan|Melting|熔化
Penyulingan|Distillation|蒸馏
Penurasan|Filtration|过滤
Pengklorinan|Chlorination|氯化消毒
Penulenan air|Water purification|净水
Pencemaran air|Water pollution|水污染
Pelarut organik|Organic solvent|有机溶剂`],
    [3,1,'Rangsangan dan Gerak Balas · Stimuli and Responses',`Rangsangan|Stimulus|刺激
Gerak balas|Response|反应
Reseptor|Receptor|感受器
Efektor|Effector|效应器
Sistem saraf|Nervous system|神经系统
Otak|Brain|脑
Saraf tunjang|Spinal cord|脊髓
Neuron deria|Sensory neurone|感觉神经元
Neuron motor|Motor neurone|运动神经元
Tindakan refleks|Reflex action|反射动作
Arka refleks|Reflex arc|反射弧
Rangsangan cahaya|Light stimulus|光刺激
Kornea|Cornea|角膜
Iris|Iris|虹膜
Anak mata|Pupil|瞳孔
Retina|Retina|视网膜
Koklea|Cochlea|耳蜗
Fototropisme|Phototropism|向光性
Geotropisme|Geotropism|向地性
Hidrotropisme|Hydrotropism|向水性`],
    [3,2,'Respirasi · Respiration',`Respirasi|Respiration|呼吸
Sistem respirasi|Respiratory system|呼吸系统
Trakea|Trachea|气管
Bronkus|Bronchus|支气管
Bronkiol|Bronchiole|细支气管
Alveolus|Alveolus|肺泡
Peparu|Lungs|肺
Diafragma|Diaphragm|横膈膜
Otot interkosta|Intercostal muscles|肋间肌
Tarikan nafas|Inhalation|吸气
Hembusan nafas|Exhalation|呼气
Pertukaran gas|Gas exchange|气体交换
Resapan|Diffusion|扩散
Oksigen|Oxygen|氧气
Karbon dioksida|Carbon dioxide|二氧化碳
Hemoglobin|Haemoglobin|血红蛋白
Asma|Asthma|哮喘
Bronkitis|Bronchitis|支气管炎
Emfisema|Emphysema|肺气肿
Stoma|Stoma|气孔`],
    [3,3,'Pengangkutan · Transport',`Pengangkutan|Transport|运输
Sistem peredaran darah|Circulatory system|血液循环系统
Jantung|Heart|心脏
Atrium|Atrium|心房
Ventrikel|Ventricle|心室
Arteri|Artery|动脉
Vena|Vein|静脉
Kapilari darah|Blood capillary|毛细血管
Plasma darah|Blood plasma|血浆
Platlet|Platelet|血小板
Sel darah merah|Red blood cell|红血细胞
Sel darah putih|White blood cell|白血细胞
Tekanan darah|Blood pressure|血压
Peredaran pulmonari|Pulmonary circulation|肺循环
Peredaran sistemik|Systemic circulation|体循环
Xilem|Xylem|木质部
Floem|Phloem|韧皮部
Transpirasi|Transpiration|蒸腾作用
Gutasi|Guttation|吐水作用
Translokasi|Translocation|易位作用`],
    [3,4,'Kereaktifan Logam · Reactivity of Metals',`Mineral|Mineral|矿物
Unsur|Element|元素
Sebatian|Compound|化合物
Silikon dioksida|Silicon dioxide|二氧化硅
Kalsium karbonat|Calcium carbonate|碳酸钙
Oksida logam|Metal oxide|金属氧化物
Bijih|Ore|矿石
Logam|Metal|金属
Bukan logam|Non-metal|非金属
Kereaktifan|Reactivity|反应活性
Siri kereaktifan|Reactivity series|金属活动性顺序
Oksigen|Oxygen|氧气
Pengoksidaan|Oxidation|氧化
Penurunan|Reduction|还原
Pengekstrakan|Extraction|提取
Karbon|Carbon|碳
Ferum|Iron|铁
Aluminium|Aluminium|铝
Kuprum|Copper|铜
Magnesium|Magnesium|镁`],
    [3,5,'Termokimia · Thermochemistry',`Termokimia|Thermochemistry|热化学
Tindak balas|Reaction|反应
Eksotermik|Exothermic|放热的
Endotermik|Endothermic|吸热的
Haba|Heat|热
Suhu|Temperature|温度
Persekitaran|Surroundings|周围环境
Menyerap haba|Absorb heat|吸收热量
Membebaskan haba|Release heat|释放热量
Pembakaran|Combustion|燃烧
Respirasi sel|Cellular respiration|细胞呼吸
Fotosintesis|Photosynthesis|光合作用
Pelarutan|Dissolving|溶解
Peneutralan|Neutralisation|中和
Peleburan|Melting|熔化
Penyejatan|Evaporation|蒸发
Pemeluwapan|Condensation|液化
Pembekuan|Freezing|凝固
Perubahan suhu|Temperature change|温度变化
Pek sejuk|Cold pack|冷敷袋`],
    [4,1,'Langkah Keselamatan di dalam Makmal · Laboratory Safety',`Peralatan perlindungan diri|Personal protective equipment|个人防护装备
Gogal keselamatan|Safety goggles|护目镜
Sarung tangan|Gloves|手套
Jas makmal|Lab coat|实验袍
Kebuk wasap|Fume chamber|通风橱
Kabinet aliran lamina|Laminar flow cabinet|层流柜
Pencuci mata|Eyewash station|洗眼器
Penyiram kecemasan|Safety shower|紧急淋浴器
Sisa biologi|Biological waste|生物废物
Sisa tajam|Sharps waste|尖锐废物
Picagari|Syringe|注射器
Bekas sisa|Waste container|废物容器
Autoklaf|Autoclave|高压灭菌器
Pencemaran|Contamination|污染
Kemalangan|Accident|意外
Tumpahan|Spill|溢漏
Bahan kimia|Chemical substance|化学物质
Pelupusan|Disposal|处置
Kecemasan|Emergency|紧急情况
Prosedur keselamatan|Safety procedure|安全程序`],
    [4,2,'Bantuan Kecemasan · Emergency Assistance',`Bantuan kecemasan|Emergency assistance|紧急援助
Pertolongan cemas|First aid|急救
Mangsa|Victim|伤者
Resusitasi kardiopulmonari|Cardiopulmonary resuscitation|心肺复苏术
Salur pernafasan|Airway|呼吸道
Pernafasan|Breathing|呼吸
Denyutan nadi|Pulse|脉搏
Tekanan dada|Chest compressions|胸外按压
Bantuan pernafasan|Rescue breathing|人工呼吸
Defibrilator|Defibrillator|除颤器
Tercekik|Choking|哽塞
Salur udara tersumbat|Blocked airway|气道阻塞
Tujahan abdomen|Abdominal thrusts|腹部冲击法
Tidak sedarkan diri|Unconscious|失去意识
Kecederaan|Injury|受伤
Ambulans|Ambulance|救护车
Bantuan perubatan|Medical assistance|医疗援助
Keselamatan tempat kejadian|Scene safety|现场安全
Oksigen|Oxygen|氧气
Pemulihan|Recovery|恢复`],
    [4,3,'Teknik Mengukur Parameter Kesihatan Badan · Health Parameters',`Parameter kesihatan|Health parameter|健康参数
Suhu badan|Body temperature|体温
Termometer|Thermometer|温度计
Termometer klinik|Clinical thermometer|临床温度计
Termometer inframerah|Infrared thermometer|红外线温度计
Termometer rektal|Rectal thermometer|直肠温度计
Denyutan nadi|Pulse rate|脉搏
Kadar denyutan nadi|Pulse rate|脉搏率
Arteri radial|Radial artery|桡动脉
Tekanan darah|Blood pressure|血压
Sistolik|Systolic|收缩压
Diastolik|Diastolic|舒张压
Sfigmomanometer|Sphygmomanometer|血压计
Indeks jisim badan|Body mass index|身体质量指数
Jisim badan|Body mass|体重
Ketinggian|Height|身高
Obesiti|Obesity|肥胖
Kurang berat badan|Underweight|体重过轻
Berat badan normal|Normal weight|正常体重
Denyutan seminit|Beats per minute|每分钟心跳次数`],
    [4,4,'Teknologi Hijau · Green Technology',`Teknologi hijau|Green technology|绿色科技
Kelestarian|Sustainability|可持续性
Alam sekitar|Environment|环境
Jejak karbon|Carbon footprint|碳足迹
Tenaga boleh baharu|Renewable energy|可再生能源
Tenaga suria|Solar energy|太阳能
Tenaga angin|Wind energy|风能
Hidroelektrik|Hydroelectricity|水力发电
Bahan api fosil|Fossil fuel|化石燃料
Gas rumah hijau|Greenhouse gas|温室气体
Pemanasan global|Global warming|全球暖化
Perubahan iklim|Climate change|气候变化
Pengangkutan hijau|Green transport|绿色交通
Bangunan hijau|Green building|绿色建筑
Pengurusan sisa|Waste management|废物管理
Air sisa|Wastewater|废水
Kitar semula|Recycle|循环再造
Guna semula|Reuse|再使用
Penjimatan tenaga|Energy conservation|节约能源
Pencemaran|Pollution|污染`],
    [4,5,'Genetik · Genetics',`Genetik|Genetics|遗传学
Pewarisan|Inheritance|遗传
Gen|Gene|基因
Kromosom|Chromosome|染色体
DNA|DNA|脱氧核糖核酸
Alel|Allele|等位基因
Dominan|Dominant|显性
Resesif|Recessive|隐性
Genotip|Genotype|基因型
Fenotip|Phenotype|表现型
Homozigot|Homozygous|纯合子
Heterozigot|Heterozygous|杂合子
Gamet|Gamete|配子
Zigot|Zygote|合子
Mitosis|Mitosis|有丝分裂
Meiosis|Meiosis|减数分裂
Variasi|Variation|变异
Mutasi|Mutation|突变
Kromosom seks|Sex chromosome|性染色体
Autosom|Autosome|常染色体`],
    [5,1,'Mikroorganisma · Microorganisms',`Mikroorganisma|Microorganism|微生物
Bakteria|Bacteria|细菌
Virus|Virus|病毒
Fungi|Fungi|真菌
Protozoa|Protozoa|原生动物
Alga|Algae|藻类
Yis|Yeast|酵母菌
Ameba|Amoeba|变形虫
Paramesium|Paramecium|草履虫
Saprofit|Saprophyte|腐生生物
Patogen|Pathogen|病原体
Vektor|Vector|病媒
Penyakit berjangkit|Infectious disease|传染病
Antibiotik|Antibiotic|抗生素
Antibodi|Antibody|抗体
Vaksin|Vaccine|疫苗
Bioteknologi|Biotechnology|生物技术
Penguraian|Decomposition|分解
Imuniti|Immunity|免疫力
Pembiakan|Reproduction|繁殖`],
    [5,2,'Nutrisi dan Teknologi Makanan · Nutrition and Food Technology',`Nutrisi|Nutrition|营养
Makronutrien|Macronutrient|大量元素
Mikronutrien|Micronutrient|微量元素
Nitrogen|Nitrogen|氮
Fosforus|Phosphorus|磷
Kalium|Potassium|钾
Klorosis|Chlorosis|黄化
Baja|Fertiliser|肥料
Baja organik|Organic fertiliser|有机肥料
Hidroponik|Hydroponics|水耕法
Aeroponik|Aeroponics|雾耕法
Kualiti makanan|Food quality|食物品质
Pengeluaran makanan|Food production|食品生产
Pemprosesan makanan|Food processing|食品加工
Pempasteuran|Pasteurisation|巴氏消毒法
Penyejukbekuan|Freezing|冷冻
Pendehidratan|Dehydration|脱水
Pengawet|Preservative|防腐剂
Pengemulsi|Emulsifier|乳化剂
Keselamatan makanan|Food safety|食品安全`],
    [5,3,'Kelestarian Alam Sekitar · Environmental Sustainability',`Kelestarian|Sustainability|可持续性
Alam sekitar|Environment|环境
Jejak karbon|Carbon footprint|碳足迹
Gas rumah hijau|Greenhouse gas|温室气体
Kesan rumah hijau|Greenhouse effect|温室效应
Pemanasan global|Global warming|全球暖化
Perubahan iklim|Climate change|气候变化
Pencemaran air|Water pollution|水污染
Pencemaran udara|Air pollution|空气污染
Eutrofikasi|Eutrophication|富营养化
Keperluan oksigen biokimia|Biochemical oxygen demand|生化需氧量
Sisa domestik|Domestic waste|生活废物
Sisa industri|Industrial waste|工业废物
Pengasingan sisa|Waste segregation|垃圾分类
Kitar semula|Recycling|循环再造
Kompos|Compost|堆肥
Pemeliharaan|Preservation|保护
Pemuliharaan|Conservation|保育
Teknologi hijau|Green technology|绿色科技
Sektor tenaga|Energy sector|能源领域`],
    [5,4,'Kadar Tindak Balas · Rate of Reaction',`Kadar tindak balas|Rate of reaction|反应速率
Tindak balas kimia|Chemical reaction|化学反应
Reaktan|Reactant|反应物
Hasil tindak balas|Product|生成物
Masa tindak balas|Reaction time|反应时间
Kepekatan|Concentration|浓度
Suhu|Temperature|温度
Luas permukaan|Surface area|表面积
Mangkin|Catalyst|催化剂
Pemangkinan|Catalysis|催化作用
Tenaga pengaktifan|Activation energy|活化能
Perlanggaran berkesan|Effective collision|有效碰撞
Teori perlanggaran|Collision theory|碰撞理论
Zarah|Particle|粒子
Frekuensi|Frequency|频率
Kadar purata|Average rate|平均速率
Kadar seketika|Instantaneous rate|瞬时速率
Isi padu gas|Gas volume|气体体积
Jisim bahan|Mass of substance|物质质量
Graf|Graph|图表`],
    [5,5,'Sebatian Karbon · Carbon Compounds',`Sebatian karbon|Carbon compound|碳化合物
Sebatian organik|Organic compound|有机化合物
Sebatian bukan organik|Inorganic compound|无机化合物
Hidrokarbon|Hydrocarbon|碳氢化合物
Hidrokarbon tepu|Saturated hydrocarbon|饱和碳氢化合物
Hidrokarbon tak tepu|Unsaturated hydrocarbon|不饱和碳氢化合物
Alkana|Alkane|烷烃
Alkena|Alkene|烯烃
Metana|Methane|甲烷
Etana|Ethane|乙烷
Etena|Ethene|乙烯
Alkohol|Alcohol|醇
Etanol|Ethanol|乙醇
Asid etanoik|Ethanoic acid|乙酸
Ester|Ester|酯
Minyak sawit|Palm oil|棕榈油
Asid lemak|Fatty acid|脂肪酸
Gliserol|Glycerol|甘油
Pengesteran|Esterification|酯化
Pengoksidaan|Oxidation|氧化`]
  ];
  window.WORD_SETS = chapters.map(([form, bab, title, rows]) => ({
    form, chapter: `Bab ${bab}`, part: 1, title, label: 'Vocabulary Set 1',
    description: '马来文、英文与华文课堂词汇',
    words: rows.split('\n').map(row => { const [bm, en, zh] = row.split('|'); return { bm, en, zh }; })
  }));
})();
