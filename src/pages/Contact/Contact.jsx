import PlanetPage from "../PlanetPage/PlanetPage";
import ContactView from "../../components/Planet/ContactView";
import { contacts } from "../../data/contacts";

export default function Contact() {
  return <PlanetPage title="Contact" background="#110203" tint="#ffb8d9"
    View={ContactView} items={contacts} />;
}
