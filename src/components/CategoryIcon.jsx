import {
  FaTools,
  FaBroom,
  FaDolly,
  FaPumpSoap,
  FaToiletPaper,
  FaHandsWash,
  FaTrashAlt,
  FaWind,
  FaHardHat,
  FaHotel,
} from "react-icons/fa";

const map = {
  FaTools,
  FaBroom,
  FaDolly,
  FaPumpSoap,
  FaToiletPaper,
  FaHandsWash,
  FaTrashAlt,
  FaWind,
  FaHardHat,
  FaHotel,
};

export default function CategoryIcon({ name, ...props }) {
  const Icon = map[name] || FaBroom;
  return <Icon {...props} />;
}
