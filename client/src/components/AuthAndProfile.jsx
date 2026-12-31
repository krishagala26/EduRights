// import { useEffect, useState } from "react";
// import { authApi, clearToken, getToken, setToken } from "../api/authApi";

// function computeAgeFromDob(dobValue) {
//   if (!dobValue) return null;
//   const raw = String(dobValue).trim();

//   let birthDate;
//   if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(raw)) {
//     const [day, month, year] = raw.split("/").map(Number);
//     birthDate = new Date(year, month - 1, day);
//   } else if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
//     const [year, month, day] = raw.split("-").map(Number);
//     birthDate = new Date(year, month - 1, day);
//   } else {
//     return null;
//   }

//   if (Number.isNaN(birthDate.getTime())) return null;

//   const today = new Date();
//   if (birthDate > today) return -1;

//   let age = today.getFullYear() - birthDate.getFullYear();
//   const monthDiff = today.getMonth() - birthDate.getMonth();
//   if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
//     age -= 1;
//   }
//   return age;
// }

// const styles = {
//   container: {
//     minHeight: "100vh",
//     width: "100%",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     padding: "30px 20px",
//     boxSizing: "border-box",
//     background: "linear-gradient(135deg, #f5f2ff, #e9e4ff, #f8f6ff)",
//     fontFamily: '"Poppins", "Segoe UI", sans-serif',
//   },
//   box: {
//     width: "100%",
//     maxWidth: "420px",
//     padding: "38px",
//     boxSizing: "border-box",
//     background: "#ffffff",
//     border: "1px solid #e8e2ff",
//     borderRadius: "24px",
//     boxShadow: "0 12px 35px rgba(81, 65, 165, 0.13)",
//   },
//   heading: {
//     textAlign: "center",
//     color: "#5141a5",
//     fontSize: "30px",
//     fontWeight: 800,
//     margin: "0 0 8px",
//   },
//   subtitle: {
//     textAlign: "center",
//     color: "#77718f",
//     fontSize: "14px",
//     margin: "0 0 24px",
//     lineHeight: 1.5,
//   },
//   formGroup: {
//     display: "flex",
//     flexDirection: "column",
//     marginBottom: "18px",
//   },
//   label: {
//     marginBottom: "7px",
//     color: "#5141a5",
//     fontSize: "14px",
//     fontWeight: 700,
//   },
//   input: {
//     width: "100%",
//     padding: "13px 14px",
//     boxSizing: "border-box",
//     border: "1.5px solid #ded8f5",
//     borderRadius: "10px",
//     outline: "none",
//     background: "#fcfbff",
//     color: "#29204f",
//     fontSize: "14px",
//   },
//   submitBtn: {
//     width: "100%",
//     marginTop: "10px",
//     padding: "14px",
//     border: "none",
//     borderRadius: "12px",
//     background: "#6654c8",
//     color: "#ffffff",
//     fontSize: "16px",
//     fontWeight: 700,
//     cursor: "pointer",
//     boxShadow: "0 5px 0 #5141a5",
//   },
//   switchBtn: {
//     width: "100%",
//     marginTop: "14px",
//     padding: "13px",
//     border: "2px solid #6654c8",
//     borderRadius: "12px",
//     background: "#f1edff",
//     color: "#5141a5",
//     fontSize: "15px",
//     fontWeight: 700,
//     cursor: "pointer",
//   },
//   msg: {
//     marginTop: "16px",
//     padding: "11px 14px",
//     borderRadius: "10px",
//     background: "#f1edff",
//     color: "#5141a5",
//     fontSize: "14px",
//     fontWeight: 600,
//     textAlign: "center",
//   },
//   err: {
//     marginTop: "16px",
//     padding: "11px 14px",
//     borderRadius: "10px",
//     background: "#fff0f3",
//     border: "1px solid #f5b8c5",
//     color: "#b4233c",
//     fontSize: "14px",
//     fontWeight: 600,
//     textAlign: "center",
//   },
// };

