export const heroSlides = [
  { img: "hero1", title: "Our Premier Boats", text: "Enjoy the perfect service and luxury" },
  { img: "hero2", title: "Luxury Yacht Charter", text: "Sail the world in absolute comfort" },
];

export const boatMakes = ["Boat", "Ship", "Boat Speed"];

const filler = "Lorem ipsum scelerisque molestie id molestie magna etiam sollicitudin tempus consectetur conubia, the nunc.";
export const aboutPoints = [
  { title: "Exciting Places", text: filler },
  { title: "Different Yachts", text: filler },
];

export const fleet = [
  { name: "Aperahama Yacht", img: "fleet1" },
  { name: "Pershing 2023 Yacht", img: "fleet2" },
  { name: "Parahita Yacht", img: "fleet3" },
];

export const offers = [
  { name: "Yacht", icon: "fa-anchor" },
  { name: "Yacht Charters", icon: "fa-dharmachakra" },
  { name: "Management", icon: "fa-shuffle" },
];

export const counters = [
  { value: 914, label: "Yachts to See" },
  { value: 124, label: "Charter Destination" },
  { value: 75, label: "Year in Business" },
  { value: 85, label: "Yachts Sold" },
];

const featureText =
  "Vestibulum eu quam nec neque pellentesqe efficitur id eget nisl. Proin porta est convall lacus blandit pretium sed non enim. Maece lacinia non orci at aliquam.";
export const features = [
  { title: "Charter Guide", icon: "fa-gear" },
  { title: "TV And Music", icon: "fa-tv" },
  { title: "Yacht Service", icon: "fa-chart-line" },
  { title: "Free Wifi", icon: "fa-wifi" },
  { title: "Event Planing", icon: "fa-people-group" },
  { title: "Unbiased global", icon: "fa-globe" },
].map((f) => ({ ...f, text: featureText }));

export const guests = [
  { name: "Rakib Roni", img: "user1" },
  { name: "Lisa J. Franco", img: "user2" },
  { name: "Mydul Islam", img: "user3" },
];

export const featuredNews = { title: "Top Gorgeous Yachts In The History Of The Boat Sailing", tag: "Boat Trip", img: "news-big" };
export const latestNews = [
  { title: "Explorer yacht unveils exciting itinerary...", img: "news1" },
  { title: "Enjoy the view of the shore from a yacht...", img: "news2" },
  { title: "Bahamas announce new yacht charter tax...", img: "news3" },
  { title: "Superyacht set to join the charter fleet...", img: "news4" },
];
