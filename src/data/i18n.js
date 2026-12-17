/*
 * All words on the site, in three languages.
 * Service names in Malayalam and Tamil also show the English word underneath (`en` key),
 * because many customers know the service by its English name.
 */

export const LANGS = [
  { code: 'en', label: 'English', htmlLang: 'en-IN' },
  { code: 'ml', label: 'മലയാളം', htmlLang: 'ml' },
  { code: 'ta', label: 'தமிழ்', htmlLang: 'ta' },
]

const SERVICE_EN = {
  haircut: 'Haircut',
  trim: 'Beard Trimming',
  shave: 'Shaving',
  facial: 'Facial',
  detan: 'De-Tan',
  colour: 'Hair Colour',
}

export const T = {
  en: {
    brandName: 'Devi Vilas GenZ Beauty Parlour',
    brandSub: 'GenZ Beauty Parlour',
    onlyMen: 'Only for men',
    langLabel: 'Choose language',
    textSize: 'Text size',
    smaller: 'Smaller text',
    bigger: 'Bigger text',
    navPrices: 'Prices',
    navHome: 'Home service',
    navVisit: 'Shop timing',

    heroTitle: 'A neat haircut at a fair price.',
    heroText:
      'Haircut, beard trimming, shaving, facial, de-tan and hair colour. Come to our shop — or we will come to your home.',
    call: 'Call now',
    whatsapp: 'WhatsApp',
    seePrices: 'See prices',
    callLine: 'Call us:',

    trust: ['New blade for every person', 'Clean towel every time', 'Fixed, fair prices'],

    pricesTitle: 'Our prices',
    pricesNote: 'Simple prices. No hidden charges.',
    atShop: 'At shop',
    atHome: 'At home',
    homePriceNote: 'Home price does not include petrol charge.',

    homeTitle: 'We come to your home',
    homeText: 'Useful for elders, patients, or anyone who cannot come to the shop.',
    stepsTitle: 'How to book',
    steps: [
      'Call us on 95857 68384',
      'Tell us the service you want and your address',
      'Our barber comes to your home with all the tools',
    ],
    homeRuleTitle: 'Home service price',
    homeRule: 'Shop price + ₹50 for each service + petrol charge',
    petrolNote: 'Petrol charge depends on the distance. We will tell you on the phone before we come.',
    bookHome: 'Call to book home service',
    waHomeText: 'Hello Devi Vilas, I want to book a home service.',
    waShopText: 'Hello Devi Vilas, I have a question.',

    calcTitle: 'Check your total',
    calcHelp: 'Tap the services you want. The total is shown below.',
    selected: 'Selected',
    totalShop: 'Total at shop',
    totalHome: 'Total at home',
    plusPetrol: '+ petrol charge',
    nothing: 'Tap a service above to see the total.',
    clear: 'Clear all',

    visitTitle: 'Visit our shop',
    hoursTitle: 'Timing',
    hours: 'Every day · 9:00 AM to 8:30 PM',
    walkin: 'No booking needed. Just walk in.',
    addressTitle: 'Address',
    address: 'Near the Bus Stand, Main Road',

    footer: 'Devi Vilas GenZ Beauty Parlour · Only for men',

    services: {
      haircut: { name: 'Haircut', desc: 'Any style you like, finished neatly.' },
      trim: { name: 'Beard Trimming', desc: 'Beard and moustache shaped and trimmed.' },
      shave: { name: 'Shaving', desc: 'Smooth, clean shave with a new blade.' },
      facial: { name: 'Facial', desc: 'Cleans the face and gives a fresh look.' },
      detan: { name: 'De-Tan', desc: 'Removes sun tan from face and neck.' },
      colour: { name: 'Hair Colour', desc: 'Covers grey hair. Black or brown.' },
    },
  },

  ml: {
    brandName: 'ദേവി വിലാസ് GenZ ബ്യൂട്ടി പാർലർ',
    brandSub: 'GenZ ബ്യൂട്ടി പാർലർ',
    onlyMen: 'പുരുഷന്മാർക്ക് മാത്രം',
    langLabel: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
    textSize: 'അക്ഷര വലിപ്പം',
    smaller: 'അക്ഷരം ചെറുതാക്കുക',
    bigger: 'അക്ഷരം വലുതാക്കുക',
    navPrices: 'നിരക്കുകൾ',
    navHome: 'വീട്ടിൽ സർവീസ്',
    navVisit: 'കടയുടെ സമയം',

    heroTitle: 'ന്യായമായ വിലയിൽ വൃത്തിയുള്ള ഹെയർകട്ട്.',
    heroText:
      'ഹെയർകട്ട്, താടി ട്രിമ്മിംഗ്, ഷേവിംഗ്, ഫേഷ്യൽ, ഡീ-ടാൻ, ഹെയർ കളർ. കടയിൽ വരൂ — അല്ലെങ്കിൽ ഞങ്ങൾ നിങ്ങളുടെ വീട്ടിൽ വരാം.',
    call: 'ഇപ്പോൾ വിളിക്കൂ',
    whatsapp: 'വാട്ട്സ്ആപ്പ്',
    seePrices: 'നിരക്കുകൾ കാണുക',
    callLine: 'വിളിക്കേണ്ട നമ്പർ:',

    trust: ['ഓരോരുത്തർക്കും പുതിയ ബ്ലേഡ്', 'എപ്പോഴും വൃത്തിയുള്ള ടവൽ', 'നിശ്ചിതവും ന്യായവുമായ വില'],

    pricesTitle: 'ഞങ്ങളുടെ നിരക്കുകൾ',
    pricesNote: 'ലളിതമായ നിരക്കുകൾ. മറഞ്ഞ ചാർജുകൾ ഇല്ല.',
    atShop: 'കടയിൽ',
    atHome: 'വീട്ടിൽ',
    homePriceNote: 'വീട്ടിലെ നിരക്കിൽ പെട്രോൾ ചാർജ് ചേർത്തിട്ടില്ല.',

    homeTitle: 'ഞങ്ങൾ നിങ്ങളുടെ വീട്ടിൽ വരും',
    homeText: 'പ്രായമായവർക്കും രോഗികൾക്കും കടയിൽ വരാൻ പറ്റാത്ത ആർക്കും സൗകര്യം.',
    stepsTitle: 'ബുക്ക് ചെയ്യുന്ന വിധം',
    steps: [
      '95857 68384 എന്ന നമ്പറിൽ വിളിക്കുക',
      'വേണ്ട സർവീസും നിങ്ങളുടെ വിലാസവും പറയുക',
      'ഞങ്ങളുടെ ബാർബർ എല്ലാ ഉപകരണങ്ങളുമായി വീട്ടിൽ എത്തും',
    ],
    homeRuleTitle: 'വീട്ടിൽ സർവീസ് നിരക്ക്',
    homeRule: 'കടയിലെ നിരക്ക് + ഓരോ സർവീസിനും ₹50 + പെട്രോൾ ചാർജ്',
    petrolNote: 'പെട്രോൾ ചാർജ് ദൂരം അനുസരിച്ചാണ്. വരുന്നതിന് മുമ്പ് ഫോണിൽ പറയും.',
    bookHome: 'വീട്ടിൽ സർവീസിന് വിളിക്കൂ',
    waHomeText: 'നമസ്കാരം ദേവി വിലാസ്, എനിക്ക് വീട്ടിൽ സർവീസ് ബുക്ക് ചെയ്യണം.',
    waShopText: 'നമസ്കാരം ദേവി വിലാസ്, ഒരു കാര്യം ചോദിക്കാനുണ്ട്.',

    calcTitle: 'ആകെ തുക നോക്കാം',
    calcHelp: 'വേണ്ട സർവീസുകളിൽ തൊടുക. ആകെ തുക താഴെ കാണാം.',
    selected: 'തിരഞ്ഞെടുത്തു',
    totalShop: 'കടയിൽ ആകെ',
    totalHome: 'വീട്ടിൽ ആകെ',
    plusPetrol: '+ പെട്രോൾ ചാർജ്',
    nothing: 'ആകെ തുക കാണാൻ മുകളിൽ ഒരു സർവീസിൽ തൊടുക.',
    clear: 'എല്ലാം മാറ്റുക',

    visitTitle: 'ഞങ്ങളുടെ കടയിലേക്ക് വരൂ',
    hoursTitle: 'സമയം',
    hours: 'എല്ലാ ദിവസവും · രാവിലെ 9:00 മുതൽ രാത്രി 8:30 വരെ',
    walkin: 'ബുക്കിംഗ് വേണ്ട. നേരിട്ട് വരാം.',
    addressTitle: 'വിലാസം',
    address: 'ബസ് സ്റ്റാൻഡിന് സമീപം, മെയിൻ റോഡ്',

    footer: 'ദേവി വിലാസ് GenZ ബ്യൂട്ടി പാർലർ · പുരുഷന്മാർക്ക് മാത്രം',

    services: {
      haircut: { name: 'ഹെയർകട്ട്', desc: 'ഇഷ്ടമുള്ള സ്റ്റൈലിൽ, വൃത്തിയായി.' },
      trim: { name: 'താടി ട്രിമ്മിംഗ്', desc: 'താടിയും മീശയും ഭംഗിയായി ഒതുക്കുന്നു.' },
      shave: { name: 'ഷേവിംഗ്', desc: 'പുതിയ ബ്ലേഡ് കൊണ്ട് വൃത്തിയുള്ള ഷേവ്.' },
      facial: { name: 'ഫേഷ്യൽ', desc: 'മുഖം വൃത്തിയാക്കി പുതുമ നൽകുന്നു.' },
      detan: { name: 'ഡീ-ടാൻ', desc: 'മുഖത്തെയും കഴുത്തിലെയും വെയിൽ കരുവാളിപ്പ് മാറ്റുന്നു.' },
      colour: { name: 'ഹെയർ കളർ', desc: 'നരച്ച മുടി മറയ്ക്കുന്നു. കറുപ്പ് അല്ലെങ്കിൽ ബ്രൗൺ.' },
    },
  },

  ta: {
    brandName: 'தேவி விலாஸ் GenZ பியூட்டி பார்லர்',
    brandSub: 'GenZ பியூட்டி பார்லர்',
    onlyMen: 'ஆண்களுக்கு மட்டும்',
    langLabel: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    textSize: 'எழுத்து அளவு',
    smaller: 'எழுத்தைச் சிறிதாக்கு',
    bigger: 'எழுத்தைப் பெரிதாக்கு',
    navPrices: 'விலைகள்',
    navHome: 'வீட்டு சேவை',
    navVisit: 'கடை நேரம்',

    heroTitle: 'நியாயமான விலையில் நேர்த்தியான முடி வெட்டு.',
    heroText:
      'முடி வெட்டு, தாடி டிரிம்மிங், ஷேவிங், ஃபேஷியல், டி-டேன், ஹேர் கலர். கடைக்கு வாருங்கள் — அல்லது நாங்கள் உங்கள் வீட்டுக்கு வருகிறோம்.',
    call: 'இப்போது அழைக்கவும்',
    whatsapp: 'வாட்ஸ்அப்',
    seePrices: 'விலைகளைப் பார்க்க',
    callLine: 'அழைக்க வேண்டிய எண்:',

    trust: ['ஒவ்வொருவருக்கும் புதிய பிளேடு', 'எப்போதும் சுத்தமான டவல்', 'நிலையான, நியாயமான விலை'],

    pricesTitle: 'எங்கள் விலைகள்',
    pricesNote: 'எளிய விலைகள். மறைமுக கட்டணம் இல்லை.',
    atShop: 'கடையில்',
    atHome: 'வீட்டில்',
    homePriceNote: 'வீட்டு விலையில் பெட்ரோல் கட்டணம் சேர்க்கப்படவில்லை.',

    homeTitle: 'நாங்கள் உங்கள் வீட்டுக்கு வருகிறோம்',
    homeText: 'பெரியவர்கள், நோயாளிகள், கடைக்கு வர முடியாத எவருக்கும் வசதி.',
    stepsTitle: 'முன்பதிவு செய்வது எப்படி',
    steps: [
      '95857 68384 என்ற எண்ணில் அழைக்கவும்',
      'தேவையான சேவையையும் உங்கள் முகவரியையும் சொல்லுங்கள்',
      'எங்கள் பார்பர் எல்லா கருவிகளுடனும் உங்கள் வீட்டுக்கு வருவார்',
    ],
    homeRuleTitle: 'வீட்டு சேவை விலை',
    homeRule: 'கடை விலை + ஒவ்வொரு சேவைக்கும் ₹50 + பெட்ரோல் கட்டணம்',
    petrolNote: 'பெட்ரோல் கட்டணம் தூரத்தைப் பொறுத்தது. வருவதற்கு முன் போனில் சொல்வோம்.',
    bookHome: 'வீட்டு சேவைக்கு அழைக்கவும்',
    waHomeText: 'வணக்கம் தேவி விலாஸ், நான் வீட்டு சேவை பதிவு செய்ய விரும்புகிறேன்.',
    waShopText: 'வணக்கம் தேவி விலாஸ், ஒரு கேள்வி உள்ளது.',

    calcTitle: 'மொத்த தொகையைப் பாருங்கள்',
    calcHelp: 'தேவையான சேவைகளைத் தொடுங்கள். மொத்தம் கீழே தெரியும்.',
    selected: 'தேர்ந்தெடுக்கப்பட்டது',
    totalShop: 'கடையில் மொத்தம்',
    totalHome: 'வீட்டில் மொத்தம்',
    plusPetrol: '+ பெட்ரோல் கட்டணம்',
    nothing: 'மொத்தம் பார்க்க மேலே ஒரு சேவையைத் தொடுங்கள்.',
    clear: 'எல்லாம் நீக்கு',

    visitTitle: 'எங்கள் கடைக்கு வாருங்கள்',
    hoursTitle: 'நேரம்',
    hours: 'எல்லா நாட்களும் · காலை 9:00 முதல் இரவு 8:30 வரை',
    walkin: 'முன்பதிவு தேவையில்லை. நேரடியாக வரலாம்.',
    addressTitle: 'முகவரி',
    address: 'பேருந்து நிலையம் அருகில், மெயின் ரோடு',

    footer: 'தேவி விலாஸ் GenZ பியூட்டி பார்லர் · ஆண்களுக்கு மட்டும்',

    services: {
      haircut: { name: 'முடி வெட்டுதல்', desc: 'நீங்கள் விரும்பும் ஸ்டைலில், நேர்த்தியாக.' },
      trim: { name: 'தாடி டிரிம்மிங்', desc: 'தாடி, மீசையை அழகாக சீர் செய்கிறோம்.' },
      shave: { name: 'ஷேவிங்', desc: 'புதிய பிளேடில் சுத்தமான ஷேவ்.' },
      facial: { name: 'ஃபேஷியல்', desc: 'முகத்தை சுத்தம் செய்து புத்துணர்ச்சி தரும்.' },
      detan: { name: 'டி-டேன்', desc: 'முகம், கழுத்தில் உள்ள வெயில் கருமையை நீக்கும்.' },
      colour: { name: 'ஹேர் கலர்', desc: 'நரை முடியை மறைக்கும். கருப்பு அல்லது பிரவுன்.' },
    },
  },
}

export const serviceEnglish = (id) => SERVICE_EN[id]
