import express from "express"
import {
    listarReservas,
    criarReserva,
    excluirReserva,
    reservasAtivas


} from "../controllers/reservas.controller.js";

const router = express.Router();

// usuario / //

router.get("/", listarReservas);
router.post("/", criarReserva);
router.delete("/:id", excluirReserva);

// Desafio Extra
router.get("/ativas" ,reservasAtivas )

export default router;

