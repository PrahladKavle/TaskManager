import cors from "cors";
import express from "express";
import connectDB from "./dbconnection.js";
import routes from "./routes.js";
import mongoose from "mongoose";

const app = express();
const PORT = process.env.PORT || 5050;

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"],
}));
app.use(express.json());

app.use(routes); 

// Connect to database
connectDB();

// Handle graceful shutdown
const shutdown = async () => {
  try {
    await mongoose.connection.close();
    console.log('MongoDB connection closed');
    process.exit(0);
  } catch (error) {
    console.error('Error closing MongoDB connection:', error);
    process.exit(1);
  }
};

// Handle process signals
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
