import { db } from "../config/db.js";
// ============================
//  Favoritos
// ============================






// Listar Favoritos
export async function listarFavoritos(req, res) {
    try {
        const [rows] = await db.execute(`SELECT f.id, u.nome, l.titulo, f.livro_id, f.data_favoritado 
                FROM favoritos f
                LEFT JOIN usuarios u ON f.usuario_id = u.id
                LEFT JOIN livros l ON f.livro_id = l.id`);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
    };


// Criar Favoritos

export async function criarFavorito(req,res){

    try{
        const {id , usuario_id, livro_id , data_favoritado} = req.body;
        if(!id || !usuario_id || !livro_id)
        return res.status(400).json({ erro: "Campos obrigatórios" });

        await db.execute(
        `INSERT INTO favoritos (id, usuario_id, livro_id) VALUES (?, ?, ?)`,
        [id, usuario_id, livro_id]
);

    res.json({ mensagem: "O Favorito foi adicionado com sucesso!" });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};


// excluir Favoritos


export async function excluirFavoritos(req,res) {

    try {
    await db.execute("DELETE FROM favoritos WHERE id = ?", [req.params.id]);


    res.json({ mensagem: "Favorito deletado com sucesso!" });



  } catch (err) {
    res.status(500).json({ erro: err.message });
  }


    
}



// Desafio Extra
//


export async function listarFavoritosDeUsuario(req, res) {
  try {
    const { id } = req.params;

    const [rows] = await db.execute(
      `
      SELECT 
          f.id AS favorito_id,
          u.id AS usuario_id,
          u.nome AS nome_usuario,
          l.id AS livro_id,
          l.titulo AS titulo_livro,
          f.data_favoritado
      FROM favoritos f
      LEFT JOIN usuarios u ON f.usuario_id = u.id
      LEFT JOIN livros l ON f.livro_id = l.id
      WHERE f.usuario_id = ?;
      `,
      [id]
    );

    // Verifica se não encontrou nenhum favorito
    if (rows.length === 0) {
      return res.status(404).json({ erro: "Usuário não encontrado ou sem favoritos" });
    }
    res.json(rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro interno no servidor: " + err.message });
  }
}


    

