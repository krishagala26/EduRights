// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "../Register.css";

// import { auth, db } from "./Firebase.jsx";
// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { doc, setDoc } from "firebase/firestore";

// // Latest allowed birth date = yesterday (YYYY-MM-DD, local time).
// // Stops today's date or a future date from being saved by mistake,
// // which would make the age 0 and send everyone to the teen dashboard.
// const getLatestBirthDate = () => {
//   const d = new Date();
//   d.setDate(d.getDate() - 1);
//   const year = d.getFullYear();
//   const month = String(d.getMonth() + 1).padStart(2, "0");
//   const day = String(d.getDate()).padStart(2, "0");
//   return `${year}-${month}-${day}`;
// };

// const Register = () => {
//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     birthDate: "",
//     password: "",
//   });

//   const nav = useNavigate();
//   const latestBirthDate = getLatestBirthDate();

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Reject today's date or a future date (ISO dates compare correctly as text)
//     if (formData.birthDate > latestBirthDate) {
//       alert("Please enter your real birth date.");
//       return;
//     }

//     try {
//       // 1. Create Firebase Authentication account
//       const userCredential = await createUserWithEmailAndPassword(
//         auth,
//         formData.email,
//         formData.password
//       );

//       const user = userCredential.user;

//       // 2. Save additional user information in Firestore
//       await setDoc(doc(db, "users", user.uid), {
//         username: formData.username,
//         email: formData.email,
//         birthDate: formData.birthDate,
//         createdAt: new Date(),
//       });

//       alert("Registration Successful!");

//       // Redirect to login page
//       nav("/login");

//       // Optional: clear form
//       setFormData({
//         username: "",
//         email: "",
//         birthDate: "",
//         password: "",
//       });
//     } catch (error) {
//       console.error("Registration error:", error);
//       alert(error.message);
//     }
//   };

//   return (
//     <div className="register-container">
//       <div className="register-box">
//         <h2>Register</h2>
//         <p>Create your account</p>

//         <form onSubmit={handleSubmit}>
//           {/* Username */}
//           <label>Username</label>
//           <input
//             type="text"
//             name="username"
//             placeholder="Enter username"
//             value={formData.username}
//             onChange={handleChange}
//             required
//           />

//           {/* Email */}
//           <label>Email</label>
//           <input
//             type="email"
//             name="email"
//             placeholder="Enter email"
//             value={formData.email}
//             onChange={handleChange}
//             required
//           />

//           {/* Birth Date */}
//           <label>Birth Date</label>
//           <input
//             type="date"
//             name="birthDate"
//             value={formData.birthDate}
//             onChange={handleChange}
//             max={latestBirthDate}
//             required
//           />

//           {/* Password */}
//           <label>Password</label>
//           <input
//             type="password"
//             name="password"
//             placeholder="Enter password"
//             value={formData.password}
//             onChange={handleChange}
//             required
//           />

//           <button type="submit">Register</button>

//           <button
//             type="button"
//             className="register-home-btn"
//             onClick={() => nav("/")}
//           >
//   ← Back to Home
// </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Register;



import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Register.css";
import { authApi } from "../api/authApi";

const MIN_AGE = 8;

const getLatestBirthDate = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

function calculateAge(dobString) {
  if (!dobString) return null;
  const [year, month, day] = dobString.split("-").map(Number);
  const birthDate = new Date(year, month - 1, day);
  if (Number.isNaN(birthDate.getTime())) return null;

  const today = new Date();
  if (birthDate > today) return -1;

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age -= 1;
  }
  return age;
}

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    birthDate: "",
    password: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const nav = useNavigate();
  const latestBirthDate = getLatestBirthDate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.birthDate || formData.birthDate > latestBirthDate) {
      setErrorMsg("Please enter your real birth date.");
      return;
    }

    const age = calculateAge(formData.birthDate);
    if (age === null || age < 0) {
      setErrorMsg("Please enter a valid date of birth.");
      return;
    }

    if (age < MIN_AGE) {
      setErrorMsg("Registration is not applicable for children under 8.");
      return;
    }

    setSubmitting(true);
    try {
      await authApi.register({
        name: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,
        dob: formData.birthDate,
      });

      alert("Registration Successful!");
      nav("/login");
    } catch (error) {
      setErrorMsg(error?.message || "Registration failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2>Register</h2>
        <p>Create your account (ages 8+)</p>

        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <input
            type="text"
            name="username"
            placeholder="Enter username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Birth Date</label>
          <input
            type="date"
            name="birthDate"
            value={formData.birthDate}
            onChange={handleChange}
            max={latestBirthDate}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            minLength={6}
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={submitting}>
            {submitting ? "Registering..." : "Register"}
          </button>

          {errorMsg && (
            <p
              role="alert"
              style={{
                marginTop: "14px",
                padding: "10px 12px",
                borderRadius: "10px",
                background: "#fff0f3",
                border: "1px solid #f5b8c5",
                color: "#b4233c",
                fontSize: "13px",
                fontWeight: 600,
                textAlign: "center",
              }}
            >
              {errorMsg}
            </p>
          )}

          <button
            type="button"
            className="register-home-btn"
            onClick={() => nav("/")}
          >
            ← Back to Home
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;