export type Bi = { hi: string; en: string };

// ⚠️ Replace with REAL upcoming events. The banner hides itself when no date is in the future.
export const upcomingEvents: { title: Bi; place: Bi; date: string }[] = [
  {
    title: { hi: 'श्री राम स्थापना दिवस महोत्सव', en: 'Shri Ram Sthapana Diwas Mahotsav' },
    place: { hi: 'हरि हर नगर, फंदा कला, भोपाल', en: 'Hari Har Nagar, Phanda Kala, Bhopal' },
    date: '2027-01-11T09:00:00+05:30', // sample date: confirm with the committee
  },
];

// ⚠️ Sample times: replace with the temple's real aarti timings.
export const aartiSchedule: { name: Bi; time: Bi; note?: Bi }[] = [
  { name: { hi: 'प्रातः आरती', en: 'Morning Aarti' }, time: { hi: 'प्रातः 6:30 बजे', en: '6:30 AM' } },
  { name: { hi: 'मध्याह्न आरती', en: 'Afternoon Aarti' }, time: { hi: 'दोपहर 12:00 बजे', en: '12:00 PM' } },
  { name: { hi: 'संध्या आरती', en: 'Evening Aarti' }, time: { hi: 'सायं 7:00 बजे', en: '7:00 PM' } },
  {
    name: { hi: 'शयन आरती', en: 'Shayan Aarti' },
    time: { hi: 'रात्रि 9:30 बजे', en: '9:30 PM' },
    note: { hi: 'विशेष पर्वों पर समय बदल सकता है', en: 'Timing may change on special occasions' },
  },
];

// Aarti text: each item is either a stanza (lines) or the refrain (टेक).
export type AartiPart = { refrain: true } | { refrain?: false; lines: string[] };

export const aartiTitle: Bi = {
  hi: 'आरती श्री देवनारायण जी की',
  en: 'Aarti of Shri Devnarayan Ji',
};

export const aartiRefrain = 'साँझ पड़ी दिन अस्त गयो… नारायण थारी आरती।';

