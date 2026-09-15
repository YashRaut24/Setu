import listingService from "../services/listingService.js";
import healthScoreService from "../services/healthScoreService.js";

const createListing = async (req, res, next) => {
  try {
    const { name, category } = req.body || {};

    if (!name || !category) {
      return res.status(400).json({
        message: "Name and category are required"
      });
    }

    const listing = await listingService.createListing({
      name,
      category,
      owner: req.user.userId
    });

    res.status(201).json(listing);
  } catch (err) {
    next(err);
  }
};

const getListings = async (req, res, next) => {
    try{
        const list = await listingService.getAllListings();
        res.status(200).json(list)
    }
    catch (err) {
        next(err);
    }

}

const getHealthScore = async (req, res, next) => {
  try {
    const listing = await listingService.getListingById(
      req.params.id
    );

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found"
      });
    }

    const healthScore =
      healthScoreService.calculateHealthScore(listing);

    res.status(200).json(healthScore);
  } catch (err) {
    next(err);
  }
};

const getListingById = async (req, res, next) => {
  try {
    const listing = await listingService.getListingById(req.params.id);

    if (!listing) { 
      return res.status(404).json({
        message: "Listing not found"
      });
    }

    res.status(200).json(listing);
  } catch (err) {
    next(err);
  }
};

const updateListing = async (req, res, next) => {
  try {
    const listing = await listingService.getListingById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found"
      });
    }

    if (listing.owner.toString() !== req.user.userId.toString()) {
      return res.status(403).json({
        message: "You are not authorized to modify this listing"
      });
    }

    const updatedListing = await listingService.updateListing(
      req.params.id,
      req.body || {}
    );

    res.status(200).json(updatedListing);
  } catch (err) {
    next(err);
  }
};

const deleteListing = async (req, res, next) => {
  try {
    const listing = await listingService.getListingById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found"
      });
    }

    if (listing.owner.toString() !== req.user.userId.toString()) {
      return res.status(403).json({
        message: "You are not authorized to delete this listing"
      });
    }

    const deletedListing = await listingService.deleteListing(
      req.params.id
    );

    res.status(200).json(deletedListing);
  } catch (err) {
    next(err);
  }
};

export default {createListing, getListings, getListingById, updateListing, deleteListing, getHealthScore};