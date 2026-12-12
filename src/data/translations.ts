export type Lang = 'fr' | 'ar' | 'en';

export type SpecialtyId =
  | 'biochimie'
  | 'hematologie'
  | 'hemostase'
  | 'hormonologie'
  | 'immunologie'
  | 'bacteriologie'
  | 'parasitologie'
  | 'serologie'
  | 'biologie-moleculaire'
  | 'marqueurs-tumoraux'
  | 'dosages-vitaminiques';

export interface SpecialtyItem {
  id: SpecialtyId;
  icon: string;
  name: Record<Lang, string>;
  shortDesc: Record<Lang, string>;
  fasting: Record<Lang, string>;
  turnaround: Record<Lang, string>;
  exams: Record<Lang, string[]>;
  prepNote: Record<Lang, string>;
}

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: 'biochimie',
    icon: 'science',
    name: {
      fr: 'Biochimie',
      ar: 'الكيمياء الحيوية',
      en: 'Biochemistry',
    },
    shortDesc: {
      fr: 'Bilans rénaux, hépatiques, lipidiques, ionogrammes et suivi glycémique.',
      ar: 'فحوصات الكلى والكبد والدهون والشوارد ومتابعة السكري.',
      en: 'Renal, hepatic, lipid, electrolyte panels and glycemic monitoring.',
    },
    fasting: {
      fr: 'À jeun 8 à 12h (pour glycémie & bilan lipidique)',
      ar: 'صيام 8 إلى 12 ساعة (للسكري والدهون)',
      en: '8–12h fasting (for glucose & lipid panels)',
    },
    turnaround: {
      fr: 'Résultats le jour même',
      ar: 'النتائج في نفس اليوم',
      en: 'Same-day results',
    },
    exams: {
      fr: ['Glycémie à jeun & HbA1c', 'Bilan lipidique complet (CT, HDL, LDL, TG)', 'Bilan rénal (Urée, Créatinine, Acide urique)', 'Bilan hépatique (ASAT, ALAT, GGT, PAL, Bilirubine)', 'Ionogramme sanguin & Calcémie'],
      ar: ['سكر الدم الصائم والخضاب السكري HbA1c', 'تحليل الدهون الشامل', 'وظائف الكلى (اليوريا، الكرياتينين، حمض اليوريك)', 'وظائف الكبد (ASAT, ALAT, GGT, البيليروبين)', 'شوارد الدم والكالسيوم'],
      en: ['Fasting Glucose & HbA1c', 'Complete Lipid Profile (TC, HDL, LDL, TG)', 'Renal Panel (Urea, Creatinine, Uric Acid)', 'Hepatic Panel (AST, ALT, GGT, ALP, Bilirubin)', 'Serum Electrolytes & Calcium'],
    },
    prepNote: {
      fr: 'Boire uniquement de l’eau plate pendant le jeûne. Éviter les repas riches la veille au soir.',
      ar: 'يُسمح بشرب الماء فقط أثناء الصيام. يُنصح بتجنب الوجبات الدسمة في الليلة السابقة.',
      en: 'Plain water is permitted during fasting. Avoid heavy meals the evening prior.',
    },
  },
  {
    id: 'hematologie',
    icon: 'water_drop',
    name: {
      fr: 'Hématologie',
      ar: 'أمراض الدم',
      en: 'Hematology',
    },
    shortDesc: {
      fr: 'Numération formule sanguine (NFS), frottis sanguins et bilans d’anémie.',
      ar: 'تعداد الدم الكامل (NFS)، لطاخة الدم وفحوصات فقر الدم.',
      en: 'Complete blood count (CBC), blood smears, and anemia workups.',
    },
    fasting: {
      fr: 'Jeûne non obligatoire (sauf bilan martial associé)',
      ar: 'الصيام غير إلزامي (باستثناء فحص الحديد)',
      en: 'Fasting not required (unless paired with iron panel)',
    },
    turnaround: {
      fr: '2 à 4 heures (jour même)',
      ar: 'من ساعتين إلى 4 ساعات (نفس اليوم)',
      en: '2–4 hours (same day)',
    },
    exams: {
      fr: ['Numération Formule Sanguine (NFS / FNS)', 'Vitesse de sédimentation (VS) & Réticulocytes', 'Frottis sanguin sur lame', 'Groupage sanguin ABO-Rhésus & Phénotype', 'Bilan martial (Fer sérique, Ferritine, CTF)'],
      ar: ['تعداد الدم الكامل (FNS)', 'سرعة الترسيب والشبكات', 'لطاخة الدم المجهرية', 'فصيلة الدم ABO-Rh', 'فحص الحديد والفيريتين'],
      en: ['Complete Blood Count (CBC)', 'ESR & Reticulocyte Count', 'Peripheral Blood Smear', 'ABO-Rh Blood Grouping & Phenotype', 'Iron Studies (Serum Iron, Ferritin, TIBC)'],
    },
    prepNote: {
      fr: 'Signalez tout traitement anticoagulant ou supplémentation en fer récente à l’accueil.',
      ar: 'يرجى إبلاغ الاستقبال بأي علاج مضاد للتخثر أو مكملات حديد حديثة.',
      en: 'Please inform the desk of any recent anticoagulants or iron supplements.',
    },
  },
  {
    id: 'hemostase',
    icon: 'clinical_notes',
    name: {
      fr: 'Hémostase',
      ar: 'تخثر الدم',
      en: 'Hemostasis',
    },
    shortDesc: {
      fr: 'Exploration de la coagulation (TP, TCA, INR, fibrinogène, D-dimères).',
      ar: 'فحوصات تخثر الدم (TP، TCA، INR، الفيبرينوجين، D-dimères).',
      en: 'Coagulation testing (PT, aPTT, INR, fibrinogen, D-dimers).',
    },
    fasting: {
      fr: 'Jeûne léger conseillé (2–4h)',
      ar: 'يُفضل صيام خفيف (2 إلى 4 ساعات)',
      en: 'Light fasting recommended (2–4h)',
    },
    turnaround: {
      fr: 'Résultats le jour même',
      ar: 'النتائج في نفس اليوم',
      en: 'Same-day results',
    },
    exams: {
      fr: ['Taux de Prothrombine (TP) & INR', 'Temps de Céphaline Activée (TCA)', 'Fibrinogène', 'D-dimères quantitatifs', 'Bilan pré-opératoire complet'],
      ar: ['نسبة البروثرومبين (TP) و INR', 'زمن الثرومبوبلاستين الجزئي (TCA)', 'الفيبرينوجين', 'تحليل D-dimères الكمي', 'فحص ما قبل الجراحة'],
      en: ['Prothrombin Time (PT) & INR', 'Activated Partial Thromboplastin Time (aPTT)', 'Fibrinogen', 'Quantitative D-dimers', 'Pre-operative Coagulation Screen'],
    },
    prepNote: {
      fr: 'Pour le suivi des AVK (INR), effectuez le prélèvement de préférence à heure fixe le matin avant la prise.',
      ar: 'لمتابعة مضادات التخثر (INR)، يفضل إجراء السحب صباحاً قبل تناول الجرعة.',
      en: 'For anticoagulant monitoring (INR), schedule morning sampling at a consistent time before dosing.',
    },
  },
  {
    id: 'hormonologie',
    icon: 'labs',
    name: {
      fr: 'Hormonologie',
      ar: 'الهرمونات',
      en: 'Hormonology',
    },
    shortDesc: {
      fr: 'Bilans thyroïdiens, fertilité, axes endocriniens et suivi de grossesse.',
      ar: 'تحاليل الغدة الدرقية، الخصوبة، الغدد الصماء ومتابعة الحمل.',
      en: 'Thyroid panels, fertility, endocrine axes, and pregnancy monitoring.',
    },
    fasting: {
      fr: 'Matin entre 07h30 et 10h00 recommandé',
      ar: 'يفضل السحب صباحاً بين 07:30 و 10:00',
      en: 'Morning collection (07:30–10:00) recommended',
    },
    turnaround: {
      fr: 'Jour même à 24 heures',
      ar: 'نفس اليوم إلى 24 ساعة',
      en: 'Same day to 24 hours',
    },
    exams: {
      fr: ['Bilan thyroïdien (TSH, FT3, FT4)', 'Bilan de fertilité (FSH, LH, Œstradiol, Progestérone, AMH)', 'Prolactine (au repos 20 min) & Testostérone', 'Cortisol matinal & ACTH', 'Bêta-HCG quantitatif'],
      ar: ['فحص الغدة الدرقية (TSH, FT3, FT4)', 'فحوصات الخصوبة (FSH, LH, AMH)', 'البرولاكتين والتستوستيرون', 'الكورتيزول الصباحي', 'هرمون الحمل الكمي (Beta-HCG)'],
      en: ['Thyroid Panel (TSH, FT3, FT4)', 'Fertility Hormones (FSH, LH, Estradiol, AMH)', 'Prolactin (after 20m rest) & Testosterone', 'Morning Cortisol & ACTH', 'Quantitative Beta-hCG'],
    },
    prepNote: {
      fr: 'Pour la prolactine et le cortisol, un repos de 20 minutes au laboratoire est observé avant le prélèvement.',
      ar: 'لتحاليل البرولاكتين والكورتيزول، يُنصح بالراحة لمدة 20 دقيقة قبل السحب.',
      en: 'Prolactin and cortisol tests require a calm 20-minute rest period prior to venipuncture.',
    },
  },
  {
    id: 'immunologie',
    icon: 'shield',
    name: {
      fr: 'Immunologie',
      ar: 'المناعة',
      en: 'Immunology',
    },
    shortDesc: {
      fr: 'Recherche d’auto-anticorps, bilans allergologiques et profils immunitaires.',
      ar: 'البحث عن الأجسام المضادة الذاتية، فحوصات الحساسية والمناعة.',
      en: 'Autoantibody screening, allergy testing, and immune profiling.',
    },
    fasting: {
      fr: 'Jeûne non obligatoire',
      ar: 'الصيام غير إلزامي',
      en: 'Fasting not required',
    },
    turnaround: {
      fr: '24 à 72 heures selon le panel',
      ar: '24 إلى 72 ساعة حسب الفحص',
      en: '24–72 hours depending on panel',
    },
    exams: {
      fr: ['Anticorps antinucléaires (AAN / ANA) & Anti-DNA', 'Facteur rhumatoïde & Anti-CCP', 'Sérologie cœliaque (Anti-transglutaminase IgA/IgG)', 'IgE totales et allergènes spécifiques', 'Électrophorèse des protéines sériques'],
      ar: ['الأجسام المضادة للنواة (ANA)', 'العامل الروماتويدي و Anti-CCP', 'فحص حساسية الغلوتين (السيلياك)', 'فحوصات الحساسية IgE', 'الرحلان الكهربائي لبروتينات المصل'],
      en: ['Antinuclear Antibodies (ANA) & Anti-dsDNA', 'Rheumatoid Factor & Anti-CCP', 'Celiac Panel (Anti-tTG IgA/IgG)', 'Total & Specific IgE Allergy Panels', 'Serum Protein Electrophoresis'],
    },
    prepNote: {
      fr: 'Pensez à apporter vos anciens résultats immunologiques pour le suivi comparatif.',
      ar: 'يرجى إحضار النتائج السابقة للمقارنة والمتابعة الطبية.',
      en: 'Bring any previous immunology reports for longitudinal comparison.',
    },
  },
  {
    id: 'bacteriologie',
    icon: 'biotech',
    name: {
      fr: 'Bactériologie',
      ar: 'البكتيريا والميكروبيولوجيا',
      en: 'Bacteriology',
    },
    shortDesc: {
      fr: 'ECBU, prélèvements microbiologiques, cultures et antibiogrammes.',
      ar: 'فحص البول البكتيري (ECBU)، المزارع واختبار حساسية المضادات الحيوية.',
      en: 'Urine cultures (ECBU), microbiological swabs, and antibiograms.',
    },
    fasting: {
      fr: 'Avant toute prise d’antibiotiques',
      ar: 'يجب إجراء الفحص قبل تناول المضادات الحيوية',
      en: 'Before starting any antibiotic therapy',
    },
    turnaround: {
      fr: '48 à 72 heures (culture & antibiogramme)',
      ar: '48 إلى 72 ساعة (الزرع ومضادات الحيوية)',
      en: '48–72 hours (culture & sensitivity)',
    },
    exams: {
      fr: ['ECBU (Examen Cytobactériologique des Urines)', 'Prélèvement vaginal, urétral ou de gorge', 'Coproculture & Hémocultures', 'Antibiogramme complet avec CMI', 'Recherche de Mycoplasmes & Chlamydia'],
      ar: ['الفحص البكتيري للبول (ECBU)', 'مسحات مهبلية أو حلقية', 'زرع البراز وزرع الدم', 'اختبار حساسية المضادات الحيوية', 'البحث عن الميكوبلازما والكلاميديا'],
      en: ['Urine Culture & Microscopy (ECBU)', 'Throat, Vaginal & Urethral Swabs', 'Stool & Blood Cultures', 'Complete Antibiogram Sensitivity', 'Mycoplasma & Chlamydia Screening'],
    },
    prepNote: {
      fr: 'Pour l’ECBU, recueillez les premières urines du matin en flacon stérile après toilette locale soigneuse.',
      ar: 'لفحص البول، يُجمع البول الصباحي الأول في عبوة معقمة بعد التنظيف الموضعي.',
      en: 'For urine culture, collect mid-stream first morning urine in a sterile container after cleansing.',
    },
  },
  {
    id: 'parasitologie',
    icon: 'bug_report',
    name: {
      fr: 'Parasitologie',
      ar: 'الطفيليات والفطريات',
      en: 'Parasitology',
    },
    shortDesc: {
      fr: 'Examens parasitologiques directs et recherches mycologiques ciblées.',
      ar: 'فحوصات الطفيليات المباشرة والبحث المخبري عن الفطريات.',
      en: 'Direct parasitological exams and targeted mycological investigations.',
    },
    fasting: {
      fr: 'Sans condition de jeûne',
      ar: 'لا يتطلب الصيام',
      en: 'No fasting required',
    },
    turnaround: {
      fr: 'Jour même (direct) / 5–15 jours (culture mycologique)',
      ar: 'نفس اليوم (مباشر) / 5 إلى 15 يوماً (زرع الفطريات)',
      en: 'Same day (direct) / 5–15 days (fungal culture)',
    },
    exams: {
      fr: ['Examen parasitologique des selles (EPS)', 'Scotch-test (recherche d’oxyures)', 'Prélèvement mycologique (peau, ongles, cuir chevelu)', 'Recherche de levures et dermatophytes', 'Sérologies parasitaires ciblées'],
      ar: ['فحص الطفيليات في البراز', 'فحص الديدان الدبوسية', 'تحاليل الفطريات (الجلد، الأظافر، فروة الرأس)', 'البحث عن الخمائر والفطريات الجلدية', 'أمصال الطفيليات الموجهة'],
      en: ['Stool Ova & Parasite Examination', 'Cellophane Tape Test', 'Skin, Nail & Scalp Mycology Scrapings', 'Yeast & Dermatophyte Identification', 'Targeted Parasite Serology'],
    },
    prepNote: {
      fr: 'Pour un prélèvement mycologique d’ongle ou de peau, interrompez tout traitement antifongique local 7 jours avant.',
      ar: 'لفحص فطريات الأظافر أو الجلد، يجب إيقاف الدهانات المضادة للفطريات قبل 7 أيام.',
      en: 'Pause topical antifungal creams or nail lacquers 7 days prior to mycology sampling.',
    },
  },
  {
    id: 'serologie',
    icon: 'vaccines',
    name: {
      fr: 'Sérologie',
      ar: 'الأمصال والعدوى',
      en: 'Serology',
    },
    shortDesc: {
      fr: 'Dépistages infectieux, sérologies virales, bactériennes et suivi vaccinal.',
      ar: 'فحوصات العدوى الفيروسية والبكتيرية ومتابعة التلقيح.',
      en: 'Infectious screening, viral and bacterial serology, and vaccine immunity.',
    },
    fasting: {
      fr: 'Jeûne non obligatoire',
      ar: 'الصيام غير إلزامي',
      en: 'Fasting not required',
    },
    turnaround: {
      fr: 'Jour même à 24 heures',
      ar: 'نفس اليوم إلى 24 ساعة',
      en: 'Same day to 24 hours',
    },
    exams: {
      fr: ['Bilan prénuptial et prénatal (Toxoplasmose, Rubéole, CMV)', 'Sérologies hépatites virales B & C, VIH', 'ASLO, Sérologie de Widal, Brucellose (Wright)', 'Sérologie Helicobacter pylori', 'Titrage des anticorps post-vaccinaux'],
      ar: ['تحاليل ما قبل الزواج والحمل (التوكسوبلازما، الحصبة الألمانية)', 'أمصال التهاب الكبد B و C وفيروس نقص المناعة', 'فحوصات ASLO والحمى المالطية والتيفوئيد', 'مصل جرثومة المعدة', 'قياس مناعة اللقاحات'],
      en: ['Prenuptial & Prenatal Panel (Toxoplasmosis, Rubella, CMV)', 'Hepatitis B, Hepatitis C & HIV Screening', 'ASO Titre, Widal & Brucella Serology', 'Helicobacter pylori Serology', 'Post-Vaccination Antibody Titres'],
    },
    prepNote: {
      fr: 'Confidentialité stricte assurée à l’accueil et sur le portail sécurisé de remise des résultats.',
      ar: 'نضمن السرية التامة عند الاستقبال وعبر بوابة النتائج الآمنة.',
      en: 'Strict patient confidentiality maintained at reception and via our encrypted results portal.',
    },
  },
  {
    id: 'biologie-moleculaire',
    icon: 'genetics',
    name: {
      fr: 'Biologie moléculaire',
      ar: 'البيولوجيا الجزيئية (PCR)',
      en: 'Molecular Biology',
    },
    shortDesc: {
      fr: 'Détection et quantification par techniques d’amplification génique (PCR).',
      ar: 'الكشف والقياس الكمي عبر تقنيات تضخيم الحمض النووي (PCR).',
      en: 'Detection and viral load quantification via PCR amplification.',
    },
    fasting: {
      fr: 'Selon le type de prélèvement',
      ar: 'حسب نوع العينة المطلوبة',
      en: 'Depends on specimen type',
    },
    turnaround: {
      fr: '24 à 72 heures',
      ar: '24 إلى 72 ساعة',
      en: '24–72 hours',
    },
    exams: {
      fr: ['Charge virale Hépatite B (ADN VHB) & Hépatite C (ARN VHC)', 'PCR panels respiratoires et digestifs', 'Détection PCR Chlamydia / Gonocoque / HPV', 'Mutations génétiques ciblées (Facteur V Leiden, MTHFR)', 'Bilan moléculaire sur prescription spécialisée'],
      ar: ['الحمل الفيروسي لالتهاب الكبد B و C', 'فحوصات PCR للجهاز التنفسي والهضمي', 'الكشف الجزيئي عن الكلاميديا والورم الحليمي HPV', 'دراسة الطفرات الوراثية الموجهة', 'التحاليل الجزيئية المتخصصة'],
      en: ['Hepatitis B DNA & Hepatitis C RNA Viral Load', 'Multiplex Respiratory & GI PCR Panels', 'Chlamydia / Gonorrhea / High-Risk HPV PCR', 'Thrombophilia Genetics (Factor V Leiden, MTHFR)', 'Specialized Molecular Diagnostics'],
    },
    prepNote: {
      fr: 'Apportez votre ordonnance détaillée afin de valider le milieu de transport et le protocole PCR adapté.',
      ar: 'يرجى إحضار الوصفة الطبية المفصلة لاختيار أنبوب النقل والبروتوكول المناسب.',
      en: 'Please bring your detailed prescription so our team can prepare the appropriate collection medium.',
    },
  },
  {
    id: 'marqueurs-tumoraux',
    icon: 'health_and_safety',
    name: {
      fr: 'Marqueurs tumoraux',
      ar: 'دلالات الأورام',
      en: 'Tumor Markers',
    },
    shortDesc: {
      fr: 'Dosages spécialisés d’aide au suivi clinique sur prescription médicale.',
      ar: 'فحوصات متخصصة للمتابعة السريرية بناءً على وصفة طبية.',
      en: 'Specialized assays supporting clinical follow-up by physician order.',
    },
    fasting: {
      fr: 'Jeûne non obligatoire (sauf bilan couplé)',
      ar: 'الصيام غير إلزامي',
      en: 'Fasting not required',
    },
    turnaround: {
      fr: 'Jour même à 24 heures',
      ar: 'نفس اليوم إلى 24 ساعة',
      en: 'Same day to 24 hours',
    },
    exams: {
      fr: ['PSA Total et PSA Libre (suivi prostatique)', 'CA 15-3, CA 125, CA 19-9', 'ACE (Antigène Carcino-Embryonnaire)', 'Alpha-fœtoprotéine (AFP)', 'Calcitonine & Thyroglobuline'],
      ar: ['مستضد البروستاتا PSA الكلي والحر', 'دلالات CA 15-3 و CA 125 و CA 19-9', 'المستضد السرطاني المضغي ACE', 'ألفا فيتو بروتين AFP', 'الكالسيتونين والثيروغلوبولين'],
      en: ['Total & Free PSA', 'CA 15-3, CA 125, CA 19-9', 'Carcinoembryonic Antigen (CEA)', 'Alpha-Fetoprotein (AFP)', 'Calcitonin & Thyroglobulin'],
    },
    prepNote: {
      fr: 'Pour le dosage du PSA, éviter tout effort cycliste ou examen prostatique dans les 48 heures précédant la prise de sang.',
      ar: 'لتحليل PSA، يُنصح بتجنب ركوب الدراجة أو الفحص الطبي للبروستاتا قبل 48 ساعة من السحب.',
      en: 'For PSA testing, avoid cycling or prostate examinations for 48 hours prior to blood draw.',
    },
  },
  {
    id: 'dosages-vitaminiques',
    icon: 'medication',
    name: {
      fr: 'Dosages vitaminiques',
      ar: 'الفيتامينات والمعادن',
      en: 'Vitamin Assays',
    },
    shortDesc: {
      fr: 'Évaluation des réserves en vitamine D, B12, folates et oligo-éléments.',
      ar: 'تقييم مخزون فيتامين D و B12 وحمض الفوليك والعناصر النزرة.',
      en: 'Assessment of Vitamin D, B12, folate reserves, and trace elements.',
    },
    fasting: {
      fr: 'Jeûne 8h recommandé le matin',
      ar: 'يُنصح بصيام 8 ساعات صباحاً',
      en: '8h morning fasting recommended',
    },
    turnaround: {
      fr: 'Jour même à 24 heures',
      ar: 'نفس اليوم إلى 24 ساعة',
      en: 'Same day to 24 hours',
    },
    exams: {
      fr: ['Vitamine D (25-OH-D3)', 'Vitamine B12 (Cobalamine)', 'Folates sériques (Vitamine B9)', 'Magnésium sérique et érythrocytaire', 'Zinc, Cuivre et Sélénium'],
      ar: ['فيتامين د (25-OH-D3)', 'فيتامين B12', 'حمض الفوليك (فيتامين B9)', 'المغنيسيوم في المصل وكريات الدم', 'الزنك والنحاس والسيلينيوم'],
      en: ['Vitamin D (25-OH-D3)', 'Vitamin B12 (Cobalamin)', 'Serum Folate (Vitamin B9)', 'Serum & RBC Magnesium', 'Zinc, Copper & Selenium'],
    },
    prepNote: {
      fr: 'Signalez toute cure récente d’ampoules de vitamine D ou de complexes multivitaminés.',
      ar: 'يرجى ذكر أي مكملات فيتامين D أو فيتامينات تم تناولها مؤخراً.',
      en: 'Inform our staff of any recent high-dose vitamin D or multivitamin supplementation.',
    },
  },
];

