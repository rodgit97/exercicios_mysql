const express = require("express");
const connection = require("./db");
const app = express();
const port = 3000;

app.use(express.json());

/*
connection.connect((err) => {
  if (err) {
    console.error("Erro ao conectar ao MySQL:", err.message);
    return;
  }
  console.log("connection established to MySql");
});
*/

app.get("/utilizadores", (req, res) => {
  const query = "SELECT * FROM utilizadores";
  connection.query(query, (err, rows) => {
    if (err) {
      console.error("Erro:", err.message);
      return res.status(500).end("ocorreu um erro");
    }
    res.send(rows);
  });
});

app.get("/utilizadores/:id", (req, res) => {
  const id = req.params.id; //buscar id aos parametros
  const query = "SELECT * FROM utilizadores WHERE id = ?"; //criar query

  connection.query(query, [id], (err, result) => {
    //establecer ligação
    if (err) {
      console.error("Erro:", err.message);
      return res.status(500).end("ocorreu um erro");
    }

    // caso não exista
    if (!result.length) {
      return res.status(404).end("utilizador não encontrado");
    }

    res.json({ resultado: result[0] });
  });
});

app.post("/utilizadores", (req, res) => {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).end("Dados obrigatórios em falta");
  }
  // const Firstname = req.body.Firstname;
  const query =
    "INSERT INTO utilizadores " + "(nome, email) " + "VALUES (?, ?)";
  connection.query(query, [nome, email], (err, result) => {
    if (err) {
      console.error("Erro:", err.message);
      return res.status(500).end("ocorreu um erro");
    }
    res.json({ linhasAfetadas: result.affectedRows });
  });
});

app.delete("/utilizadores/:id", (req, res) => {
  const id = req.params.id;

  const query = "DELETE FROM utilizadores WHERE id = ?";

  connection.query(query, [id], (err, result) => {
    if (err) {
      console.error("Erro:", err.message);
      return res.status(500).end("ocorreu um erro");
    }
    res.json({ linhasAfetadas: result.affectedRows });
  });
});

app.put("/utilizadores/:id", (req, res) => {
  const id = req.params.id;
  const { nome, email } = req.body;

  const query =
    "UPDATE utilizadores SET " + "nome = ?," + "email = ?," + "WHERE id = ?";

  connection.query(query, [nome, email, id], (err, result) => {
    if (err) {
      console.error("Erro:", err.message);
      return res.status(500).end("ocorreu um erro");
    }

    res.redirect("/utilizadores/" + id);
  });
});

app.listen(port,()=>{
    console.log(`servidor iniciado ${port}`);
    
})