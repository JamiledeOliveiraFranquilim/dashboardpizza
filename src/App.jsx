import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import ProdutoForm from './components/produtoForm';
import TabelaProdutos from './components/TabelaProdutos';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filtroNome, setFiltroNome] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState('');
  const [categorias, setCategorias] = useState([]);
  const [produtoEditando, setProdutoEditando] = useState(null);

  // Carregar produtos do Supabase
  const carregarProdutos = async () => {
    setLoading(true);
    setError(null);
    
    try {
      let query = supabase.from('produtos').select('*');
      
      if (filtroNome) {
        query = query.ilike('nome', `%${filtroNome}%`);
      }
      
      if (filtroCategoria) {
        query = query.eq('categoria', filtroCategoria);
      }
      
      const { data, error } = await query.order('nome');
      
      if (error) throw error;
      
      setProdutos(data || []);
      
      // Extrair categorias únicas para o filtro
      const cats = [...new Set(data.map(p => p.categoria))];
      setCategorias(cats);
      
    } catch (err) {
      setError('Erro ao carregar produtos: ' + err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarProdutos();
  }, [filtroNome, filtroCategoria]);

  // Adicionar produto
  const adicionarProduto = async (produto) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('produtos')
        .insert([produto])
        .select();
      
      if (error) throw error;
      
      await carregarProdutos();
      return { success: true, data };
    } catch (err) {
      setError('Erro ao adicionar produto: ' + err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Atualizar produto
  const atualizarProduto = async (id, produto) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('produtos')
        .update(produto)
        .eq('id', id)
        .select();
      
      if (error) throw error;
      
      await carregarProdutos();
      setProdutoEditando(null);
      return { success: true, data };
    } catch (err) {
      setError('Erro ao atualizar produto: ' + err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Excluir produto
  const excluirProduto = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este produto?')) return;
    
    setLoading(true);
    try {
      const { error } = await supabase
        .from('produtos')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      
      await carregarProdutos();
    } catch (err) {
      setError('Erro ao excluir produto: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const limparFiltros = () => {
    setFiltroNome('');
    setFiltroCategoria('');
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>📦 Controle de Estoque</h1>
      </header>
      
      <main className="app-main">
        {error && (
          <div className="error-message">
            ⚠️ {error}
            <button onClick={() => setError(null)}>Fechar</button>
          </div>
        )}
        
        <Dashboard produtos={produtos} />
        
        <div className="content-container">
          <div className="form-container">
            <h2>{produtoEditando ? '✏️ Editar Produto' : '➕ Novo Produto'}</h2>
            <ProdutoForm 
              onSubmit={produtoEditando ? 
                (produto) => atualizarProduto(produtoEditando.id, produto) : 
                adicionarProduto
              }
              produtoInicial={produtoEditando}
              onCancel={() => setProdutoEditando(null)}
            />
          </div>
          
          <div className="list-container">
            <div className="filtros">
              <input
                type="text"
                placeholder="🔍 Buscar por nome..."
                value={filtroNome}
                onChange={(e) => setFiltroNome(e.target.value)}
                className="busca-input"
              />
              <select
                value={filtroCategoria}
                onChange={(e) => setFiltroCategoria(e.target.value)}
                className="categoria-select"
              >
                <option value="">Todas categorias</option>
                {categorias.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <button onClick={limparFiltros} className="btn-secondary">
                Limpar filtros
              </button>
            </div>
            
            {loading && <div className="loading">Carregando produtos...</div>}
            
            {!loading && produtos.length === 0 && (
              <div className="empty-state">
                📭 Nenhum produto cadastrado
                <p>Clique em "Novo Produto" para começar</p>
              </div>
            )}
            
            {!loading && produtos.length > 0 && (
              <TabelaProdutos 
                produtos={produtos}
                onEditar={setProdutoEditando}
                onExcluir={excluirProduto}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;