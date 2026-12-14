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
};

/** Attach a note by node id. */
export const noteFor = (id: string): Note | undefined => notes[id];
