import expresss from "express"
import { fiduser, login, register } from "../controller/user.js";
import { protect } from "../middleware/protect.js";
const router=expresss.Router();

router.post("/register",register)
router.post("/login",login)
router.get("/finduser",protect,fiduser)
// routes/user.js
router.get("/verify", protect, (req, res) => {
  res.json({ valid: true, user: req.user });
});

export default router