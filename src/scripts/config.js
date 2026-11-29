/* HM TECHNOLOGIES - SITE SETTINGS.
   Edit the values below; WhatsApp, email, phone, demo, and social links update site-wide. */
const HM_CONFIG = {
  brandName: "HM Technologies",
  slogan: "Your Problem = Our Solution",
  whatsappNumber: "919492077857",
  hrushiNumber: "919441572613",
  whatsappMessage: "Hi HM Technologies, I want to talk about a project.",
  callMessage: "Hi HM Technologies, I want to book a call.",
  email: "hrushimanoj9@gmail.com",
  phoneDisplay: "+91 94920 77857",
  hrushiDisplay: "+91 94415 72613",
  location: "Andhra Pradesh, India",
  restaurantDemoUrl: "https://restaurent-templete.netlify.app/",
  hospitalLiveUrl: "https://hospital-token-system-henna.vercel.app/",
  eduLiveUrl: "https://edu-skills-xi.vercel.app/",
  siteUrl: "https://hm-technologies-ten.vercel.app",
  lastUpdated: "2026-11-28",
  socials: {
    instagram: "https://www.instagram.com/hmtech.india",
    linkedin: "",
    youtube: ""
  }
};

HM_CONFIG.callLink = "https://wa.me/" + HM_CONFIG.whatsappNumber + "?text=" + encodeURIComponent(HM_CONFIG.callMessage);
HM_CONFIG.whatsappLink = "https://wa.me/" + HM_CONFIG.whatsappNumber + "?text=" + encodeURIComponent(HM_CONFIG.whatsappMessage);
HM_CONFIG.hrushiLink = "https://wa.me/" + HM_CONFIG.hrushiNumber + "?text=" + encodeURIComponent(HM_CONFIG.whatsappMessage);
HM_CONFIG.emailLink = "mailto:" + HM_CONFIG.email;
