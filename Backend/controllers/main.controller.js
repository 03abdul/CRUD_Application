import Data from "../models/main.model.js";

// R - Get all the data
export const getData = async (req, res) => {
  try {
    const result = await Data.find();
    console.log("Documents:", result);
    res.json(result);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: error.message }); // 500 - Internal Server Error
  }
};

// C - Create a data
export const createData = async (req, res) => {
  try {
    const { name, email, phone, address, dob, gender } = req.body;

    const newEntry = await Data.create({
      name,
      email,
      phone,
      address,
      dob,
      gender,
    });
    console.log("New Document Saved:", newEntry);
    res.status(201).json({ newData: newEntry }); // 201 - New Data Created
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: error.message }); // 500 - Internal Server Error
  }
};

// U - Update a data
export const updateData = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, address, dob, gender } = req.body;

    const updatedData = await Data.findByIdAndUpdate(
      id,
      { name, email, phone, address, dob, gender },
      { new: true, runValidators: true }
    );

    if (!updateData) {
      res.status(404).json({ message: "Data Not Found" }); // 404 - Not Found
    }

    console.log("Newly Updated Data:", updatedData);
    res.json(updatedData);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: error.message }); // 500 - Internal Server Error
  }
};

// D - Delete a data
export const deleteData = async (req, res) => {
  try {
    const { id } = req.params;

    const deleteData = await Data.findByIdAndDelete(id);

    if (!deleteData) {
      res.status(404).json({ message: "Data Not Found" }); // 404 - Not Found
    }

    console.log("Deleted Data:", deleteData);
    res.json({ message: "Data Deleted Successfully!" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: error.message }); // 500 - Internal Server Error
  }
};
