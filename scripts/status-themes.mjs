// Scene templates for the status engine (scripts/status-engine.mjs): festival themes (automation/festivals.json `theme`)
// and the weekday "day status" Shorts of the morning slot. Every text is original; pictures are FLUX (no text in the
// image, the Hindi is drawn by story/status-overlays.mjs); music and voice are synthesized (render-story.mjs).
// A scene: prompt (English, no text), animate (gentle motion, 1-3 per theme; the Kaggle clip), motion (in|out|pan),
// big (Hindi blessing, max 26), line (max 48), tts (Devanagari, max ~70 so the hook fits in front), sub (Roman).
// Big themes have 6 scenes; each variant shows its own 3 (festivals.json `picks`, else DEFAULT_PICKS).
// Khatu Shyam ji is always the SHEESH only (owner, 6 Nov 2026): every prompt says so.
import { SHEESH_LOOK } from './shyam-darshan.mjs';

// Written from the owner's real darshan stills (scripts/shyam-darshan.mjs SHEESH_LOOK, 20 Nov 2026). In the rendered video a
// Shyam Baba darshan scene shows the real still itself (story/render-story.mjs); the prompt is the AI fallback.
const SHEESH = SHEESH_LOOK;
const VISHNU = 'Bhagwan Vishnu with four arms holding conch, chakra, mace and lotus, blue complexion, golden crown and yellow silk dhoti, serene face';
const SHIV = 'Bhagwan Shiv in calm meditation, blue-grey complexion, crescent moon and the Ganga in his matted hair, rudraksha malas, a trident beside him, serene closed eyes';
const GANESH = 'Shri Ganesh ji with an elephant head and one broken tusk, four arms, red and gold silk, a bowl of modak, his mouse vahan at his feet, gentle smiling eyes';

export const MANTRA = {
  shiv: ['ॐ नमः शिवाय', 'Shiv Panchakshar mantra (Shri Rudram, Krishna Yajurveda parampara)'],
  vishnu: ['ॐ नमो भगवते वासुदेवाय', 'Bhagwan Vishnu ka dwadashakshar mantra (Shrimad Bhagwat parampara)'],
  ganesh: ['ॐ गं गणपतये नमः', 'Ganesh beej mantra (Ganapati Atharvashirsha parampara)'],
  surya: ['ॐ सूर्याय नमः', 'Surya dev ka naam mantra (Surya Namaskar parampara)'],
  shani: ['ॐ शं शनैश्चराय नमः', 'Shani dev ka beej mantra (Navagraha puja parampara)'],
  lakshmi: ['ॐ श्रीं महालक्ष्म्यै नमः', 'Maa Lakshmi ka mantra (Lakshmi puja parampara)'],
  bhairav: ['ॐ कालभैरवाय नमः', 'Kaal Bhairav naam mantra (Kashi parampara)'],
  gita: ['कर्मण्येवाधिकारस्ते मा फलेषु कदाचन', 'Shrimad Bhagavad Gita, adhyay 2, shlok 47'],
  ram: ['श्री राम जय राम जय जय राम', 'Shri Ram jap (Samarth Ramdas parampara)'],
  saraswati: ['ॐ ऐं सरस्वत्यै नमः', 'Maa Saraswati ka beej mantra (Saraswati puja parampara)'],
};

// The forwardable greeting of the last 2-3 s (owner research 20 Nov 2026, ALGO-RESEARCH-2026-11.md: Instagram ranks
// SENDS per reach highest for non-followers; festival wishes are what families forward). `wish` = [small line, big
// line]; {name} = the variant's Hindi festival name. Default: "आपको और आपके परिवार को" / "<name> की शुभकामनाएं 🙏".
export const DEFAULT_WISH = ['आपको और आपके परिवार को', '{name} की शुभकामनाएं 🙏'];

const T = (o) => ({ playlist: 'Tyohar aur Vrat Kathayein', voice: 'hf_alpha', ...o });

/** Celebratory festival themes: their status titles start with "Happy" (status-engine happyOf; competitor decode
 *  20 Nov 2026: "Happy ..." 1.11x, BhaktiTube 3.75x inside the channel). Vrat days, Ekadashi, Pradosh, Sankashti,
 *  Amavasya, Purnima vrat, Kaal Bhairav, Sheetala, Pitru Paksha / Shraddh and the Khatu mela days never get "Happy";
 *  a festivals.json `happy` (true / false) overrides the theme. */
export const HAPPY_THEMES = ['gita', 'ramsita', 'tulsi', 'lohri', 'vaikuntha', 'ganeshjayanti', 'holika', 'basant', 'mahashivratri', 'holi', 'devdeepawali', 'sankranti', 'janmotsav', 'navvarsh'];

