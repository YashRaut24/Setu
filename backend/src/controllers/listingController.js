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

export default {createListing, getListings};