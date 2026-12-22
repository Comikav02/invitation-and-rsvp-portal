export interface MultilingualLanguage {
  code: string;
  label: string;
}

export interface ConfigType {
  celebrantName: Record<string, string>;
  monagramInitials: string;
  countdownTarget: string;
  weddingDate: Record<string, string>;
  weddingDateFormatted: Record<string, string>;
  weddingTime: Record<string, string>;
  venueName: Record<string, string>;
  venueLocation: Record<string, string>;
  venueDescription: Record<string, string>;
  addressQuery: string;
  formspreeId: string;
  googleSheetsRsvpUrl: string;
  backgroundMusicUrl: string;
  youtubeVideoId: string;
  telegramUrl: string;
  googleAnalyticsId?: string;
  sections: {
    audioPlayer: boolean;
    story: boolean;
    countdown: boolean;
    videoPreview: boolean;
    saveTheDate: boolean;
    timeline: boolean;
    gallery: boolean;
    location: boolean;
    memoryShare: boolean;
    guestbook: boolean;
    rsvpForm: boolean;
  };
  sectionOrder: string[];
  sectionConfigs: Record<string, {
    title: Record<string, string>;
    subtitle: Record<string, string>;
    showInNavBar?: boolean;
  }>;
  multilingual: {
    enabled: boolean;
    defaultLanguage: string;
    languages: MultilingualLanguage[];
  };
  timelineImages: Record<string, string[]>;
  heroImages: string[];
  introImages: {
    engagement: string;
    adventure: string;
  };
  galleryImages: Array<{
    id: string;
    url: string;
    category: string;
    title?: Record<string, string>;
    description?: Record<string, string>;
    badge?: Record<string, string>;
  }>;
  familyRegistryNotes: Array<{
    id: string;
    author: Record<string, string>;
    text: Record<string, string>;
    role: Record<string, string>;
  }>;
  translations: Record<string, any>;
  theme?: {
    primaryColor?: string;
    accentColor?: string;
    goldColor?: string;
    creamColor?: string;
    creamDarkColor?: string;
    sageColor?: string;
    sageLightColor?: string;
    primaryFont?: string;
    secondaryFont?: string;
    bodyFont?: string;
  };
}

