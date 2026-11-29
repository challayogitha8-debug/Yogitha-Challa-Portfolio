/**
 * PORTFOLIO CONFIGURATION - YOGITHA CHALLA
 * 
 * Centralized configuration file for personal details, social links,
 * resume file path, and external certificate URLs.
 * Edit this file to update contact details or replace certificate links easily.
 */

const PORTFOLIO_CONFIG = {
  personal: {
    name: "Yogitha Challa",
    role: "Computer Science Engineering Student | Web Developer | Software Development Intern | UI/UX Enthusiast",
    headline: "Building Clean, Responsive & User-Friendly Digital Experiences",
    subheadline: "Computer Science Engineering student and Software Development Intern passionate about web development, UI/UX, and building user-friendly digital solutions.",
    email: "challayogitha8@gmail.com",
    linkedin: "https://www.linkedin.com/in/yogitha-challa",
    github: "https://github.com/challayogitha8-debug",
    location: "Andhra Pradesh, India",
    resumePath: "assets/resume/Yogitha_Challa_Resume.pdf",
    college: "Annamacharya Institute of Science and Technology, Tirupati",
    degree: "Bachelor of Technology (B.Tech) – Computer Science Engineering",
    batch: "2024–2028",
    cgpa: "8.0/10 (up to 2-2 semester)"
  },

  imageAssets: {
    'home-character': {
      url: 'https://1drv.ms/i/c/52f2047f67d2270e/IQD9AnDD66z4RYZ9uoytI35KAVvhUwAdnVLByK4aiUjfNP4?e=YrD7YJ',
      localPath: 'assets/characters/yogitha-home.png',
      alt: 'Yogitha Challa home character illustration',
      note: 'OneDrive share link preserved exactly; local download required before production release.'
    },
    'about-character': {
      url: 'https://1drv.ms/i/c/52f2047f67d2270e/IQA1AJiJqNXVQawtgsY4pIsjASeDalYhKNWJhRvE8mWAPkA?e=zFbj71',
      localPath: 'assets/characters/yogitha-about.png',
      alt: 'Yogitha Challa about section illustration',
      note: 'OneDrive share link preserved exactly; local download required before production release.'
    },
    'projects-character': {
      url: 'https://1drv.ms/i/c/52f2047f67d2270e/IQC1sWuUCeDMSbZWAeX2oyIoAfzfhZdjb7dYg62WzBzQMFc?e=TPxoVI',
      localPath: 'assets/characters/yogitha-projects.png',
      alt: 'Yogitha Challa project illustration',
      note: 'OneDrive share link preserved exactly; local download required before production release.'
    },
    'contact-character': {
      url: 'https://1drv.ms/i/c/52f2047f67d2270e/IQCu2q7HSkBTSL58z3aaCVpNAZvBVfRve9FUOn6Or9A7CeE?e=c9hKn2',
      localPath: 'assets/characters/yogitha-contact.png',
      alt: 'Yogitha Challa contact section illustration',
      note: 'OneDrive share link preserved exactly; local download required before production release.'
    }
  },

  emailjs: {
    serviceId: "",
    templateId: "",
    publicKey: ""
  },

  // Certificate URLs extracted from your verified resume.
  // You can replace these with your own preferred URLs at any time:
  certificateUrls: {
    CERTIFICATE_URL_1: "https://1drv.ms/b/c/52f2047f67d2270e/IQDlzlUjxDcXRaVX_gDUvlw-AYpA8bosEfJpn7ojsgprBHQ?e=VIcORz",
    CERTIFICATE_URL_2: "https://1drv.ms/b/c/52f2047f67d2270e/IQCpgJsiAqdkSYldi56Bz1X-ASuOEhla92WTNcemq7gNr4Y?e=twxISN",
    CERTIFICATE_URL_3: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6a4676d1af220e4c45a50538_1783160586091_completion_certificate.pdf"
  }
};

window.PORTFOLIO_CONFIG = PORTFOLIO_CONFIG;
window.EMAILJS_CONFIG = PORTFOLIO_CONFIG.emailjs;

// Export for module systems if used, or bind to global window
if (typeof module !== "undefined" && module.exports) {
  module.exports = PORTFOLIO_CONFIG;
}
