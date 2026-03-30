import { model, Schema } from "mongoose";

const dataSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
  },

  phone: {
    type: String,
    required: true,
    match: /^[0-9]{10}$/, // 10 digit validation
  },

  address: {
    type: String,
    required: true,
    trim: true,
  },

  dob: {
    type: Date,
    required: true,
  },

  gender: {
    type: String,
    required: true,
    enum: ["Male", "Female", "Other"],
  },
}, { timestamps: true });

export default model("data", dataSchema);