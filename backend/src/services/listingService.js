import Listing from "../models/listingModel.js";

const createListing = async (data) => {
  const listing = await Listing.create(data);

  return listing;
};

const getAllListings = async () => {
    const listings = await Listing.find();
    
    return listings;
}

export default { createListing, getAllListings };