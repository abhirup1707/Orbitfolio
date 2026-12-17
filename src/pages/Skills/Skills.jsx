import PlanetPage from "../PlanetPage/PlanetPage";
import PlanetView from "../../components/Planet/PlanetView";
import { skills } from "../../data/skills";

export default function Skills() {
  return <PlanetPage title="Skills" background="#020b06" tint="#9affcd"
    View={PlanetView} items={skills} texture="skills" moon="green" color="#81C784" />;
}
