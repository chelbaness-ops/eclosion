/* Données de référence d'Éclosion. Aucune donnée personnelle ici. */
const MODULES=[
{n:1,title:"Comprendre et apaiser",goal:"Comprendre mon fonctionnement émotionnel et mes mécanismes de protection.",reading:{t:"Le corps n'oublie rien",a:"Bessel van der Kolk",warn:"Certains passages décrivent des traumatismes de façon détaillée. Lis à ton rythme, saute ce qui te pèse."},weeks:["L'influence de l'enfance sur la personnalité adulte","La peur du rejet, du jugement et de l'humiliation","L'hypervigilance émotionnelle, l'évitement et les mécanismes de protection","La régulation émotionnelle et la gestion du stress"]},
{n:2,title:"Construire son identité",goal:"Développer mon estime de moi et mon sentiment de légitimité.",reading:{t:"Imparfaits, libres et heureux",a:"Christophe André"},weeks:["Estime de soi, confiance et légitimité","Identité, valeurs et principes personnels","La honte et le regard des autres","L'imperfection, l'autocompassion et la sécurité intérieure"]},
{n:3,title:"Apprendre à s'affirmer",goal:"Apprendre à prendre ma place sans devenir agressive.",reading:{t:"Les mots sont des fenêtres (ou bien ce sont des murs)",a:"Marshall B. Rosenberg"},weeks:["Passivité, agressivité et assertivité","Poser ses limites et apprendre à dire non","Gérer les désaccords et communiquer sainement","Éloquence, argumentation et prise de parole"]},
{n:4,title:"Développer son intelligence et ses convictions",goal:"Construire ma propre compréhension du monde.",reading:{t:"Petit cours d'autodéfense intellectuelle",a:"Normand Baillargeon"},weeks:["Logique, raisonnement et esprit critique","Politique, institutions et grands courants de pensée","Société, éthique et condition féminine","Religion, convictions et réflexion personnelle"]},
{n:5,title:"Retrouver sa discipline",goal:"Retrouver une structure de vie durable sans m'épuiser.",reading:{t:"Un rien peut tout changer",a:"James Clear"},weeks:["Comprendre la procrastination et l'évitement","Construire des habitudes durables","Attention, concentration et distractions numériques","Organisation, gestion du temps et de l'énergie"]},
{n:6,title:"Construire sa vie",goal:"Construire une vie alignée avec mes valeurs plutôt qu'avec mes peurs.",reading:null,weeks:["Relations saines et sécurité émotionnelle","Mariage, amour, compatibilité et insécurités","Ambition, entrepreneuriat et indépendance","Vision de vie, identité et projet personnel"]}
];

