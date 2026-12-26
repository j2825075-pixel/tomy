import type { FlamingoChapter } from "../types/flamingo";

export const QUICK_TRANSLATE_SAMPLES: Array<{
  id: string;
  label: string;
  kind: "prose" | "poetry";
  text: string;
}> = [
  {
    id: "last-lesson-ending",
    label: "The Last Lesson — Blackboard",
    kind: "prose",
    text: `All at once the church-clock struck twelve. Then the Angelus.
At the same moment the trumpets of the Prussians, returning from drill, sounded under our windows.
M. Hamel stood up, very pale, in his chair. I never saw him look so tall.
"My friends," said he, "I—I—" But something choked him. He could not go on.
Then he turned to the blackboard, took a piece of chalk, and, bearing on with all his might, he wrote as large as he could: "Vive La France!"`,
  },
  {
    id: "thing-of-beauty-opening",
    label: "A Thing of Beauty — Opening",
    kind: "poetry",
    text: `A thing of beauty is a joy forever:
Its loveliness increases; it will never
Pass into nothingness; but will keep
A bower quiet for us, and a sleep
Full of sweet dreams, and health, and quiet breathing.`,
  },
  {
    id: "keeping-quiet-sample",
    label: "Keeping Quiet — Introspection",
    kind: "poetry",
    text: `Now we will count to twelve
and we will all keep still.
For once on the face of the Earth
let's not speak in any language,
let's stop for one second,
and not move our arms so much.`,
  },
  {
    id: "indigo-sample",
    label: "Indigo — Self-Reliance",
    kind: "prose",
    text: `Gandhi decided to go first to Muzzafarpur to obtain more complete information about conditions than Shukla was capable of imparting.
He stayed there for two days in the home of Professor Malkani, a teacher in a government school.
"It was an extraordinary thing in those days," Gandhi commented, "for a government professor to harbour a man like me."`,
  },
];

