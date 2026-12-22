import { Injectable, computed, signal } from '@angular/core';

export type LangCode = 'en' | 'hi';

const DICT = {
  en: {
    works: 'Works',
    skills: 'Skills',
    hobbies: 'Hobbies',
    list: 'List',
    contactMe: 'Contact me',
    goToList: 'Go to the list',
    preferReading: 'Prefer reading?',
    pressToSail: 'Press to set sail',
    diveIn: 'Dive in',
    goAshore: 'Go ashore',
    surface: '↑ Surface',
    nextStop: 'Next stop →',
    map: 'Map',
    controlsSail: 'or arrow keys to steer',
    controlsWalk: 'forward & back · A D turn · Shift run · M map',
    viewProject: 'View project →',
    openProject: 'Open project →',
    backToWorld: '← Back to the world',
    allProjects: 'All projects',
    techUsed: 'Technologies used',
    docked: 'DOCKED',
    islandOf: 'ISLAND',
    of: 'OF',
    passionsFound: 'Passions found',
    howToGetThere: 'How do you want to get there?',
    sailThere: 'Sail there',
    goStraight: 'Go straight there',
    writeToMe: 'Write to me',
    send: 'Send',
    howBuilt: 'How this site is built',
    skillsTitle: 'Skills',
    skillsSub: 'Dive beneath the sailboat to discover my Java Spring Boot & Angular stack!',
    hobbiesTitle: 'Hobbies',
    hobbiesSub: 'Step ashore to explore my engineering passions, café stops & roots!',
    heroLine1: 'Sauban Adil Khan,',
    heroLine2: 'full-stack engineer',
    heroSub: 'Java Spring Boot & Angular — building apps that shine!'
  },
  hi: {
    works: 'प्रोजेक्ट्स',
    skills: 'स्किल्स',
    hobbies: 'शौक',
    list: 'लिस्ट',
    contactMe: 'संपर्क करें',
    goToList: 'लिस्ट देखें',
    preferReading: 'पढ़ना पसंद है?',
    pressToSail: 'सफ़र शुरू करें',
    diveIn: 'गोता लगाएं',
    goAshore: 'किनारे चलें',
    surface: '↑ ऊपर जाएं',
    nextStop: 'अगला पड़ाव →',
    map: 'नक्शा',
    controlsSail: 'या एरो कीज़ से चलाएं',
    controlsWalk: 'आगे/पीछे · A D मुड़ें · Shift दौड़ें · M नक्शा',
    viewProject: 'प्रोजेक्ट देखें →',
    openProject: 'प्रोजेक्ट खोलें →',
    backToWorld: '← दुनिया में लौटें',
    allProjects: 'सभी प्रोजेक्ट्स',
    techUsed: 'इस्तेमाल की गई तकनीक',
    docked: 'किनारे लगे',
    islandOf: 'द्वीप',
    of: 'में से',
    passionsFound: 'शौक मिले',
    howToGetThere: 'आप कैसे जाना चाहेंगे?',
    sailThere: 'नाव से जाएं',
    goStraight: 'सीधे जाएं',
    writeToMe: 'संदेश लिखें',
    send: 'भेजें',
    howBuilt: 'यह साइट कैसे बनी',
    skillsTitle: 'स्किल्स',
    skillsSub: 'Java Spring Boot और Angular स्टैक देखने के लिए गोता लगाएं!',
    hobbiesTitle: 'शौक',
    hobbiesSub: 'मेरे कोडिंग पैशन, कॉफ़ी स्टॉप और सफ़र को करीब से देखें!',
    heroLine1: 'सौबान आदिल खान,',
    heroLine2: 'फुल-स्टैक इंजीनियर',
    heroSub: 'Java Spring Boot और Angular — बेहतरीन वेब ऐप्स बनाना!'
  }
} as const;

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly lang = signal<LangCode>('en');
  readonly t = computed(() => DICT[this.lang()]);

  setLang(code: LangCode): void {
    this.lang.set(code);
  }
}
