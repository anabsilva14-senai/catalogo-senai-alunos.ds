const mysql = require("mysql2");

// Configuração da conexão com o banco de dados
const conexao = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "password", // ⚠️ ALTERE para sua senha do MySQL
    database: "petshop_agendamento",
    port: 3306
});

// Estabelecer conexão
conexao.connect((erro) => {
    if (erro) {
        console.error("❌ Erro na conexão com o MySQL:");
        console.error("   Mensagem:", erro.message);
        console.error("   Código:", erro.code);
        console.error("   Host tentado:", conexao.config.host);
        console.error("   Banco de dados:", conexao.config.database);
        console.error("\n💡 Dicas:");
        console.error("   1. Verifique se o MySQL está rodando");
        console.error("   2. Confirme usuário e senha");
        console.error("   3. Verifique se o banco 'petshop_agendamento' existe");
        return;
    }
    console.log("✅ Conectado ao banco de dados MySQL");
    console.log(`📊 Banco: ${conexao.config.database}`);
    console.log(`🔗 Host: ${conexao.config.host}:${conexao.config.port}`);
});

// Manipulador de erros de conexão
conexao.on('error', (err) => {
    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
        console.error("🔄 Conexão perdida. Tentando reconectar...");
    } else {
        console.error("❌ Erro na conexão:", err.message);
    }
});

module.exports = conexao;