import mongoose from "mongoose";

const listingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    description: {
      type: String
    },

    location: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

const Listing = mongoose.model("Listing", listingSchema);

export default Listing;