export const FLAMINGO_CHAPTERS: FlamingoChapter[] = [
  // ========================================================================
  // PROSE (8 STORIES / CHAPTERS)
  // ========================================================================
  {
    id: "prose-1-last-lesson",
    kind: "prose",
    numberLabel: "PROSE I",
    roman: "I",
    title: "The Last Lesson",
    hindiTitle: "अंतिम पाठ",
    author: "Alphonse Daudet",
    year: "1873",
    setting: "Alsace, France",
    paletteKey: "regency",
    imageKey: "last-lesson",
    themeEnglish: "Linguistic chauvinism, love for one’s mother tongue, and the value of never putting off learning.",
    themeHindi: "मातृभाषा से प्रेम, भाषाई अभिमान का प्रभाव, और किसी भी काम या पढ़ाई को कल पर न टालने की सीख।",
    summaryHindi:
      "फ्रैंको-प्रशिया युद्ध में फ़्रांस के दो ज़िले अल्सास और लॉरेन जर्मनी के अधीन हो जाते हैं। बर्लिन से आदेश आता है कि अब स्कूलों में केवल जर्मन भाषा पढ़ाई जाएगी। छोटा फ़्रांज़ जब डरते-डरते स्कूल पहुँचता है तो देखता है कि पूरा गाँव शांत भाव से अपने पुराने शिक्षक एम. हैमेल की आखिरी फ़्रांसीसी कक्षा सुनने आया है। उस दिन फ़्रांज़ को समझ आता है कि अपनी भाषा अपनी आज़ादी की चाबी होती है।",
    poeticDevicesOrKeyPoints: [
      "M. Hamel ने अपनी सुंदर हरी कोट, झालरदार कमीज़ और कढ़ाईदार टोपी केवल विशेष अवसरों पर पहनी थी — आज वे अंतिम पाठ के सम्मान में इसे पहनकर आए थे।",
      "‘Vive La France!’ (फ़्रांस ज़िंदाबाद!) — यह वाक्य देशभक्ति और मातृभाषा के प्रति गहरे सम्मान का प्रतीक है।",
      "मुख्य संदेश: ‘procrastination’ (टालमटोल) हमें बाद में पछताने पर मजबूर कर देता है।",
      "‘When a people are enslaved, as long as they hold fast to their language it is as if they had the key to their prison.’",
    ],
    folios: [
      {
        folioNumber: 1,
        folioLabel: "FOLIO I.1",
        sectionTitle: "The Morning Walk to School",
        caption: "A sunlit village schoolroom in Alsace, 1870",
        summaryHindi:
          "फ़्रांज़ स्कूल के लिए देर से निकला था और उसे डर था कि एम. हैमेल उससे participles (कृदंत) पर प्रश्न पूछेंगे। रास्ते में टाउन हॉल के सूचना-पट्ट के पास भीड़ थी, पर वह रुके बिना स्कूल की ओर भागा।",
        keyTakeaway: "फ़्रांज़ पहले पढ़ाई से जी चुराता था, पर उसे बाहर के मौसम और पक्षियों का चहचहाना अधिक प्रिय था।",
        lines: [
          {
            id: "ll-1-1",
            speaker: "FRANZ",
            isDialogue: false,
            english:
              "I started for school very late that morning and was in great dread of a scolding, especially because M. Hamel had said that he would question us on participles, and I did not know the first word about them.",
            hindi:
              "उस सुबह मैं स्कूल के लिए बहुत देर से निकला और मुझे डाँट पड़ने का बहुत डर था, खासकर इसलिए क्योंकि एम. हैमेल ने कहा था कि वे हमसे पार्टिसिपल्स (कृदंत) पर प्रश्न पूछेंगे, और मुझे उनके बारे में पहला अक्षर भी नहीं आता था।",
            vocab: [
              { word: "dread", pronunciation: "ड्रेड", hindiMeaning: "गहरा डर / भय", englishMeaning: "great fear or apprehension" },
              { word: "scolding", pronunciation: "स्कोल्डिंग", hindiMeaning: "डाँट-फटकार", englishMeaning: "an angry reprimand" },
            ],
          },
          {
            id: "ll-1-2",
            speaker: "FRANZ",
            isDialogue: false,
            english:
              "For a moment I thought of running away and spending the day out of doors. It was so warm, so bright!",
            hindi:
              "एक पल के लिए मैंने सोचा कि भाग जाऊँ और पूरा दिन बाहर खुले में बिताऊँ। मौसम इतना सुहावना और उजला था!",
          },
          {
            id: "ll-1-3",
            speaker: "FRANZ",
            isDialogue: false,
            english:
              "When I passed the town hall there was a crowd in front of the bulletin-board. For the last two years all our bad news had come from there—the lost battles, the draft, the orders of the commanding officer.",
            hindi:
              "जब मैं टाउन हॉल के पास से गुज़रा तो सूचना-पट्ट के सामने भीड़ लगी थी। पिछले दो वर्षों से हमारी सारी बुरी ख़बरें वहीं से आई थीं — हारी हुई लड़ाइयाँ, सेना में भर्ती के आदेश, और कमांडिंग अफ़सर के फ़रमान।",
            vocab: [
              { word: "bulletin-board", pronunciation: "बुलेटिन-बोर्ड", hindiMeaning: "सूचना-पट्ट", englishMeaning: "public notice board" },
              { word: "draft", pronunciation: "ड्राफ्ट", hindiMeaning: "अनिवार्य सैन्य भर्ती", englishMeaning: "compulsory military service" },
            ],
          },
          {
            id: "ll-1-4",
            speaker: "BLACKSMITH WACHTER",
            isDialogue: true,
            english:
              "“Don’t go so fast, bub; you’ll get to your school in plenty of time!”",
            hindi:
              "“इतनी तेज़ मत भागो, बेटे; तुम समय रहते आराम से अपने स्कूल पहुँच जाओगे!”",
            note: "लोहार वॉक्टर ने व्यंग्य से नहीं, बल्कि इसलिए कहा क्योंकि वह जानता था कि अब स्कूल में सामान्य कक्षा नहीं बल्कि अंतिम पाठ होने वाला है।",
          },
        ],
      },
      {
        folioNumber: 2,
        folioLabel: "FOLIO I.2",
        sectionTitle: "An Unusually Quiet Classroom",
        caption: "The village elders seated silently on the back benches",
        summaryHindi:
          "स्कूल पहुँचकर फ़्रांज़ को रोज़ की तरह शोरगुल नहीं मिला। सारा माहौल रविवार की सुबह जैसा शांत था। पिछली बेंचों पर गाँव के बुज़ुर्ग चुपचाप बैठे थे, और एम. हैमेल ने बेहद कोमल स्वर में उसे बताया कि यह उनकी आखिरी फ़्रांसीसी कक्षा है।",
        keyTakeaway: "उस एक वाक्य ने फ़्रांज़ की पूरी सोच बदल दी — उसे अपनी अधूरी पढ़ाई का गहरा पछतावा हुआ।",
        lines: [
          {
            id: "ll-2-1",
            speaker: "FRANZ",
            isDialogue: false,
            english:
              "Usually, when school began, there was a great bustle, which could be heard out in the street—the opening and closing of desks, lessons repeated in unison, and the teacher’s great ruler rapping on the table.",
            hindi:
              "आमतौर पर जब स्कूल शुरू होता था, तो बाहर गली तक भारी हलचल सुनाई देती थी — डेस्कों का खुलना और बंद होना, सबका एक साथ ज़ोर-ज़ोर से पाठ दोहराना, और शिक्षक के बड़े रूलर की मेज़ पर ठक-ठक।",
            vocab: [
              { word: "bustle", pronunciation: "बसल", hindiMeaning: "चहल-पहल / शोरगुल", englishMeaning: "excited activity and movement" },
              { word: "unison", pronunciation: "यूनिसन", hindiMeaning: "एक स्वर में", englishMeaning: "simultaneous speech together" },
            ],
          },
          {
            id: "ll-2-2",
            speaker: "FRANZ",
            isDialogue: false,
            english:
              "But now it was all so still! On the back benches that were always empty, the village people were sitting quietly like ourselves; everybody looked sad.",
            hindi:
              "पर आज सब कुछ बिल्कुल शांत था! पीछे की वे बेंचें जो हमेशा खाली रहती थीं, उन पर गाँव के लोग हमारी ही तरह चुपचाप बैठे थे; हर कोई उदास दिखाई दे रहा था।",
          },
          {
            id: "ll-2-3",
            speaker: "M. HAMEL",
            isDialogue: true,
            english:
              "“My children, this is the last lesson I shall give you. The order has come from Berlin to teach only German in the schools of Alsace and Lorraine. The new master comes tomorrow. This is your last French lesson.”",
            hindi:
              "“मेरे बच्चों, यह वह अंतिम पाठ है जो मैं तुम्हें दूँगा। बर्लिन से आदेश आया है कि अल्सास और लॉरेन के स्कूलों में अब केवल जर्मन ही पढ़ाई जाएगी। नए शिक्षक कल आ रहे हैं। यह तुम्हारा अंतिम फ़्रांसीसी पाठ है।”",
            vocab: [
              { word: "order", pronunciation: "ऑर्डर", hindiMeaning: "आदेश / फ़रमान", englishMeaning: "official command" },
            ],
          },
          {
            id: "ll-2-4",
            speaker: "FRANZ",
            isDialogue: false,
            english:
              "What a thunderclap these words were to me! Oh, the wretches; that was what they had put up at the town-hall!",
            hindi:
              "ये शब्द मेरे लिए किसी वज्रपात से कम नहीं थे! ओह, उन दुष्टों ने यही आदेश तो टाउन हॉल के बोर्ड पर लगाया था!",
            vocab: [
              { word: "thunderclap", pronunciation: "थंडरक्लैप", hindiMeaning: "वज्रपात / अचानक लगा गहरा झटका", englishMeaning: "sudden shocking event" },
            ],
          },
        ],
      },
      {
        folioNumber: 3,
        folioLabel: "FOLIO I.3",
        sectionTitle: "The Key to Their Prison",
        caption: "“Vive La France!” written boldly upon the tall chalkboard",
        summaryHindi:
          "एम. हैमेल ने फ़्रांसीसी भाषा को दुनिया की सबसे सुंदर, स्पष्ट और तार्किक भाषा बताया। बारह बजते ही जब प्रशिया के सैनिकों की तुरही बजी, एम. हैमेल भावुक होकर कुछ बोल न सके और उन्होंने पूरी ताक़त से ब्लैकबोर्ड पर ‘Vive La France!’ लिख दिया।",
        keyTakeaway: "अपनी भाषा को सँजोकर रखना गुलामी के बंधन से बाहर निकलने की कुंजी है।",
        lines: [
          {
            id: "ll-3-1",
            speaker: "M. HAMEL",
            isDialogue: true,
            english:
              "“We must guard the French language among us and never forget it, because when a people are enslaved, as long as they hold fast to their language it is as if they had the key to their prison.”",
            hindi:
              "“हमें अपने बीच फ़्रांसीसी भाषा की रक्षा करनी चाहिए और इसे कभी नहीं भूलना चाहिए, क्योंकि जब लोग गुलाम बना लिए जाते हैं, तो जब तक वे अपनी भाषा को मज़बूती से थामे रहते हैं, यह ऐसा है मानो उनके पास अपनी क़ैद की चाबी हो।”",
            vocab: [
              { word: "enslaved", pronunciation: "एन्स्लेव्ड", hindiMeaning: "गुलाम बना लिए गए", englishMeaning: "made a slave" },
              { word: "hold fast", pronunciation: "होल्ड फ़ास्ट", hindiMeaning: "मज़बूती से थामे रहना", englishMeaning: "keep firmly" },
            ],
          },
          {
            id: "ll-3-2",
            speaker: "FRANZ",
            isDialogue: false,
            english:
              "All at once the church-clock struck twelve. Then the Angelus. At the same moment the trumpets of the Prussians, returning from drill, sounded under our windows.",
            hindi:
              "अचानक चर्च की घड़ी में बारह बजे। फिर दोपहर की प्रार्थना (एंजेलस) की घंटी बजी। उसी क्षण अभ्यास से लौट रहे प्रशियाई सैनिकों की तुरहियाँ हमारी खिड़कियों के नीचे गूँज उठीं।",
          },
          {
            id: "ll-3-3",
            speaker: "FRANZ",
            isDialogue: false,
            english:
              "M. Hamel stood up, very pale, in his chair. I never saw him look so tall. “My friends,” said he, “I—I—” But something choked him. He could not go on.",
            hindi:
              "एम. हैमेल अपनी कुर्सी पर बिल्कुल पीले पड़कर खड़े हुए। मैंने उन्हें कभी इतना ऊँचा और गरिमामय नहीं देखा था। उन्होंने कहा, “मेरे दोस्तों, मैं— मैं—” पर गले में कुछ अटक गया। वे आगे न बोल सके।",
          },
          {
            id: "ll-3-4",
            speaker: "FRANZ",
            isDialogue: false,
            english:
              "Then he turned to the blackboard, took a piece of chalk, and, bearing on with all his might, he wrote as large as he could: “Vive La France!”",
            hindi:
              "फिर वे ब्लैकबोर्ड की ओर मुड़े, चॉक का एक टुकड़ा उठाया, और अपनी पूरी ताक़त से दबाते हुए जितना बड़ा लिख सकते थे, लिखा: “विवे ला फ़्रांस!” (फ़्रांस ज़िंदाबाद!)",
            vocab: [
              { word: "bearing on", pronunciation: "बियरिंग ऑन", hindiMeaning: "दबाव डालते हुए", englishMeaning: "pressing firmly" },
            ],
          },
        ],
      },
    ],
  },

  {
    id: "prose-2-lost-spring",
    kind: "prose",
    numberLabel: "PROSE II",
    roman: "II",
    title: "Lost Spring",
    hindiTitle: "खोया हुआ बसंत",
    author: "Anees Jung",
    year: "2005",
    setting: "Seemapuri & Firozabad",
    paletteKey: "americana",
    imageKey: "lost-spring",
    themeEnglish: "Poverty, child labour, and how social apathy steals the carefree spring of childhood.",
    themeHindi: "गरीबी, बाल श्रम, और समाज की उदासीनता जो मासूम बच्चों से उनका बचपन (बसंत) छीन लेती है।",
    summaryHindi:
      "अनीस जंग दो सच्ची कहानियों के ज़रिये बचपन की पीड़ा दिखाती हैं। पहली कहानी सीमापुरी के साहेब-ए-आलम की है जो कूड़ा बीनकर गुज़ारा करता है और चाय की दुकान पर काम करने के बाद अपनी आज़ादी खो देता है। दूसरी कहानी फ़िरोज़ाबाद के मुकेश की है जो चूड़ी बनाने वालों के परिवार में जन्मे होने के बावजूद मोटर मैकेनिक बनने का सपना देखता है।",
    poeticDevicesOrKeyPoints: [
      "‘Saheb-e-Alam’ का अर्थ ‘ब्रह्मांड का स्वामी’ होता है — यह नाम उसकी गरीबी पर गहरा irony (व्यंग्य) है।",
      "कूड़ा बड़ों के लिए जीविका का साधन है, जबकि बच्चों के लिए उम्मीद और आश्चर्य से लिपटा खज़ाना।",
      "कनस्तर (steel canister) उसकी अपनी हल्की प्लास्टिक की थैली से भारी है — वह अब खुद का मालिक नहीं रहा।",
      "मुकेश की आँखों में सपनों की चमक है: ‘I want to be a motor mechanic.’",
    ],
    folios: [
      {
        folioNumber: 1,
        folioLabel: "FOLIO II.1",
        sectionTitle: "Sometimes I Find a Rupee in the Garbage",
        caption: "A barefoot morning lane beside sunlit sandstone walls",
        summaryHindi:
          "लेखिका हर सुबह साहेब को कूड़े में कुछ ढूँढते देखती हैं। जब वे उससे पूछती हैं कि वह यह काम क्यों करता है, तो साहेब बताता है कि उसके पास करने को कुछ और नहीं है। उसके नाम के अर्थ और उसके जीवन के बीच गहरा विरोधाभास है।",
        keyTakeaway: "चप्पल न पहनना केवल ‘परंपरा’ नहीं, बल्कि गहरी आर्थिक मजबूरी को छिपाने का एक बहाना है।",
        lines: [
          {
            id: "ls-1-1",
            speaker: "NARRATOR",
            isDialogue: false,
            english:
              "Every morning the narrator meets young Saheb searching for coins in the neighbourhood garbage heaps, far from the green fields his family once left behind in Dhaka.",
            hindi:
              "हर सुबह लेखिका छोटे साहेब से मिलती हैं जो मोहल्ले के कूड़े के ढेरों में सिक्के ढूँढता है, ढाका के उन हरे-भरे खेतों से बहुत दूर जिन्हें उसका परिवार कभी पीछे छोड़ आया था।",
            vocab: [
              { word: "scrounging", pronunciation: "स्क्राउंजिंग", hindiMeaning: "खोजबीन करना / टटोलना", englishMeaning: "searching for something useful" },
              { word: "garbage", pronunciation: "गार्बेज", hindiMeaning: "कूड़ा-करकट", englishMeaning: "waste material" },
            ],
          },
          {
            id: "ls-1-2",
            speaker: "SAHEB",
            isDialogue: true,
            english:
              "“Sometimes I find a rupee, even a ten-rupee note,” Saheb answers brightly—showing that for him garbage holds hope and wonder, not mere waste.",
            hindi:
              "“कभी-कभी मुझे एक रुपया मिल जाता है, कभी तो दस रुपये का नोट भी,” साहेब चमकते चेहरे से उत्तर देता है — यह दिखाते हुए कि उसके लिए कूड़ा केवल कचरा नहीं बल्कि उम्मीद और आश्चर्य से भरा है।",
          },
          {
            id: "ls-1-3",
            speaker: "NARRATOR",
            isDialogue: false,
            english:
              "His full name, Saheb-e-Alam, means ‘lord of the universe’; yet ironically he roams the streets barefoot with friends whose smiles hide quiet scarcity.",
            hindi:
              "उसका पूरा नाम ‘साहेब-ए-आलम’ है, जिसका अर्थ है ‘ब्रह्मांड का स्वामी’; पर विडंबना देखिए कि वह उन दोस्तों के साथ नंगे पैर गलियों में घूमता है जिनकी मुस्कान के पीछे गहरा अभाव छिपा है।",
            vocab: [
              { word: "ironically", pronunciation: "आयरनिकली", hindiMeaning: "विडंबनापूर्ण ढंग से", englishMeaning: "in a way contrary to expectation" },
              { word: "barefoot", pronunciation: "बेयरफ़ुट", hindiMeaning: "नंगे पैर", englishMeaning: "without shoes" },
            ],
          },
          {
            id: "ls-1-4",
            speaker: "NARRATOR",
            isDialogue: false,
            english:
              "Later, working at a roadside tea stall with a heavy steel canister, Saheb loses the carefree look in his eyes—the canister belongs to the shop owner, while his old plastic bag was his own.",
            hindi:
              "बाद में सड़क किनारे चाय की दुकान पर भारी स्टील का कनस्तर उठाते हुए साहेब की आँखों से वह बेफ़िक्र चमक खो जाती है — कनस्तर दुकान के मालिक का है, जबकि उसकी पुरानी प्लास्टिक की थैली अपनी थी।",
            vocab: [
              { word: "canister", pronunciation: "कैनिस्टर", hindiMeaning: "स्टील का बड़ा डिब्बा / कनस्तर", englishMeaning: "metal container" },
            ],
          },
        ],
      },
      {
        folioNumber: 2,
        folioLabel: "FOLIO II.2",
        sectionTitle: "I Want to Drive a Car",
        caption: "Mukesh dares to dream beyond Firozabad’s bangle furnaces",
        summaryHindi:
          "फ़िरोज़ाबाद में लगभग हर परिवार पीढ़ियों से काँच की चूड़ियाँ बनाने में लगा है। धुएँ और गर्म भट्टियों के बीच काम करते हुए कई बच्चों की आँखों की रोशनी चली जाती है, फिर भी मुकेश अपनी क़िस्मत खुद लिखने और मोटर मैकेनिक बनने का हौसला रखता है।",
        keyTakeaway: "परंपरा की बेड़ियों को तोड़ने के लिए एक दृढ़ निश्चय ही पहला कदम है।",
        lines: [
          {
            id: "ls-2-1",
            speaker: "MUKESH",
            isDialogue: true,
            english:
              "Mukesh insists on being his own master and announces calmly that he wants to become a motor mechanic and learn to drive a car.",
            hindi:
              "मुकेश खुद का मालिक बनने की ज़िद करता है और शांत विश्वास के साथ कहता है कि वह एक मोटर मैकेनिक बनना चाहता है और कार चलाना सीखना चाहता है।",
          },
          {
            id: "ls-2-2",
            speaker: "NARRATOR",
            isDialogue: false,
            english:
              "Born into a family of bangle-makers in Firozabad, Mukesh grows up surrounded by glass furnaces, flickering flames, and narrow lanes packed with poverty.",
            hindi:
              "फ़िरोज़ाबाद के चूड़ी बनाने वाले परिवार में जन्मा मुकेश काँच की भट्टियों, टिमटिमाती लपटों और गरीबी से भरी संकरी गलियों के बीच बड़ा होता है।",
            vocab: [
              { word: "furnace", pronunciation: "फ़र्नेस", hindiMeaning: "भट्टी", englishMeaning: "enclosed heated chamber" },
              { word: "mirage", pronunciation: "मिराज", hindiMeaning: "मृगतृष्णा / छलावा", englishMeaning: "illusion or unattainable dream" },
            ],
          },
          {
            id: "ls-2-3",
            speaker: "NARRATOR",
            isDialogue: false,
            english:
              "When asked about the long walk to the garage, Mukesh smiles firmly—he is ready to walk, because his dream belongs to the earth, not to flying aeroplanes.",
            hindi:
              "जब उससे गैराज तक की लंबी पैदल दूरी के बारे में पूछा गया, तो मुकेश दृढ़ता से मुस्कुराया — वह पैदल चलने को तैयार है, क्योंकि उसका सपना धरती से जुड़ा है, हवा में उड़ते जहाज़ों जैसा दूर नहीं।",
          },
        ],
      },
    ],
  },

  {
    id: "prose-3-deep-water",
    kind: "prose",
    numberLabel: "PROSE III",
    roman: "III",
    title: "Deep Water",
    hindiTitle: "गहरा पानी",
    author: "William Douglas",
    year: "1950",
    setting: "YMCA Pool, Yakima",
    paletteKey: "chronos",
    imageKey: "deep-water",
    themeEnglish: "Conquering deep-seated fear through courage, methodical training, and sheer determination.",
    themeHindi: "साहस, निरंतर अभ्यास और दृढ़ इच्छाशक्ति से मन के गहरे से गहरे भय पर विजय प्राप्त करना।",
    summaryHindi:
      "यह विलियम डगलस की आत्मकथा ‘Of Men and Mountains’ का अंश है। बचपन में कैलिफ़ोर्निया के समुद्र तट की लहर और फिर YMCA पूल में एक बड़े लड़के द्वारा गहरे पानी में फेंके जाने के कारण उनके मन में पानी का गहरा डर बैठ गया था। लेकिन उन्होंने हार नहीं मानी और एक प्रशिक्षक की मदद से धीरे-धीरे तैरना सीखकर अपने भय को पूरी तरह हरा दिया।",
    poeticDevicesOrKeyPoints: [
      "‘All we have to fear is fear itself.’ — फ्रैंकलिन डी. रूज़वेल्ट का प्रसिद्ध कथन जो इस पाठ की आत्मा है।",
      "भय हमें आनंदमय जीवन से वंचित रखता है, इसलिए उसका सामना करना ज़रूरी है।",
      "लगातार अभ्यास (step-by-step training) से असंभव लगने वाला काम भी सरल बन जाता है।",
    ],
    folios: [
      {
        folioNumber: 1,
        folioLabel: "FOLIO III.1",
        sectionTitle: "The Misadventure at the Pool",
        caption: "Concentric ripples across a quiet sunlit indoor pool",
        summaryHindi:
          "जब डगलस करीब दस या ग्यारह वर्ष के थे, उन्होंने याकिमा के YMCA पूल में तैरना सीखने का निर्णय लिया। एक दिन जब वे किनारे पर अकेले बैठे थे, एक बड़े लड़के ने मज़ाक में उन्हें गहरे सिरे की ओर फेंक दिया।",
        lines: [
          {
            id: "dw-1-1",
            speaker: "DOUGLAS",
            isDialogue: false,
            english:
              "When I was ten or eleven years old, I decided to learn to swim at the Y.M.C.A. pool in Yakima, which seemed safe because it was only two or three feet deep at the shallow end.",
            hindi:
              "जब मैं दस या ग्यारह वर्ष का था, मैंने याकिमा के वाई.एम.सी.ए. पूल में तैरना सीखने का निश्चय किया, जो सुरक्षित लगता था क्योंकि उथले सिरे पर यह केवल दो या तीन फुट ही गहरा था।",
            vocab: [
              { word: "shallow", pronunciation: "शैलो", hindiMeaning: "उथला (कम गहरा)", englishMeaning: "not deep" },
              { word: "misadventure", pronunciation: "मिसएडवेंचर", hindiMeaning: "दुर्घटना / अप्रिय घटना", englishMeaning: "an unfortunate incident" },
            ],
          },
          {
            id: "dw-1-2",
            speaker: "DOUGLAS",
            isDialogue: false,
            english:
              "One quiet day a big bruiser of a boy picked me up and tossed me straight into the nine-foot deep end; I went down frightened, planning to spring back up like a cork.",
            hindi:
              "एक शांत दिन एक हट्टे-कट्टे बड़े लड़के ने मुझे उठाया और सीधे नौ फुट गहरे सिरे में फेंक दिया; मैं डरते हुए नीचे गया, मन ही मन योजना बनाते हुए कि तल से उछलकर कॉर्क की तरह ऊपर आ जाऊँगा।",
          },
          {
            id: "dw-1-3",
            speaker: "DOUGLAS",
            isDialogue: false,
            english:
              "Those nine feet felt like ninety, and stark terror seized my legs until every scream froze in my throat beneath the yellow water.",
            hindi:
              "वे नौ फुट नब्बे फुट जैसे महसूस हुए, और भयंकर आतंक ने मेरे पैरों को जकड़ लिया यहाँ तक कि पीले पानी के भीतर मेरी हर चीख गले में ही जम गई।",
            vocab: [
              { word: "stark terror", pronunciation: "स्टार्क टेरर", hindiMeaning: "अत्यधिक / भीषण आतंक", englishMeaning: "absolute fear" },
            ],
          },
        ],
      },
      {
        folioNumber: 2,
        folioLabel: "FOLIO III.2",
        sectionTitle: "Victory Over Fear",
        caption: "Stillness returns after crossing Lake Wentworth alone",
        summaryHindi:
          "वर्षों तक पानी का डर उनका पीछा करता रहा। अंत में उन्होंने एक प्रशिक्षक रखा जिसने सात महीनों में उन्हें तैरने का हर कौशल सिखाया, और फिर वेंटवर्थ झील को अकेले तैरकर डगलस ने अंतिम डर भी मिटा दिया।",
        lines: [
          {
            id: "dw-2-1",
            speaker: "DOUGLAS",
            isDialogue: false,
            english:
              "Determined not to let fear ruin his joys of fishing and canoeing, he hired a swimming instructor who built him into a swimmer piece by piece over seven patient months.",
            hindi:
              "भय को अपनी मछली पकड़ने और नाव चलाने की खुशियाँ बर्बाद न करने देने की ठानकर उन्होंने एक तैराकी प्रशिक्षक रखा, जिसने सात धैर्यपूर्ण महीनों में उन्हें धीरे-धीरे एक कुशल तैराक बना दिया।",
          },
          {
            id: "dw-2-2",
            speaker: "DOUGLAS",
            isDialogue: false,
            english:
              "Yet to be completely certain no vestige of fear remained, he swam alone across Lake Wentworth and Warm Lake—and laughed back at the tiny shadow of dread.",
            hindi:
              "फिर भी पूरी तरह निश्चिंत होने के लिए कि डर का कोई अवशेष बाकी नहीं रहा, उन्होंने वेंटवर्थ झील और वॉर्म झील को अकेले तैरकर पार किया — और भय की उस छोटी छाया पर मुस्कुरा दिए।",
            vocab: [
              { word: "vestige", pronunciation: "वेस्टिज", hindiMeaning: "अवशेष / हल्का निशान", englishMeaning: "a small remaining trace" },
            ],
          },
          {
            id: "dw-2-3",
            speaker: "DOUGLAS",
            isDialogue: false,
            english:
              "In death there is peace; there is terror only in the fear of death—and once you face it squarely, the world opens wide again.",
            hindi:
              "मृत्यु में शांति है; आतंक केवल मृत्यु के भय में होता है — और जब आप सीधे उसका सामना कर लेते हैं, तो दुनिया फिर से खुलकर स्वागत करती है।",
          },
        ],
      },
    ],
  },

  {
    id: "prose-4-the-rattrap",
    kind: "prose",
    numberLabel: "PROSE IV",
    roman: "IV",
    title: "The Rattrap",
    hindiTitle: "चूहेदानी",
    author: "Selma Lagerlöf",
    year: "1925",
    setting: "Swedish Ironworks, twilight",
    paletteKey: "victorian",
    imageKey: "rattrap",
    themeEnglish: "Essential human goodness can be awakened through kindness, dignity, and genuine trust.",
    themeHindi: "सच्ची दयालुता, सम्मान और विश्वास से किसी भी इंसान के भीतर छिपी अच्छाई को जगाया जा सकता है।",
    summaryHindi:
      "एक गरीब फेरीवाला जो चूहेदानी बेचता था, पूरी दुनिया को एक बड़ी चूहेदानी मानता था जहाँ धन और आराम एक लालच (bait) हैं। एक क्रॉफ़्टर के तीस क्रोनर चुराकर जंगल में भटकते हुए वह रामस्जो आयरनवर्क्स पहुँचता है। वहाँ एडला विलमैनसन के निश्छल प्रेम और सम्मान भरे व्यवहार से उसका हृदय बदल जाता है और वह पैसे लौटाकर खुद को ‘कप्तान वॉन स्टेल’ के रूप में ऊँचा उठाता है।",
    poeticDevicesOrKeyPoints: [
      "चूहेदानी का रूपक (metaphor): संसार के सुख-साधन पनीर और मांस के टुकड़े की तरह इंसान को फँसा लेते हैं।",
      "एडला विलमैनसन की करुणा ने आयरनमास्टर की कठोरता से कहीं बड़ा चमत्कार किया।",
      "अंत में फेरीवाला अपने आप को चूहे के बजाय एक सम्मानित अतिथि (Captain von Stahle) की तरह प्रस्तुत करता है।",
    ],
    folios: [
      {
        folioNumber: 1,
        folioLabel: "FOLIO IV.1",
        sectionTitle: "The World as a Giant Rattrap",
        caption: "A lantern-lit timber cottage at dusk in the pine forest",
        summaryHindi:
          "एक दिन घूमते-घूमते चूहेदानी बेचने वाले के मन में अनोखा विचार आया कि यह पूरी दुनिया एक विशाल चूहेदानी है।",
        lines: [
          {
            id: "rt-1-1",
            speaker: "NARRATOR",
            isDialogue: false,
            english:
              "Once upon a time there was a peddler who went around selling small wire rattraps, keeping himself alive through humble trade and occasional petty begging.",
            hindi:
              "एक समय की बात है, एक फेरीवाला था जो तार की छोटी-छोटी चूहेदानियाँ बेचता घूमता था और छोटे-मोटे व्यापार तथा कभी-कभी माँगकर अपना गुज़ारा करता था।",
            vocab: [
              { word: "peddler", pronunciation: "पेडलर", hindiMeaning: "फेरीवाला", englishMeaning: "travelling seller of small goods" },
            ],
          },
          {
            id: "rt-1-2",
            speaker: "NARRATOR",
            isDialogue: false,
            english:
              "One day a sudden thought amused him: the whole world, with all its lands and cities, was nothing but a giant rattrap offering riches and comfort as bait.",
            hindi:
              "एक दिन उसके मन में एक अनोखा विचार आया जिससे वह मुस्कुरा उठा: यह पूरा संसार अपनी सारी ज़मीनों और शहरों सहित केवल एक विशाल चूहेदानी है, जो धन और सुख-सुविधाओं को चारे (लालच) के रूप में रखती है।",
            vocab: [
              { word: "bait", pronunciation: "बेट", hindiMeaning: "चारा / लालच", englishMeaning: "food used to entice into a trap" },
            ],
          },
          {
            id: "rt-1-3",
            speaker: "NARRATOR",
            isDialogue: false,
            english:
              "After betraying a lonely crofter’s trust and stealing thirty kronor, he lost his way inside a dark forest that closed around him like an impenetrable prison.",
            hindi:
              "एक अकेले किसान (क्रॉफ़्टर) का भरोसा तोड़कर तीस क्रोनर चुराने के बाद वह एक घने जंगल में रास्ता भटक गया, जो उसके चारों ओर किसी अभेद्य जेल की तरह बंद हो गया।",
          },
        ],
      },
      {
        folioNumber: 2,
        folioLabel: "FOLIO IV.2",
        sectionTitle: "Edla’s Gift of Trust",
        caption: "A tiny rattrap gift and a letter left behind on Christmas morning",
        summaryHindi:
          "एडला ने सच्चाई जानने के बाद भी फेरीवाले को क्रिसमस के दिन घर में ससम्मान रुकने दिया। उसके इस निःस्वार्थ व्यवहार ने फेरीवाले का जीवन बदल दिया।",
        lines: [
          {
            id: "rt-2-1",
            speaker: "EDLA",
            isDialogue: true,
            english:
              "Though her father wanted to turn the stranger out, Edla pleaded warmly that he deserved one peaceful day of rest and Christmas cheer inside their home.",
            hindi:
              "यद्यपि उसके पिता उस अजनबी को घर से निकाल देना चाहते थे, एडला ने विनम्रता से कहा कि वह उनके घर में क्रिसमस के दिन एक शांत और खुशहाल दिन का हक़दार है।",
          },
          {
            id: "rt-2-2",
            speaker: "PEDDLER",
            isDialogue: true,
            english:
              "The next morning he vanished, leaving behind the stolen thirty kronor, a small rattrap gift, and a grateful note signed: ‘Captain von Stahle.’",
            hindi:
              "अगली सुबह वह चला गया, पर पीछे छोड़ गया वे चुराए हुए तीस क्रोनर, एक छोटी-सी चूहेदानी का उपहार, और एक कृतज्ञ पत्र जिस पर हस्ताक्षर थे: ‘कैप्टन वॉन स्टेल।’",
          },
        ],
      },
    ],
  },

  {
    id: "prose-5-indigo",
    kind: "prose",
    numberLabel: "PROSE V",
    roman: "V",
    title: "Indigo",
    hindiTitle: "नील की खेती (चंपारण)",
    author: "Louis Fischer",
    year: "1942",
    setting: "Champaran, Bihar",
    paletteKey: "regency",
    imageKey: "indigo",
    themeEnglish: "Moral courage, peaceful civil disobedience, and helping ordinary people become fearless and self-reliant.",
    themeHindi: "नैतिक साहस, अहिंसक सत्याग्रह, और आम लोगों को निर्भय तथा आत्मनिर्भर बनाना।",
    summaryHindi:
      "राजकुमार शुक्ल के अटूट संकल्प से प्रभावित होकर महात्मा गांधी 1917 में चंपारण गए। वहाँ अंग्रेज़ ज़मींदार किसानों को अपनी ज़मीन के 15% हिस्से पर नील उगाने को मजबूर करते थे। गांधीजी ने केवल कानूनी लड़ाई नहीं लड़ी बल्कि किसानों का डर दूर किया, स्कूल व स्वास्थ्य सेवाएँ शुरू कीं, और भारत को आत्मनिर्भरता का पहला बड़ा पाठ पढ़ाया।",
    poeticDevicesOrKeyPoints: [
      "चंपारण सत्याग्रह भारत में गांधीजी के पहले सफल सविनय अवज्ञा आंदोलन के रूप में प्रसिद्ध हुआ।",
      "‘The real relief for them was to be free from fear.’ — असली राहत डर से आज़ाद होना था।",
      "गांधीजी ने चार्ल्स फ़्रीयर एंड्र्यूज़ की मदद लेने से मना कर भारतीयों को अपने पैरों पर खड़ा होने की शिक्षा दी।",
    ],
    folios: [
      {
        folioNumber: 1,
        folioLabel: "FOLIO V.1",
        sectionTitle: "A Resolute Peasant from Champaran",
        caption: "Botanical indigo sprig over the quiet horizons of Champaran",
        summaryHindi:
          "एक अनपढ़ लेकिन दृढ़ निश्चयी किसान राजकुमार शुक्ल ने हर जगह गांधीजी का पीछा किया जब तक वे चंपारण आने के लिए राज़ी न हो गए।",
        lines: [
          {
            id: "in-1-1",
            speaker: "NARRATOR",
            isDialogue: false,
            english:
              "Rajkumar Shukla, a poor but remarkably resolute sharecropper from Champaran, followed Mahatma Gandhi across India until the leader agreed to visit Bihar.",
            hindi:
              "चंपारण का एक गरीब लेकिन बेहद दृढ़ निश्चयी बँटाईदार किसान राजकुमार शुक्ल, महात्मा गांधी के पीछे पूरे देश में गया जब तक वे बिहार आने के लिए सहमत नहीं हो गए।",
            vocab: [
              { word: "resolute", pronunciation: "रेज़ोल्यूट", hindiMeaning: "दृढ़ निश्चयी", englishMeaning: "admirably purposeful and determined" },
              { word: "sharecropper", pronunciation: "शेयरक्रॉपर", hindiMeaning: "बँटाईदार किसान", englishMeaning: "tenant farmer giving a share of crop as rent" },
            ],
          },
          {
            id: "in-1-2",
            speaker: "NARRATOR",
            isDialogue: false,
            english:
              "The British landlords forced peasants to plant indigo on fifteen percent of their land and surrender the entire harvest as rent.",
            hindi:
              "अंग्रेज़ ज़मींदार किसानों को अपनी ज़मीन के पंद्रह प्रतिशत हिस्से पर नील बोने और पूरी फ़सल लगान के रूप में सौंपने के लिए मजबूर करते थे।",
          },
          {
            id: "in-1-3",
            speaker: "GANDHI",
            isDialogue: true,
            english:
              "When Gandhi stood calmly before the magistrate in Motihari, thousands of peasants gathered outside—proving that their real victory was freedom from fear.",
            hindi:
              "जब गांधीजी शांतिपूर्वक मोतिहारी में मजिस्ट्रेट के सामने खड़े हुए, तो हज़ारों किसान बाहर इकट्ठा हो गए — यह साबित करते हुए कि उनकी असली जीत डर से मुक्ति थी।",
          },
        ],
      },
    ],
  },

  {
    id: "prose-6-poets-and-pancakes",
    kind: "prose",
    numberLabel: "PROSE VI",
    roman: "VI",
    title: "Poets and Pancakes",
    hindiTitle: "कवि और पैनकेक",
    author: "Asokamitran",
    year: "1996",
    setting: "Gemini Studios, Madras",
    paletteKey: "victorian",
    imageKey: "poets-pancakes",
    themeEnglish: "Witty behind-the-scenes glimpses of early Indian cinema, human vanity, and everyday humour.",
    themeHindi: "पुराने भारतीय सिनेमा के पर्दे के पीछे की रोचक, हास्यपूर्ण और मानवीय झलक।",
    summaryHindi:
      "अशोकमित्रन मद्रास के प्रसिद्ध जेमिनी स्टूडियो में अपने काम के अनुभव हल्के-फुल्के व्यंग्य के साथ लिखते हैं। वे ‘पैनकेक’ मेकअप सामग्री, कोथामंगलम सुब्बू की बहुमुखी प्रतिभा, ऑफिस बॉय की शिकायतों और एक अजनबी अंग्रेज़ कवि की रहस्यमयी यात्रा का वर्णन करते हैं।",
    poeticDevicesOrKeyPoints: [
      "‘Pancake’ उस समय जेमिनी स्टूडियो में बड़ी मात्रा में उपयोग होने वाला मेकअप ब्रांड था।",
      "कोथामंगलम सुब्बू को कहानी, कविता और अभिनय में हर समस्या का तुरंत समाधान निकालने वाला व्यक्ति बताया गया है।",
      "अंग्रेज़ मेहमान वास्तव में प्रसिद्ध कवि स्टीफ़न स्पेंडर थे, जिनकी अंग्रेज़ी भाषण शैली उस समय कोई नहीं समझ पाया था।",
    ],
    folios: [
      {
        folioNumber: 1,
        folioLabel: "FOLIO VI.1",
        sectionTitle: "Inside Gemini Studios",
        caption: "A vintage vanity mirror and spotlight inside a Madras film studio",
        summaryHindi:
          "जेमिनी स्टूडियो में हर विभाग के अपने दिलचस्प किरदार थे और लेखक का काम अखबारों की कतरनें सहेजना था।",
        lines: [
          {
            id: "pp-1-1",
            speaker: "ASOKAMITRAN",
            isDialogue: false,
            english:
              "Pancake was the brand name of the make-up material that Gemini Studios bought by the truckload to transform ordinary faces for the silver screen.",
            hindi:
              "‘पैनकेक’ उस मेकअप सामग्री का ब्रांड नाम था जिसे जेमिनी स्टूडियो ट्रकों में भरकर खरीदता था ताकि सामान्य चेहरों को रुपहले पर्दे के लिए सजाया जा सके।",
          },
          {
            id: "pp-1-2",
            speaker: "ASOKAMITRAN",
            isDialogue: false,
            english:
              "Inside the studio worked poets, lawyers, and an enthusiastic number-two named Subbu, who always had fourteen creative ways to rescue any film scene.",
            hindi:
              "स्टूडियो के भीतर कवि, वकील और सुब्बू नाम के उत्साही सहायक काम करते थे, जिनके पास किसी भी फ़िल्मी दृश्य को बचाने के हमेशा चौदह रचनात्मक तरीके तैयार रहते थे।",
          },
        ],
      },
    ],
  },

  {
    id: "prose-7-the-interview",
    kind: "prose",
    numberLabel: "PROSE VII",
    roman: "VII",
    title: "The Interview",
    hindiTitle: "साक्षात्कार",
    author: "Christopher Silvester",
    year: "1993",
    setting: "Bologna & London",
    paletteKey: "chronos",
    imageKey: "interview",
    themeEnglish: "Different opinions on the art of interviewing and how Umberto Eco balances scholarship with storytelling.",
    themeHindi: "साक्षात्कार (इंटरव्यू) कला पर विभिन्न दृष्टिकोण और उंबर्टो इको की लेखन शैली का रहस्य।",
    summaryHindi:
      "पहला भाग बताता है कि जहाँ कई लोग साक्षात्कार को सत्य तक पहुँचने का सर्वश्रेष्ठ माध्यम मानते हैं, वहीं कुछ प्रसिद्ध लेखक इसे अपनी निजता में दखल समझते हैं। दूसरे भाग में मुकुंद पद्मनाभन विद्वान और उपन्यासकार उंबर्टो इको से उनके समय प्रबंधन (‘interstices’) और प्रसिद्ध उपन्यास ‘The Name of the Rose’ की सफलता पर बात करते हैं।",
    poeticDevicesOrKeyPoints: [
      "‘Interstices’ (रिक्त क्षण): दो कामों के बीच बचे हुए छोटे-छोटे खाली पल, जिनका उपयोग कर इको ने अनेक पुस्तकें लिखीं।",
      "‘The Name of the Rose’ एक गंभीर ऐतिहासिक-दार्शनिक जासूसी उपन्यास होने के बावजूद करोड़ों पाठकों द्वारा पसंद किया गया।",
    ],
    folios: [
      {
        folioNumber: 1,
        folioLabel: "FOLIO VII.1",
        sectionTitle: "The Art of the Interview & Interstices",
        caption: "An open notebook and two facing armchairs beneath tall windows",
        summaryHindi:
          "कुछ लेखक इंटरव्यू को अपनी निजता पर आक्रमण मानते हैं, जबकि उंबर्टो इको इसे अपने विचारों को साझा करने का सहज माध्यम मानते हैं।",
        lines: [
          {
            id: "iv-1-1",
            speaker: "NARRATOR",
            isDialogue: false,
            english:
              "Over the past century the interview has become a commonplace of journalism—praised as a path to truth by some, and feared as an intrusion by others.",
            hindi:
              "पिछली एक सदी में साक्षात्कार पत्रकारिता का एक सामान्य हिस्सा बन गया है — कुछ लोग इसे सत्य तक पहुँचने का मार्ग बताते हैं, जबकि अन्य इसे निजता में दखल समझते हैं।",
          },
          {
            id: "iv-1-2",
            speaker: "UMBERTO ECO",
            isDialogue: true,
            english:
              "Eco explained playfully that he fills the empty ‘interstices’—the brief spare moments between everyday tasks—to write scholarly essays and beloved novels.",
            hindi:
              "इको ने मुस्कुराते हुए समझाया कि वे रोज़मर्रा के कामों के बीच मिलने वाले छोटे-छोटे खाली पलों (‘इंटरस्टिसिज़’) को भरकर विद्वतापूर्ण निबंध और लोकप्रिय उपन्यास लिखते हैं।",
            vocab: [
              { word: "interstices", pronunciation: "इंटरस्टिसिज़", hindiMeaning: "दो कामों के बीच के खाली अंतराल / पल", englishMeaning: "small intervening spaces of time" },
            ],
          },
        ],
      },
    ],
  },

  {
    id: "prose-8-going-places",
    kind: "prose",
    numberLabel: "PROSE VIII",
    roman: "VIII",
    title: "Going Places",
    hindiTitle: "सपनों की उड़ान",
    author: "A. R. Barton",
    year: "1988",
    setting: "Working-class suburb",
    paletteKey: "wonderland",
    imageKey: "going-places",
    themeEnglish: "Teenage daydreaming, hero-worship, and the quiet gap between imagination and reality.",
    themeHindi: "किशोरावस्था के दिवास्वप्न, नायक-पूजा (हीरो-वर्शिप) और कल्पना व यथार्थ के बीच का अंतर।",
    summaryHindi:
      "सोफ़ी एक साधारण परिवार की किशोरी है जो बुटीक खोलने, फ़ैशन डिज़ाइनर या अभिनेत्री बनने के बड़े-बड़े सपने देखती है। उसकी व्यावहारिक सहेली जैसी उसे ज़मीन से जुड़े रहने की सलाह देती है। सोफ़ी फ़ुटबॉल खिलाड़ी डैनी केसी से अपनी काल्पनिक मुलाकात की कहानी गढ़ती है और अंत में निराश होती है।",
    poeticDevicesOrKeyPoints: [
      "सोफ़ी कल्पनाशील और स्वप्नदर्शी है, जबकि उसकी सहेली जैसी (Jansie) यथार्थवादी और व्यावहारिक है।",
      "कहानी सिखाती है कि सपने देखना अच्छा है, पर उन्हें पूरा करने के लिए सच्चाई और परिश्रम को समझना आवश्यक है।",
    ],
    folios: [
      {
        folioNumber: 1,
        folioLabel: "FOLIO VIII.1",
        sectionTitle: "Sophie’s Daydreams & Jansie’s Realism",
        caption: "A compass rose rising over an open archival folio",
        summaryHindi:
          "स्कूल से घर लौटते समय सोफ़ी अपने बड़े सपनों के बारे में बताती है जबकि जैसी जानती है कि वे दोनों बिस्कुट फ़ैक्ट्री में काम करने के लिए तय हैं।",
        lines: [
          {
            id: "gp-1-1",
            speaker: "SOPHIE",
            isDialogue: true,
            english:
              "Walking home from school, Sophie dreams of opening a dazzling boutique or becoming an actress, while her practical friend Jansie gently reminds her of real life.",
            hindi:
              "स्कूल से घर लौटते हुए सोफ़ी एक शानदार बुटीक खोलने या अभिनेत्री बनने का सपना देखती है, जबकि उसकी व्यावहारिक सहेली जैसी उसे विनम्रता से वास्तविक जीवन की याद दिलाती है।",
          },
          {
            id: "gp-1-2",
            speaker: "NARRATOR",
            isDialogue: false,
            english:
              "Longing for recognition beyond her quiet home, Sophie invents a meeting with football star Danny Casey—only to feel the gentle ache of reality by the canal.",
            hindi:
              "अपने शांत घर से परे पहचान पाने की चाह में सोफ़ी फ़ुटबॉल सितारे डैनी केसी से मुलाकात की कहानी गढ़ लेती है — और अंत में नहर किनारे उसे यथार्थ की हल्की पीड़ा महसूस होती है।",
          },
        ],
      },
    ],
  },

  // ========================================================================
  // POETRY (5 POEMS)
  // ========================================================================
  {
    id: "poem-1-my-mother",
    kind: "poetry",
    numberLabel: "POEM I",
    roman: "I",
    title: "My Mother at Sixty-six",
    hindiTitle: "छियासठ वर्ष की मेरी माँ",
    author: "Kamala Das",
    year: "1999",
    setting: "Drive to Cochin Airport",
    paletteKey: "regency",
    imageKey: "my-mother",
    themeEnglish: "Ageing, a daughter’s tender fear of losing her mother, and forced smiles that hide deep pain.",
    themeHindi: "बढ़ती उम्र की पीड़ा, अपनी माँ को खोने का कोमल भय, और दर्द छिपाने वाली शांत मुस्कान।",
    summaryHindi:
      "कवयित्री शुक्रवार की सुबह अपनी माँ के साथ कोच्चि हवाई अड्डे जा रही हैं। कार में झपकी लेती माँ का पीला चेहरा देखकर उन्हें बचपन का वही डर सताता है कि एक दिन माँ उनसे दूर चली जाएँगी। इस दुख को हटाने के लिए वे बाहर दौड़ते हरे पेड़ों और खेलते बच्चों को देखती हैं, और अंत में विदा लेते समय अपनी चिंता छिपाकर केवल मुस्कुराती हुई कहती हैं — ‘जल्द फिर मिलूँगी, अम्मा!’",
    poeticDevicesOrKeyPoints: [
      "Simile (उपमा अलंकार): ‘her face ashen like that of a corpse’ और ‘as a late winter’s moon’।",
      "Personification (मानवीकरण): ‘Young Trees sprinting’ (युवा पेड़ तेज़ी से पीछे दौड़ रहे हैं — जीवन और गति का प्रतीक)।",
      "Contrast (विरोधाभास): अंदर कार में बूढ़ी, शांत माँ और बाहर युवा पेड़ व प्रसन्न बच्चे (जवानी और ऊर्जा का प्रतीक)।",
      "Repetition (पुनरावृत्ति): ‘smile and smile and smile…’ — अपने भीतर के दुख को छिपाने का मार्मिक प्रयास।",
    ],
    folios: [
      {
        folioNumber: 1,
        folioLabel: "FOLIO I.1",
        sectionTitle: "The Drive to Cochin Airport",
        caption: "Young trees rushing past a quiet car window beneath a winter moon",
        summaryHindi:
          "कार में साथ बैठी माँ का शांत, पीला चेहरा देखकर कवयित्री को उम्र की सच्चाई का एहसास होता है और वे अपना ध्यान बाहर जीवन से भरे दृश्य की ओर मोड़ लेती हैं।",
        keyTakeaway: "माँ का चेहरा फीकी सर्दी के चाँद जैसा शांत किंतु चमकहीन लग रहा है।",
        lines: [
          {
            id: "mm-1-1",
            speaker: "STANZA I",
            isDialogue: false,
            english:
              "Driving from my parent’s home to Cochin last Friday morning, I saw my mother beside me—dozing quietly, her mouth open, her face pale and ashen.",
            hindi:
              "पिछले शुक्रवार की सुबह माता-पिता के घर से कोच्चि हवाई अड्डे जाते समय मैंने अपनी बगल में बैठी माँ को देखा — वे शांत झपकी ले रही थीं, मुँह हल्का खुला था, और उनका चेहरा पीला व राख जैसा मुरझाया हुआ था।",
            vocab: [
              { word: "dozing", pronunciation: "डोज़िंग", hindiMeaning: "हल्की झपकी लेना", englishMeaning: "sleeping lightly" },
              { word: "ashen", pronunciation: "एशेन", hindiMeaning: "राख जैसा फीका/पीला", englishMeaning: "very pale with age or fatigue" },
            ],
          },
          {
            id: "mm-1-2",
            speaker: "STANZA I",
            isDialogue: false,
            english:
              "With sudden pain I realized that she had grown as old as she looked—so I quickly put that thought away and looked outside the car window.",
            hindi:
              "अचानक गहरे दर्द के साथ मुझे एहसास हुआ कि वे सचमुच उतनी ही बूढ़ी हो चुकी हैं जितनी दिख रही थीं — इसलिए मैंने तुरंत वह विचार मन से हटाकर कार की खिड़की के बाहर देखा।",
          },
          {
            id: "mm-1-3",
            speaker: "STANZA II",
            isDialogue: false,
            english:
              "Outside, young green trees seemed to sprint backward along the road, and cheerful children spilled out of their homes full of life and energy.",
            hindi:
              "बाहर, हरे-भरे युवा पेड़ सड़क किनारे तेज़ी से पीछे दौड़ते प्रतीत हो रहे थे, और खुशहाल बच्चे जीवन व ऊर्जा से भरे अपने घरों से बाहर निकल रहे थे।",
            note: "यहाँ ‘युवा पेड़’ और ‘खुश बच्चे’ माँ की वृद्धावस्था के विपरीत जीवन की निरंतरता और गति को दर्शाते हैं।",
            vocab: [
              { word: "sprinting", pronunciation: "स्प्रिंटिंग", hindiMeaning: "तेज़ी से दौड़ते हुए", englishMeaning: "running at full speed" },
              { word: "spilling out", pronunciation: "स्पिलिंग आउट", hindiMeaning: "उत्साह से बाहर उमड़ना", englishMeaning: "coming out eagerly" },
            ],
          },
        ],
      },
      {
        folioNumber: 2,
        folioLabel: "FOLIO I.2",
        sectionTitle: "At the Airport Security Check",
        caption: "A parting smile holding hope against a familiar childhood fear",
        summaryHindi:
          "हवाई अड्डे पर सुरक्षा जाँच के बाद कवयित्री पीछे मुड़कर माँ को देखती हैं और अपनी गहरी चिंता छिपाते हुए केवल मुस्कुराकर विदा कहती हैं।",
        keyTakeaway: "अंतिम मुस्कान आशा और प्रेम का प्रतीक है कि माँ फिर मिलेंगी।",
        lines: [
          {
            id: "mm-2-1",
            speaker: "STANZA III",
            isDialogue: false,
            english:
              "After the airport security check, standing a few yards away, I looked again at my mother—wan and pale like a late winter’s moon.",
            hindi:
              "हवाई अड्डे की सुरक्षा जाँच के बाद कुछ गज़ दूर खड़े होकर मैंने फिर से अपनी माँ की ओर देखा — देर सर्दी के चंद्रमा की तरह फीकी, शांत और हल्की मुरझाई हुई।",
            vocab: [
              { word: "wan", pronunciation: "वॉन", hindiMeaning: "कमज़ोर व पीला", englishMeaning: "pale and tired" },
              { word: "late winter’s moon", pronunciation: "लेट विंटर्स मून", hindiMeaning: "ढलती सर्दी का धुँधला चाँद", englishMeaning: "simile for fading brightness of old age" },
            ],
          },
          {
            id: "mm-2-2",
            speaker: "STANZA III",
            isDialogue: false,
            english:
              "I felt again that old familiar ache, my childhood fear of separation—yet all I said was, “See you soon, Amma.”",
            hindi:
              "मैंने फिर से उस पुराने परिचित दर्द को महसूस किया, बिछड़ने के मेरे बचपन वाले डर को — फिर भी मैंने बस इतना कहा, “जल्द ही फिर मिलूँगी, अम्मा।”",
          },
          {
            id: "mm-2-3",
            speaker: "STANZA III",
            isDialogue: false,
            english:
              "And all I did was smile, and smile, and smile—masking my silent fear with warmth and hope.",
            hindi:
              "और मैंने बस मुस्कुराया, और मुस्कुराया, और मुस्कुराती रही — अपने शांत डर को स्नेह और उम्मीद की गर्माहट के पीछे छिपाते हुए।",
          },
        ],
      },
    ],
  },

  {
    id: "poem-2-keeping-quiet",
    kind: "poetry",
    numberLabel: "POEM II",
    roman: "II",
    title: "Keeping Quiet",
    hindiTitle: "शांत रहना",
    author: "Pablo Neruda",
    year: "1958",
    setting: "A quiet dawn coast",
    paletteKey: "chronos",
    imageKey: "keeping-quiet",
    themeEnglish: "Pause, silent introspection, peace, and universal brotherhood instead of blind haste.",
    themeHindi: "मौन आत्मनिरीक्षण, विश्व शांति, आपसी भाईचारा और अंधी भागदौड़ से एक पल का विराम।",
    summaryHindi:
      "कवि पाब्लो नेरूदा पूरी मानवता से आग्रह करते हैं कि हम बारह तक गिनें और एक पल के लिए बिल्कुल शांत हो जाएँ। इस मौन क्षण में कोई भाषा नहीं बोली जाएगी, कोई युद्ध नहीं होगा, न कोई हिंसा। यह ‘मौन’ निष्क्रियता या मृत्यु नहीं है — बल्कि स्वयं को और धरती के जीवन को गहराई से समझने का एक सुंदर अवसर है।",
    poeticDevicesOrKeyPoints: [
      "Alliteration (अनुप्रास): ‘we will’, ‘sudden strangeness’, ‘his hurt hands’, ‘clean clothes’।",
      "Symbolism (प्रतीक): ‘Earth’ (धरती) सिखाती है कि शांत दिखने वाली चीज़ों में भी भीतर जीवन धड़कता रहता है।",
      "कवि स्पष्ट करते हैं कि शांत रहने का अर्थ ‘total inactivity’ (पूर्ण निष्क्रियता/मृत्यु) नहीं है।",
    ],
    folios: [
      {
        folioNumber: 1,
        folioLabel: "FOLIO II.1",
        sectionTitle: "An Exotic Moment of Stillness",
        caption: "A still fishing boat resting on a quiet dawn shore",
        summaryHindi:
          "कवि बारह तक गिनकर बिना किसी भाषा और बिना भागदौड़ के एक साथ शांत होने का निमंत्रण देते हैं।",
        lines: [
          {
            id: "kq-1-1",
            speaker: "STANZA I",
            isDialogue: false,
            english:
              "Now let us count together to twelve, and for one brief quiet moment keep utterly still—speaking in no language upon the face of the Earth.",
            hindi:
              "आइए अब हम सब मिलकर बारह तक गिनें, और एक छोटे शांत क्षण के लिए बिल्कुल स्थिर हो जाएँ — इस धरती पर किसी भी भाषा में एक शब्द भी न बोलें।",
          },
          {
            id: "kq-1-2",
            speaker: "STANZA II",
            isDialogue: false,
            english:
              "It would be an exotic, peaceful moment without hurry or roaring engines—all of us united together in a sudden, gentle strangeness.",
            hindi:
              "यह बिना भागदौड़ और बिना गरजते इंजनों का एक अनोखा, शांतिपूर्ण पल होगा — हम सब एक अचानक आई कोमल विचित्रता में एक साथ जुड़ जाएँगे।",
            vocab: [
              { word: "exotic", pronunciation: "एग्ज़ॉटिक", hindiMeaning: "अनोखा / दुर्लभ और सुंदर", englishMeaning: "unusually appealing and rare" },
              { word: "strangeness", pronunciation: "स्ट्रेंजनेस", hindiMeaning: "अनोखापन / शांत विचित्रता", englishMeaning: "unusual calm feeling" },
            ],
          },
          {
            id: "kq-1-3",
            speaker: "STANZA III",
            isDialogue: false,
            english:
              "In that hush, fishermen in the cold sea would not harm whales, and the worker gathering salt would pause to look tenderly at his hurt hands.",
            hindi:
              "उस सन्नाटे में, ठंडे समुद्र के मछुआरे व्हेलों को हानि नहीं पहुँचाएँगे, और नमक इकट्ठा करने वाला मज़दूर ठहरकर अपने घायल हाथों को स्नेह से देखेगा।",
          },
        ],
      },
      {
        folioNumber: 2,
        folioLabel: "FOLIO II.2",
        sectionTitle: "What the Earth Teaches Us",
        caption: "Stillness alive beneath the winter horizon",
        summaryHindi:
          "कवि स्पष्ट करते हैं कि शांत रहने का मतलब जीवन से मुँह मोड़ना नहीं है। धरती हमें सिखाती है कि जब सब कुछ शांत लगता है, तब भी भीतर नया जीवन पनपता रहता है।",
        lines: [
          {
            id: "kq-2-1",
            speaker: "STANZA IV",
            isDialogue: false,
            english:
              "Let those who prepare destructive wars put on clean clothes instead and walk calmly with their brothers beneath the shade of quiet trees.",
            hindi:
              "जो लोग विनाशकारी युद्धों की तैयारी करते हैं, वे इसके बजाय साफ़ वस्त्र पहनें और शांत पेड़ों की छाया में अपने भाइयों के साथ शांति से टहलें।",
          },
          {
            id: "kq-2-2",
            speaker: "STANZA V",
            isDialogue: false,
            english:
              "Perhaps the Earth herself can teach us best: when everything appears still and silent, life quietly endures and blooms anew beneath the surface.",
            hindi:
              "शायद स्वयं धरती हमें सबसे अच्छी तरह सिखा सकती है: जब सब कुछ शांत और स्थिर प्रतीत होता है, तब भी सतह के नीचे जीवन चुपचाप जीवित रहता है और फिर से खिल उठता है।",
          },
        ],
      },
    ],
  },

  {
    id: "poem-3-thing-of-beauty",
    kind: "poetry",
    numberLabel: "POEM III",
    roman: "III",
    title: "A Thing of Beauty",
    hindiTitle: "सौंदर्य की एक वस्तु",
    author: "John Keats",
    year: "1818",
    setting: "A quiet woodland bower",
    paletteKey: "regency",
    imageKey: "thing-of-beauty",
    themeEnglish: "True beauty brings everlasting joy, peace, and quiet strength amidst life’s sorrows.",
    themeHindi: "सच्चा सौंदर्य कभी समाप्त नहीं होता — वह जीवन के दुखों के बीच भी अनंत सुख, शांति और नई ऊर्जा देता है।",
    summaryHindi:
      "प्रकृति के कवि जॉन कीट्स (Endymion से लिया गया अंश) कहते हैं कि एक सुंदर वस्तु सदैव के लिए आनंद का स्रोत होती है। इसका सौंदर्य समय के साथ कम नहीं बल्कि बढ़ता है। सूर्य, चंद्रमा, वृक्ष, डैफ़ोडिल के फूल, ठंडे झरने और महान नायकों की कहानियाँ — ये सभी हमारे मन से निराशा के बादल हटाकर हमें जीने की शक्ति देते हैं।",
    poeticDevicesOrKeyPoints: [
      "Metaphor (रूपक): ‘A bower quiet for us’, ‘wreathing a flowery band’, ‘an endless fountain of immortal drink’।",
      "Alliteration: ‘noble natures’, ‘cooling covert’, ‘band to bind’।",
      "Rhyme Scheme: AABB (heroic couplets)।",
    ],
    folios: [
      {
        folioNumber: 1,
        folioLabel: "FOLIO III.1",
        sectionTitle: "A Joy Forever",
        caption: "Blooming musk-roses and shaded rills beneath a quiet bower",
        summaryHindi:
          "सौंदर्य कभी शून्य में विलीन नहीं होता; यह हमें मीठी नींद, स्वास्थ्य और शांत श्वास का उपहार देता है।",
        lines: [
          {
            id: "tb-1-1",
            speaker: "STANZA I",
            isDialogue: false,
            english:
              "A thing of beauty is a joy forever: its loveliness increases; it will never pass into nothingness;",
            hindi:
              "सौंदर्य की एक वस्तु सदैव के लिए आनंद है: उसकी सुंदरता समय के साथ बढ़ती जाती है; वह कभी भी शून्य (समाप्त) नहीं होती;",
            vocab: [
              { word: "loveliness", pronunciation: "लवलीनेस", hindiMeaning: "सुंदरता / मनमोहकता", englishMeaning: "beauty and grace" },
              { word: "nothingness", pronunciation: "नथिंगनेस", hindiMeaning: "शून्य / अस्तित्वहीनता", englishMeaning: "complete non-existence" },
            ],
          },
          {
            id: "tb-1-2",
            speaker: "STANZA I",
            isDialogue: false,
            english:
              "But will keep a bower quiet for us, and a sleep full of sweet dreams, and health, and quiet breathing.",
            hindi:
              "बल्कि वह हमारे लिए एक शांत कुंज (छायादार स्थान) बनाए रखती है, और मधुर सपनों से भरी नींद, अच्छा स्वास्थ्य तथा शांत साँसें प्रदान करती है।",
            vocab: [
              { word: "bower", pronunciation: "बाउर", hindiMeaning: "छायादार लता-कुंज", englishMeaning: "pleasant shady place under trees" },
            ],
          },
          {
            id: "tb-1-3",
            speaker: "STANZA II",
            isDialogue: false,
            english:
              "Therefore, on every morrow, are we wreathing a flowery band to bind us to the earth, spite of despondence and the gloom of darkened days.",
            hindi:
              "इसीलिए, हर नई सुबह हम धरती से खुद को जोड़े रखने के लिए फूलों की एक माला गूँथते हैं — सारी निराशा और अंधेरे उदास दिनों के बावजूद।",
            vocab: [
              { word: "morrow", pronunciation: "मॉरो", hindiMeaning: "आने वाला कल / अगली सुबह", englishMeaning: "the next day" },
              { word: "despondence", pronunciation: "डिस्पॉन्डेंस", hindiMeaning: "गहरी निराशा / हताशा", englishMeaning: "loss of hope" },
            ],
          },
        ],
      },
      {
        folioNumber: 2,
        folioLabel: "FOLIO III.2",
        sectionTitle: "An Endless Fountain of Immortal Drink",
        caption: "Sunlight, daffodils, and stories of noble souls",
        summaryHindi:
          "प्रकृति की सुंदर वस्तुएँ — सूरज, चाँद, पेड़, फूल, झरने और महान नायकों की गाथाएँ — स्वर्ग से बरसते अमृत के अनंत फव्वारे की तरह हैं।",
        lines: [
          {
            id: "tb-2-1",
            speaker: "STANZA III",
            isDialogue: false,
            english:
              "Such the sun, the moon, trees old and young, sprouting a shady boon for simple sheep; and such are daffodils with the green world they live in;",
            hindi:
              "ऐसा ही है सूर्य, चंद्रमा, पुराने और नए वृक्ष जो सीधी-सादी भेड़ों के लिए छाया का वरदान देते हैं; और ऐसे ही हैं डैफ़ोडिल के फूल अपनी हरी-भरी दुनिया के साथ;",
          },
          {
            id: "tb-2-2",
            speaker: "STANZA IV",
            isDialogue: false,
            english:
              "An endless fountain of immortal drink, pouring unto us from the heaven’s brink.",
            hindi:
              "अमर अमृत का एक अनंत फव्वारा, जो स्वर्ग के किनारे से निरंतर हम पर बरस रहा है।",
            vocab: [
              { word: "immortal", pronunciation: "इमॉर्टल", hindiMeaning: "अमर / कभी न मरने वाला", englishMeaning: "living forever" },
              { word: "brink", pronunciation: "ब्रिंक", hindiMeaning: "किनारा / छोर", englishMeaning: "edge" },
            ],
          },
        ],
      },
    ],
  },

  {
    id: "poem-4-roadside-stand",
    kind: "poetry",
    numberLabel: "POEM IV",
    roman: "IV",
    title: "A Roadside Stand",
    hindiTitle: "सड़क किनारे एक छोटी दुकान",
    author: "Robert Frost",
    year: "1936",
    setting: "A quiet country highway",
    paletteKey: "americana",
    imageKey: "roadside-stand",
    themeEnglish: "Empathy for struggling rural folk neglected by hurried, indifferent city wealth.",
    themeHindi: "शहर की भागती अमीरी द्वारा उपेक्षित, मेहनत करने वाले ग्रामीण लोगों के प्रति संवेदना।",
    summaryHindi:
      "रॉबर्ट फ़्रॉस्ट एक गरीब किसान की कहानी कहते हैं जिसने सड़क किनारे एक छोटी-सी दुकान सजाई है ताकि तेज़ रफ़्तार कार वाले शहर के लोग रुककर उसके फल या सब्ज़ियाँ खरीदें। पर लोग उसकी दुकान की ओर देखे बिना गुज़र जाते हैं या केवल रास्ता पूछते हैं। कवि शहर की चमक और गाँव की लाचारी के बीच गहरी करुणा जगाते हैं।",
    poeticDevicesOrKeyPoints: [
      "Personification: ‘A roadside stand that too pathetically pled’ (दुकान करुण भाव से गुहार लगा रही थी)।",
      "Transferred Epithet: ‘polished traffic’ (चमकती कारें — वास्तव में अमीर यात्री) और ‘selfish cars’।",
      "Oxymoron: ‘greedy good-doers’ और ‘beneficent beasts of prey’।",
    ],
    folios: [
      {
        folioNumber: 1,
        folioLabel: "FOLIO IV.1",
        sectionTitle: "A Quiet Plea by the Highway",
        caption: "A humble timber stand beside quiet pine trees and passing cars",
        summaryHindi:
          "किसान कोई भीख नहीं माँगता — वह बस इतना चाहता है कि उसकी मेहनत का थोड़ा-सा मोल मिले और कुछ शहरी धन उसके घर तक भी पहुँचे।",
        lines: [
          {
            id: "rs-1-1",
            speaker: "STANZA I",
            isDialogue: false,
            english:
              "At the edge of the road beside an old house, a humble stand silently pleads not for charity, but for a modest share of city money to ease rural hardship.",
            hindi:
              "एक पुराने घर के बगल में सड़क किनारे लगी एक छोटी-सी दुकान भीख के लिए नहीं, बल्कि ग्रामीण कठिनाइयों को थोड़ा आसान करने के लिए शहरी पैसे के एक छोटे हिस्से की शांत गुहार लगाती है।",
          },
          {
            id: "rs-1-2",
            speaker: "STANZA II",
            isDialogue: false,
            english:
              "Yet hurried cars speed straight past with polished indifference, rarely pausing except to turn around or ask for directions.",
            hindi:
              "परंतु तेज़ रफ़्तार चमचमाती गाड़ियाँ उदासीनता से सीधी गुज़र जाती हैं, और शायद ही कभी रुकती हैं — वह भी सिर्फ़ गाड़ी मोड़ने या रास्ता पूछने के लिए।",
          },
          {
            id: "rs-1-3",
            speaker: "STANZA III",
            isDialogue: false,
            english:
              "The poet aches for the quiet disappointment waiting behind the windowpane—a childish longing for the squeal of brakes that seldom comes.",
            hindi:
              "कवि खिड़की के पीछे प्रतीक्षा करती उस शांत निराशा के लिए दुखी होते हैं — किसी कार के ब्रेक लगने की आवाज़ की वह मासूम उम्मीद जो शायद ही कभी पूरी होती है।",
          },
        ],
      },
    ],
  },

  {
    id: "poem-5-aunt-jennifer",
    kind: "poetry",
    numberLabel: "POEM V",
    roman: "V",
    title: "Aunt Jennifer’s Tigers",
    hindiTitle: "आंटी जेनिफ़र के बाघ",
    author: "Adrienne Rich",
    year: "1951",
    setting: "A stitched tapestry frame",
    paletteKey: "wonderland",
    imageKey: "aunt-jennifer",
    themeEnglish: "The contrast between Aunt Jennifer’s burdened married life and the fearless freedom of her art.",
    themeHindi: "आंटी जेनिफ़र के दबे हुए वैवाहिक जीवन और उनकी कढ़ाई की कला में रची निडर आज़ादी के बीच का अंतर।",
    summaryHindi:
      "आंटी जेनिफ़र कपड़े पर चमकीले, निडर बाघों की कढ़ाई करती हैं जो बिना किसी डर के जंगल में घूमते हैं। इसके विपरीत, उनकी अपनी उँगलियाँ वैवाहिक जीवन के भारी बोझ (‘massive weight of Uncle’s wedding band’) के नीचे काँपती हैं। लेकिन जब वे इस दुनिया से चली जाएँगी, तब भी उनकी कला के वे बाघ सदैव गर्व और निर्भयता से उछलते रहेंगे।",
    poeticDevicesOrKeyPoints: [
      "Symbolism: बाघ (निडरता, आज़ादी और आत्मसम्मान का प्रतीक) और ‘wedding band’ (वैवाहिक बंधनों और ज़िम्मेदारियों का भारी बोझ)।",
      "Alliteration: ‘fingers fluttering’, ‘prancing, proud’।",
      "Art outlives its creator: कवयित्री दिखाती हैं कि इंसान चला जाता है पर उसकी कला और सपने जीवित रहते हैं।",
    ],
    folios: [
      {
        folioNumber: 1,
        folioLabel: "FOLIO V.1",
        sectionTitle: "Prancing Across the Screen",
        caption: "Fearless tigers embroidered across a warm linen tapestry",
        summaryHindi:
          "आंटी जेनिफ़र की काँपती उँगलियाँ हाथीदाँत की सुई खींचने में भी थक जाती हैं, फिर भी उनके बनाए बाघ सदैव निडर और स्वतंत्र बने रहते हैं।",
        lines: [
          {
            id: "aj-1-1",
            speaker: "STANZA I",
            isDialogue: false,
            english:
              "Across Aunt Jennifer’s woven screen, bright topaz tigers stride fearlessly through green forests—confident, sleek, and unafraid of the men beneath the tree.",
            hindi:
              "आंटी जेनिफ़र के बुने हुए परदे पर चमकीले पुखराज जैसे बाघ हरे जंगलों में निडर होकर चलते हैं — आत्मविश्वासी, शांत, और पेड़ के नीचे खड़े लोगों से बिल्कुल बेखौफ़।",
            vocab: [
              { word: "topaz", pronunciation: "टोपैज़", hindiMeaning: "पुखराज जैसा सुनहरा-चमकीला रंग", englishMeaning: "bright yellow-gold gem color" },
              { word: "prancing", pronunciation: "प्रैन्सिंग", hindiMeaning: "गर्व से उछलते-कूदते चलना", englishMeaning: "stepping proudly and energetically" },
            ],
          },
          {
            id: "aj-1-2",
            speaker: "STANZA II",
            isDialogue: false,
            english:
              "Yet her own hands tremble through the wool, weighed down by the heavy burden of her marriage ring and years of quiet restraint.",
            hindi:
              "परंतु ऊन में से सुई निकालते समय उनके अपने हाथ काँपते हैं, जो शादी की भारी अँगूठी और वर्षों की खामोश बंदिशों के बोझ से दबे हुए हैं।",
          },
          {
            id: "aj-1-3",
            speaker: "STANZA III",
            isDialogue: false,
            english:
              "Even long after Aunt Jennifer rests, the tigers she stitched will go on leaping across the cloth—proud, fearless, and forever free.",
            hindi:
              "आंटी जेनिफ़र के शांत हो जाने के बहुत बाद भी, उनके द्वारा काढ़े गए बाघ उस कपड़े पर सदैव उछलते रहेंगे — गर्व से भरे, निडर और हमेशा के लिए आज़ाद।",
          },
        ],
      },
    ],
  },
];
