/*
  OPENWITHLOVE — Wedding Invitation Configuration
  Sample wedding details are for preview only; replace them before sharing a real invitation.
  Keep quotation marks and commas intact.
  Dates for the countdown must use ISO format: YYYY-MM-DDTHH:mm:ss (24-hour time).
  Media files (photos & music) go inside the assets/ folder, e.g. "assets/couple-hero.jpg".
*/
window.WEDDING_CONFIG = {
  couple: {
    partnerOne: "Aarav Mehta",
    partnerOneFamilyLine: "Son of Rajesh & Sunita Mehta",
    partnerOneDetails: [
      "B.Arch.",
      "Architect"
    ],
    partnerTwo: "Anaya Shah",
    partnerTwoFamilyLine: "Daughter of Amit & Kavita Shah",
    partnerTwoDetails: [
      "M.D.",
      "Pediatrician"
    ],
    shortNames: "Aarav & Anaya"
  },

  envelope: {
    stampText: "YOU ARE INVITED",
    sealTopText: "Tap",
    sealMiddleText: "to",
    sealBottomText: "open"
  },

  cover: {
    welcomeTop: "We are honored to welcome you to",
    welcomeSub: "the Wedding ceremony of",
    scrollLabel: "SCROLL"
  },

  welcome: {
    messageBeforeNames: "We are honored to welcome you to the\nWedding ceremony of",
    messageAfterNames: "As they begin their journey together in faith and love,\nwe thank you for being part of this blessed occasion"
  },

  event: {
    dateISO: "2027-02-20T18:00:00", // Target wedding date/time for countdown: YYYY-MM-DDTHH:mm:ss
    dateDisplay: "February 20, 2027",
    dayDisplay: "Saturday",
    timeDisplay: "6:00 PM",
    invitedEyebrow: "You're Invited!",
    scratchHeading: "Scratch to Reveal",
    revealedHeading: "Our forever begins",
    countdownHeadingLine1: "Counting Down to",
    countdownHeadingLine2: "Forever"
  },

  programTimeline: {
    heading: "Program Timeline",
    events: [
      {
        title: "Guest Arrival",
        dateTime: "February 20, 2027, 5:30 PM",
        note: "Join us for a warm welcome before the ceremony."
      },
      {
        title: "Wedding Ceremony",
        dateTime: "February 20, 2027, 6:00 PM",
        note: "Your presence will make our celebration complete."
      },
      {
        title: "Dinner & Reception",
        dateTime: "February 20, 2027, 8:00 PM",
        note: "Dinner, music, and an evening of celebration."
      }
    ]
  },

  venue: {
    heading: "Venue",
    name: "The Taj Mahal Palace",
    address: "Apollo Bunder, Colaba, Mumbai, Maharashtra 400001, India",
    mapURL: "https://maps.google.com/?q=The+Taj+Mahal+Palace+Mumbai", // Replace with your Google Maps link
    mapButtonLabel: "View on Google Maps",
    showIllustration: true
  },

  dressCode: {
    heading: "Dress Code",
    womenLabel: "Women",
    women: "Festive formal or traditional attire in soft or jewel tones",
    menLabel: "Men",
    men: "Suit or traditional formal attire"
  },

  preWeddingEvents: {
    heading: "Pre-Wedding Events",
    events: [
      {
        title: "Mehendi",
        dateTime: "February 18, 2027, 6:00 PM",
        location: "The Garden Courtyard, Mumbai"
      },
      {
        title: "Haldi",
        dateTime: "February 19, 2027, 10:30 AM",
        location: "Mehta Family Home, Mumbai"
      },
      {
        title: "Sangeet",
        dateTime: "February 19, 2027, 7:00 PM",
        location: "The Garden Courtyard, Mumbai"
      }
    ]
  },

  transportation: {
    heading: "Transportation",
    text: "Please arrange your preferred transport to the venue. Nearby parking and taxi services are available."
  },

  accommodation: {
    heading: "Accommodation",
    text: "Mumbai has a range of nearby hotels. Please contact the family if you would like help choosing accommodation."
  },

  gifts: {
    heading: "Gifts",
    text: "Your presence, love, and blessings are the greatest gifts we could ask for."
  },

  guestMessage: {
    heading: "Send a Message",
    nameLabel: "Your Name",
    namePlaceholder: "Your full name",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    attendingLabel: "Will you be attending?",
    attendingPlaceholder: "Select...",
    attendingOptions: [
      "Yes, joyfully attending",
      "No, unable to attend",
      "Maybe / will confirm soon"
    ],
    messageLabel: "Your Message",
    messagePlaceholder: "Write your wishes...",
    buttonLabel: "Send Message",
    receiverWhatsApp: "", // Optional: country code + digits only, e.g. "919876543210"
    receiverEmail: ""     // Optional: e.g. "rsvp@example.com"
  },

  closing: {
    line1: "We can't wait to",
    line2: "celebrate with you!",
    signature: "Aarav & Anaya",
    brandCredit: "Create your own wedding invitation",
    brandURL: "#"
  },

  media: {
    envelopeTexture: "assets/envelope-floral.jpg", // Photorealistic embossed floral paper (clear to use CSS pattern)
    invitationCover: "assets/invitation-cover.jpg", // Twilight palace archway artwork (clear to use CSS backdrop)
    coupleHero: "assets/couple-hero.jpg", // Sample wedding photo; replace with your own licensed image
    venuePhoto: "assets/venue-photo.jpg",
    music: "assets/wedding invitation-4.mp3"
  },

  language: {
    showToggle: true,
    defaultLang: "en",
    enLabel: "Urdu",
    urLabel: "English",
    // Optional custom Urdu translations for your placeholder names/details:
    urdu: {
      partnerOne: "",
      partnerOneFamilyLine: "",
      partnerTwo: "",
      partnerTwoFamilyLine: "",
      dateDisplay: "",
      dayDisplay: "",
      timeDisplay: "",
      venueName: "",
      venueAddress: "",
      transportationText: "",
      accommodationText: "",
      giftsText: ""
    }
  },

  theme: {
    blush: "#dfc0c5",
    blushLight: "#fbf7f7",
    rose: "#8b4750",
    roseDark: "#68353c",
    navy: "#0d2038",
    navyDeep: "#071426",
    gold: "#d4a85c",
    rust: "#9b3b26",
    ink: "#4d393d",
    paper: "#faf5f6"
  }
};
