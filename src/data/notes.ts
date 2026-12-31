export type NoteKey =
  | 'new-year'
  | 'missing'
  | 'overthinking'
  | 'angry'
  | 'bored'
  | 'sad'
  | 'latenight'
  | 'emergency';

export type MoodCardKey =
  | 'missing'
  | 'overthinking'
  | 'angry'
  | 'bored'
  | 'sad'
  | 'latenight';

export type StickerMotion = 'breathe' | 'sway' | 'pout' | 'dance' | 'hug' | 'float';

export interface NoteContent {
  key: NoteKey;
  title: string;
  paragraphs: string[];
  signature?: string;
  image: string;
  downloadName: string;
  imageAlt: string;
  fallbackMood: MoodCardKey;
  motion: StickerMotion;
}

export interface MoodCardItem {
  key: MoodCardKey;
  title: string;
  hint: string;
  variant: 'beige' | 'blush';
  image: string;
  imageAlt: string;
  motion: StickerMotion;
}

// Mapped to the exact uploaded GIF files copied into /public/
const MISSING_GIF = '/bubu-sad.gif';
const OVERTHINKING_GIF = '/sad-bubu.gif';
const ANGRY_GIF = '/bubu-angry.gif';
const BORED_GIF = '/peach-goma-peach.gif';
const HUG_SAD_GIF = '/bubu-cry-bubu-sad.gif';
const LATENIGHT_GIF = '/blessed-friday-blessed-friday-morning.gif';
const EMERGENCY_HUG_GIF = '/hug.gif';
const NEW_YEAR_GIF = '/i-love-you-kiss.gif';

export const MOOD_CARDS: MoodCardItem[] = [
  {
    key: 'missing',
    title: 'Missing me? 🥺💗',
    hint: 'Aww meri betuu... open note',
    variant: 'beige',
    image: MISSING_GIF,
    imageAlt: 'Cute sad teddy bear missing you',
    motion: 'breathe',
  },
  {
    key: 'overthinking',
    title: 'Overthinking ho rahi hai? 🧸',
    hint: 'Calm your mind... open note',
    variant: 'blush',
    image: OVERTHINKING_GIF,
    imageAlt: 'Cute comforting teddy bear',
    motion: 'sway',
  },
  {
    key: 'angry',
    title: 'Gussa aa raha hai? 😭',
    hint: 'Angry bird! open note',
    variant: 'blush',
    image: ANGRY_GIF,
    imageAlt: 'Cute angry pouting bear',
    motion: 'pout',
  },
  {
    key: 'bored',
    title: 'Bore ho rahi hu? 🤭',
    hint: "Let's play... open note",
    variant: 'beige',
    image: BORED_GIF,
    imageAlt: 'Cute playful peach goma cat',
    motion: 'dance',
  },
  {
    key: 'sad',
    title: 'Need a Hug / Sad feel ho raha hai 🫂',
    hint: 'I am always here... open note',
    variant: 'beige',
    image: HUG_SAD_GIF,
    imageAlt: 'Cute crying bear needing a hug',
    motion: 'hug',
  },
  {
    key: 'latenight',
    title: 'Late Night Thoughts 🌙',
    hint: 'For late nights... open note',
    variant: 'blush',
    image: LATENIGHT_GIF,
    imageAlt: 'Cozy late night bear GIF',
    motion: 'float',
  },
];

