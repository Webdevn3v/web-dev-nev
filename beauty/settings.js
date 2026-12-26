/* Beauty example for the Golden Hour style. Same template buyers get, with beauty words and photos. */
window.SETTINGS = {
  name: "Maya Ellis",
  initials: "ME",
  business: "Soft Crown Studio",
  role: "Curl Specialist",
  area: "Columbia, Maryland",
  phone: "+1 555 555 0164",
  email: "maya@example.com",
  address: { street: "", suite: "", city: "Columbia", state: "MD", zip: "" },
  photos: { portrait: "images/portrait.jpg", doorScene: "images/door-scene.jpg", about: "images/about.jpg" },
  colors: { accent: "#b5715c", accentLight: "#efc7b6" },
  links: { website: "website.html", door: "door.html", card: "card.html" },
  showCredit: true,

  door: {
    highlights: [
      ["Curls + Color", "All textures welcome"],
      ["Book by text", "Pick a time, tap send"],
      ["Soft Crown", "Columbia, Maryland"]
    ],
    question: "What are we doing today?",
    paths: [
      { label: "Book", title: "Book a chair.", style: "photo", image: "images/client-curls.jpg",
        text: "Know what you want? Text and pick a time.",
        button: "Pick a time",
        sheetTitle: "Let’s get you in.",
        sheetText: "Text is fastest. Say what you want and when you’re free.",
        actions: [["Text to book", "text", "Hi Maya, I’d like to book an appointment."], ["Call the studio", "call"], ["Email instead", "email", "Appointment Request"]] },
      { label: "Services", title: "See the menu.", style: "dark",
        text: "Cuts, color, treatments and nails, with prices.",
        button: "View services",
        sheetTitle: "What are you in the mood for?",
        sheetText: "Browse the menu or ask what suits your hair.",
        actions: [["See services", "website", "#properties"], ["Ask Maya what I need", "text", "Hi Maya, I’m not sure what to book. Can I send you a photo?"], ["Email a question", "email", "Service Question"]] },
      { label: "New Here", title: "First visit?", style: "photo", image: "images/studio.jpg",
        text: "Send a photo of your hair and a photo of the dream.",
        button: "Start here",
        sheetTitle: "Welcome in.",
        sheetText: "Come with your hair dry and in its natural state. We’ll talk first, then cut.",
        actions: [["Send Maya a photo", "text", "Hi Maya, I’m new! Here’s my hair and what I’m hoping for."], ["Meet Maya", "website", "#about"], ["Talk it through", "call"]] },
      { label: "Find Us", title: "Come see us.", style: "light",
        text: "Easy parking, good music, snacks.",
        footnote: "Columbia · Ellicott City · Laurel",
        button: "",
        sheetTitle: "On your way?",
        sheetText: "Get directions, or text if you’re running late.",
        actions: [["Get directions", "directions"], ["Text I’m running late", "text", "Hi Maya, I’m running a few minutes late!"], ["See the full site", "website"]] }
    ],
    liveTitle: "This Week",
    live: [
      { icon: "✂", title: "Open Chairs", subtitle: "4 times left this week",
        note: "Tap a time to start a text. Nothing sends until you say so.",
        times: ["Wed · 11:00", "Thu · 2:30", "Fri · 10:00", "Sat · 9:30"],
        timeMessage: "Hi Maya, is {time} still open?" },
      { icon: "✦", title: "Most Booked", subtitle: "Three favorites",
        cards: [
          { photo: "images/client-curls.jpg", kicker: "From $95", title: "Curl Cut", meta: "Cut dry · Wash · Style", action: ["Ask about this", "text", "Hi Maya, I’d like to know more about the Curl Cut."] },
          { photo: "images/color-day.jpg", kicker: "From $140", title: "Soft Color", meta: "Gloss · Tone · Style", action: ["Ask about this", "text", "Hi Maya, I’d like to know more about Soft Color."] },
          { photo: "images/nails.jpg", kicker: "From $45", title: "Gel Manicure", meta: "Shape · Color · Shine", action: ["Ask about this", "text", "Hi Maya, I’d like to know more about the Gel Manicure."] }
        ] }
    ]
  },

  website: {
    tagline: "Your curls, but having a really good day.",
    menuButton: "Book Now",
    introNavLabel: "Services",
    shortcuts: [
      ["✂", "Cuts", "Shaped dry.", "#buy"],
      ["◐", "Color", "Soft and glossy.", "#sell"],
      ["♡", "Maya", "Meet your stylist.", "#about"],
      ["✦", "Menu", "What we do.", "#properties"],
      ["☎", "Book", "Text is fastest.", "#contact"]
    ],
    stats: [["Curls", "All textures"], ["Color", "Soft and glossy"], ["Nails", "Same visit"]],
    intro: {
      title: "Big hair.\nNo stress.",
      text: "Curl cuts, soft color and nails in one calm chair.",
      byline: "With Maya Ellis · Soft Crown Studio",
      image: "images/maya.jpg",
      button: "See What’s New"
    },
    featured: {
      kicker: "The Studio",
      title: "Stay a while.",
      text: "One client at a time, so nobody rushes your hair. Bring a playlist or borrow ours.",
      image: "images/studio.jpg",
      quote: "One client at a time.",
      quoteBy: "Soft Crown Studio",
      button: ["Ask About a Visit", "email", "Studio Visit"]
    },
    sections: [
      { id: "buy", kicker: "Cuts", title: "Shaped for your curls.",
        text: "Cut dry, so you see the shape as it happens. You’ll leave knowing how to style it at home.",
        image: "images/client-curls.jpg", button: ["Book a Curl Cut", "text", "Hi Maya, I’d like to book a Curl Cut."] },
      { id: "sell", kicker: "Color", title: "Glow, not brass.",
        text: "Soft color that grows out gently. Send a photo first and you’ll get a price before you sit down.",
        image: "images/color-day.jpg", button: ["Ask About Color", "text", "Hi Maya, I’m thinking about color. Can I send you a photo?"] }
    ],
    about: {
      kicker: "Meet Maya",
      title: "Curly girl.\nCurl specialist.",
      paragraphs: [
        "Maya spent years being told her hair was “a lot.” Now a lot is the whole point.",
        "She starts every visit with a chat, cuts one curl at a time and shows you how to wear it on a normal Tuesday."
      ],
      tags: ["Curl Cuts", "Soft Color", "Gel Nails", "Columbia, MD"]
    },
    contact: { kicker: "Book", title: "Your chair’s ready.", text: "Text, call or email. Text is fastest." }
  }
};
