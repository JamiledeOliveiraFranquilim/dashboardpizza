import React from 'react';

const TabelaProdutos = ({ produtos, onEditar, onExcluir }) => {
  const formatarPreco = (preco) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(preco);
  };

  const isEstoqueBaixo = (produto) => {
    return produto.quantidade <= produto.quantidade_minima;
  };

  return (
    <div className="tabela-container">
      <table className="produtos-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Categoria</th>
            <th>Quantidade</th>
            <th>Preço</th>
            <th>Valor Total</th>
            <th>Qtd. Mínima</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map(produto => (
            <tr key={produto.id} className={isEstoqueBaixo(produto) ? 'estoque-baixo' : ''}>
              <td>{produto.nome}</td>
              <td>{produto.categoria}</td>
              <td className="quantidade-cell">
                {produto.quantidade}
                {isEstoqueBaixo(produto) && <span className="badge">⚠️ Baixo</span>}
              </td>
              <td>{formatarPreco(produto.preco)}</td>
              <td>{formatarPreco(produto.preco * produto.quantidade)}</td>
              <td>{produto.quantidade_minima}</td>
              <td className="acoes">
                <button 
                  onClick={() => onEditar(produto)} 
                  className="btn-edit"
                  title="Editar"
                >
                  ✏️
                </button>
                <button 
                  onClick={() => onExcluir(produto.id)} 
                  className="btn-delete"
                  title="Excluir"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TabelaProdutos;