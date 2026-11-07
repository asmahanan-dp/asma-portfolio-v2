import { useEffect, useRef } from "react";
import "./App.css";
import "./styles/cinematic/site.css";
import "./styles/realm/world.css";
import { useLenis } from "./hooks/useLenis";
import { useRealmReveal } from "./lib/realmMotion";
import { profile } from "./data/portfolio-content";
import RealmFx from "./components/realm/RealmFx";
import SceneHud from "./components/realm/SceneHud";
import RealmHero from "./components/realm/RealmHero";
import RealmAbout from "./components/realm/RealmAbout";
import RealmProjects from "./components/realm/RealmProjects";
import RealmSkills from "./components/realm/RealmSkills";
import RealmPersonal from "./components/realm/RealmPersonal";
import RealmContact from "./components/realm/RealmContact";
import RealmCredits from "./components/realm/RealmCredits";

/** The locked intro mounts this tree only after its existing onComplete. */
export default function Portfolio() {
  const root = useRef<HTMLElement>(null);
  useLenis(root);
  useRealmReveal(root);

  useEffect(() => {
    document.title = profile.pageTitle;
  }, []);

  return (
    <main ref={root} className="portfolio portfolio--director" id="portfolio-content" tabIndex={-1}>
      <a className="director-skip" href="#home">Skip to content</a>
      <RealmFx />
      <SceneHud />
      <RealmHero />
      <RealmAbout />
      <RealmProjects />
      <RealmSkills />
      <RealmPersonal />
      <RealmContact />
      <RealmCredits />
    </main>
  );
}
