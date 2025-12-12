import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Ship, Package, ArrowUpRight, ArrowDownRight, Anchor, BarChart3, Activity, Globe } from 'lucide-react';
import './App.css';

/* Data From TradeStat-Eidb-Import-Commodity-wise.xlsx */
const importData = [
  { hscode: '271320', commodity: 'Petroleum Bitumen', value2324: 10588.1, value2425: 9416.36, growth: -11.07 },
  { hscode: '271019', commodity: 'Other Petroleum Oils', value2324: 63620.39, value2425: 61420.16, growth: -3.46 },
  { hscode: '271012', commodity: 'Light Oils & Preparations', value2324: 23762.43, value2425: 20337.43, growth: -14.41 },
  { hscode: '290129', commodity: 'Other Acyclic Hydrocarbons', value2324: 2092.41, value2425: 1980.33, growth: -5.36 },
  { hscode: '290122', commodity: 'Propylene', value2324: 50.82, value2425: 2.5, growth: -95.08 },
  { hscode: '280200', commodity: 'Sulphur Products', value2324: 27.02, value2425: 6.58, growth: -75.64 },
  { hscode: '271020', commodity: 'Petroleum Oils (Other)', value2324: 0.35, value2425: 0.38, growth: 8.17 },
];
/* Data From TradeStat-Eidb-Export-Commodity-wise.xlsx */
const exportData = [
  { hscode: '271320', commodity: 'Petroleum Bitumen', value2324: 635.28, value2425: 574.49, growth: -9.57 },
  { hscode: '271019', commodity: 'Other Petroleum Oils', value2324: 496054.42, value2425: 364166.07, growth: -26.59 },
  { hscode: '271012', commodity: 'Light Oils & Preparations', value2324: 192946.15, value2425: 163420.27, growth: -15.3 },
  { hscode: '290129', commodity: 'Other Acyclic Hydrocarbons', value2324: 33.64, value2425: 47.43, growth: 41.01 },
  { hscode: '290122', commodity: 'Propylene', value2324: 0, value2425: 0, growth: 0 },
  { hscode: '280200', commodity: 'Sulphur Products', value2324: 23.22, value2425: 20.96, growth: -9.72 },
  { hscode: '271020', commodity: 'Petroleum Oils (Other)', value2324: 0.16, value2425: 0.08, growth: -47.53 },
];
/* Major Ports Traffic.xlsx */
const portsData = [
  { port: 'Kolkata', trafficOct: 756, cum25: 38450, cum24: 32932, variation: 17.96 },
  { port: 'Paradip', trafficOct: 4039, cum25: 88972, cum24: 84918, variation: 3.66 },
  { port: 'Visakhapatnam', trafficOct: 2014, cum25: 50007, cum24: 47891, variation: 13.48 },
  { port: 'Ennore', trafficOct: 490, cum25: 27944, cum24: 27699, variation: 2.12 },
  { port: 'Chennai', trafficOct: 1238, cum25: 34362, cum24: 31396, variation: 13.63 },
  { port: 'Chidambaranar', trafficOct: 50, cum25: 25229, cum24: 24563, variation: 10.92 },
  { port: 'Cochin', trafficOct: 2100, cum25: 21766, cum24: 21322, variation: 12.63 },
  { port: 'Mangalore', trafficOct: 2665, cum25: 27162, cum24: 25052, variation: 14.61 },
  { port: 'Mormugao', trafficOct: 36, cum25: 11072, cum24: 9618, variation: -19.08 },
  { port: 'Mumbai', trafficOct: 3804, cum25: 42349, cum24: 40879, variation: 11.93 },
  { port: 'JNPA', trafficOct: 345, cum25: 58133, cum24: 52422, variation: 11.55 },
  { port: 'Kandla', trafficOct: 5670, cum25: 88534, cum24: 83316, variation: 18.8 },
];

