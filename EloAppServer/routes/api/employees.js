import express from "express";
import * as empController from "../../controllers/employeesController.js";
export const router = express.Router();

// router.use(verifyJWT);

router
    .route("/")
    .get(empController.getAllEmployees)
    .post(empController.createNewEmployee)
    .put(empController.updateEmployee)
    .delete(empController.deleteEmployee);

router.route("/:id").get(empController.getEmployee);
