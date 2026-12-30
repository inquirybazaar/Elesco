// The articles on www.elesco.co.in/blogs.html, newest first.
// `minutes` is the length of the full article at 200 words a minute.
// `word` is the big word on the cover, `picture` a key of PICTURES and `tone` a key of TONES.
// To move an article to this site, change its `href` to the new page, for example "/blogs/family-buying-guide".
const LIVE = 'https://www.elesco.co.in/blogs';

export const TOPICS = ['Buying guides', 'Going electric', 'Riding', 'Design'];

export const PICTURES = {
  classic: { src: '/scooter-running.webp', width: 1025, height: 752 },
  eroyal: { src: '/scooters/eroyal.webp', width: 733, height: 631 },
  broch: { src: '/scooters/broch.webp', width: 492, height: 666 },
  thunder: { src: '/scooters/thunder-pro.webp', width: 567, height: 712 },
  bigShow: { src: '/scooters/big-show.webp', width: 792, height: 570 },
  lineup: { src: '/faq.png', width: 1862, height: 845 },
};

export const TONES = {
  lime: 'bg-[#8DC63F] text-black',
  forest: 'bg-[#263a17] text-[#8DC63F]',
  pale: 'bg-[#b4da7d] text-[#263a17]',
  green: 'bg-[#34cf3a] text-black',
};

export const BLOGS = [
  {
    title: 'Electric Motorbike Manufacturers in India: Elesco Buyer’s Guide', topic: 'Buying guides', minutes: 6,
    text: 'The company behind a bike matters as much as the bike. What to compare, and which questions to ask before you pay.',
    href: `${LIVE}/electric-motorbike-manufacturers-in-india-elesco-buyers-guide.html`, word: 'Buy', picture: 'classic', tone: 'forest',
  },
  {
    title: 'E-Scooter Manufacturers in India: A Family Buying Guide', topic: 'Buying guides', minutes: 5,
    text: 'School run, market, office. How to choose one scooter that suits everyone at home.',
    href: `${LIVE}/e-scooter-manufacturers-in-india-a-family-buying-guide-by-elesco.html`, word: 'Family', picture: 'eroyal', tone: 'lime',
  },
  {
    title: 'Electric Scooter Manufacturers with Innovative Design and Features', topic: 'Design', minutes: 4,
    text: 'What modern electric scooters look like, and the technology that goes into them.',
    href: `${LIVE}/electric-scooter-manufacturers-with-innovative-design-and-features.html`, word: 'Design', picture: 'thunder', tone: 'pale',
  },
  {
    title: 'Electric Motor Bike Manufacturers Revolutionizing Daily Commuting', topic: 'Going electric', minutes: 5,
    text: 'Why office goers, students and couriers in the city are moving to electric.',
    href: `${LIVE}/electric-motor-bike-manufacturers-revolutionizing-daily-commuting.html`, word: 'City', picture: 'broch', tone: 'forest',
  },
  {
    title: 'High-Speed Electric Bike Riding Tips for Beginners', topic: 'Riding', minutes: 7,
    text: 'Safety gear, posture, braking and road sense for your first fast rides.',
    href: `${LIVE}/high-speed-electric-bike-riding-tips-for-beginners.html`, word: 'Tips', picture: 'classic', tone: 'green',
  },
  {
    title: 'Electric E-Bikes for Long-Distance Travel: How Far Can They Go?', topic: 'Riding', minutes: 6,
    text: 'What decides how far one charge takes you, and how to go further.',
    href: `${LIVE}/electric-e-bikes-for-long-distance-travel-how-far-can-they-go.html`, word: 'Far', picture: 'bigShow', tone: 'pale',
  },
  {
    title: '2023: Year of The Electric Vehicle Boom?', topic: 'Going electric', minutes: 4,
    text: 'A look back at the year demand for electric two-wheelers took off.',
    href: `${LIVE}/2023-year-of-the-electric-vehicle-boom.html`, word: '2023', picture: 'thunder', tone: 'lime',
  },
  {
    title: 'Elesco Introduces Vibrant Color Options to Its Electric Scooty', topic: 'Design', minutes: 3,
    text: 'More colours to choose from, and what else to check before you pick one.',
    href: `${LIVE}/elesco-introduces-vibrant-color-options-to-its-electric-scooty.html`, word: 'Colour', picture: 'lineup', tone: 'forest',
  },
  {
    title: 'How Electric Vehicles Make Our Lives Easy?', topic: 'Going electric', minutes: 4,
    text: 'Quieter rides, no petrol and lower costs: the small ways electric helps each day.',
    href: `${LIVE}/how-electric-vehicles-make-our-lives-easy.html`, word: 'Easy', picture: 'eroyal', tone: 'green',
  },
  {
    title: 'Top Reasons Why You Should Buy Electric Scooty In India', topic: 'Going electric', minutes: 4,
    text: 'The main reasons riders choose an electric scooty, starting with the cost.',
    href: `${LIVE}/top-reasons-why-you-should-buy-electric-scooty-in-india.html`, word: 'Why', picture: 'broch', tone: 'pale',
  },
];