export const DEFAULT_CONFIG: ConfigType = {
  celebrantName: { en: "Yuveen" },
  monagramInitials: "Y",
  countdownTarget: "2027-01-16T01:00:00Z",
  weddingDate: { en: "16 January 2027" },
  weddingDateFormatted: { en: "Saturday, 16 January 2027" },
  weddingTime: { en: "11:00 AM (AEST)" },
  venueName: { en: "Backyard of our home, 18 Chermside Street, Hendra" },
  venueLocation: { en: "Backyard of our home, 18 Chermside Street, Hendra" },
  venueDescription: {
    en: "Join us to celebrate Yuveen's 1st Birthday! Let's make her first birthday extra special together!"
  },
  addressQuery: "18 Chermside Street, Hendra",
  formspreeId: "xxxxxxxxx",
  googleSheetsRsvpUrl: "https://script.google.com/macros/s/AKffcfzfuUANOoVp_nqhz1aACI0S1Y717gFpPsWqgKrib-xviJtpfa6aq2RCFezD2uT-0NCT/exec",
  backgroundMusicUrl: "",
  youtubeVideoId: "",
  telegramUrl: "",
  googleAnalyticsId: "",
  sections: {
    audioPlayer: true,
    story: true,
    countdown: true,
    videoPreview: true,
    saveTheDate: true,
    timeline: true,
    gallery: true,
    location: true,
    memoryShare: true,
    guestbook: true,
    rsvpForm: true
  },
  sectionOrder: [
    "countdown",
    "videopreview",
    "savethedate",
    "location",
    "timeline",
    "gallery",
    "memoryshare",
    "guestbook",
    "rsvpform"
  ],
  sectionConfigs: {
    story: {
      title: { en: "Yuveen's Story" },
      subtitle: { en: "Our Little Fairy" },
      showInNavBar: false
    },
    countdown: {
      title: { en: "Counting Down" },
      subtitle: { en: "Until Yuveen Turns One" },
      showInNavBar: false
    },
    videopreview: {
      title: { en: "First Year Highlights" },
      subtitle: { en: "Magical Moments" },
      showInNavBar: false
    },
    savethedate: {
      title: { en: "Save the Date" },
      subtitle: { en: "A little fairy is turning One!\n16 January 2027" },
      showInNavBar: true
    },
    timeline: {
      title: { en: "Party Schedule" },
      subtitle: { en: "Order of Fun" },
      showInNavBar: false
    },
    gallery: {
      title: { en: "Little Fairy Moments" },
      subtitle: { en: "Yuveen's First Year" },
      showInNavBar: true
    },
    location: {
      title: { en: "Party Location" },
      subtitle: { en: "Backyard of our home" },
      showInNavBar: true
    },
    memoryshare: {
      title: { en: "Share Party Photos" },
      subtitle: { en: "Birthday Memory Box" },
      showInNavBar: false
    },
    guestbook: {
      title: { en: "Birthday Wishes" },
      subtitle: { en: "Leave a Wish for Yuveen" },
      showInNavBar: true
    },
    rsvpform: {
      title: { en: "Birthday RSVP" },
      subtitle: { en: "Kindly Respond" },
      showInNavBar: true
    }
  },
  multilingual: {
    enabled: true,
    defaultLanguage: "en",
    languages: [
      { code: "en", label: "EN" },
      { code: "am", label: "አማ" }
    ]
  },
  timelineImages: {
    t1: ["/images/timeline01.jpg"],
    t2: ["/images/timeline02.jpg"],
    t3: ["/images/timeline03.jpg"],
    t4: ["/images/timeline04.jpg"]
  },
  heroImages: [
    "/images/hero06.jpg",
    "/images/hero05.jpg",
    "/images/hero07.jpg",
    "/images/hero02.jpg"
  ],
  introImages: {
    engagement: "",
    adventure: ""
  },
  galleryImages: [
    { 
      id: "gal-1", 
      url: "/images/gallery01.jpg", 
      category: "moments",
      title: { en: "Warm Sunlit Smiles", am: "ጣፋጭ ፈገግታዎች" },
      description: { en: "Captured in Addis Ababa, 2025", am: "አዲስ አበባ፣ ፳፻፲፯ ዓ.ም የተቀረጸ" },
      badge: { en: "MOMENTS", am: "ትዝታዎች" }
    },
    { 
      id: "gal-2", 
      url: "/images/gallery02.jpg", 
      category: "adventure",
      title: { en: "Spontaneous Adventures", am: "የጉዞዎቻችን ትዝታ" },
      description: { en: "Our favorite road trips", am: "ልዩ የጉዞ ትዝታዎቻችን" },
      badge: { en: "ADVENTURE", am: "ጉዞዎች" }
    },
    { 
      id: "gal-3", 
      url: "/images/gallery03.jpg", 
      category: "engagement",
      title: { en: "A Golden Promise We Made", am: "የእጮኝነት የተቀደሰ ኪዳን" },
      description: { en: "The sunset of our love", am: "ከአድማስ ባሻገር" },
      badge: { en: "ENGAGEMENT", am: "የእጮኝነት ጊዜ" }
    },
    { 
      id: "gal-4", 
      url: "/images/gallery04.jpg", 
      category: "adventure",
      title: { en: "Exploring Scenic Horizons Together", am: "በጋራ ህይወትን ስንቃኝ" },
      description: { en: "Nature escape", am: "የተፈጥሮ ውበት" },
      badge: { en: "ADVENTURE", am: "ጉዞዎች" }
    },
    { 
      id: "gal-5", 
      url: "/images/gallery05.jpg", 
      category: "moments",
      title: { en: "Gazing Into Our Beautiful Future", am: "ወደ ብሩህ ተስፋችን ስንመለከት" },
      description: { en: "Forever in your eyes", am: "ከአይንህ ስር" },
      badge: { en: "MOMENTS", am: "ትዝታዎች" }
    },
    { 
      id: "gal-6", 
      url: "/images/gallery06.jpg", 
      category: "engagement",
      title: { en: "Everlasting Devotion & Faith", am: "ዘላለማዊ ፍቅርና እምነት" },
      description: { en: "The ring of promise", am: "የቃልኪዳኑ ቀለበት" },
      badge: { en: "ENGAGEMENT", am: "እጮኝነት" }
    },
    { 
      id: "gal-7", 
      url: "/images/gallery07.jpg", 
      category: "moments",
      title: { en: "Everyday Laughter & Coffee", am: "የዕለት ተዕለት ጣፋጭ ጨዋታ" },
      description: { en: "Coffee date morning", am: "የጠዋት ፈገግታ" },
      badge: { en: "MOMENTS", am: "ትዝታዎች" }
    },
    { 
      id: "gal-8", 
      url: "/images/gallery08.jpg", 
      category: "adventure",
      title: { en: "Golden Hour Mountain Escapes", am: "በተራሮች ላይ መሳቅና መጫወት" },
      description: { en: "Mount Entoto hills", am: "በእንጦጦ ኮረብቶች ላይ" },
      badge: { en: "ADVENTURE", am: "ጉዞዎች" }
    }
  ],
  familyRegistryNotes: [
    {
      id: "parent-1",
      author: { en: "With Love from Mummy & Daddy" },
      text: { en: "Our sweetest little fairy has brought so much sunshine, giggles, and wonder into our lives this past year. Let's make her first birthday extra special together!" },
      role: { en: "Yuveen's Parents" }
    },
    {
      id: "parent-2",
      author: { en: "Warm Wishes" },
      text: { en: "Leave a sweet birthday note on the left for little Yuveen to read and treasure as she grows up." },
      role: { en: "Birthday Wishes Book" }
    }
  ],
  translations: {
    common: {
      websiteTitle: { en: "Yuveen's 1st Birthday" },
      and: { en: "" },
      saveTheDate: { en: "Save the Date" },
      areGettingMarried: { en: "Join us to celebrate Yuveen's 1st Birthday" },
      rsvpBtn: { en: "RSVP NOW" },
      viewMap: { en: "View Map" },
      days: { en: "Days" },
      hours: { en: "Hours" },
      minutes: { en: "Minutes" },
      seconds: { en: "Seconds" },
      languageSelected: { en: "English" }
    },
    hero: {
      storyScroll: { en: "Party Details" },
      saveDate: { en: "A little fairy is turning One!" }
    },
    nav: {
      story: { en: "Story" },
      calendar: { en: "Save the Date" },
      timeline: { en: "Schedule" },
      gallery: { en: "Gallery" },
      location: { en: "Location" },
      guestbook: { en: "Birthday Wishes" },
      rsvp: { en: "RSVP" },
      rsvpQuick: { en: "RSVP Now" }
    },
    intro: {
      title: { en: "A little fairy is turning One!" },
      quote: { en: '"Let\'s make her first birthday extra special together!"' },
      para1: { en: "Join us in the backyard of our home to celebrate Yuveen's 1st Birthday with love, laughter, fairy-garden magic, and sweet treats." },
      readBtn: { en: "Read More" },
      closeBtn: { en: "Close" },
      photo1Caption: { en: "Our sweetest smile" },
      photo2Caption: { en: "Growing up so fast" },
      modalTitle: { en: "Yuveen's First Year" },
      modalBody1: { en: "<strong>One Magical Year:</strong> Twelve months of tiny giggles, happy milestones, and endless cuddles." },
      modalBody2: { en: "<strong>Come Celebrate:</strong> Saturday, 16 January 2027 at 11:00 AM in the backyard of our home, 18 Chermside Street, Hendra." },
      modalFooter: { en: '"Let\'s make her first birthday extra special together!"' },
      proposalSubtitle: { en: "FIRST SMILE // 01" },
      adventureSubtitle: { en: "MILESTONES // 02" },
      memoriesBadge: { en: "MEMORIES" },
      engagementTitle: { en: "First Year" },
      adventureTitle: { en: "Little Milestones" }
    },
    countdown: {
      heading: { en: "Until Yuveen Turns One" },
      headingHappilyMarried: { en: "Celebrating One Magical Year" },
      label: { en: "Counting Down" },
      days: { en: "Days" },
      hours: { en: "Hours" },
      minutes: { en: "Minutes" },
      seconds: { en: "Seconds" }
    },
    videoPreview: {
      label: { en: "First Year Highlights" },
      title: { en: "Magical Moments" },
      tagline: { en: "A sweet look back at Yuveen's very first year." }
    },
    calendar: {
      title: { en: "Save the Date" },
      heading: { en: "Kindly Respond" },
      sub: { en: "Please RSVP to help us plan Yuveen's 1st birthday party. Let's make her first birthday extra special together!" },
      monthsEth: {
        en: "Meskerem,Tikimt,Hidar,Tahsas,Tir,Yekatit,Megabit,Miazia,Ginbot,Sene,Hamle,Nehase,Pagume",
        am: "መስከረም,ጥቅምት,ኅዳር,ታኅሣሥ,ጥር,የካቲት,መጋቢት,ሚያዝያ,ግንቦት,ሰኔ,ሐምሌ,ነሐሴ,ጳጉሜ"
      },
      weekdays: {
        en: "Su,Mo,Tu,We,Th,Fr,Sa",
        am: "እሑ,ሰኞ,ማክ,ረቡ,ሐሙ,ዓር,ቅዳ"
      },
      addedSuccess: { en: "Added to calendar!" },
      addToCalendar: { en: "Add to Calendar" },
      downloadIcsTip: { en: "• Downloads .ics file" },
      weddingOf: { en: "1st Birthday Party" },
      sundayCelebration: { en: "Saturday, 16 January 2027 at 11:00 AM — Backyard of our home" },
      defaultSubtitle: { en: "Save the Sixteenth\nof January" }
    },
    timeline: {
      label: { en: "Party Schedule" },
      title: { en: "Order of Fun" },
      events: [
        {
          id: "t1",
          time: { en: "11:00 AM" },
          title: { en: "Welcome & Fairy Garden Arrival" },
          description: { en: "Come say hello and settle into the backyard garden." },
          iconName: "Heart"
        },
        {
          id: "t2",
          time: { en: "12:00 PM" },
          title: { en: "Birthday Lunch & Treats" },
          description: { en: "Enjoy casual bites, refreshing drinks, and sweet snacks." },
          iconName: "Utensils"
        },
        {
          id: "t3",
          time: { en: "1:00 PM" },
          title: { en: "Cake Cutting & Photos" },
          description: { en: "Sing Happy Birthday to Yuveen and capture special memories." },
          iconName: "Music"
        }
      ]
    },
    gallery: {
      label: { en: "Little Fairy Moments" },
      title: { en: "Yuveen's First Year" },
      all: { en: "View All" },
      engagement: { en: "Milestones" },
      adventure: { en: "Smiles" },
      moments: { en: "Fairy Garden" },
      of: { en: "of" },
      defaultImgTitle: { en: "Sweet Fairy Moment" },
      defaultImgDesc: { en: "A special memory from Yuveen's first year" },
      defaultImgTag: { en: "FIRST YEAR" },
      expandPhoto: { en: "View Photo" },
      archiveStatus: { en: "MOMENT {index} OF {total}" },
      lightboxHeader: { en: "Photo Preview" }
    },
    location: {
      label: { en: "Party Location" },
      title: { en: "Backyard of our home" },
      pinLabel: { en: "Dress Code: Casual Attire" },
      byCarLabel: { en: "Dress Code" },
      byCarText: { en: "Suggested colours: Beige, White, Blush Pink, Lavender, Sage Green." },
      addressLabel: { en: "Address" },
      interactiveMap: { en: "Interactive Map" },
      clickToLoad: { en: "Click below to load the map for 18 Chermside Street, Hendra" },
      showMapBtn: { en: "View Map" },
      dressCode: {
        label: { en: "Dress Code" },
        attire: { en: "Casual Attire" },
        coloursLabel: { en: "Suggested Colours" },
        colours: [
          { id: "beige", name: { en: "Beige" }, hex: "#E6D5C3" },
          { id: "white", name: { en: "White" }, hex: "#FFFFFF" },
          { id: "blush-pink", name: { en: "Blush Pink" }, hex: "#F4B6CF" },
          { id: "lavender", name: { en: "Lavender" }, hex: "#D7BCE8" },
          { id: "sage-green", name: { en: "Sage Green" }, hex: "#A9B98A" }
        ]
      }
    },
    memoryShare: {
      label: { en: "Share Party Photos" },
      title: { en: "Birthday Memory Box" },
      desc: { en: "Share your favourite snapshots from Yuveen's 1st birthday party with the family!" },
      btnText: { en: "Open Memory Box" },
      familyLabel: { en: "With Love" },
      familyTitle: { en: "Notes for Little Yuveen" },
      familyDesc: { en: "Sweet birthday wishes from family and friends celebrating her first year." },
      wishLabel: { en: "Birthday Wishes" },
      wishTitle: { en: "Leave a Wish for Yuveen" },
      wishDesc: { en: "Let's make her first birthday extra special together! Write a sweet note below for Yuveen." },
      inputName: { en: "Your Name" },
      inputEmail: { en: "Your Email Address" },
      inputWish: { en: "Your Birthday Wish" },
      placeholderName: { en: "e.g. Aunty Maya" },
      placeholderEmail: { en: "e.g. maya@example.com" },
      placeholderWish: { en: "Write your sweet birthday wish for Yuveen here..." },
      btnSend: { en: "Send Birthday Wish" },
      success: { en: "Birthday wish sent! Thank you for celebrating Yuveen." },
      sending: { en: "Sending Wish..." },
      errorGeneric: { en: "A network error occurred. Please try again." }
    },
    rsvpForm: {
      fullName: { en: "Full Name" },
      fullNamePl: { en: "e.g. Sarah Fernando" },
      email: { en: "Email Address" },
      attendingLabel: { en: "Will You Join the Party?" },
      attendingYes: { en: "Yes, We'll Be There!" },
      attendingNo: { en: "Sorry, Can't Make It" },
      bringingGuest: { en: "Coming with Family?" },
      withGuest: { en: "Family / Guest Included" },
      noGuest: { en: "Just Me" },
      partySize: { en: "Total Number of Guests" },
      dietary: { en: "Dietary Requirements" },
      dietaryPl: { en: "e.g. Nut-free, Vegetarian, None" },
      song: { en: "Kids / Party Song Request" },
      songPl: { en: "Song Title & Artist" },
      submit: { en: "Send Birthday RSVP" },
      successHeading: { en: "Thank You, {name}!" },
      successSub: { en: "Your birthday RSVP is recorded" },
      digitalPass: { en: "PARTY RSVP PASS" },
      digitalPassLabel: { en: "GUEST" },
      partyLabel: { en: "GUESTS" },
      dietaryLabel: { en: "DIETARY NOTES" },
      songLabel: { en: "SONG REQUEST" },
      editBtn: { en: "Edit RSVP" },
      saving: { en: "Sending RSVP..." },
      sheetStored: { en: "Sent to Yuveen's family" },
      localStored: { en: "Saved Offline (Demo Mode)" }
    }
  },
  theme: {
    primaryColor: "#2f4237",
    accentColor: "#C5A059",
    goldColor: "#C5A059",
    creamColor: "#FAF9F6",
    creamDarkColor: "#EAE7DF",
    sageColor: "#9A9587",
    sageLightColor: "#EAE7DF",
    primaryFont: "Playfair Display",
    secondaryFont: "Montserrat",
    bodyFont: "Source Serif 4"
  }
};

// Legacy support reference for unchanged components
export const CONFIG = DEFAULT_CONFIG;
