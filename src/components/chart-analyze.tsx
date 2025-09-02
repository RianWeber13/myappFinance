"use client"

import { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import { getTransactions } from '@/lib/api';

// As interfaces permanecem as mesmas
interface Transaction {
  id: string;
  description: string;
  type: 'income' | 'expense';
  amount: number;
  bank: { name: string };
  category: { id: string, name: string; icon: string; };
  date: string;
}

interface ChartData {
  name: string;
  value: number;
}

const COLORS = ['#3b82f6', '#60a5fa', '#93c5fd', '#dbeafe', '#1d4ed8', '#2563eb'];

export function ChartAnalyze() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [chartType, setChartType] = useState<'bar' | 'pie' | 'line'>('bar');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTransactions = async () => {
      try {
        const data = await getTransactions();
        if (Array.isArray(data)) {
          setTransactions(data);
        }
      } catch (error) {
        console.error('Erro ao carregar transações:', error);
      } finally {
        setLoading(false);
      }
    };
    loadTransactions();
  }, []);

  const processData = () => {
    const categoryMap = new Map<string, number>();
    const monthlyDataMap = new Map<string, { income: number; expense: number }>();

    transactions.forEach(tx => {
      const date = new Date(tx.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthData = monthlyDataMap.get(monthKey) || { income: 0, expense: 0 };

      if (tx.type === 'expense') {
        const currentCategoryAmount = categoryMap.get(tx.category.name) || 0;
        categoryMap.set(tx.category.name, currentCategoryAmount + tx.amount);
        monthData.expense += tx.amount;
      } else {
        monthData.income += tx.amount;
      }
      monthlyDataMap.set(monthKey, monthData);
    });

    const pieData = Array.from(categoryMap.entries()).map(([name, value]) => ({ name, value }));
    const monthlyData = Array.from(monthlyDataMap.entries()).sort(([a], [b]) => a.localeCompare(b));
    const barData = monthlyData.map(([month, data]) => ({ month, Entradas: data.income, Saídas: data.expense }));
    const lineData = monthlyData.map(([month, data]) => ({ month, Entradas: data.income, Saídas: data.expense }));

    return { pieData, barData, lineData };
  };
  
  const { pieData, barData, lineData } = processData();

  if (loading) {
    return (
      <div style={{ width: "100%", height: "350px", display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
        Carregando análise...
      </div>
    );
  }

  const renderChart = () => {
    switch (chartType) {
      case 'bar':
        return barData.length > 0 ? (
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis dataKey="month" stroke="var(--text-color)" fontSize={12} />
            <YAxis stroke="var(--text-color)" fontSize={12} />
            <Tooltip contentStyle={{ backgroundColor: "var(--card-bg)", border: "1px solid var(--border-color)" }} />
            <Bar dataKey="Entradas" fill="#22c55e" />
            <Bar dataKey="Saídas" fill="#ef4444" />
          </BarChart>
        ) : null;
      case 'pie':
        return pieData.length > 0 ? (
          <PieChart>
            <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
              {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: "var(--card-bg)", border: "1px solid var(--border-color)" }} />
          </PieChart>
        ) : null;
      case 'line':
        return lineData.length > 0 ? (
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis dataKey="month" stroke="var(--text-color)" fontSize={12} />
            <YAxis stroke="var(--text-color)" fontSize={12} />
            <Tooltip contentStyle={{ backgroundColor: "var(--card-bg)", border: "1px solid var(--border-color)" }} />
            <Line type="monotone" dataKey="Entradas" stroke="#22c55e" />
            <Line type="monotone" dataKey="Saídas" stroke="#ef4444" />
          </LineChart>
        ) : null;
      default:
        return null;
    }
  };
  
  const chartElement = renderChart();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "100%", backgroundColor: "var(--card-bg)", borderRadius: "12px", padding: "20px", border: "1px solid var(--border-color)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <h3 style={{ color: "var(--text-color)", margin: 0 }}>Análise de Gastos</h3>
        {/* Botões de seleção de gráfico */}
        <div style={{ display: "flex", gap: "8px" }}>
            <button onClick={() => setChartType('bar')} style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid var(--border-color)", background: chartType === 'bar' ? "var(--primary-color)" : "transparent", color: chartType === 'bar' ? "white" : "var(--text-color)", cursor: "pointer", fontSize: "12px" }}>Barras</button>
            <button onClick={() => setChartType('pie')} style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid var(--border-color)", background: chartType === 'pie' ? "var(--primary-color)" : "transparent", color: chartType === 'pie' ? "white" : "var(--text-color)", cursor: "pointer", fontSize: "12px" }}>Pizza</button>
            <button onClick={() => setChartType('line')} style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid var(--border-color)", background: chartType === 'line' ? "var(--primary-color)" : "transparent", color: chartType === 'line' ? "white" : "var(--text-color)", cursor: "pointer", fontSize: "12px" }}>Linha</button>
        </div>
      </div>

      <div style={{ height: "300px" }}>
        {chartElement ? (
          <ResponsiveContainer width="100%" height="100%">
            {chartElement}
          </ResponsiveContainer>
        ) : (
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%", color: "var(--text-muted)", fontSize: "14px" }}>
            Nenhum dado disponível para exibir no gráfico
          </div>
        )}
      </div>
    </div>
  );
}