const GRADIENT_COLORS = ['#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e'];

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  
  const totalImports2425 = importData.reduce((a, b) => a + b.value2425, 0);
  const totalImports2324 = importData.reduce((a, b) => a + b.value2324, 0);
  const totalExports2425 = exportData.reduce((a, b) => a + b.value2425, 0);
  const totalExports2324 = exportData.reduce((a, b) => a + b.value2324, 0);
  const totalPortTraffic25 = portsData.reduce((a, b) => a + b.cum25, 0);
  const totalPortTraffic24 = portsData.reduce((a, b) => a + b.cum24, 0);
  const avgPortGrowth = (portsData.reduce((a, b) => a + b.variation, 0) / portsData.length).toFixed(2);

  const importGrowth = ((totalImports2425 - totalImports2324) / totalImports2324 * 100).toFixed(1);
  const exportGrowth = ((totalExports2425 - totalExports2324) / totalExports2324 * 100).toFixed(1);
  const portGrowth = ((totalPortTraffic25 - totalPortTraffic24) / totalPortTraffic24 * 100).toFixed(1);

  const tradeBalance = exportData.map((exp, i) => ({
    commodity: exp.commodity.length > 20 ? exp.commodity.substring(0, 20) + '...' : exp.commodity,
    balance: exp.value2425 - importData[i].value2425,
  }));

  const KPICard = ({ title, value, subValue, change, icon: Icon, gradient }) => (
    <div className={`kpi-card ${gradient}`}>
      <div className="kpi-bg-circle-1"></div>
      <div className="kpi-bg-circle-2"></div>
      <div className="kpi-content">
        <div className="kpi-header">
          <div className="kpi-icon-wrapper">
            <Icon size={28} color="white" />
          </div>
          <p className="kpi-title">{title}</p>
        </div>
        <p className="kpi-value">{value}</p>
        {subValue && <p className="kpi-subvalue">{subValue}</p>}
        {change !== undefined && (
          <div className={`kpi-change ${parseFloat(change) >= 0 ? 'positive' : 'negative'}`}>
            {parseFloat(change) >= 0 ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
            <span>{Math.abs(change)}% YoY</span>
          </div>
        )}
      </div>
    </div>
  );

  const TabButton = ({ id, label, icon: Icon, active }) => (
    <button onClick={() => setActiveTab(id)} className={`tab-button ${active ? 'active' : ''}`}>
      <Icon size={22} />
      {label}
    </button>
  );

  return (
    <div className="dashboard">
      <div className="container">
        {/* Header */}
        <div className="header">
          <div className="header-badge">
            <Globe size={20} color="#22d3ee" />
            <span>Real-Time Analytics</span>
          </div>
          <h1 className="header-title">
            India Trade & Ports<span className="gradient-text"> Dashboard</span>
          </h1>
          <p className="header-subtitle">Comprehensive analysis of petroleum trade & major port traffic statistics</p>
        </div>

        {/* KPI Cards */}
        <div className="kpi-grid">
          <KPICard title="Total Imports" value={`₹${(totalImports2425/1000).toFixed(1)}K Cr`} subValue="FY 2024-25" change={importGrowth} icon={Package} gradient="gradient-red" />
          <KPICard title="Total Exports" value={`₹${(totalExports2425/1000).toFixed(1)}K Cr`} subValue="FY 2024-25" change={exportGrowth} icon={TrendingUp} gradient="gradient-green" />
          <KPICard title="Port Traffic" value={`${(totalPortTraffic25/1000).toFixed(0)}K MT`} subValue="Apr-Oct 2025" change={portGrowth} icon={Ship} gradient="gradient-blue" />
          <KPICard title="Active Ports" value="12" subValue={`Avg Growth: ${avgPortGrowth}%`} icon={Anchor} gradient="gradient-purple" />
        </div>

        {/* Tabs */}
        <div className="tabs">
          <TabButton id="overview" label="Overview" icon={Activity} active={activeTab === 'overview'} />
          <TabButton id="imports" label="Imports" icon={Package} active={activeTab === 'imports'} />
          <TabButton id="exports" label="Exports" icon={TrendingUp} active={activeTab === 'exports'} />
          <TabButton id="ports" label="Ports" icon={Ship} active={activeTab === 'ports'} />
        </div>

        {/* Content */}
        <div className="content-area">
          {activeTab === 'overview' && (
            <div className="charts-container">
              <div className="chart-card">
                <h3 className="chart-title"><span className="dot indigo"></span>Trade Balance by Commodity</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={tradeBalance} layout="vertical" margin={{ left: 20, right: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis type="number" tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K Cr`} />
                    <YAxis dataKey="commodity" type="category" width={180} tick={{fontSize: 12}} />
                    <Tooltip formatter={(v) => `₹${v.toLocaleString()} Cr`} />
                    <Bar dataKey="balance" name="Trade Balance" radius={[0, 8, 8, 0]} barSize={35}>
                      {tradeBalance.map((entry, i) => (
                        <Cell key={i} fill={entry.balance >= 0 ? '#22c55e' : '#ef4444'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card">
                <h3 className="chart-title"><span className="dot cyan"></span>Port Traffic YoY Comparison</h3>
                <ResponsiveContainer width="100%" height={500}>
                  <BarChart data={portsData} layout="vertical" margin={{ left: 20, right: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis type="number" tickFormatter={(v) => `${(v/1000).toFixed(0)}K MT`} />
                    <YAxis dataKey="port" type="category" width={120} tick={{fontSize: 12}} />
                    <Tooltip formatter={(v) => `${v.toLocaleString()} '000 MT`} />
                    <Legend />
                    <Bar dataKey="cum25" fill="#6366f1" name="2024-25" radius={[0, 8, 8, 0]} barSize={18} />
                    <Bar dataKey="cum24" fill="#cbd5e1" name="2023-24" radius={[0, 8, 8, 0]} barSize={18} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card">
                <h3 className="chart-title"><span className="dot green"></span>Port-wise YoY Growth Rate (%)</h3>
                <ResponsiveContainer width="100%" height={450}>
                  <BarChart data={portsData} layout="vertical" margin={{ left: 20, right: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis type="number" domain={[-25, 25]} tickFormatter={(v) => `${v}%`} />
                    <YAxis dataKey="port" type="category" width={120} tick={{fontSize: 12}} />
                    <Tooltip formatter={(v) => `${v}%`} />
                    <Bar dataKey="variation" name="% Variation" radius={[0, 8, 8, 0]} barSize={30}>
                      {portsData.map((entry, i) => (
                        <Cell key={i} fill={entry.variation >= 0 ? '#22c55e' : '#ef4444'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {activeTab === 'imports' && (
            <div className="charts-container">
              <div className="chart-card rose-bg">
                <h3 className="chart-title">Import Values Comparison (₹ Crore)</h3>
                <ResponsiveContainer width="100%" height={450}>
                  <BarChart data={importData} layout="vertical" margin={{ left: 20, right: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#fecaca" />
                    <XAxis type="number" tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
                    <YAxis dataKey="commodity" type="category" width={180} tick={{fontSize: 11}} />
                    <Tooltip formatter={(v) => `₹${v.toLocaleString()} Cr`} />
                    <Legend />
                    <Bar dataKey="value2324" fill="#fca5a5" name="FY 2023-24" radius={[0, 8, 8, 0]} barSize={20} />
                    <Bar dataKey="value2425" fill="#ef4444" name="FY 2024-25" radius={[0, 8, 8, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card rose-bg">
                <h3 className="chart-title">Import Growth Rate (%)</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={importData} layout="vertical" margin={{ left: 20, right: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#fecaca" />
                    <XAxis type="number" domain={[-100, 20]} tickFormatter={(v) => `${v}%`} />
                    <YAxis dataKey="commodity" type="category" width={180} tick={{fontSize: 11}} />
                    <Tooltip formatter={(v) => `${v}%`} />
                    <Bar dataKey="growth" name="% Growth" radius={[0, 8, 8, 0]} barSize={35}>
                      {importData.map((entry, i) => (
                        <Cell key={i} fill={entry.growth >= 0 ? '#22c55e' : '#ef4444'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="table-container">
                <table className="data-table">
                  <thead className="table-header-red">
                    <tr>
                      <th>HS Code</th><th>Commodity</th><th>FY 2023-24</th><th>FY 2024-25</th><th>Growth</th>
                    </tr>
                  </thead>
                  <tbody>
                    {importData.map((item, i) => (
                      <tr key={i} className={i % 2 === 0 ? 'row-even-red' : 'row-odd'}>
                        <td className="mono">{item.hscode}</td>
                        <td className="bold">{item.commodity}</td>
                        <td className="right">₹{item.value2324.toLocaleString()} Cr</td>
                        <td className="right">₹{item.value2425.toLocaleString()} Cr</td>
                        <td className={`right bold ${item.growth >= 0 ? 'text-green' : 'text-red'}`}>
                          {item.growth >= 0 ? '+' : ''}{item.growth}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'exports' && (
            <div className="charts-container">
              <div className="chart-card green-bg">
                <h3 className="chart-title">Export Values Comparison (₹ Crore)</h3>
                <ResponsiveContainer width="100%" height={450}>
                  <BarChart data={exportData} layout="vertical" margin={{ left: 20, right: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#a7f3d0" />
                    <XAxis type="number" tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
                    <YAxis dataKey="commodity" type="category" width={180} tick={{fontSize: 11}} />
                    <Tooltip formatter={(v) => `₹${v.toLocaleString()} Cr`} />
                    <Legend />
                    <Bar dataKey="value2324" fill="#86efac" name="FY 2023-24" radius={[0, 8, 8, 0]} barSize={20} />
                    <Bar dataKey="value2425" fill="#22c55e" name="FY 2024-25" radius={[0, 8, 8, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card green-bg">
                <h3 className="chart-title">Export Growth Rate (%)</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={exportData.filter(d => d.growth !== 0)} layout="vertical" margin={{ left: 20, right: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#a7f3d0" />
                    <XAxis type="number" domain={[-50, 50]} tickFormatter={(v) => `${v}%`} />
                    <YAxis dataKey="commodity" type="category" width={180} tick={{fontSize: 11}} />
                    <Tooltip formatter={(v) => `${v}%`} />
                    <Bar dataKey="growth" name="% Growth" radius={[0, 8, 8, 0]} barSize={35}>
                      {exportData.filter(d => d.growth !== 0).map((entry, i) => (
                        <Cell key={i} fill={entry.growth >= 0 ? '#22c55e' : '#ef4444'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="table-container">
                <table className="data-table">
                  <thead className="table-header-green">
                    <tr>
                      <th>HS Code</th><th>Commodity</th><th>FY 2023-24</th><th>FY 2024-25</th><th>Growth</th>
                    </tr>
                  </thead>
                  <tbody>
                    {exportData.map((item, i) => (
                      <tr key={i} className={i % 2 === 0 ? 'row-even-green' : 'row-odd'}>
                        <td className="mono">{item.hscode}</td>
                        <td className="bold">{item.commodity}</td>
                        <td className="right">₹{item.value2324.toLocaleString()} Cr</td>
                        <td className="right">₹{item.value2425.toLocaleString()} Cr</td>
                        <td className={`right bold ${item.growth >= 0 ? 'text-green' : 'text-red'}`}>
                          {item.growth >= 0 ? '+' : ''}{item.growth}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'ports' && (
            <div className="charts-container">
              <div className="chart-card blue-bg">
                <h3 className="chart-title">Port Traffic - October 2025 ('000 Tonnes)</h3>
                <ResponsiveContainer width="100%" height={500}>
                  <BarChart data={portsData} layout="vertical" margin={{ left: 20, right: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#c7d2fe" />
                    <XAxis type="number" tickFormatter={(v) => v.toLocaleString()} />
                    <YAxis dataKey="port" type="category" width={120} tick={{fontSize: 12}} />
                    <Tooltip formatter={(v) => `${v.toLocaleString()} '000 MT`} />
                    <Bar dataKey="trafficOct" name="Oct 2025 Traffic" radius={[0, 8, 8, 0]} barSize={30}>
                      {portsData.map((_, i) => (
                        <Cell key={i} fill={GRADIENT_COLORS[i % GRADIENT_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card blue-bg">
                <h3 className="chart-title">Cumulative Traffic Comparison (Apr-Oct)</h3>
                <ResponsiveContainer width="100%" height={500}>
                  <BarChart data={portsData} layout="vertical" margin={{ left: 20, right: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#c7d2fe" />
                    <XAxis type="number" tickFormatter={(v) => `${(v/1000).toFixed(0)}K`} />
                    <YAxis dataKey="port" type="category" width={120} tick={{fontSize: 12}} />
                    <Tooltip formatter={(v) => `${v.toLocaleString()} '000 MT`} />
                    <Legend />
                    <Bar dataKey="cum25" fill="#6366f1" name="FY 2024-25" radius={[0, 8, 8, 0]} barSize={18} />
                    <Bar dataKey="cum24" fill="#cbd5e1" name="FY 2023-24" radius={[0, 8, 8, 0]} barSize={18} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="table-container">
                <table className="data-table">
                  <thead className="table-header-blue">
                    <tr>
                      <th>Port</th><th>Oct '25</th><th>Apr-Oct '25</th><th>Apr-Oct '24</th><th>Variation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {portsData.map((item, i) => (
                      <tr key={i} className={i % 2 === 0 ? 'row-even-blue' : 'row-odd'}>
                        <td className="bold">{item.port}</td>
                        <td className="right">{item.trafficOct.toLocaleString()}</td>
                        <td className="right">{item.cum25.toLocaleString()}</td>
                        <td className="right">{item.cum24.toLocaleString()}</td>
                        <td className={`right bold ${item.variation >= 0 ? 'text-green' : 'text-red'}`}>
                          {item.variation >= 0 ? '+' : ''}{item.variation}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <div className="footer">
          <p>Data Source: TradeStat EIDB & Indian Ports Association | Dashboard Built with React & Recharts</p>
        </div>
      </div>
    </div>
  );
}

export default App;