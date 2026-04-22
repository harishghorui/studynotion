import express from "express"
import { auth, isStudent } from "../middlewares/Auth";
import { capturePayment, verifyPayment } from "../controllers/Payment";
const router = express.Router();


// routes
router.post("/capturePayment", auth, isStudent, capturePayment);
router.post("/verifySignature", auth, isStudent, verifyPayment);



export default router