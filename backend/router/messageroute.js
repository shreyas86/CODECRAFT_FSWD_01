import express from "express";
// import { protect } from "../middleware/protect.js";
import { createMessage, deleteMessage, getMessages } from "../controller/message.js";
import { protect } from "../middleware/protect.js";


const router = express.Router();

// Protected routes
router.post("/postmessage",protect, createMessage);          // POST /api/messages
router.get("/getmessage", protect,getMessages);   
router.delete("/:id",protect, deleteMessage);     // DELETE /api/messages/:id

export default router;
