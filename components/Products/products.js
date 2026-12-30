export const BATTERIES = ['Graphene', 'Lead acid'];
const EVERYDAY = [['Running cost', '10 to 15 paise per km'], ['Charging', 'At home']];

// `tones` are the colour filters on the products page a model belongs to.
// `noPhoto` marks a model whose `src` is only a stand-in. Remove it once the model has its own photo.
// Set `price` to a number in rupees to show it. While it is null the card says "Get price".
export const PRODUCTS = [
  {
    name: 'G Classic', group: 'scooter', short: '80 km/h, 140 km range', price: null, tones: ['White', 'Orange', 'Blue', 'Black'],
    src: '/scooter-running.webp', width: 1025, height: 752,
    text: 'A classic shape with keyless entry, five ride modes and a reserve that gets you home.',
    // Add `photo` to a colour to show it in the product view. Without one the main photo is used.
    colours: [
      { name: 'White and orange', swatch: 'linear-gradient(90deg,#F4F1EA 50%,#EE5A1B 50%)' },
      { name: 'Blue', swatch: '#2F8FA5' },
      { name: 'Black', swatch: '#0B0C10' },
    ],
    specs: [
      ['Top speed', '80 km/h'],
      ['Range', '140 km in Eco mode'],
      ['Charging', '70 to 80% in 4 hours'],
      ['Ride modes', 'Eco, City, Sports, Reverse, Cruise'],
      ['Rescue reserve', '5 to 6 km'],
    ],
  },
  { name: 'Thunder Pro', group: 'scooter', short: 'Maroon', price: null, tones: ['Red'], src: '/scooters/thunder-pro.webp', width: 567, height: 712, text: 'A rounded retro scooter in deep maroon.', specs: EVERYDAY },
  { name: 'Thunder', group: 'scooter', short: 'Navy', price: null, tones: ['Blue'], src: '/scooter-running.webp', noPhoto: true, width: 383, height: 671, text: 'A sharp-fronted scooter in navy.', specs: EVERYDAY },
  { name: 'Eroyal', group: 'scooter', short: 'Red', price: null, tones: ['Red'], src: '/scooters/eroyal.webp', width: 733, height: 631, text: 'A full-size commuter in red with a long seat.', specs: EVERYDAY },
  { name: 'Eroyal Pro', group: 'scooter', short: 'Grey', price: null, tones: ['Grey'], src: '/scooter-running.webp', noPhoto: true, width: 522, height: 637, text: 'The Eroyal shape in grey with gold striping.', specs: EVERYDAY },
  { name: 'Broch', group: 'scooter', short: 'Orange', price: null, tones: ['Orange'], src: '/scooters/broch.webp', width: 492, height: 666, text: 'A sporty scooter in bright orange and black.', specs: EVERYDAY },
  { name: 'Craze', group: 'scooter', short: 'Dark blue', price: null, tones: ['Blue'], src: '/scooter-running.webp', noPhoto: true, width: 622, height: 634, text: 'Dark blue bodywork with red accents.', specs: EVERYDAY },
  { name: 'Aqua', group: 'scooter', short: 'Brown', price: null, tones: ['Brown'], src: '/scooter-running.webp', noPhoto: true, width: 535, height: 634, text: 'A clean-lined scooter in brown with a matching seat.', specs: EVERYDAY },
  { name: 'Classic', group: 'scooter', short: 'Pale blue', price: null, tones: ['Blue'], src: '/scooter-running.webp', noPhoto: true, width: 542, height: 626, text: 'A light two-tone scooter in pale blue and black.', specs: EVERYDAY },
  { name: 'Etorq', group: 'scooter', short: 'Black', price: null, tones: ['Black'], src: '/scooter-running.webp', noPhoto: true, width: 651, height: 666, text: 'An all-black scooter with an angular front.', specs: EVERYDAY },
  {
    name: 'Big Show', group: 'scooter', short: '1.5 hour fast charge', price: null, tones: ['Black'], src: '/scooters/big-show.webp', width: 792, height: 570,
    text: 'Front basket and a long load deck, made for carrying more.',
    specs: [['Fast charge', '1.5 hours'], ['Warranty', '5 years'], ['Running cost', '10 to 15 paise per km']],
  },
  { name: 'E-Rickshaw ER1', group: 'rto', short: 'Passenger', price: null, tones: ['Red'], src: '/scooter-running.webp', noPhoto: true, width: 502, height: 648, text: 'A covered passenger e-rickshaw with a roof rack.', specs: [['Use', 'Passengers'], ['Colour', 'Red']] },
  { name: 'E-Loader CE1', group: 'rto', short: 'Cargo', price: null, tones: ['Blue'], src: '/scooter-running.webp', noPhoto: true, width: 638, height: 682, text: 'A covered cab in front and an open cargo bed behind.', specs: [['Use', 'Cargo'], ['Colour', 'Blue']] },
  { name: 'Elesco V1', group: 'rto', short: 'Grey', price: null, tones: ['Grey'], src: '/scooter-running.webp', noPhoto: true, width: 631, height: 721, text: 'An RTO model scooter in grey with twin mirrors.', specs: [['Use', 'Daily riding'], ['Colour', 'Grey']] },
  { name: 'Elesco V2', group: 'rto', short: 'Dark grey', price: null, tones: ['Grey'], src: '/scooter-running.webp', noPhoto: true, width: 644, height: 687, text: 'An RTO model scooter in dark grey with twin mirrors.', specs: [['Use', 'Daily riding'], ['Colour', 'Dark grey']] },
];

export const GROUPS = [
  { key: 'scooter', label: 'Scooters', single: 'Scooter' },
  { key: 'rto', label: 'RTO models', single: 'RTO model' },
];

export const priceText = (price) => (price ? `₹${price.toLocaleString('en-IN')}` : 'Get price');
export const groupName = (key) => GROUPS.find((group) => group.key === key).single;
