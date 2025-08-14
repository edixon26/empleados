const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/empleadosController");

router.post("/", ctrl.createEmpleado);
router.get("/", ctrl.getEmpleados);
router.get("/:id", ctrl.getEmpleado);
router.put("/:id", ctrl.updateEmpleado);
router.delete("/:id", ctrl.deleteEmpleado);

module.exports = router;
