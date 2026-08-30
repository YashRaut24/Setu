import { Router } from "express";
import listingController from "../controllers/listingController.js";

const router = Router();

router.post("/", listingController.createListing);
router.get("/", listingController.getListings);

export default router;