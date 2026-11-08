import { useEffect, useState } from "react";
import CinematicIntro from "./components/CinematicIntro";
import Portfolio from "./components/portfolio/Portfolio";

export default function App() {
  const [introFinished, setIntroFinished] = useState(false);

  useEffect(() => {
    if (introFinished) window.scrollTo(0, 0);
  }, [introFinished]);

  return (
    <>
      {!introFinished && <CinematicIntro onComplete={() => setIntroFinished(true)} />}
      {introFinished && <Portfolio />}
    </>
  );
}
