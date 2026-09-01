import Listing from "../models/listingModel.js";

const createListing = async (data) => {
  const listing = await Listing.create(data);

  return listing;
};

const getAllListings = async () => {
    const listings = await Listing.find();
    
    return listings;
}

const getListingById = async (id) => {
  const listing = await Listing.findById(id);

  return listing;
};

const updateListing  = async (id, data) => {
  const listing = await Listing.findByIdAndUpdate(
    id,
    data,
    {
      new: true,
      runValidators: true
    }
  )
  return listing;
}

const deleteListing = async (id) => {
  const listing = await Listing.findByIdAndDelete(id);

  return listing;
};

export default { createListing, getAllListings, getListingById, updateListing, deleteListing };