import PlanetPage from "../PlanetPage/PlanetPage";
import ExperienceView from "../../components/Planet/ExperienceView";
import { experience } from "../../data/experience";

export default function Experience() {
  return <PlanetPage title="Experience" background="#120700" tint="#ffc791"
    View={ExperienceView} items={experience} />;
}