const QNOTE="Traduction indicative du sens rédigée pour Éclosion. Compare toujours avec une traduction reconnue sur Quran.com.";
const HNOTE="Texte arabe et référence vérifiés sur Sunnah.com le 18 décembre 2026. Traduction indicative du sens rédigée pour Éclosion.";
const TEXTS=[
{id:"q65-3",kind:"verset",theme:"La confiance en Allah",ref:"Sourate At-Talaq, 65:3 (extrait)",url:"https://quran.com/65/3",
ar:"وَمَن يَتَوَكَّلْ عَلَى ٱللَّهِ فَهُوَ حَسْبُهُۥٓ",tr:"Wa man yatawakkal ʿala-llāhi fa-huwa ḥasbuh",
fr:"Et quiconque place sa confiance en Allah, Il lui suffit.",
ex:"Le tawakkul n'est pas l'inaction : on agit avec ses moyens, puis on remet l'issue à Allah. Cela allège le poids de vouloir tout contrôler.",
q:"Quelle situation essaies-tu de contrôler entièrement en ce moment ?",act:"Fais aujourd'hui la part qui dépend de toi, puis note : « le reste, je le confie »."},
{id:"q94-5",kind:"verset",theme:"La difficulté et la facilité",ref:"Sourate Ash-Sharh, 94:5-6",url:"https://quran.com/94/5-6",
ar:"فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا",tr:"Fa inna maʿa-l-ʿusri yusrā, inna maʿa-l-ʿusri yusrā",
fr:"Car avec la difficulté vient une facilité. Oui, avec la difficulté vient une facilité.",
ex:"La répétition insiste : la facilité accompagne la difficulté, elle ne vient pas seulement après. Une période lourde contient déjà des ouvertures.",
q:"Quelle petite facilité est présente au milieu de ce qui est difficile pour toi ?",act:"Note trois choses qui t'ont aidée cette semaine, même minuscules."},
{id:"q20-114",kind:"verset",theme:"La recherche du savoir",ref:"Sourate Ta-Ha, 20:114 (extrait)",url:"https://quran.com/20/114",
ar:"وَقُل رَّبِّ زِدْنِى عِلْمًا",tr:"Wa qul rabbi zidnī ʿilmā",
fr:"Et dis : Seigneur, accrois-moi en savoir.",
ex:"Seule demande d'augmentation que le Coran enseigne au Prophète ﷺ de formuler ainsi : apprendre est une adoration, à tout âge.",
q:"Qu'aimerais-tu comprendre mieux d'ici un mois ?",act:"Consacre 15 minutes aujourd'hui à un sujet qui t'intéresse vraiment."},
{id:"q13-28",kind:"verset",theme:"L'apaisement des cœurs",ref:"Sourate Ar-Ra'd, 13:28 (extrait)",url:"https://quran.com/13/28",
ar:"أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ",tr:"Alā bi-dhikri-llāhi taṭmaʾinnu-l-qulūb",
fr:"N'est-ce pas par le rappel d'Allah que les cœurs s'apaisent ?",
ex:"Le dhikr est un point d'ancrage : revenir à Allah, comme on revient à son souffle, quand l'esprit s'agite.",
q:"Quel moment de ta journée pourrait devenir un moment de rappel ?",act:"Associe un dhikr court à un geste quotidien (le thé du matin, le métro)."},
{id:"q17-70",kind:"verset",theme:"La dignité humaine",ref:"Sourate Al-Isra, 17:70 (extrait)",url:"https://quran.com/17/70",
ar:"وَلَقَدْ كَرَّمْنَا بَنِىٓ ءَادَمَ",tr:"Wa laqad karramnā banī Ādam",
fr:"Et certes, Nous avons honoré les enfants d'Adam.",
ex:"Ta dignité est donnée, pas gagnée. Elle ne dépend ni de ta productivité ni de l'approbation des autres.",
q:"Dans quelle situation oublies-tu que ta dignité ne se négocie pas ?",act:"Écris une phrase que tu te dirais si tu te traitais avec dignité."},
{id:"q13-11",kind:"verset",theme:"Le changement",ref:"Sourate Ar-Ra'd, 13:11 (extrait)",url:"https://quran.com/13/11",
ar:"إِنَّ ٱللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا۟ مَا بِأَنفُسِهِمْ",tr:"",
fr:"Allah ne modifie pas l'état d'un peuple tant que celui-ci ne modifie pas ce qui est en lui-même.",
ex:"Le changement extérieur s'enracine dans un travail intérieur. C'est exactement le sens de ce cursus : avancer de l'intérieur vers l'extérieur.",
q:"Quel petit changement intérieur aimerais-tu amorcer ?",act:"Choisis une seule chose à faire différemment cette semaine."},
{id:"q39-53",kind:"verset",theme:"L'espoir et la miséricorde",ref:"Sourate Az-Zumar, 39:53",url:"https://quran.com/39/53",
ar:"۞ قُلْ يَـٰعِبَادِىَ ٱلَّذِينَ أَسْرَفُوا۟ عَلَىٰٓ أَنفُسِهِمْ لَا تَقْنَطُوا۟ مِن رَّحْمَةِ ٱللَّهِ ۚ إِنَّ ٱللَّهَ يَغْفِرُ ٱلذُّنُوبَ جَمِيعًا ۚ إِنَّهُۥ هُوَ ٱلْغَفُورُ ٱلرَّحِيمُ",tr:"",
fr:"Dis : Ô Mes serviteurs qui avez commis des excès à votre propre détriment, ne désespérez pas de la miséricorde d'Allah. Allah pardonne tous les péchés. C'est Lui le Pardonneur, le Très Miséricordieux.",
ex:"Un verset souvent cité comme l'un des plus porteurs d'espoir. Il n'existe pas de point de non-retour : on peut toujours recommencer.",
q:"Sur quoi es-tu encore dure avec toi-même ?",act:"Remplace une phrase de reproche par une phrase de recommencement."},
{id:"q20-25",kind:"verset",theme:"La prise de parole",ref:"Sourate Ta-Ha, 20:25-28",url:"https://quran.com/20/25-28",
ar:"رَبِّ ٱشْرَحْ لِى صَدْرِى ۝ وَيَسِّرْ لِىٓ أَمْرِى ۝ وَٱحْلُلْ عُقْدَةً مِّن لِّسَانِى ۝ يَفْقَهُوا۟ قَوْلِى",tr:"Rabbi-shraḥ lī ṣadrī, wa yassir lī amrī, wa-ḥlul ʿuqdatan min lisānī, yafqahū qawlī",
fr:"Seigneur, ouvre-moi ma poitrine, facilite-moi ma mission, dénoue un nœud de ma langue, afin qu'ils comprennent ma parole.",
ex:"Invocation de Moïse avant d'affronter Pharaon. Même un prophète a demandé de l'aide pour parler : l'appréhension n'est pas une faiblesse.",
q:"Avant quelle prise de parole pourrais-tu réciter cette invocation ?",act:"Apprends le premier segment par cœur cette semaine."},
{id:"q2-153",kind:"verset",theme:"La patience et la prière",ref:"Sourate Al-Baqara, 2:153",url:"https://quran.com/2/153",
ar:"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱسْتَعِينُوا۟ بِٱلصَّبْرِ وَٱلصَّلَوٰةِ ۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّـٰبِرِينَ",tr:"",
fr:"Ô vous qui croyez, cherchez secours dans la patience et la prière. Allah est avec ceux qui sont patients.",
ex:"Le sabr n'est pas subir en silence : c'est tenir avec constance, en s'appuyant sur la prière comme ressource.",
q:"Où as-tu besoin de constance plutôt que d'intensité ?",act:"Choisis une prière de la journée pour la vivre plus lentement."},
{id:"q17-36",kind:"verset",theme:"Le discernement et la connaissance",ref:"Sourate Al-Isra, 17:36",url:"https://quran.com/17/36",
ar:"وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِۦ عِلْمٌ ۚ إِنَّ ٱلسَّمْعَ وَٱلْبَصَرَ وَٱلْفُؤَادَ كُلُّ أُو۟لَـٰٓئِكَ كَانَ عَنْهُ مَسْـُٔولًا",tr:"",
fr:"Ne poursuis pas ce dont tu n'as aucune connaissance. L'ouïe, la vue et le cœur : de tout cela, il sera demandé compte.",
ex:"Un fondement de l'esprit critique : vérifier avant d'affirmer, distinguer ce que l'on sait de ce que l'on suppose.",
q:"Quelle certitude mériterait d'être vérifiée ?",act:"Avant de partager une information aujourd'hui, cherche sa source."},
{id:"q3-159",kind:"verset",theme:"La décision et la confiance en Allah",ref:"Sourate Al-Imran, 3:159 (extrait)",url:"https://quran.com/3/159",
ar:"فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى ٱللَّهِ ۚ إِنَّ ٱللَّهَ يُحِبُّ ٱلْمُتَوَكِّلِينَ",tr:"Fa idhā ʿazamta fa-tawakkal ʿala-llāh",
fr:"Puis, une fois ta décision prise, place ta confiance en Allah. Allah aime ceux qui Lui font confiance.",
ex:"Dans ce verset, la décision suit la consultation. Réfléchir, consulter, décider, puis confier : un chemin pour sortir de l'hésitation sans fin.",
q:"Quelle décision repousses-tu par peur de te tromper ?",act:"Liste les informations qui te manquent, puis fixe-toi une date pour décider."},
{id:"b6464",kind:"hadith",theme:"La régularité des bonnes œuvres",ref:"Sahih Al-Bukhari 6464 (extrait)",url:"https://sunnah.com/bukhari:6464",
ar:"وَأَنَّ أَحَبَّ الأَعْمَالِ أَدْوَمُهَا إِلَى اللَّهِ، وَإِنْ قَلَّ",tr:"",
fr:"Et sachez que l'œuvre la plus aimée d'Allah est la plus constante, même si elle est petite.",
ex:"Le fondement des « versions minimales » d'Éclosion : cinq minutes régulières valent mieux qu'un grand élan qui s'éteint.",
q:"Quelle petite pratique pourrais-tu rendre régulière ?",act:"Choisis la version minimale d'une habitude et tiens-la trois jours."},
{id:"m2664",kind:"hadith",theme:"La force, l'effort et la confiance",ref:"Sahih Muslim 2664 (extrait)",url:"https://sunnah.com/muslim:2664",
ar:"الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ وَفِي كُلٍّ خَيْرٌ",tr:"",
fr:"Le croyant fort est meilleur et plus aimé d'Allah que le croyant faible, et en chacun il y a du bien.",
ex:"La suite du hadith invite à rechercher ce qui est utile, à demander l'aide d'Allah sans baisser les bras, et à ne pas se perdre dans les « si seulement » après un échec. Note : « et en chacun il y a du bien ».",
q:"Quel « si seulement » tourne en boucle dans ta tête ?",act:"Transforme un regret en une action utile pour la suite."},
{id:"m2699",kind:"hadith",theme:"La recherche du savoir",ref:"Sahih Muslim 2699a (extrait)",url:"https://sunnah.com/muslim:2699a",
ar:"وَمَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",tr:"",
fr:"Et quiconque emprunte un chemin à la recherche d'un savoir, Allah lui facilite par là un chemin vers le Paradis.",
ex:"Chaque cours suivi, chaque livre ouvert est un pas sur ce chemin, y compris quand on se sent en retard.",
q:"Quel chemin de savoir as-tu envie de reprendre ?",act:"Ouvre ton prochain cours, même pour dix minutes."},
{id:"b6114",kind:"hadith",theme:"La maîtrise de la colère",ref:"Sahih Al-Bukhari 6114",url:"https://sunnah.com/bukhari:6114",
ar:"لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ",tr:"",
fr:"Le fort n'est pas celui qui terrasse les autres à la lutte. Le fort est celui qui se maîtrise au moment de la colère.",
ex:"La vraie force est intérieure. On peut être ferme sans être agressive : c'est l'esprit de l'assertivité.",
q:"Que fais-tu de ta propre colère : tu l'exprimes, tu la retiens, tu la nies ?",act:"La prochaine fois qu'une émotion monte, prends trois respirations avant de répondre."},
{id:"m2594",kind:"hadith",theme:"La douceur",ref:"Sahih Muslim 2594a",url:"https://sunnah.com/muslim:2594a",
ar:"إِنَّ الرِّفْقَ لاَ يَكُونُ فِي شَىْءٍ إِلاَّ زَانَهُ وَلاَ يُنْزَعُ مِنْ شَىْءٍ إِلاَّ شَانَهُ",tr:"",
fr:"La douceur n'est présente en aucune chose sans l'embellir, et elle n'est retirée d'aucune chose sans l'enlaidir.",
ex:"La douceur s'applique aussi à soi-même : la manière dont tu te parles compte.",
q:"Comment te parlerais-tu aujourd'hui avec douceur ?",act:"Écris-toi un message bienveillant, comme à une amie."},
{id:"m2564",kind:"hadith",theme:"Les cœurs et les œuvres",ref:"Sahih Muslim 2564c",url:"https://sunnah.com/muslim:2564c",
ar:"إِنَّ اللَّهَ لاَ يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ",tr:"",
fr:"Allah ne regarde ni vos apparences ni vos biens, mais Il regarde vos cœurs et vos œuvres.",
ex:"Ce qui compte n'est pas l'image que l'on renvoie mais l'intention et l'action. Un antidote à la peur du regard des autres.",
q:"Quelle intention sincère se cache derrière ce que tu fais cette semaine ?",act:"Renouvelle ton intention avant une tâche ordinaire."},
{id:"b1968",kind:"hadith",theme:"Le droit de soi au repos",ref:"Sahih Al-Bukhari 1968 (extrait)",url:"https://sunnah.com/bukhari:1968",
ar:"إِنَّ لِرَبِّكَ عَلَيْكَ حَقًّا، وَلِنَفْسِكَ عَلَيْكَ حَقًّا، وَلأَهْلِكَ عَلَيْكَ حَقًّا، فَأَعْطِ كُلَّ ذِي حَقٍّ حَقَّهُ",tr:"",
fr:"Ton Seigneur a un droit sur toi, ta propre personne a un droit sur toi, ta famille a un droit sur toi : donne à chacun son dû.",
ex:"Parole de Salman à Abu Ad-Darda, approuvée par le Prophète ﷺ. Se reposer n'est pas de la paresse : c'est honorer un droit.",
q:"Quel droit de ta propre personne négliges-tu en ce moment ?",act:"Réserve une vraie plage de repos dans ton planning cette semaine."}
];

