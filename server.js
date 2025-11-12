// ============================
//  Dependências
// ============================
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

import usuarioRoutes from "./src/routes/usuario.routes.js";
import livrosRoutes from "./src/routes/livros.routes.js";
import avaliacaoRoutes from "./src/routes/avaliacao.routes.js";

import reservasRoutes from"./src/routes/reservas.routes.js";
import favoritosRoutes from"./src/routes/favoritos.routes.js";

// Desafio extra 
import desafioExtra from "./src/routes/avaliacao.routes.js";
import listarFavoritosDeUsuario from "./src/routes/favoritos.routes.js" ;
import reservasAtivas from "./src/routes/reservas.routes.js";


// ============================
//  Configuração do servidor
// ============================
const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("🚀 API rodando com sucesso!");
});

// Rotas
app.use("/usuario", usuarioRoutes);
app.use("/livros", livrosRoutes);
app.use("/avaliacoes", avaliacaoRoutes);
app.use("/reservas" ,reservasRoutes);
app.use("/favoritos" , favoritosRoutes);

//Desafio extra


app.use("/favoritos",listarFavoritosDeUsuario);
app.use("/reservas", reservasAtivas );





// ============================
//  Inicia o servidor
// ============================
const PORT = 3000;
app.listen(PORT, () => console.log(`✅ Servidor rodando na porta ${PORT}`));
