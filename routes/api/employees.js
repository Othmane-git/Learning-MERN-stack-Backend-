const express = require("express");
const router = express.Router();
const employeesController = require("../../controllers/employees.Controller");

const ROLES_LIST = require("../../config/rolesList");
const verifyRoles = require("../../middleware/verifyRoles");

router.route("/")
.get(employeesController.getAllEmployees)
.post(employeesController.createEmployee)
.put(employeesController.updateEmployee)
.delete(employeesController.deleteEmployee);
//verifyRoles(ROLES_LIST.Admin,ROLES_LIST.Editor),
router.route("/:username")
.get(employeesController.getEmployee);

module.exports = router;
