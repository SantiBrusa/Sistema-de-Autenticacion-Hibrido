import { Router } from "express";

import verifyToken from "../middlewares/auth.middleware.js";
import verifyRole from "../middlewares/role.middleware.js";

const router = Router();

router.get("/profile", verifyToken, (req, res) => {
  res.json(req.user);
});

router.get("/admin", verifyToken, verifyRole("admin"), (req, res) => {
  res.json({
    message: "Bienvenido admin",
  });
});

export default router;