// export default function AuthAndProfile() {
//   const [mode, setMode] = useState("login");
//   const [user, setUser] = useState(null);
//   const [loadingSession, setLoadingSession] = useState(Boolean(getToken()));
//   const [form, setForm] = useState({ name: "", email: "", password: "", dob: "" });
//   const [msg, setMsg] = useState("");
//   const [err, setErr] = useState("");

//   useEffect(() => {
//     const token = getToken();
//     if (!token) return;

//     authApi
//       .me()
//       .then((res) => {
//         setUser(res.user);
//       })
//       .catch(() => {
//         clearToken();
//         setUser(null);
//       })
//       .finally(() => setLoadingSession(false));
//   }, []);

//   const handleAuth = async (e) => {
//     e.preventDefault();
//     setErr("");
//     setMsg("");

//     if (mode === "register") {
//       const computedAge = computeAgeFromDob(form.dob);
//       if (computedAge === null) {
//         setErr("Please enter a valid date of birth.");
//         return;
//       }
//       if (computedAge < 8) {
//         setErr("Registration is not allowed for users under 8.");
//         return;
//       }
//     }

//     try {
//       const res =
//         mode === "register"
//           ? await authApi.register({
//               name: form.name,
//               email: form.email,
//               password: form.password,
//               dob: form.dob,
//             })
//           : await authApi.login({
//               email: form.email,
//               password: form.password,
//             });

//       setToken(res.token);
//       setUser(res.user);
//       setMsg(mode === "register" ? "Account created." : "Logged in.");
//     } catch (e2) {
//       clearToken();
//       setUser(null);
//       setErr(e2.message);
//     }
//   };

//   if (loadingSession) {
//     return (
//       <div style={styles.container}>
//         <div style={styles.box}>
//           <p style={styles.subtitle}>Checking session...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div style={styles.container}>
//       <div style={styles.box}>
//         <h2 style={styles.heading}>{mode === "register" ? "Register" : "Login"}</h2>
//         <p style={styles.subtitle}>
//           {mode === "register"
//             ? "Create your EduRights account."
//             : "Sign in to continue to EduRights."}
//         </p>
//         <form onSubmit={handleAuth}>
//           {mode === "register" && (
//             <>
//               <div style={styles.formGroup}>
//                 <label style={styles.label}>Full Name</label>
//                 <input
//                   style={styles.input}
//                   placeholder="Enter your name"
//                   value={form.name}
//                   onChange={(e) => setForm({ ...form, name: e.target.value })}
//                   required
//                 />
//               </div>
//               <div style={styles.formGroup}>
//                 <label style={styles.label}>Date of Birth</label>
//                 <input
//                   style={styles.input}
//                   type="date"
//                   value={form.dob}
//                   onChange={(e) => setForm({ ...form, dob: e.target.value })}
//                   required
//                 />
//               </div>
//             </>
//           )}
//           <div style={styles.formGroup}>
//             <label style={styles.label}>Email</label>
//             <input
//               style={styles.input}
//               type="email"
//               placeholder="you@example.com"
//               value={form.email}
//               onChange={(e) => setForm({ ...form, email: e.target.value })}
//               required
//             />
//           </div>
//           <div style={styles.formGroup}>
//             <label style={styles.label}>Password</label>
//             <input
//               style={styles.input}
//               type="password"
//               minLength={6}
//               placeholder="At least 6 characters"
//               value={form.password}
//               onChange={(e) => setForm({ ...form, password: e.target.value })}
//               required
//             />
//           </div>
//           <button style={styles.submitBtn} type="submit">
//             {mode === "register" ? "Register" : "Login"}
//           </button>
//           <button
//             style={styles.switchBtn}
//             type="button"
//             onClick={() => {
//               setErr("");
//               setMsg("");
//               setMode(mode === "login" ? "register" : "login");
//             }}
//           >
//             {mode === "login" ? "Switch to Register" : "Switch to Login"}
//           </button>
//         </form>
//         {msg && <p style={styles.msg}>{msg}</p>}
//         {err && <p style={styles.err} role="alert">{err}</p>}
//       </div>
//     </div>
//   );
// }