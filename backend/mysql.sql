-- ========================================
-- SCRIPT DE CRIAÇÃO DO BANCO DE DADOS
-- PetSolutions - Sistema de Agendamento
-- ========================================

-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS petshop_agendamento
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

-- Selecionar o banco
USE petshop_agendamento;

-- Criar tabela de agendamentos
CREATE TABLE IF NOT EXISTS agendamentos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    
    -- Dados do Cliente
    nome_cliente VARCHAR(255) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    endereco TEXT,
    
    -- Dados do Pet
    nome_pet VARCHAR(255) NOT NULL,
    especie VARCHAR(100) NOT NULL,
    idade VARCHAR(50) NOT NULL,
    
    -- Serviços e Agendamento
    servicos TEXT,
    data_desejada DATETIME NOT NULL,
    
    -- Informações Importantes
    comportamento VARCHAR(100) NOT NULL,
    observacoes TEXT,
    retirada VARCHAR(100) NOT NULL,
    
    -- Status e Controle
    status VARCHAR(50) DEFAULT 'pendente',
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Índices para melhor performance
    INDEX idx_nome_cliente (nome_cliente),
    INDEX idx_nome_pet (nome_pet),
    INDEX idx_data_desejada (data_desejada),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Inserir alguns dados de exemplo (opcional)
INSERT INTO agendamentos 
(nome_cliente, telefone, endereco, nome_pet, especie, idade, servicos, data_desejada, comportamento, observacoes, retirada, status) 
VALUES
('João Silva', '(75) 9 8888-7777', 'Rua das Flores, 123', 'Rex', 'Cachorro', 'adulto', 'Banho e Tosa Completo, Corte de Unhas', '2025-01-15 14:00:00', 'Calmo', 'Cão muito dócil', 'Buscarei pessoalmente', 'pendente'),
('Maria Santos', '(75) 9 7777-6666', 'Av. Principal, 456', 'Mimi', 'Gato', 'idoso', 'Banho Simples, Escovação Dental', '2025-01-16 10:00:00', 'Medroso', 'Gato assustado com barulhos', 'Entregar em casa', 'confirmado'),
('Pedro Costa', '(75) 9 6666-5555', NULL, 'Thor', 'Cachorro', 'filhote', 'Tosa Higiênica, Limpeza de Ouvidos', '2025-01-17 15:00:00', 'Agitado', 'Primeiro banho', 'Buscarei pessoalmente', 'pendente');

-- Verificar dados inseridos
SELECT * FROM agendamentos;

-- Mostrar estrutura da tabela
DESCRIBE agendamentos;