/*
 * Module: Restaurant Ordering System
 * Author: devstackwizard9009
 *
 * This module is part of a full-stack restaurant
 * ordering application demonstrating real-world
 * order processing workflows.
 */

import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    cartData: {
        type: Object,
        default: {}
    }
}, {minimize:false})

const userModel = mongoose.models.user || mongoose.model("user", userSchema);

export default userModel;