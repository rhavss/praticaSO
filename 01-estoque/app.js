const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const db = new sqlite3.Database("database.db");

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS produtos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT,
            quantidade INTEGER
        )
    `);
});

app.get("/", (req, res) => {
    db.all("SELECT * FROM produtos", [], (err, rows) => {
        res.render("index", { produtos: rows });
    });
});

app.post("/adicionar", (req, res) => {
    const { nome, quantidade } = req.body;

    db.run(
        "INSERT INTO produtos(nome, quantidade) VALUES (?, ?)",
        [nome, quantidade],
        () => res.redirect("/")
    );
});

app.get("/deletar/:id", (req, res) => {
    db.run(
        "DELETE FROM produtos WHERE id = ?",
        [req.params.id],
        () => res.redirect("/")
    );
});

app.listen(3000, "0.0.0.0", () => {
    console.log("Servidor rodando");
});