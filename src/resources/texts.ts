const texts = {
  sectionOne: {
    headingAccent: "We Capture",
    headingLine1: "Every Moment",
    headingLine2: "Beautifully",
    description:
      "Our job is to catch every second, so you and your loved ones can just let go and live in the moment.",
    button: "Get in Touch",
  },
  movingTextBanner: {
    textItems: [
      "Newborn",
      "Maternity",
      "Events",
      "Weddings",
      "Engagements",
      "Portraits",
    ],
  },
  sectionTwo: {
    services: [
      {
        title: "Newborn",
        desc: "Soft light, slow moments, and plenty of patience. Our Baby Photography Package is designed around your little one's schedule, so every shot feels natural, tender, and true to those first days.",
        packageId: "newborn-signature",
      },
      {
        title: "Maternity",
        desc: "This is a season worth pausing for. Our Maternity Package creates a calm, unhurried space to celebrate your changing body and the anticipation of what's to come.",
        packageId: "maternity-signature",
      },
      {
        title: "Events",
        desc: "From the first toast to the last dance, our Special Occasions Package keeps us close but unobtrusive, so you can stay present while we quietly capture the moments that mattered.",
        packageId: "events",
      },
    ],
    button: "Explore All Packages",
  },
  sectionThree: {
    heading1: "LETS DO THINGS",
    heading2: "a Little",
    heading2Accent: "differently",
    testimonial: {
      quote: "My family was blown away when they saw the beautiful photos.",
      details:
        '"She delivered on time and the photos look amazing. They turned out exactly and I mean exactly how I envisioned. I couldn\'t believe it. Have even more to say? OK but keep it short though!"',
      name: "LISA & STEVIE | GENDER REVEAL",
      prev: "PREV",
      next: "NEXT",
    },
    love: "LOVE ",
    notes: "notes",
  },
  sectionFour: {
    aboutMe: "Who are we?",
    subtitle: "photographer • entreprenuer • artist",
    paragraphs: [
      "We thrive on capturing genuine emotions and the unique stories of every person and family we work with. With a blend of creativity and professionalism, we aim to turn your cherished moments into beautiful, lasting memories that reflect the essence of who you are and what you're celebrating.",
      "For us, photography is not just about pictures-it's about connection. We believe every milestone, from a wedding day to a new arrival, holds a story worth telling, and our job is to bring that story to life in the most authentic way possible",
      "Whether it's the quiet glances, the bursts of laughter, the tiny details of a newborn's hands, or the unspoken emotions between family members, we focus on the in-between moments that truly define your journey.",
    ],
  },
  slidingNavbar: {
    bio: "Hi, we're Kriva Pictures. We would love the opportunity to work with you and capture the vision you have for your wedding day in every way you imagine. We're passionate about photography and weddings, and we'll be with you every step of the way!",
  },
  footer: {
    bookSession: "Book your session today",
    email: "hello@krivapictures.com.au",
    phone: "+61 452 322 630",
    address: ["16 Arrietta Cl", "Charnwood ACT 2615, Australia"],
    mapLink: "https://maps.app.goo.gl/sLE8Dd8WQpfM4PDV7",
    facebook: "https://www.facebook.com/profile.php?id=61576409733973",
    instagram: "https://www.instagram.com/kriva_pictures",
    form: {
      name: "Name",
      email: "Email (optional)",
      phone: "Phone",
      message: "Message",
      submit: "Submit",
    },
  },
} as const;

export default texts;