/** Festival themes (status-engine buildFamily). */
export const THEMES = {
  ekadashi: T({
    playlist: 'Vishnu ji aur Krishna ki Kathayein', deity: 'Bhagwan Vishnu / Khatu Shyam ji', mantra: 'vishnu',
    desc: 'Ekadashi par Bhagwan Shri Hari Vishnu ki pooja hoti hai, aur Khatu parampara mein Gyaras Baba Shyam ka din hai',
    hashtags: ['#Ekadashi', '#EkadashiStatus', '#JaiShreeHari', '#KhatuShyam', '#Gyaras'],
    tags: ['Ekadashi status', 'Ekadashi whatsapp status', 'एकादशी स्टेटस', 'एकादशी की शुभकामनाएं', 'Gyaras Khatu Shyam', 'ग्यारस', 'Jai Shree Hari', 'Vishnu ji status'],
    scenes: [
      { prompt: `Divine darshan of ${VISHNU}, standing on a pink lotus, a soft golden halo, tulsi leaves and lit clay diyas in the foreground, a decorated temple sanctum`, animate: 'a very slow gentle camera push-in, the face stays still and serene, diya flames flicker softly', deity: true, motion: 'in', hold: 6, big: 'जय श्री हरि', line: 'एकादशी की शुभकामनाएं', tts: 'भगवान श्री हरि की कृपा आप पर सदा बनी रहे।', sub: 'Bhagwan Shri Hari ki kripa aap par sada bani rahe.' },
      { prompt: `Darshan of ${SHEESH}, in a decorated sanctum glowing with diyas and fresh red roses, devotional evening light`, animate: 'the diya light gently pulses and a few rose petals drift in the foreground, the face stays still', deity: true, motion: 'out', hold: 6, big: 'हारे का सहारा', line: 'ग्यारस पर बाबा श्याम के दर्शन', tts: 'ग्यारस पर बाबा श्याम के दर्शन। हारे का सहारा, बाबा श्याम हमारा!', sub: 'Gyaras par Baba Shyam ke darshan. Haare ka sahara, Baba Shyam hamara!' },
      { prompt: 'A green tulsi plant in a decorated clay pot on a temple courtyard at dawn, lit diyas around it, yellow marigold flowers and a small brass kalash, calm golden light', motion: 'pan', hold: 6, big: 'ॐ नमो नारायणाय', mantra: 'ॐ नमो भगवते वासुदेवाय', tts: 'ॐ नमो भगवते वासुदेवाय।', sub: 'Om Namo Bhagavate Vasudevaya.' },
    ],
  }),
  gita: T({
    playlist: 'Vishnu ji aur Krishna ki Kathayein', deity: 'Shri Krishna', mantra: 'gita',
    desc: 'Margashirsha Shukla Ekadashi (Mokshada Ekadashi) ko Gita Jayanti manayi jati hai: parampara ke anusar isi din Kurukshetra mein Shri Krishna ne Arjun ko Gita ka updesh diya',
    hashtags: ['#GitaJayanti', '#MokshadaEkadashi', '#BhagavadGita', '#ShriKrishna', '#JaiShreeKrishna'],
    tags: ['Gita Jayanti status', 'Gita Jayanti 2026', 'Mokshada Ekadashi status', 'गीता जयंती', 'गीता जयंती स्टेटस', 'मोक्षदा एकादशी', 'Bhagavad Gita status', 'Krishna Arjun status'],
    scenes: [
      { prompt: 'Shri Krishna with a peacock feather in his crown and blue complexion, seated on the front of a golden chariot with white horses on the Kurukshetra battlefield at sunrise, Arjun kneeling with folded hands, divine golden light', animate: 'the horses toss their manes gently, the chariot flag flutters, golden light rays shimmer, the faces stay still', deity: true, motion: 'in', hold: 6, big: 'जय श्री कृष्ण', line: 'गीता जयंती की शुभकामनाएं', tts: 'गीता का ज्ञान हर दिन हमें सही राह दिखाए।', sub: 'Gita ka gyaan har din humein sahi raah dikhaye.' },
      { prompt: 'A close-up darshan of Shri Krishna with a peacock feather crown, blue complexion and a gentle smile, a soft golden halo, lotus flowers and a lit diya in the foreground', animate: 'a very slow push-in, the diya flame flickers and soft light glows around the halo, the face stays still', deity: true, motion: 'out', hold: 6, big: 'कर्म करो', line: 'फल की चिंता प्रभु पर छोड़ो', tts: 'कर्म करते रहो, फल की चिंता प्रभु पर छोड़ दो।', sub: 'Karm karte raho, phal ki chinta Prabhu par chhod do.' },
      { prompt: 'An old palm-leaf manuscript of the Bhagavad Gita on a carved wooden stand wrapped in red cloth, a lit brass diya, tulsi leaves and a peacock feather beside it, warm temple light', motion: 'pan', hold: 6, big: 'श्रीमद्भगवद्गीता', mantra: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन', tts: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।', sub: 'Karmanye vadhikaraste ma phaleshu kadachana.' },
    ],
  }),
  pradosh: T({
    playlist: 'Shiv ji ki Kathayein', deity: 'Shiv ji', mantra: 'shiv',
    desc: 'Pradosh vrat Trayodashi tithi ko sandhya ke samay Bhagwan Shiv aur Maa Parvati ki pooja ka vrat hai',
    hashtags: ['#PradoshVrat', '#Mahadev', '#HarHarMahadev', '#OmNamahShivaya', '#ShivJi'],
    tags: ['Pradosh Vrat status', 'Pradosh vrat whatsapp status', 'प्रदोष व्रत', 'प्रदोष व्रत स्टेटस', 'Mahadev status', 'महादेव स्टेटस', 'Har Har Mahadev', 'Om Namah Shivaya'],
    scenes: [
      { prompt: 'A black stone Shivling at dusk with a silver crescent, white flowers, bel leaves and a stream of milk being offered, brass diyas glowing around it, a temple courtyard in soft evening light', animate: 'the milk stream flows slowly, the diya flames flicker and soft incense smoke rises', deity: true, motion: 'in', hold: 6, big: 'हर हर महादेव', line: 'प्रदोष व्रत की शुभकामनाएं', tts: 'संध्या की इस बेला में भोलेनाथ सबकी झोली भरें।', sub: 'Sandhya ki is bela mein Bholenath sabki jholi bharein.' },
      { prompt: `${SHIV}, with Maa Parvati beside him on Mount Kailash at golden sunset, Nandi resting in front, peaceful snow peaks`, animate: 'the snow mist drifts slowly and the sunset light glows, the faces stay still', deity: true, motion: 'out', hold: 6, big: 'शिव-पार्वती', line: 'आपके परिवार पर कृपा करें', tts: 'शिव पार्वती की कृपा से घर में सुख शांति बनी रहे।', sub: 'Shiv Parvati ki kripa se ghar mein sukh shanti bani rahe.' },
      { prompt: 'A brass Nandi statue facing a Shiv temple sanctum at twilight, rows of lit clay diyas, bel leaves and a temple bell, devotional calm mood', motion: 'pan', hold: 6, big: 'ॐ नमः शिवाय', mantra: 'ॐ नमः शिवाय', tts: 'ॐ नमः शिवाय।', sub: 'Om Namah Shivaya.' },
    ],
  }),
  shivratri: T({
    playlist: 'Shiv ji ki Kathayein', deity: 'Shiv ji', mantra: 'shiv',
    desc: 'Har mahine Krishna Paksha ki Chaturdashi ko Masik Shivratri ka vrat aur Bhagwan Shiv ki raat ki pooja hoti hai',
    hashtags: ['#MasikShivratri', '#Shivratri', '#Mahadev', '#HarHarMahadev', '#OmNamahShivaya'],
    tags: ['Masik Shivratri status', 'Shivratri status', 'मासिक शिवरात्रि', 'शिवरात्रि स्टेटस', 'Mahadev status', 'महादेव', 'Bholenath status', 'Om Namah Shivaya'],
    scenes: [
      { prompt: `${SHIV}, seated on a tiger skin under a starry night sky on Mount Kailash, a soft blue glow, a crescent moon above`, animate: 'the stars twinkle softly and a gentle mist drifts, the face stays still and serene', deity: true, motion: 'in', hold: 6, big: 'जय भोलेनाथ', line: 'शिवरात्रि की शुभकामनाएं', tts: 'भोलेनाथ आपके हर संकट को हर लें।', sub: 'Bholenath aapke har sankat ko har lein.' },
      { prompt: 'A Shivling decorated with bel leaves, white dhatura flowers and rudraksha at night, many small diyas glowing around it, a quiet temple at midnight', animate: 'the diya flames flicker gently and incense smoke curls upward', deity: true, motion: 'out', hold: 6, big: 'हर हर महादेव', line: 'रात भर शिव का ध्यान', tts: 'आज की रात शिव का ध्यान, मन को शांति देता है।', sub: 'Aaj ki raat Shiv ka dhyaan, man ko shanti deta hai.' },
      { prompt: 'A temple trident with a small damru tied to it against a deep blue night sky with a crescent moon, a Shiv temple spire glowing with lamps below', motion: 'pan', hold: 6, big: 'ॐ नमः शिवाय', mantra: 'ॐ नमः शिवाय', tts: 'ॐ नमः शिवाय।', sub: 'Om Namah Shivaya.' },
    ],
  }),
  sankashti: T({
    playlist: 'Ganesh ji ki Kathayein', deity: 'Ganesh ji', mantra: 'ganesh',
    desc: 'Sankashti Chaturthi par Ganesh ji ka vrat rakha jata hai aur raat ko chandrama ko arghya dekar vrat khola jata hai',
    hashtags: ['#SankashtiChaturthi', '#GaneshJi', '#GanpatiBappaMorya', '#Sankashti', '#VighnaharGanesh'],
    tags: ['Sankashti Chaturthi status', 'Sankashti status', 'संकष्टी चतुर्थी', 'संकष्टी चतुर्थी स्टेटस', 'Ganesh ji status', 'गणेश जी स्टेटस', 'Ganpati Bappa Morya', 'Vighnaharta'],
    scenes: [
      { prompt: `Divine darshan of ${GANESH}, seated on a lotus throne in a temple decorated with red hibiscus and durva grass, warm golden light`, animate: 'a very slow camera push-in, diya flames flicker softly, the face stays still', deity: true, motion: 'in', hold: 6, big: 'गणपति बप्पा मोरया', line: 'संकष्टी चतुर्थी की शुभकामनाएं', tts: 'विघ्नहर्ता गणेश जी आपके हर विघ्न को दूर करें।', sub: 'Vighnaharta Ganesh ji aapke har vighn ko door karein.' },
      { prompt: 'A bright full moon rising over a quiet village rooftop at night, a brass lota of water and a lit diya on a small puja thali in the foreground, red hibiscus flowers', animate: 'the moon glows softly and thin clouds drift, the diya flame flickers', motion: 'out', hold: 6, big: 'चंद्र दर्शन', line: 'अर्घ्य देकर व्रत पूरा', tts: 'रात को चंद्रमा को अर्घ्य देकर व्रत पूरा होता है।', sub: 'Raat ko Chandrama ko arghya dekar vrat poora hota hai.' },
      { prompt: 'A silver plate of modak sweets with durva grass, red hibiscus flowers and a lit diya before a small Ganesh idol, festive warm home altar', motion: 'pan', hold: 6, big: 'ॐ गं गणपतये नमः', mantra: 'ॐ गं गणपतये नमः', tts: 'ॐ गं गणपतये नमः।', sub: 'Om Gam Ganapataye Namah.' },
    ],
  }),
  sakat: T({
    playlist: 'Ganesh ji ki Kathayein', deity: 'Ganesh ji / Sakat Mata', mantra: 'ganesh',
    desc: 'Magh Krishna Chaturthi ko Sakat Chauth (Lambodara Sankashti) par mataen santan ki lambi umr ke liye Ganesh ji ka vrat rakhti hain aur til-gud ka bhog lagta hai',
    hashtags: ['#SakatChauth', '#SankashtiChaturthi', '#GaneshJi', '#TilkutChauth', '#GanpatiBappaMorya'],
    tags: ['Sakat Chauth status', 'Sakat Chauth 2027', 'सकट चौथ', 'सकट चौथ स्टेटस', 'Tilkut Chauth', 'तिलकुट चौथ', 'Sankashti Chaturthi status', 'Ganesh ji status'],
    scenes: [
      { prompt: `Divine darshan of ${GANESH}, on a red throne decorated with marigolds, a plate of sesame and jaggery laddoos before him, warm winter evening light`, animate: 'a very slow push-in, diya flames flicker softly, the face stays still', deity: true, motion: 'in', hold: 6, big: 'जय गणेश देवा', line: 'सकट चौथ की शुभकामनाएं', tts: 'गणेश जी आपके बच्चों को लंबी उम्र और खुशियाँ दें।', sub: 'Ganesh ji aapke bachchon ko lambi umr aur khushiyan dein.' },
      { prompt: 'A mother in a red saree offering water to the rising full moon from a brass lota on a village rooftop at night, a puja thali with til laddoos and a diya beside her, back view, peaceful', animate: 'the moonlight glows softly, the water stream sparkles and the diya flame flickers', motion: 'out', hold: 6, big: 'चंद्र अर्घ्य', line: 'माँ का व्रत, संतान का सुख', tts: 'माँ का यह व्रत, संतान के सुख की कामना है।', sub: 'Maa ka yeh vrat, santaan ke sukh ki kaamna hai.' },
      { prompt: 'A brass plate of sesame and jaggery tilkut, til laddoos, durva grass and red flowers before a small Ganesh idol, a lit diya, cosy winter home altar', motion: 'pan', hold: 6, big: 'ॐ गं गणपतये नमः', mantra: 'ॐ गं गणपतये नमः', tts: 'ॐ गं गणपतये नमः।', sub: 'Om Gam Ganapataye Namah.' },
    ],
  }),
  amavasya: T({
    playlist: 'Tyohar aur Vrat Kathayein', deity: 'Pitru / Shiv ji', mantra: 'shiv',
    wish: ['आप और आपके परिवार पर', 'पितरों का आशीर्वाद बना रहे 🙏'],
    desc: 'Amavasya par snan, daan aur pitron ko yaad karne ki parampara hai; shaam ko deep jalaya jata hai',
    hashtags: ['#Amavasya', '#AmavasyaStatus', '#Pitru', '#HarHarMahadev', '#Daan'],
    tags: ['Amavasya status', 'Amavasya whatsapp status', 'अमावस्या', 'अमावस्या स्टेटस', 'Amavasya 2026', 'Pitru status', 'पितरों का आशीर्वाद', 'Snan daan'],
    scenes: [
      { prompt: 'A calm holy river at dawn with stone ghats, devotees offering water to the rising sun with folded hands seen from behind, marigold flowers floating on the water, soft mist', animate: 'the river ripples softly, mist drifts and the flowers float slowly', motion: 'in', hold: 6, big: 'अमावस्या स्नान', line: 'स्नान, दान और प्रार्थना का दिन', tts: 'आज स्नान, दान और प्रार्थना का दिन है।', sub: 'Aaj snan, daan aur prarthana ka din hai.' },
      { prompt: 'A single clay diya glowing under a huge old peepal tree at dusk, the tree trunk tied with red sacred thread, quiet village temple behind, peaceful twilight', animate: 'the diya flame flickers and the peepal leaves sway gently in the breeze', motion: 'out', hold: 6, big: 'पितरों को नमन', line: 'उनका आशीर्वाद सदा बना रहे', tts: 'अपने पितरों को नमन। उनका आशीर्वाद सदा बना रहे।', sub: 'Apne pitron ko naman. Unka ashirwad sada bana rahe.' },
      { prompt: `${SHIV}, on a moonless starry night with a calm blue glow, lamps glowing in a small temple below the mountain`, deity: true, motion: 'pan', hold: 6, big: 'ॐ नमः शिवाय', mantra: 'ॐ नमः शिवाय', tts: 'ॐ नमः शिवाय।', sub: 'Om Namah Shivaya.' },
    ],
  }),
  purnima: T({
    playlist: 'Vishnu ji aur Krishna ki Kathayein', deity: 'Bhagwan Vishnu / Satyanarayan', mantra: 'vishnu',
    desc: 'Purnima par snan, daan, Satyanarayan katha aur chandrama ko arghya dene ki parampara hai',
    hashtags: ['#Purnima', '#PurnimaStatus', '#Satyanarayan', '#JaiShreeHari', '#FullMoon'],
    tags: ['Purnima status', 'Purnima whatsapp status', 'पूर्णिमा', 'पूर्णिमा स्टेटस', 'Purnima 2026', 'Satyanarayan katha', 'सत्यनारायण', 'Jai Shree Hari'],
    scenes: [
      { prompt: 'A huge bright full moon rising over a calm holy river with stone ghats, rows of lit diyas on the steps and floating on the water, a temple spire, serene night', animate: 'the moonlight shimmers on the gently rippling water and the floating diyas drift slowly', motion: 'in', hold: 6, big: 'पूर्णिमा की शुभकामनाएं', line: 'चाँद सी रोशनी आपके घर आए', tts: 'पूर्णिमा का यह चाँद आपके घर में रोशनी और सुख लाए।', sub: 'Purnima ka yeh chaand aapke ghar mein roshni aur sukh laaye.' },
      { prompt: `Divine darshan of ${VISHNU} as Shri Satyanarayan, seated on a golden throne decorated with banana leaves and flowers, a puja kalash and panchamrit before him`, animate: 'a very slow push-in, the diya flames flicker and flower petals drift, the face stays still', deity: true, motion: 'out', hold: 6, big: 'जय श्री हरि', line: 'सत्यनारायण भगवान की जय', tts: 'सत्यनारायण भगवान की कृपा से हर काम शुभ हो।', sub: 'Satyanarayan Bhagwan ki kripa se har kaam shubh ho.' },
      { prompt: 'A brass puja thali with a lit diya, kumkum, rice, tulsi leaves and a lota of water under the full moon on a quiet courtyard, soft silver moonlight', motion: 'pan', hold: 6, big: 'ॐ नमो नारायणाय', mantra: 'ॐ नमो भगवते वासुदेवाय', tts: 'ॐ नमो भगवते वासुदेवाय।', sub: 'Om Namo Bhagavate Vasudevaya.' },
    ],
  }),
  shakambhari: T({
    playlist: 'Maa Durga aur Devi ki Kathayein', deity: 'Maa Shakambhari', mantra: null,
    desc: 'Paush Purnima ko Shakambhari Purnima bhi kehte hain: Maa Durga ke Shakambhari roop ki jayanti, jinhone akaal mein saag-sabzi aur phal se sansaar ka paalan kiya (manyata). Isi din se Magh snan shuru hota hai',
    hashtags: ['#PaushPurnima', '#ShakambhariPurnima', '#ShakambhariMata', '#JaiMataDi', '#MaghSnan'],
    tags: ['Paush Purnima status', 'Shakambhari Purnima status', 'पौष पूर्णिमा', 'शाकंभरी पूर्णिमा', 'Shakambhari Mata status', 'शाकंभरी माता', 'Jai Mata Di', 'Magh snan'],
    scenes: [
      { prompt: 'Divine darshan of Maa Shakambhari, a gentle Hindu goddess in a green and red saree with a golden crown, surrounded by fresh green vegetables, fruits and grains, seated on a lotus, a decorated temple sanctum, warm golden light', animate: 'a very slow push-in, diya flames flicker and green leaves sway gently, the face stays still', deity: true, motion: 'in', hold: 6, big: 'जय माँ शाकंभरी', line: 'शाकंभरी पूर्णिमा की शुभकामनाएं', tts: 'माँ शाकंभरी आपका घर अन्न और सुख से भर दें।', sub: 'Maa Shakambhari aapka ghar ann aur sukh se bhar dein.' },
      { prompt: 'A huge bright full moon over a calm holy river at the sangam with stone ghats, rows of lit diyas on the steps, a winter mist, serene night', animate: 'the moonlight shimmers on the rippling water and the mist drifts slowly', motion: 'out', hold: 6, big: 'पौष पूर्णिमा', line: 'आज से माघ स्नान आरंभ', tts: 'पौष पूर्णिमा से माघ स्नान का पावन समय शुरू होता है।', sub: 'Paush Purnima se Magh snan ka paavan samay shuru hota hai.' },
      { prompt: 'A temple in a green Aravalli valley at dawn decorated with marigold garlands and saffron flags, baskets of fresh vegetables and fruits offered on the steps, soft mist', motion: 'pan', hold: 6, big: 'जय माता दी', line: 'माँ की कृपा सदा बनी रहे', tts: 'जय माता दी! माँ की कृपा सदा बनी रहे।', sub: 'Jai Mata Di! Maa ki kripa sada bani rahe.' },
    ],
  }),
  bhairav: T({
    playlist: 'Shiv ji ki Kathayein', deity: 'Kaal Bhairav', mantra: 'bhairav',
    desc: 'Margashirsha Krishna Ashtami ko Kaal Bhairav Jayanti manayi jati hai; Kashi mein Kaal Bhairav ko nagar ka kotwal mana jata hai (manyata)',
    hashtags: ['#KaalBhairavJayanti', '#KaalBhairav', '#Kashi', '#HarHarMahadev', '#Bhairav'],
    tags: ['Kaal Bhairav Jayanti status', 'Kalbhairav Jayanti 2026', 'काल भैरव जयंती', 'काल भैरव स्टेटस', 'Kaal Bhairav status', 'Bhairav baba', 'भैरव बाबा', 'Kashi ke kotwal'],
    scenes: [
      { prompt: 'Divine darshan of Shri Kaal Bhairav, a powerful but benevolent Hindu deity with a dark complexion, a trident and a damru, a silver crown, a calm protective gaze, a black dog sitting beside him, an ancient Kashi temple sanctum with oil lamps', animate: 'a very slow push-in, the oil lamps flicker and incense smoke drifts, the face stays still', deity: true, motion: 'in', hold: 6, big: 'जय काल भैरव', line: 'काल भैरव जयंती की शुभकामनाएं', tts: 'काल भैरव बाबा आपकी और आपके परिवार की रक्षा करें।', sub: 'Kaal Bhairav Baba aapki aur aapke parivaar ki raksha karein.' },
      { prompt: 'The narrow lanes of old Varanasi at dusk leading to a small temple with a glowing orange flag, oil lamps on the steps, a black dog resting near the gate, devotional mood', animate: 'the flag flutters gently and the lamp flames flicker', motion: 'out', hold: 6, big: 'काशी के कोतवाल', line: 'भैरव बाबा की जय', tts: 'काशी के कोतवाल, भैरव बाबा की जय!', sub: 'Kashi ke kotwal, Bhairav Baba ki jai!' },
      { prompt: 'A mustard oil lamp, black sesame, red flowers and a coconut offered before a small Bhairav shrine with a trident at night, warm flickering light', motion: 'pan', hold: 6, big: 'ॐ कालभैरवाय नमः', mantra: 'ॐ कालभैरवाय नमः', tts: 'ॐ कालभैरवाय नमः।', sub: 'Om Kaalbhairavaya Namah.' },
    ],
  }),
  ramsita: T({
    playlist: 'Vishnu ji aur Krishna ki Kathayein', deity: 'Shri Ram / Maa Sita', mantra: 'ram',
    desc: 'Margashirsha Shukla Panchami ko Vivah Panchami manayi jati hai: parampara ke anusar isi din Janakpur mein Shri Ram aur Maa Sita ka vivah hua tha',
    hashtags: ['#VivahPanchami', '#SitaRam', '#RamSitaVivah', '#JaiShreeRam', '#Janakpur'],
    tags: ['Vivah Panchami status', 'Vivah Panchami 2026', 'विवाह पंचमी', 'विवाह पंचमी स्टेटस', 'Ram Sita vivah status', 'राम सीता विवाह', 'Sita Ram status', 'Jai Shree Ram'],
    scenes: [
      { prompt: 'Shri Ram and Maa Sita exchanging flower garlands at their divine wedding in a royal palace courtyard of Janakpur, Ram with blue complexion and a golden crown, Sita in a red bridal saree with gold jewellery, flower petals in the air, joyful golden light', animate: 'flower petals drift down slowly and the lamps glow softly, the faces stay still', deity: true, motion: 'in', hold: 6, big: 'सिया राम', line: 'विवाह पंचमी की शुभकामनाएं', tts: 'सीता राम जी का आशीर्वाद हर घर में प्रेम बनाए रखे।', sub: 'Sita Ram ji ka ashirwad har ghar mein prem banaye rakhe.' },
      { prompt: 'A grand decorated wedding mandap with marigold and rose garlands, a sacred fire altar with a soft glow, brass kalash, banana trees at the corners, royal Janakpur palace at dusk', animate: 'the garlands sway gently, petals drift and lamp lights twinkle', motion: 'out', hold: 6, big: 'जनकपुर में उत्सव', line: 'राम-सीता का पावन विवाह', tts: 'जनकपुर में आज भी यह पावन विवाह धूम से मनाया जाता है।', sub: 'Janakpur mein aaj bhi yeh paavan vivah dhoom se manaya jata hai.' },
      { prompt: 'Close-up darshan of Shri Ram and Maa Sita seated together on a golden throne, gentle smiles, a soft golden halo, lotus flowers and lit diyas in front', deity: true, motion: 'pan', hold: 6, big: 'जय सिया राम', mantra: 'श्री राम जय राम जय जय राम', tts: 'श्री राम जय राम जय जय राम।', sub: 'Shri Ram Jai Ram Jai Jai Ram.' },
    ],
  }),
  tulsi: T({
    playlist: 'Tyohar aur Vrat Kathayein', deity: 'Tulsi Mata / Shaligram ji', mantra: 'vishnu',
    desc: 'Kartik Shukla Dwadashi ko Tulsi Vivah hota hai: Tulsi Mata ka vivah Shaligram ji (Bhagwan Vishnu) se karaya jata hai',
    hashtags: ['#TulsiVivah', '#TulsiVivah2026', '#TulsiMata', '#Shaligram', '#DevUthaniEkadashi'],
    tags: ['Tulsi Vivah status', 'Tulsi Vivah 2026', 'तुलसी विवाह', 'तुलसी विवाह स्टेटस', 'Tulsi Shaligram vivah', 'तुलसी माता', 'Tulsi vivah whatsapp status', 'Shaligram'],
    scenes: [
      { prompt: 'A green tulsi plant dressed as a bride with a red chunari and marigold garlands in a decorated clay pot, a small black Shaligram stone on a silver throne beside it, a sugarcane mandap, many lit diyas, festive evening', animate: 'the diya flames flicker and the marigold garlands sway gently', deity: true, motion: 'in', hold: 6, big: 'तुलसी विवाह', line: 'तुलसी माता की जय', tts: 'तुलसी माता और शालिग्राम जी आपके घर में मंगल करें।', sub: 'Tulsi Mata aur Shaligram ji aapke ghar mein mangal karein.' },
      { prompt: 'A home courtyard decorated for Tulsi Vivah at dusk, a rangoli of flowers, rows of lit clay diyas, sugarcane sticks tied as a canopy, women in festive saris doing aarti seen from behind', animate: 'the aarti flame moves slowly in a circle and the diyas flicker', motion: 'out', hold: 6, big: 'मंगल उत्सव', line: 'घर-घर में शुभ विवाह', tts: 'आज घर घर में तुलसी विवाह का मंगल उत्सव है।', sub: 'Aaj ghar ghar mein Tulsi Vivah ka mangal utsav hai.' },
      { prompt: `Divine darshan of ${VISHNU}, waking from yoga nidra on the coiled Sheshnag in the ocean of milk, Maa Lakshmi beside him, a tulsi plant in front, soft golden dawn`, deity: true, motion: 'pan', hold: 6, big: 'ॐ नमो नारायणाय', mantra: 'ॐ नमो भगवते वासुदेवाय', tts: 'ॐ नमो भगवते वासुदेवाय।', sub: 'Om Namo Bhagavate Vasudevaya.' },
    ],
  }),
  lohri: T({
    playlist: 'Tyohar aur Vrat Kathayein', deity: 'Lohri (Agni / fasal ka parv)', mantra: null, voice: 'hm_omega',
    desc: 'Lohri Makar Sankranti se ek din pehle manayi jati hai: nayi fasal ki khushi, aag ke charon or parikrama aur til, gud, rewri, moongfali',
    hashtags: ['#Lohri', '#HappyLohri', '#Lohri2027', '#LohriStatus', '#Punjab'],
    tags: ['Lohri status', 'Happy Lohri status', 'Lohri 2027', 'लोहड़ी', 'लोहड़ी स्टेटस', 'हैप्पी लोहड़ी', 'Lohri whatsapp status', 'Lohri di lakh lakh vadhaiyan'],
    scenes: [
      { prompt: 'A big festive bonfire at night in a Punjabi village courtyard, a happy family in colourful winter clothes and phulkari dupattas standing around it seen from behind, sparks rising into the starry sky', animate: 'the bonfire flames dance and sparks rise slowly into the night sky', motion: 'in', hold: 6, big: 'लोहड़ी की बधाई', line: 'लख-लख बधाइयां', tts: 'लोहड़ी की लख लख बधाइयां! नई फसल की खुशियाँ आपके घर आएं।', sub: 'Lohri di lakh lakh vadhaiyan! Nayi fasal ki khushiyan aapke ghar aayein.' },
      { prompt: 'Close-up of hands offering sesame seeds, peanuts, popcorn and rewri sweets into a glowing bonfire at night, warm orange light, festive winter mood', animate: 'the flames flicker and the seeds fall slowly into the fire, sparks drift up', motion: 'out', hold: 6, big: 'तिल, गुड़, रेवड़ी', line: 'मीठी-मीठी लोहड़ी', tts: 'तिल, गुड़ और रेवड़ी की मिठास, सदा बनी रहे।', sub: 'Til, gud aur rewri ki mithaas, sada bani rahe.' },
      { prompt: 'Golden wheat and mustard fields of Punjab at sunset in winter, a small village with lit lamps on rooftops, a festive bonfire glowing in the distance, peaceful', motion: 'pan', hold: 6, big: 'हैप्पी लोहड़ी', line: 'खेत-खलिहान खुशहाल रहें', tts: 'खेत खलिहान खुशहाल रहें, और घर में बरकत हो।', sub: 'Khet khalihaan khushhaal rahein, aur ghar mein barkat ho.' },
    ],
  }),
  chhath: T({
    deity: 'Chhathi Maiya / Surya dev', mantra: null,
    desc: 'Chhath Puja mein Chhathi Maiya aur Surya dev ki pooja hoti hai',
    hashtags: ['#ChhathPuja', '#ChhathiMaiya', '#SuryaDev', '#Chhath2026'],
    tags: ['Chhath Puja status', 'Chhath Puja 2026', 'छठ पूजा', 'छठ पूजा स्टेटस', 'Chhathi Maiya', 'छठी मैया', 'Surya dev arghya', 'Chhath whatsapp status'],
    scenes: [
      { prompt: 'Sunrise over a calm river ghat, bamboo soop baskets with fruits, sugarcane and thekua on the steps, lit diyas floating on the water, golden sun on the horizon', animate: 'the water ripples softly and the diyas float slowly, the sun glows', motion: 'in', hold: 6, big: 'छठ पूजा', line: 'छठी मैया की जय', tts: 'छठी मैया और सूर्य देव की कृपा आप पर बनी रहे।', sub: 'Chhathi Maiya aur Surya dev ki kripa aap par bani rahe.' },
      { prompt: 'Women in yellow and orange saris standing in a river at sunset offering arghya to the setting sun with bamboo baskets of fruits, seen from behind, golden reflections', animate: 'the water ripples and the golden sunlight shimmers', motion: 'out', hold: 6, big: 'सूर्य को अर्घ्य', line: 'आस्था का महापर्व', tts: 'आस्था के इस महापर्व पर सबके घर खुशियाँ आएं।', sub: 'Aastha ke is mahaparv par sabke ghar khushiyan aayein.' },
      { prompt: 'Rows of lit clay diyas and sugarcane stalks on a decorated river ghat at dusk, bamboo baskets with fruits and thekua, peaceful devotional mood', motion: 'pan', hold: 6, big: 'जय छठी मैया', line: 'सबके घर सुख-समृद्धि', tts: 'जय छठी मैया!', sub: 'Jai Chhathi Maiya!' },
    ],
  }),
  // Gopashtami (Kartik Shukla Ashtami; owner, 16 Nov 2026: "Kal Gopashtami hai uske liye taiyar ho"). Krishna is always
  // blue-skinned with the peacock-feather crown and yellow pitambar, Balram fair-skinned in blue; the cows are decorated
  // for gau puja (tilak, garland). The date story (first day of go-charan) is parampara/manyata, said so in desc and tts.
  gopashtami: T({
    playlist: 'Vishnu ji aur Krishna ki Kathayein', deity: 'Shri Krishna (Gopal) / Gau Mata', mantra: null,
    desc: 'Kartik Shukla Ashtami ko Gopashtami manayi jati hai: parampara ke anusar isi din Bal Krishna aur Balram ji ne pehli baar gauon ko charana shuru kiya (Shrimad Bhagavat mein Vrindavan ki go-charan leela). Is din gau mata ki pooja, tilak, mala aur gud-roti se seva ki jati hai',
    hashtags: ['#Gopashtami', '#Gopashtami2026', '#GauMata', '#JaiShreeKrishna', '#Gopal'],
    tags: ['Gopashtami 2026', 'गोपाष्टमी', 'गोपाष्टमी की शुभकामनाएं', 'Happy Gopashtami', 'Gau Mata status', 'गौ माता', 'Gopal Krishna status', 'गौ पूजा', 'Jai Shree Krishna', 'Gau puja'],
    scenes: [
      { prompt: 'Little blue-skinned Bal Krishna with a peacock-feather crown, a yellow silk pitambar and a flute tucked in his waist sash, lovingly resting his hand on the forehead of a white cow decorated with a red kumkum tilak, a marigold garland and a small brass bell, her calf beside her, a green Braj pasture by the Yamuna at sunrise, soft golden light', animate: 'a very slow gentle camera push-in, the marigold garland and the grass sway softly in the breeze, the golden sunrise light glows, Krishna and the faces stay still', deity: true, motion: 'in', hold: 6, big: 'जय श्री गोपाल', line: 'गोपाष्टमी की शुभकामनाएं', tts: 'गौ माता और गोपाल जी की कृपा आपके घर पर सदा बनी रहे।', sub: 'Gau Mata aur Gopal ji ki kripa aapke ghar par sada bani rahe.' },
      { prompt: 'Young Bal Krishna, blue-skinned with a peacock-feather crown and a yellow dhoti, holding a flute, and his elder brother Balram ji, fair-skinned in blue garments holding a small wooden staff, walking with a herd of white and brown cows on the green pastures of Vrindavan at sunrise, kadamb trees and the Yamuna river behind, seen from a gentle distance', deity: true, motion: 'pan', hold: 6, big: 'कान्हा बने गोपाल', line: 'कान्हा-बलराम की गौ-चारण लीला', tts: 'मान्यता है, इसी दिन कान्हा और बलराम जी ने पहली बार गौएं चराईं।', sub: 'Manyata hai, isi din Kanha aur Balram ji ne pehli baar gauein charayin.' },
      { prompt: 'A white cow and her calf decorated for Gopashtami puja in a village courtyard at sunrise: a red kumkum tilak on the forehead, a marigold garland, a colourful embroidered cloth on her back, a brass puja thali with a lit diya, jaggery, green grass and a roti offered before her, a devotee in a red saree seen from behind with folded hands, warm golden light', animate: 'the diya flame flickers softly and the marigold garland sways gently, the cow and the calf stay calm and still', motion: 'out', hold: 6, big: 'गौ माता की जय', line: 'गौ सेवा ही गोपाल की सेवा', tts: 'गौ माता की जय! जय श्री कृष्ण।', sub: 'Gau Mata ki jai! Jai Shree Krishna.' },
    ],
  }),
  // Akshaya (Amla) Navami, Kartik Shukla Navami (feed audit 17 Nov 2026: every searchable festival gets a status Short;
  // search brought 95% of Gopashtami's views). Amla-tree puja for Bhagwan Vishnu and akshaya punya of daan are the common
  // parampara; the "Satyug began on this day" belief is a manyata, so it is not stated as fact.
  akshayanavami: T({
    playlist: 'Vishnu ji aur Krishna ki Kathayein', deity: 'Bhagwan Vishnu (Amla vriksh puja)', mantra: 'vishnu',
    desc: 'Kartik Shukla Navami ko Akshaya Navami (Amla Navami) manayi jati hai: parampara ke anusar is din aanwle ke vriksh ki pooja hoti hai, jismein Bhagwan Vishnu ka vaas mana jata hai, aur is din kiya gaya daan-punya akshaya (kabhi kam na hone wala) mana jata hai',
    hashtags: ['#AkshayaNavami', '#AmlaNavami', '#AkshayaNavami2026', '#JaiShreeHari', '#KartikMaas'],
    tags: ['Amla Navami status', 'आंवला नवमी', 'आंवला नवमी स्टेटस', 'Akshaya Navami 2026', 'अक्षय नवमी 2026', 'Amla Navami 2026', 'Amla vriksh puja', 'Jai Shree Hari'],
    scenes: [
      { prompt: 'A large green amla (Indian gooseberry) tree with round green fruits in a village courtyard at sunrise, a red sacred thread tied around its trunk, a brass puja thali with a lit diya, kumkum, rice and amla fruits at its roots, marigold flowers, soft golden light', animate: 'a very slow gentle push-in, the leaves sway softly in the breeze and the diya flame flickers', motion: 'in', hold: 6, big: 'आंवला नवमी की शुभकामनाएं', line: 'आंवले की पूजा, श्री हरि का आशीर्वाद', tts: 'आंवले के वृक्ष की पूजा से घर में सुख और समृद्धि आए।', sub: 'Aanwle ke vriksh ki pooja se ghar mein sukh aur samriddhi aaye.' },
      { prompt: `Divine darshan of ${VISHNU}, standing in soft golden light beneath the branches of a green amla tree laden with round fruits, Maa Lakshmi beside him, lotus flowers at their feet, a peaceful heavenly glow`, deity: true, motion: 'pan', hold: 6, big: 'जय श्री हरि', line: 'आंवले में श्री हरि का वास', tts: 'मान्यता है, आंवले के वृक्ष में श्री हरि का वास होता है।', sub: 'Manyata hai, aanwle ke vriksh mein Shri Hari ka vaas hota hai.' },
      { prompt: 'Women in festive red and yellow saris seen from behind walking around a big amla tree with a red sacred thread, offering water from brass lotas, a family sitting for a meal under the tree, diyas and marigold garlands, warm morning light', animate: 'the water pours slowly from the brass lota and the leaves sway gently, the people stay calm', motion: 'out', hold: 6, big: 'अक्षय पुण्य', line: 'दान-पुण्य कभी कम न हो', tts: 'ॐ नमो भगवते वासुदेवाय।', sub: 'Om Namo Bhagavate Vasudevaya.', mantra: 'ॐ नमो भगवते वासुदेवाय' },
    ],
  }),
  // Vaikuntha Chaturdashi, Kartik Shukla Chaturdashi: the day of Hari and Har. The katha of Bhagwan Vishnu offering a
  // thousand lotuses to Shiv ji in Kashi (and his lotus-eye for the missing one) is told as katha / manyata; the Ujjain
  // "Hari-Har milan" procession and Vishnu puja at night, Shiv puja at dawn are the common parampara.
  vaikuntha: T({
    playlist: 'Shiv ji ki Kathayein', deity: 'Bhagwan Vishnu aur Bhagwan Shiv (Hari-Har)', mantra: 'vishnu',
    desc: 'Kartik Shukla Chaturdashi ko Vaikuntha Chaturdashi manayi jati hai: yeh Hari (Bhagwan Vishnu) aur Har (Bhagwan Shiv) dono ki pooja ka din hai; katha ke anusar Bhagwan Vishnu ne Kashi mein Shiv ji ko hazaar kamal arpit kiye, aur Ujjain mein is din Hari-Har milan ki parampara hai',
    hashtags: ['#VaikunthaChaturdashi', '#BaikunthChaturdashi', '#HariHar', '#HarHarMahadev', '#JaiShreeHari'],
    tags: ['Vaikuntha Chaturdashi 2026', 'वैकुंठ चतुर्दशी 2026', 'Baikunth Chaturdashi status', 'बैकुंठ चतुर्दशी स्टेटस', 'Hari Har milan', 'हरि हर मिलन', 'Har Har Mahadev', 'Jai Shree Hari'],
    scenes: [
      { prompt: `Divine darshan of ${VISHNU}, and ${SHIV}, standing side by side in a heavenly golden sky above clouds, a soft halo behind both, lotus flowers and bel leaves floating around them, serene and peaceful`, animate: 'a very slow gentle push-in, the clouds drift and the halo glows softly, the faces stay still', deity: true, motion: 'in', hold: 6, big: 'हरि हर मिलन', line: 'वैकुंठ चतुर्दशी की शुभकामनाएं', tts: 'हरि और हर की कृपा आप पर सदा बनी रहे।', sub: 'Hari aur Har ki kripa aap par sada bani rahe.' },
      { prompt: 'A stone Shivling in an ancient Kashi temple sanctum covered with fresh pink and white lotus flowers, a brass lamp and bel leaves, a tulsi leaf offering on a silver plate, soft lamp light, devotional night', animate: 'the lamp flame flickers softly and a few lotus petals move gently', deity: true, motion: 'out', hold: 6, big: 'हज़ार कमल', line: 'श्री हरि ने महादेव को अर्पित किए', tts: 'कथा है, श्री हरि ने काशी में महादेव को हज़ार कमल अर्पित किए।', sub: 'Katha hai, Shri Hari ne Kashi mein Mahadev ko hazaar kamal arpit kiye.' },
      { prompt: 'The ghats of Varanasi at night with rows of lit clay diyas on the stone steps, the river Ganga reflecting the lights, temple spires against a starry sky, peaceful festive night', motion: 'pan', hold: 6, big: 'जय श्री हरि', line: 'हर हर महादेव', tts: 'ॐ नमो भगवते वासुदेवाय।', sub: 'Om Namo Bhagavate Vasudevaya.', mantra: 'ॐ नमो भगवते वासुदेवाय' },
    ],
  }),
  // ---- Feb-Mar 2027 (festivals.json, verified 20 Nov 2026 on Drik Panchang + Prokerala) ----
  // Ganesh Jayanti, Magh Shukla Chaturthi (Drik 10 Feb 2027): Ganesh ji's birth anniversary in the Magh parampara
  // (Tilkund Chaturthi in Maharashtra); til-gud bhog is the common custom.
  ganeshjayanti: T({
    playlist: 'Ganesh ji ki Kathayein', deity: 'Ganesh ji', mantra: 'ganesh',
    desc: 'Magh Shukla Chaturthi ko Ganesh Jayanti manayi jati hai: parampara ke anusar is din Ganesh ji ki janm-tithi ki pooja hoti hai aur til-gud ke laddoo ka bhog lagta hai',
    hashtags: ['#GaneshJayanti', '#GaneshJi', '#GanpatiBappaMorya', '#Vighnaharta'],
    tags: ['Ganesh Jayanti status', 'Ganesh Jayanti 2027', 'गणेश जयंती', 'गणेश जयंती स्टेटस', 'Maghi Ganesh Jayanti', 'Ganpati Bappa Morya', 'गणपति बप्पा मोरया', 'Ganesh ji status'],
    scenes: [
      { prompt: `Divine darshan of ${GANESH}, seated on a golden throne decorated with red hibiscus, durva grass and marigold garlands, a plate of sesame and jaggery laddoos before him, warm festive temple light`, animate: 'a very slow push-in, diya flames flicker softly and flower petals drift, the face stays still', deity: true, motion: 'in', hold: 6, big: 'गणपति बप्पा मोरया', line: 'गणेश जयंती की शुभकामनाएं', tts: 'विघ्नहर्ता गणेश जी आपके घर सुख और समृद्धि लाएं।', sub: 'Vighnaharta Ganesh ji aapke ghar sukh aur samriddhi laayein.' },
      { prompt: 'A brass plate of sesame and jaggery laddoos, modak, durva grass and red hibiscus flowers on a red cloth before a small decorated Ganesh shrine at a home altar, a lit diya, soft winter morning light', animate: 'the diya flame flickers and a few petals settle gently', motion: 'out', hold: 6, big: 'तिल-गुड़ का भोग', line: 'प्रथम पूज्य गणेश जी', tts: 'तिल गुड़ का भोग, और प्रथम पूज्य गणेश जी का आशीर्वाद।', sub: 'Til gud ka bhog, aur pratham poojya Ganesh ji ka ashirwad.' },
      { prompt: 'A small old stone Ganesh temple decorated with marigold garlands and saffron flags at sunrise, a brass bell at the gate, a mouse figure on the steps, peaceful village morning', motion: 'pan', hold: 6, big: 'ॐ गं गणपतये नमः', mantra: 'ॐ गं गणपतये नमः', tts: 'ॐ गं गणपतये नमः।', sub: 'Om Gam Ganapataye Namah.' },
    ],
  }),
  // Holika Dahan, Phalgun Purnima evening (Drik 21 Mar 2027). The katha is Bhakt Prahlad's bhakti and Bhagwan Narasimha's
  // protection: the picture shows the pyre and Prahlad safe, never a person in the fire.
  holika: T({
    playlist: 'Vishnu ji aur Krishna ki Kathayein', deity: 'Bhagwan Narasimha / Bhakt Prahlad', mantra: 'vishnu',
    desc: 'Phalgun Purnima ki shaam Holika Dahan hota hai: katha ke anusar Bhagwan Vishnu ne apne bhakt Prahlad ki raksha ki; yeh buraai par achchhai ki jeet aur bhakti ka parv hai',
    hashtags: ['#HolikaDahan', '#Holi', '#BhaktPrahlad', '#JaiShreeHari'],
    tags: ['Holika Dahan status', 'Holika Dahan 2027', 'होलिका दहन', 'होलिका दहन स्टेटस', 'Holi status', 'Bhakt Prahlad', 'भक्त प्रह्लाद', 'Holika puja'],
    scenes: [
      { prompt: 'Divine darshan of Bhagwan Narasimha with a calm, protective lion face, a golden mane and a jewelled crown, gently blessing the young boy devotee Prahlad who sits with folded hands and a peaceful smile, a warm golden glow around them, night sky', animate: 'a very slow push-in, the golden glow pulses softly, the faces stay still', deity: true, motion: 'in', hold: 6, big: 'बुराई पर अच्छाई की जीत', line: 'होलिका दहन की शुभकामनाएं', tts: 'भक्त प्रह्लाद की तरह, सच्ची भक्ति की सदा जीत हो।', sub: 'Bhakt Prahlad ki tarah, sachchi bhakti ki sada jeet ho.' },
      { prompt: 'A tall traditional Holika pyre of wood and dried cow-dung cakes tied with a red and white sacred thread in a village square at night, glowing flames and sparks rising, families seen from behind walking around it with brass lotas of water', animate: 'the flames rise and sparks drift upward slowly, the people stay calm', motion: 'out', hold: 6, big: 'होली की अग्नि', line: 'मन की हर बुराई जल जाए', tts: 'होली की अग्नि में मन की हर बुराई जल जाए।', sub: 'Holi ki agni mein man ki har buraai jal jaaye.' },
      { prompt: 'A brass puja thali with roli, rice, a coconut, raw cotton thread, green wheat ears, gulal and a lit diya on a red cloth, ready for Holika puja, warm night light', motion: 'pan', hold: 6, big: 'होलिका पूजा', line: 'कच्चा सूत, नारियल और गेहूं की बालियां', tts: 'ॐ नमो भगवते वासुदेवाय।', sub: 'Om Namo Bhagavate Vasudevaya.', mantra: 'ॐ नमो भगवते वासुदेवाय' },
    ],
  }),
  // Sheetala Ashtami / Basoda, Chaitra Krishna Ashtami (Drik + Prokerala 30 Mar 2027): big in Rajasthan; food cooked the
  // day before is offered cold to Maa Sheetala (donkey vahan, broom, kalash, neem: the common iconography).
  sheetala: T({
    playlist: 'Maa Durga aur Devi ki Kathayein', deity: 'Maa Sheetala', mantra: null,
    desc: 'Chaitra Krishna Ashtami ko Sheetala Ashtami (Basoda) manayi jati hai: parampara ke anusar ek din pehle bana thanda bhojan Maa Sheetala ko bhog lagaya jata hai aur parivaar ke aarogya ki kaamna ki jati hai',
    hashtags: ['#SheetalaAshtami', '#Basoda', '#SheetalaMata', '#JaiMataDi'],
    tags: ['Sheetala Ashtami status', 'Sheetala Ashtami 2027', 'शीतला अष्टमी', 'शीतला अष्टमी स्टेटस', 'Basoda status', 'बसोड़ा', 'Sheetala Mata', 'शीतला माता'],
    scenes: [
      { prompt: 'Divine darshan of Maa Sheetala, a calm and gentle Hindu goddess with a kind face, a red saree and a silver crown, seated on a donkey, holding a small broom and a kalash of cool water, fresh neem leaves around her, a small Rajasthan village temple in soft morning light', animate: 'a very slow push-in, the neem leaves sway gently and the light glows softly, the face stays still', deity: true, motion: 'in', hold: 6, big: 'जय शीतला माता', line: 'शीतला अष्टमी की शुभकामनाएं', tts: 'शीतला माता आपके परिवार को आरोग्य और सुख दें।', sub: 'Sheetala Mata aapke parivaar ko aarogya aur sukh dein.' },
      { prompt: 'A brass thali of basoda food made the day before, puris, sweet rice, curd, bajra roti and kanji in small clay pots, neem leaves and red flowers on a cloth at a home altar, cool morning light', animate: 'soft morning light moves slowly across the thali and the neem leaves stir gently', motion: 'out', hold: 6, big: 'बसोड़ा', line: 'ठंडे भोजन का भोग', tts: 'एक दिन पहले बने ठंडे भोजन का माँ को भोग।', sub: 'Ek din pehle bane thande bhojan ka Maa ko bhog.' },
      { prompt: 'Women in colourful Rajasthani lehariya odhnis seen from behind walking at dawn to a small Sheetala Mata temple under a big neem tree, carrying covered brass thalis, a quiet village lane', motion: 'pan', hold: 6, big: 'माँ की कृपा', line: 'घर में सदा आरोग्य रहे', tts: 'जय शीतला माता! घर में सदा आरोग्य रहे।', sub: 'Jai Sheetala Mata! Ghar mein sada aarogya rahe.' },
    ],
  }),
  // ---- big festivals (6 scenes; each variant shows 3 of them) ----
  // Basant (Vasant) Panchami, Magh Shukla Panchami (Drik + Prokerala 11 Feb 2027): Saraswati puja, yellow colours, spring.
  basant: T({
    playlist: 'Maa Durga aur Devi ki Kathayein', deity: 'Maa Saraswati', mantra: 'saraswati', big: true,
    desc: 'Magh Shukla Panchami ko Basant Panchami manayi jati hai: Maa Saraswati ki pooja, peele vastra aur peele phoolon ke saath basant ritu ka swagat; parampara ke anusar is din vidya aarambh shubh mana jata hai',
    hashtags: ['#BasantPanchami', '#VasantPanchami', '#MaaSaraswati', '#SaraswatiPuja', '#JaiMaaSaraswati'],
    tags: ['Basant Panchami status', 'Basant Panchami 2027', 'Vasant Panchami status', 'बसंत पंचमी', 'बसंत पंचमी स्टेटस', 'सरस्वती पूजा', 'Saraswati Puja status', 'Maa Saraswati status', 'वसंत पंचमी', 'Happy Basant Panchami'],
    scenes: [
      { prompt: 'Divine darshan of Maa Saraswati, a serene Hindu goddess with a gentle smiling face, a white saree and a golden crown, playing the veena while seated on a white lotus beside a calm river, a white swan near her, yellow mustard flowers around, soft spring morning light', animate: 'a very slow push-in, the river ripples and mustard flowers sway gently, the face stays still', deity: true, motion: 'in', hold: 6, big: 'जय माँ सरस्वती', line: 'बसंत पंचमी की शुभकामनाएं', tts: 'माँ सरस्वती आपको विद्या, बुद्धि और सफलता दें।', sub: 'Maa Saraswati aapko vidya, buddhi aur safalta dein.' },
      { prompt: 'Endless fields of bright yellow mustard flowers at sunrise in a north Indian village, a small temple with a saffron flag, butterflies, a clear spring sky', animate: 'the mustard flowers sway in the breeze and butterflies flutter slowly', motion: 'out', hold: 6, big: 'बसंत ऋतु', line: 'पीले फूलों से सजी धरती', tts: 'बसंत आया, धरती पीले फूलों से सज गई।', sub: 'Basant aaya, dharti peele phoolon se saj gayi.' },
      { prompt: 'A home altar for Maa Saraswati with yellow flowers, a veena, books, a pen and an ink pot, a bowl of yellow sweet rice and a lit brass diya on a yellow cloth, warm morning light', motion: 'pan', hold: 6, big: 'विद्या का वरदान', line: 'किताब और कलम की पूजा', tts: 'आज किताब और कलम की पूजा, विद्या का वरदान।', sub: 'Aaj kitaab aur kalam ki pooja, vidya ka vardaan.' },
      { prompt: 'Close darshan of Maa Saraswati with a calm gentle face, a white saree and a golden crown, holding a book and a rosary, a soft white halo behind her, a peacock beside her, white lotus flowers, serene light', animate: 'a very slow push-in, the halo glows softly and lotus petals drift, the face stays still', deity: true, motion: 'in', hold: 6, big: 'वीणा वादिनी', line: 'माँ शारदे की कृपा', tts: 'वीणा वादिनी माँ शारदे, सबके मन में ज्ञान का दीप जलाएं।', sub: 'Veena vadini Maa Sharde, sabke man mein gyaan ka deep jalayein.' },
      { prompt: 'Children in yellow clothes seen from behind flying yellow and orange kites from a rooftop on a bright spring morning, a clear blue sky, mustard fields far away', animate: 'the kites float and sway in the breeze', motion: 'out', hold: 6, big: 'पीला रंग, नई उमंग', line: 'खुशियों का बसंत', tts: 'पीले रंग की नई उमंग, खुशियों का बसंत।', sub: 'Peele rang ki nayi umang, khushiyon ka Basant.' },
      { prompt: 'Maa Saraswati with a calm face seated on a graceful white swan gliding over a lotus pond at dawn, the veena in her hands, a soft white and yellow glow', animate: 'the swan glides slowly and the water ripples, the face stays still', deity: true, motion: 'pan', hold: 6, big: 'ॐ ऐं सरस्वत्यै नमः', mantra: 'ॐ ऐं सरस्वत्यै नमः', tts: 'ॐ ऐं सरस्वत्यै नमः।', sub: 'Om Aim Saraswatyai Namah.' },
    ],
  }),
  // Mahashivratri, Phalgun Krishna Chaturdashi (Drik + Prokerala 6 Mar 2027): night puja and jagran; Shiv-Parvati vivah
  // is told as manyata.
  mahashivratri: T({
    playlist: 'Shiv ji ki Kathayein', deity: 'Shiv ji', mantra: 'shiv', big: true,
    desc: 'Phalgun Krishna Chaturdashi ko Mahashivratri manayi jati hai: raat bhar Bhagwan Shiv ki pooja, jalabhishek, belpatra aur jagran; manyata hai ki isi din Shiv-Parvati ka vivah hua tha',
    hashtags: ['#Mahashivratri', '#HarHarMahadev', '#OmNamahShivaya', '#Mahadev', '#Bholenath'],
    tags: ['Mahashivratri status', 'Mahashivratri 2027', 'Maha Shivratri status', 'महाशिवरात्रि', 'महाशिवरात्रि स्टेटस', 'शिवरात्रि स्टेटस', 'Har Har Mahadev status', 'Bholenath status', 'Om Namah Shivaya', 'महादेव स्टेटस'],
    scenes: [
      { prompt: `${SHIV}, seated on a tiger skin on Mount Kailash under a starry night sky, a calm blue glow, a crescent moon above, snow peaks behind`, animate: 'the stars twinkle softly and a gentle mist drifts, the face stays still and serene', deity: true, motion: 'in', hold: 6, big: 'हर हर महादेव', line: 'महाशिवरात्रि की शुभकामनाएं', tts: 'भोलेनाथ आपके हर संकट को हर लें।', sub: 'Bholenath aapke har sankat ko har lein.' },
      { prompt: 'A black stone Shivling at midnight in an old temple sanctum, a stream of milk and water being offered from a brass lota, bel leaves, white dhatura flowers and rudraksha, many small diyas glowing around it', animate: 'the milk stream flows slowly and the diya flames flicker', motion: 'out', hold: 6, big: 'जलाभिषेक', line: 'बेलपत्र, जल और दूध', tts: 'बेलपत्र, जल और दूध से भोलेनाथ का अभिषेक।', sub: 'Belpatra, jal aur doodh se Bholenath ka abhishek.' },
      { prompt: 'A temple trident with a small damru tied to it, rudraksha malas and bel leaves on a stone altar, a deep blue night sky with a thin crescent moon, a Shiv temple spire glowing with lamps', motion: 'pan', hold: 6, big: 'रात्रि जागरण', line: 'रात भर शिव का ध्यान', tts: 'आज की रात शिव का ध्यान, मन को शांति देता है।', sub: 'Aaj ki raat Shiv ka dhyaan, man ko shanti deta hai.' },
      { prompt: `${SHIV}, with Maa Parvati beside him in a red bridal saree on Mount Kailash, both with calm smiling faces, flowers falling from the sky, Nandi resting in front, a soft golden glow`, animate: 'flower petals drift down slowly and the golden glow pulses softly, the faces stay still', deity: true, motion: 'in', hold: 6, big: 'शिव-पार्वती', line: 'शिव-शक्ति का पावन पर्व', tts: 'शिव पार्वती की कृपा से घर में सुख शांति बनी रहे।', sub: 'Shiv Parvati ki kripa se ghar mein sukh shanti bani rahe.' },
      { prompt: 'Devotees seen from behind walking at night towards a lit Shiv temple carrying brass kalash of water and bel leaves, saffron flags, temple bells and rows of oil lamps on the steps', animate: 'the lamp flames flicker and the flags flutter gently, the people walk calmly', motion: 'out', hold: 6, big: 'बम बम भोले', line: 'शिव भक्ति की रात', tts: 'बम बम भोले! शिव भक्ति की यह पावन रात।', sub: 'Bam Bam Bhole! Shiv bhakti ki yeh paavan raat.' },
      { prompt: 'Close darshan of Bhagwan Shiv with a calm blue-grey face and closed eyes in meditation, a crescent moon and the Ganga in his matted hair, rudraksha malas, a soft blue glow and night stars behind', animate: 'a very slow push-in, the glow pulses softly and the Ganga stream shimmers in his hair, the face stays still', deity: true, motion: 'pan', hold: 6, big: 'ॐ नमः शिवाय', mantra: 'ॐ नमः शिवाय', tts: 'ॐ नमः शिवाय।', sub: 'Om Namah Shivaya.' },
    ],
  }),
  // Holi (Dhulandi), the day after Holika Dahan (Drik 22 Mar 2027, gazetted holiday 22 Mar per timeanddate.com;
  // Prokerala lists 23 Mar). Braj Holi of Radha-Krishna, and Baba Shyam's Phalgun Holi at Khatu (sheesh only).
  holi: T({
    playlist: 'Vishnu ji aur Krishna ki Kathayein', deity: 'Radha Krishna / Khatu Shyam ji', mantra: null, big: true,
    desc: 'Phalgun Purnima ke baad Holi rangon, gulal aur prem ka tyohar hai: Braj mein Radha-Krishna ki Holi aur Khatu mein Phalgun mein Baba Shyam ke darbar ki Holi ki parampara hai',
    hashtags: ['#Holi', '#HappyHoli', '#Holi2027', '#RadheKrishna', '#Bhakti'],
    tags: ['Holi status', 'Holi 2027', 'Happy Holi status', 'होली', 'होली स्टेटस', 'होली की शुभकामनाएं', 'Radha Krishna Holi status', 'राधा कृष्ण होली', 'Holi whatsapp status', 'Khatu Shyam Holi'],
    scenes: [
      { prompt: 'Divine darshan of Radha and Krishna playing Holi in a Vrindavan garden, Krishna with a peacock feather crown, blue complexion and a joyful smile, Radha in a red lehenga smiling, soft clouds of pink, yellow and green gulal in the air, flower petals, warm spring light', animate: 'soft clouds of gulal drift slowly and petals fall, the faces stay still', deity: true, motion: 'in', hold: 6, big: 'होली है', line: 'रंगों का पावन त्योहार', tts: 'राधा कृष्ण के प्रेम के रंग आपके जीवन में भर जाएं।', sub: 'Radha Krishna ke prem ke rang aapke jeevan mein bhar jaayein.' },
      { prompt: 'Brass bowls full of bright gulal powders in pink, yellow, green and orange with marigold flowers, a brass pichkari and a plate of gujiya sweets on a white cloth, festive morning light', animate: 'a little gulal powder drifts up softly in the light', motion: 'out', hold: 6, big: 'रंग, गुलाल, गुजिया', line: 'मिठास और रंगों की होली', tts: 'रंग, गुलाल और गुजिया की मिठास से भरी होली।', sub: 'Rang, gulal aur gujiya ki mithaas se bhari Holi.' },
      { prompt: 'Families in white clothes seen from behind playing Holi with colourful gulal in a Rajasthani haveli courtyard, flower petals in the air, a dhol in the corner, joyful festive mood', motion: 'pan', hold: 6, big: 'अपनों के संग', line: 'प्रेम और भाईचारे की होली', tts: 'अपनों के संग, प्रेम और भाईचारे की होली।', sub: 'Apno ke sang, prem aur bhaichare ki Holi.' },
      { prompt: `Darshan of ${SHEESH}, decorated for Phalgun with pink, yellow and green flower garlands and a little gulal, rose petals drifting, a festive temple sanctum with diyas`, animate: 'rose petals drift slowly and the diya light glows, the face stays still', deity: true, motion: 'in', hold: 6, big: 'श्याम संग होली', line: 'खाटू में फाल्गुन की होली', tts: 'बाबा श्याम के दरबार में फाल्गुन की होली।', sub: 'Baba Shyam ke darbar mein Phalgun ki Holi.' },
      { prompt: 'A Krishna temple courtyard in Vrindavan showered with rose and marigold petals during phoolon ki Holi, priests seen from behind throwing petals, colourful soft light, devotional joy', animate: 'flower petals fall slowly through the air', motion: 'out', hold: 6, big: 'फूलों की होली', line: 'वृंदावन की प्रेम भरी होली', tts: 'वृंदावन की फूलों वाली, प्रेम भरी होली।', sub: 'Vrindavan ki phoolon wali, prem bhari Holi.' },
      { prompt: 'Close darshan of Shri Krishna with a peacock feather crown, blue complexion and a joyful smile, a touch of pink gulal on his cheeks, holding a flute, soft clouds of colourful gulal behind him', animate: 'a very slow push-in, the gulal clouds drift softly, the face stays still', deity: true, motion: 'pan', hold: 6, big: 'राधे राधे', line: 'बांके बिहारी की जय', tts: 'राधे राधे! बांके बिहारी लाल की जय।', sub: 'Radhe Radhe! Banke Bihari Lal ki jai.' },
    ],
  }),
  // Khatu Shyam ji Phalgun (Lakkhi) mela: the channel's biggest yearly moment. Main day = Phalgun Shukla Ekadashi
  // (Amalaki Ekadashi, Drik + Prokerala 18 Mar 2027); the mela runs to Dwadashi (khatu.org: the sheesh appeared at Shyam
  // Kund on Phalgun Sudi Ekadashi and was offered on Dwadashi; 2026 mela: Phalgun Shukla Chaturthi-Dwadashi, 21-28 Feb).
  // Nishan yatra = devotees walking from Ringas to Khatu with flags. Khatu Shyam ji is the sheesh only.
  phalgunmela: T({
    playlist: 'Khatu Shyam Phalgun Mela', deity: 'Khatu Shyam ji', mantra: null, big: true,
    desc: 'Phalgun Shukla Ekadashi ko Khatu Dham mein Baba Shyam ka Phalgun (Lakkhi) mela bharta hai: lakhon bhakt Ringas se nishan lekar paidal yatra karte hain; manyata hai ki Phalgun Sudi Ekadashi ko Shyam Kund mein Baba ka sheesh prakat hua',
    hashtags: ['#KhatuShyam', '#JaiShreeShyam', '#PhalgunMela', '#KhatuShyamMela', '#HaareKaSahara'],
    tags: ['Khatu Shyam mela status', 'Khatu Shyam Phalgun mela 2027', 'खाटू श्याम मेला', 'खाटू श्याम मेला स्टेटस', 'Phalgun mela Khatu', 'फाल्गुन मेला', 'Lakkhi mela Khatu', 'निशान यात्रा', 'Jai Shree Shyam', 'हारे का सहारा'],
    scenes: [
      { prompt: `Darshan of ${SHEESH}, decorated for the Phalgun mela with fresh rose and marigold garlands and colourful flowers, glowing diyas, a grand festive sanctum`, animate: 'the diya light glows and a few rose petals drift slowly, the face stays still', deity: true, motion: 'in', hold: 6, big: 'जय श्री श्याम', line: 'बाबा श्याम का फाल्गुन मेला', tts: 'हारे का सहारा, बाबा श्याम हमारा! फाल्गुन मेले की जय।', sub: 'Haare ka sahara, Baba Shyam hamara! Phalgun mele ki jai.' },
      { prompt: 'Thousands of devotees seen from behind walking on a long country road in Rajasthan towards Khatu, carrying tall saffron, blue and red nishan flags, morning sun, joyful pilgrimage', animate: 'the nishan flags flutter in the breeze and the people walk slowly ahead', motion: 'out', hold: 6, big: 'निशान यात्रा', line: 'रींगस से खाटू तक पैदल', tts: 'रींगस से खाटू तक, निशान लेकर पैदल यात्रा।', sub: 'Ringas se Khatu tak, nishan lekar paidal yatra.' },
      { prompt: 'A grand white marble Hindu temple in a small Rajasthan town at night lit with warm lights and flower decorations, saffron flags on top, a festive crowd seen from far away, a glowing sky', motion: 'pan', hold: 6, big: 'खाटू धाम', line: 'हारे का सहारा, बाबा श्याम हमारा', tts: 'खाटू धाम में आज भक्ति का सागर उमड़ा है।', sub: 'Khatu Dham mein aaj bhakti ka saagar umda hai.' },
      { prompt: `Close darshan of ${SHEESH}, with a soft golden glow, rose petals drifting in front, devotional evening light`, animate: 'a very slow push-in, rose petals drift and the golden glow pulses softly, the face stays still', deity: true, motion: 'in', hold: 6, big: 'फाल्गुन एकादशी', line: 'बाबा के दरबार में लक्खी मेला', tts: 'फाल्गुन एकादशी पर बाबा श्याम सबकी झोली भरें।', sub: 'Phalgun Ekadashi par Baba Shyam sabki jholi bharein.' },
      { prompt: 'A holy stepped temple pond in Rajasthan at dawn, devotees seen from behind with folded hands at the water, temple bells and saffron flags around it, soft mist and golden light', animate: 'the water ripples softly and the mist drifts', motion: 'out', hold: 6, big: 'श्याम कुंड', line: 'मान्यता: यहीं प्रकट हुआ बाबा का शीश', tts: 'मान्यता है, श्याम कुंड में बाबा का शीश प्रकट हुआ।', sub: 'Manyata hai, Shyam Kund mein Baba ka sheesh prakat hua.' },
      { prompt: `Darshan of ${SHEESH}, at night with rows of lit diyas and soft colourful flower petals for Phalgun, a devotional glow`, animate: 'the diya flames flicker and petals drift gently, the face stays still', deity: true, motion: 'pan', hold: 6, big: 'हारे का सहारा', line: 'बाबा श्याम सबकी झोली भरें', tts: 'जय श्री श्याम! बाबा श्याम सबकी झोली भरें।', sub: 'Jai Shree Shyam! Baba Shyam sabki jholi bharein.' },
    ],
  }),
  devdeepawali: T({
    playlist: 'Shiv ji ki Kathayein', deity: 'Shiv ji / Ganga Maiya', mantra: 'shiv', big: true,
    desc: 'Kartik Purnima ko Kashi mein Dev Deepawali manayi jati hai: Ganga ghaton par lakhon deep jalaye jate hain; parampara ke anusar isi din Bhagwan Shiv ne Tripurasur ka ant kiya aur devtaon ne deep jalaye',
    hashtags: ['#DevDeepawali', '#KartikPurnima', '#Kashi', '#Varanasi', '#HarHarMahadev', '#GangaAarti'],
    tags: ['Dev Deepawali status', 'Dev Deepawali 2026', 'Kartik Purnima status', 'देव दीपावली', 'देव दीपावली स्टेटस', 'कार्तिक पूर्णिमा', 'Kashi Dev Deepawali', 'Varanasi ghat diye', 'Ganga aarti status', 'Har Har Mahadev'],
    scenes: [
      { prompt: `${SHIV}, seated on a white rock above the Ganga at Kashi at night, lakhs of diyas glowing on the ghats below, a full moon behind his head`, animate: 'a very slow push-in, the river lights shimmer and the moon glows softly, the face stays still', deity: true, motion: 'in', hold: 6, big: 'हर हर महादेव', line: 'बाबा विश्वनाथ की जय', tts: 'बाबा विश्वनाथ की कृपा से हर घर रोशन रहे।', sub: 'Baba Vishwanath ki kripa se har ghar roshan rahe.' },
      { prompt: 'The ghats of Varanasi on Dev Deepawali night glowing with countless clay diyas along every stone step, the river Ganga reflecting the lights, temple spires, a full moon above', animate: 'the diya flames flicker and their reflections shimmer on the rippling river', motion: 'out', hold: 6, big: 'देव दीपावली', line: 'काशी में देवों की दिवाली', tts: 'काशी के घाटों पर आज देवों की दिवाली है।', sub: 'Kashi ke ghaton par aaj devon ki Diwali hai.' },
      { prompt: 'Leaf boats carrying lit diyas and marigold flowers floating on the river Ganga at night, thousands of small lights drifting, a ghat with lamps in soft focus', motion: 'pan', hold: 6, big: 'दीपदान', line: 'माँ गंगा को दीप अर्पण', tts: 'माँ गंगा को दीपदान, मन को शांति देता है।', sub: 'Maa Ganga ko deepdaan, man ko shanti deta hai.' },
      { prompt: 'Divine darshan of Maa Ganga, a serene Hindu goddess with a gentle face, fair complexion, a white and blue saree and a silver crown, seated on her makara vahan on the river at Kashi on Kartik Purnima night, holding a kalash and a lotus, rows of lit diyas on the ghats behind her, a full moon above', animate: 'a very slow push-in, the river ripples and the diya lights shimmer softly, the face stays still', deity: true, motion: 'in', hold: 6, big: 'कार्तिक पूर्णिमा', line: 'जय गंगा मैया', tts: 'कार्तिक पूर्णिमा पर माँ गंगा सबका कल्याण करें।', sub: 'Kartik Purnima par Maa Ganga sabka kalyan karein.' },
      { prompt: 'Priests in saffron performing the grand Ganga aarti with tall multi-tiered brass lamps on a Varanasi ghat at night, conch shells, bells and marigold decorations, golden glow', animate: 'the large aarti lamps move slowly in circles and the flames glow, smoke drifts', motion: 'out', hold: 6, big: 'गंगा आरती', line: 'जय गंगा मैया', tts: 'जय गंगा मैया! हर हर गंगे।', sub: 'Jai Ganga Maiya! Har Har Gange.' },
      { prompt: 'A stone Shivling on a Varanasi ghat surrounded by rows of lit clay diyas, bel leaves and white flowers, the glowing river and boats behind, devotional night', animate: 'the diya flames flicker softly and the river lights shimmer', deity: true, motion: 'pan', hold: 6, big: 'ॐ नमः शिवाय', mantra: 'ॐ नमः शिवाय', tts: 'ॐ नमः शिवाय।', sub: 'Om Namah Shivaya.' },
    ],
  }),
  sankranti: T({
    playlist: 'Surya Dev ki Kathayein', deity: 'Surya dev', mantra: 'surya', big: true, voice: 'hm_omega',
    desc: 'Makar Sankranti par Surya dev Makar rashi mein pravesh karte hain aur Uttarayan ka aarambh hota hai; snan, daan, til-gud aur patang ki parampara hai',
    hashtags: ['#MakarSankranti', '#MakarSankranti2027', '#Uttarayan', '#SuryaDev', '#TilGud', '#Patang'],
    tags: ['Makar Sankranti status', 'Makar Sankranti 2027', 'Happy Makar Sankranti', 'मकर संक्रांति', 'मकर संक्रांति स्टेटस', 'Sankranti status', 'Uttarayan status', 'तिल गुड़', 'Patang status', 'Surya dev'],
    scenes: [
      { prompt: 'Surya dev, the radiant sun god with a golden crown and a calm face, riding a golden chariot pulled by seven white horses across a glowing sunrise sky above clouds', animate: 'the horses gallop slowly in place, golden sun rays shimmer, the face stays still', deity: true, motion: 'in', hold: 6, big: 'मकर संक्रांति', line: 'सूर्य देव की जय', tts: 'सूर्य देव आपके जीवन में नई रोशनी और ऊर्जा भरें।', sub: 'Surya dev aapke jeevan mein nayi roshni aur urja bharein.' },
      { prompt: 'Colourful kites flying over old Rajasthani rooftops on a bright winter morning, families flying kites seen from behind, a clear blue sky, festive mood', animate: 'the kites float and sway in the breeze, the strings move gently', motion: 'out', hold: 6, big: 'पतंग उत्सव', line: 'खुशियों की ऊँची उड़ान', tts: 'आपकी खुशियाँ भी पतंग की तरह ऊँची उड़ें।', sub: 'Aapki khushiyan bhi patang ki tarah oonchi udein.' },
      { prompt: 'A brass plate of sesame and jaggery laddoos, chikki, khichdi in a clay pot and a lit diya on a red cloth, marigold flowers, warm winter sunlight', motion: 'pan', hold: 6, big: 'तिल-गुड़', line: 'मीठा खाओ, मीठा बोलो', tts: 'तिल गुड़ खाओ, और मीठा मीठा बोलो।', sub: 'Til gud khao, aur meetha meetha bolo.' },
      { prompt: 'Divine darshan of Surya dev with a calm radiant golden face and a golden crown, rising in a glowing sun disc above the misty sangam on a winter sunrise, devotees in the river below offering water with folded hands seen from behind, saffron flags on the bank', animate: 'a very slow push-in, the river ripples, mist drifts slowly and the golden rays shimmer, the face stays still', deity: true, motion: 'in', hold: 6, big: 'संक्रांति स्नान', line: 'गंगा स्नान और दान', tts: 'संक्रांति पर स्नान और दान का बड़ा महत्व है।', sub: 'Sankranti par snan aur daan ka bada mahatva hai.' },
      { prompt: 'Golden sunrise over green mustard and wheat fields with a small village temple, a farmer family offering water to the sun, birds flying, the start of Uttarayan', motion: 'out', hold: 6, big: 'उत्तरायण', line: 'नई फसल, नई उम्मीद', tts: 'आज से उत्तरायण शुरू, नई फसल और नई उम्मीद।', sub: 'Aaj se Uttarayan shuru, nayi fasal aur nayi ummeed.' },
      { prompt: 'Close-up darshan of Surya dev with a radiant golden face and crown, a glowing sun disc behind his head, lotus flowers in his hands, warm sunrise colours', animate: 'a very slow push-in, the golden rays shimmer softly, the face stays still', deity: true, motion: 'pan', hold: 6, big: 'ॐ सूर्याय नमः', mantra: 'ॐ सूर्याय नमः', tts: 'ॐ सूर्याय नमः।', sub: 'Om Suryaya Namah.' },
    ],
  }),
  // Naya saal 2027 (added 10 Dec 2026 for the owner's daily-reach push): 1 January is not a panchang festival, but
  // "Happy New Year Khatu Shyam status" is what Shyam bhakt families forward on 31 Dec / 1 Jan. Khatu Shyam ji = SHEESH only.
  navvarsh: T({
    playlist: 'Khatu Shyam ji ki Kathayein', deity: 'Khatu Shyam ji (Naya Saal)', mantra: null, big: true,
    wish: ['आपको और आपके परिवार को', 'नए साल की शुभकामनाएं, जय श्री श्याम 🙏'],
    desc: 'Naye saal ki shuruaat Baba Shyam ke darshan aur aashirvaad ke saath: Shyam bhakt naye saal ki pehli subah Baba se parivar ke sukh, shanti aur samriddhi ki ardaas karte hain',
    hashtags: ['#HappyNewYear2027', '#KhatuShyam', '#JaiShreeShyam', '#NayaSaal', '#HaareKaSahara'],
    tags: ['Happy New Year Khatu Shyam status', 'New Year 2027 status', 'Happy New Year 2027 status', 'नया साल खाटू श्याम', 'नए साल की शुभकामनाएं', 'New Year Shyam Baba status', 'Naya saal status', 'नव वर्ष स्टेटस', 'Jai Shree Shyam', 'हारे का सहारा'],
    scenes: [
      { prompt: `Divine darshan of ${SHEESH}, decorated for the new year with fresh red roses, marigold garlands and white flowers, rows of glowing diyas, a festive golden sanctum`, animate: 'a very slow push-in, the diya light gently pulses and rose petals drift, the face stays still', deity: true, motion: 'in', hold: 6, big: 'जय श्री श्याम', line: 'नए साल की पहली अरदास', tts: 'नए साल में बाबा श्याम सबकी झोली खुशियों से भर दें।', sub: 'Naye saal mein Baba Shyam sabki jholi khushiyon se bhar dein.' },
      { prompt: 'Colourful fireworks bursting in a dark night sky above a white marble Hindu temple in a small Rajasthan town, saffron flags on its spire, warm lights on the temple, a festive crowd seen from far away', animate: 'the fireworks burst and fade softly and the flags flutter', motion: 'out', hold: 6, big: 'नव वर्ष मंगलमय हो', line: 'बाबा श्याम का आशीर्वाद', tts: 'नया साल मंगलमय हो, बाबा श्याम का आशीर्वाद बना रहे।', sub: 'Naya saal mangalmay ho, Baba Shyam ka aashirvaad bana rahe.' },
      { prompt: 'A family seen from behind offering a garland of red roses at the decorated wooden door of a temple, brass bells, warm lamps and marigold strings, a gentle festive evening', animate: 'the lamps flicker and the bells sway slightly', motion: 'out', hold: 6, big: 'परिवार पर कृपा', line: 'सुख, शांति और समृद्धि', tts: 'बाबा श्याम आपके परिवार को सुख, शांति और समृद्धि दें।', sub: 'Baba Shyam aapke parivar ko sukh, shanti aur samriddhi dein.' },
      { prompt: `Close-up darshan of ${SHEESH}, with a fresh gajra of white flowers and peacock feathers, a soft golden glow, lit diyas in front`, animate: 'a very slow push-in, the golden glow pulses softly, the face stays still', deity: true, motion: 'in', hold: 6, big: 'हारे का सहारा', line: 'हर साल, हर पल साथ', tts: 'हारे का सहारा, बाबा श्याम हमारा!', sub: 'Haare ka sahara, Baba Shyam hamara!' },
      { prompt: 'Devotees seen from behind with folded hands lighting clay diyas on the white stone steps of a temple at the first sunrise of the year, soft golden mist, marigold flowers, peaceful', animate: 'the diya flames flicker and the morning mist drifts slowly', motion: 'pan', hold: 6, big: 'पहली सुबह, पहला दर्शन', line: 'नए साल की शुरुआत बाबा के नाम', tts: 'नए साल की शुरुआत, बाबा श्याम के दर्शन से।', sub: 'Naye saal ki shuruaat, Baba Shyam ke darshan se.' },
      { prompt: `Darshan of ${SHEESH}, at night with rows of lit diyas and soft golden light, rose petals in front, a devotional glow`, animate: 'the diya flames flicker and petals drift gently, the face stays still', deity: true, motion: 'pan', hold: 6, big: 'जय श्री श्याम', line: 'नया साल मुबारक हो', tts: 'जय श्री श्याम! आप सबको नया साल मुबारक हो।', sub: 'Jai Shree Shyam! Aap sabko naya saal mubarak ho.' },
    ],
  }),
};

