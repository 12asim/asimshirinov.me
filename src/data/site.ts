export const siteData = {
  name: "Asim Shirinov",
  titleDesc: "Personal website of Asim Shirinov, a Computer Engineering student at Clarkson University. Projects, research, and contact information.",
  tagline: ["Class of 2029.", "Looking for 2027 internships."],
  socials: [
    { label: "Email", href: "mailto:asim.tehmezoglu@gmail.com" },
    { label: "GitHub", href: "https://github.com/12asim" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/shirinovasim/" },
    { label: "Resume", href: "https://github.com/12asim" },
    { label: "Instagram", href: "https://www.instagram.com/asimsshirinov/" },
  ],
  // Shown beside the paragraph at this position (0 is the first one)
  projectPhoto: {
    paragraph: 1,
    src: "/poster.jpg",
    alt: "Asim Shirinov standing next to a research poster about PPG signal processing and authentication",
    caption: "Presenting it at Clarkson, summer 2026",
  },
  aboutParagraphs: [
    [
      { text: "I study computer engineering at " },
      { text: "Clarkson University", href: "https://www.clarkson.edu/" },
      { text: ", where I'm in the Honors Program. I've been coding since I was 12, when I started making games in Scratch." },
    ],
    [
      { text: "This past summer I worked with Professor Mahesh Banavar on " },
      { text: "software that recognizes people by their pulse", href: "https://github.com/12asim/ppg-authentication-agent" },
      { text: ". It uses PPG, the same kind of light sensor signal a smartwatch uses to read your heart rate." },
    ],
    [
      { text: "Before that, I did machine learning research in the " },
      { text: "Andreescu Lab", href: "https://www.andreesculab.com/" },
      { text: ", working on detecting PFAS (\"forever chemicals\") in drinking water." },
    ],
    [
      { text: "I'm also the webmaster for the " },
      { text: "Honors Program website", href: "https://clarksonhonors.org/" },
      { text: ", where students submit their service hours and professional events for approval. This fall I started working as a tutor and tour guide." },
    ],
  ],
};
