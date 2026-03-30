import express from "express";
import {
  createData,
  deleteData,
  getData,
  updateData,
} from "../controllers/main.controller.js";

const router = express.Router();

// CRUD Operations

// R - Get all the data
router.get("/", getData);

// C - Create a data
router.post("/", createData);

// U - Update a data
router.put("/:id", updateData);

// D - Delete a data
router.delete("/:id", deleteData);

export default router;
