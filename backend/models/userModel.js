import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // Keep this for general user name
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    address: {
      firstName: { type: String, default: "" }, // Added firstName
      lastName: { type: String, default: "" }, // Added lastName
      street: { type: String, default: "" },
      city: { type: String, default: "" },
      state: { type: String, default: "" },
      phone: { type: String, default: "" }, // Optional phone number
      zipcode: { type: String, default: "" },
      country: { type: String, default: "" },
    }, // Address updated to match OrderModel
    cartData: { type: Object, default: {} }, // Existing cartData field
  },
  { minimize: false }
);

// Use existing model if it exists, otherwise create a new one
const userModel = mongoose.models.user || mongoose.model("user", userSchema);

export default userModel;