export interface TranslationStrings {
  topbar_address: string;
  topbar_hours: string;
  brand_sub: string;
  brand_sub_mobile: string;
  nav_home: string;
  nav_services: string;
  nav_home_collection: string;
  nav_about: string;
  nav_contact: string;
  cta_results_short: string;
  cta_results_tablet: string;
  hero_badge: string;
  hero_title: string;
  hero_desc: string;
  hero_cta_results: string;
  hero_cta_services: string;
  stat_specialties: string;
  stat_home_title: string;
  stat_home_sub: string;
  stat_portal_title: string;
  stat_portal_sub: string;
  float_title: string;
  float_sub: string;
  portal_title: string;
  portal_desc: string;
  portal_btn: string;
  spec_eyebrow: string;
  spec_title: string;
  spec_desc: string;
  spec_count: string;
  spec_search_placeholder: string;
  spec_clear_search: string;
  spec_empty: string;
  spec_card_hint: string;
  spec_help_title: string;
  spec_help_desc: string;
  spec_help_cta: string;
  why_eyebrow: string;
  why_title: string;
  why_desc: string;
  why_1_t: string;
  why_1_d: string;
  why_2_t: string;
  why_2_d: string;
  why_3_t: string;
  why_3_d: string;
  why_4_t: string;
  why_4_d: string;
  home_eyebrow: string;
  home_title: string;
  home_desc: string;
  home_li1: string;
  home_li2: string;
  home_cta: string;
  contact_eyebrow: string;
  contact_title: string;
  contact_addr_lbl: string;
  contact_addr_val: string;
  contact_phone_lbl: string;
  contact_hours_lbl: string;
  contact_hours_val: string;
  contact_call_btn: string;
  contact_appointment_btn: string;
  map_pin_label: string;
  map_directions_btn: string;
  footer_sub: string;
  footer_note: string;
  footer_rights: string;
  // Modal strings
  modal_close: string;
  spec_modal_exams_title: string;
  spec_modal_fasting_lbl: string;
  spec_modal_turnaround_lbl: string;
  spec_modal_prep_lbl: string;
  spec_modal_cta_home: string;
  portal_modal_subtitle: string;
  portal_modal_dossier_lbl: string;
  portal_modal_dossier_ph: string;
  portal_modal_pin_lbl: string;
  portal_modal_pin_ph: string;
  portal_modal_submit: string;
  portal_modal_direct: string;
  portal_modal_notice: string;
  portal_modal_ready: string;
  portal_modal_ready_desc: string;
  home_modal_title: string;
  home_modal_sub: string;
  home_modal_name: string;
  home_modal_phone: string;
  home_modal_zone: string;
  home_modal_address: string;
  home_modal_slot: string;
  home_modal_fasting: string;
  home_modal_notes: string;
  home_modal_submit: string;
  home_modal_success_title: string;
  home_modal_success_desc: string;
  home_modal_another: string;
  home_zones: string[];
  home_slots: string[];
}