/** Variant picks for big themes without festivals.json `picks` (3 variants: evening before, 00:30, 08:30). */
export const DEFAULT_PICKS = { 3: [[0, 1, 2], [1, 2, 0], [2, 0, 1]], 6: [[0, 1, 2], [3, 4, 5], [1, 5, 0]] };

/** Weekday "day status" Shorts (morning slot of normal days; Ekadashi days: Gyaras Khatu Shyam). names rotate weekly. */
export const DAY_THEMES = {
  1: T({ key: 'somvar-mahadev', wish: ['आपका दिन मंगलमय हो', 'शुभ सोमवार, हर हर महादेव 🙏'], playlist: 'Shiv ji ki Kathayein', deity: 'Shiv ji (Somvar)', mantra: 'shiv',
    names: [{ en: 'Somvar Mahadev', hi: 'सोमवार महादेव' }, { en: 'Somvar Shiv ji', hi: 'सोमवार शिव जी' }, { en: 'Monday Mahadev', hi: 'मंडे महादेव' }, { en: 'Somvar Bholenath', hi: 'सोमवार भोलेनाथ' }],
    hooks: ['सोमवार: हर हर महादेव 🙏', 'जय भोलेनाथ! शुभ सोमवार 🙏'],
    desc: 'Somvar Bhagwan Shiv ka din hai', hashtags: ['#SomvarStatus', '#Mahadev', '#HarHarMahadev', '#OmNamahShivaya', '#Bholenath'],
    tags: ['Somvar status', 'Mahadev status', 'Monday Mahadev status', 'सोमवार स्टेटस', 'महादेव स्टेटस', 'शुभ सोमवार', 'Har Har Mahadev', 'Bholenath status', 'Om Namah Shivaya'],
    scenes: THEMES.shivratri.scenes.map((s, i) => (i === 0 ? { ...s, big: 'शुभ सोमवार', line: 'भोलेनाथ की कृपा बनी रहे', tts: 'भोलेनाथ की कृपा से आपका पूरा हफ्ता शुभ हो।', sub: 'Bholenath ki kripa se aapka poora hafta shubh ho.' } : s)) }),
  2: T({ key: 'mangalvar-salasar-balaji', wish: ['आपका दिन मंगलमय हो', 'शुभ मंगलवार, जय बजरंगबली 🙏'], playlist: 'Hanuman ji ki Kathayein', deity: 'Hanuman ji / Salasar Balaji (Mangalvar)', mantra: 'ram', voice: 'hm_omega',
    names: [{ en: 'Mangalvar Hanuman ji', hi: 'मंगलवार हनुमान जी' }, { en: 'Salasar Balaji', hi: 'सालासर बालाजी', lead: 0 }, { en: 'Mangalvar Bajrangbali', hi: 'मंगलवार बजरंगबली' }, { en: 'Tuesday Hanuman ji', hi: 'मंगलवार हनुमान' }],
    hooks: ['मंगलवार: जय बजरंगबली 🙏', 'जय सालासर बालाजी 🙏'],
    desc: 'Mangalvar Hanuman ji ka din hai; Salasar (Churu, Rajasthan) mein Balaji daadhi-moochh wale roop mein pooje jate hain', hashtags: ['#MangalvarStatus', '#HanumanJi', '#SalasarBalaji', '#JaiBajrangbali', '#JaiShreeRam'],
    tags: ['Mangalvar status', 'Hanuman ji status', 'Salasar Balaji status', 'मंगलवार स्टेटस', 'हनुमान जी स्टेटस', 'सालासर बालाजी', 'Jai Bajrangbali', 'Tuesday Hanuman status', 'बजरंगबली'],
    scenes: [
      { prompt: 'Divine darshan of Shri Salasar Balaji, Hanuman ji with a beard and moustache on an orange sindoor face, a silver crown and flower garlands, as worshipped at Salasar Dham, a decorated sanctum with oil lamps', animate: 'a very slow push-in, oil lamps flicker and marigold petals drift, the face stays still', deity: true, motion: 'in', hold: 6, big: 'जय सालासर बालाजी', line: 'दाढ़ी-मूँछ वाले बालाजी', tts: 'सालासर बालाजी, आपके हर संकट को दूर करें।', sub: 'Salasar Balaji, aapke har sankat ko door karein.' },
      { prompt: 'Hanuman ji flying over the ocean carrying the Sanjeevani mountain in one hand, a mace in the other, powerful and calm, golden sunset clouds', animate: 'the clouds drift past and the sunlight glows, Hanuman ji stays steady', deity: true, motion: 'out', hold: 6, big: 'संकट मोचन', line: 'जय बजरंगबली', tts: 'संकट मोचन हनुमान जी, सदा आपके साथ हैं।', sub: 'Sankat Mochan Hanuman ji, sada aapke saath hain.' },
      { prompt: 'Hanuman ji kneeling with folded hands before Shri Ram and Maa Sita in a golden palace hall, devotional light, flowers', motion: 'pan', hold: 6, big: 'जय श्री राम', mantra: 'श्री राम जय राम जय जय राम', tts: 'श्री राम जय राम जय जय राम।', sub: 'Shri Ram Jai Ram Jai Jai Ram.' },
    ] }),
  3: T({ key: 'budhvar-ganesh', wish: ['आपका दिन शुभ हो', 'शुभ बुधवार, गणपति बप्पा मोरया 🙏'], playlist: 'Ganesh ji ki Kathayein', deity: 'Ganesh ji (Budhvar)', mantra: 'ganesh',
    names: [{ en: 'Budhvar Ganesh ji', hi: 'बुधवार गणेश जी' }, { en: 'Ganpati Bappa', hi: 'गणपति बप्पा' }, { en: 'Budhvar Ganpati', hi: 'बुधवार गणपति' }],
    hooks: ['बुधवार: गणपति बप्पा मोरया 🙏', 'जय गणेश देवा! शुभ बुधवार 🙏'],
    desc: 'Budhvar Ganesh ji ka din hai', hashtags: ['#BudhvarStatus', '#GaneshJi', '#GanpatiBappaMorya', '#Vighnaharta'],
    tags: ['Budhvar status', 'Ganesh ji status', 'Ganpati Bappa status', 'बुधवार स्टेटस', 'गणेश जी स्टेटस', 'गणपति बप्पा मोरया', 'Wednesday Ganesh status', 'Vighnaharta'],
    scenes: THEMES.sankashti.scenes.map((s, i) => (i === 1 ? { prompt: 'A grand Ganesh temple sanctum decorated with marigold and rose garlands, brass bells and rows of lit diyas, devotees with folded hands in soft focus, golden morning light', animate: 'the bells sway gently and the diya flames flicker', motion: 'out', hold: 6, big: 'शुभ बुधवार', line: 'हर काम में शुभ आरंभ', tts: 'गणेश जी के आशीर्वाद से हर काम का शुभ आरंभ हो।', sub: 'Ganesh ji ke ashirwad se har kaam ka shubh aarambh ho.' } : s)) }),
  4: T({ key: 'guruvar-vishnu', wish: ['आपका दिन शुभ हो', 'शुभ गुरुवार, जय श्री हरि 🙏'], playlist: 'Vishnu ji aur Krishna ki Kathayein', deity: 'Vishnu ji / Sai Baba (Guruvar)', mantra: 'vishnu',
    names: [{ en: 'Guruvar Vishnu ji', hi: 'गुरुवार विष्णु जी', lead: 0 }, { en: 'Guruvar Sai Baba', hi: 'गुरुवार साईं बाबा', lead: 1 }, { en: 'Thursday Vishnu ji', hi: 'गुरुवार श्री हरि', lead: 2 }],
    hooks: ['गुरुवार: जय श्री हरि 🙏', 'ॐ साईं राम! शुभ गुरुवार 🙏'],
    desc: 'Guruvar Bhagwan Vishnu (aur bahut se bhakton ke liye Sai Baba) ka din hai', hashtags: ['#GuruvarStatus', '#JaiShreeHari', '#VishnuJi', '#SaiBaba', '#OmSaiRam'],
    tags: ['Guruvar status', 'Vishnu ji status', 'Sai Baba status', 'गुरुवार स्टेटस', 'विष्णु जी स्टेटस', 'साईं बाबा स्टेटस', 'Thursday status', 'Om Sai Ram', 'Jai Shree Hari'],
    scenes: [THEMES.ekadashi.scenes[0], { prompt: 'Shirdi Sai Baba seated calmly on a stone with one leg folded, white kafni robe and white head cloth, a gentle blessing hand, an old Dwarkamai mosque wall behind, warm lamp light', animate: 'a very slow push-in, the lamp light glows softly, the face stays still', deity: true, motion: 'out', hold: 6, big: 'ॐ साईं राम', line: 'श्रद्धा और सबूरी', tts: 'श्रद्धा और सबूरी, जीवन को आसान बना देती है।', sub: 'Shraddha aur saburi, jeevan ko aasaan bana deti hai.' }, THEMES.ekadashi.scenes[2]] }),
  5: T({ key: 'shukravar-lakshmi', wish: ['आपका दिन शुभ हो', 'शुभ शुक्रवार, जय माता दी 🙏'], playlist: 'Maa Durga aur Devi ki Kathayein', deity: 'Maa Lakshmi / Santoshi Mata (Shukravar)', mantra: 'lakshmi',
    names: [{ en: 'Shukravar Lakshmi Mata', hi: 'शुक्रवार लक्ष्मी माता', lead: 0 }, { en: 'Santoshi Mata', hi: 'संतोषी माता', lead: 1 }, { en: 'Shukravar Maa Lakshmi', hi: 'शुक्रवार माँ लक्ष्मी' }],
    hooks: ['शुक्रवार: जय माँ लक्ष्मी 🙏', 'जय संतोषी माता! शुभ शुक्रवार 🙏'],
    desc: 'Shukravar Maa Lakshmi aur Santoshi Mata ka din hai', hashtags: ['#ShukravarStatus', '#MaaLakshmi', '#SantoshiMata', '#JaiMataDi'],
    tags: ['Shukravar status', 'Lakshmi Mata status', 'Santoshi Mata status', 'शुक्रवार स्टेटस', 'लक्ष्मी माता स्टेटस', 'संतोषी माता', 'Friday status', 'Jai Maa Lakshmi'],
    scenes: [
      { prompt: 'Divine darshan of Maa Lakshmi seated on a pink lotus, four arms, two holding lotuses and one showering gold coins, a red silk saree and golden crown, white elephants in the background, warm golden light', animate: 'a very slow push-in, gold coins shimmer and lotus petals drift, the face stays still', deity: true, motion: 'in', hold: 6, big: 'जय माँ लक्ष्मी', line: 'शुभ शुक्रवार', tts: 'माँ लक्ष्मी आपके घर में सुख और समृद्धि भर दें।', sub: 'Maa Lakshmi aapke ghar mein sukh aur samriddhi bhar dein.' },
      { prompt: 'Divine darshan of Santoshi Mata, a gentle Hindu goddess in a red saree with a golden crown, holding a trident, a sword and a bowl of rice, a calm smile, a decorated temple sanctum with lamps', animate: 'the lamp flames flicker softly and flower petals drift, the face stays still', deity: true, motion: 'out', hold: 6, big: 'जय संतोषी माता', line: 'मन में संतोष, घर में सुख', tts: 'मन में संतोष हो, तो घर में सुख आता है।', sub: 'Man mein santosh ho, to ghar mein sukh aata hai.' },
      { prompt: 'A home altar on Friday evening with a silver kalash, lotus flowers, a lit diya, kumkum and a plate of gud-chana, a soft rangoli in front, warm light', motion: 'pan', hold: 6, big: 'ॐ श्रीं महालक्ष्म्यै नमः', mantra: 'ॐ श्रीं महालक्ष्म्यै नमः', tts: 'ॐ श्रीं महालक्ष्म्यै नमः।', sub: 'Om Shreem Mahalakshmyai Namah.' },
    ] }),
  6: T({ key: 'shanivar-shani-dev', wish: ['आपका दिन शुभ हो', 'शुभ शनिवार, जय शनि देव 🙏'], playlist: 'Shani Dev ki Kathayein', deity: 'Shani dev (Shanivar)', mantra: 'shani', voice: 'hm_omega',
    names: [{ en: 'Shanivar Shani Dev', hi: 'शनिवार शनि देव' }, { en: 'Shani Dev', hi: 'शनि देव' }, { en: 'Saturday Shani Dev', hi: 'शनिवार शनि महाराज' }],
    hooks: ['शनिवार: जय शनि देव 🙏', 'जय शनि महाराज! शुभ शनिवार 🙏'],
    desc: 'Shanivar Shani dev ka din hai; peepal ke neeche sarson ke tel ka deepak jalane ki parampara hai', hashtags: ['#ShanivarStatus', '#ShaniDev', '#JaiShaniDev', '#ShaniMaharaj'],
    tags: ['Shanivar status', 'Shani Dev status', 'Saturday Shani status', 'शनिवार स्टेटस', 'शनि देव स्टेटस', 'जय शनि देव', 'Shani Maharaj', 'शनि महाराज'],
    scenes: [
      { prompt: 'Divine darshan of Shani dev, a calm Hindu deity with a dark blue-black complexion, a golden crown, dark blue robes, holding a bow and arrow, seated on a crow vahan, a calm just gaze, a dark temple sanctum with oil lamps', animate: 'a very slow push-in, the oil lamps flicker and smoke drifts, the face stays still', deity: true, motion: 'in', hold: 6, big: 'जय शनि देव', line: 'शुभ शनिवार', tts: 'शनि देव न्याय के देवता हैं। अच्छे कर्म, अच्छा फल।', sub: 'Shani dev nyaay ke devta hain. Achchhe karm, achchha phal.' },
      { prompt: 'A clay diya with mustard oil glowing under a huge old peepal tree on a Saturday evening, black sesame seeds and blue flowers offered, a small Shani shrine nearby, twilight', animate: 'the diya flame flickers and the peepal leaves sway gently', motion: 'out', hold: 6, big: 'पीपल का दीपक', line: 'शनिवार की शाम', tts: 'शनिवार की शाम, पीपल के नीचे एक दीपक जलाइए।', sub: 'Shanivar ki shaam, peepal ke neeche ek deepak jalaiye.' },
      { prompt: 'Hanuman ji in a calm blessing pose beside Shani dev in a temple painting style, oil lamps and blue flowers, devotional light', deity: true, motion: 'pan', hold: 6, big: 'ॐ शं शनैश्चराय नमः', mantra: 'ॐ शं शनैश्चराय नमः', tts: 'ॐ शं शनैश्चराय नमः।', sub: 'Om Sham Shanaishcharaya Namah.' },
    ] }),
  0: T({ key: 'ravivar-surya-dev', wish: ['आपका दिन शुभ हो', 'शुभ रविवार, जय सूर्य देव 🙏'], playlist: 'Surya Dev ki Kathayein', deity: 'Surya dev (Ravivar)', mantra: 'surya', voice: 'hm_omega',
    names: [{ en: 'Ravivar Surya Dev', hi: 'रविवार सूर्य देव' }, { en: 'Surya Dev', hi: 'सूर्य देव' }, { en: 'Sunday Surya Dev', hi: 'रविवार सूर्य नारायण' }],
    hooks: ['रविवार: जय सूर्य देव 🙏', 'जय सूर्य नारायण! शुभ रविवार 🙏'],
    desc: 'Ravivar Surya dev ka din hai; subah Surya dev ko jal (arghya) dene ki parampara hai', hashtags: ['#RavivarStatus', '#SuryaDev', '#JaiSuryaDev', '#GoodMorning'],
    tags: ['Ravivar status', 'Surya Dev status', 'Sunday status', 'रविवार स्टेटस', 'सूर्य देव स्टेटस', 'शुभ रविवार', 'Surya arghya', 'Jai Surya Dev'],
    scenes: [THEMES.sankranti.scenes[5], { prompt: 'A devotee offering water from a copper lota to the rising sun on a riverbank at dawn, seen from behind, the water stream sparkling in golden light, birds flying', animate: 'the water stream sparkles and flows slowly, the sun glows and birds glide', motion: 'out', hold: 6, big: 'सूर्य को अर्घ्य', line: 'शुभ रविवार', tts: 'सुबह सूर्य को जल चढ़ाइए, दिन भर ऊर्जा बनी रहेगी।', sub: 'Subah Surya ko jal chadhaiye, din bhar urja bani rahegi.' }, THEMES.sankranti.scenes[0]] }),
  gyaras: T({ key: 'gyaras-khatu-shyam', wish: ['आपको और आपके परिवार को', 'ग्यारस की शुभकामनाएं, जय श्री श्याम 🙏'], playlist: 'Khatu Shyam ji ki Kathayein', deity: 'Khatu Shyam ji (Gyaras)', mantra: null,
    names: [{ en: 'Gyaras Khatu Shyam', hi: 'ग्यारस खाटू श्याम' }, { en: 'Ekadashi Shyam Baba', hi: 'एकादशी श्याम बाबा' }],
    hooks: ['ग्यारस: जय श्री श्याम 🙏', 'एकादशी पर बाबा श्याम के दर्शन 🙏'],
    desc: 'Khatu parampara mein har Ekadashi (Gyaras) Baba Shyam ka vishesh din hai', hashtags: ['#KhatuShyam', '#Gyaras', '#JaiShreeShyam', '#HaareKaSahara', '#ShyamBaba'],
    tags: ['Gyaras status', 'Khatu Shyam status', 'Ekadashi Shyam status', 'ग्यारस स्टेटस', 'खाटू श्याम स्टेटस', 'हारे का सहारा', 'Shyam Baba status', 'Jai Shree Shyam'],
    scenes: [
      { prompt: `Divine darshan of ${SHEESH}, in a decorated Khatu sanctum glowing with diyas, festive red and pink roses`, animate: 'a very slow push-in, the diya light gently pulses and rose petals drift, the face stays still', deity: true, motion: 'in', hold: 6, big: 'जय श्री श्याम', line: 'ग्यारस पर बाबा के दर्शन', tts: 'ग्यारस पर बाबा श्याम सबकी मनोकामना पूरी करें।', sub: 'Gyaras par Baba Shyam sabki manokamna poori karein.' },
      { prompt: 'Devotees with folded hands carrying saffron and blue nishan flags walking towards a glowing white temple in a small Rajasthan town at dawn, lamps along the path, peaceful', animate: 'the flags flutter gently in the breeze and the lamps flicker', motion: 'out', hold: 6, big: 'हारे का सहारा', line: 'बाबा श्याम हमारा', tts: 'हारे का सहारा, बाबा श्याम हमारा!', sub: 'Haare ka sahara, Baba Shyam hamara!' },
      { prompt: `Close-up darshan of ${SHEESH}, with a fresh gajra of white flowers and peacock feathers, a soft golden glow, lit diyas in front`, deity: true, motion: 'pan', hold: 6, big: 'खाटू नरेश की जय', line: 'शीश के दानी की जय', tts: 'शीश के दानी, खाटू नरेश की जय!', sub: 'Sheesh ke daani, Khatu Naresh ki jai!' },
    ] }),
};

