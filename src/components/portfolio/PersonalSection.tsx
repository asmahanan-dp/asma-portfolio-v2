import { EXPLORING, PHILOSOPHY, LOCATION, TAGLINE } from "../../data/realmContent";
import ArchitecturalAtmosphere from "./ArchitecturalAtmosphere";
import "../../styles/cinematic/personal-contact.css";
const INTERESTS = [EXPLORING[1], EXPLORING[3], EXPLORING[4], EXPLORING[7]];
export default function PersonalSection() {
  return <section className="director-personal director-section" id="personal" aria-labelledby="personal-title" data-scene="05"><header data-reveal><p className="director-kicker">05 / A PERSONAL FRAME</p><h2 className="director-heading" id="personal-title">A creative<br /><em>point of view.</em></h2></header><div className="director-personal-composition"><div className="director-personal-note director-personal-note-left" data-reveal><span>BASED IN</span><strong>{LOCATION}</strong><p>{PHILOSOPHY[0]}</p></div><div className="director-personal-frame" data-reveal><ArchitecturalAtmosphere /><p>{TAGLINE.split(".").filter(word => word.trim()).map(word => <span key={word}>{word.trim()}.</span>)}</p></div><div className="director-personal-note director-personal-note-right" data-reveal><span>CURRENTLY EXPLORING</span><ul>{INTERESTS.map(item => <li key={item}>{item}</li>)}</ul></div></div></section>;
}
