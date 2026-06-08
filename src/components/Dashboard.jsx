import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import './Dashboard.css';

const Dashboard = ({ produtos }) => {
  const kpis = useMemo(() => {
    const totalProdutos = produtos.length;
    const valorTotalEstoque = produtos.reduce((sum, p) => sum + (p.preco * p.quantidade), 0);
    const estoqueBaixo = produtos.filter(p => p.quantidade <= p.quantidade_minima).length;
    const valorMedio = totalProdutos > 0 ? valorTotalEstoque / totalProdutos : 0;
    
    return { totalProdutos, valorTotalEstoque, estoqueBaixo, valorMedio };
  }, [produtos]);

  const dadosPorCategoria = useMemo(() => {
    const categoriaMap = new Map();
    
    produtos.forEach(produto => {
      const valorAtual = categoriaMap.get(produto.categoria) || 0;
      categoriaMap.set(produto.categoria, valorAtual + produto.quantidade);
    });
    
    return Array.from(categoriaMap.entries()).map(([categoria, quantidade]) => ({
      categoria,
      quantidade
    }));
  }, [produtos]);

  const produtosMaiorValor = useMemo(() => {
    return [...produtos]
      .map(p => ({
        nome: p.nome.length > 15 ? p.nome.substring(0, 12) + '...' : p.nome,
        valorTotal: p.preco * p.quantidade
      }))
      .sort((a, b) => b.valorTotal - a.valorTotal)
      .slice(0, 5);
  }, [produtos]);

  const analisePorCategoria = useMemo(() => {
    const categoriasUnicas = [...new Set(produtos.map(p => p.categoria))];
    return categoriasUnicas.slice(0, 6).map(cat => ({
      categoria: cat,
      quantidade: produtos.filter(p => p.categoria === cat).reduce((sum, p) => sum + p.quantidade, 0),
      valor: produtos.filter(p => p.categoria === cat).reduce((sum, p) => sum + (p.preco * p.quantidade), 0)
    }));
  }, [produtos]);

  const CORES = ['#c69fd5', '#d4b0e0', '#e2c4eb', '#f0d8f5', '#f9ecfc'];

  return (
    <div className="dashboard">
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <line x1="3" y1="9" x2="21" y2="9"/>
              <line x1="9" y1="21" x2="9" y2="15"/>
              <line x1="15" y1="21" x2="15" y2="15"/>
            </svg>
          </div>
          <div className="kpi-content">
            <span className="kpi-label">Total de Produtos</span>
            <span className="kpi-value">{kpis.totalProdutos}</span>
            <span className="kpi-trend">+12% este mês</span>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>
              <path d="M8 12h8"/>
              <path d="M12 8v8"/>
            </svg>
          </div>
          <div className="kpi-content">
            <span className="kpi-label">Valor do Estoque</span>
            <span className="kpi-value">
              {new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL'
              }).format(kpis.valorTotalEstoque)}
            </span>
            <span className="kpi-trend">+5.2% este mês</span>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <div className="kpi-content">
            <span className="kpi-label">Estoque Baixo</span>
            <span className="kpi-value">{kpis.estoqueBaixo}</span>
            <span className="kpi-trend trend-down">-3 produtos</span>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2v4M12 22v-4M4 12H2M6 12H4M20 12h-2M22 12h-2"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          </div>
          <div className="kpi-content">
            <span className="kpi-label">Valor Médio</span>
            <span className="kpi-value">
              {new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL'
              }).format(kpis.valorMedio)}
            </span>
            <span className="kpi-trend">por produto</span>
          </div>
        </div>
      </div>
      
      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <h3>Distribuição por Categoria</h3>
            <p>Quantidade total em estoque</p>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={dadosPorCategoria}
                dataKey="quantidade"
                nameKey="categoria"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                label={({ categoria, percent }) => `${categoria} (${(percent * 100).toFixed(0)}%)`}
              >
                {dadosPorCategoria.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={CORES[index % CORES.length]} stroke="none"/>
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="chart-card">
          <div className="chart-header">
            <h3>Produtos de Maior Valor</h3>
            <p>Top 5 produtos em valor de estoque</p>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={produtosMaiorValor} layout="vertical" margin={{ left: 40 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0"/>
              <XAxis 
                type="number" 
                tickFormatter={(value) => 
                  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', notation: 'compact' }).format(value)
                }
              />
              <YAxis type="category" dataKey="nome" width={100} tick={{ fontSize: 12 }}/>
              <Tooltip 
                formatter={(value) => new Intl.NumberFormat('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                }).format(value)}
              />
              <Bar dataKey="valorTotal" fill="#c69fd5" radius={[0, 8, 8, 0]} barSize={32}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="chart-card full-width">
          <div className="chart-header">
            <h3>Análise por Categoria</h3>
            <p>Comparativo de quantidade e valor</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analisePorCategoria} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0"/>
              <XAxis dataKey="categoria"/>
              <YAxis yAxisId="left" tickFormatter={(value) => `${value}`}/>
              <YAxis 
                yAxisId="right" 
                orientation="right" 
                tickFormatter={(value) => 
                  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', notation: 'compact' }).format(value)
                }
              />
              <Tooltip 
                formatter={(value, name) => {
                  if (name === 'valor') {
                    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
                  }
                  return `${value} unidades`;
                }}
              />
              <Legend />
              <Bar yAxisId="left" dataKey="quantidade" name="Quantidade" fill="#c69fd5" radius={[8, 8, 0, 0]} barSize={40}/>
              <Bar yAxisId="right" dataKey="valor" name="Valor Total" fill="#FDFDC9" radius={[8, 8, 0, 0]} barSize={40}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;