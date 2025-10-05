import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

const Charts = ({ transactions }) => {
  const pieChartRef = useRef(null);
  const barChartRef = useRef(null);
  const pieChartInstance = useRef(null);
  const barChartInstance = useRef(null);

  useEffect(() => {
    // Destroy existing charts
    if (pieChartInstance.current) {
      pieChartInstance.current.destroy();
    }
    if (barChartInstance.current) {
      barChartInstance.current.destroy();
    }

    // Prepare data for pie chart (expense categories)
    const expensesByCategory = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + parseFloat(t.amount);
      });

    const pieData = {
      labels: Object.keys(expensesByCategory),
      datasets: [{
        data: Object.values(expensesByCategory),
        backgroundColor: [
          '#6366f1',
          '#8b5cf6',
          '#ec4899',
          '#f59e0b',
          '#10b981',
          '#3b82f6',
          '#ef4444'
        ],
        borderWidth: 0
      }]
    };

    // Prepare data for bar chart (monthly income vs expenses)
    const monthlyData = {};
    transactions.forEach(t => {
      const date = new Date(t.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { income: 0, expenses: 0 };
      }
      
      if (t.type === 'income') {
        monthlyData[monthKey].income += parseFloat(t.amount);
      } else {
        monthlyData[monthKey].expenses += parseFloat(t.amount);
      }
    });

    const sortedMonths = Object.keys(monthlyData).sort().slice(-6); // Last 6 months
    const barData = {
      labels: sortedMonths.map(month => {
        const [year, m] = month.split('-');
        return new Date(year, m - 1).toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
      }),
      datasets: [
        {
          label: 'Income',
          data: sortedMonths.map(month => monthlyData[month]?.income || 0),
          backgroundColor: '#10b981',
          borderRadius: 8
        },
        {
          label: 'Expenses',
          data: sortedMonths.map(month => monthlyData[month]?.expenses || 0),
          backgroundColor: '#ef4444',
          borderRadius: 8
        }
      ]
    };

    // Create pie chart
    if (pieChartRef.current && Object.keys(expensesByCategory).length > 0) {
      const ctx = pieChartRef.current.getContext('2d');
      pieChartInstance.current = new Chart(ctx, {
        type: 'doughnut',
        data: pieData,
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                padding: 15,
                font: {
                  size: 12
                }
              }
            },
            tooltip: {
              callbacks: {
                label: (context) => {
                  const label = context.label || '';
                  const value = '$' + context.parsed.toFixed(2);
                  const total = context.dataset.data.reduce((a, b) => a + b, 0);
                  const percentage = ((context.parsed / total) * 100).toFixed(1);
                  return `${label}: ${value} (${percentage}%)`;
                }
              }
            }
          }
        }
      });
    }

    // Create bar chart
    if (barChartRef.current && sortedMonths.length > 0) {
      const ctx = barChartRef.current.getContext('2d');
      barChartInstance.current = new Chart(ctx, {
        type: 'bar',
        data: barData,
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'top',
              labels: {
                padding: 15,
                font: {
                  size: 12
                }
              }
            },
            tooltip: {
              callbacks: {
                label: (context) => {
                  return `${context.dataset.label}: $${context.parsed.y.toFixed(2)}`;
                }
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                callback: (value) => '$' + value
              }
            }
          }
        }
      });
    }

    return () => {
      if (pieChartInstance.current) {
        pieChartInstance.current.destroy();
      }
      if (barChartInstance.current) {
        barChartInstance.current.destroy();
      }
    };
  }, [transactions]);

  return (
    <div className="charts-container">
      <div className="chart-card">
        <h3>Expense Categories</h3>
        <div className="chart-wrapper">
          <canvas ref={pieChartRef}></canvas>
        </div>
      </div>
      
      <div className="chart-card">
        <h3>Income vs Expenses</h3>
        <div className="chart-wrapper">
          <canvas ref={barChartRef}></canvas>
        </div>
      </div>
    </div>
  );
};

export default Charts;