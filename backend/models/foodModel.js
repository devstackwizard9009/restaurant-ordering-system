/*
 * Module: Restaurant Ordering System
 * Author: devstackwizard9009
 *
 * This module is part of a full-stack restaurant
 * ordering application demonstrating real-world
 * order processing workflows.
 */

import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
});

const foodModel = mongoose.models.food || mongoose.model("food", foodSchema);

export default foodModel;