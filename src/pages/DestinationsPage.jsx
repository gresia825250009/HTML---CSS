import PageBanner from "../components/common/PageBanner.jsx";
import Destinations from "../sections/Destinations.jsx";

export default function DestinationsPage() {
  return (
    <>
      <PageBanner title="Popular Destinations" img="hero1" />
      <Destinations tone="grey" />
    </>
  );
}
