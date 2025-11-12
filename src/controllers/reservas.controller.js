import { db } from "../config/db.js";

// ============================
//  Reservas De Livros       //
// ============================



//Listar Reservas
export async function listarReservas (req,res) {
    try {
    const [rows] = await db.execute(`SELECT r.id, u.nome, l.titulo, r.data_retirada, r.confirmado_email, r.criado_em FROM reservas r
INNER JOIN usuarios u ON r.usuario_id = u.id
INNER JOIN livros l ON r.livro_id = l.id`);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};
    


// Criar Reserva


export async function criarReserva(req,res){
    try{
        const {id, usuario_id, livro_id, data_retirada, data_devolucao} = req.body;
        if(!id || !usuario_id || !livro_id || !data_retirada || !data_devolucao)
            return res.status(400).json({error: " Escreva Todos os campos , é obrigatorio "});

        await db.execute(
        "INSERT INTO reservas (id, usuario_id, livro_id, data_retirada, data_devolucao) VALUES (?, ?, ?, ?, ?)",
        [id, usuario_id, livro_id, data_retirada, data_devolucao]

        );

        res.json({ mensagem: "Reserva criada com sucesso!" });

  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};


// Exluir Reserva

export async function excluirReserva(req,res){
     try {
    await db.execute("DELETE FROM reservas WHERE id = ?", [req.params.id]);
    res.json({ mensagem: "Reserva deletada com sucesso!" });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }


}



/*Desafio extra 
Criar uma rota /reservas/ativas que liste apenas as reservas com data de devolução maior ou igual à data atual.*/

export async function reservasAtivas(req, res) {
  try {
    const [rows] = await db.execute(`
      SELECT 
          r.id AS reserva_id,
          u.nome AS nome_usuario,
          l.titulo AS titulo_livro,
          r.data_retirada,
          r.data_devolucao
      FROM reservas r
      LEFT JOIN usuarios u ON r.usuario_id = u.id
      LEFT JOIN livros l ON r.livro_id = l.id
      WHERE r.data_devolucao >= CURDATE();
    `);

    if (rows.length === 0) {
      return res.status(404).json({ mensagem: "Nenhuma reserva ativa encontrada." });
    }

    res.json(rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao buscar reservas ativas: " + err.message });
  }
}
