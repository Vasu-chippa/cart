import mongoose from "mongoose";

const payment  = new  mongoose.Schema({
    userId: {type: String, default: ""},
    amount: {type: Number, default: 0},
    status: {type: String, default: "pending"},
    paymentMethod: {type: String, default: "card"},
})
export default mongoose.model("payment", payment)