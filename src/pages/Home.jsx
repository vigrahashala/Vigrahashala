import Making from '../ui/Making.jsx';
import { KrishnaFinale, KrishnaHero } from '../ui/Krishna.jsx';
import { Monuments } from '../ui/sections.jsx';

// One Krishna statue tells the whole story: what we do and how it is made.
export default function Home() {
  return <><KrishnaHero /><Making /><Monuments /><KrishnaFinale /></>;
}