/**
 * The DAILY darshan series (owner, 30 Nov 2026: "Instagram, Facebook and YouTube teeno pe daily 1-1 video EXTRA jana
 * chaiye, 3 series: Teda Gela Dadi, Khatu Shyam ji, Rani Sati Dadi"; scripts/daily-darshan.mjs builds one status loop a
 * day from each, rotating names / hooks / lines / pictures by DAY number so consecutive days differ). No image is made
 * per day: Khatu = the owner's REAL stills (footage/shyam-baba-pandal-darshan; `prompts` by still kind, the AI fallback
 * only); the Dadi series = their AI picture banks (brand/photo-bank/<bank>/, labelled "sanketik"), `lead` = the darshan
 * pictures for frame 0, `rest` = the other two scenes. names = YouTube title variants ("<en> Status | <hi> स्टेटस वीडियो
 * #Shorts"), `canonical` = the searched name of the tags, kicker and greeting. SATI-TEMPLE RULES on both Dadi series:
 * darshan, temple and bhakti only; the legend only as a neutral "मान्यता"; never the act, a mela / yatra / procession /
 * amavasya, praise words or fire beyond small diyas (scripts/validate.mjs checks every spec).
 */
const DT = (o) => ({ voice: 'hf_alpha', ...o });
export const DAILY_THEMES = {
  'daily-khatu-shyam': DT({
    key: 'daily-khatu-shyam', slug: 'khatu-shyam-darshan', playlist: 'Khatu Shyam ji ki Kathayein', voice: 'hm_omega',
    deity: 'Khatu Shyam ji (Shyam Baba, Haare ka Sahara, Sheesh ke Dani)', real: 'shyam',
    canonical: { en: 'Khatu Shyam', hi: 'खाटू श्याम' },
    names: [{ en: 'Khatu Shyam', hi: 'खाटू श्याम' }, { en: 'Shyam Baba', hi: 'श्याम बाबा' }, { en: 'Jai Shree Shyam', hi: 'जय श्री श्याम' },
      { en: 'Khatu Shyam Baba', hi: 'खाटू श्याम बाबा' }, { en: 'Haare ka Sahara Shyam Baba', hi: 'हारे का सहारा श्याम बाबा' }, { en: 'Khatu Naresh', hi: 'खाटू नरेश' },
      { en: 'Baba Shyam WhatsApp', hi: 'बाबा श्याम व्हाट्सएप' }, { en: 'Sheesh ke Dani Shyam Baba', hi: 'शीश के दानी श्याम बाबा' }],
    hooks: [{ hi: 'जय श्री श्याम 🙏', roman: 'Jai Shree Shyam 🙏' }, { hi: 'हारे का सहारा, बाबा श्याम 🙏', roman: 'Haare ka Sahara, Baba Shyam 🙏' },
      { hi: 'आज के दर्शन: श्याम बाबा 🙏', roman: 'Aaj ke darshan: Shyam Baba 🙏' }, { hi: 'खाटू नरेश की जय 🙏', roman: 'Khatu Naresh ki jai 🙏' },
      { hi: 'शीश के दानी की जय 🙏', roman: 'Sheesh ke Dani ki jai 🙏' }],
    lead: [
      { big: 'जय श्री श्याम', line: 'श्याम बाबा के दर्शन', tts: 'श्याम बाबा सबकी मनोकामना पूरी करें।', sub: 'Shyam Baba sabki manokamna poori karein.' },
      { big: 'हारे का सहारा', line: 'बाबा श्याम हमारा', tts: 'हारे का सहारा, बाबा श्याम हमारा!', sub: 'Haare ka sahara, Baba Shyam hamara!' },
      { big: 'खाटू नरेश की जय', line: 'आज के दर्शन', tts: 'खाटू नरेश की कृपा आप पर सदा बनी रहे।', sub: 'Khatu Naresh ki kripa aap par sada bani rahe.' },
      { big: 'शीश के दानी', line: 'बाबा श्याम की जय', tts: 'शीश के दानी, बाबा श्याम की जय!', sub: 'Sheesh ke daani, Baba Shyam ki jai!' },
      { big: 'लखदातार की जय', line: 'बाबा सबकी झोली भरें', tts: 'लखदातार बाबा श्याम सबकी झोली भरें।', sub: 'Lakhdatar Baba Shyam sabki jholi bharein.' },
    ],
    lines: [
      { big: 'श्याम नाम', line: 'मन में श्याम, घर में सुख', tts: 'मन में श्याम का नाम हो, तो घर में सुख रहता है।', sub: 'Man mein Shyam ka naam ho, to ghar mein sukh rehta hai.' },
      { big: 'अखंड ज्योत', line: 'बाबा की ज्योत सदा जगमगाए', tts: 'बाबा श्याम की ज्योत आपके घर में सदा जगमगाए।', sub: 'Baba Shyam ki jyot aapke ghar mein sada jagmagaye.' },
      { big: 'श्याम दरबार', line: 'श्रद्धा से शीश झुकाएं', tts: 'श्याम दरबार में श्रद्धा से शीश झुकाइए।', sub: 'Shyam darbar mein shraddha se sheesh jhukaiye.' },
      { big: 'जय श्री श्याम', line: 'बाबा सबका भला करें', tts: 'जय श्री श्याम! बाबा सबका भला करें।', sub: 'Jai Shree Shyam! Baba sabka bhala karein.' },
      { big: 'श्याम सुमिरन', line: 'हर दिन बोलो जय श्री श्याम', tts: 'हर दिन की शुरुआत, जय श्री श्याम के साथ।', sub: 'Har din ki shuruaat, Jai Shree Shyam ke saath.' },
      { big: 'बाबा की कृपा', line: 'हर संकट में साथ', tts: 'बाबा श्याम हर संकट में अपने भक्तों के साथ हैं।', sub: 'Baba Shyam har sankat mein apne bhakton ke saath hain.' },
    ],
    // a scene's prompt by the kind of real still it shows (the AI fallback only; the still is the picture)
    prompts: {
      safed: `Divine darshan of ${SHEESH}, with a white flower shringar of mogra and white roses, diyas glowing in front`,
      gulab: `Divine darshan of ${SHEESH}, with a red rose shringar, diyas glowing in front`,
      pandal: `Darshan of the decorated darbar of ${SHEESH}, seen from a little distance with the whole flower sajavat`,
      jyot: `Darshan of ${SHEESH}, the akhand jyot glowing in front of the darbar`,
    },
    wish: ['आपका दिन शुभ हो', 'जय श्री श्याम, बाबा की कृपा बनी रहे 🙏'],
    desc: 'Shyam Baba (Khatu Shyam ji) ke roz ke darshan: Haare ka Sahara, Sheesh ke Dani, Lakhdatar',
    hashtags: ['#KhatuShyam', '#JaiShreeShyam', '#ShyamBaba', '#HaareKaSahara', '#KhatuShyamStatus'],
    tags: ['Shyam Baba status', 'Haare ka Sahara', 'Jai Shree Shyam', 'Khatu Shyam ji', 'श्याम बाबा स्टेटस', 'हारे का सहारा', 'Baba Shyam darshan', 'Sheesh ke Dani'],
  }),
  // Rani Sati Dadi, Jhunjhunu (Narayani Devi). Real look (coordinator's research, 30 Nov 2026: Wikipedia "Rani Sati
  // Temple" and travel sites): NO idol; the sanctum worships a TRISHUL adorned with a red chunari, a bindi and a gold
  // nath, in a silver-framed sanctum; white marble with floral wall paintings and mirror mosaic; a multi-storey
  // mint-green and cream Shekhawati facade; a big Shiva statue in the garden. The murals' story scenes are never shown.
  'daily-rani-sati-dadi': DT({
    key: 'daily-rani-sati-dadi', slug: 'rani-sati-dadi-darshan', playlist: 'Rani Sati Dadi ji ke Darshan',
    deity: 'Rani Sati Dadi ji (Jhunjhunu, Narayani Devi)', temple: 'rani-sati-dadi', sati: true, face: false,
    canonical: { en: 'Rani Sati Dadi', hi: 'रानी सती दादी' },
    names: [{ en: 'Rani Sati Dadi', hi: 'रानी सती दादी' }, { en: 'Jai Dadi Maa Rani Sati', hi: 'जय दादी माँ रानी सती' },
      { en: 'Jhunjhunu wali Rani Sati Dadi', hi: 'झुंझुनूं वाली रानी सती दादी' }, { en: 'Rani Sati Dadi WhatsApp', hi: 'रानी सती दादी व्हाट्सएप' },
      { en: 'Narayani Dadi Rani Sati', hi: 'नारायणी दादी रानी सती' }, { en: 'Jai Rani Sati Dadi', hi: 'जय रानी सती दादी' },
      { en: 'Rani Sati Dadi Jhunjhunu', hi: 'रानी सती दादी झुंझुनूं' }, { en: 'Dadi Maa Jhunjhunu wali', hi: 'दादी माँ झुंझुनूं वाली' }],
    hooks: [{ hi: 'जय दादी माँ 🙏', roman: 'Jai Dadi Maa 🙏' }, { hi: 'जय रानी सती दादी 🙏', roman: 'Jai Rani Sati Dadi 🙏' },
      { hi: 'झुंझुनूं वाली दादी के दर्शन 🙏', roman: 'Jhunjhunu wali Dadi ke darshan 🙏' }, { hi: 'दादी जी की कृपा बनी रहे 🙏', roman: 'Dadi ji ki kripa bani rahe 🙏' },
      { hi: 'श्रद्धा से बोलिए, जय दादी माँ 🙏', roman: 'Shraddha se boliye, Jai Dadi Maa 🙏' }],
    lead: [
      { big: 'जय दादी माँ', line: 'रानी सती दादी के दर्शन', tts: 'रानी सती दादी जी की कृपा आप पर सदा बनी रहे।', sub: 'Rani Sati Dadi ji ki kripa aap par sada bani rahe.' },
      { big: 'झुंझुनूं वाली दादी', line: 'दादी जी के दर्शन करें', tts: 'झुंझुनूं वाली दादी जी, सबकी झोली खुशियों से भरें।', sub: 'Jhunjhunu wali Dadi ji, sabki jholi khushiyon se bharein.' },
      { big: 'जय रानी सती दादी', line: 'दादी जी सबका मंगल करें', tts: 'दादी जी, आपके परिवार का सदा मंगल करें।', sub: 'Dadi ji, aapke parivaar ka sada mangal karein.' },
      { big: 'नारायणी दादी', line: 'दादी जी को नारायणी देवी भी कहते हैं', tts: 'मान्यता है, दादी जी को नारायणी देवी भी कहते हैं।', sub: 'Manyata hai, Dadi ji ko Narayani Devi bhi kehte hain.' },
    ],
    lines: [
      { big: 'दादी जी का दरबार', line: 'श्रद्धा से शीश झुकाएं', tts: 'दादी जी के दरबार में श्रद्धा से शीश झुकाइए।', sub: 'Dadi ji ke darbar mein shraddha se sheesh jhukaiye.' },
      { big: 'चुनरी और श्रृंगार', line: 'श्रद्धा की चुनरी, दादी के चरणों में', tts: 'श्रद्धा की चुनरी, दादी जी के चरणों में।', sub: 'Shraddha ki chunari, Dadi ji ke charanon mein.' },
      { big: 'झुंझुनूं धाम', line: 'राजस्थान के झुंझुनूं में दादी जी का मंदिर', tts: 'राजस्थान के झुंझुनूं में दादी जी का भव्य मंदिर है।', sub: 'Rajasthan ke Jhunjhunu mein Dadi ji ka bhavya mandir hai.' },
      { big: 'त्रिशूल के दर्शन', line: 'गर्भगृह में त्रिशूल की पूजा', tts: 'दादी जी के मंदिर में त्रिशूल की पूजा होती है।', sub: 'Dadi ji ke mandir mein trishul ki pooja hoti hai.' },
      { big: 'जय दादी माँ', line: 'दादी जी की कृपा सब पर बनी रहे', tts: 'जय दादी माँ! दादी जी की कृपा सब पर बनी रहे।', sub: 'Jai Dadi Maa! Dadi ji ki kripa sab par bani rahe.' },
      { big: 'दादी का आशीर्वाद', line: 'घर में सुख, शांति और प्रेम', tts: 'दादी जी का आशीर्वाद, घर में सुख और शांति लाए।', sub: 'Dadi ji ka ashirwad, ghar mein sukh aur shanti laaye.' },
    ],
    bank: 'rani-sati-dadi',
    pictures: {
      lead: [
        { file: 'trishul-sanctum-close', prompt: 'Close-up darshan of a silver trishul adorned with a red chunari with a gold border, a red bindi and a gold nath, red rose and marigold garlands, an ornate silver-framed sanctum, small brass diyas' },
        { file: 'trishul-sanctum-wide', prompt: 'A silver-framed sanctum with carved silver doors, a silver trishul draped in a red chunari in the centre, marigold and rose garlands, mirror mosaic walls, small brass diyas' },
        { file: 'aarti-thali-trishul', prompt: 'A brass aarti thali with small diyas, kumkum and rose petals before a silver sanctum with a trishul draped in a red chunari, warm golden light' },
      ],
      rest: [
        { file: 'facade-dawn', prompt: 'A multi-storey Shekhawati temple facade at dawn with arched jharokha balconies, mint-green and cream walls, small domes and saffron flags' },
        { file: 'mirror-mosaic-corridor', prompt: 'A temple corridor covered in glittering glass mirror mosaic of floral and geometric patterns, white marble floor, warm lamp light' },
        { file: 'shiva-statue-garden', prompt: 'A huge white statue of Lord Shiva in meditation in a green temple garden courtyard with white marble buildings, morning light' },
        { file: 'chunari-shringar-thali', prompt: 'A red chunari with a gold border folded on a brass thali with glass bangles, a sindoor box, a coconut in red cloth and marigold flowers' },
        { file: 'marble-hall-florals', prompt: 'A white marble temple hall with carved pillars, floral wall paintings and marigold torans, small brass diyas, morning light' },
        { file: 'folded-hands-roses', prompt: 'Close-up of devotee hands in prayer holding red rose petals, red bangles, a blurred silver sanctum with small diyas behind' },
      ],
    },
    wish: ['आपका दिन शुभ हो', 'जय दादी माँ, कृपा बनी रहे 🙏'],
    desc: 'Rani Sati Dadi ji (Jhunjhunu, Rajasthan) ke roz ke darshan aur jaikare; manyata hai ki Dadi ji ko Narayani Devi bhi kehte hain',
    hashtags: ['#RaniSatiDadi', '#JaiDadiMaa', '#Jhunjhunu', '#DadiMaa', '#RaniSatiDadiStatus'],
    tags: ['Jai Dadi Maa', 'Rani Sati Dadi Jhunjhunu', 'Jhunjhunu wali Dadi', 'Narayani Dadi', 'रानी सती दादी झुंझुनूं', 'जय दादी माँ', 'Dadi Maa status', 'Rani Sati Dadi darshan'],
  }),
  // Tida-Gela Dadi ("Teda Gela"), Dhandhan Dham (Dhandhan, Fatehpur tehsil, Sikar, Rajasthan). Real look (official site
  // dhandhandham.com, coordinator's research 30 Nov 2026): two near-identical carved white marble shrines, each with a
  // golden-yellow face (mukh), large dark eyes, a red bindi, a red chunari with gold embroidery over a red triangular
  // form, a small silver chhatra, rose and marigold garlands; the sisters are regarded as forms of Maa Durga. The
  // exterior picture is a neutral Shekhawati village temple, not an exact likeness. Search spellings (owner, 30 Nov
  // 2026): Teda Gela / Tida Gela / Teda Gila Dadi, Dhandhanwali Dadi, Dhandhan Dham, Dhandhan Sati Dadi ji, WhatsApp Status.
  'daily-dhandhan-sati-dadi': DT({
    key: 'daily-dhandhan-sati-dadi', slug: 'tida-gela-dadi-darshan', playlist: 'Dhandhan Dadi ji ke Darshan',
    deity: 'Tida Gela Dadi ji, Dhandhan Dham (Dhandhanwali Dadi, kul devi)', temple: 'dhandhan-sati-dadi', sati: true,
    canonical: { en: 'Teda Gela Dadi', hi: 'टीडा गेला दादी' },
    names: [{ en: 'Teda Gela Dadi', hi: 'टीडा गेला दादी' }, { en: 'Dhandhanwali Dadi WhatsApp', hi: 'धांधनवाली दादी व्हाट्सएप' },
      { en: 'Dhandhan Dham', hi: 'धांधन धाम दादी जी' }, { en: 'Dhandhan Sati Dadi ji', hi: 'धांधन सती दादी जी' },
      { en: 'Tida Gela Dadi', hi: 'टीडा गेला दादी' }, { en: 'Dhandhanwali Dadi', hi: 'धांधनवाली दादी' },
      { en: 'Jai Dhandhan wali Dadi', hi: 'जय धांधन वाली दादी' }, { en: 'Teda Gila Dadi Dhandhan', hi: 'टीडा गेला दादी धांधन' }],
    hooks: [{ hi: 'आदेश धांधनवाली 🙏', roman: 'Aadesh Dhandhanwali 🙏' }, { hi: 'जय धांधन वाली दादी 🙏', roman: 'Jai Dhandhan wali Dadi 🙏' },
      { hi: 'जय टीडा दादी, जय गेला दादी 🙏', roman: 'Jai Tida Dadi, Jai Gela Dadi 🙏' }, { hi: 'धांधन धाम के दर्शन 🙏', roman: 'Dhandhan Dham ke darshan 🙏' },
      { hi: 'जय दादी माँ 🙏', roman: 'Jai Dadi Maa 🙏' }],
    lead: [
      { big: 'जय धांधन वाली दादी', line: 'धांधन धाम के दर्शन', tts: 'धांधन वाली दादी जी की कृपा आप पर सदा बनी रहे।', sub: 'Dhandhan wali Dadi ji ki kripa aap par sada bani rahe.' },
      { big: 'आदेश धांधनवाली', line: 'टीडा दादी, गेला दादी की जय', tts: 'आदेश धांधनवाली! टीडा दादी और गेला दादी की जय।', sub: 'Aadesh Dhandhanwali! Tida Dadi aur Gela Dadi ki jai.' },
      { big: 'जय टीडा गेला दादी', line: 'दादी जी सबका मंगल करें', tts: 'टीडा गेला दादी जी, आपके परिवार का सदा मंगल करें।', sub: 'Tida Gela Dadi ji, aapke parivaar ka sada mangal karein.' },
      { big: 'धांधन धाम', line: 'धांधन, सीकर, राजस्थान', tts: 'राजस्थान के सीकर ज़िले के धांधन गाँव में दादी जी का धाम है।', sub: 'Rajasthan ke Sikar zile ke Dhandhan gaon mein Dadi ji ka dham hai.' },
    ],
    lines: [
      { big: 'दो दादी, एक धाम', line: 'टीडा दादी और गेला दादी का धाम', tts: 'मान्यता है, धांधन धाम में टीडा दादी और गेला दादी की पूजा होती है।', sub: 'Manyata hai, Dhandhan Dham mein Tida Dadi aur Gela Dadi ki pooja hoti hai.' },
      { big: 'माँ दुर्गा का रूप', line: 'दादी जी में माँ दुर्गा का रूप', tts: 'मान्यता है, दादी जी को माँ दुर्गा का रूप माना जाता है।', sub: 'Manyata hai, Dadi ji ko Maa Durga ka roop maana jata hai.' },
      { big: 'दादी जी का दरबार', line: 'श्रद्धा से शीश झुकाएं', tts: 'दादी जी के दरबार में श्रद्धा से शीश झुकाइए।', sub: 'Dadi ji ke darbar mein shraddha se sheesh jhukaiye.' },
      { big: 'लाल चुनरी', line: 'श्रद्धा की चुनरी, दादी के चरणों में', tts: 'श्रद्धा की लाल चुनरी, दादी जी के चरणों में।', sub: 'Shraddha ki laal chunari, Dadi ji ke charanon mein.' },
      { big: 'कौन ममतावाली?', line: 'धांधन वाली दादी माँ', tts: 'कौन ममतावाली? धांधन वाली दादी माँ!', sub: 'Kaun mamtawali? Dhandhan wali Dadi Maa!' },
      { big: 'जय दादी माँ', line: 'दादी जी की कृपा सब पर बनी रहे', tts: 'जय दादी माँ! दादी जी की कृपा सब पर बनी रहे।', sub: 'Jai Dadi Maa! Dadi ji ki kripa sab par bani rahe.' },
    ],
    bank: 'dhandhan-sati-dadi',
    pictures: {
      // frame 0: the pictures closest to the real form (a golden-yellow mukh on a red-chunari triangular form)
      lead: [
        { file: 'shrine-niche-close', prompt: 'Darshan of a stylised Rajasthani kul devi form in a carved white marble niche: a golden-yellow face with large dark eyes and a red bindi, a red chunari with gold sequins, a small silver chhatra, rose and marigold garlands' },
        { file: 'dark-two-shrines-kalash', prompt: 'Two carved white marble shrine niches glowing in warm gold light, each with a kul devi form in a red chunari with a golden-yellow face, two brass kalash lamps, a dark background' },
        { file: 'two-red-trishuls', prompt: 'Two red trishuls side by side draped with red chunaris with gold borders on a white marble altar, marigold garlands, small brass diyas' },
      ],
      rest: [
        { file: 'village-temple-dawn', prompt: 'A Shekhawati village temple with a white marble shikhara and saffron flags at dawn, golden desert sand and khejri trees' },
        { file: 'carved-canopy', prompt: 'An intricately carved ivory-white marble shrine canopy with a small silver chhatra, red rose and marigold garlands on both sides' },
        { file: 'chunari-gota-thali', prompt: 'A red chunari with gold gota and sequins folded on a brass thali with bangles, a sindoor box, a coconut in red cloth and marigolds' },
        { file: 'dark-sanctum-kalash', prompt: 'A glowing ornate sanctum in warm gold light with a kul devi form in a red chunari, two tall brass kalash lamps, a dark background' },
        { file: 'folded-hands-marigold', prompt: 'Close-up of devotee hands folded in prayer with yellow marigold flowers, red bangles, a blurred white marble shrine behind' },
        { file: 'marigold-steps-diyas', prompt: 'White marble temple steps at dusk with marigold garlands, a row of small brass diyas and rose petals, a carved doorway with a red curtain' },
      ],
    },
    wish: ['आपका दिन शुभ हो', 'जय धांधन वाली दादी, कृपा बनी रहे 🙏'],
    desc: 'Dhandhan Dham (Dhandhan, Sikar, Rajasthan) ki Tida Gela Dadi ji (Teda Gela Dadi, Dhandhanwali Dadi) ke roz ke darshan aur jaikare',
    hashtags: ['#TidaGelaDadi', '#DhandhanDham', '#DhandhanwaliDadi', '#TedaGelaDadi', '#DhandhanSatiDadi'],
    tags: ['Tida Gela Dadi', 'Teda Gila Dadi', 'Dhandhanwali Dadi', 'Dhandhanwali Dadi whatsapp status', 'Dhandhan Dham', 'Dhandhan Sati Dadi ji', 'धांधन धाम', 'धांधनवाली दादी'],
  }),
};

