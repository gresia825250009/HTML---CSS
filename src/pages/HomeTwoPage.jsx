import HeroTwo from "../sections/homeTwo/HeroTwo.jsx";
import WelcomeBooking from "../sections/homeTwo/WelcomeBooking.jsx";
import TestimonialsTwo from "../sections/homeTwo/TestimonialsTwo.jsx";
import WhyChoose from "../sections/homeTwo/WhyChoose.jsx";
import Seasons from "../sections/homeTwo/Seasons.jsx";
import Exhibition from "../sections/homeTwo/Exhibition.jsx";
import Pricing from "../sections/homeTwo/Pricing.jsx";
import BlogTwo from "../sections/homeTwo/BlogTwo.jsx";
import Destinations from "../sections/Destinations.jsx";
import Team from "../sections/Team.jsx";

export default function HomeTwoPage() {
  return (
    <>
      <HeroTwo />
      <WelcomeBooking />
      <Destinations tone="grey" />
      <TestimonialsTwo />
      <WhyChoose />
      <Seasons />
      <Exhibition />
      <Team />
      <Pricing />
      <BlogTwo />
    </>
  );
}
