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
  const [activeTab, setActiveTab] = useState('dashboard');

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
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <line x1="3" y1="9" x2="21" y2="9"/>
                <line x1="9" y1="21" x2="9" y2="15"/>
                <line x1="15" y1="21" x2="15" y2="15"/>
              </svg>
            </div>
            <span className="logo-text">Silviana</span>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          <button 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <line x1="3" y1="9" x2="21" y2="9"/>
              <line x1="9" y1="21" x2="9" y2="15"/>
              <line x1="15" y1="21" x2="15" y2="15"/>
            </svg>
            <span>Dashboard</span>
          </button>
          
          <button 
            className={`nav-item ${activeTab === 'produtos' ? 'active' : ''}`}
            onClick={() => setActiveTab('produtos')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20 7h-4.5M15 4v3M4 7h7.5M9 4v3"/>
              <rect x="3" y="10" width="18" height="11" rx="1"/>
              <line x1="8" y1="14" x2="16" y2="14"/>
            </svg>
            <span>Produtos</span>
          </button>
          
          <button className="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 6v6l4 2"/>
            </svg>
            <span>Relatórios</span>
          </button>
        </nav>
        
        <div className="sidebar-footer">
          <div className="signature">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            <span>Fignature</span>
          </div>
        </div>
      </aside>
      
      <main className="main">
        <header className="top-bar">
          <div className="page-header">
            <h1>Inventory Management</h1>
            <p>Gerencie seu estoque de forma inteligente</p>
          </div>
          <div className="user-actions">
            <button className="notification-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 01-3.46 0"/>
              </svg>
            </button>
            <div className="avatar">SG</div>
          </div>
        </header>
        
        {error && (
          <div className="error-message">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {error}
            <button onClick={() => setError(null)}>Fechar</button>
          </div>
        )}
        
        {activeTab === 'dashboard' && <Dashboard produtos={produtos} />}
        
        {activeTab === 'produtos' && (
          <div className="produtos-container">
            <div className="form-section">
              <div className="section-card">
                <div className="section-header">
                  <h2>Novo Produto</h2>
                </div>
                <ProdutoForm 
                  onSubmit={produtoEditando ? 
                    (produto) => atualizarProduto(produtoEditando.id, produto) : 
                    adicionarProduto
                  }
                  produtoInicial={produtoEditando}
                  onCancel={() => setProdutoEditando(null)}
                />
              </div>
            </div>
            
            <div className="table-section">
              <div className="section-card">
                <div className="section-header">
                  <h2>Catálogo de Produtos</h2>
                  <div className="filters">
                    <div className="search-input">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="11" cy="11" r="8"/>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                      </svg>
                      <input
                        type="text"
                        placeholder="Buscar por nome..."
                        value={filtroNome}
                        onChange={(e) => setFiltroNome(e.target.value)}
                      />
                    </div>
                    <select
                      value={filtroCategoria}
                      onChange={(e) => setFiltroCategoria(e.target.value)}
                      className="category-filter"
                    >
                      <option value="">Todas categorias</option>
                      {categorias.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                    <button onClick={limparFiltros} className="clear-btn">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                      </svg>
                    </button>
                  </div>
                </div>
                
                {loading && (
                  <div className="loading-state">
                    <div className="spinner"></div>
                    <span>Carregando produtos...</span>
                  </div>
                )}
                
                {!loading && produtos.length === 0 && (
                  <div className="empty-state">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      <rect x="3" y="3" width="18" height="18" rx="2"/>
                      <line x1="9" y1="9" x2="15" y2="15"/>
                      <line x1="15" y1="9" x2="9" y2="15"/>
                    </svg>
                    <h3>Nenhum produto encontrado</h3>
                    <p>Adicione seu primeiro produto para começar</p>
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
          </div>
        )}
      </main>
    </div>
  );
}

export default App;