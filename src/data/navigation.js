export const menu = [
  {
    label: "Home",
    children: [
      { label: "Home", to: "/" },
      { label: "Home Two", to: "/home-two" },
    ],
  },
  { label: "Yesht Rent", children: [{ label: "Our Yachts", to: "/yacht-rent" }] },
  {
    label: "Destinations",
    children: [
      { label: "Popular Destinations", to: "/destinations" },
      { label: "Destinations Details", to: "/destinations-details" },
    ],
  },
  { label: "Blog", children: [{ label: "Blog Grid", to: "/blog" }] },
  { label: "Contact", to: "/contact" },
];

export const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Yesht Rent", to: "/yacht-rent" },
  { label: "Destination", to: "/destinations" },
  { label: "Pages", to: "/home-two" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];
export const socialIcons = ["fa-facebook-f", "fa-pinterest-p", "fa-instagram", "fa-linkedin-in"];
export const footerGallery = ["g1", "g2", "g3", "g4"];
export const contactInfo = [
  { icon: "fa-solid fa-location-dot", label: "Location:", value: "2976 Sunrise Avenue, Las Vegas" },
  { icon: "fa-regular fa-envelope", label: "Email:", value: "example@mail.com" },
  { icon: "fa-solid fa-phone", label: "Phone:", value: "+8 91230 456 789" },
];
