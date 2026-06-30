import {
  FaUserAstronaut,
  FaCode,
  FaFolderOpen,
  FaBriefcase,
  FaTrophy,
  FaPhoneAlt,
} from "react-icons/fa";

export default function PlanetIcon({ name, size = 34 }) {
  switch (name) {
    case "About":
      return <FaUserAstronaut size={size} color="#6EC6FF" />;

    case "Skills":
      return <FaCode size={size} color="#22C55E" />;

    case "Projects":
      return <FaFolderOpen size={size} color="#F59E0B" />;

    case "Experience":
      return <FaBriefcase size={size} color="#A855F7" />;

    case "Achievements":
      return <FaTrophy size={size} color="#FFD700" />;

    case "Contact":
      return <FaPhoneAlt size={size} color="#EF4444" />;

    default:
      return null;
  }
}