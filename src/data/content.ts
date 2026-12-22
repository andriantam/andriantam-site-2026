// Home page content. Edit text here; images live in src/assets.

// Previous work: the photography and video done before the software focus. A record of past work, not an offer.
export const PAST_WORK: { id: string; title: string; body: string; href?: string }[] = [
  {
    id: "automotive",
    title: "Automotive and motorsport",
    body: "Rolling shots, track days, launches and race weekends, including Super GT, GT World Challenge and the Sepang 1000km.",
    href: "/portfolio",
  },
  {
    id: "events",
    title: "Events and corporate",
    body: "Gala dinners, conferences, launches and owners' gatherings.",
  },
  {
    id: "weddings",
    title: "Weddings and couples",
    body: "Weddings, registrations and proposals, some shot on film.",
  },
  {
    id: "products",
    title: "Products and food",
    body: "Product shoots for brands and jewellers, and food for restaurants.",
  },
  {
    id: "video",
    title: "Video and drone",
    body: "Event recaps, brand films and vertical reels, with gimbal, drone and helmet-camera footage.",
    href: "/portfolio/videography",
  },
];

// Client logos. Files in src/assets/brands.
export const CLIENTS: { name: string; file: string; url?: string }[] = [
  { name: "Tokyo Auto Salon Kuala Lumpur", file: "tas.png", url: "https://www.instagram.com/p/DCMhx-NSxQJ" },
  { name: "Fanatec GT World Challenge", file: "fanatec.png", url: "https://www.gt-world-challenge.com/" },
  { name: "Motul", file: "Motul_logo.png", url: "https://www.instagram.com/p/DCqX60PS2j2/" },
  { name: "MG Motor Malaysia", file: "mg.png", url: "https://www.mgmalaysia.com/" },
  { name: "Chery Malaysia", file: "chery.png", url: "https://www.chery.my/" },
  { name: "GAC Motor", file: "gac.png", url: "https://gacmotor.com.my/" },
  { name: "Jaecoo Malaysia", file: "jaecoo.png", url: "https://www.jaecoo.com.my/" },
  { name: "Giti Tyres Singapore", file: "giti.png", url: "https://www.giti.com.sg/" },
  { name: "Malaysia Autoshow", file: "mas.png", url: "https://autoshow.my/" },
  { name: "Robb Report Malaysia", file: "robb-report.png", url: "https://robbreport.com.my/" },
  { name: "Ferrari Owners Club Malaysia", file: "ferrari-owners.png", url: "https://focm.com.my/" },
  { name: "Lamborghini Owners Malaysia", file: "lambo-owners-malaysia.png", url: "https://www.facebook.com/LamborghiniOwnersMalaysia" },
  { name: "Oversteer movie", file: "oversteer-sq.png", url: "https://www.instagram.com/togelifestyle/reel/DAXfGWFyb3M/" },
  { name: "Solarvest", file: "solarvest-logo.png", url: "https://www.instagram.com/p/DA-rMgjy8pF/" },
  { name: "Scientex", file: "scientex.png", url: "https://scientex.com.my/" },
  { name: "Controls Switchgear", file: "controls.png", url: "https://www.controls.com.my/" },
  { name: "DS Home", file: "ds-home.png", url: "https://dshome2u.com.my/" },
  { name: "Yashcotton", file: "yashcotton.png" },
  { name: "Troopers", file: "troopers.png", url: "https://www.troopers.com.my/home" },
  { name: "Mr Lubricant", file: "mr-lube.jpg", url: "https://www.facebook.com/share/p/yymFNzH7ZUu7t3RL" },
  { name: "Kazuto Garage", file: "kazuto.png", url: "https://www.youtube.com/c/KazutoGarage" },
  { name: "Recstorm Pictures", file: "recstorm.png", url: "https://www.instagram.com/recstorm_pictures/" },
  { name: "Momenz Creation", file: "momenz.png", url: "https://momenz.my/" },
];

export interface Testimonial {
  name: string;
  context: string;
  quote: string;
  photo: string; // file in src/assets/testimonials
}

