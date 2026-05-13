const express = require("express");
const app = express();
const conexao = require("./conecta.js");
const cors = require("cors");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// ROTA PRINCIPAL
app.get("/", (req, res) => {
    res.send("Servidor PetSolutions - Sistema de Agendamento!");
});

// CADASTRAR NOVO AGENDAMENTO 
app.post("/cadastrar", (req, res) => {
    const { 
        nome_cliente, 
        telefone, 
        endereco, 
        nome_pet, 
        especie, 
        idade, 
        servicos, 
        data_desejada, 
        comportamento, 
        observacoes, 
        retirada,
        status 
    } = req.body;

    const sql = `INSERT INTO agendamentos
                (nome_cliente, telefone, endereco, nome_pet, especie, idade, servicos, 
                 data_desejada, comportamento, observacoes, retirada, status)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    conexao.query(sql, 
        [nome_cliente, telefone, endereco, nome_pet, especie, idade, servicos, 
         data_desejada, comportamento, observacoes, retirada, status || 'pendente'],
        (erro, resultado) => {
            if (erro) {
                console.error("Erro ao criar agendamento:", erro);
                res.status(500).json({ 
                    sucesso: false, 
                    erro: "Erro ao criar agendamento: " + erro.message 
                });
                return;
            }
            res.status(201).json({
                sucesso: true,
                mensagem: "Agendamento criado com sucesso!",
                id: resultado.insertId
            });
        });
});

// LISTAR TODOS OS AGENDAMENTOS 
app.get("/listar", (req, res) => {
    const sql = "SELECT * FROM agendamentos ORDER BY data_desejada DESC";

    conexao.query(sql, (erro, resultados) => {
        if (erro) {
            console.error("Erro ao buscar agendamentos:", erro);
            res.status(500).json({ erro: "Erro ao buscar agendamentos." });
            return;
        }
        res.json(resultados);
    });
});

// BUSCAR AGENDAMENTO POR ID 
app.get("/listar/id/:id", (req, res) => {
    const { id } = req.params;
    const sql = "SELECT * FROM agendamentos WHERE id = ?";

    conexao.query(sql, [id], (erro, resultados) => {
        if (erro) {
            console.error("Erro ao buscar agendamento:", erro);
            res.status(500).json({ erro: "Erro ao buscar agendamento." });
            return;
        }
       
        if (resultados.length === 0) {
            return res.status(404).json({ erro: "Agendamento não encontrado." });
        }
       
        res.json(resultados[0]);
    });
});

// BUSCAR AGENDAMENTO POR NOME DO CLIENTE 
app.get("/listar/nome/:nome", (req, res) => {
    const { nome } = req.params;
    const sql = "SELECT * FROM agendamentos WHERE nome_cliente LIKE ? ORDER BY data_desejada DESC";

    conexao.query(sql, [`%${nome}%`], (erro, resultados) => {
        if (erro) {
            console.error("Erro ao buscar agendamento:", erro);
            res.status(500).json({ erro: "Erro ao buscar agendamento." });
            return;
        }
       
        res.json(resultados);
    });
});

// BUSCAR AGENDAMENTO POR NOME DO PET 
app.get("/listar/pet/:nome", (req, res) => {
    const { nome } = req.params;
    const sql = "SELECT * FROM agendamentos WHERE nome_pet LIKE ? ORDER BY data_desejada DESC";

    conexao.query(sql, [`%${nome}%`], (erro, resultados) => {
        if (erro) {
            console.error("Erro ao buscar agendamento:", erro);
            res.status(500).json({ erro: "Erro ao buscar agendamento." });
            return;
        }
       
        res.json(resultados);
    });
});

// ATUALIZAR AGENDAMENTO 
app.put("/alterar/:id", (req, res) => {
    const { id } = req.params;
    const { 
        nome_cliente, 
        telefone, 
        endereco, 
        nome_pet, 
        especie, 
        idade, 
        servicos, 
        data_desejada, 
        comportamento, 
        observacoes, 
        retirada,
        status 
    } = req.body;

    const sql = `
        UPDATE agendamentos
        SET nome_cliente = ?, telefone = ?, endereco = ?, nome_pet = ?, especie = ?, 
            idade = ?, servicos = ?, data_desejada = ?, comportamento = ?, 
            observacoes = ?, retirada = ?, status = ?
        WHERE id = ?
    `;

    conexao.query(sql,
        [nome_cliente, telefone, endereco, nome_pet, especie, idade, servicos, 
         data_desejada, comportamento, observacoes, retirada, status, id],
        (erro, resultado) => {
            if (erro) {
                console.error("Erro ao atualizar agendamento:", erro);
                return res.status(500).json({ 
                    sucesso: false, 
                    erro: "Erro ao atualizar agendamento: " + erro.message 
                });
            }
           
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ 
                    sucesso: false, 
                    erro: "Agendamento não encontrado." 
                });
            }
           
            res.json({ 
                sucesso: true, 
                mensagem: "Agendamento atualizado com sucesso!" 
            });
        });
});

// EXCLUIR AGENDAMENTO 
app.delete("/excluir/:id", (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM agendamentos WHERE id = ?";

    conexao.query(sql, [id], (erro, resultado) => {
        if (erro) {
            console.error("Erro ao excluir agendamento:", erro);
            return res.status(500).json({ 
                sucesso: false, 
                erro: "Erro ao excluir agendamento: " + erro.message 
            });
        }
       
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ 
                sucesso: false, 
                erro: "Agendamento não encontrado." 
            });
        }
       
        res.json({ 
            sucesso: true, 
            mensagem: "Agendamento excluído com sucesso!" 
        });
    });
});

// BUSCAR AGENDAMENTOS POR DATA 
app.get("/listar/data/:data", (req, res) => {
    const { data } = req.params;
    const sql = "SELECT * FROM agendamentos WHERE DATE(data_desejada) = ? ORDER BY data_desejada ASC";

    conexao.query(sql, [data], (erro, resultados) => {
        if (erro) {
            console.error("Erro ao buscar agendamentos por data:", erro);
            res.status(500).json({ erro: "Erro ao buscar agendamentos." });
            return;
        }
        res.json(resultados);
    });
});

// VERIFICAR HORÁRIOS DISPONÍVEIS
app.get("/horarios-disponiveis/:data", (req, res) => {
    const { data } = req.params;
    const sql = "SELECT TIME(data_desejada) as horario FROM agendamentos WHERE DATE(data_desejada) = ?";

    conexao.query(sql, [data], (erro, resultados) => {
        if (erro) {
            console.error("Erro ao verificar horários:", erro);
            res.status(500).json({ erro: "Erro ao verificar horários disponíveis." });
            return;
        }
       
        const horariosOcupados = resultados.map(item => item.horario);
        res.json({ horariosOcupados });
    });
});

// INICIAR SERVIDOR
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor PetSolutions rodando em http://localhost:${PORT}`);
    console.log(`📅 Data de início: ${new Date().toLocaleString('pt-BR')}`);
    console.log(`✅ Aguardando requisições...`);
});