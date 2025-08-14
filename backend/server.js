require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Conexión a MongoDB
connectDB();

// Ruta de prueba
app.get("/", (req, res) => res.send("API Gestión de Empleados OK"));

// Rutas de empleados
app.use("/api/empleados", require("./routes/empleados"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