export const aartiText: AartiPart[] = [
  {
    lines: [
      'साँझ पड़ी दिन अस्त गयो, दिन गयो रे',
      'भुवन मे थारी, चालर मोगर बाड़ा आई',
      'बालादेव उतारे रे नारायण थारी आरती।',
    ],
  },
  {
    lines: [
      'कमल फूल देव तुमने जन्म लियो है',
      'तुलसा रा क्यारा देव तुम रमण कियो',
      'बालादेव उतारे रे नारायण थारी आरती।',
    ],
  },
  {
    lines: [
      'कौन बधावे देव थारो धाम देवरो,',
      'कौन लगावे गेरीधाम बालादेव ----',
      'बिलू बाई ने बधायो देव थारो धाम देवरो,',
      'प्रजा लगावे गेरीधाम बालादेव ----',
    ],
  },
  {
    lines: [
      'कायन को देव थारो बनयो रे पालनो',
      'कायन डोर लगाई बालादेव ----',
      'चन्दन को देव थारो बनयो रे पालनो',
      'रेशम डोर लगाई बालादेव ----',
    ],
  },
  { refrain: true },
  {
    lines: [
      'बावन भैरू देव थारा साथ मे,',
      'बावन वीर देव थारा साथ मे',
      'चौंसठ योगिनी देव थारा साथ मे',
      'लाल माता देव थारी बेनोली रे',
      'विजयासन माता देव थारी बेनोली रे',
      'कालका माता देव थारी बेनोली रे',
      'कालभैरव देव थारा साथ मे बालादेव ----',
    ],
  },
  {
    lines: [
      'खेड़ापति बाबा देव थारा साथ मे',
      'भैंसासुर देव थारा साथ मे',
      'गऊ को दानी देव थारा साथ मे',
      'बालादेव ----',
    ],
  },
  { refrain: true },
  {
    lines: [
      'देव थारा हम देवरा, गाला रे गुगल धूप',
      'नारियल की हम भेंट चढ़ावा, पचमेवा रो',
      'भोग लगावा, दूध कटोरो चढ़ावा रे देव',
      'उतारे रे नारायण थारी आरती।',
    ],
  },
  {
    lines: [
      'कालाजी देव, देव थारा साथ मे, साहेराव',
      'देव थारा साथ मे, लोयागिल देव थारा साथ में,',
      'भोड़ाराव, भागेराव, मेन्दुराव, मदनराव',
      'देव थारा साथ मे बालादेव ----',
    ],
  },
  {
    lines: [
      'कायन को देव थारो बनयो रे बजूट्या',
      'कायन गादी लगाई बालादेव ----',
      'मत्यागिर चन्दन को देव थारो बनयो रे बजूट्या,',
      'मखमल गादी लगाई बालादेव ----',
    ],
  },
  {
    lines: [
      'कायन का देव थारा बन्या रे धुपाड़ा',
      'कायन दीप बनयो बालादेव ----',
      'मिट्टी का देव थारा बन्या रे धुपाड़ा',
      'गारारो दीप बनायो बालादेव,',
      'नागन बन की बाती बनाई है,',
      'सूर्या गाय रो घी छोड्यो बालादेव ----',
    ],
  },
  { refrain: true },
  {
    lines: [
      'काला-गौरा भैरू थारा साथी देव',
      'बालादेव उतारे रे नारायण थारी आरती।',
    ],
  },
  {
    lines: [
      'कायन की देव थारी बनी रे लकड़ीया',
      'कायन शैली बनाई बालादेव ----',
      'हरिया रे बाँस की देव थारी बनी रे लकड़ीया,',
      'शेषनाग की शैली बनाई बालादेव ----',
    ],
  },
  {
    lines: [
      'सवाई भोज मे देव तुमने जन्म लियो है,',
      'गोठ मे देव राजधानी,',
      'अवनपुरी मे मामारो गाँव देव,',
      'सोढम जी ससुराल बालादेव ----',
    ],
  },
  {
    lines: [
      'सुखी बावड़ी देव तुमने जल से भरी है',
      'सुखो बाग देव तुमने हरो कियो है',
      'दुधी तलई देव दुध भरी है,',
      'वज्रशीला का दो टुकड़ा किया है,',
      'तोड़यो वज्र किवाड़, राजा रा तोड़या बत्तीसा दाँत',
      'बालादेव उतारे रे नारायण थारी आरती!',
    ],
  },
];

// Fill these in later. Add as many items as you like.
export const historyIntro: Bi = {
  hi: 'देव नारायण भगवान राजस्थान और मध्य प्रदेश में पूजे जाने वाले महान लोक देवता हैं, जिन्हें भगवान विष्णु का अवतार माना जाता है।',
  en: 'Dev Narayan Bhagwan is a revered folk deity worshipped in Rajasthan and Madhya Pradesh, regarded as an avatar of Lord Vishnu.',
};

export const historyItems: { icon: string; title: Bi; text: Bi }[] = [
  { icon: '👶', title: { hi: 'जन्म और वंश', en: 'Birth & Lineage' }, text: { hi: 'यहाँ विवरण जोड़ें...', en: 'Add details here...' } },
  { icon: '⚔️', title: { hi: 'वीरता की गाथाएँ', en: 'Tales of Valour' }, text: { hi: 'यहाँ विवरण जोड़ें...', en: 'Add details here...' } },
  { icon: '✨', title: { hi: 'चमत्कार और लीलाएँ', en: 'Miracles & Leelas' }, text: { hi: 'यहाँ विवरण जोड़ें...', en: 'Add details here...' } },
  { icon: '📜', title: { hi: 'देवनारायण फड़ और कथा परंपरा', en: 'Phad & Katha Tradition' }, text: { hi: 'यहाँ विवरण जोड़ें...', en: 'Add details here...' } },
  { icon: '🛕', title: { hi: 'प्रमुख मंदिर', en: 'Major Temples' }, text: { hi: 'यहाँ विवरण जोड़ें...', en: 'Add details here...' } },
  { icon: '🙏', title: { hi: 'फंदा का देवनारायण मंदिर', en: 'Devnarayan Temple, Phanda' }, text: { hi: 'यहाँ विवरण जोड़ें...', en: 'Add details here...' } },
];
