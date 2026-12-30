// Addresses come from www.elesco.co.in/contact-us.html.
// `map` is what to search for on Google Maps. The full addresses do not all resolve there.
// Set `hours` to show opening times in place of the area, for example "Mon to Sat, 10am to 6pm".
export const LOCATIONS = [
  {
    city: "New Delhi",
    area: "Hiran Kudna, Mundka",
    map: "Elesco electric mobility, Hiran Kudna, Mundka, New Delhi 110041",
    hours: null,
    address:
      "Khasra No. 85, near Ganga International School, opposite Khajan Singh Dharam Kanta, Hiran Kudna, Mundka, New Delhi 110041",
  },
  {
    city: "West Bengal",
    area: "Panchla, Howrah",
    map: "Anmol Infra Park, Panchla, Howrah",
    hours: null,
    address:
      "Anmol Infra Park, 1241, 1242, Mallickbagan, Panchla, Howrah, West Bengal 711302",
  },
  {
    city: "Telangana",
    area: "Mulugu, Siddipet",
    map: "Elesco Electric Vehicles, Singannaguda, Telangana 502279",
    hours: null,
    address:
      "247/A, 247/AA/2, 247/U, Singannaguda Village, Mulugu Mandal, Siddipet District, Telangana 502279",
  },
];

export const directionsTo = ({ map }) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(map)}`;
