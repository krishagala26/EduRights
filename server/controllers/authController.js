// // // Owner: Member 2 (Backend/API)
// // // TODO: implement using bcryptjs for hashing + jsonwebtoken for tokens.

// // // @route  POST /api/auth/register
// // export const registerUser = async (req, res) => {
// //   res.status(501).json({ success: false, message: "Not implemented yet" });
// // };

// // // @route  POST /api/auth/login
// // export const loginUser = async (req, res) => {
// //   res.status(501).json({ success: false, message: "Not implemented yet" });
// // };


// import jwt from "jsonwebtoken";
// import bcrypt from "bcryptjs";
// import User from "../models/User.js";

// const MIN_AGE = 8;
// const signToken = (id) =>
//   jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });

// const ageGroupFromAge = (age) => (age >= 13 ? "teen" : "kids");

// export const registerUser = async (req, res, next) => {
//   try {
//     const { name, email, password, age } = req.body;
//     const numericAge = Number(age);

//     if (!name || !email || !password || !Number.isFinite(numericAge)) {
//       return res.status(400).json({ success: false, message: "Name, email, password, and valid age are required" });
//     }
//     if (numericAge < MIN_AGE) {
//       return res.status(400).json({ success: false, code: "AGE_RESTRICTED", message: "Registration is not allowed under age 8" });
//     }

//     const normalizedEmail = email.toLowerCase().trim();
//     if (await User.findOne({ email: normalizedEmail })) {
//       return res.status(400).json({ success: false, message: "Email already registered" });
//     }

//     const passwordHash = await bcrypt.hash(String(password), 10);
//     const user = await User.create({
//       name: name.trim(),
//       email: normalizedEmail,
//       password: passwordHash,
//       age: numericAge,
//       ageGroup: ageGroupFromAge(numericAge),
//       role: numericAge >= 13 ? "teen" : "kid",
//     });

//     res.status(201).json({
//       success: true,
//       token: signToken(user._id),
//       user: { _id: user._id, name: user.name, email: user.email, age: user.age, ageGroup: user.ageGroup, role: user.role },
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// export const loginUser = async (req, res, next) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email: String(email || "").toLowerCase().trim() }).select("+password");
//     if (!user || !(await bcrypt.compare(String(password || ""), user.password))) {
//       return res.status(401).json({ success: false, message: "Invalid email or password" });
//     }

//     res.status(200).json({
//       success: true,
//       token: signToken(user._id),
//       user: { _id: user._id, name: user.name, email: user.email, age: user.age, ageGroup: user.ageGroup, role: user.role },
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// export const getMe = async (req, res) => {
//   res.status(200).json({ success: true, user: req.user });
// };

// export const updateProfile = async (req, res, next) => {
//   try {
//     const user = await User.findById(req.user._id);
//     if (!user) return res.status(404).json({ success: false, message: "User not found" });

//     if (req.body.name !== undefined) {
//       const name = String(req.body.name).trim();
//       if (!name) return res.status(400).json({ success: false, message: "Name cannot be empty" });
//       user.name = name;
//     }

//     if (req.body.age !== undefined) {
//       const age = Number(req.body.age);
//       if (!Number.isFinite(age) || age < MIN_AGE) {
//         return res.status(400).json({ success: false, code: "AGE_RESTRICTED", message: "Age must be at least 8" });
//       }
//       user.age = age;
//       user.ageGroup = ageGroupFromAge(age);
//     }

//     await user.save();
//     res.status(200).json({
//       success: true,
//       user: { _id: user._id, name: user.name, email: user.email, age: user.age, ageGroup: user.ageGroup, role: user.role },
//     });
//   } catch (err) {
//     next(err);
//   }
// };


import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

const MIN_AGE = 8;

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

const ageGroupFromAge = (age) => (age >= 13 ? "teen" : "kids");

function parseDobToDate(dob) {
  if (!dob) return null;
  if (dob instanceof Date && !Number.isNaN(dob.getTime())) return dob;

  const str = String(dob).trim();
  const dmy = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(str);
  if (dmy) {
    const day = Number(dmy[1]);
    const month = Number(dmy[2]) - 1;
    const year = Number(dmy[3]);
    const date = new Date(year, month, day);
    if (
      date.getFullYear() === year &&
      date.getMonth() === month &&
      date.getDate() === day
    ) {
      return date;
    }
    return null;
  }

  const parsed = new Date(str);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function calculateAgeFromDob(dob, now = new Date()) {
  const birthDate = parseDobToDate(dob);
  if (!birthDate) return null;
  if (birthDate > now) return -1;

  let age = now.getFullYear() - birthDate.getFullYear();
  const monthDiff = now.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birthDate.getDate())) {
    age -= 1;
  }
  return age;
}

export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, dob, age } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required",
      });
    }

    const numericAge = dob ? calculateAgeFromDob(dob) : Number(age);
    if (numericAge === null || !Number.isFinite(numericAge)) {
      return res.status(400).json({
        success: false,
        message: "Valid date of birth or age is required",
      });
    }

    if (numericAge < MIN_AGE) {
      return res.status(400).json({
        success: false,
        code: "AGE_RESTRICTED",
        message: "Registration is not allowed for users under 8 years old.",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    if (await User.findOne({ email: normalizedEmail })) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }

    const passwordHash = await bcrypt.hash(String(password), 10);
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: passwordHash,
      age: numericAge,
      ageGroup: ageGroupFromAge(numericAge),
      role: numericAge >= 13 ? "teen" : "kid",
    });

    res.status(201).json({
      success: true,
      token: signToken(user._id),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        ageGroup: user.ageGroup,
        role: user.role,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({
      email: String(email || "").toLowerCase().trim(),
    }).select("+password");

    if (!user || !(await bcrypt.compare(String(password || ""), user.password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    res.status(200).json({
      success: true,
      token: signToken(user._id),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        ageGroup: user.ageGroup,
        role: user.role,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const getMe = async (req, res) => {
  res.status(200).json({ success: true, user: req.user });
};

export const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (req.body.name !== undefined) {
      const name = String(req.body.name).trim();
      if (!name) {
        return res.status(400).json({ success: false, message: "Name cannot be empty" });
      }
      user.name = name;
    }

    if (req.body.dob !== undefined || req.body.age !== undefined) {
      const numericAge =
        req.body.dob !== undefined
          ? calculateAgeFromDob(req.body.dob)
          : Number(req.body.age);

      if (numericAge === null || !Number.isFinite(numericAge) || numericAge < MIN_AGE) {
        return res.status(400).json({
          success: false,
          code: "AGE_RESTRICTED",
          message: "Age must be at least 8",
        });
      }
      user.age = numericAge;
      user.ageGroup = ageGroupFromAge(numericAge);
    }

    await user.save();
    res.status(200).json({
      success: true,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        ageGroup: user.ageGroup,
        role: user.role,
      },
    });
  } catch (err) {
    next(err);
  }
};