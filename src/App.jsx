import React, { useState } from 'react';
import styles from './App.module.css';

function App() {
    const todosOsProdutos = [
        { id: 1, nome: 'Teclado Mecânico', categoria: 'Periféricos', preco: 250.0 },
        { id: 2, nome: 'Mouse Gamer', categoria: 'Periféricos', preco: 120.0 },
        { id: 3, nome: 'Monitor 24 polegadas', categoria: 'Telas', preco: 800.0 },
        { id: 4, nome: 'Headset Bluetooth', categoria: 'Áudio', preco: 180.0 },
        { id: 5, nome: 'Microfone Condensador', categoria: 'Áudio', preco: 300.0 },
    ];

    const [categoriaAtiva, setCategoriaAtiva] = useState('Todos');

    const produtosFiltrados = todosOsProdutos.filter((produto) => {
        if (categoriaAtiva === 'Todos') {
            return true;
        }
        return produto.categoria === categoriaAtiva;
    });

    const categorias = ['Todos', 'Periféricos', 'Telas', 'Áudio'];

    return (
        <div className={styles.container}>
            <h1>Catálogo Tech 🖥️</h1>

            <div className={styles.botoesFiltro}>
                {categorias.map((categoria) => (
                    <button
                        key={categoria}
                        onClick={() => setCategoriaAtiva(categoria)}
                        className={categoriaAtiva === categoria ? styles.botaoAtivo : ''}>
                        {categoria}
                    </button>
                ))}
            </div>

            <p className={styles.avisoCategoria}>
                Exibindo: <strong>{categoriaAtiva}</strong> ({produtosFiltrados.length} itens)
            </p>

            <div className={styles.gradeProdutos}>
                {produtosFiltrados.map((produto) => (
                    <div key={produto.id} className={styles.card}>
                        <h3>{produto.nome}</h3>
                        <span className={styles.badge}>{produto.categoria}</span>
                        <p className={styles.preco}>R$ {produto.preco.toFixed(2)}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;
