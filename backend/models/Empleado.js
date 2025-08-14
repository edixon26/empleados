const { Schema, model } = require("mongoose");

const EmpleadoSchema = new Schema(
  {
    nombre: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    cargo: { type: String, required: true },
    salario: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = model("Empleado", EmpleadoSchema);
