import Cards from "./components/Cards";
import Testimony from "./components/Testimony";
import Contribution from "./components/Contribution";
import Hero from "./components/Hero";
import PostHero from "./components/PostHero";
import VerseWay from "./components/VerseWay";

export default function Home() {
  return (
    <>
      <Hero />
      <PostHero />
      <div className="relative z-20">
        <Cards />
        <Testimony />
        <VerseWay />
        <Contribution />
      </div>
    </>
  );
}
