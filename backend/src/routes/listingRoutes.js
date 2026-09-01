import { Router } from "express";
import listingController from "../controllers/listingController.js";

const router = Router();

router.post("/", listingController.createListing);
router.get("/", listingController.getListings);
router.get("/:id", listingController.getListingById);
router.put("/:id", listingController.updateListing);
router.delete("/:id", listingController.deleteListing);

export default router;