const DUAS=[
{id:"d-parole",theme:"Prise de parole",ref:"Sourate Ta-Ha, 20:25-28",ar:"رَبِّ ٱشْرَحْ لِى صَدْرِى ۝ وَيَسِّرْ لِىٓ أَمْرِى ۝ وَٱحْلُلْ عُقْدَةً مِّن لِّسَانِى ۝ يَفْقَهُوا۟ قَوْلِى",fr:"Seigneur, ouvre-moi ma poitrine, facilite-moi ma mission, dénoue un nœud de ma langue, afin qu'ils comprennent ma parole.",url:"https://quran.com/20/25-28"},
{id:"d-savoir",theme:"Apprentissage",ref:"Sourate Ta-Ha, 20:114",ar:"رَّبِّ زِدْنِى عِلْمًا",fr:"Seigneur, accrois-moi en savoir.",url:"https://quran.com/20/114"},
{id:"d-anxiete",theme:"Anxiété et tristesse",ref:"Sahih Al-Bukhari 6369",ar:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",fr:"Ô Allah, je cherche refuge auprès de Toi contre le souci et la tristesse, l'incapacité et la paresse, la lâcheté et l'avarice, le poids des dettes et la domination des hommes.",url:"https://sunnah.com/bukhari:6369"}
];
const DUA_THEMES=["Anxiété et tristesse","Confiance en Allah","Prise de parole","Apprentissage","Motivation","Discipline","Protection","Mariage","Prise de décision","Gratitude","Pardon","Apaisement"];

const DEFIS=[
["Exprimer ma véritable préférence","Dire ce que je préfère vraiment (un restaurant, une heure, un film) au lieu de « comme tu veux »."],
["Poser une question sans honte","Poser une question en public ou à un inconnu, sans m'excuser de la poser."],
["Accepter de ne pas tout savoir","Dire « je ne sais pas » ou « je ne connais pas ce sujet » sans me justifier."],
["Dire non sans me surjustifier","Refuser une petite demande avec une phrase courte et une seule raison, ou aucune."],
["Exprimer un désaccord simple","Dire calmement que je vois les choses autrement, sur un sujet sans enjeu."],
["Parler une langue que je ne maîtrise pas parfaitement","Échanger quelques phrases en arabe ou en anglais en acceptant les erreurs."],
["Exprimer mes besoins","Formuler un besoin clair : « j'ai besoin de… »."],
["Prendre la parole dans un petit groupe","Partager une idée ou une expérience dans un groupe de trois à huit personnes."],
["Argumenter et défendre une idée","Présenter une opinion avec deux arguments et écouter la réponse."],
["Poser une limite face à un comportement irrespectueux","Nommer calmement un comportement qui ne me convient pas et ce que j'attends."]
];

const PHRASES=["Je ne partage pas ton avis.","Je comprends ton point de vue, mais je pense différemment.","J'ai besoin de temps pour réfléchir.","Je ne suis pas à l'aise avec cette situation.","Je préfère refuser.","Je ne connais pas suffisamment le sujet.","Je ne souhaite pas continuer cette conversation sur ce ton.","J'ai le droit de changer d'avis."];

const JTYPES=[
["quotidien","Journal quotidien",["Qu'est-ce qui a compté aujourd'hui ?","Qu'est-ce que je retiens de ma journée ?"]],
["emotions","Journal des émotions",["Quelle émotion était la plus présente aujourd'hui, et où l'ai-je sentie dans mon corps ?","De quoi avais-je besoin à ce moment-là ?"]],
["spirituel","Journal spirituel",["Qu'ai-je appris aujourd'hui sur ma religion ?","Quelle intention ai-je envie de renouveler ?","Quel enseignement puis-je appliquer dans ma vie ?","Quelles peurs puis-je apprendre à traverser en plaçant ma confiance en Allah ?","Comment puis-je améliorer mon comportement sans tomber dans la culpabilisation ?"]],
["gratitude","Journal de gratitude",["Pour quoi suis-je reconnaissante aujourd'hui ?","Quelle personne ou quel moment m'a fait du bien ?"]],
["reussites","Journal des réussites",["Qu'ai-je réussi, même petit ?","Qu'ai-je osé faire malgré ma peur ?"]],
["peurs","Journal des peurs",["Qu'est-ce que je redoute, précisément ?","Quelle est la plus petite action sûre que je pourrais faire ?"]],
["apprentissages","Journal des apprentissages",["Qu'ai-je appris aujourd'hui ?","Comment l'expliquerais-je à une amie ?"]],
["relations","Journal des relations",["Quelle interaction m'a marquée ?","Ai-je exprimé ce que je pensais vraiment ?"]],
["reflexions","Réflexions personnelles",["Sur quoi est-ce que je réfléchis en ce moment ?","Qu'est-ce que je crois vraiment à ce sujet ?"]],
["libre","Journal libre",["Écris ce qui vient, sans te corriger."]]
];

const MOODS=["Apaisée","Joyeuse","Neutre","Fatiguée","Inquiète","Triste","Agacée"];

const DEFAULT_HABITS=[
{id:"h-lecture",name:"Lecture",goal:"20 minutes",min:"5 minutes",active:true},
{id:"h-coran",name:"Coran",goal:"Une page lue ou révisée",min:"Un verset",active:true},
{id:"h-arabe",name:"Arabe",goal:"20 minutes",min:"5 mots de vocabulaire",active:true},
{id:"h-marche",name:"Marche",goal:"30 minutes",min:"10 minutes",active:true},
{id:"h-sommeil",name:"Sommeil",goal:"Couchée avant 23 h 30",min:"Écran coupé 15 min avant de dormir",active:true},
{id:"h-repos",name:"Repos",goal:"Une vraie pause de 30 minutes",min:"5 minutes sans écran",active:true},
{id:"h-apprentissage",name:"Apprentissage",goal:"Un chapitre de cours",min:"Relire une fiche",active:false},
{id:"h-revisions",name:"Révisions",goal:"15 minutes",min:"5 cartes",active:false},
{id:"h-physique",name:"Activité physique douce",goal:"20 minutes d'étirements ou de yoga",min:"5 minutes",active:false},
{id:"h-sorties",name:"Sorties",goal:"Sortir de chez moi pour une activité",min:"Un tour du quartier",active:false},
{id:"h-telephone",name:"Temps sur le téléphone maîtrisé",goal:"Moins de 2 heures",min:"Une heure sans téléphone",active:false},
{id:"h-marque",name:"Travail sur ma marque",goal:"1 heure concentrée",min:"15 minutes",active:false},
{id:"h-social",name:"Activités sociales",goal:"Voir ou appeler quelqu'un",min:"Envoyer un message",active:false},
{id:"h-affirmation",name:"Exercice d'affirmation de soi",goal:"Le défi de la semaine",min:"Relire une phrase utile",active:false},
{id:"h-organisation",name:"Organisation quotidienne",goal:"Planifier ma journée",min:"Noter mes trois priorités",active:false}
];

const CATS={cours:"Cours personnel",presentiel:"Cours en présentiel",pro:"Travail",marque:"Ma marque",rdv:"Rendez-vous",revision:"Révision",repos:"Repos",autre:"Autre"};
const DEFAULT_EVENTS=[
{id:"e1",title:"Psychologie et connaissance de soi",cat:"cours",dow:1,start:"19:00",dur:60},
{id:"e2",title:"Langue arabe",cat:"cours",dow:2,start:"19:00",dur:45},
{id:"e3",title:"Culture générale et esprit critique",cat:"cours",dow:3,start:"19:00",dur:60},
{id:"e4",title:"Coran et sciences islamiques",cat:"cours",dow:4,start:"19:00",dur:60},
{id:"e5",title:"Communication et éloquence",cat:"cours",dow:5,start:"18:30",dur:45},
{id:"e6",title:"Activité associative, sociale ou culturelle",cat:"autre",dow:6,start:"14:00",dur:90},
{id:"e7",title:"Bilan personnel et préparation de la semaine",cat:"cours",dow:0,start:"18:00",dur:30}
];

const MODES={
recuperation:{t:"Récupération",d:"15 à 30 minutes, facultatives et légères.",s:["Relire la fiche de synthèse d'un cours","Cinq minutes de respiration dans l'espace d'apaisement","Lire le verset du jour et répondre à sa question","Version minimale d'une seule habitude"]},
equilibre:{t:"Équilibre",d:"45 à 60 minutes de formation et de développement personnel.",s:["Un chapitre de ton cours en cours","Un exercice pratique ou une question d'introspection","Une habitude en version complète","Une entrée de journal"]},
approfondissement:{t:"Approfondissement",d:"90 minutes ou davantage, selon ta disponibilité.",s:["Deux chapitres et le quiz","Le devoir de la semaine","Une lecture complémentaire","Préparer un défi de confiance"]}
};

const BILAN_Q=["Qu'ai-je appris sur moi ?","De quoi suis-je fière ?","Qu'ai-je osé faire malgré ma peur ?","Quelles limites ai-je respectées ?","Qu'est-ce qui m'a donné de l'énergie ?","Qu'est-ce qui m'a épuisée ?","Quelles connaissances ai-je acquises ?","Que dois-je ajuster ?","Qu'est-ce que je souhaite approfondir ?"];
