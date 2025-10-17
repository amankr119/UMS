const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

const port = 5500;

const corsOptions = {
  origin: "http://localhost:3000",
  methods: "GET,POST,PUT,DELETE",
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

// Middleware to parse JSON request bodies
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/userManagementSystem").then(() => {
  console.log("Connected to MondoDB");
});

// Create User Schema
const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    age: { type: Number, required: true }
  },
  { timestamps: true }
);

// Create User Model
const User = mongoose.model("User", userSchema);

// const users = [
//   {
//     id: 1,
//     name: "Aman kumar",
//     email: "amankumar8252@gmail.com",
//     age: 26
//   },
//   {
//     id: 2,
//     name: "Rahul kumar",
//     email: "rahulkumar82@gmail.com",
//     age: 25
//   },
//   {
//     id: 3,
//     name: "Akash kumar",
//     email: "akashkumar52@gmail.com",
//     age: 24
//   }
// ];

app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching Users", error });
  }
});

// get user by id
app.get("/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(400).json({ message: "Invalid User Id", error });
  }
});

// Post (ceate a new user)
app.post("/users", async (req, res) => {
  try {
    const { name, email, age } = req.body;
    if (!name || !email || !age) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const newUser = new User({ name, email, age });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ message: "Error creating user", error });
  }
});

//PUT (update a user by id)
app.put("/users/:id", async (req, res) => {
  try {
    const { name, email, age } = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, age },
      { new: true, runValidators: true }
    );
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: "Error updating user", error });
  }
});

// Delete (delete a user by id)
app.delete("/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Error deleting user", error });
  }
});

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
