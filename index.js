const express = require("express");
const mongoose = require("mongoose");
const morgan = require("morgan");
const cors = require("cors");

const errorHandler = require("./middlewares/errorHandler");
const profileRoutes = require("./routes/profileRoutes");
const projectRoutes = require("./routes/projectRoutes");
const skillRoutes = require("./routes/skillRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();
app.use('/uploads', express.static('uploads'));
const port = process.env.PORT || 3030;

app.use(cors());
mongoose
  .connect("mongodb://localhost:27017/myPortfolio")
  .then(() => console.log("DB connected successfully"));

// MIDDLEWARES:
app.use(morgan("dev"));
app.use(express.json());

// ROUTES:
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/projects", projectRoutes);
app.use("/api/v1/skills", skillRoutes);
app.use("/api/v1/contact", contactRoutes);

// GLOBAL ERROR HANDLING:
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
