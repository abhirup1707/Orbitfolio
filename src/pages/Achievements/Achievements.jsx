import PlanetPage from "../PlanetPage/PlanetPage";
import AchievementView from "../../components/Planet/AchievementView";
import { achievements } from "../../data/achievements";

export default function Achievements() {
  return <PlanetPage title="Achievements" background="#120d00" tint="#ffda9f"
    View={AchievementView} items={achievements} />;
}
