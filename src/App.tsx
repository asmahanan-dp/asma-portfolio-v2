import { useState } from "react";
import CinematicIntro from "./components/CinematicIntro";
import Portfolio from "./Portfolio";

export default function App() {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <>
      {!introFinished && (
        <CinematicIntro
          onComplete={() => setIntroFinished(true)}
        />
      )}

      {introFinished && <Portfolio />}
    </>
  );
}