/**
 * THREE MORE Khatu Shyam ji status loops a day (owner, 10 Dec 2026: "Haan, badal do", on the question whether the weak
 * daily slots should give way to status / darshan): the jab Short 08:00 (~4 views), the kahani Short 13:00 (~8) and the
 * YouTube vichar card 09:00 (~7) stop after 10 Dec 2026; the format that works on normal days, the real-still Khatu
 * status loop (`shyamdaily`, ~153 views a Short, 23 Nov-6 Dec 2026), takes their places from 11 Dec 2026
 * (scripts/daily-darshan.mjs SERIES_FROM): `shyamkripa` 07:00, `shyamvachan` 13:00, `shyamsandhya` 21:00. The same real
 * pandal stills as `daily-khatu-shyam` (never "Khatu mandir"), each series rotated by its own `offset` so no still
 * repeats on one day (14 face + 9 other stills: faces 2n+0/4/8/11, others n+0/2/4/6); own names, hooks and lines, so
 * no two Shorts of a day share a title. Titles name Shyam Baba first, never a greeting ("Good Morning" / "सुप्रभात"
 * did 0.72x: validate.mjs).
 */
const khatuDaily = (o) => ({ ...DAILY_THEMES['daily-khatu-shyam'], ...o });
Object.assign(DAILY_THEMES, {
  'daily-khatu-kripa': khatuDaily({
    key: 'daily-khatu-kripa', slug: 'shyam-baba-kripa', offset: { face: 4, other: 2 },
    names: [{ en: 'Shyam Baba Kripa', hi: 'श्याम बाबा कृपा' }, { en: 'Khatu Wale Shyam', hi: 'खाटू वाले श्याम' }, { en: 'Shyam Dhani', hi: 'श्याम धणी' },
      { en: 'Lakhdatar Shyam Baba', hi: 'लखदातार श्याम बाबा' }, { en: 'Shyam Sarkar', hi: 'श्याम सरकार' }, { en: 'Shyam Baba Ashirwad', hi: 'श्याम बाबा आशीर्वाद' },
      { en: 'Shree Shyam', hi: 'श्री श्याम' }, { en: 'Shyam Baba Mehar', hi: 'श्याम बाबा मेहर' }],
    hooks: [{ hi: 'श्याम बाबा का आशीर्वाद 🙏', roman: 'Shyam Baba ka ashirwad 🙏' }, { hi: 'खाटू वाले श्याम की जय 🙏', roman: 'Khatu wale Shyam ki jai 🙏' },
      { hi: 'श्याम धणी सबका भला करें 🙏', roman: 'Shyam Dhani sabka bhala karein 🙏' }, { hi: 'लखदातार श्याम की कृपा 🙏', roman: 'Lakhdatar Shyam ki kripa 🙏' },
      { hi: 'श्याम सरकार की जय हो 🙏', roman: 'Shyam Sarkar ki jai ho 🙏' }],
    lead: [
      { big: 'श्याम बाबा की कृपा', line: 'आपका हर काम सफल हो', tts: 'श्याम बाबा की कृपा से आपका हर काम सफल हो।', sub: 'Shyam Baba ki kripa se aapka har kaam safal ho.' },
      { big: 'खाटू वाले श्याम', line: 'सबकी झोली भरने वाले', tts: 'खाटू वाले श्याम, सबकी झोली भरने वाले।', sub: 'Khatu wale Shyam, sabki jholi bharne wale.' },
      { big: 'श्याम धणी की जय', line: 'हर दिन बाबा के नाम', tts: 'श्याम धणी की जय! हर दिन बाबा के नाम।', sub: 'Shyam Dhani ki jai! Har din Baba ke naam.' },
      { big: 'लखदातार की जय', line: 'श्याम बाबा सदा सहाय', tts: 'लखदातार श्याम बाबा सदा आपके सहाय रहें।', sub: 'Lakhdatar Shyam Baba sada aapke sahay rahein.' },
      { big: 'श्याम सरकार', line: 'हारे का सहारा, सबका सहारा', tts: 'श्याम सरकार, हारे का सहारा, सबका सहारा।', sub: 'Shyam Sarkar, haare ka sahara, sabka sahara.' },
    ],
    lines: [
      { big: 'श्याम भरोसा', line: 'जिसका भरोसा श्याम, उसका कौन बिगाड़े काम', tts: 'जिसका भरोसा श्याम पर है, उसका काम कोई नहीं बिगाड़ सकता।', sub: 'Jiska bharosa Shyam par hai, uska kaam koi nahi bigaad sakta.' },
      { big: 'बाबा का साथ', line: 'हर कदम पर श्याम बाबा साथ हैं', tts: 'हर कदम पर श्याम बाबा आपके साथ हैं।', sub: 'Har kadam par Shyam Baba aapke saath hain.' },
      { big: 'मन में श्याम', line: 'हर सांस में जय श्री श्याम', tts: 'मन में श्याम, हर सांस में जय श्री श्याम।', sub: 'Man mein Shyam, har saans mein Jai Shree Shyam.' },
      { big: 'श्याम की ज्योत', line: 'घर में सुख, मन में शांति', tts: 'बाबा श्याम की ज्योत से घर में सुख और मन में शांति रहे।', sub: 'Baba Shyam ki jyot se ghar mein sukh aur man mein shanti rahe.' },
      { big: 'बाबा पर विश्वास', line: 'श्याम कभी हारने नहीं देते', tts: 'बाबा पर विश्वास रखिए, श्याम कभी हारने नहीं देते।', sub: 'Baba par vishwas rakhiye, Shyam kabhi haarne nahi dete.' },
      { big: 'श्याम शरण', line: 'शरण में आए, संकट दूर हुए', tts: 'जो भी श्याम की शरण में आया, उसके सब संकट दूर हुए।', sub: 'Jo bhi Shyam ki sharan mein aaya, uske sab sankat door hue.' },
    ],
    wish: ['आपका दिन शुभ हो', 'श्याम बाबा की कृपा बनी रहे 🙏'],
    desc: 'Shyam Baba (Khatu Shyam ji) ki kripa ka roz ka status: Shyam Dhani, Lakhdatar, Khatu wale Shyam',
    hashtags: ['#KhatuShyam', '#JaiShreeShyam', '#ShyamBaba', '#ShyamDhani', '#KhatuShyamStatus'],
    tags: ['Shyam Baba status', 'Khatu wale Shyam', 'Shyam Dhani status', 'Lakhdatar Shyam Baba', 'Khatu Shyam ji status', 'श्याम बाबा स्टेटस', 'खाटू वाले श्याम', 'Jai Shree Shyam'],
  }),
  'daily-khatu-vachan': khatuDaily({
    key: 'daily-khatu-vachan', slug: 'shyam-baba-anmol-vachan', offset: { face: 8, other: 4 },
    names: [{ en: 'Shyam Baba Suvichar', hi: 'श्याम बाबा सुविचार' }, { en: 'Khatu Shyam Suvichar', hi: 'खाटू श्याम सुविचार' },
      { en: 'Shyam Baba Anmol Vachan', hi: 'श्याम बाबा अनमोल वचन' }, { en: 'Shyam Bhakti Suvichar', hi: 'श्याम भक्ति सुविचार' },
      { en: 'Jai Shree Shyam Suvichar', hi: 'जय श्री श्याम सुविचार' },
      { en: 'Khatu Shyam Anmol Vachan', hi: 'खाटू श्याम अनमोल वचन' }, { en: 'Haare ka Sahara Suvichar', hi: 'हारे का सहारा सुविचार' }],
    hooks: [{ hi: 'श्याम बाबा का आज का विचार 🙏', roman: 'Shyam Baba ka aaj ka vichar 🙏' }, { hi: 'श्याम भक्ति का सुविचार 🙏', roman: 'Shyam bhakti ka suvichar 🙏' },
      { hi: 'खाटू श्याम: अनमोल वचन 🙏', roman: 'Khatu Shyam: anmol vachan 🙏' }, { hi: 'श्याम नाम की सीख 🙏', roman: 'Shyam naam ki seekh 🙏' },
      { hi: 'जय श्री श्याम: आज की सीख 🙏', roman: 'Jai Shree Shyam: aaj ki seekh 🙏' }],
    lead: [
      { big: 'श्याम सुविचार', line: 'हिम्मत मत हारिए, श्याम साथ हैं', tts: 'हारे का सहारा श्याम बाबा हैं, इसलिए कभी हिम्मत मत हारिए।', sub: 'Haare ka sahara Shyam Baba hain, isliye kabhi himmat mat haariye.' },
      { big: 'श्याम नाम', line: 'नाम में ही सबसे बड़ी शक्ति', tts: 'श्याम नाम में ही सबसे बड़ी शक्ति है।', sub: 'Shyam naam mein hi sabse badi shakti hai.' },
      { big: 'शीश का दान', line: 'त्याग से बड़ा कोई धर्म नहीं', tts: 'शीश के दानी श्याम बाबा की सीख, त्याग से बड़ा कोई धर्म नहीं।', sub: 'Sheesh ke daani Shyam Baba ki seekh, tyaag se bada koi dharm nahi.' },
      { big: 'श्याम भरोसा', line: 'भरोसा रखिए, समय बदलेगा', tts: 'श्याम बाबा पर भरोसा रखिए, समय ज़रूर बदलेगा।', sub: 'Shyam Baba par bharosa rakhiye, samay zaroor badlega.' },
      { big: 'जय श्री श्याम', line: 'सेवा में ही सच्ची भक्ति', tts: 'जय श्री श्याम! सेवा में ही सच्ची भक्ति है।', sub: 'Jai Shree Shyam! Seva mein hi sachchi bhakti hai.' },
    ],
    lines: [
      { big: 'धैर्य', line: 'बाबा के घर देर है, अंधेर नहीं', tts: 'बाबा के घर देर है, अंधेर नहीं।', sub: 'Baba ke ghar der hai, andher nahi.' },
      { big: 'विनम्रता', line: 'जो झुकता है, बाबा उसे उठाते हैं', tts: 'जो श्याम के आगे झुकता है, बाबा उसे उठा लेते हैं।', sub: 'Jo Shyam ke aage jhukta hai, Baba use utha lete hain.' },
      { big: 'आभार', line: 'जो मिला, बाबा की कृपा से मिला', tts: 'जो कुछ मिला है, बाबा की कृपा से मिला है।', sub: 'Jo kuch mila hai, Baba ki kripa se mila hai.' },
      { big: 'सच्ची भक्ति', line: 'मन साफ हो तो श्याम पास हैं', tts: 'मन साफ हो, तो श्याम बाबा हमेशा पास हैं।', sub: 'Man saaf ho, to Shyam Baba hamesha paas hain.' },
      { big: 'दान', line: 'देने वाला कभी खाली नहीं रहता', tts: 'लखदातार की सीख है, देने वाला कभी खाली नहीं रहता।', sub: 'Lakhdatar ki seekh hai, dene wala kabhi khaali nahi rehta.' },
      { big: 'हौसला', line: 'हार के बाद ही जीत आती है', tts: 'हार के बाद ही जीत आती है, श्याम पर भरोसा रखिए।', sub: 'Haar ke baad hi jeet aati hai, Shyam par bharosa rakhiye.' },
    ],
    desc: 'Shyam Baba (Khatu Shyam ji) se jude suvichar aur anmol vachan, roz ek: Haare ka Sahara, Sheesh ke Dani, Lakhdatar',
    hashtags: ['#KhatuShyam', '#JaiShreeShyam', '#ShyamBaba', '#Suvichar', '#KhatuShyamStatus'],
    tags: ['Shyam Baba suvichar', 'Khatu Shyam suvichar', 'Shyam Baba anmol vachan', 'Suvichar status', 'श्याम बाबा सुविचार', 'खाटू श्याम सुविचार', 'Jai Shree Shyam', 'Shyam Baba status'],
  }),
  'daily-khatu-sandhya': khatuDaily({
    key: 'daily-khatu-sandhya', slug: 'khatu-shyam-sandhya-darshan', offset: { face: 11, other: 6 },
    names: [{ en: 'Khatu Shyam Sandhya Darshan', hi: 'खाटू श्याम संध्या दर्शन' }, { en: 'Shyam Baba Jyot Darshan', hi: 'श्याम बाबा ज्योत दर्शन' },
      { en: 'Shyam Baba Sandhya Darshan', hi: 'श्याम बाबा संध्या दर्शन' }, { en: 'Khatu Naresh Sandhya Darshan', hi: 'खाटू नरेश संध्या दर्शन' },
      { en: 'Sheesh ke Dani Sandhya Darshan', hi: 'शीश के दानी संध्या दर्शन' },
      { en: 'Khatu Shyam Jyot Darshan', hi: 'खाटू श्याम ज्योत दर्शन' }, { en: 'Haare ka Sahara Sandhya Darshan', hi: 'हारे का सहारा संध्या दर्शन' }],
    hooks: [{ hi: 'श्याम बाबा के संध्या दर्शन 🙏', roman: 'Shyam Baba ke sandhya darshan 🙏' }, { hi: 'दिन भर का धन्यवाद, श्याम बाबा 🙏', roman: 'Din bhar ka dhanyavaad, Shyam Baba 🙏' },
      { hi: 'जय श्री श्याम, शुभ रात्रि 🙏', roman: 'Jai Shree Shyam, shubh ratri 🙏' }, { hi: 'खाटू नरेश की ज्योत के दर्शन 🙏', roman: 'Khatu Naresh ki jyot ke darshan 🙏' },
      { hi: 'शीश के दानी, सबकी रक्षा करें 🙏', roman: 'Sheesh ke Dani, sabki raksha karein 🙏' }],
    lead: [
      { big: 'संध्या दर्शन', line: 'श्याम बाबा के चरणों में', tts: 'दिन भर की थकान, श्याम बाबा के चरणों में।', sub: 'Din bhar ki thakaan, Shyam Baba ke charnon mein.' },
      { big: 'जय श्री श्याम', line: 'आज के दिन का धन्यवाद', tts: 'जय श्री श्याम! आज के सुंदर दिन के लिए बाबा का धन्यवाद।', sub: 'Jai Shree Shyam! Aaj ke sundar din ke liye Baba ka dhanyavaad.' },
      { big: 'शुभ रात्रि', line: 'श्याम बाबा रक्षा करें', tts: 'श्याम बाबा रात भर आपके परिवार की रक्षा करें।', sub: 'Shyam Baba raat bhar aapke parivar ki raksha karein.' },
      { big: 'अखंड ज्योत', line: 'बाबा की ज्योत, घर में उजाला', tts: 'श्याम बाबा की ज्योत से आपके घर में सदा उजाला रहे।', sub: 'Shyam Baba ki jyot se aapke ghar mein sada ujala rahe.' },
      { big: 'खाटू नरेश', line: 'चैन की नींद, सुख की सुबह', tts: 'खाटू नरेश की कृपा से चैन की नींद और सुख की सुबह मिले।', sub: 'Khatu Naresh ki kripa se chain ki neend aur sukh ki subah mile.' },
    ],
    lines: [
      { big: 'श्याम सुमिरन', line: 'सोने से पहले जय श्री श्याम', tts: 'सोने से पहले एक बार प्रेम से बोलिए, जय श्री श्याम।', sub: 'Sone se pehle ek baar prem se boliye, Jai Shree Shyam.' },
      { big: 'चिंता छोड़िए', line: 'कल की चिंता श्याम पर छोड़िए', tts: 'कल की चिंता श्याम बाबा पर छोड़ दीजिए।', sub: 'Kal ki chinta Shyam Baba par chhod dijiye.' },
      { big: 'बाबा का आभार', line: 'जो आज मिला, उसका आभार', tts: 'जो आज मिला, उसके लिए बाबा का आभार।', sub: 'Jo aaj mila, uske liye Baba ka aabhaar.' },
      { big: 'शांत मन', line: 'श्याम नाम से मन को शांति', tts: 'श्याम नाम से मन को शांति मिलती है।', sub: 'Shyam naam se man ko shanti milti hai.' },
      { big: 'परिवार पर कृपा', line: 'सब पर बाबा की छाया', tts: 'आपके पूरे परिवार पर बाबा श्याम की छाया बनी रहे।', sub: 'Aapke poore parivar par Baba Shyam ki chhaya bani rahe.' },
      { big: 'हारे का सहारा', line: 'हर नई सुबह, नई उम्मीद', tts: 'हारे का सहारा श्याम बाबा हर नई सुबह नई उम्मीद देते हैं।', sub: 'Haare ka sahara Shyam Baba har nayi subah nayi ummeed dete hain.' },
    ],
    wish: ['शुभ रात्रि', 'जय श्री श्याम, बाबा की कृपा बनी रहे 🙏'],
    desc: 'Shyam Baba (Khatu Shyam ji) ke sandhya darshan: din bhar ka dhanyavaad aur raat ki prarthana, Haare ka Sahara, Sheesh ke Dani',
    hashtags: ['#KhatuShyam', '#JaiShreeShyam', '#ShyamBaba', '#ShubhRatri', '#KhatuShyamStatus'],
    tags: ['Khatu Shyam sandhya darshan', 'Shyam Baba darshan', 'Shyam Baba night status', 'Jai Shree Shyam shubh ratri', 'श्याम बाबा संध्या दर्शन', 'खाटू श्याम दर्शन', 'शुभ रात्रि जय श्री श्याम', 'Khatu Shyam status'],
  }),
});

