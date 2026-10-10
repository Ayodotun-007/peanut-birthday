// ============================================================
//  🎂  EDIT THIS FILE TO PERSONALISE THE WHOLE SITE  🎂
// ------------------------------------------------------------
//  - Everything in [ square brackets ] is a LIST: add or remove
//    as many items as you like (keep the commas between them).
//  - Photos, videos and music go in the /public folder.
//    A photo saved as  public/photos/beach.jpg
//    is written here as       "photos/beach.jpg"
//  - Save the file and the browser updates by itself.
// ============================================================

const content = {
  // Text shown in the browser tab
  pageTitle: "A little surprise for Peanut 🥜",

  // The first name is the main one. Any extra names (nicknames)
  // take turns appearing under it on the birthday screen.
  names: ["Kamsi", "Peanut 🥜", "the drip lord 😎", "the birthday star ⭐"],

  // Who it's from (shown at the very end)
  from: "Dunni",

  // ---------- 🔒 PASSCODE ----------
  // Any code in this list unlocks the site. Digits only.
  // Codes can be different lengths (e.g. "1234" and "250803").
  passcodes: ["1912"],

  lock: {
    title: "Enter a passcode",
    subtitle: "only Peanut should know this one 🥜",
    unlockButton: "Unlock",
    unlockedText: "Unlocked ✨",

    // Shown one after another for each wrong try (loops back to the start)
    wrongMessages: [
      "WRONG PASSCODE!",
      "Nope. Try again 😤",
      "Again?? Are you even trying",
      "Peanut… you don't know your own code?? 😭",
    ],

    // Hints start appearing after this many wrong tries
    hintsAfter: 2,
    // One new hint per wrong try. The last hint keeps showing.
    hints: [
      "Hint: it's 4 digits 🤫",
      "Hint: it starts with 19… 👀",
      "Okay fine… it's 1 9 1 2 😭",
    ],
  },

  // ---------- 🐶 "DO YOU WANNA SEE IT?" ----------
  ask: {
    question: "Hey! I know I'm a day late, but I made something for you… wanna see it?",
    yes: "Yes",
    // The "No" button runs away this many times before it can be pressed
    noDodges: 4,
    // The "No" button's text changes each time it runs away
    noLabels: ["No", "nope", "you sure?", "can't catch me 😝", "fine… no"],

    refusedTitle: "SERIOUSLY?! how dare you hmph",
    refusedButton: "Go back",

    yesTitle: "That's my favourite answer 🌻",
    yesButton: "Click",
  },

  // ---------- 🎉 BIRTHDAY REVEAL ----------
  reveal: {
    title: "Happy Birthday",
    akaPrefix: "a.k.a.",
    photo: "photos/kamsi-smile.jpg", // put "" to hide it
    photoFocus: "", // which part stays in the square, e.g. "top" or "50% 20%"
    photoCaption: "17 & iconic ⭐",
    button: "Next",
  },

  // ---------- 🎁 MENU ----------
  // You can reorder or remove items. The "id" must stay one of:
  // "gallery", "letter", "music"
  menu: {
    title: "click on each item to open",
    items: [
      { id: "gallery", emoji: "📷", label: "Memories" },
      { id: "letter", emoji: "💌", label: "A letter" },
      { id: "music", emoji: "📼", label: "Our song" },
    ],
    button: "Next",
  },

  // ---------- 📷 GALLERY ----------
  // Add as many as you like. Videos work too (.mp4 / .webm / .mov).
  // The grid crops photos into squares. If a head or face gets cut off,
  // add  focus: "50% 20%"  (smaller 2nd number = keep more of the top).
  // Tapping a photo always shows the whole thing, uncropped.
  gallery: {
    title: "Memories",
    searchText: "Peanut being iconic 🥜",
    photos: [
      { src: "photos/kamsi-fit.jpg", caption: "the fit was fitting 😮‍💨", focus: "50% 18%" },
      { src: "photos/kamsi-glasses.jpg", caption: "serious-study-face era 🤓" },
      { src: "photos/kamsi-smile.jpg", caption: "THAT smile 😁" },
      { src: "photos/aurafarming-1.mp4", caption: "Aura farming with the drip lord 😎" },
      { src: "photos/aurafarming-2.mp4", caption: "Aura farming with the drip lord" },
    ],
  },

  // ---------- 💌 LETTER ----------
  letter: {
    envelopeText: "You've got mail 💌",
    greeting: "Happy Birthday! 🥳",
    // One string per paragraph. Add as many as you want.
    paragraphs: [
      "Wishing you a long, happy life and every good thing life has to offer.",
      "It’s crazy to think we’ve technically been on each other's Snapchat since December with me just casually replying to your stories now and then. Then out of nowhere, one random reply turned into us talking every single day without fail.",
      "Fast forward to now, and you're officially one of my closest online friends (who I occasionally call \"peanut\" because... well, we both know how that started).",
      "I hope this birthday brings you all the happiness, good vibes, and sweet moments you deserve. Have the best day! 🎉",
    ],
    signoff: "Love always,",
    signature: "Dunni 💛",
  },

  // ---------- 📼 MUSIC ----------
  music: {
    src: "music/song.mp3", // put your song in public/music/
    title: "Ice Cream",
    artist: "Artist name",
    // When the music starts: "unlock" (right after the passcode)
    // or "reveal" (when the Happy Birthday screen appears)
    startOn: "reveal",
  },

  // ---------- 🌟 ENDING ----------
  ending: {
    // Each line fades in one after another
    lines: [
      "May 17 bring you all the good things",
      "you've been waiting for 💌",
    ],
    replayButton: "Watch again",
  },

  // ---------- 🖼️ MASCOT ----------
  // null = use the built-in cartoon puppy.
  // Or use your own picture for every screen:  mascot: "photos/dog.png",
  // Or a different picture per mood:
  //   mascot: { happy: "photos/dog-happy.png", love: "photos/dog-love.png",
  //             angry: "photos/dog-angry.png", confused: "photos/dog-confused.png" },
  mascot: null,

  // ---------- 🎨 COLOURS ----------
  theme: {
    yellow: "#FFF3B0",
    stripe: "#FFF9DC",
    lavender: "#C9B6F2",
    lavenderDark: "#A88BE6",
    purple: "#5B3FA0",
    pink: "#FF8FAB",
    ink: "#3B2A5C",
  },
};

export default content;
