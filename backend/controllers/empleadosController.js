const Empleado = require("../models/Empleado");

exports.createEmpleado = async (req, res) => {
  try {
    const empleado = new Empleado(req.body);
    await empleado.save();
    return res.status(201).json(empleado);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: "Duplicado (email ya existe)" });
    }
    return res
      .status(500)
      .json({ error: "Error al crear empleado", detail: err.message });
  }
};

exports.getEmpleados = async (_req, res) => {
  const empleados = await Empleado.find().sort({ createdAt: -1 });
  return res.json(empleados);
};

exports.getEmpleado = async (req, res) => {
  const empleado = await Empleado.findById(req.params.id);
  if (!empleado)
    return res.status(404).json({ error: "Empleado no encontrado" });
  return res.json(empleado);
};

exports.updateEmpleado = async (req, res) => {
  try {
    const empleado = await Empleado.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!empleado)
      return res.status(404).json({ error: "Empleado no encontrado" });
    return res.json(empleado);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: "Duplicado (email ya existe)" });
    }
    return res
      .status(500)
      .json({ error: "Error al actualizar", detail: err.message });
  }
};

exports.deleteEmpleado = async (req, res) => {
  const empleado = await Empleado.findByIdAndDelete(req.params.id);
  if (!empleado)
    return res.status(404).json({ error: "Empleado no encontrado" });
  return res.json({ message: "Empleado eliminado", id: req.params.id });
};
