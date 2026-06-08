import React, { useState, useEffect } from 'react';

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
    
    if (result && result.success) {
      // Limpar formulário se for novo produto
      if (!produtoInicial) {
        setFormData({
          nome: '',
          categoria: '',
          quantidade: 0,
          preco: 0,
          quantidade_minima: 0
        });
      }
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
    // Limpar erro do campo
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="produto-form">
      <div className="form-group">
        <label>Nome do Produto *</label>
        <input
          type="text"
          name="nome"
          value={formData.nome}
          onChange={handleChange}
          className={errors.nome ? 'error' : ''}
        />
        {errors.nome && <span className="error-text">{errors.nome}</span>}
      </div>
      
      <div className="form-group">
        <label>Categoria *</label>
        <input
          type="text"
          name="categoria"
          value={formData.categoria}
          onChange={handleChange}
          className={errors.categoria ? 'error' : ''}
        />
        {errors.categoria && <span className="error-text">{errors.categoria}</span>}
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>Quantidade em Estoque</label>
          <input
            type="number"
            name="quantidade"
            value={formData.quantidade}
            onChange={handleChange}
            min="0"
            step="1"
            className={errors.quantidade ? 'error' : ''}
          />
          {errors.quantidade && <span className="error-text">{errors.quantidade}</span>}
        </div>
        
        <div className="form-group">
          <label>Preço Unitário (R$)</label>
          <input
            type="number"
            name="preco"
            value={formData.preco}
            onChange={handleChange}
            min="0"
            step="0.01"
            className={errors.preco ? 'error' : ''}
          />
          {errors.preco && <span className="error-text">{errors.preco}</span>}
        </div>
        
        <div className="form-group">
          <label>Quantidade Mínima</label>
          <input
            type="number"
            name="quantidade_minima"
            value={formData.quantidade_minima}
            onChange={handleChange}
            min="0"
            step="1"
            className={errors.quantidade_minima ? 'error' : ''}
          />
          {errors.quantidade_minima && <span className="error-text">{errors.quantidade_minima}</span>}
        </div>
      </div>
      
      <div className="form-actions">
        <button type="submit" disabled={isSubmitting} className="btn-primary">
          {isSubmitting ? 'Salvando...' : (produtoInicial ? 'Atualizar' : 'Cadastrar')}
        </button>
        {produtoInicial && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default ProdutoForm;