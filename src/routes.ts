import { Router } from "express";
import * as clienteController from "./controller/clientesController.js";

const router = Router();

// CRUD Cliente
router.get("/clientes", clienteController.findAll);
router.get("/clientes/:id", clienteController.find);
router.post("/clientes", clienteController.create);
router.put("/clientes/:id", clienteController.update);
router.delete("/clientes/:id", clienteController.deleteCliente);

export default router;