export const NOTES: Record<NoteKey, NoteContent> = {
  'new-year': {
    key: 'new-year',
    title: 'New Year 2027 🤍',
    paragraphs: [
      'Happy New Year 2027, Bhonduu Bachaa! 🤍',
      '2026 ki sabse pyaari cheez aap thi, aur 2027 mein bhi mujhe bas aap hi chahiye. Is naye saal mein jab bhi kabhi thoda sad feel ho, overthinking ho, ya meri yaad aaye—bas is chhote se corner mein aa jana.',
      'Aapko hamesha yaad rakhna hai ki aap akeli nahi ho, main hoon na aapko sambhalne ke liye. I hope ye naya saal aapke liye dher saari smiles, sukoon, aur hamari aur bhi khoobsurat memories leke aaye.',
    ],
    signature: 'Always yours, Bittu 🫂',
    image: NEW_YEAR_GIF,
    downloadName: 'i-love-you-kiss.gif',
    imageAlt: 'Cute I love you kiss GIF',
    fallbackMood: 'sad',
    motion: 'hug',
  },
  missing: {
    key: 'missing',
    title: 'Missing me? 🥺💗',
    paragraphs: [
      'Areyyy meri betuuu kya huaaa meri pillu kooo 🥺💕 Meri yaad aa rahi hai kyaaa? Awww meri bachiii idhar dekhooo, mai yahi hu. Pata hai mujhe bhi na aapse baatein karne ka bahut mann karta hai, bas aapko pareshan karu aur aapki cute cute baatein sunta rahu hehe 😭💗',
      'Betaaa dekho kabhi kabhi hum baat nahi kar paate iska matlab ye thodi na hai ki hum ek dusre ko yaad nahi karte. Aap apna kaam karo, padhai karo aur apna dhyan rakho. Mai bhi yahi chahta hu ki meri betuu apne din mein khush rahe. Aur jab bhi time milega hum aaram se baatein karenge na jaanu 🥹🫶🏻',
      'Accha ek kaam karo aankhein band karo aur imagine karo ki mai aapko kitna pareshan kar raha hu abhi 😭😆 Aur aap mujhe daant rahi ho ki bas karo pagal ladke. Hehe mujhe pata hai aap aisa hi karogi. I wish abhi aapse mil pata aur thodi der aapke saath baith pata. Miss you meri rasmalaiii 💗',
    ],
    image: MISSING_GIF,
    downloadName: 'bubu-sad.gif',
    imageAlt: 'Cute sad teddy bear missing you',
    fallbackMood: 'missing',
    motion: 'breathe',
  },
  overthinking: {
    key: 'overthinking',
    title: 'Overthinking ho rahi hai? 🧸',
    paragraphs: [
      'Betuuu ek baat batao mujhe aise itna sab sochne se kya hoga meri jaan? 🥺 Aapko pata hai na kabhi kabhi dimag chhoti si baat ko bhi bahut bada bana deta hai. Lekin har soch sach nahi hoti betaa. Isiliye please khud ko itna stress mat diya karo meri bachiii 💗',
      'Aur suno meri jaan agar koi baat pareshan kar rahi hai na toh mujhe bata diya karo. Aapko khud se hi har cheez ka answer nikalne ki zarurat nahi hai. Hum aaram se baat karenge, samjhenge aur jo bhi confusion hai use clear karenge. Bas bina mujhse pooche apne dimag mein kuch bhi assume mat kar lena pagal ladki 😭💕',
      'Dekho betuu life mein har din sab kuch perfect nahi hota aur har baat hamare according nahi hoti. Lekin iska matlab ye nahi ki aap apna sukoon hi kharab kar lo. Thoda relax karo, paani piyo aur apne mann ko aaram do. Aapki feelings important hain aur mai unhe samajhna chahta hu. Ab meri good girl thoda smile karo naaa 🥹💗',
    ],
    image: OVERTHINKING_GIF,
    downloadName: 'sad-bubu.gif',
    imageAlt: 'Cute comforting teddy bear',
    fallbackMood: 'overthinking',
    motion: 'sway',
  },
  angry: {
    key: 'angry',
    title: 'Gussa aa raha hai? 😭',
    paragraphs: [
      'Areyyy areyyy kya huaaa meri betuuu kooo 😭 Kiski baat pe itna gussa aa raha hai madam ji? Accha baba pehle mujhe batao toh sahi. Aapki baat sunne ke liye aapka pagal ladka present hai hehe. Itna gussa lekar mat baitha karo meri angry bird 😭💕',
      'Accha dekho agar meri kisi baat se aapko bura laga hai toh mujhe honestly batao na betuu. Mai aapki baat samajhna chahta hu. Aisa nahi hai ki har baar mai hi sahi hounga. Kabhi mujhse bhi galti ho sakti hai aur mai use sudharna bhi chahta hu. Bas aap chup rehkar khud ko pareshan mat kiya karo jaanu 🥺',
      'Waise ek baat bolu meri gusse wali rasmalai 😭😆 Aap gussa bhi hoti ho na toh mujhe samajh nahi aata aapko kaise manau. Kabhi cute baatein karu toh bhi madam ka gussa khatam nahi hota hehe. Accha chalo aaj aapki marzi, pehle aapki baat sununga fir aapko hasane ki koshish karunga 🤭💗',
    ],
    image: ANGRY_GIF,
    downloadName: 'bubu-angry.gif',
    imageAlt: 'Cute angry pouting bear',
    fallbackMood: 'angry',
    motion: 'pout',
  },
  bored: {
    key: 'bored',
    title: 'Bore ho rahi hu? 🤭',
    paragraphs: [
      'Areyyy meri betuuu bore ho rahi hai kyaaa 😭 Itni saari duniya mein aur koi kaam nahi mila kya meri bachiii ko? Chalo koi nahi aaj aapka entertainment department mai sambhalta hu. Aap bas aaram se baitho aur mujhe batao kya karna hai hehe 🤭💕',
      'Accha chalo ek game khelte hain. Mai aapse random questions puchunga aur aapko bina zyada soche answer dena hai. Pehla question agar hum dono ko ek poora din saath spend karne mile toh aap kya plan banaogi? Aur haan madam ji boring answer nahi chalega 😭😆',
      'Waise betuu kabhi kabhi na mujhe lagta hai hum dono ko ek alag hi duniya bana leni chahiye jaha bas random baatein ho, hasi mazaak ho, ek dusre ko pareshan karna ho aur koi tension hi na ho 😭💕 Aapki bakbak aur meri pagalpan wali harkatein. Kya mast combination hoga na hehe 🫶🏻',
    ],
    image: BORED_GIF,
    downloadName: 'peach-goma-peach.gif',
    imageAlt: 'Cute playful peach goma cat',
    fallbackMood: 'bored',
    motion: 'dance',
  },
  sad: {
    key: 'sad',
    title: 'Need a Hug / Sad feel ho raha hai 🫂',
    paragraphs: [
      'Awww meri bachiii kya hua betuuu 🥺 Aaj meri jaan thodi udaas lag rahi hai kya? Idhar aao ek bahut tight sa virtual huggg 🫂💕 Kabhi kabhi na bina kisi reason ke bhi mann udaas ho jata hai aur ye theek hai. Aapko har waqt khush rehne ka pressure lene ki zarurat nahi hai jaanu.',
      'Dekho betaa agar kuch hua hai toh mujhe bata sakti ho aur agar abhi batane ka mann nahi hai toh koi baat nahi. Mai aapko force nahi karunga. Aap jitna comfortable feel karo utna hi share karna. Bas apni feelings ko ignore mat karna aur khud ko blame bhi mat karna meri pillu 🥺💗',
      'Aur meri jaan ek baat yaad rakhna, aapko har cheez akele handle karne ki zarurat nahi hai. Kabhi mann ho toh baat kar lena, kabhi chup rehna ho toh aaram kar lena. Apna favourite song suno, thoda relax karo aur khud ko time do. Meri betuu ki happiness bhi important hai. I hope aapka mann thoda halka ho jaye 🥹🫂💕',
    ],
    image: HUG_SAD_GIF,
    downloadName: 'bubu-cry-bubu-sad.gif',
    imageAlt: 'Cute crying bear needing a hug',
    fallbackMood: 'sad',
    motion: 'hug',
  },
  latenight: {
    key: 'latenight',
    title: 'Late Night Thoughts 🌙',
    paragraphs: [
      'Betuuu soyi nahi abhi tak? 👀 Pata hai raat ko na dimag kuch zyada hi active ho jata hai. Kabhi purani baatein yaad aati hain toh kabhi future ke baare mein sochne lagte hain. Lekin meri jaan har baat ko aaj hi solve karna zaroori nahi hai. Kuch cheezon ko waqt ke saath samajhna bhi theek hota hai 🥺🌙',
      'Aur suno meri bachiii, jo beet gaya uske liye khud ko baar baar pareshan mat kiya karo. Jo aane wala hai uski tension mein aaj ka sukoon mat khona. Abhi aapke paas aaj ka din hai aur aapko apna dhyan rakhna hai. Dheere dheere sab seekhenge, grow karenge aur apne dreams ke liye mehnat karenge na 💗',
      'Accha ab meri rasmalai phone side mein rakho aur aaram se so jao. Kal ek naya din hoga, nayi baatein hongi aur naye moments honge. Aur haan sone se pehle itna yaad rakhna ki aapki chhoti chhoti khushiyan bhi important hain. Good night meri betuuu, sweet dreams. Apna bahut saara dhyan rakhna. Love youuu so muchhh 🥹💕🌙',
    ],
    image: LATENIGHT_GIF,
    downloadName: 'blessed-friday-blessed-friday-morning.gif',
    imageAlt: 'Cozy late night bear GIF',
    fallbackMood: 'latenight',
    motion: 'float',
  },
  emergency: {
    key: 'emergency',
    title: 'Emergency Hug 🫂💖',
    paragraphs: [
      'Ekdum se sab kaam chhodo aur yeh samjho ki maine aapko abhi apni baahon mein ekdum kas ke pakad rakha hai! 🫂💕 Ek bahut lamba, warm aur tight sa virtual hug meri betuuu ke liye.',
      'Chahe stress ho, thakan ho, ya bas achanak se rona aa raha ho—aapko abhi is moment mein sirf warmth aur comfort chahiye, aur woh poori tarah aapke liye yahin hai. Deep breath lo jaanu, sab theek ho jayega.',
      'Jab bhi ready ho, mujhe ek text ya call kar dena. Tab tak apni aankhein band karo aur feel karo ki aap bilkul safe ho. Main hamesha aapke saath hoon, meri Bhonduu Bachaa. 🥹🤍',
    ],
    signature: 'Always right here, Bittu 🫶🏻',
    image: EMERGENCY_HUG_GIF,
    downloadName: 'hug.gif',
    imageAlt: 'Cute warm virtual hug GIF',
    fallbackMood: 'sad',
    motion: 'hug',
  },
};
