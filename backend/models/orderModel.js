/*
 * Module: Restaurant Ordering System
 * Author: devstackwizard9009
 *
 * This module is part of a full-stack restaurant
 * ordering application demonstrating real-world
 * order processing workflows.
 */

import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    userId: {type: String, required: true},
    items: {type: Array, required: true},
    amount: {type: Number, required: true},
    address: {type: Object, required: true},
    status: {type: String, default: "Food Processing"},
    data: {type: Date, default: Date.now()},
    payment: {type: Boolean, default: false}
})

const orderModel = mongoose.models.order || mongoose.model("order", orderSchema);
export default orderModel; 