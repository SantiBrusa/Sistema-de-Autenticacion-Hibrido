import { Router } from "express";

import passport from "passport";

import {
  register,
  login,
  getSession,
  logout,
} from "../controllers/auth.controller.js";

const router = Router();

router.post("/register", register);

router.post("/login", login);

router.get("/session", getSession);

router.post("/logout", logout);

router.get(
  "/github",
  passport.authenticate("github", {
    scope: ["user:email"],
  }),
);

router.get(
  "/github/callback",
  passport.authenticate("github", {
    failureRedirect: "/login",
  }),
  (req, res) => {
    res.json({
      message: "GitHub Login OK",
    });
  },
);

export default router;
