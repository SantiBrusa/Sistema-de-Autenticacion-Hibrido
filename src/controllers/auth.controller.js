import bcrypt from "bcrypt";
import User from "../models/User.js";
import passport from "passport";
import { generateToken } from "../utils/jwt.js";

export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Todos los campos son obligatorios",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Usuario ya existe",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      username,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "Usuario registrado",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

export const login = (req, res, next) => {
  passport.authenticate("local", (err, user) => {
    if (err) {
      return next(err);
    }

    if (!user) {
      return res.status(401).json({
        message: "Credenciales incorrectas",
      });
    }

    const token = generateToken(user);

    res.cookie("authToken", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });

    res.json({
      message: "Login exitoso",
      token,
    });
  })(req, res, next);
};

export const getSession = (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({
      authenticated: false,
    });
  }

  res.json({
    authenticated: true,

    user: {
      id: req.user._id,
      username: req.user.username,
      role: req.user.role,
    },
  });
};

export const logout = (req, res) => {
  req.logout(() => {
    req.session.destroy(() => {
      res.clearCookie("authToken");

      res.json({
        message: "Logout exitoso",
      });
    });
  });
};
