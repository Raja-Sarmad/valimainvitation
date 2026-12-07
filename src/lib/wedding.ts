/** Central place to change invite details later */
export const wedding = {
  title: "Hamza Sohail & Alishba Zahid",
  bride: {
    name: "Alishba Zahid",
    parents: "",
    relationLabel: "",
  },
  groom: {
    name: "Hamza Sohail",
    parents: "Mr & Mrs Sohail Mohammed",
    relationLabel: "BELOVED SON OF",
  },
  hostsLabel: "YOU ARE INVITED TO THE VALIMA RECEPTION OF",
  hosts: "MR & MRS SOHAIL MOHAMMED",
  greeting: "Dear Friends and Family",
  intro:
    "Come celebrate this special moment with us at the Valima Reception of Hamza Sohail & Alishba Zahid.",
  verse: {
    text: '"And We created you in pairs."',
    citation: "(Surah An-Naba 78:8)",
  },
  date: {
    day: "26",
    month: "December",
    year: "2026",
    eventAt: new Date(2026, 11, 26, 21, 0, 0),
  },
  timeline: [
    { time: "9:00 pm", label: "Gathering", icon: "/decor/timeline-icon-1.png" },
    { time: "9:30 pm", label: "Guest Welcome", icon: "/decor/timeline-icon-3.png" },
    { time: "10:00 pm", label: "Valima Reception", icon: "/decor/timeline-icon-2.png" },
    { time: "10:30 pm", label: "Dinner", icon: "/decor/timeline-icon-4.png" },
    { time: "11:00 pm", label: "Celebration", icon: "/decor/timeline-icon-5.png" },
  ],
  location: {
    cardImage: "/assets/location-card.png",
    mapsEmbed:
      "https://www.google.com/maps?q=The+Palm+Banquet+Commercial+4+Block+4+Block+1+Clifton+Karachi&output=embed",
    mapsLink:
      "https://www.google.com/maps?q=The+Palm+Banquet+Commercial+4+Block+4+Block+1+Clifton+Karachi",
  },
  dressCode: {
    title: "Dress Code",
    attire: "Formal / Traditional Attire",
    inviteLine: "We kindly invite our guests to dress in",
    shadesLine: "in soft pastel shades.",
    recommended: "Recommended shades",
    note:
      "Please avoid wearing beige, as it has been reserved for the bride and groom. Sage green is reserved exclusively for the bridesmaids.",
    illustration: "/decor/pastel-shades.png",
  },
  dua: {
    title: "Duʿāʾ",
    arabic1:
      "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    english1:
      "Our Lord, grant us from among our spouses and offspring comfort to our eyes, and make us an example for the righteous.",
    citation1: "— Qur’an 25:74",
    arabic2: "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    english2:
      "May Allah bless you both, shower His blessings upon you, and unite you in goodness.",
    citation2: "— Sunan Abī Dāwūd 2130",
  },
  contacts: [
    { name: "Mateen Ansari", phone: "0321 6391234" },
    { name: "Mr & Mrs Mohsin", phone: "" },
    { name: "Mr & Mrs Iqbal · Mr & Mrs Rizwan", phone: "" },
  ],
  rsvp: {
    buttonLabel: "RSVP",
    title: "Confirm your attendance",
    deadline: "Please RSVP by 20 December 2026",
    confirmHeading: "Confirm Your Attendance",
  },
  footer: {
    hope: "Hope to see you there",
    credit: "Designed with love",
  },
  assets: {
    envelope: "/assets/envelope-mw-v19.png",
    envelopeVideo: "/assets/envelope-open-mw-v19.mp4",
    bgVideo: "/assets/bg-video.mp4",
    bgMusic: "/assets/bg-music.mp3",
    welcomeNames: "/assets/welcome-names.png",
  },
} as const;
