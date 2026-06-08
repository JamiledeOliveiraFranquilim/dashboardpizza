import React, { useState, useEffect } from 'react';
import './ProdutoForm.css';

const ProdutoForm = ({ onSubmit, produtoInicial, onCancel }) => {
  const [formData, setFormData] = useState({
    nome: '',
    categoria: '',
    quantidade: 0,
    preco: 0,
    quantidade_minima: 0
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (produtoInicial) {
      setFormData(produtoInicial);
    }
  }, [produtoInicial]);

  const validarCampos = () => {
    const novosErrors = {};
    
    if (!formData.nome.trim()) {
      novosErrors.nome = 'Nome é obrigatório';
    }
    
    if (!formData.categoria.trim()) {
      novosErrors.categoria = 'Categoria é obrigatória';
    }
    
    if (formData.quantidade < 0) {
      novosErrors.quantidade = 'Quantidade não pode ser negativa';
    }
    
    if (formData.preco < 0) {
      novosErrors.preco = 'Preço não pode ser negativo';
    }
    
    if (formData.quantidade_minima < 0) {
      novosErrors.quantidade_minima = 'Quantidade mínima não pode ser negativa';
    }
    
    setErrors(novosErrors);
    return Object.keys(novosErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validarCampos()) return;
    
    setIsSubmitting(true);
    const result = await onSubmit(formData);
    setIsSubmitting(false);
    
    if (result && result.success && !produtoInicial) {
      setFormData({
        nome: '',
        categoria: '',
        quantidade: 0,
        preco: 0,
        quantidade_minima: 0
      });
      setErrors({});
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantidade' || name === 'preco' || name === 'quantidade_minima' 
        ? parseFloat(value) || 0 
        : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="produto-form">
      <div className="form-group">
        <label>Nome do Produto</label>
        <input
          type="text"
          name="nome"
          value={formData.nome}
          onChange={handleChange}
          placeholder="Digite o nome do produto"
          className={errors.nome ? 'error' : ''}
        />
        {errors.nome && <span className="error-text">{errors.nome}</span>}
      </div>
      
      <div className="form-group">
        <label>Categoria</label>
        <input
          type="text"
          name="categoria"
          value={formData.categoria}
          onChange={handleChange}
          placeholder="Ex: Eletrônicos, Roupas, Alimentos..."
          className={errors.categoria ? 'error' : ''}
        />
        {errors.categoria && <span className="error-text">{errors.categoria}</span>}
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>Quantidade</label>
          <input
            type="number"
            name="quantidade"
            value={formData.quantidade}
            onChange={handleChange}
            min="0"
            step="1"
          />
        </div>
        
        <div className="form-group">
          <label>Preço Unitário</label>
          <input
            type="number"
            name="preco"
            value={formData.preco}
            onChange={handleChange}
            min="0"
            step="0.01"
          />
        </div>
        
        <div className="form-group">
          <label>Qtd. Mínima</label>
          <input
            type="number"
            name="quantidade_minima"
            value={formData.quantidade_minima}
            onChange={handleChange}
            min="0"
            step="1"
          />
        </div>
      </div>
      
      <div className="form-actions">
        <button type="submit" disabled={isSubmitting} className="btn-submit">
          {isSubmitting ? 'Salvando...' : (produtoInicial ? 'Atualizar Produto' : 'Cadastrar Produto')}
        </button>
        {produtoInicial && (
          <button type="button" onClick={onCancel} className="btn-cancel">
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default ProdutoForm;