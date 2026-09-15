import { Router } from "express";
import listingController from "../controllers/listingController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", authMiddleware, listingController.createListing);

router.get("/", listingController.getListings);

router.get("/:id/health-score",listingController.getHealthScore);

router.get("/:id", listingController.getListingById);

router.put("/:id", authMiddleware, listingController.updateListing);

router.delete("/:id", authMiddleware, listingController.deleteListing);


export default router;