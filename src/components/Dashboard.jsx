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

const Dashboard = ({ produtos }) => {
  // Cálculo dos KPIs
  const kpis = useMemo(() => {
    const totalProdutos = produtos.length;
    const valorTotalEstoque = produtos.reduce((sum, p) => sum + (p.preco * p.quantidade), 0);
    const estoqueBaixo = produtos.filter(p => p.quantidade <= p.quantidade_minima).length;
    
    return { totalProdutos, valorTotalEstoque, estoqueBaixo };
  }, [produtos]);

  // Dados para gráfico de distribuição por categoria
  const dadosPorCategoria = useMemo(() => {
    const categoriaMap = new Map();
    
    produtos.forEach(produto => {
      const valorAtual = categoriaMap.get(produto.categoria) || 0;
      categoriaMap.set(produto.categoria, valorAtual + 1);
    });
    
    return Array.from(categoriaMap.entries()).map(([categoria, quantidade]) => ({
      categoria,
      quantidade
    }));
  }, [produtos]);

  // Dados para gráfico de produtos com maior valor em estoque
  const produtosMaiorValor = useMemo(() => {
    return [...produtos]
      .map(p => ({
        nome: p.nome,
        valorTotal: p.preco * p.quantidade
      }))
      .sort((a, b) => b.valorTotal - a.valorTotal)
      .slice(0, 5);
  }, [produtos]);

  const CORES = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

  return (
    <div className="dashboard">
      <div className="kpi-container">
        <div className="kpi-card">
          <div className="kpi-icon">📦</div>
          <div className="kpi-info">
            <h3>Total de Produtos</h3>
            <p className="kpi-value">{kpis.totalProdutos}</p>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon">💰</div>
          <div className="kpi-info">
            <h3>Valor Total do Estoque</h3>
            <p className="kpi-value">
              {new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL'
              }).format(kpis.valorTotalEstoque)}
            </p>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon">⚠️</div>
          <div className="kpi-info">
            <h3>Produtos com Estoque Baixo</h3>
            <p className="kpi-value">{kpis.estoqueBaixo}</p>
          </div>
        </div>
      </div>
      
      <div className="graficos-container">
        <div className="grafico-card">
          <h3>Distribuição de Produtos por Categoria</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={dadosPorCategoria}
                dataKey="quantidade"
                nameKey="categoria"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {dadosPorCategoria.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={CORES[index % CORES.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="grafico-card">
          <h3>Top 5 Produtos com Maior Valor em Estoque</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={produtosMaiorValor}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="nome" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip 
                formatter={(value) => new Intl.NumberFormat('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                }).format(value)}
              />
              <Legend />
              <Bar dataKey="valorTotal" fill="#8884D8" name="Valor Total" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;