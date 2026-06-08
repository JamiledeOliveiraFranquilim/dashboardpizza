import React from 'react';
import './TabelaProdutos.css';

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
    <div className="table-wrapper">
      <table className="product-table">
        <thead>
          <tr>
            <th>Produto</th>
            <th>Categoria</th>
            <th>Quantidade</th>
            <th>Preço</th>
            <th>Valor Total</th>
            <th>Mínimo</th>
            <th className="actions-header"></th>
          </tr>
        </thead>
        <tbody>
          {produtos.map(produto => (
            <tr key={produto.id} className={isEstoqueBaixo(produto) ? 'low-stock' : ''}>
              <td className="product-name">{produto.nome}</td>
              <td>
                <span className="category-tag">{produto.categoria}</span>
              </td>
              <td>
                <div className="quantity-cell">
                  <span className="quantity-number">{produto.quantidade}</span>
                  {isEstoqueBaixo(produto) && (
                    <span className="low-stock-badge">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="12" y1="8" x2="12" y2="12"/>
                        <line x1="12" y1="16" x2="12.01" y2="16"/>
                      </svg>
                      Baixo
                    </span>
                  )}
                </div>
              </td>
              <td className="price-cell">{formatarPreco(produto.preco)}</td>
              <td className="total-cell">{formatarPreco(produto.preco * produto.quantidade)}</td>
              <td className="min-cell">{produto.quantidade_minima}</td>
              <td className="actions-cell">
                <button 
                  onClick={() => onEditar(produto)} 
                  className="action-btn edit-btn"
                  title="Editar"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M17 3l4 4-7 7H10v-4l7-7z"/>
                    <path d="M4 20h16"/>
                  </svg>
                </button>
                <button 
                  onClick={() => onExcluir(produto.id)} 
                  className="action-btn delete-btn"
                  title="Excluir"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 7h16"/>
                    <path d="M10 11v6"/>
                    <path d="M14 11v6"/>
                    <path d="M5 7l1 14h12l1-14"/>
                  </svg>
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