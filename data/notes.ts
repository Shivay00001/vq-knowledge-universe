// Short Hindi notes, attached to the node id (the slug of the branch name).
//
// Rules for this file: a note only says what the field is, in plain Hindi.
// It adds no fact that is not already in the branch name or in common
// knowledge. `data/categories.ts` fails the build if a key matches no node.
// Numbers use Devanagari digits because the self-hosted font has no Latin digits.

export type Note = { text: string; lang: "hi" };

export const notes: Record<string, Note> = {
  // ---- A · Universe & Cosmos ------------------------------------------------
  "a-history-of-astronomy-ancient-astronomy": {
    text: "प्राचीन खगोल विज्ञान: बेबीलोन, यूनान और भारत के अभिलेख।",
    lang: "hi",
  },
  "a-history-of-astronomy-ancient-astronomy-indian-astronomy": {
    text: "भारतीय खगोल विज्ञान: आर्यभट और जंतर मंतर।",
    lang: "hi",
  },
  "a-cosmology-big-bang-theory": {
    text: "ब्रह्मांड का विस्तार और उसकी शुरुआती अवस्था।",
    lang: "hi",
  },
  "a-cosmology-cosmic-inflation": {
    text: "शुरुआती क्षणों में बहुत तेज़ फैलाव।",
    lang: "hi",
  },
  "a-astronomy-radio-astronomy": {
    text: "रेडियो तरंगों से आकाश का अध्ययन।",
    lang: "hi",
  },
  "a-astrophysics-star-formation": {
    text: "गैस और धूल के बादल से तारों का जन्म।",
    lang: "hi",
  },
  "a-planetary-science-planet-formation": {
    text: "तारे के चारों ओर ग्रहों का बनना।",
    lang: "hi",
  },
  "a-astrobiology-rna-world": {
    text: "जीवन की शुरुआत आरएनए से मानने वाला विचार।",
    lang: "hi",
  },
  "a-exoplanet-science-transit-method": {
    text: "ग्रह के सामने से गुज़रने पर तारे की रोशनी घटना।",
    lang: "hi",
  },
  "a-dark-matter-and-dark-energy-wimps": {
    text: "भारी और कमज़ोर रूप से टकराने वाले कणों की खोज।",
    lang: "hi",
  },
  "a-space-time-physics-general-relativity": {
    text: "गुरुत्व को दिक्-काल का मोड़ मानना।",
    lang: "hi",
  },
  "a-black-hole-physics-schwarzschild-solution": {
    text: "बिना घूर्णन वाले काले छिद्र का हल।",
    lang: "hi",
  },
  "a-space-exploration-propulsion": {
    text: "अंतरिक्ष यान को आगे धकेलने के तरीके।",
    lang: "hi",
  },
  "a-fate-of-the-universe-heat-death": {
    text: "अंत में सब जगह ऊष्मा का बराबर हो जाना।",
    lang: "hi",
  },
  "a-celestial-mechanics-three-body-problem": {
    text: "तीन पिंडों की गति का कठिन प्रश्न।",
    lang: "hi",
  },
  "a-history-of-astronomy-islamic-astronomy": {
    text: "वेधशालाओं और बीजगणित वाला इस्लामी खगोल युग।",
    lang: "hi",
  },

  // ---- B · Physics ---------------------------------------------------------
  "b-classical-mechanics-newtonian-mechanics": {
    text: "बल और गति के तीन नियम।",
    lang: "hi",
  },
  "b-thermodynamics-laws-of-thermodynamics": {
    text: "ऊष्मा और कार्य के चार नियम।",
    lang: "hi",
  },
  "b-thermodynamics-entropy": {
    text: "अव्यवस्था का माप।",
    lang: "hi",
  },
  "b-electromagnetism-electrostatics": {
    text: "रुके हुए आवेशों के बीच का बल।",
    lang: "hi",
  },
  "b-optics-geometric-optics": {
    text: "प्रकाश की किरणों से लेंस और दर्पण।",
    lang: "hi",
  },
  "b-quantum-mechanics-wave-functions": {
    text: "कण की अवस्था बताने वाला तरंग फलन।",
    lang: "hi",
  },
  "b-relativity-special-relativity": {
    text: "प्रकाश की गति के निकट समय और लंबाई।",
    lang: "hi",
  },
  "b-nuclear-physics-radioactivity": {
    text: "अस्थिर नाभिक का टूटना।",
    lang: "hi",
  },
  "b-particle-physics-standard-model": {
    text: "मूल कणों और तीन बलों का मॉडल।",
    lang: "hi",
  },
  "b-plasma-physics-plasma-basics": {
    text: "पदार्थ की चौथी अवस्था: आवेशित गैस।",
    lang: "hi",
  },
  "b-solid-state-physics-band-theory": {
    text: "ठोसों में इलेक्ट्रॉन के ऊर्जा पट्टे।",
    lang: "hi",
  },
  "b-fluid-dynamics-flow-regimes": {
    text: "स्मूद बहाव और उथल-पुथल वाला बहाव।",
    lang: "hi",
  },
  "b-chaos-theory-sensitive-dependence": {
    text: "छोटे बदलाव से बड़ा अंतर।",
    lang: "hi",
  },
  "b-acoustics-sound-waves": {
    text: "हवा में दबाव की तरंगें।",
    lang: "hi",
  },
  "b-metrology-si-units": {
    text: "माप की अंतर्राष्ट्रीय इकाइयाँ।",
    lang: "hi",
  },
  "b-atomic-physics-laser-cooling": {
    text: "प्रकाश से परमाणुओं को ठंडा करना।",
    lang: "hi",
  },

  // ---- C · Chemistry -------------------------------------------------------
  "c-general-and-physical-chemistry-atomic-structure": {
    text: "नाभिक और उसके चारों ओर इलेक्ट्रॉन।",
    lang: "hi",
  },
  "c-organic-chemistry-hydrocarbons": {
    text: "केवल कार्बन और हाइड्रोजन के यौगिक।",
    lang: "hi",
  },
  "c-inorganic-chemistry-coordination-compounds": {
    text: "धातु आयन और उसके चारों ओर लिगैंड।",
    lang: "hi",
  },
  "c-biochemistry-proteins": {
    text: "अमीनो अम्ल की श्रृंखला से बने प्रोटीन।",
    lang: "hi",
  },
  "c-analytical-chemistry-spectroscopy": {
    text: "प्रकाश के अवशोषण से पदार्थ पहचानना।",
    lang: "hi",
  },
  "c-analytical-chemistry-chromatography": {
    text: "मिश्रण के घटकों को अलग करना।",
    lang: "hi",
  },
  "c-industrial-chemistry-catalysis": {
    text: "उत्प्रेरक से प्रतिक्रिया तेज़ करना।",
    lang: "hi",
  },
  "c-polymer-chemistry-polymerisation": {
    text: "छोटे अणुओं से लंबी श्रृंखला बनाना।",
    lang: "hi",
  },
  "c-environmental-chemistry-atmospheric-chemistry": {
    text: "हवा में होने वाली रासायनिक क्रियाएँ।",
    lang: "hi",
  },
  "c-medicinal-chemistry-drug-design": {
    text: "रोग के लक्ष्य के लिए अणु गढ़ना।",
    lang: "hi",
  },
  "c-electrochemistry-batteries": {
    text: "रासायनिक ऊर्जा से बिजली।",
    lang: "hi",
  },
  "c-food-chemistry-food-components": {
    text: "भोजन में कार्बोहाइड्रेट, वसा और प्रोटीन।",
    lang: "hi",
  },
  "c-crystallography-x-ray-diffraction": {
    text: "एक्स-किरणों से क्रिस्टल की संरचना पढ़ना।",
    lang: "hi",
  },
  "c-green-chemistry-atom-economy": {
    text: "कितने परमाणु अंत में उत्पाद में आए।",
    lang: "hi",
  },

  // ---- D · Biology ---------------------------------------------------------
  "d-taxonomy-and-systematics-nomenclature": {
    text: "वैज्ञानिक नाम: द्विपद नामकरण और नमूना प्रतिरूप।",
    lang: "hi",
  },
  "d-zoology-animal-diversity": {
    text: "जंतुओं के वर्ग और उनके शरीर।",
    lang: "hi",
  },
  "d-botany-plant-physiology": {
    text: "पौधे पानी, प्रकाश और भोजन कैसे संभालते हैं।",
    lang: "hi",
  },
  "d-microbiology-bacteria": {
    text: "एक कोशिका वाले सूक्ष्म जीव।",
    lang: "hi",
  },
  "d-molecular-biology-central-dogma": {
    text: "डीएनए से आरएनए और फिर प्रोटीन।",
    lang: "hi",
  },
  "d-evolutionary-biology-natural-selection": {
    text: "अधिक जीवित रहने वालों के गुण आगे बढ़ते हैं।",
    lang: "hi",
  },
  "d-genetics-mendelian-genetics": {
    text: "मटर के प्रयोगों से वंशागति के नियम।",
    lang: "hi",
  },
  "d-ecology-populations": {
    text: "एक जाति के जीवों की संख्या और घनत्व।",
    lang: "hi",
  },
  "d-marine-biology-coral-reefs": {
    text: "उथले गर्म पानी में बने मूँगा के ढाँचे।",
    lang: "hi",
  },
  "d-neuroscience-neurons": {
    text: "तंत्रिका कोशिका और उसका संकेत।",
    lang: "hi",
  },
  "d-immunology-adaptive-immunity": {
    text: "एक विशेष रोगज़नक़ के लिए बनी प्रतिरक्षा।",
    lang: "hi",
  },
  "d-cell-biology-cell-cycle": {
    text: "कोशिका का विभाजन चक्र।",
    lang: "hi",
  },
  "d-virology-viral-structure": {
    text: "वायरस का आवरण और उसका जीन।",
    lang: "hi",
  },
  "d-paleontology-fossilisation": {
    text: "जीव कैसे पत्थर में बदल जाता है।",
    lang: "hi",
  },
  "d-ornithology-migration": {
    text: "पक्षियों का मौसमी प्रवास।",
    lang: "hi",
  },

  // ---- E · Human Body & Health --------------------------------------------
  "e-anatomy-skeletal-system": {
    text: "हड्डियों का ढाँचा और जोड़।",
    lang: "hi",
  },
  "e-physiology-cardiovascular-function": {
    text: "हृदय और रक्त वाहिकाओं का काम।",
    lang: "hi",
  },
  "e-pathology-inflammation": {
    text: "चोट पर शरीर की सूजन और मरम्मत।",
    lang: "hi",
  },
  "e-pharmacology-pharmacokinetics": {
    text: "दवा शरीर में कैसे घुलती, बँटती और निकलती है।",
    lang: "hi",
  },
  "e-surgery-principles-of-surgery": {
    text: "कटाई से पहले की सफ़ाई और सुरक्षा।",
    lang: "hi",
  },
  "e-psychiatry-mood-disorders": {
    text: "उदासी और उत्तेजना के लंबे दौरे।",
    lang: "hi",
  },
  "e-psychology-cognitive-psychology": {
    text: "ध्यान, स्मृति और सोच।",
    lang: "hi",
  },
  "e-endocrinology-hormone-axes": {
    text: "ग्रंथियों के बीच हार्मोन का संतुलन।",
    lang: "hi",
  },
  "e-cardiology-heart-disease": {
    text: "हृदय की धमनियों और वाल्व की बीमारी।",
    lang: "hi",
  },
  "e-oncology-cancer-biology": {
    text: "कोशिका का अनियंत्रित बढ़ना।",
    lang: "hi",
  },
  "e-public-health-epidemiology": {
    text: "रोग किस समूह में, कहाँ और क्यों फैलता है।",
    lang: "hi",
  },
  "e-nutrition-macronutrients": {
    text: "ऊर्जा देने वाले तीन पोषक।",
    lang: "hi",
  },
  "e-haematology-blood-cells": {
    text: "लाल और सफ़ेद रक्त कोशिकाएँ।",
    lang: "hi",
  },
  "e-neurology-epilepsy": {
    text: "मस्तिष्क में बार-बार विद्युत उछाल।",
    lang: "hi",
  },
  "e-ophthalmology-cataract": {
    text: "आँख के लेंस का धुँधलापन।",
    lang: "hi",
  },

  // ---- F · Earth & Environment --------------------------------------------
  "f-meteorology-weather-systems-monsoon": {
    text: "मानसून: दक्षिण-पश्चिम हवाओं से वर्षा का मौसम।",
    lang: "hi",
  },
  "f-geology-rocks": {
    text: "आग्नेय, अवसादी और रूपांतरित चट्टानें।",
    lang: "hi",
  },
  "f-geography-physical-geography": {
    text: "धरती की भू-आकृति, जलवायु और मिट्टी।",
    lang: "hi",
  },
  "f-meteorology-weather-systems": {
    text: "दबाव और हवा से बने मौसम के तंत्र।",
    lang: "hi",
  },
  "f-climatology-climate-system": {
    text: "दीर्घकालीन जलवायु की प्रणाली।",
    lang: "hi",
  },
  "f-oceanography-physical-oceanography": {
    text: "समुद्री धाराएँ, लहरें और ज्वार।",
    lang: "hi",
  },
  "f-hydrology-water-cycle": {
    text: "पानी का वाष्प, वर्षा और बहाव।",
    lang: "hi",
  },
  "f-soil-science-soil-formation": {
    text: "चट्टान से मिट्टी बनने की प्रक्रिया।",
    lang: "hi",
  },
  "f-seismology-earthquakes": {
    text: "भूकंप और उसकी तरंगें।",
    lang: "hi",
  },
  "f-volcanology-eruptions": {
    text: "ज्वालामुखी का विस्फोट।",
    lang: "hi",
  },
  "f-glaciology-ice-sheets": {
    text: "महाद्वीपों पर जमी बर्फ की चादरें।",
    lang: "hi",
  },
  "f-geochronology-radiometric-dating": {
    text: "क्षयकारी तत्वों से आयु मापना।",
    lang: "hi",
  },
  "f-air-quality-particulate-matter": {
    text: "हवा में तैरते महीन कण।",
    lang: "hi",
  },
  "f-disaster-science-flood-risk": {
    text: "बाढ़ की संभावना का आकलन।",
    lang: "hi",
  },
  "f-remote-sensing-satellite-platforms": {
    text: "उपग्रहों से धरती को देखना।",
    lang: "hi",
  },

  // ---- G · Mathematics -----------------------------------------------------
  "g-arithmetic-number-systems": {
    text: "भारतीय दशमलव स्थानीय मान पद्धति।",
    lang: "hi",
  },
  "g-algebra-polynomials": {
    text: "घातों वाले बहुपद और उनके मूल।",
    lang: "hi",
  },
  "g-geometry-euclidean-geometry": {
    text: "बिंदु, रेखा और कोण की ज्यामिति।",
    lang: "hi",
  },
  "g-trigonometry-identities": {
    text: "कोणों के साइन और कोसाइन के संबंध।",
    lang: "hi",
  },
  "g-calculus-limits": {
    text: "वह मान जिसकी ओर कोई राशि पहुँचती है।",
    lang: "hi",
  },
  "g-statistics-inference": {
    text: "नमूने से पूरे समूह का अनुमान।",
    lang: "hi",
  },
  "g-probability-random-variables": {
    text: "प्रायिकता से संख्या तक।",
    lang: "hi",
  },
  "g-number-theory-divisibility": {
    text: "भाजक, गुणनखंड और शेष।",
    lang: "hi",
  },
  "g-topology-point-set-topology": {
    text: "निरंतरता को खुले समुच्चय से परिभाषित करना।",
    lang: "hi",
  },
  "g-differential-equations-ordinary-equations": {
    text: "एक चर के बदलाव की दर वाले समीकरण।",
    lang: "hi",
  },
  "g-complex-analysis-complex-numbers": {
    text: "काल्पनिक इकाई वाली संख्याएँ।",
    lang: "hi",
  },
  "g-linear-algebra-vector-spaces": {
    text: "सदिशों का समुच्चय और उसका आधार।",
    lang: "hi",
  },
  "g-graph-theory-planarity": {
    text: "क्या ग्राफ़ बिना काटे समतल पर बन सकता है।",
    lang: "hi",
  },
  "g-abstract-algebra-groups": {
    text: "समूह: एक संक्रिया और उसके नियम।",
    lang: "hi",
  },
  "g-information-theory-entropy": {
    text: "सूचना की मात्रा का माप।",
    lang: "hi",
  },
  "g-game-theory-strategic-games": {
    text: "प्रतिद्वंद्वियों के बीच चुनाव।",
    lang: "hi",
  },

  // ---- H · Computer Science & Technology -----------------------------------
  "h-fundamentals-computing-basics": {
    text: "इनपुट, प्रक्रिया और आउटपुट।",
    lang: "hi",
  },
  "h-algorithms-and-data-structures-data-structures": {
    text: "सूची, ढेर और तालिका।",
    lang: "hi",
  },
  "h-operating-systems-processes": {
    text: "चल रहे कार्यक्रमों का प्रबंधन।",
    lang: "hi",
  },
  "h-networks-layered-models": {
    text: "नेटवर्क की परतें और उनका काम।",
    lang: "hi",
  },
  "h-databases-relational-model": {
    text: "तालिकाओं और संबंधों वाला डेटा।",
    lang: "hi",
  },
  "h-databases-transactions": {
    text: "या तो सब हो, या कुछ न हो।",
    lang: "hi",
  },
  "h-artificial-intelligence-search": {
    text: "समस्या का हल खोजने के रास्ते।",
    lang: "hi",
  },
  "h-machine-learning-supervised-learning": {
    text: "नमूनों से नियम सीखना।",
    lang: "hi",
  },
  "h-deep-learning-neural-networks": {
    text: "कई परतों वाला तंत्रिका जाल।",
    lang: "hi",
  },
  "h-cybersecurity-cryptography": {
    text: "गुप्त लिखने और पढ़ने की कला।",
    lang: "hi",
  },
  "h-cloud-computing-service-models": {
    text: "किराए पर सर्वर, मंच और सॉफ़्टवेयर।",
    lang: "hi",
  },
  "h-web-and-mobile-web-fundamentals": {
    text: "ब्राउज़र, एचटीएमएल और अनुरोध।",
    lang: "hi",
  },
  "h-quantum-computing-qubits": {
    text: "क्वांटम बिट: दो अवस्थाओं का मेल।",
    lang: "hi",
  },
  "h-software-engineering-testing": {
    text: "कोड की जाँच।",
    lang: "hi",
  },
  "h-computer-vision-object-detection": {
    text: "चित्र में वस्तु खोजना।",
    lang: "hi",
  },

  // ---- I · Social Sciences -------------------------------------------------
  "i-history-indian-history-vedic-period": {
    text: "वेदों की रचना का काल।",
    lang: "hi",
  },
  "i-history-indian-history-mauryas": {
    text: "मौर्य साम्राज्य, लगभग ३२१ से १८५ ईसा पूर्व।",
    lang: "hi",
  },
  "i-history-indian-history-mughals": {
    text: "भारत में मुग़ल शासन।",
    lang: "hi",
  },
  "i-history-indian-history-colonial-rule": {
    text: "ब्रिटिश शासन के अंतर्गत भारत।",
    lang: "hi",
  },
  "i-history-indian-history-independence": {
    text: "सन् १९४७ में भारत की स्वतंत्रता।",
    lang: "hi",
  },
  "i-history-prehistory": {
    text: "लेख से पहले का मानव इतिहास।",
    lang: "hi",
  },
  "i-history-ancient-world": {
    text: "प्राचीन सभ्यताएँ और उनके नगर।",
    lang: "hi",
  },
  "i-sociology-social-structure": {
    text: "वर्ग, जाति और संस्थाएँ।",
    lang: "hi",
  },
  "i-economics-microeconomics": {
    text: "एक बाज़ार में कीमत और चुनाव।",
    lang: "hi",
  },
  "i-economics-macroeconomics": {
    text: "देश की कुल आय, रोज़गार और मुद्रा।",
    lang: "hi",
  },
  "i-political-science-political-theory": {
    text: "राज्य, स्वतंत्रता और न्याय के विचार।",
    lang: "hi",
  },
  "i-anthropology-cultural-anthropology": {
    text: "लोगों के रीति-रिवाज और उनका अर्थ।",
    lang: "hi",
  },
  "i-archaeology-excavation": {
    text: "ज़मीन से प्रमाण निकालना।",
    lang: "hi",
  },
  "i-linguistics-phonetics": {
    text: "भाषण की ध्वनियाँ।",
    lang: "hi",
  },
  "i-education-learning-theory": {
    text: "सीखना कैसे होता है।",
    lang: "hi",
  },
  "i-demography-fertility": {
    text: "जन्म दर और उसे बदलने वाले कारण।",
    lang: "hi",
  },
  "i-criminology-policing": {
    text: "पुलिसिंग और अपराध।",
    lang: "hi",
  },
  "i-area-studies-south-asian-studies": {
    text: "दक्षिण एशिया का अध्ययन।",
    lang: "hi",
  },
  "i-labour-studies-informal-work": {
    text: "अनौपचारिक श्रम।",
    lang: "hi",
  },
  "i-gender-studies-gender-and-work": {
    text: "काम में लैंगिक अंतर।",
    lang: "hi",
  },

  // ---- J · Humanities ------------------------------------------------------
  "j-philosophy-eastern-philosophy": {
    text: "वेदांत, बौद्ध दर्शन, ताओवाद और न्याय।",
    lang: "hi",
  },
  "j-philosophy-eastern-philosophy-vedanta": {
    text: "उपनिषदों पर आधारित दर्शन।",
    lang: "hi",
  },
  "j-philosophy-eastern-philosophy-nyaya": {
    text: "तर्क और प्रमाण पर आधारित भारतीय दर्शन।",
    lang: "hi",
  },
  "j-religion-religious-texts-vedas": {
    text: "चार वेद: ऋग्वेद, सामवेद, यजुर्वेद और अथर्ववेद।",
    lang: "hi",
  },
  "j-religion-religious-texts-upanishads": {
    text: "वेदों के अंतिम भाग, जिनमें दर्शन है।",
    lang: "hi",
  },
  "j-literature-world-literature-sanskrit-epics": {
    text: "रामायण और महाभारत।",
    lang: "hi",
  },
  "j-music-world-music-indian-classical": {
    text: "हिंदुस्तानी और कर्नाटक संगीत।",
    lang: "hi",
  },
  "j-philosophy-metaphysics": {
    text: "अस्तित्व और वास्तविकता के मूल प्रश्न।",
    lang: "hi",
  },
  "j-philosophy-epistemology": {
    text: "ज्ञान कैसे बनता है और उसकी सीमा।",
    lang: "hi",
  },
  "j-ethics-normative-ethics": {
    text: "क्या अच्छा है, यह तय करने के सिद्धांत।",
    lang: "hi",
  },
  "j-logic-formal-logic": {
    text: "निष्कर्ष की वैधता।",
    lang: "hi",
  },
  "j-literature-genres": {
    text: "काव्य, नाटक और उपन्यास के रूप।",
    lang: "hi",
  },
  "j-art-art-history": {
    text: "कला का कालक्रम।",
    lang: "hi",
  },
  "j-music-music-theory": {
    text: "स्वर, राग और संरचना।",
    lang: "hi",
  },
  "j-film-and-media-film-language": {
    text: "कैमरा, कट और ध्वनि की भाषा।",
    lang: "hi",
  },
  "j-religion-comparative-religion": {
    text: "धर्मों की तुलना।",
    lang: "hi",
  },
  "j-mythology-world-mythologies": {
    text: "दुनिया की कथाएँ।",
    lang: "hi",
  },
  "j-communication-rhetoric": {
    text: "बोलकर मनाने की कला।",
    lang: "hi",
  },
  "j-dance-classical-forms": {
    text: "भरतनाट्यम, कथक और ओडिसी।",
    lang: "hi",
  },
  "j-epigraphy-and-palaeography-scripts": {
    text: "पुरानी लिपियाँ पढ़ना।",
    lang: "hi",
  },
  "j-numismatics-coinage": {
    text: "सिक्कों से इतिहास।",
    lang: "hi",
  },
  "j-translation-studies-literary-translation": {
    text: "साहित्य का अनुवाद।",
    lang: "hi",
  },

  // ---- K · Business & Management ------------------------------------------
  "k-accounting-taxation-gst": {
    text: "भारत में २०१७ से लागू अप्रत्यक्ष कर।",
    lang: "hi",
  },
  "k-accounting-financial-accounting": {
    text: "लेन-देन का हिसाब।",
    lang: "hi",
  },
  "k-accounting-management-accounting": {
    text: "लागत और निर्णय के लिए हिसाब।",
    lang: "hi",
  },
  "k-finance-corporate-finance": {
    text: "पूँजी कहाँ लगाएँ।",
    lang: "hi",
  },
  "k-finance-investments": {
    text: "जोखिम और प्रतिफल।",
    lang: "hi",
  },
  "k-marketing-market-research": {
    text: "ग्राहक को समझना।",
    lang: "hi",
  },
  "k-marketing-branding": {
    text: "नाम और पहचान।",
    lang: "hi",
  },
  "k-human-resource-management-recruitment": {
    text: "कर्मचारी चुनना।",
    lang: "hi",
  },
  "k-entrepreneurship-opportunity": {
    text: "अवसर पहचानना।",
    lang: "hi",
  },
  "k-strategic-management-strategy-analysis": {
    text: "प्रतिस्पर्धा का विश्लेषण।",
    lang: "hi",
  },
  "k-operations-quality": {
    text: "गुणवत्ता नियंत्रण।",
    lang: "hi",
  },
  "k-project-management-planning": {
    text: "समय, काम और संसाधन की योजना।",
    lang: "hi",
  },
  "k-business-law-contracts": {
    text: "अनुबंध के नियम।",
    lang: "hi",
  },
  "k-banking-credit": {
    text: "ऋण देना और उसका जोखिम।",
    lang: "hi",
  },
  "k-logistics-and-shipping-freight": {
    text: "माल की ढुलाई।",
    lang: "hi",
  },
  "k-corporate-governance-boards": {
    text: "निदेशक मंडल और उसकी जवाबदेही।",
    lang: "hi",
  },

  // ---- L · Engineering -----------------------------------------------------
  "l-mechanical-engineering-statics-and-dynamics": {
    text: "रुके और चलते ढाँचों पर बल।",
    lang: "hi",
  },
  "l-electrical-engineering-circuits": {
    text: "परिपथ: वोल्ट, धारा और प्रतिरोध।",
    lang: "hi",
  },
  "l-electronics-and-communication-digital-electronics": {
    text: "शून्य और एक का तर्क।",
    lang: "hi",
  },
  "l-civil-engineering-structures": {
    text: "पुल और इमारत का ढाँचा।",
    lang: "hi",
  },
  "l-chemical-engineering-reaction-engineering": {
    text: "रिएक्टर में प्रतिक्रिया की गति।",
    lang: "hi",
  },
  "l-aerospace-engineering-aerodynamics": {
    text: "हवा में उड़ान का बल।",
    lang: "hi",
  },
  "l-computer-engineering-architecture": {
    text: "प्रोसेसर और स्मृति की बनावट।",
    lang: "hi",
  },
  "l-biotechnology-engineering-bioprocessing": {
    text: "जैविक उत्पाद बड़े पैमाने पर बनाना।",
    lang: "hi",
  },
  "l-metallurgy-alloys": {
    text: "धातुओं का मिश्रण।",
    lang: "hi",
  },
  "l-marine-engineering-naval-architecture": {
    text: "जहाज़ का आकार और स्थिरता।",
    lang: "hi",
  },
  "l-petroleum-engineering-drilling": {
    text: "तेल के कुओं की खुदाई।",
    lang: "hi",
  },
  "l-mechatronics-sensors-and-actuators": {
    text: "संवेदक और गति उत्पन्न करने वाले पुर्ज़े।",
    lang: "hi",
  },
  "l-nanotechnology-nanomaterials": {
    text: "नैनो माप के पदार्थ।",
    lang: "hi",
  },
  "l-reliability-engineering-maintenance": {
    text: "विफलता रोकने के लिए रखरखाव।",
    lang: "hi",
  },
  "l-nuclear-engineering-reactor-design": {
    text: "रिएक्टर का कोर और शीतलन।",
    lang: "hi",
  },

  // ---- M · Law & Justice ---------------------------------------------------
  "m-legal-history-hindu-law": {
    text: "धर्मशास्त्र, प्रथा और संहिताकरण।",
    lang: "hi",
  },
  "m-constitutional-law-fundamental-rights": {
    text: "भारतीय संविधान के मूल अधिकार।",
    lang: "hi",
  },
  "m-constitutional-law-structure-of-state": {
    text: "संघ, राज्य और शक्तियों का बँटवारा।",
    lang: "hi",
  },
  "m-criminal-law-offences": {
    text: "अपराध और सज़ा।",
    lang: "hi",
  },
  "m-criminal-law-procedure": {
    text: "जाँच, विचारण और अपील।",
    lang: "hi",
  },
  "m-civil-law-contracts": {
    text: "करार की वैधता।",
    lang: "hi",
  },
  "m-civil-law-torts": {
    text: "नुकसान की भरपाई।",
    lang: "hi",
  },
  "m-corporate-law-company-formation": {
    text: "कंपनी बनाना।",
    lang: "hi",
  },
  "m-international-law-treaties": {
    text: "देशों के बीच संधियाँ।",
    lang: "hi",
  },
  "m-tax-law-direct-tax": {
    text: "आय पर सीधा कर।",
    lang: "hi",
  },
  "m-intellectual-property-rights-patents": {
    text: "आविष्कार का अधिकार।",
    lang: "hi",
  },
  "m-environmental-law-pollution-control": {
    text: "प्रदूषण पर नियम।",
    lang: "hi",
  },
  "m-cyber-law-data-protection": {
    text: "निजी डेटा की सुरक्षा।",
    lang: "hi",
  },
  "m-labour-law-wages": {
    text: "मज़दूरी के नियम।",
    lang: "hi",
  },
  "m-legal-history-roman-law": {
    text: "रोमन कानून।",
    lang: "hi",
  },
  "m-consumer-law-product-liability": {
    text: "वस्तु से हुई हानि की ज़िम्मेदारी।",
    lang: "hi",
  },

  // ---- N · Future & Advanced Fields ---------------------------------------
  "n-agi-architecture": {
    text: "सामान्य बुद्धि की बनावट।",
    lang: "hi",
  },
  "n-asi-recursive-improvement": {
    text: "स्वयं को बेहतर करना।",
    lang: "hi",
  },
  "n-asi-control-problems": {
    text: "अत्यधिक शक्तिशाली तंत्र पर नियंत्रण का प्रश्न।",
    lang: "hi",
  },
  "n-space-colonisation-habitats": {
    text: "अंतरिक्ष में रहने की जगह।",
    lang: "hi",
  },
  "n-genetic-engineering-somatic-editing": {
    text: "शरीर की कोशिकाओं में बदलाव।",
    lang: "hi",
  },
  "n-synthetic-biology-synthetic-genomes": {
    text: "कृत्रिम जीनोम।",
    lang: "hi",
  },
  "n-transhumanism-enhancement": {
    text: "मानव क्षमता बढ़ाना।",
    lang: "hi",
  },
  "n-quantum-biology-photosynthesis": {
    text: "पौधों में क्वांटम प्रभाव।",
    lang: "hi",
  },
  "n-nanorobotics-medical-nanobots": {
    text: "शरीर के भीतर नैनो यंत्र।",
    lang: "hi",
  },
  "n-neurotechnology-neural-imaging": {
    text: "मस्तिष्क की तस्वीर लेना।",
    lang: "hi",
  },
  "n-brain-computer-interfaces-invasive-bcis": {
    text: "मस्तिष्क में लगे इलेक्ट्रोड।",
    lang: "hi",
  },
  "n-time-physics-arrow-of-time": {
    text: "समय की दिशा।",
    lang: "hi",
  },
  "n-biotechnology-frontiers-gene-drives": {
    text: "जीन ड्राइव से पूरी जाति में बदलाव।",
    lang: "hi",
  },
  "n-climate-technology-carbon-removal": {
    text: "हवा से कार्बन निकालना।",
    lang: "hi",
  },
  "n-energy-futures-fusion": {
    text: "संलयन से ऊर्जा।",
    lang: "hi",
  },

  // ---- O · Skill-Based Domains --------------------------------------------
  "o-communication-speaking": {
    text: "बोलने का अभ्यास।",
    lang: "hi",
  },
  "o-communication-writing": {
    text: "साफ़ लिखना।",
    lang: "hi",
  },
  "o-leadership-vision": {
    text: "दिशा देना।",
    lang: "hi",
  },
  "o-productivity-time-systems": {
    text: "समय प्रबंधन के तरीके।",
    lang: "hi",
  },
  "o-creativity-idea-generation": {
    text: "विचार निकालना।",
    lang: "hi",
  },
  "o-critical-thinking-evidence": {
    text: "साक्ष्य परखना।",
    lang: "hi",
  },
  "o-negotiation-preparation": {
    text: "बातचीत से पहले की तैयारी।",
    lang: "hi",
  },
  "o-decision-making-biases": {
    text: "सोच के झुकाव।",
    lang: "hi",
  },
  "o-memory-techniques-encoding": {
    text: "याद रखने के तरीके।",
    lang: "hi",
  },
  "o-research-skills-reading-papers": {
    text: "शोध पत्र पढ़ना।",
    lang: "hi",
  },
  "o-data-literacy-statistics-basics": {
    text: "औसत, फैलाव और नमूना।",
    lang: "hi",
  },
  "o-financial-literacy-budgeting": {
    text: "बजट बनाना।",
    lang: "hi",
  },
  "o-language-learning-vocabulary": {
    text: "शब्द याद करना।",
    lang: "hi",
  },
  "o-first-aid-cpr": {
    text: "साँस रुकने पर सीपीआर।",
    lang: "hi",
  },
  "o-teaching-explanation": {
    text: "किसी बात को समझाना।",
    lang: "hi",
  },

  // ---- P · Interdisciplinary & Meta Studies -------------------------------
  "p-interdisciplinary-studies-research-methodology": {
    text: "शोध की विधि।",
    lang: "hi",
  },
  "p-futures-and-foresight-scenario-planning": {
    text: "भविष्य के परिदृश्य।",
    lang: "hi",
  },
  "p-systems-and-complexity-systems-thinking": {
    text: "पूरे तंत्र को एक साथ देखना।",
    lang: "hi",
  },
  "p-systems-and-complexity-complex-adaptive-systems": {
    text: "स्वयं को बदलने वाले तंत्र।",
    lang: "hi",
  },
  "p-meta-learning-learning-science": {
    text: "सीखने का विज्ञान।",
    lang: "hi",
  },
  "p-science-communication-writing": {
    text: "विज्ञान को सरल भाषा में लिखना।",
    lang: "hi",
  },
  "p-research-ethics-consent": {
    text: "शोध में सहमति।",
    lang: "hi",
  },
  "p-research-ethics-integrity": {
    text: "शोध में ईमानदारी।",
    lang: "hi",
  },
  "p-peer-review-refereeing": {
    text: "शोध की समीक्षा।",
    lang: "hi",
  },
  "p-peer-review-open-review": {
    text: "खुली समीक्षा।",
    lang: "hi",
  },
  "p-bibliometrics-citation-analysis": {
    text: "उद्धरण का विश्लेषण।",
    lang: "hi",
  },
  "p-knowledge-management-taxonomies": {
    text: "ज्ञान का वर्गीकरण।",
    lang: "hi",
  },
  "p-knowledge-management-documentation": {
    text: "दस्तावेज़ीकरण।",
    lang: "hi",
  },
  "p-interdisciplinary-methods-mixed-methods": {
    text: "गुणात्मक और मात्रात्मक विधि साथ में।",
    lang: "hi",
  },

  // ---- A · Universe & Cosmos: second shelf -------------------------------
  "a-cosmology-multiverse": { text: "एक से अधिक ब्रह्मांडों की कल्पना।", lang: "hi" },
  "a-cosmology-cmb": { text: "ब्रह्मांड की शुरुआती रोशनी, जो आज भी हर दिशा से आती है।", lang: "hi" },
  "a-cosmology-bao": { text: "आकाशगंगाओं की दूरी में पुरानी ध्वनि तरंगों का निशान।", lang: "hi" },
  "a-cosmology-loop-quantum-cosmology": { text: "क्वांटम ज्यामिति से ब्रह्मांड की शुरुआत समझाने का प्रयास।", lang: "hi" },
  "a-cosmology-nucleosynthesis": { text: "शुरुआती ब्रह्मांड में हल्के तत्वों के नाभिक बनना।", lang: "hi" },
  "a-cosmology-cosmic-distance-ladder": { text: "पास के तारों से दूर आकाशगंगाओं तक दूरी मापने की सीढ़ी।", lang: "hi" },
  "a-astronomy-optical-astronomy": { text: "दिखने वाले प्रकाश से आकाश का अध्ययन।", lang: "hi" },
  "a-astronomy-x-ray-astronomy": { text: "एक्स-किरणों से गर्म और हिंसक ब्रह्मांडीय घटनाएँ देखना।", lang: "hi" },
  "a-astronomy-gamma-ray-astronomy": { text: "सबसे अधिक ऊर्जा वाली गामा किरणों से आकाश देखना।", lang: "hi" },
  "a-astronomy-infrared-astronomy": { text: "अवरक्त किरणों से ठंडी धूल और दूर की वस्तुएँ देखना।", lang: "hi" },
  "a-astronomy-ultraviolet-astronomy": { text: "पराबैंगनी प्रकाश से गर्म तारों का अध्ययन।", lang: "hi" },
  "a-astrophysics-stellar-fusion": { text: "तारों के भीतर हल्के नाभिकों का जुड़कर ऊर्जा देना।", lang: "hi" },
  "a-astrophysics-stellar-lifecycle": { text: "तारे का जन्म से अंत तक का सफ़र।", lang: "hi" },
  "a-astrophysics-supernovae": { text: "बड़े तारों का बहुत तेज़ और चमकीला विस्फोट।", lang: "hi" },
  "a-astrophysics-neutron-stars": { text: "सुपरनोवा के बाद बचा बहुत घना तारकीय अवशेष।", lang: "hi" },
  "a-astrophysics-black-holes": { text: "इतना घना क्षेत्र जहाँ से प्रकाश भी बाहर नहीं आ सकता।", lang: "hi" },
  "a-astrophysics-galaxies": { text: "तारों, गैस और धूल के विशाल समूह।", lang: "hi" },
  "a-astrophysics-agn": { text: "आकाशगंगा के केंद्र में बहुत चमकीला सक्रिय नाभिक।", lang: "hi" },
  "a-astrophysics-quasars": { text: "दूर की आकाशगंगाओं के अत्यंत चमकीले केंद्र।", lang: "hi" },
  "a-planetary-science-planet-types": { text: "चट्टानी, गैसीय और बर्फ़ीले ग्रहों के प्रकार।", lang: "hi" },
  "a-planetary-science-exoplanets": { text: "सूर्य के बाहर अन्य तारों की परिक्रमा करने वाले ग्रह।", lang: "hi" },
  "a-planetary-science-planetary-interiors": { text: "ग्रह के भीतर की परतें और उसका केंद्र।", lang: "hi" },
  "a-planetary-science-magnetic-fields": { text: "ग्रहों के चारों ओर चुंबकीय क्षेत्र और उसकी ढाल।", lang: "hi" },
  "a-planetary-science-small-bodies": { text: "क्षुद्रग्रह, धूमकेतु और अन्य छोटे पिंड।", lang: "hi" },

  // ---- B · Physics: second shelf ------------------------------------------
  "b-classical-mechanics-lagrangian-mechanics": { text: "गति को ऊर्जा के अंतर से निकालने का तरीका।", lang: "hi" },
  "b-classical-mechanics-hamiltonian-mechanics": { text: "गति को स्थिति और संवेग से लिखने का तरीका।", lang: "hi" },
  "b-classical-mechanics-rotational-motion": { text: "घूमते पिंडों की गति और कोणीय संवेग।", lang: "hi" },
  "b-classical-mechanics-oscillations": { text: "इधर-उधर दोहराई जाने वाली गति।", lang: "hi" },
  "b-classical-mechanics-gravitation": { text: "द्रव्यमानों के बीच लगने वाला आकर्षण बल।", lang: "hi" },
  "b-thermodynamics-heat-transfer": { text: "ऊष्मा का चालन, संवहन और विकिरण से बहना।", lang: "hi" },
  "b-thermodynamics-phase-transitions": { text: "ठोस, तरल और गैस के बीच बदलाव।", lang: "hi" },
  "b-thermodynamics-statistical-mechanics": { text: "कणों की गिनती से ऊष्मा के नियम समझाना।", lang: "hi" },
  "b-electromagnetism-magnetostatics": { text: "रुके चुंबक और स्थिर धाराओं का चुंबकत्व।", lang: "hi" },
  "b-electromagnetism-induction": { text: "बदलते चुंबकीय क्षेत्र से धारा पैदा होना।", lang: "hi" },
  "b-electromagnetism-maxwell-equations": { text: "बिजली और चुंबकत्व को जोड़ने वाले चार समीकरण।", lang: "hi" },
  "b-electromagnetism-electromagnetic-waves": { text: "बिजली और चुंबकीय क्षेत्र की चलती तरंगें।", lang: "hi" },
  "b-optics-wave-optics": { text: "प्रकाश के तरंग रूप से व्यतिकरण और विवर्तन।", lang: "hi" },
  "b-optics-lasers": { text: "एक ही रंग और दिशा वाली तीव्र प्रकाश किरण।", lang: "hi" },
  "b-optics-nonlinear-optics": { text: "तेज़ प्रकाश में पदार्थ का अनोखा व्यवहार।", lang: "hi" },
  "b-quantum-mechanics-operators": { text: "क्वांटम मापों को दर्शाने वाले गणितीय नियम।", lang: "hi" },
  "b-quantum-mechanics-schr-dinger-equation": { text: "क्वांटम तरंग फलन के बदलाव का समीकरण।", lang: "hi" },
  "b-quantum-mechanics-quantum-entanglement": { text: "दूर कणों की अवस्थाओं का आपस में जुड़ा होना।", lang: "hi" },
  "b-quantum-mechanics-interpretations": { text: "क्वांटम गणित के अर्थ पर अलग-अलग विचार।", lang: "hi" },
  "b-relativity-general-relativity": { text: "गुरुत्व को द्रव्यमान से मुड़ी जगह और समय मानना।", lang: "hi" },
  "b-relativity-relativistic-astrophysics": { text: "तेज़ गति और प्रबल गुरुत्व वाले खगोलीय पिंड।", lang: "hi" },
  "b-nuclear-physics-nuclear-structure": { text: "नाभिक में प्रोटॉन और न्यूट्रॉन की बनावट।", lang: "hi" },
  "b-nuclear-physics-fission": { text: "भारी नाभिक का टूटकर ऊर्जा देने की क्रिया।", lang: "hi" },
  "b-nuclear-physics-fusion": { text: "हल्के नाभिकों का जुड़कर भारी नाभिक बनना।", lang: "hi" },

  // ---- C · Chemistry: second shelf ----------------------------------------
  "c-general-and-physical-chemistry-chemical-bonding": { text: "परमाणुओं को जोड़ने वाले आयनिक और सहसंयोजी बंध।", lang: "hi" },
  "c-general-and-physical-chemistry-stoichiometry": { text: "प्रतिक्रिया में पदार्थों के अनुपात का हिसाब।", lang: "hi" },
  "c-general-and-physical-chemistry-thermochemistry": { text: "रासायनिक प्रतिक्रिया में ऊष्मा का बदलाव।", lang: "hi" },
  "c-general-and-physical-chemistry-kinetics": { text: "प्रतिक्रिया कितनी तेज़ होती है, इसका अध्ययन।", lang: "hi" },
  "c-general-and-physical-chemistry-equilibrium": { text: "आगे और पीछे की प्रतिक्रिया का बराबर हो जाना।", lang: "hi" },
  "c-organic-chemistry-functional-groups": { text: "अणु के वे हिस्से जो उसका स्वभाव तय करते हैं।", lang: "hi" },
  "c-organic-chemistry-reaction-mechanisms": { text: "प्रतिक्रिया के चरण और बीच के मध्यवर्ती।", lang: "hi" },
  "c-organic-chemistry-stereochemistry": { text: "एक ही अणु की तीन आयामों में अलग बनावट।", lang: "hi" },
  "c-organic-chemistry-synthesis": { text: "सरल पदार्थों से नया अणु बनाना।", lang: "hi" },
  "c-inorganic-chemistry-transition-metals": { text: "बीच की पंक्ति की धातुएँ और उनके रंग, चुंबकत्व।", lang: "hi" },
  "c-inorganic-chemistry-main-group-elements": { text: "आवर्त सारणी के मुख्य समूह के तत्व।", lang: "hi" },
  "c-inorganic-chemistry-organometallics": { text: "धातु और कार्बन के बीच सीधा बंध।", lang: "hi" },
  "c-biochemistry-nucleic-acids": { text: "डीएनए और आरएनए जैसे वंशागति के अणु।", lang: "hi" },
  "c-biochemistry-metabolism": { text: "शरीर में ऊर्जा बनाने और खर्च करने की क्रियाएँ।", lang: "hi" },
  "c-biochemistry-lipids-and-membranes": { text: "वसा और कोशिका की झिल्ली।", lang: "hi" },
  "c-analytical-chemistry-titration": { text: "ज्ञात सांद्रता से अज्ञात मात्रा नापना।", lang: "hi" },
  "c-analytical-chemistry-electroanalysis": { text: "बिजली से पदार्थ की मात्रा और पहचान।", lang: "hi" },
  "c-industrial-chemistry-process-design": { text: "रासायनिक संयंत्र की प्रक्रिया और उपकरण चुनना।", lang: "hi" },
  "c-industrial-chemistry-commodity-chemicals": { text: "बड़े पैमाने पर बनने वाले रोज़मर्रा के रसायन।", lang: "hi" },
  "c-polymer-chemistry-polymer-properties": { text: "बहुलक की मज़बूती, लचीलापन और व्यवहार।", lang: "hi" },
  "c-polymer-chemistry-biopolymers": { text: "प्रकृति से मिलने वाले बहुलक जैसे प्रोटीन।", lang: "hi" },
  "c-environmental-chemistry-water-chemistry": { text: "पानी में घुले पदार्थ और उसकी गुणवत्ता।", lang: "hi" },
  "c-environmental-chemistry-soil-chemistry": { text: "मिट्टी में पोषक तत्व और रासायनिक क्रियाएँ।", lang: "hi" },
  "c-environmental-chemistry-pollution": { text: "हवा, पानी और मिट्टी में फैला प्रदूषण।", lang: "hi" },
  "c-medicinal-chemistry-drug-metabolism": { text: "दवा को शरीर कैसे तोड़ता और बाहर करता है।", lang: "hi" },
  "c-medicinal-chemistry-natural-products": { text: "पौधों और सूक्ष्मजीवों से मिले उपयोगी अणु।", lang: "hi" },

  // ---- D · Biology: second shelf ------------------------------------------
  "d-zoology-comparative-anatomy": { text: "अलग जंतुओं के अंगों की तुलना।", lang: "hi" },
  "d-zoology-animal-behaviour": { text: "जंतु क्या करते हैं और क्यों।", lang: "hi" },
  "d-zoology-field-zoology": { text: "जंगल में जाकर जंतुओं का अध्ययन।", lang: "hi" },
  "d-botany-plant-anatomy": { text: "पौधों के ऊतक और भीतरी बनावट।", lang: "hi" },
  "d-botany-plant-diversity": { text: "पौधों की जातियों की विविधता।", lang: "hi" },
  "d-botany-ethnobotany": { text: "लोग पौधों का उपयोग कैसे करते हैं।", lang: "hi" },
  "d-microbiology-archaea": { text: "अत्यंत प्राचीन एककोशिकीय सूक्ष्मजीव।", lang: "hi" },
  "d-microbiology-viruses": { text: "मेज़बान कोशिका में ही बढ़ने वाले वायरस।", lang: "hi" },
  "d-microbiology-fungi": { text: "कवक: यीस्ट, मोल्ड और मशरूम।", lang: "hi" },
  "d-molecular-biology-gene-regulation": { text: "जीन कब चालू और बंद हों, उसका नियंत्रण।", lang: "hi" },
  "d-molecular-biology-genetic-engineering": { text: "जीन को काट-जोड़कर नया गुण डालना।", lang: "hi" },
  "d-evolutionary-biology-speciation": { text: "एक जाति से नई जातियाँ बनने की प्रक्रिया।", lang: "hi" },
  "d-evolutionary-biology-phylogenetics": { text: "विकास के रिश्तों का वृक्ष बनाना।", lang: "hi" },
  "d-evolutionary-biology-major-transitions": { text: "जीवन में बड़े बदलाव जैसे कोशिका से शरीर।", lang: "hi" },
  "d-genetics-population-genetics": { text: "समूह में जीनों की आवृत्ति और बदलाव।", lang: "hi" },
  "d-genetics-genomics": { text: "पूरे जीनोम का अध्ययन।", lang: "hi" },
  "d-ecology-communities": { text: "एक साथ रहने वाली अलग जातियाँ।", lang: "hi" },
  "d-ecology-ecosystems": { text: "जीव और उनका निर्जीव पर्यावरण मिलकर।", lang: "hi" },
  "d-ecology-conservation": { text: "जैव विविधता को बचाने के प्रयास।", lang: "hi" },
  "d-marine-biology-ocean-life-zones": { text: "समुद्र में गहराई के साथ जीवन के क्षेत्र।", lang: "hi" },
  "d-marine-biology-marine-vertebrates": { text: "मछलियाँ, व्हेल और समुद्री सरीसृप।", lang: "hi" },
  "d-neuroscience-neural-circuits": { text: "तंत्रिका कोशिकाओं के जुड़े हुए नेटवर्क।", lang: "hi" },
  "d-neuroscience-brains": { text: "मस्तिष्क की संरचना और उसके भाग।", lang: "hi" },
  "d-neuroscience-neurotransmitters": { text: "तंत्रिका कोशिकाओं के बीच संदेश पहुँचाने वाले रसायन।", lang: "hi" },
  "d-neuroscience-cognitive-neuroscience": { text: "सोच, ध्यान और स्मृति का मस्तिष्क से संबंध।", lang: "hi" },

  // ---- E · Human Body & Health: second shelf ------------------------------
  "e-anatomy-muscular-system": { text: "शरीर की मांसपेशियाँ और उनका संकुचन।", lang: "hi" },
  "e-anatomy-organ-topography": { text: "अंगों की आपसी जगह और उनके स्थान।", lang: "hi" },
  "e-anatomy-neuroanatomy": { text: "मस्तिष्क और तंत्रिका तंत्र की बनावट।", lang: "hi" },
  "e-physiology-respiratory-function": { text: "फेफड़ों से ऑक्सीजन लेना और कार्बन डाइऑक्साइड छोड़ना।", lang: "hi" },
  "e-physiology-renal-function": { text: "गुर्दे का खून छानना और पेशाब बनाना।", lang: "hi" },
  "e-pathology-neoplasia": { text: "कोशिकाओं की असामान्य नई वृद्धि।", lang: "hi" },
  "e-pathology-infection": { text: "रोगाणुओं का शरीर में प्रवेश और फैलाव।", lang: "hi" },
  "e-pathology-systemic-disease": { text: "पूरे शरीर को प्रभावित करने वाली बीमारी।", lang: "hi" },
  "e-pharmacology-pharmacodynamics": { text: "दवा शरीर पर कैसे असर करती है।", lang: "hi" },
  "e-pharmacology-drug-classes": { text: "एक जैसे काम करने वाली दवाओं के समूह।", lang: "hi" },
  "e-surgery-specialties": { text: "सर्जरी की अलग-अलग शाखाएँ।", lang: "hi" },
  "e-surgery-transplantation": { text: "एक शरीर से अंग लेकर दूसरे में लगाना।", lang: "hi" },
  "e-psychiatry-psychosis": { text: "वास्तविकता से संपर्क टूटने की स्थिति।", lang: "hi" },
  "e-psychiatry-anxiety-and-trauma": { text: "लंबी चिंता और चोट के बाद का मनोविकार।", lang: "hi" },
  "e-psychology-developmental-psychology": { text: "बाल्यकाल से बुढ़ापे तक मन का विकास।", lang: "hi" },
  "e-psychology-social-psychology": { text: "लोग दूसरों के सामने कैसे सोचते और व्यवहार करते हैं।", lang: "hi" },
  "e-endocrinology-metabolic-disorders": { text: "शरीर के भीतर चयापचय की गड़बड़ी।", lang: "hi" },
  "e-endocrinology-reproductive-hormones": { text: "प्रजनन को नियंत्रित करने वाले हार्मोन।", lang: "hi" },
  "e-cardiology-diagnostics": { text: "हृदय रोग की जाँच और पहचान।", lang: "hi" },
  "e-cardiology-prevention": { text: "हृदय रोग रोकने के उपाय और जीवनशैली।", lang: "hi" },
  "e-oncology-treatment": { text: "कैंसर का इलाज: शल्य, दवा और विकिरण।", lang: "hi" },
  "e-oncology-screening": { text: "लक्षण से पहले कैंसर की जाँच।", lang: "hi" },
  "e-radiology-imaging-modalities": { text: "एक्स-रे, सीटी, एमआरआई और सोनोग्राफ़ी।", lang: "hi" },
  "e-radiology-interventional-radiology": { text: "बिना बड़े चीरे, तस्वीर की मदद से इलाज।", lang: "hi" },
  "e-radiology-radiation-safety": { text: "विकिरण से मरीज़ और कर्मचारी की रक्षा।", lang: "hi" },

  // ---- F · Earth & Environment: second shelf ------------------------------
  "f-geology-minerals": { text: "प्राकृतिक रूप से बने ठोस क्रिस्टलीय पदार्थ।", lang: "hi" },
  "f-geology-structural-geology": { text: "चट्टानों का मुड़ना, टूटना और भ्रंश।", lang: "hi" },
  "f-geology-stratigraphy": { text: "चट्टानों की परतों का क्रम और उम्र।", lang: "hi" },
  "f-geography-human-geography": { text: "इंसान, उसकी जगह और गतिविधियों का भूगोल।", lang: "hi" },
  "f-geography-cartography": { text: "नक्शे बनाने और पढ़ने की कला।", lang: "hi" },
  "f-meteorology-atmosphere": { text: "पृथ्वी को घेरने वाली हवा की परतें।", lang: "hi" },
  "f-meteorology-forecasting": { text: "आने वाले मौसम का पूर्वानुमान।", lang: "hi" },
  "f-climatology-palaeoclimate": { text: "चट्टानों और बर्फ़ से प्राचीन जलवायु पढ़ना।", lang: "hi" },
  "f-climatology-climate-change": { text: "ग्रीनहाउस गैसों से जलवायु का लंबा बदलाव।", lang: "hi" },
  "f-oceanography-chemical-oceanography": { text: "समुद्री पानी में घुले तत्वों का रसायन।", lang: "hi" },
  "f-oceanography-marine-geology": { text: "समुद्र तल की चट्टानें और उसकी बनावट।", lang: "hi" },
  "f-hydrology-groundwater": { text: "ज़मीन के नीचे जमा पानी।", lang: "hi" },
  "f-hydrology-river-systems": { text: "नदियाँ, उनकी सहायक धाराएँ और बहाव।", lang: "hi" },
  "f-soil-science-soil-properties": { text: "मिट्टी का रंग, बनावट और पानी सोखने की क्षमता।", lang: "hi" },
  "f-soil-science-soil-health": { text: "मिट्टी की उपजाऊ शक्ति और जीवाणु।", lang: "hi" },
  "f-environmental-science-ecosystems": { text: "जीवों और पर्यावरण का आपस में जुड़ा तंत्र।", lang: "hi" },
  "f-environmental-science-pollution": { text: "प्रदूषकों का हवा, पानी और मिट्टी में फैलना।", lang: "hi" },
  "f-environmental-science-environmental-impact": { text: "किसी योजना का पर्यावरण पर असर।", lang: "hi" },
  "f-resource-management-water-resources": { text: "पीने और खेती के लिए पानी की उपलब्धता।", lang: "hi" },
  "f-resource-management-energy-resources": { text: "कोयला, तेल, गैस और नवीकरणीय ऊर्जा।", lang: "hi" },
  "f-resource-management-minerals": { text: "खनिजों का भंडार और निकालने की योजना।", lang: "hi" },
  "f-geophysics-seismic-imaging": { text: "भूकंपीय तरंगों से ज़मीन के भीतर की तस्वीर।", lang: "hi" },
  "f-geophysics-gravity-and-magnetics": { text: "गुरुत्व और चुंबकीय माप से भूगर्भ देखना।", lang: "hi" },
  "f-geophysics-heat-flow": { text: "पृथ्वी के भीतर से बाहर आने वाली ऊष्मा।", lang: "hi" },
  "f-seismology-seismic-waves": { text: "भूकंप में निकलने वाली और फैलने वाली तरंगें।", lang: "hi" },

  // ---- G · Mathematics: second shelf --------------------------------------
  "g-arithmetic-number-operations": { text: "जोड़, घटाव, गुणा और भाग।", lang: "hi" },
  "g-arithmetic-mental-calculation": { text: "बिना कागज़ या कैलकुलेटर के हिसाब।", lang: "hi" },
  "g-algebra-equations": { text: "अज्ञात मान बराबर करने वाले समीकरण।", lang: "hi" },
  "g-algebra-inequalities": { text: "दो राशियों के बीच असमानता और उसका हल।", lang: "hi" },
  "g-algebra-functions": { text: "इनपुट को आउटपुट से जोड़ने वाला नियम।", lang: "hi" },
  "g-geometry-coordinate-geometry": { text: "निर्देशांकों से आकृतियों का अध्ययन।", lang: "hi" },
  "g-geometry-differential-geometry": { text: "वक्र और सतहों की वक्रता का अध्ययन।", lang: "hi" },
  "g-trigonometry-graphs": { text: "त्रिकोणमितीय फलनों के आलेख।", lang: "hi" },
  "g-trigonometry-applications": { text: "ऊँचाई, दूरी और कोण के व्यावहारिक प्रश्न।", lang: "hi" },
  "g-calculus-differentiation": { text: "बदलाव की दर और ढाल निकालना।", lang: "hi" },
  "g-calculus-integration": { text: "क्षेत्रफल और कुल संचय जोड़ना।", lang: "hi" },
  "g-calculus-multivariable-calculus": { text: "कई चरों वाले फलनों का कलन।", lang: "hi" },
  "g-statistics-descriptive-statistics": { text: "प्रतिनिधि संख्याएँ: औसत, माध्यिका और फैलाव।", lang: "hi" },
  "g-statistics-regression": { text: "डेटा के रुझान वाली रेखा खींचना।", lang: "hi" },
  "g-statistics-bayesian-statistics": { text: "नई जानकारी से पुरानी राय अपडेट करना।", lang: "hi" },
  "g-probability-probability-rules": { text: "घटनाओं की प्रायिकता जोड़ने-गुणा करने के नियम।", lang: "hi" },
  "g-probability-stochastic-processes": { text: "समय के साथ बदलती यादृच्छिक अवस्थाएँ।", lang: "hi" },
  "g-number-theory-diophantine-equations": { text: "पूर्णांक हल खोजने वाले समीकरण।", lang: "hi" },
  "g-number-theory-analytic-number-theory": { text: "समिश्र विश्लेषण से संख्याओं का अध्ययन।", lang: "hi" },
  "g-topology-algebraic-topology": { text: "आकृतियों के छिद्रों को बीजगणित से पहचानना।", lang: "hi" },
  "g-topology-knot-theory": { text: "गाँठों की ज्यामिति और उनका वर्गीकरण।", lang: "hi" },
  "g-differential-equations-partial-equations": { text: "कई चरों के आंशिक अवकलज वाले समीकरण।", lang: "hi" },
  "g-differential-equations-numerical-methods": { text: "कंप्यूटर से समाधान का सन्निकट जवाब।", lang: "hi" },
  "g-complex-analysis-analytic-functions": { text: "समिश्र चर के वक्र-रहित फलन।", lang: "hi" },

  // ---- H · Computer Science & Technology: second shelf -------------------
  "h-fundamentals-programming-paradigms": { text: "प्रक्रियात्मक, वस्तु-आधारित और कार्यात्मक शैलियाँ।", lang: "hi" },
  "h-fundamentals-discrete-mathematics": { text: "गिनती, संबंध और तर्क का गणित।", lang: "hi" },
  "h-fundamentals-theory-of-computation": { text: "कौन-सी समस्या मशीन से हल हो सकती है।", lang: "hi" },
  "h-algorithms-and-data-structures-algorithm-design": { text: "समस्या हल करने के चरण सोचना।", lang: "hi" },
  "h-algorithms-and-data-structures-analysis": { text: "कलन विधि के समय और स्मृति का विश्लेषण।", lang: "hi" },
  "h-algorithms-and-data-structures-graph-algorithms": { text: "जालों में सबसे छोटा रास्ता और क्रम।", lang: "hi" },
  "h-operating-systems-memory": { text: "मुख्य स्मृति का प्रबंधन और आवंटन।", lang: "hi" },
  "h-operating-systems-file-systems": { text: "डिस्क पर फ़ाइलें संग्रह करने का तरीका।", lang: "hi" },
  "h-operating-systems-kernels": { text: "ऑपरेटिंग सिस्टम का मुख्य नियंत्रक भाग।", lang: "hi" },
  "h-networks-routing": { text: "डेटा पैकेट के लिए सही रास्ता चुनना।", lang: "hi" },
  "h-networks-transport-protocols": { text: "भेजे गए डेटा का सही और क्रम में पहुँचना।", lang: "hi" },
  "h-networks-network-security": { text: "नेटवर्क को हमलों से बचाना।", lang: "hi" },
  "h-databases-distributed-data": { text: "कई मशीनों पर फैला डेटा।", lang: "hi" },
  "h-databases-nosql": { text: "तालिका-रहित डेटाबेस।", lang: "hi" },
  "h-artificial-intelligence-knowledge-representation": { text: "तथ्यों को मशीन समझने वाले रूप में रखना।", lang: "hi" },
  "h-artificial-intelligence-planning": { text: "लक्ष्य तक पहुँचने के चरणों का क्रम बनाना।", lang: "hi" },
  "h-artificial-intelligence-reasoning-under-uncertainty": { text: "अधूरी जानकारी में निष्कर्ष निकालना।", lang: "hi" },
  "h-machine-learning-unsupervised-learning": { text: "बिना लेबल वाले डेटा से समूह बनाना।", lang: "hi" },
  "h-machine-learning-model-evaluation": { text: "मॉडल की सटीकता और गलतियाँ नापना।", lang: "hi" },
  "h-machine-learning-ensembles": { text: "कई मॉडलों के मत मिलाकर बेहतर जवाब।", lang: "hi" },
  "h-deep-learning-architectures": { text: "परतों और जोड़ों की अलग-अलग बनावटें।", lang: "hi" },
  "h-deep-learning-training": { text: "त्रुटि घटाने के लिए भार बदलते जाना।", lang: "hi" },
  "h-deep-learning-generative-models": { text: "नया डेटा बनाने वाले मॉडल।", lang: "hi" },
  "h-data-science-data-wrangling": { text: "कच्चे डेटा को साफ़ और क्रम में लाना।", lang: "hi" },
  "h-data-science-exploratory-analysis": { text: "पैटर्न खोजने के लिए डेटा की पहली जाँच।", lang: "hi" },

  // ---- I · Social Sciences: second shelf ----------------------------------
  "i-history-medieval-world": { text: "मध्यकालीन राज्य, व्यापार और धर्म।", lang: "hi" },
  "i-history-modern-history": { text: "राज्यों, क्रांतियों और उद्योग का युग।", lang: "hi" },
  "i-history-indian-history": { text: "भारत का प्राचीन से आधुनिक काल तक इतिहास।", lang: "hi" },
  "i-history-contemporary-history": { text: "दूसरे विश्व युद्ध के बाद की दुनिया।", lang: "hi" },
  "i-sociology-institutions": { text: "परिवार, शिक्षा और धर्म जैसी सामाजिक संस्थाएँ।", lang: "hi" },
  "i-sociology-social-change": { text: "समाज में धीमे या तेज़ बदलाव।", lang: "hi" },
  "i-sociology-social-theory": { text: "समाज को समझाने वाले विचारकों के सिद्धांत।", lang: "hi" },
  "i-economics-development-economics": { text: "गरीबी, आय और विकास के प्रश्न।", lang: "hi" },
  "i-economics-behavioural-economics": { text: "मनुष्य के वास्तविक आर्थिक फ़ैसले।", lang: "hi" },
  "i-economics-international-economics": { text: "देशों के बीच व्यापार और पूँजी का प्रवाह।", lang: "hi" },
  "i-political-science-comparative-politics": { text: "अलग देशों की राजनीति की तुलना।", lang: "hi" },
  "i-political-science-international-relations": { text: "देशों के बीच कूटनीति और शक्ति।", lang: "hi" },
  "i-political-science-public-administration": { text: "सरकारी नीति लागू करने का प्रशासन।", lang: "hi" },
  "i-human-geography-population-geography": { text: "जनसंख्या का भूगोल में बँटवारा और गति।", lang: "hi" },
  "i-human-geography-urban-geography": { text: "शहरों की बनावट और उनका विकास।", lang: "hi" },
  "i-human-geography-economic-geography": { text: "आर्थिक गतिविधि का भूगोल से संबंध।", lang: "hi" },
  "i-anthropology-physical-anthropology": { text: "मानव शरीर की जैविक उत्पत्ति और विविधता।", lang: "hi" },
  "i-anthropology-ethnography": { text: "लोगों के बीच रहकर उनका विस्तृत अध्ययन।", lang: "hi" },
  "i-archaeology-material-culture": { text: "लोगों के बनाए औज़ार और वस्तुएँ।", lang: "hi" },
  "i-archaeology-dating-methods": { text: "काल निर्धारण: रेडियोकार्बन और अन्य विधियाँ।", lang: "hi" },

  // ---- J · Humanities: second shelf ---------------------------------------
  "j-philosophy-aesthetics": { text: "सुंदरता और कला के अनुभव का दर्शन।", lang: "hi" },
  "j-philosophy-political-philosophy": { text: "न्याय, स्वतंत्रता और सत्ता का दर्शन।", lang: "hi" },
  "j-ethics-applied-ethics": { text: "चिकित्सा, युद्ध और तकनीक के नैतिक प्रश्न।", lang: "hi" },
  "j-ethics-metaethics": { text: "अच्छे-बुरे के अर्थ की जाँच।", lang: "hi" },
  "j-logic-informal-logic": { text: "रोज़मर्रा की बहस में तर्क देखना।", lang: "hi" },
  "j-logic-critical-thinking": { text: "दावों को साक्ष्य से परखने की आदत।", lang: "hi" },
  "j-literature-literary-analysis": { text: "पाठ के रूप, भाषा और अर्थ की जाँच।", lang: "hi" },
  "j-literature-world-literature": { text: "दुनिया भर के साहित्य की पढ़ाई।", lang: "hi" },
  "j-literature-literary-theory": { text: "साहित्य को समझने के सैद्धांतिक चश्मे।", lang: "hi" },
  "j-art-visual-elements": { text: "रेखा, रंग, रूप और उनकी रचना।", lang: "hi" },
  "j-art-architecture": { text: "इमारतों की संरचना, शैली और अर्थ।", lang: "hi" },
  "j-music-music-history": { text: "संगीत की शैलियों का कालक्रम।", lang: "hi" },
  "j-music-world-music": { text: "दुनिया की अलग संगीत परंपराएँ।", lang: "hi" },
  "j-film-and-media-film-history": { text: "सिनेमा के शुरुआती दौर से अब तक।", lang: "hi" },
  "j-film-and-media-media-studies": { text: "मीडिया संदेश कैसे बनते और पहुँचते हैं।", lang: "hi" },
  "j-religion-religious-texts": { text: "धर्मों के पवित्र ग्रंथ और उनका पाठ।", lang: "hi" },
  "j-religion-philosophy-of-religion": { text: "ईश्वर, विश्वास और तर्क के प्रश्न।", lang: "hi" },
  "j-mythology-mythic-structures": { text: "कथाओं के दोहराए जाने वाले ढाँचे।", lang: "hi" },

  // ---- K · Business & Management: second shelf ---------------------------
  "k-accounting-taxation": { text: "सरकार द्वारा कर वसूलने का ढाँचा।", lang: "hi" },
  "k-accounting-auditing": { text: "लेखों की स्वतंत्र जाँच।", lang: "hi" },
  "k-finance-financial-markets": { text: "पूँजी बाज़ार, शेयर और बॉन्ड।", lang: "hi" },
  "k-finance-personal-finance": { text: "बचत, ऋण और घर का बजट।", lang: "hi" },
  "k-marketing-channels": { text: "उत्पाद ग्राहक तक पहुँचाने के रास्ते।", lang: "hi" },
  "k-marketing-pricing": { text: "कीमत तय करने की रणनीति।", lang: "hi" },
  "k-human-resource-management-performance": { text: "कर्मचारियों के काम का मूल्यांकन।", lang: "hi" },
  "k-human-resource-management-employee-relations": { text: "कर्मचारी और प्रबंधन के संबंध।", lang: "hi" },
  "k-human-resource-management-learning-and-development": { text: "कर्मचारियों को सिखाना और आगे बढ़ाना।", lang: "hi" },
  "k-entrepreneurship-venture-building": { text: "विचार से नई कंपनी खड़ी करना।", lang: "hi" },
  "k-entrepreneurship-scaling": { text: "सफल मॉडल को तेज़ी से बड़ा करना।", lang: "hi" },
  "k-strategic-management-corporate-strategy": { text: "पूरे समूह के लिए दिशा और निवेश।", lang: "hi" },
  "k-strategic-management-execution": { text: "योजना को रोज़मर्रा के काम में बदलना।", lang: "hi" },
  "k-operations-process-design": { text: "काम की धारा और चरण तय करना।", lang: "hi" },
  "k-operations-supply-chain": { text: "कच्चे माल से ग्राहक तक पूरी श्रृंखला।", lang: "hi" },
  "k-project-management-risk": { text: "परियोजना के जोखिम पहचानना और संभालना।", lang: "hi" },
  "k-project-management-delivery": { text: "समय और गुणवत्ता के साथ काम सौंपना।", lang: "hi" },
  "k-business-law-company-law": { text: "कंपनी बनाने और चलाने के नियम।", lang: "hi" },
  "k-business-law-competition-law": { text: "बाज़ार में प्रतिस्पर्धा की रक्षा।", lang: "hi" },
  "k-international-business-entry-strategy": { text: "नए बाज़ार में घुसने का तरीका।", lang: "hi" },
  "k-international-business-cross-cultural-management": { text: "अलग संस्कृतियों के बीच प्रबंधन।", lang: "hi" },
  "k-international-business-global-operations": { text: "कई देशों में फैला कारोबार।", lang: "hi" },
  "k-organisational-behaviour-motivation": { text: "कर्मचारी को काम के लिए प्रेरित करना।", lang: "hi" },
  "k-organisational-behaviour-groups": { text: "टीमों में व्यवहार और समूह की गतिशीलता।", lang: "hi" },

  // ---- L · Engineering: second shelf --------------------------------------
  "l-mechanical-engineering-materials": { text: "मशीन बनाने के पदार्थ और उनके गुण।", lang: "hi" },
  "l-mechanical-engineering-machines": { text: "मशीन के पुर्ज़े, जोड़ और उनकी गति।", lang: "hi" },
  "l-mechanical-engineering-manufacturing": { text: "उत्पादन की विधियाँ और कारखाना।", lang: "hi" },
  "l-electrical-engineering-machines": { text: "मोटर और जनरेटर जैसी बिजली मशीनें।", lang: "hi" },
  "l-electrical-engineering-power-systems": { text: "बिजली बनाने, भेजने और बाँटने का तंत्र।", lang: "hi" },
  "l-electronics-and-communication-devices": { text: "डायोड, ट्रांजिस्टर और अर्धचालक यंत्र।", lang: "hi" },
  "l-electronics-and-communication-communication-systems": { text: "संदेश भेजने और पाने की व्यवस्था।", lang: "hi" },
  "l-civil-engineering-geotechnical": { text: "मिट्टी और चट्टान पर नींव का अभियांत्रिकी।", lang: "hi" },
  "l-civil-engineering-transport": { text: "सड़क, रेल और उनकी योजना।", lang: "hi" },
  "l-civil-engineering-water-systems": { text: "पानी की आपूर्ति और सफाई का तंत्र।", lang: "hi" },
  "l-chemical-engineering-separation": { text: "मिश्रण से शुद्ध घटक अलग करना।", lang: "hi" },
  "l-chemical-engineering-process-safety": { text: "संयंत्र को दुर्घटना से बचाना।", lang: "hi" },
  "l-aerospace-engineering-propulsion": { text: "वायुयान और रॉकेट को आगे धकेलना।", lang: "hi" },
  "l-aerospace-engineering-structures": { text: "वायुयान के पंख और ढाँचे की मज़बूती।", lang: "hi" },
  "l-aerospace-engineering-flight-mechanics": { text: "उड़ान में बल, गति और नियंत्रण।", lang: "hi" },
  "l-computer-engineering-embedded-design": { text: "उपकरण में लगा समर्पित कंप्यूटर डिज़ाइन।", lang: "hi" },
  "l-computer-engineering-systems-software": { text: "हार्डवेयर और एप्लिकेशन के बीच का सॉफ़्टवेयर।", lang: "hi" },
  "l-information-technology-infrastructure": { text: "सर्वर, नेटवर्क और डेटा केंद्र।", lang: "hi" },
  "l-information-technology-operations": { text: "तकनीकी सेवाओं का रोज़ का संचालन।", lang: "hi" },
  "l-information-technology-security-engineering": { text: "तंत्र में सुरक्षा डालना और परखना।", lang: "hi" },
  "l-biotechnology-engineering-genetic-engineering": { text: "कोशिका में जीन बदलकर उत्पाद बनाना।", lang: "hi" },
  "l-biotechnology-engineering-biomedical-devices": { text: "चिकित्सा के यंत्र जैसे पेसमेकर।", lang: "hi" },
  "l-metallurgy-extraction": { text: "अयस्क से धातु निकालना।", lang: "hi" },
  "l-metallurgy-testing": { text: "धातु की कठोरता और गुणवत्ता जाँचना।", lang: "hi" },
  "l-marine-engineering-ship-systems": { text: "जहाज़ के इंजन, बिजली और पानी के तंत्र।", lang: "hi" },

  // ---- M · Law & Justice: second shelf ------------------------------------
  "m-constitutional-law-federalism": { text: "केंद्र और राज्यों के बीच शक्ति का बँटवारा।", lang: "hi" },
  "m-constitutional-law-judicial-review": { text: "कानूनों की संविधान के अनुसार जाँच।", lang: "hi" },
  "m-criminal-law-evidence": { text: "अदालत में सबूत के नियम।", lang: "hi" },
  "m-criminal-law-punishment": { text: "अपराध पर दंड के सिद्धांत।", lang: "hi" },
  "m-civil-law-family-law": { text: "विवाह, तलाक और गोद लेने के नियम।", lang: "hi" },
  "m-civil-law-property-law": { text: "संपत्ति पर अधिकार और हस्तांतरण।", lang: "hi" },
  "m-corporate-law-securities": { text: "शेयर बाज़ार और निवेशक की सुरक्षा।", lang: "hi" },
  "m-corporate-law-insolvency": { text: "कर्ज़ न चुका पाने वाली कंपनी का समाधान।", lang: "hi" },
  "m-international-law-humanitarian-law": { text: "युद्ध में मानवीय रक्षा के नियम।", lang: "hi" },
  "m-international-law-trade-law": { text: "देशों के बीच व्यापार के नियम।", lang: "hi" },
  "m-international-law-human-rights": { text: "मानव की बुनियादी स्वतंत्रताएँ।", lang: "hi" },
  "m-tax-law-indirect-tax": { text: "वस्तु और सेवा पर लगने वाला कर।", lang: "hi" },
  "m-tax-law-tax-administration": { text: "कर की वसूली और विवाद निपटान।", lang: "hi" },
  "m-property-law-real-property": { text: "ज़मीन और भवन से जुड़े अधिकार।", lang: "hi" },
  "m-property-law-intellectual-property-basics": { text: "बौद्धिक संपदा के मूल नियम।", lang: "hi" },
  "m-property-law-land-use": { text: "ज़मीन के उपयोग का नियोजन।", lang: "hi" },
  "m-intellectual-property-rights-copyright": { text: "रचना पर लेखक का अधिकार।", lang: "hi" },
  "m-intellectual-property-rights-trademarks": { text: "ब्रांड के नाम और चिह्न का संरक्षण।", lang: "hi" },
  "m-intellectual-property-rights-trade-secrets": { text: "व्यापारिक राज़ की सुरक्षा।", lang: "hi" },
  "m-environmental-law-conservation": { text: "प्रकृति बचाने वाले कानून।", lang: "hi" },
  "m-environmental-law-climate-litigation": { text: "जलवायु के लिए अदालत में मुकदमे।", lang: "hi" },
  "m-cyber-law-cybercrime": { text: "इंटरनेट से जुड़े अपराध और सज़ा।", lang: "hi" },
  "m-cyber-law-intermediary-liability": { text: "ऑनलाइन मंच की ज़िम्मेदारी।", lang: "hi" },
  "m-administrative-law-delegated-legislation": { text: "सरकार द्वारा कानून बनाने की शक्ति।", lang: "hi" },

  // ---- N · Future & Advanced Fields: second shelf -------------------------
  "n-agi-capabilities": { text: "सामान्य बुद्धि के स्तर पर क्या-क्या काम आ सकते हैं।", lang: "hi" },
  "n-agi-safety": { text: "शक्तिशाली बुद्धि को सुरक्षित रखने के तरीके।", lang: "hi" },
  "n-agi-governance": { text: "बुद्धि तंत्रों पर नियम और निगरानी।", lang: "hi" },
  "n-asi-scenario-analysis": { text: "भविष्य के संभव परिदृश्यों की जाँच।", lang: "hi" },
  "n-space-colonisation-resources": { text: "अंतरिक्ष में पानी, धातु और ऊर्जा।", lang: "hi" },
  "n-space-colonisation-governance": { text: "अंतरिक्ष बस्तियों के नियम और अधिकार।", lang: "hi" },
  "n-genetic-engineering-germline-questions": { text: "संतान तक पहुँचने वाले जीन बदलाव के प्रश्न।", lang: "hi" },
  "n-genetic-engineering-agricultural-genetics": { text: "फ़सलों के जीन सुधार।", lang: "hi" },
  "n-synthetic-biology-metabolic-engineering": { text: "कोशिका की रासायनिक धारा बदलना।", lang: "hi" },
  "n-synthetic-biology-bio-design": { text: "जीव विज्ञान से नए डिज़ाइन बनाना।", lang: "hi" },
  "n-transhumanism-longevity": { text: "उम्र बढ़ाने के विज्ञान और उपाय।", lang: "hi" },
  "n-transhumanism-ethics": { text: "मानव क्षमता बढ़ाने के नैतिक प्रश्न।", lang: "hi" },
  "n-quantum-biology-enzyme-tunnelling": { text: "एंज़ाइम में कणों का सुरंग से गुज़रना।", lang: "hi" },
  "n-quantum-biology-magnetoreception": { text: "पृथ्वी के चुंबकीय क्षेत्र को जीवों का महसूस करना।", lang: "hi" },
  "n-nanorobotics-molecular-machines": { text: "अणु स्तर की नैनो मशीनें।", lang: "hi" },
  "n-nanorobotics-manufacturing": { text: "नैनो यंत्रों का बड़े पैमाने पर निर्माण।", lang: "hi" },
  "n-neurotechnology-stimulation": { text: "मस्तिष्क को विद्युत से उत्तेजित करना।", lang: "hi" },
  "n-neurotechnology-neuroethics": { text: "तंत्रिका तकनीक के नैतिक प्रश्न।", lang: "hi" },
  "n-brain-computer-interfaces-non-invasive-bcis": { text: "बिना सर्जरी मस्तिष्क संकेत पढ़ना।", lang: "hi" },
  "n-brain-computer-interfaces-applications": { text: "मस्तिष्क-कंप्यूटर जोड़ के उपयोग।", lang: "hi" },
  "n-time-physics-closed-timelike-curves": { text: "समय में लौटने वाले सैद्धांतिक रास्ते।", lang: "hi" },
  "n-time-physics-time-measurement": { text: "अत्यंत सटीक घड़ियाँ और समय मानक।", lang: "hi" },
  "n-predictive-civilisations-forecasting-methods": { text: "भविष्य अनुमान लगाने की विधियाँ।", lang: "hi" },
  "n-predictive-civilisations-institutional-foresight": { text: "संस्थाओं में दूरदृष्टि की योजना।", lang: "hi" },
  "n-predictive-civilisations-long-term-questions": { text: "सदियों दूर के प्रश्न और उनकी जिम्मेदारी।", lang: "hi" },

  // ---- O · Skill-Based Domains: second shelf ------------------------------
  "o-communication-listening": { text: "ध्यान से सुनना और समझना।", lang: "hi" },
  "o-leadership-teams": { text: "टीम बनाना और साथ काम कराना।", lang: "hi" },
  "o-leadership-decisions": { text: "कठिन चुनाव लेने का तरीका।", lang: "hi" },
  "o-productivity-focus": { text: "एक समय में एक काम पर ध्यान।", lang: "hi" },
  "o-productivity-habits": { text: "छोटे कामों को रोज़ की आदत बनाना।", lang: "hi" },
  "o-creativity-craft": { text: "हुनर को धैर्य से तराशना।", lang: "hi" },
  "o-creativity-creative-blocks": { text: "रचना में आई रुकावट को हटाना।", lang: "hi" },
  "o-critical-thinking-reasoning": { text: "सही तर्क और गलत निष्कर्ष पहचानना।", lang: "hi" },
  "o-critical-thinking-fallacies": { text: "बहस में दोहराई जाने वाली तर्क की गलतियाँ।", lang: "hi" },
  "o-negotiation-tactics": { text: "बातचीत के समय की चालें और जवाब।", lang: "hi" },
  "o-negotiation-difficult-cases": { text: "कठिन बातचीत जैसे वेतन या इनकार।", lang: "hi" },
  "o-decision-making-frameworks": { text: "फ़ैसले के तयशुदा चरण और मॉडल।", lang: "hi" },
  "o-decision-making-review": { text: "किए गए फ़ैसले की बाद में जाँच।", lang: "hi" },
  "o-memory-techniques-retrieval": { text: "याद को बाहर निकालने का अभ्यास।", lang: "hi" },
  "o-memory-techniques-systems": { text: "याद रखने की व्यवस्थित विधियाँ।", lang: "hi" },
  "o-soft-skills-emotional-intelligence": { text: "भावनाओं को पहचानना और संभालना।", lang: "hi" },
  "o-soft-skills-collaboration": { text: "दूसरों के साथ मिलकर काम करना।", lang: "hi" },
  "o-soft-skills-professionalism": { text: "काम में भरोसा और जवाबदेही।", lang: "hi" },
  "o-research-skills-note-taking": { text: "सुनते या पढ़ते समय नोट लेना।", lang: "hi" },
  "o-research-skills-citation-management": { text: "स्रोतों के संदर्भ सँभालना।", lang: "hi" },
  "o-research-skills-literature-search": { text: "जानकारी के लिए शोध खोजना।", lang: "hi" },
  "o-data-literacy-visualisation": { text: "डेटा को चार्ट और चित्र में दिखाना।", lang: "hi" },
  "o-data-literacy-spreadsheets": { text: "तालिकाओं में गणना और विश्लेषण।", lang: "hi" },
  "o-data-literacy-data-ethics": { text: "डेटा का न्यायपूर्ण और सुरक्षित उपयोग।", lang: "hi" },
  "o-financial-literacy-saving-and-investing": { text: "बचत करना और पैसा बढ़ाना।", lang: "hi" },

  // ---- P · Interdisciplinary & Meta Studies: second shelf -----------------
  "p-interdisciplinary-studies-science-and-technology-studies": { text: "विज्ञान और समाज के आपसी संबंध का अध्ययन।", lang: "hi" },
  "p-interdisciplinary-studies-history-of-science": { text: "वैज्ञानिक विचारों का ऐतिहासिक विकास।", lang: "hi" },
  "p-interdisciplinary-studies-knowledge-organisation": { text: "जानकारी को वर्गीकृत और व्यवस्थित करना।", lang: "hi" },
  "p-interdisciplinary-studies-comparative-studies": { text: "दो या अधिक क्षेत्रों की तुलनात्मक जाँच।", lang: "hi" },
  "p-futures-and-foresight-forecasting": { text: "भविष्य के अनुमान और उनकी सीमाएँ।", lang: "hi" },
  "p-futures-and-foresight-risk-studies": { text: "जोखिम को मापना, समझना और संभालना।", lang: "hi" },
  "p-systems-and-complexity-modelling-practice": { text: "मॉडल बनाने और परखने का व्यावहारिक तरीका।", lang: "hi" },
  "p-meta-learning-knowledge-transfer": { text: "एक क्षेत्र का ज्ञान दूसरे में लगाना।", lang: "hi" },
  "p-meta-learning-deliberate-practice": { text: "लक्ष्य से किया गया सुधार वाला अभ्यास।", lang: "hi" },
  "p-science-communication-visualisation": { text: "जटिल जानकारी को चित्र से समझाना।", lang: "hi" },
  "p-science-communication-public-engagement": { text: "आम लोगों से विज्ञान की बातचीत।", lang: "hi" },
  "p-science-communication-risk-communication": { text: "खतरे की सही और साफ़ जानकारी देना।", lang: "hi" },
  "p-research-ethics-data-practice": { text: "शोध में डेटा सँभालने के नियम।", lang: "hi" },
  "p-research-ethics-animal-and-human-research": { text: "जीवों और लोगों पर शोध की सहमति और सीमा।", lang: "hi" },
  "p-peer-review-editorial-process": { text: "शोध पत्र छपने से पहले की प्रक्रिया।", lang: "hi" },
  "p-peer-review-review-quality": { text: "समीक्षा की गुणवत्ता कैसे नापें।", lang: "hi" },
  "p-bibliometrics-impact-measures": { text: "शोध के प्रभाव की गिनती और माप।", lang: "hi" },
  "p-bibliometrics-limitations": { text: "प्रभाव मापों की कमज़ोरियाँ।", lang: "hi" },
  "p-bibliometrics-research-mapping": { text: "शोध के संबंधों और क्षेत्रों का नक्शा।", lang: "hi" },
  "p-knowledge-management-search-and-retrieval": { text: "ज्ञान खोजने और निकालने के तरीके।", lang: "hi" },
  "p-knowledge-management-organisational-memory": { text: "संस्था का सीखा हुआ ज्ञान सुरक्षित रखना।", lang: "hi" },
  "p-interdisciplinary-methods-team-science": { text: "विज्ञान में मिलकर काम करने का अध्ययन।", lang: "hi" },
  "p-interdisciplinary-methods-boundary-concepts": { text: "क्षेत्रों के बीच जोड़ने वाली संकल्पनाएँ।", lang: "hi" },
  "p-interdisciplinary-studies-research-methodology-question-design": { text: "शोध प्रश्न को साफ़ और जाँचने योग्य बनाना।", lang: "hi" },
  "p-interdisciplinary-studies-research-methodology-literature-review": { text: "पहले हुए शोध की व्यवस्थित समीक्षा।", lang: "hi" },
  "p-interdisciplinary-studies-research-methodology-methods-choice": { text: "प्रश्न के लिए सही विधि चुनना।", lang: "hi" },
};

/** Attach a note by node id. */
export const noteFor = (id: string): Note | undefined => notes[id];
