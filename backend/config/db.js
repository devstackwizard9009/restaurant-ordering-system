/*
 * Module: Restaurant Ordering System
 * Author: devstackwizard9009
 *
 * This module is part of a full-stack restaurant
 * ordering application demonstrating real-world
 * order processing workflows.
 */

import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose.connect(process.env.MONOG_URL, {
      dbName: "food-del",
    })
    .then(() => {
      console.log("Database Connected");
    })
    .catch((e) => {
      console.log(e);
    });
};
