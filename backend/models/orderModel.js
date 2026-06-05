import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  items: [
    {
      productId: String,
      name: { type: String, required: true }, // ✅ Store product name
      image: { type: String, required: true }, // ✅ Store product image URL
      size: { type: String, required: true }, // ✅ Store selected size
      price: { type: Number, required: true }, // ✅ Store product price at purchase time
      quantity: { type: Number, required: true },
      cancelRequest: { type: Boolean, default: false },
      cancelApproved: { type: Boolean, default: false },
      returnRequest: { type: Boolean, default: false },
      returnApproved: { type: Boolean, default: false },
      cancelReason: String,
      returnReason: String,
    },
  ],
  amount: { type: Number, required: true },
  address: { type: Object, required: true },
  status: { type: String, required: true, default: "Order Placed" },
  paymentMethod: { type: String, required: true },
  payment: { type: Boolean, required: true, default: false },
  date: { type: Number, required: true },
});

const orderModel =
  mongoose.models.order || mongoose.model("order", orderSchema);
export default orderModel;
