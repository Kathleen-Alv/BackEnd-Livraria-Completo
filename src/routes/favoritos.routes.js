import express from "express"
import {
    listarFavoritos,
    criarFavorito,
    excluirFavoritos,
    listarFavoritosDeUsuario
    

    
} from "../controllers/favoritos.controller.js";

const router = express.Router();

// usuario / //

router.get("/", listarFavoritos);
router.post("/", criarFavorito);
router.delete("/:id", excluirFavoritos);

// Desafio Extra
//Criar uma rota /favoritos/usuario/:id que liste todos os livros favoritados de um usuário específico.

router.get("/usuario/:id" , listarFavoritosDeUsuario);

export default router;