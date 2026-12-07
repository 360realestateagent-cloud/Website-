import prop1 from "@/assets/prop-1.jpg";
import prop2 from "@/assets/prop-2.jpg";
import prop3 from "@/assets/prop-3.jpg";
import prop4 from "@/assets/prop-4.jpg";
import cityColombo from "@/assets/locations/colombo.png";
import cityGalle from "@/assets/locations/galle.jpg";
import cityKandy from "@/assets/locations/kandy.png";
import cityNegombo from "@/assets/locations/negombo.jpg";

export const contact = {
  email: "360realestateagent@gmail.com",
  phones: ["072 222 2300", "071 1808 001"],
  whatsapp: "94722222300",
  address: "3/26, 2nd Lane, Araliya Garden, Kanuwana, Ja-Ela",
};

export const navLinks = [
  "Home",
  "Buy",
  "Rent",
  "Commercial",
  "Luxury",
  "New Projects",
  "Agents",
  "Blog",
  "About",
  "Contact",
];

export const districts = [
  "Colombo",
  "Gampaha",
  "Kalutara",
  "Kandy",
  "Galle",
  "Matara",
  "Kurunegala",
  "Negombo",
];

export const propertyTypes = [
  "House",
  "Apartment",
  "Land",
  "Villa",
  "Commercial",
  "Hotel",
  "Office",
];

export const properties = [
  {
    id: "1",
    title: "Signature Sky Residence",
    location: "Colombo 03, Colombo",
    price: "Rs. 145,000,000",
    beds: 3,
    baths: 3,
    area: "2,450 sqft",
    image: prop1,
    tag: "Featured",
    verified: true,
  },
  {
    id: "2",
    title: "Ocean Pearl Beach Villa",
    location: "Unawatuna, Galle",
    price: "Rs. 320,000,000",
    beds: 5,
    baths: 5,
    area: "6,100 sqft",
    image: prop2,
    tag: "Luxury",
    verified: true,
  },
  {
    id: "3",
    title: "Hillside Modern Family Home",
    location: "Peradeniya, Kandy",
    price: "Rs. 78,500,000",
    beds: 4,
    baths: 3,
    area: "3,200 sqft",
    image: prop3,
    tag: "New",
    verified: true,
  },
  {
    id: "4",
    title: "Grand Marble Commercial Floor",
    location: "Union Place, Colombo 02",
    price: "Rs. 1,850,000 / month",
    beds: 0,
    baths: 4,
    area: "8,400 sqft",
    image: prop4,
    tag: "Commercial",
    verified: true,
  },
];

export const locations = [
  { name: "Colombo", count: "412 listings", image: cityColombo },
  { name: "Galle", count: "184 listings", image: cityGalle },
  { name: "Kandy", count: "156 listings", image: cityKandy },
  { name: "Negombo", count: "128 listings", image: cityNegombo },
];

export const testimonials = [
  {
    name: "Ruwan Bandara",
    city: "Ja-Ela",
    text: "360 Real Estate found our dream home in three weeks. Every listing was verified and the team handled all the paperwork flawlessly.",
  },
  {
    name: "Shanika De Silva",
    city: "Colombo 05",
    text: "The most professional agency I have worked with in Sri Lanka. Transparent pricing and genuinely helpful advisors.",
  },
  {
    name: "Michael Rahman",
    city: "Dubai / Galle",
    text: "As an overseas buyer, I needed trust. Their 360 tours and legal support made investing from abroad completely stress free.",
  },
];