export const TRANSLATIONS: Record<Lang, TranslationStrings> = {
  fr: {
    topbar_address: 'Cité Naimi N°9, Zabana, Blida',
    topbar_hours: 'Sam – Jeu : 07h30 – 18h00',
    brand_sub: "Laboratoire d'Analyses Médicales",
    brand_sub_mobile: 'Blida • Zabana',
    nav_home: 'Accueil',
    nav_services: 'Nos Analyses',
    nav_home_collection: 'Prélèvement à domicile',
    nav_about: 'Le Laboratoire',
    nav_contact: 'Contact',
    cta_results_short: 'Résultats en ligne',
    cta_results_tablet: 'Résultats',
    hero_badge: 'Blida • Biologie Médicale',
    hero_title: 'La précision biologique au service de votre santé à Blida',
    hero_desc:
      "GHERBI LAB vous accueille à Zabana pour vos analyses médicales courantes et spécialisées, avec un parcours patient fluide, un service de prélèvement à domicile et un accès sécurisé à vos résultats en ligne.",
    hero_cta_results: 'Accéder aux résultats en ligne',
    hero_cta_services: 'Découvrir nos analyses',
    stat_specialties: "Pôles d'analyses médicales",
    stat_home_title: 'À domicile',
    stat_home_sub: 'Prélèvements sur Blida',
    stat_portal_title: '24h / 24',
    stat_portal_sub: 'Portail résultats sécurisé',
    float_title: 'Prélèvement à domicile',
    float_sub: 'Intervention rapide sur rendez-vous',
    portal_title: 'Espace Résultats Patients',
    portal_desc:
      "Consultez et téléchargez vos comptes rendus d'analyses en toute confidentialité via notre plateforme sécurisée dédiée. Aucune donnée médicale n'est stockée sur ce site vitrine.",
    portal_btn: 'Ouvrir le portail sécurisé',
    spec_eyebrow: 'Départements cliniques',
    spec_title: "Nos spécialités d'analyses médicales",
    spec_desc:
      'Une prise en charge structurée couvrant les bilans de routine comme les explorations biologiques spécialisées.',
    spec_count: 'spécialités disponibles',
    spec_search_placeholder: 'Rechercher une spécialité ou un examen (ex : thyroïde, NFS, PCR...)',
    spec_clear_search: 'Réinitialiser',
    spec_empty: 'Aucune spécialité ne correspond à votre recherche.',
    spec_card_hint: 'Voir les examens & préparation',
    spec_help_title: 'Une question sur un bilan ?',
    spec_help_desc: 'Conditions de jeûne, délais ou préparation : contactez notre accueil.',
    spec_help_cta: 'Nous contacter',
    why_eyebrow: 'Engagement clinique',
    why_title: 'Pourquoi choisir GHERBI LAB ?',
    why_desc:
      "Chaque prélèvement est traité selon des protocoles analytiques rigoureux, avec une attention constante portée au confort du patient et à la clarté de l'information médicale.",
    why_1_t: 'Rigueur & fiabilité',
    why_1_d: 'Validation biologique attentive et traçabilité complète de chaque échantillon.',
    why_2_t: 'Résultats confidentiels',
    why_2_d: 'Accès direct à votre espace sécurisé dès la validation de votre dossier.',
    why_3_t: 'Proximité à Blida',
    why_3_d: 'Situé à Cité Naimi, Zabana, avec possibilité de prélèvement à domicile.',
    why_4_t: "Large spectre d'analyses",
    why_4_d: "11 spécialités réunies au sein d'un même plateau technique.",
    home_eyebrow: 'Service Patient',
    home_title: 'Prélèvement à domicile sur Blida',
    home_desc:
      "Pour les personnes à mobilité réduite, les nourrissons, les patients convalescents ou par simple confort, notre équipe assure vos prélèvements à domicile dans le respect strict des conditions d'asepsie et de transport.",
    home_li1: 'Créneaux matinaux adaptés aux bilans à jeun',
    home_li2: 'Récupération des résultats en ligne ou au laboratoire',
    home_cta: 'Demander un prélèvement à domicile',
    contact_eyebrow: 'Informations pratiques',
    contact_title: 'Nous trouver à Blida',
    contact_addr_lbl: 'Adresse',
    contact_addr_val: 'Cité Naimi N°9, Zabana, Blida, Algérie',
    contact_phone_lbl: 'Téléphone',
    contact_hours_lbl: 'Horaires',
    contact_hours_val: 'Samedi – Jeudi : 07h30 – 18h00',
    contact_call_btn: 'Appeler',
    contact_appointment_btn: 'Prélèvement à domicile',
    map_pin_label: 'GHERBI LAB — Cité Naimi N°9, Zabana, Blida',
    map_directions_btn: 'Itinéraire Google Maps',
    footer_sub: "Laboratoire d'Analyses Médicales • Zabana, Blida",
    footer_note: "Site d'information patient • Accès résultats via plateforme sécurisée externe",
    footer_rights: '© 2026 GHERBI LAB — Blida, Algérie.',
    modal_close: 'Fermer',
    spec_modal_exams_title: 'Principaux examens réalisés',
    spec_modal_fasting_lbl: 'Condition de jeûne',
    spec_modal_turnaround_lbl: 'Délai indicatif',
    spec_modal_prep_lbl: 'Conseil de préparation',
    spec_modal_cta_home: 'Planifier un prélèvement à domicile',
    portal_modal_subtitle: 'Connectez-vous à la plateforme chiffrée resultats.gherbilab.dz avec les identifiants remis sur votre fiche de prélèvement.',
    portal_modal_dossier_lbl: 'Numéro de dossier',
    portal_modal_dossier_ph: 'Ex : GL-2026-04812',
    portal_modal_pin_lbl: "Code d'accès confidentiel",
    portal_modal_pin_ph: 'Code à 6 ou 8 caractères',
    portal_modal_submit: 'Accéder au portail sécurisé',
    portal_modal_direct: 'Ouvrir resultats.gherbilab.dz directement',
    portal_modal_notice: 'Confidentialité : aucune donnée de santé n’est stockée ni traitée sur ce site vitrine.',
    portal_modal_ready: 'Redirection prête vers le portail sécurisé',
    portal_modal_ready_desc: 'Vos identifiants saisis sont prêts. Cliquez ci-dessous pour ouvrir votre session sur resultats.gherbilab.dz.',
    home_modal_title: 'Demande de prélèvement à domicile',
    home_modal_sub: 'Service assuré sur Zabana, Blida centre et communes limitrophes.',
    home_modal_name: 'Nom complet du patient',
    home_modal_phone: 'Téléphone mobile',
    home_modal_zone: 'Secteur / Commune (Blida)',
    home_modal_address: 'Adresse précise (Cité, bâtiment, étage)',
    home_modal_slot: 'Créneau souhaité',
    home_modal_fasting: 'Le patient doit être prélevé à jeun (avant 10h)',
    home_modal_notes: 'Précisions sur l’ordonnance ou la mobilité (optionnel)',
    home_modal_submit: 'Envoyer la demande',
    home_modal_success_title: 'Demande enregistrée',
    home_modal_success_desc: 'Notre secrétariat médical vous contactera rapidement pour confirmer l’heure de passage du préleveur.',
    home_modal_another: 'Nouvelle demande',
    home_zones: ['Zabana / Cité Naimi', 'Blida Centre', 'Ouled Yaïch', 'Beni Mered', 'Boufarik / Environs'],
    home_slots: ['07h30 – 09h00 (À jeun)', '09h00 – 11h00', '11h00 – 13h00', '14h00 – 16h30'],
  },
  ar: {
    topbar_address: 'حي النعيمي رقم 9، زبانة، البليدة',
    topbar_hours: 'السبت – الخميس : 07:30 – 18:00',
    brand_sub: 'مخبر التحاليل الطبية',
    brand_sub_mobile: 'البليدة • زبانة',
    nav_home: 'الرئيسية',
    nav_services: 'التحاليل الطبية',
    nav_home_collection: 'السحب المنزلي',
    nav_about: 'عن المخبر',
    nav_contact: 'اتصل بنا',
    cta_results_short: 'النتائج عبر الإنترنت',
    cta_results_tablet: 'النتائج',
    hero_badge: 'البليدة • البيولوجيا الطبية',
    hero_title: 'دقة التحاليل الطبية في خدمة صحتكم بالبليدة',
    hero_desc:
      'يرحب بكم مخبر غربي للتحاليل الطبية في زبانة لإجراء مختلف التحاليل الروتينية والمتخصصة، مع خدمة السحب المنزلي والاطلاع الآمن على نتائجكم عبر الإنترنت.',
    hero_cta_results: 'الاطلاع على النتائج عبر الإنترنت',
    hero_cta_services: 'استكشاف التحاليل الطبية',
    stat_specialties: 'تخصصات مخبرية',
    stat_home_title: 'في المنزل',
    stat_home_sub: 'سحب العينات بالبليدة',
    stat_portal_title: '24 / 24',
    stat_portal_sub: 'بوابة نتائج آمنة',
    float_title: 'السحب المنزلي',
    float_sub: 'تنقل سريع حسب الموعد',
    portal_title: 'بوابة نتائج المرضى',
    portal_desc:
      'اطلعوا على نتائج تحاليلكم وحمّلوها بسرية تامة عبر منصتنا الآمنة المخصصة. لا يتم تخزين أي بيانات طبية على هذا الموقع التعريفي.',
    portal_btn: 'فتح البوابة الآمنة',
    spec_eyebrow: 'الأقسام السريرية',
    spec_title: 'تخصصاتنا في التحاليل الطبية',
    spec_desc: 'تغطية شاملة للتحاليل الروتينية والفحوصات البيولوجية المتخصصة.',
    spec_count: 'تخصصات متوفرة',
    spec_search_placeholder: 'ابحث عن تخصص أو تحليل (مثل: الغدة الدرقية، FNS، PCR...)',
    spec_clear_search: 'إعادة ضبط',
    spec_empty: 'لم يتم العثور على تخصص مطابق لبحثكم.',
    spec_card_hint: 'عرض التحاليل وشروط التحضير',
    spec_help_title: 'استفسار حول تحليل؟',
    spec_help_desc: 'شروط الصيام، الآجال أو التحضير: تواصلوا مع الاستقبال.',
    spec_help_cta: 'اتصل بنا',
    why_eyebrow: 'التزامنا الطبي',
    why_title: 'لماذا تختارون مخبر غربي؟',
    why_desc:
      'تتم معالجة كل عينة وفق بروتوكولات تحليلية دقيقة مع الحرص الدائم على راحة المريض ووضوح المعلومة الطبية.',
    why_1_t: 'الدقة والموثوقية',
    why_1_d: 'مصادقة بيولوجية دقيقة وتتبع كامل لكل عينة.',
    why_2_t: 'نتائج سرية',
    why_2_d: 'دخول مباشر إلى فضائكم الآمن فور جاهزية الملف.',
    why_3_t: 'القرب في البليدة',
    why_3_d: 'موقعنا في حي النعيمي، زبانة مع إمكانية السحب المنزلي.',
    why_4_t: 'تنوع التحاليل',
    why_4_d: '11 تخصصاً طبياً في منصة واحدة.',
    home_eyebrow: 'خدمة المرضى',
    home_title: 'خدمة السحب المنزلي بالبليدة',
    home_desc:
      'للمرضى ذوي الحركة المحدودة، الرضع، أو لراحتكم، يوفر فريقنا خدمة سحب العينات في المنزل وفق شروط التعقيم والنقل الصارمة.',
    home_li1: 'مواعيد صباحية مناسبة لتحاليل الصيام',
    home_li2: 'استلام النتائج عبر الإنترنت أو في المخبر',
    home_cta: 'طلب سحب عينة في المنزل',
    contact_eyebrow: 'معلومات عملية',
    contact_title: 'موقعنا في البليدة',
    contact_addr_lbl: 'العنوان',
    contact_addr_val: 'حي النعيمي رقم 9، زبانة، البليدة، الجزائر',
    contact_phone_lbl: 'الهاتف',
    contact_hours_lbl: 'أوقات العمل',
    contact_hours_val: 'السبت – الخميس : 07:30 – 18:00',
    contact_call_btn: 'اتصال',
    contact_appointment_btn: 'طلب سحب منزلي',
    map_pin_label: 'مخبر غربي — حي النعيمي رقم 9، زبانة، البليدة',
    map_directions_btn: 'فتح المسار على الخريطة',
    footer_sub: 'مخبر التحاليل الطبية • زبانة، البليدة',
    footer_note: 'موقع تعريفي للمرضى • الاطلاع على النتائج عبر المنصة الآمنة',
    footer_rights: '© 2026 GHERBI LAB — البليدة، الجزائر.',
    modal_close: 'إغلاق',
    spec_modal_exams_title: 'أهم التحاليل المتوفرة',
    spec_modal_fasting_lbl: 'شرط الصيام',
    spec_modal_turnaround_lbl: 'مدة الإنجاز التقريبية',
    spec_modal_prep_lbl: 'إرشادات التحضير',
    spec_modal_cta_home: 'طلب سحب عينة في المنزل',
    portal_modal_subtitle: 'ادخلوا إلى المنصة المشفرة resultats.gherbilab.dz باستخدام البيانات المدونة في وصل الاستلام.',
    portal_modal_dossier_lbl: 'رقم الملف',
    portal_modal_dossier_ph: 'مثال: GL-2026-04812',
    portal_modal_pin_lbl: 'رمز الدخول السري',
    portal_modal_pin_ph: 'رمز من 6 أو 8 أحرف',
    portal_modal_submit: 'الدخول إلى البوابة الآمنة',
    portal_modal_direct: 'فتح resultats.gherbilab.dz مباشرة',
    portal_modal_notice: 'السرية: لا يتم تخزين أو معالجة أي بيانات طبية على هذا الموقع التعريفي.',
    portal_modal_ready: 'الرابط جاهز للبوابة الآمنة',
    portal_modal_ready_desc: 'بياناتكم جاهزة. اضغطوا أدناه لفتح جلستكم على resultats.gherbilab.dz.',
    home_modal_title: 'طلب سحب عينة في المنزل',
    home_modal_sub: 'خدمة متوفرة في زبانة، وسط البليدة والبلديات المجاورة.',
    home_modal_name: 'الاسم الكامل للمريض',
    home_modal_phone: 'رقم الهاتف المحمول',
    home_modal_zone: 'الحي / البلدية (البليدة)',
    home_modal_address: 'العنوان الدقيق (الحي، العمارة، الطابق)',
    home_modal_slot: 'الفترة الزمنية المطلوبة',
    home_modal_fasting: 'يتطلب التحليل الصيام (قبل الساعة 10:00 صباحاً)',
    home_modal_notes: 'ملاحظات حول الوصفة أو الحالة (اختياري)',
    home_modal_submit: 'إرسال الطلب',
    home_modal_success_title: 'تم تسجيل الطلب بنجاح',
    home_modal_success_desc: 'سيتصل بكم فريق الاستقبال قريباً لتأكيد موعد قدوم الممرض المختص.',
    home_modal_another: 'طلب جديد',
    home_zones: ['زبانة / حي النعيمي', 'وسط البليدة', 'أولاد يعيش', 'بني مراد', 'بوفاريك / الضواحي'],
    home_slots: ['07:30 – 09:00 (صائم)', '09:00 – 11:00', '11:00 – 13:00', '14:00 – 16:30'],
  },
  en: {
    topbar_address: 'Cité Naimi N°9, Zabana, Blida',
    topbar_hours: 'Sat – Thu: 07:30 – 18:00',
    brand_sub: 'Medical Analysis Laboratory',
    brand_sub_mobile: 'Blida • Zabana',
    nav_home: 'Home',
    nav_services: 'Our Services',
    nav_home_collection: 'Home Collection',
    nav_about: 'About Us',
    nav_contact: 'Contact',
    cta_results_short: 'Online Results',
    cta_results_tablet: 'Results',
    hero_badge: 'Blida • Clinical Laboratory',
    hero_title: 'Clinical precision dedicated to your health in Blida',
    hero_desc:
      'GHERBI LAB welcomes you in Zabana for routine and specialized clinical laboratory testing, offering a calm patient journey, home sample collection, and secure online results access.',
    hero_cta_results: 'Access Online Results',
    hero_cta_services: 'Explore Our Services',
    stat_specialties: 'Laboratory specialties',
    stat_home_title: 'At Home',
    stat_home_sub: 'Sample collection in Blida',
    stat_portal_title: '24 / 7',
    stat_portal_sub: 'Secure results portal',
    float_title: 'Home Collection',
    float_sub: 'Scheduled visits across Blida',
    portal_title: 'Patient Results Portal',
    portal_desc:
      'View and download your laboratory reports confidentially through our dedicated secure platform. No patient medical data is stored on this public website.',
    portal_btn: 'Open Secure Portal',
    spec_eyebrow: 'Clinical Departments',
    spec_title: 'Our Laboratory Specialties',
    spec_desc:
      'Structured diagnostic care covering routine health panels and specialized clinical investigations.',
    spec_count: 'specialties available',
    spec_search_placeholder: 'Search a specialty or test (e.g. thyroid, CBC, PCR...)',
    spec_clear_search: 'Reset',
    spec_empty: 'No specialties match your search.',
    spec_card_hint: 'View tests & preparation',
    spec_help_title: 'Questions about a test?',
    spec_help_desc: 'Fasting requirements, turnaround times, or preparation: contact our desk.',
    spec_help_cta: 'Contact Us',
    why_eyebrow: 'Clinical Commitment',
    why_title: 'Why choose GHERBI LAB?',
    why_desc:
      'Every sample is processed under rigorous analytical protocols with constant attention to patient comfort and clear medical communication.',
    why_1_t: 'Rigor & Reliability',
    why_1_d: 'Careful biological validation and full sample traceability.',
    why_2_t: 'Confidential Results',
    why_2_d: 'Direct access to your secure portal as soon as your report is validated.',
    why_3_t: 'Local Presence in Blida',
    why_3_d: 'Located at Cité Naimi, Zabana, with home collection available.',
    why_4_t: 'Broad Testing Scope',
    why_4_d: '11 clinical specialties united in one laboratory.',
    home_eyebrow: 'Patient Service',
    home_title: 'Home Sample Collection in Blida',
    home_desc:
      'For patients with reduced mobility, infants, recovering patients, or added convenience, our team performs home sample collection under strict hygiene and transport standards.',
    home_li1: 'Morning time slots suited for fasting blood tests',
    home_li2: 'Receive your results online or at the laboratory',
    home_cta: 'Request Home Collection',
    contact_eyebrow: 'Practical Information',
    contact_title: 'Find Us in Blida',
    contact_addr_lbl: 'Address',
    contact_addr_val: 'Cité Naimi N°9, Zabana, Blida, Algeria',
    contact_phone_lbl: 'Phone',
    contact_hours_lbl: 'Opening Hours',
    contact_hours_val: 'Saturday – Thursday: 07:30 – 18:00',
    contact_call_btn: 'Call',
    contact_appointment_btn: 'Home Collection',
    map_pin_label: 'GHERBI LAB — Cité Naimi N°9, Zabana, Blida',
    map_directions_btn: 'Open Google Maps Directions',
    footer_sub: 'Medical Analysis Laboratory • Zabana, Blida',
    footer_note: 'Patient information website • Results accessed via external secure platform',
    footer_rights: '© 2026 GHERBI LAB — Blida, Algeria.',
    modal_close: 'Close',
    spec_modal_exams_title: 'Key Assays Performed',
    spec_modal_fasting_lbl: 'Fasting Status',
    spec_modal_turnaround_lbl: 'Typical Turnaround',
    spec_modal_prep_lbl: 'Preparation Note',
    spec_modal_cta_home: 'Schedule Home Collection',
    portal_modal_subtitle: 'Sign in to the encrypted platform resultats.gherbilab.dz using the credentials printed on your collection receipt.',
    portal_modal_dossier_lbl: 'File / Dossier Number',
    portal_modal_dossier_ph: 'e.g. GL-2026-04812',
    portal_modal_pin_lbl: 'Confidential Access Code',
    portal_modal_pin_ph: '6 or 8 character code',
    portal_modal_submit: 'Access Secure Portal',
    portal_modal_direct: 'Open resultats.gherbilab.dz directly',
    portal_modal_notice: 'Privacy: no patient medical data is stored or processed on this public website.',
    portal_modal_ready: 'Secure portal session ready',
    portal_modal_ready_desc: 'Your credentials are prepared. Click below to proceed to resultats.gherbilab.dz.',
    home_modal_title: 'Request Home Sample Collection',
    home_modal_sub: 'Available across Zabana, central Blida, and neighboring areas.',
    home_modal_name: 'Patient Full Name',
    home_modal_phone: 'Mobile Phone',
    home_modal_zone: 'District / Area (Blida)',
    home_modal_address: 'Street Address (Building, floor)',
    home_modal_slot: 'Preferred Time Window',
    home_modal_fasting: 'Fasting blood draw required (before 10:00)',
    home_modal_notes: 'Prescription or mobility notes (optional)',
    home_modal_submit: 'Submit Request',
    home_modal_success_title: 'Request Received',
    home_modal_success_desc: 'Our medical desk will call you shortly to confirm your phlebotomist arrival window.',
    home_modal_another: 'Submit Another Request',
    home_zones: ['Zabana / Cité Naimi', 'Blida Centre', 'Ouled Yaïch', 'Beni Mered', 'Boufarik / Surroundings'],
    home_slots: ['07:30 – 09:00 (Fasting)', '09:00 – 11:00', '11:00 – 13:00', '14:00 – 16:30'],
  },
};