export const TESTIMONIALS: Testimonial[] = [
  { name: "Moo Voon Hoe", context: "Wedding", photo: "moo.jpeg", quote: "Andrian's dedication to our wedding day was truly unparalleled. From the intimate details to the grand celebrations, he masterfully seized every moment with an artistic flair. We would highly recommend him to anyone looking for a professional, skillful and authentic photographer." },
  { name: "Ka Kit Leong", context: "Track day", photo: "ka_kit.jpg", quote: "Taking my car to the track was an adrenaline rush, and the photos capture the experience perfectly. Crisp shots, from the car's details to the blur of motion that conveys pure speed. These aren't just pictures; they're bottled exhilaration." },
  { name: "Rolo Khor", context: "Personal car shoot", photo: "rolo.jpg", quote: "This photographer knows what I want in car photography. Stunning clarity in motion from the right angles. Also willing to suggest places based on the subject to achieve the best match. Trust him to tell you where to shoot." },
  { name: "Andrew Wong", context: "Cars and Coffee Malaysia", photo: "andrew_wong.jpeg", quote: "Andrian is a very dedicated and focused professional photographer. If you task this man on a mission, rest assured he accomplishes it beyond your ordinary expectations." },
  { name: "Tyler Yap", context: "Automotive photography", photo: "tyler.jpg", quote: "Pictures were sharp, angles and backgrounds were amazing. Quality is consistent and the resolution was amazing. I finally have amazing rolling shots of my car in Sepang." },
  { name: "Andrea Tommy Jok", context: "Graduation shoot", photo: "andrea.jpg", quote: "Super kind and understanding of my situation. Great in guiding and executing the style of shoot that I was going for, and super open about shooting locations." },
  { name: "Ken Lim", context: "Freelance collaboration", photo: "ken_lim.jpg", quote: "Very professional photographer, he can fulfil all my requirements. Unique angles, nice colour tone. Highly recommended." },
  { name: "YY Yap", context: "Surprise proposal", photo: "yy.jpg", quote: "He managed to squeeze in my big day of proposal at very short notice. The photos made good memories for us." },
  { name: "Rakesh Kahan", context: "Automotive photography", photo: "rakesh.jpg", quote: "Very high resolution and sharp pictures, every picture was in focus, and the angles were on point. Definitely recommended for car photoshoots." },
  { name: "Ng Hoi Yew", context: "Automotive photography", photo: "ng_hoi_yew.jpg", quote: "Super sharp, high res, high quality. The angle was perfect and you can feel the motion." },
  { name: "Dnesh Jothiahnantham", context: "Automotive photography", photo: "dnesh.jpg", quote: "The photos were perfect: crisp, clear and super high resolution. I would definitely recommend them for car shoots." },
  { name: "Azlan", context: "Automotive photography", photo: "azlan.jpg", quote: "Very sharp, with emotion captured. There's a story frozen in time." },
  { name: "M Fairuz B Rosli", context: "SES Dynamics Track Day 2024", photo: "fairuz.jpg", quote: "The shots were a masterpiece. The way it was organised was priceless." },
];

// Answers written from facts on the site. Shown on the previous work page and marked up as FAQPage.
export const FAQ: { q: string; a: string }[] = [
  {
    q: "What is andriantam working on now?",
    a: "Full-stack software engineering and digital products, plus applied AI, including MCP tools. Currently Head of Brand at TROOPERS Singapore, where the AI tooling is built in-house.",
  },
  {
    q: "What are MCP tools?",
    a: "MCP (Model Context Protocol) servers give AI assistants structured, controlled access to a tool or data source. andriantam builds them, for example an SEO and AEO advisor that brings Search Console, Google Analytics, Bing and PageSpeed data into one assistant.",
  },
  {
    q: "What photography and video work was done before?",
    a: "Automotive and motorsport, events, weddings, products and video, for clients across Malaysia, Singapore, Australia and Southeast Asia. It is listed on the previous work page as a record of past work.",
  },
  {
    q: "Where is andriantam based?",
    a: "Singapore.",
  },
];

export const VIDEOS = [
  {
    id: "oWwDPp2DEF4",
    title: "Motul Awesome Racing Team at Sepang Circuit 1000KM 2024",
    client: "MR Lubricant Sdn Bhd",
    description:
      "Motul Awesome Racing Team at Sepang Circuit 1000KM 2024: a motorsport film by andriantam for MR Lubricant Sdn Bhd. Watch the full race recap.",
  },
  {
    id: "HsjUOL-zKVI",
    title: "Oversteer Movie Malaysia exclusive car gathering, meet and greet",
    client: "andriantam",
    description:
      "Oversteer Movie Malaysia exclusive car gathering, meet and greet: an automotive event film shot and edited by andriantam. Watch the full recap.",
  },
  {
    id: "3Gkq9NFsofQ",
    title: "What is the car scene like in Sydney and NSW?",
    client: "andriantam",
    description:
      "What is the car scene like in Sydney and NSW? A short automotive film by andriantam exploring car culture across Sydney and New South Wales.",
  },
];

export const REELS = [
  "https://www.instagram.com/p/DAncNeGSL6M/",
  "https://www.instagram.com/p/DAXfGWFyb3M/",
  "https://www.instagram.com/p/C-XjDedSN2s/",
];

// Solarvest Group reels, embedded on the previous work page. Permalinks, so the page can build each /embed/ URL.
export const SOLARVEST_REELS = [
  "https://www.instagram.com/solarvestgroup/reel/DbKHemwjLQu/",
  "https://www.instagram.com/solarvestgroup/reel/DaJv8cSgh95/",
  "https://www.instagram.com/solarvestgroup/reel/DYlAD3Wj86U/",
  "https://www.instagram.com/solarvestgroup/reel/DXp4tnUEd4b/",
  "https://www.instagram.com/solarvestgroup/reel/DXggO6NAn_D/",
];

// Albums featured on the home page, by Flickr album title. Change freely.
export const FEATURED_ALBUMS = [
  "Fanatec GT World Challenge",
  "Tokyo Auto Salon KL 2024",
  "Voon Hoe & Melissa",
  "Gumball 3000 Kuala Lumpur",
  "Solarvest iGEM 2024",
  "Volvo EX30 Media Drive",
];
