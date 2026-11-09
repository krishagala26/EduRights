import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import KidsKnowledgeHub from "./Kidsknowledgehub.jsx";
import TeenKnowledgeHub from "./Teenknowledgehub.jsx";

export default function KnowledgeHub() {
  const { user } = useAuth();
  const location = useLocation();
  const ageGroup = user?.ageGroup ?? location.state?.ageGroup;
  return ageGroup === "8-12" ? <KidsKnowledgeHub /> : <TeenKnowledgeHub />;
}