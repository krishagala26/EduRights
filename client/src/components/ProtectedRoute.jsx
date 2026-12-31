

// import { Navigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext.jsx";

// // Owner: Member 1 — wraps pages that require login (Dashboard, Quiz, etc.)
// // Optional: pass ageGroup="8-12" to also limit a page to that age group.
// // Anyone else who is logged in is sent back to their dashboard.
// export default function ProtectedRoute({ children, ageGroup }) {
//   const { user } = useAuth();
//   if (!user) return <Navigate to="/login" replace />;
//   if (ageGroup && user.ageGroup !== ageGroup) {
//     return <Navigate to="/dashboard" replace />;
//   }
//   return children;
// }

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function matchesAgeGroup(userAgeGroup, requiredGroup) {
  if (!requiredGroup) return true;
  if (userAgeGroup === requiredGroup) return true;

  // Bridge backend values ("kids" / "teen") with route props ("8-12" / "13-16")
  if (requiredGroup === "8-12" && userAgeGroup === "kids") return true;
  if (requiredGroup === "13-16" && userAgeGroup === "teen") return true;
  return false;
}

export default function ProtectedRoute({ children, ageGroup }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Checking session...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!matchesAgeGroup(user.ageGroup, ageGroup)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
