import listingService from "../services/listingService.js";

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
      category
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
  try{
    const listing = await listingService.updateListing(
      req.params.id,
      req.body || {}
    );

    if(!listing){
      return res.status(404).json({
        message: "Listing not found"
      });
    }

    res.status(200).json(listing);
  } catch (err) {
    next(err);
  }
}

const deleteListing = async (req, res, next) => {
  try {
    const listing = await listingService.deleteListing(req.params.id);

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

export default {createListing, getListings, getListingById, updateListing, deleteListing};