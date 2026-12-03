import Hero from "../sections/home/Hero.jsx";
import SearchBar from "../sections/home/SearchBar.jsx";
import About from "../sections/home/About.jsx";
import Welcome from "../sections/home/Welcome.jsx";
import Fleet from "../sections/home/Fleet.jsx";
import Offer from "../sections/home/Offer.jsx";
import VideoBanner from "../sections/home/VideoBanner.jsx";
import Counters from "../sections/home/Counters.jsx";
import Features from "../sections/home/Features.jsx";
import Testimonials from "../sections/home/Testimonials.jsx";
import News from "../sections/home/News.jsx";
import CallToAction from "../sections/home/CallToAction.jsx";
import Destinations from "../sections/Destinations.jsx";
import Team from "../sections/Team.jsx";

const sections = [
  Hero, SearchBar, About, Welcome, Fleet, Offer, Destinations,
  VideoBanner, Counters, Features, Testimonials, Team, News, CallToAction,
];

export default function HomePage() {
  return (
    <>
      {sections.map((Section, i) => (
        <Section key={i} />
      ))}
    </>
  );
}