/**
 * Festival SPECIALS of a daily darshan series (scripts/daily-darshan.mjs SPECIALS): extra status loops for one utsav,
 * built from the series' own picture bank, one fixed hook + title + 3 texts per variant (k = 0, 1, 2), so no two
 * variants share a title, a hook or a picture set. Same rules as the series (sati-temple rules on the Dadi series:
 * darshan, temple, bhakti and the utsav greeting only; no history claim, never the act, a mela / yatra / procession /
 * amavasya, praise words or fire; the AI picture label; no AI bhajan).
 * A picture "real:<name>" is a REAL photo in footage/<series temple>/<name>.jpg (+ .licence.json; the owner's photos of 1
 * Dec 2026); the description then names which picture is real and keeps the AI label for the others.
 * Rani Sati Dadi Vivah Utsav, 2 Dec 2026: the owner's date (1 Dec 2026: "kal Rani Sati Dadi ka shaadi ka din hai, utsav
 * hoga, log status bhajan video khojenge"); web sources on the tithi disagree, so no tithi or history line is stated.
 */
export const SPECIAL_THEMES = {
  'rani-sati-vivah-utsav': {
    key: 'rani-sati-vivah-utsav', base: 'daily-rani-sati-dadi', slug: 'rani-sati-dadi-vivah-utsav',
    canonical: { en: 'Rani Sati Dadi Vivah Utsav', hi: 'रानी सती दादी विवाह उत्सव' },
    desc: 'रानी सती दादी विवाह उत्सव की बधाई: Rani Sati Dadi ji (Jhunjhunu, Rajasthan) ke Vivah Utsav par darshan aur jaikare',
    hashtags: ['#RaniSatiDadi', '#DadiVivahUtsav', '#JaiDadiMaa', '#Jhunjhunu', '#RaniSatiDadiStatus'],
    tags: ['Rani Sati Dadi Vivah Utsav 2026', 'Dadi ji Vivah Utsav status', 'Rani Sati Dadi status 2026', 'रानी सती दादी विवाह उत्सव की बधाई', 'दादी जी विवाह उत्सव', 'Jai Dadi Maa'],
    wish: ['विवाह उत्सव की बधाई', 'जय दादी माँ, कृपा बनी रहे 🙏'],
    variants: [
      {
        title: 'Rani Sati Dadi Vivah Utsav Status 2026 🙏 | दादी जी विवाह उत्सव स्टेटस वीडियो #Shorts',
        hook: { hi: 'दादी जी के विवाह उत्सव की बधाई 🙏', roman: 'Dadi ji ke Vivah Utsav ki badhai 🙏' },
        pictures: ['real:owner-shringar-01', 'chunari-shringar-thali', 'marble-hall-florals'],
        texts: [
          { big: 'जय दादी माँ', line: 'रानी सती दादी विवाह उत्सव', tts: 'रानी सती दादी जी के विवाह उत्सव की आपको और आपके परिवार को बधाई।', sub: 'Rani Sati Dadi ji ke Vivah Utsav ki aapko aur aapke parivaar ko badhai.' },
          { big: 'चुनरी और श्रृंगार', line: 'उत्सव पर श्रद्धा की चुनरी', tts: 'उत्सव के दिन, श्रद्धा की चुनरी दादी जी के चरणों में।', sub: 'Utsav ke din, shraddha ki chunari Dadi ji ke charanon mein.' },
          { big: 'दादी का आशीर्वाद', line: 'घर में सुख, शांति और खुशियाँ', tts: 'दादी जी का आशीर्वाद, हर घर में सुख, शांति और खुशियाँ लाए।', sub: 'Dadi ji ka ashirwad, har ghar mein sukh, shanti aur khushiyan laaye.' },
        ],
      },
      {
        title: 'Dadi ji Vivah Utsav Status 🙏 | रानी सती दादी विवाह उत्सव स्टेटस वीडियो #Shorts',
        hook: { hi: 'जय दादी माँ, मंगल विवाह उत्सव 🙏', roman: 'Jai Dadi Maa, mangal Vivah Utsav 🙏' },
        pictures: ['aarti-thali-trishul', 'real:owner-shringar-02', 'facade-dawn'],
        texts: [
          { big: 'मंगल उत्सव', line: 'झुंझुनूं वाली दादी जी की जय', tts: 'झुंझुनूं वाली दादी जी के मंगल उत्सव की बधाई।', sub: 'Jhunjhunu wali Dadi ji ke mangal utsav ki badhai.' },
          { big: 'दादी जी का दरबार', line: 'श्रद्धा से शीश झुकाएं', tts: 'विवाह उत्सव पर दादी जी के दरबार में श्रद्धा से शीश झुकाइए।', sub: 'Vivah Utsav par Dadi ji ke darbar mein shraddha se sheesh jhukaiye.' },
          { big: 'झुंझुनूं धाम', line: 'राजस्थान के झुंझुनूं में दादी जी का मंदिर', tts: 'राजस्थान के झुंझुनूं में दादी जी का भव्य मंदिर है।', sub: 'Rajasthan ke Jhunjhunu mein Dadi ji ka bhavya mandir hai.' },
        ],
      },
      {
        title: 'Rani Sati Dadi Vivah Utsav Badhai Status 🙏 | दादी जी विवाह उत्सव स्टेटस वीडियो #Shorts',
        hook: { hi: 'आज दादी जी का विवाह उत्सव 🙏', roman: 'Aaj Dadi ji ka Vivah Utsav 🙏' },
        pictures: ['trishul-sanctum-wide', 'chunari-shringar-thali', 'mirror-mosaic-corridor'],
        texts: [
          { big: 'विवाह उत्सव की बधाई', line: 'जय रानी सती दादी', tts: 'दादी जी के विवाह उत्सव पर, सबके घर में खुशियाँ आएं।', sub: 'Dadi ji ke Vivah Utsav par, sabke ghar mein khushiyan aayen.' },
          { big: 'उत्सव का श्रृंगार', line: 'लाल चुनरी, फूल और दीप', tts: 'लाल चुनरी, फूल और दीप, दादी जी के उत्सव का श्रृंगार।', sub: 'Laal chunari, phool aur deep, Dadi ji ke utsav ka shringar.' },
          { big: 'जय दादी माँ', line: 'दादी जी की कृपा सब पर बनी रहे', tts: 'जय दादी माँ! दादी जी की कृपा सब पर बनी रहे।', sub: 'Jai Dadi Maa! Dadi ji ki kripa sab par bani rahe.' },
        ],
      },
    ],
  },
};
