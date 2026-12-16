// A short overview for every volume, in English and Hindi.
// Each overview is written only from the chapter list of that volume.
// `data/volumes.ts` fails the build if a volume has no overview or the text is empty.

export type VolumeOverview = { en: string; hi: string };

export const volumeOverviews: Record<number, VolumeOverview> = {
  1: {
    en: "What the universe is, from the first fractions of a second to the present day. The volume follows the Big Bang timeline, inflation, nucleosynthesis and the cosmic microwave background into large-scale structure, dark matter and dark energy. It then covers stars, galaxies, black holes and space-time, and ends with the fate of the universe, the tools of cosmology and the open questions.",
    hi: "ब्रह्मांड क्या है और शुरुआत के क्षणों से आज तक उसका सफ़र क्या रहा। यह खंड बिग बैंग, मुद्रास्फीति, नाभिक संश्लेषण और ब्रह्मांडीय सूक्ष्म तरंग पृष्ठभूमि से लेकर बड़े पैमाने की संरचना, डार्क मैटर और डार्क एनर्जी तक जाता है। फिर तारे, आकाशगंगाएँ, कृष्ण विवर और दिक्-काल, और अंत में ब्रह्मांड का भविष्य, खगोल के उपकरण और अनसुलझे प्रश्न आते हैं।",
  },
  2: {
    en: "How a small set of laws and symmetries produces the behaviour of matter. The volume moves from motion, force, fields and thermodynamics to waves, electromagnetism, special and general relativity and quantum mechanics. It closes with the Standard Model of particles, the experiments that changed physics, and the open problem of gravity and quantum theory.",
    hi: "थोड़े से नियम और सममितियाँ पदार्थ का व्यवहार कैसे बनाती हैं। यह खंड गति, बल, क्षेत्र और ऊष्मागतिकी से चलकर तरंगों, विद्युत-चुंबकत्व, विशेष और सामान्य सापेक्षता तथा क्वांटम यांत्रिकी तक पहुँचता है। अंत में कणों का मानक मॉडल, भौतिकी बदलने वाले प्रयोग और गुरुत्व तथा क्वांटम सिद्धांत का अनसुलझा प्रश्न है।",
  },
  3: {
    en: "How physics becomes machines, from laboratory result to working device. Chapters cover materials, semiconductors, lasers, nuclear technology, plasma and fusion, superconductors, medical physics, energy conversion and measurement. Case studies in failure and frontier quantum devices close the volume.",
    hi: "भौतिकी से मशीनें कैसे बनती हैं, प्रयोगशाला के परिणाम से चलते उपकरण तक। अध्यायों में पदार्थ, अर्धचालक, लेज़र, परमाणु तकनीक, प्लाज़्मा और संलयन, अतिचालक, चिकित्सा भौतिकी, ऊर्जा रूपांतरण और माप शामिल हैं। असफलता के अध्ययन और क्वांटम यंत्रों की नई सीमा से खंड पूरा होता है।",
  },
  4: {
    en: "How chemical behaviour follows from electron structure and the periodic table. The volume runs from alchemy to atomic structure, bonding, molecular shape, kinetics, acids and bases, equilibrium and thermochemistry. It then applies these ideas to spectroscopy, catalysis, drug molecules, computational chemistry and ultracold chemistry.",
    hi: "रासायनिक व्यवहार इलेक्ट्रॉन संरचना और आवर्त सारणी से कैसे निकलता है। यह खंड कीमिया से परमाणु संरचना, बंध, अणु का आकार, गतिकी, अम्ल-क्षार, साम्य और ऊष्मा रसायन तक जाता है। फिर ये विचार स्पेक्ट्रमिकी, उत्प्रेरण, दवा अणुओं, संगणकीय रसायन और अति-ठंडे रसायन पर लगाए जाते हैं।",
  },
  5: {
    en: "How carbon chemistry, metal chemistry and the molecules of life follow the same rules. Chapters cover carbon, functional groups, stereochemistry and reaction mechanisms, then coordination compounds, main group elements and organometallic catalysis. The volume ends with proteins, lipids, carbohydrates, enzymes, fertilisers, pharmaceuticals, thalidomide and synthetic biology chemistry.",
    hi: "कार्बन रसायन, धातु रसायन और जीवन के अणु एक ही नियमों का पालन कैसे करते हैं। अध्यायों में कार्बन, क्रियात्मक समूह, त्रिविम रसायन और अभिक्रिया प्रक्रिया, फिर उपसहसंयोजन यौगिक, मुख्य समूह तत्व और धातु-कार्बनिक उत्प्रेरण हैं। अंत में प्रोटीन, वसा, कार्बोहाइड्रेट, एंज़ाइम, उर्वरक, दवाएँ, थैलिडोमाइड और संश्लेषित जैव रसायन है।",
  },
  6: {
    en: "How the properties of a material come from its structure at a stated scale. The volume travels from stone and steel to crystals, defects, mechanical, thermal and electrical behaviour, polymers, ceramics, glasses and semiconductor materials. It then looks at the nanoscale, characterisation tools, aircraft and implants, graphene and batteries, and programmable matter.",
    hi: "किसी पदार्थ के गुण उसकी निश्चित माप के ढाँचे से कैसे आते हैं। यह खंड पत्थर और इस्पात से चलकर क्रिस्टल, दोष, यांत्रिक, तापीय और विद्युत व्यवहार, बहुलक, सिरैमिक, काँच और अर्धचालक पदार्थों तक जाता है। फिर नैनो माप, जाँच के उपकरण, वायुयान और प्रत्यारोप, ग्रेफ़ीन और बैटरी तथा क्रमादेश्य पदार्थ आते हैं।",
  },
  7: {
    en: "How the Earth works as one coupled system of rock, water, air and life. Chapters cover the planet's origin, plate tectonics, rocks, the atmosphere, oceans, climate feedback, the water cycle, soils, earthquakes and volcanoes. Monsoon, coastlines, mass extinctions and Earth system models connect the chapters to the present.",
    hi: "पृथ्वी चट्टान, पानी, हवा और जीवन के एक जुड़े तंत्र की तरह कैसे काम करती है। अध्यायों में पृथ्वी की उत्पत्ति, प्लेट विवर्तनिकी, चट्टानें, वायुमंडल, महासागर, जलवायु प्रतिक्रिया, जल चक्र, मिट्टी, भूकंप और ज्वालामुखी हैं। मानसून, तटरेखाएँ, सामूहिक विलोपन और पृथ्वी तंत्र के मॉडल इन्हें वर्तमान से जोड़ते हैं।",
  },
  8: {
    en: "How telescopes turn light into physics: distance, composition, motion and age are read from spectra. The volume covers radiation, stars, galaxies, compact objects, the solar system, exoplanets and habitability. It then turns to orbital mechanics, spacecraft systems, Earth observation, Hubble and James Webb, and interstellar probes.",
    hi: "दूरबीनें प्रकाश को भौतिकी में कैसे बदलती हैं: दूरी, संरचना, गति और आयु स्पेक्ट्रम से पढ़ी जाती है। यह खंड विकिरण, तारे, आकाशगंगाएँ, सघन पिंड, सौरमंडल, बाह्यग्रह और रहने योग्यता को समझाता है। फिर कक्षीय यांत्रिकी, अंतरिक्ष यान के तंत्र, पृथ्वी का अवलोकन, हबल और जेम्स वेब तथा अंतरतारकीय जाँच यान आते हैं।",
  },
  9: {
    en: "How plants act as engineers of energy and atmosphere. The volume follows plants from algae to land, through cells, tissues, roots, stems, leaves, photosynthesis, water transport and stomata. It then covers hormones, reproduction, seeds, defences, plant communities, agriculture, rubber and quinine, and plant engineering.",
    hi: "पौधे ऊर्जा और वायुमंडल के इंजीनियर की तरह कैसे काम करते हैं। यह खंड पौधों को शैवाल से ज़मीन तक ले जाता है: कोशिका, ऊतक, जड़, तना, पत्ती, प्रकाश संश्लेषण, जल परिवहन और रंध्र। फिर हार्मोन, प्रजनन, बीज, रक्षा, पादप समुदाय, कृषि, रबर और कुनैन तथा पादप अभियांत्रिकी आते हैं।",
  },
  10: {
    en: "How animal form and behaviour solve the problems of survival. Chapters cover the origin of animals, body plans, extinct creatures, living groups, comparative anatomy, microscopic function and brain evolution. The volume closes with the logic of survival, the end of species and stories from field observation.",
    hi: "जंतुओं का शरीर और व्यवहार जीवित रहने की समस्याओं का हल कैसे देते हैं। अध्यायों में जंतुओं की उत्पत्ति, शारीरिक योजना, विलुप्त प्राणी, जीवित समूह, तुलनात्मक शारीरिकी, सूक्ष्म कार्य और मस्तिष्क का विकास हैं। अंत में जीवन की तर्कशक्ति, जातियों का अंत और जंगल के अनुभव आते हैं।",
  },
  11: {
    en: "How the body is a set of physical systems with clear links between structure and function. Chapters trace cells and tissues, the skeleton and joints, muscles, and the cardiovascular, respiratory, digestive, nervous, endocrine and immune systems. Imaging the body, surgical anatomy and 3D anatomical models end the volume.",
    hi: "शरीर भौतिक तंत्रों का समूह है, जिनमें ढाँचे और कार्य का सीधा संबंध है। अध्याय कोशिका और ऊतक, कंकाल और जोड़, मांसपेशियाँ तथा हृदय-वाहिका, श्वसन, पाचन, तंत्रिका, अंतःस्रावी और प्रतिरक्षा तंत्र पर चलते हैं। शरीर की तस्वीर लेना, सर्जरी की शारीरिकी और त्रिआयामी शारीरिक मॉडल खंड को पूरा करते हैं।",
  },
  12: {
    en: "How health is regulated balance, where each organ system is a control loop with sensors, signals and failure modes. The volume covers homeostasis, membrane transport, nerve and muscle signals, circulation, gas exchange, the kidney, digestion and metabolism. Hormones, immune defence, exercise, altitude, diving and wearable monitoring finish the argument.",
    hi: "स्वास्थ्य नियंत्रित संतुलन है और हर अंग तंत्र संवेदक, संकेत और विफलता वाला नियंत्रण चक्र है। यह खंड होमियोस्टैसिस, झिल्ली परिवहन, तंत्रिका और मांसपेशी संकेत, रक्त संचार, गैस विनिमय, गुर्दा, पाचन और चयापचय को समझाता है। हार्मोन, प्रतिरक्षा रक्षा, व्यायाम, ऊँचाई, गोताखोरी और पहनने योग्य निगरानी खंड को पूरा करते हैं।",
  },
  13: {
    en: "How microbes run the biosphere and much of human health. Chapters cover bacteria, archaea, extremophiles, viruses, fungi and protists, microbial genetics, antibiotics and resistance, and the human microbiome. Industry, fermentation, cholera and epidemiology, and phage therapy show both helpful and harmful sides.",
    hi: "सूक्ष्मजीव जैवमंडल और मानव स्वास्थ्य का बड़ा हिस्सा कैसे चलाते हैं। अध्यायों में जीवाणु, आर्किया, चरम सहनशील जीव, वायरस, कवक और प्रोटिस्ट, सूक्ष्मजीवी अनुवांशिकी, प्रतिजैविक और प्रतिरोध तथा मानव सूक्ष्मजीव समूह हैं। उद्योग, किण्वन, हैज़ा और महामारी विज्ञान तथा फ़ेज उपचार लाभ और हानि दोनों पक्ष दिखाते हैं।",
  },
  14: {
    en: "How inheritance and selection form one mechanism with measurable results. The volume moves from Darwin and Mendel to DNA, mutation, population genetics, natural and sexual selection, speciation, genomes and epigenetics. Antibiotic resistance, Darwin's finches and gene editing show evolution at work on human timescales.",
    hi: "वंशागति और प्राकृतिक चयन एक ही तंत्र हैं, जिनके परिणाम नापे जा सकते हैं। यह खंड डार्विन और मेंडल से डीएनए, उत्परिवर्तन, जनसंख्या अनुवांशिकी, प्राकृतिक और यौन चयन, जाति निर्माण, जीनोम और एपिजेनेटिक्स तक जाता है। प्रतिजैविक प्रतिरोध, डार्विन की चिड़ियाँ और जीन संपादन मानव समय में विकास दिखाते हैं।",
  },
  15: {
    en: "How biological systems can be engineered with the discipline of circuits, and what risks each tool carries. Chapters cover recombinant DNA, enzymes and vectors, sequencing, CRISPR, cell culture, vaccines, diagnostics and agricultural biotechnology. Regulation, insulin production, the GMO debate and synthetic biology close the volume.",
    hi: "जैविक तंत्रों को परिपथ की तरह अनुशासन से कैसे गढ़ा जा सकता है और हर उपकरण का जोखिम क्या है। अध्यायों में पुनर्योजी डीएनए, एंज़ाइम और वाहक, क्रम निर्धारण, क्रिस्पर, कोशिका संवर्धन, टीके, जाँच और कृषि जैव प्रौद्योगिकी हैं। नियमन, इंसुलिन उत्पादन, आनुवंशिक फ़सल की बहस और संश्लेषित जैव विज्ञान खंड को पूरा करते हैं।",
  },
  16: {
    en: "How ecosystems work as measurable systems with flows and limits, and why conservation is a design problem. The volume covers population dynamics, species interactions, succession, energy flow, nutrient cycles, biodiversity and ecosystem services. Forests, fisheries, wolf reintroduction, rewilding and restoration show the trade-offs in practice.",
    hi: "पारिस्थितिक तंत्र प्रवाह और सीमाओं वाले मापनीय तंत्र कैसे होते हैं और संरक्षण एक डिज़ाइन समस्या क्यों है। यह खंड जनसंख्या गतिकी, जाति अंतःक्रिया, अनुक्रमण, ऊर्जा प्रवाह, पोषक चक्र, जैव विविधता और पारिस्थितिक सेवाएँ समझाता है। वन, मत्स्य, भेड़िया पुनर्वास, पुनर्जंगलीकरण और बहाली व्यवहार में समझौते दिखाते हैं।",
  },
  17: {
    en: "How thought and behaviour have physical correlates, and what each method of evidence can show. The volume moves from the neuron doctrine and action potentials to synapses, circuits, brain maps, sensory and motor systems, memory and emotion. Sleep, split-brain patients and brain-computer interfaces end the volume.",
    hi: "सोच और व्यवहार का भौतिक आधार क्या है और हर साक्ष्य विधि क्या दिखा सकती है। यह खंड न्यूरॉन सिद्धांत और क्रिया विभव से चलकर सिनैप्स, परिपथ, मस्तिष्क का नक्शा, संवेदी और गति तंत्र, स्मृति और भावना तक जाता है। नींद, विभाजित मस्तिष्क के रोगी और मस्तिष्क-कंप्यूटर जोड़ खंड को पूरा करते हैं।",
  },
  18: {
    en: "How medical decisions rest on evidence of a stated quality, and why mechanism and outcome can differ. Chapters cover disease, diagnosis and uncertainty, pharmacology, surgery, infectious and chronic disease, and public health. Clinical trials, primary care, smoking and lung cancer, and personalised medicine connect evidence to treatment.",
    hi: "चिकित्सा निर्णय तय गुणवत्ता के साक्ष्य पर कैसे टिकते हैं और तंत्र तथा परिणाम में अंतर क्यों होता है। अध्यायों में रोग, निदान और अनिश्चितता, औषध विज्ञान, शल्य चिकित्सा, संक्रामक और दीर्घ रोग तथा जन स्वास्थ्य हैं। नैदानिक परीक्षण, प्राथमिक देखभाल, धूम्रपान और फेफड़ों का कैंसर तथा व्यक्तिगत चिकित्सा साक्ष्य को इलाज से जोड़ते हैं।",
  },
  19: {
    en: "How mathematics is built from definitions, axioms and proof into structures with forced consequences. The volume travels through number and notation, algebra, geometry, calculus, probability, statistics, number theory and linear algebra. Examples in engineering, Fermat's Last Theorem and open problems show how the method works.",
    hi: "गणित परिभाषाओं, अभिगृहीतों और प्रमाण से कैसे बनता है और उसके परिणाम कैसे निकलते हैं। यह खंड संख्या और संकेतन, बीजगणित, ज्यामिति, कलन, प्रायिकता, सांख्यिकी, संख्या सिद्धांत और रैखिक बीजगणित से गुज़रता है। अभियांत्रिकी के उदाहरण, फ़र्मा का अंतिम प्रमेय और खुले प्रश्न इसकी विधि दिखाते हैं।",
  },
  20: {
    en: "How computation is a formal object with limits, and how software systems rest on layers of abstraction. Chapters cover information representation, algorithms and complexity, data structures, operating systems, networks, databases, languages and cryptography. The Web, software failures, and distributed and quantum computing close the volume.",
    hi: "गणना अपनी सीमाओं वाली औपचारिक वस्तु कैसे है और सॉफ़्टवेयर अमूर्त परतों पर कैसे खड़ा होता है। अध्यायों में सूचना निरूपण, कलन विधि और जटिलता, डेटा संरचना, ऑपरेटिंग सिस्टम, नेटवर्क, डेटाबेस, भाषाएँ और कूटलेखन हैं। वेब, सॉफ़्टवेयर की विफलताएँ तथा वितरित और क्वांटम कंप्यूटिंग खंड को पूरा करते हैं।",
  },
  21: {
    en: "How learning from data is statistics under constraints, and why capability claims depend on evaluation. The volume covers symbolic AI, supervised and unsupervised learning, neural networks, deep learning, transformers and language models, and reinforcement learning. Evaluation, bias, recommendation, AlphaGo, AlphaFold and the AGI safety debate end the volume.",
    hi: "डेटा से सीखना बाधाओं के बीच सांख्यिकी कैसे है और क्षमता के दावे मूल्यांकन पर क्यों टिकते हैं। यह खंड प्रतीकात्मक बुद्धि, पर्यवेक्षित और अनपर्यवेक्षित अध्ययन, तंत्रिका जाल, गहन अध्ययन, ट्रांसफ़ॉर्मर और भाषा मॉडल तथा प्रबलन अध्ययन को समझाता है। मूल्यांकन, पक्षपात, सिफ़ारिश, अल्फ़ागो, अल्फ़ाफ़ोल्ड और कृत्रिम सामान्य बुद्धि की सुरक्षा बहस खंड को पूरा करते हैं।",
  },
  22: {
    en: "How information can be measured, and how feedback, noise and coding limits explain machines and living systems. Chapters cover entropy, channel capacity, compression, error correction, signal detection, feedback and cybernetics. Complex systems, cryptography, the Internet, deep space communication and quantum information finish the volume.",
    hi: "सूचना को कैसे नापा जा सकता है और प्रतिपूर्ति, शोर और कूट सीमाएँ मशीन तथा जीवित तंत्र कैसे समझाती हैं। अध्यायों में एन्ट्रॉपी, चैनल क्षमता, संपीड़न, त्रुटि सुधार, संकेत पहचान, प्रतिपूर्ति और साइबरनेटिक्स हैं। जटिल तंत्र, कूटलेखन, इंटरनेट, गहरे अंतरिक्ष का संचार और क्वांटम सूचना खंड को पूरा करते हैं।",
  },
  23: {
    en: "How valid reasoning can be checked by rules, and why public error repeats a small set of structures. The volume covers Aristotle, propositional and predicate logic, proof techniques, modal logic, induction and abduction, fallacies and bias. Argument mapping, legal reasoning, bad science in public and logic in computation end the volume.",
    hi: "वैध तर्क को नियमों से कैसे जाँचा जा सकता है और सार्वजनिक भूल कुछ ही ढाँचों को क्यों दोहराती है। यह खंड अरस्तू, कथन और विधेय तर्क, प्रमाण विधियाँ, बहुविध तर्क, आगमन और अनुमान, तर्क दोष और पक्षपात को समझाता है। तर्क का नक्शा, विधिक तर्क, सार्वजनिक गलत विज्ञान और गणना में तर्क खंड को पूरा करते हैं।",
  },
  24: {
    en: "How wholes behave in ways their parts do not, and how feedback, delay and network structure create surprises. Chapters cover feedback loops, stocks and flows, nonlinearity and tipping points, networks, emergence and complex adaptive systems. Resilience, simulation, supply chains, fisheries collapse and planetary-scale systems apply the ideas.",
    hi: "समग्र अपने भागों से अलग कैसे व्यवहार करता है और प्रतिपूर्ति, विलंब तथा जाल ढाँचा आश्चर्य कैसे पैदा करते हैं। अध्यायों में प्रतिपूर्ति चक्र, भंडार और प्रवाह, अरैखिकता और निर्णायक बिंदु, जाल, उद्भव और जटिल अनुकूली तंत्र हैं। सहनशीलता, अनुकरण, आपूर्ति श्रृंखला, मत्स्य पतन और ग्रह स्तर के तंत्र इन विचारों को लागू करते हैं।",
  },
  25: {
    en: "How civilisations can be compared without flattening them, as geography, institutions and technology repeat patterns but never stories. The volume moves through the first cities, river valleys, classical empires, trade routes, medieval worlds, print, colonial expansion, revolutions and world wars. Rome and the Indus Valley, institutions over centuries and global history close the volume.",
    hi: "सभ्यताओं की तुलना कैसे की जाए बिना उन्हें एक जैसा बनाए, क्योंकि भूगोल, संस्थाएँ और तकनीक ढाँचे दोहराते हैं पर कहानी नहीं। यह खंड पहले नगरों, नदी घाटियों, शास्त्रीय साम्राज्यों, व्यापार मार्गों, मध्यकालीन दुनिया, मुद्रण, उपनिवेशवाद, क्रांतियों और विश्व युद्धों से गुज़रता है। रोम और सिंधु घाटी, सदियों में संस्थाएँ और वैश्विक इतिहास खंड को पूरा करते हैं।",
  },
  26: {
    en: "How individual behaviour is shaped by social structure, and how social patterns can be measured. Chapters cover institutions, class and mobility, family and kinship, education, religion, urban life and deviance. Social change, globalisation, cities, migration and digital society end the volume.",
    hi: "व्यक्ति का व्यवहार सामाजिक ढाँचे से कैसे बनता है और सामाजिक रुझान कैसे नापे जाते हैं। अध्यायों में संस्थाएँ, वर्ग और गतिशीलता, परिवार और नातेदारी, शिक्षा, धर्म, नगरीय जीवन और नियम-भंग हैं। सामाजिक बदलाव, वैश्वीकरण, शहर, प्रवास और डिजिटल समाज खंड को पूरा करते हैं।",
  },
  27: {
    en: "How behaviour can be studied with evidence, and why replication and effect size matter more than a striking result. The volume covers perception, attention, memory, learning, language, motivation, emotion, personality and development. Social influence, work, the replication crisis and computational psychiatry close the volume.",
    hi: "व्यवहार का अध्ययन साक्ष्य से कैसे होता है और नकल तथा प्रभाव का आकार चमकदार परिणाम से अधिक क्यों मायने रखते हैं। यह खंड ध्यान, स्मृति, अधिगम, भाषा, प्रेरणा, भावना, व्यक्तित्व और विकास को समझाता है। सामाजिक प्रभाव, कार्य, पुनरुत्पादन संकट और संगणनात्मक मनोरोग खंड को पूरा करते हैं।",
  },
  28: {
    en: "How philosophical questions have arguments, objections and consequences for life. The volume moves from the pre-Socratics through metaphysics, epistemology, ethics, political philosophy, mind and science to aesthetics and Eastern traditions. Applied ethics, the trolley problem and the philosophy of AI show the method at work.",
    hi: "दार्शनिक प्रश्नों के पीछे तर्क, आपत्तियाँ और जीवन पर परिणाम कैसे होते हैं। यह खंड पूर्व-सुकराती विचारकों से चलकर तत्वमीमांसा, ज्ञानमीमांसा, नीति, राजनीतिक दर्शन, मन और विज्ञान से सौंदर्यशास्त्र तक जाता है, फिर पूर्वी परंपराएँ आती हैं। व्यावहारिक नीति, ट्रॉली समस्या और कृत्रिम बुद्धि का दर्शन इसकी विधि दिखाते हैं।",
  },
  29: {
    en: "How power has structure, and why constitutions, parties and bureaucracies produce predictable outcomes and failures. Chapters cover the state, rule of law, democracy, authoritarian systems, parties and elections, federalism and public administration. International relations, policy evaluation, welfare states, democratic transitions and technology in governance end the volume.",
    hi: "सत्ता का ढाँचा कैसे होता है और संविधान, दल तथा नौकरशाही अनुमेय परिणाम और विफलताएँ क्यों देते हैं। अध्यायों में राज्य, विधि का शासन, लोकतंत्र, सत्तावादी तंत्र, दल और चुनाव, संघवाद और लोक प्रशासन हैं। अंतरराष्ट्रीय संबंध, नीति मूल्यांकन, कल्याणकारी राज्य, लोकतांत्रिक बदलाव और शासन में तकनीक खंड को पूरा करते हैं।",
  },
  30: {
    en: "How incentives explain much of human behaviour, and why a model is only useful when its assumptions are stated. The volume covers scarcity, demand and supply, market structures, growth, money and inflation, labour, trade and development. Behavioural economics, central banking, the 2008 crisis and digital and climate economics complete the picture.",
    hi: "प्रोत्साहन मानव व्यवहार का बड़ा हिस्सा क्यों समझाते हैं और मॉडल तभी उपयोगी है जब उसकी धारणाएँ साफ़ हों। यह खंड अभाव, माँग और आपूर्ति, बाज़ार संरचना, वृद्धि, मुद्रा और महँगाई, श्रम, व्यापार और विकास को समझाता है। व्यवहारिक अर्थशास्त्र, केंद्रीय बैंकिंग, सन् दो हज़ार आठ का संकट और डिजिटल तथा जलवायु अर्थशास्त्र तस्वीर पूरी करते हैं।",
  },
  31: {
    en: "How language is a structured system and literature a deliberate use of it, studied without losing the pleasure. Chapters cover sound systems, words, sentence structure, language families, writing systems, the epic, the novel, poetry and drama. Translation, Sanskrit and English, and machine translation close the volume.",
    hi: "भाषा एक व्यवस्थित तंत्र कैसे है और साहित्य उसका जान-बूझकर किया गया प्रयोग, जिसका अध्ययन रस को बिना खोए होता है। अध्यायों में ध्वनि तंत्र, शब्द, वाक्य रचना, भाषा परिवार, लिपियाँ, महाकाव्य, उपन्यास, कविता और नाटक हैं। अनुवाद, संस्कृत और अंग्रेज़ी तथा मशीनी अनुवाद खंड को पूरा करते हैं।",
  },
  32: {
    en: "How belief systems can be studied fairly, as human artefacts with history, function and internal logic. The volume covers myth and ritual, Hindu, Buddhist, Abrahamic, East Asian and folk traditions, sacred texts and religion in society. Comparative mythology, festivals, pilgrimage, the Bhagavad Gita and religion in a secular age end the volume.",
    hi: "विश्वास तंत्रों का अध्ययन निष्पक्षता से कैसे हो, क्योंकि वे इतिहास, कार्य और आंतरिक तर्क वाले मानव निर्मित हैं। यह खंड मिथक और अनुष्ठान, हिंदू, बौद्ध, अब्राहमी, पूर्वी एशियाई और लोक परंपराएँ, पवित्र ग्रंथ और समाज में धर्म को समझाता है। तुलनात्मक पुराण, त्योहार, तीर्थ, भगवद्गीता और धर्मनिरपेक्ष युग में धर्म खंड को पूरा करते हैं।",
  },
  33: {
    en: "How a business is a system of value, cash and people, and why most failures come from execution. Chapters cover business models, strategy, marketing, operations, finance and accounting, people, entrepreneurship, projects and law. Scaling a company, failure and turnaround, and AI in the firm close the volume.",
    hi: "व्यवसाय मूल्य, नकदी और लोगों का तंत्र कैसे है और अधिकतर विफलताएँ निष्पादन से क्यों आती हैं। अध्यायों में व्यवसाय मॉडल, रणनीति, विपणन, संचालन, वित्त और लेखांकन, लोग, उद्यमिता, परियोजना और कानून हैं। कंपनी को बड़ा करना, असफलता और उबार तथा कंपनी में कृत्रिम बुद्धि खंड को पूरा करते हैं।",
  },
  34: {
    en: "How engineering is design under constraint, where every discipline balances strength, weight, cost and safety. The volume covers materials, structures, mechanical, electrical and electronic systems, civil works, chemical processes, aerospace and control. Safety and standards, power grids, bridge failures and megastructures end the volume.",
    hi: "अभियांत्रिकी बाधाओं के बीच डिज़ाइन कैसे है, जहाँ हर शाखा मज़बूती, वज़न, लागत और सुरक्षा का संतुलन करती है। यह खंड पदार्थ, ढाँचे, यांत्रिक, विद्युत और इलेक्ट्रॉनिक तंत्र, सिविल निर्माण, रासायनिक प्रक्रिया, वैमानिकी और नियंत्रण को समझाता है। सुरक्षा और मानक, विद्युत ग्रिड, पुलों की विफलता और विशाल संरचनाएँ खंड को पूरा करती हैं।",
  },
  35: {
    en: "How law is a system of rules with reasons, and why justice needs procedure as much as outcome. Chapters cover codes and custom, constitutional foundations, criminal and civil law, property and intellectual property, corporate, international and tax law. Courts at work, landmark judgements and law and technology close the volume.",
    hi: "कानून कारणों वाले नियमों का तंत्र कैसे है और न्याय के लिए परिणाम के साथ प्रक्रिया क्यों ज़रूरी है। अध्यायों में संहिता और प्रथा, संवैधानिक आधार, आपराधिक और सिविल कानून, संपत्ति और बौद्धिक संपदा, कंपनी, अंतरराष्ट्रीय और कर कानून हैं। अदालतों का काम, महत्वपूर्ण फ़ैसले और कानून तथा तकनीक खंड को पूरा करते हैं।",
  },
  36: {
    en: "How attention and learning are shaped by systems, and how a society's information channels decide much of what it believes. The volume covers how learning works, curriculum, assessment, teaching, access, rhetoric, journalism, advertising and platforms. The classroom, misinformation, AI tutors and synthetic media finish the volume.",
    hi: "ध्यान और सीखना तंत्रों से कैसे बनते हैं और समाज की सूचना धाराएँ उसकी मान्यताएँ कैसे तय करती हैं। यह खंड सीखने की प्रक्रिया, पाठ्यक्रम, मूल्यांकन, शिक्षण, पहुँच, वक्तृत्व, पत्रकारिता, विज्ञापन और मंच को समझाता है। कक्षा, गलत सूचना, कृत्रिम बुद्धि शिक्षक और संश्लेषित मीडिया खंड को पूरा करते हैं।",
  },
  37: {
    en: "How intelligence is not one thing, so capability, alignment and control are separate problems. Chapters cover scaling and emergence, general architectures, memory, tools and autonomy, alignment, interpretability, evaluation and red teaming. Economic and social impact, governance, production agents, capability jumps and superintelligence scenarios end the volume.",
    hi: "बुद्धि एक ही चीज़ नहीं है, इसलिए क्षमता, संरेखण और नियंत्रण अलग-अलग समस्याएँ हैं। अध्यायों में स्केलिंग और उद्भव, सामान्य संरचनाएँ, स्मृति, उपकरण और स्वायत्तता, संरेखण, व्याख्यात्मकता, मूल्यांकन और लाल टीम जाँच हैं। आर्थिक और सामाजिक प्रभाव, शासन, उत्पादन में एजेंट, क्षमता की छलाँगें और महाबुद्धि परिदृश्य खंड को पूरा करते हैं।",
  },
  38: {
    en: "How ageing and inheritance are biological processes open to intervention, with ethical questions as hard as the science. Chapters cover cellular senescence, longevity interventions, human genetic editing, enhancement, prosthetics, reproductive futures and identity. Clinical trials, CRISPR in medicine and mind-uploading claims close the volume.",
    hi: "उम्र बढ़ना और वंशागति जैविक प्रक्रियाएँ हैं जिनमें हस्तक्षेप संभव है, और उनके नैतिक प्रश्न विज्ञान जितने कठिन हैं। अध्यायों में कोशिकीय जीर्णता, दीर्घायु उपाय, मानव जीन संपादन, क्षमता वृद्धि, कृत्रिम अंग, प्रजनन भविष्य और पहचान हैं। नैदानिक परीक्षण, चिकित्सा में क्रिस्पर और मन अपलोड करने के दावे खंड को पूरा करते हैं।",
  },
  39: {
    en: "How the next technology stack rests on quantum, nano and bio platforms, each with a hard limit. Chapters cover quantum computing hardware, algorithms and limits, nanomaterials, molecular machines, synthetic biology, energy and storage, and manufacturing at the limit. Risk and regulation, quantum advantage claims, graphene, mRNA and qubits, and self-assembling systems end the volume.",
    hi: "अगली तकनीकी परत क्वांटम, नैनो और जैव मंचों पर कैसे टिकी है, जिनमें हर एक की अपनी सीमा है। अध्यायों में क्वांटम कंप्यूटिंग हार्डवेयर, कलन विधि और सीमाएँ, नैनो पदार्थ, आणविक मशीनें, संश्लेषित जैव विज्ञान, ऊर्जा और भंडारण तथा सीमा पर निर्माण हैं। जोखिम और नियमन, क्वांटम श्रेष्ठता के दावे, ग्रेफ़ीन, एमआरएनए और क्यूबिट तथा स्वयं जुड़ने वाले तंत्र खंड को पूरा करते हैं।",
  },
  40: {
    en: "How long-run futures can be reasoned about with constraints of energy, biology, law and coordination. Chapters cover forecasting failures, resource limits, space habitats, terraforming, space law, virtual worlds, digital economies and existential risk. Intergenerational ethics, orbital infrastructure, Biosphere experiments and interstellar civilisation close the volume.",
    hi: "दूर के भविष्य पर ऊर्जा, जीव विज्ञान, कानून और समन्वय की बाधाओं के साथ कैसे सोचा जा सकता है। अध्यायों में पूर्वानुमान की विफलताएँ, संसाधन सीमाएँ, अंतरिक्ष आवास, भूमि-रूपांतरण, अंतरिक्ष कानून, आभासी दुनिया, डिजिटल अर्थव्यवस्था और अस्तित्वगत जोखिम हैं। पीढ़ीगत नैतिकता, कक्षीय ढाँचा, बायोस्फ़ियर प्रयोग और अंतरतारकीय सभ्यता खंड को पूरा करते हैं।",
  },
};
