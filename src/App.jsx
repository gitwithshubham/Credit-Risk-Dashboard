import Header from './components/Header';
import KPICard from './components/KPICard';
import Card from './components/Card';
import ECLLineChart from './components/ECLLineChart';
import RiskGradeDonut from './components/RiskGradeDonut';
import ScoreDistBar from './components/ScoreDistBar';
import ExposureStackedBar from './components/ExposureStackedBar';
import CounterpartyTable from './components/CounterpartyTable';
import SectorBars from './components/SectorBars';

import {
  kpis,
  counterparties,
  eclTrend,
  riskGrade,
  scoreDistribution,
  sectors,
  monthlyExposure,
} from './data/mockData';

import styles from './App.module.css';

export default function App() {
  return (
    <div className={styles.app}>
      <Header />

      <main className={styles.main}>

        {/* KPI row */}
        <div className={styles.kpiGrid}>
          {kpis.map((k) => <KPICard key={k.label} {...k} />)}
        </div>

        {/* Row 2: ECL trend + Risk grade donut */}
        <div className={styles.twoCol}>
          <Card title="Monthly ECL trend">
            <div style={{ height: 220 }}>
              <ECLLineChart {...eclTrend} />
            </div>
            <div style={{ display: 'flex', gap: 20, marginTop: 12 }}>
              <LegendDot color="#3b82f6" label="ECL (USD M)" />
              <LegendDot color="#ef4444" label="Risk threshold" dashed />
            </div>
          </Card>
          <Card title="Portfolio by risk grade">
            <RiskGradeDonut {...riskGrade} />
          </Card>
        </div>

        {/* Row 3: Exposure stacked + Sector bars */}
        <div className={styles.twoCol}>
          <Card title="Monthly exposure breakdown">
            <div style={{ height: 200 }}>
              <ExposureStackedBar {...monthlyExposure} />
            </div>
            <div style={{ display: 'flex', gap: 20, marginTop: 12 }}>
              <LegendDot color="#3b82f6" label="Performing" />
              <LegendDot color="#f59e0b" label="Watchlist" />
              <LegendDot color="#ef4444" label="Non-performing" />
            </div>
          </Card>
          <Card title="Sector concentration">
            <SectorBars sectors={sectors} />
          </Card>
        </div>

        {/* Row 4: Score distribution */}
        <Card title="Credit score distribution">
          <div style={{ height: 200 }}>
            <ScoreDistBar {...scoreDistribution} />
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 12, flexWrap: 'wrap' }}>
            <LegendDot color="#ef4444" label="High risk (300–579)" />
            <LegendDot color="#f59e0b" label="Fair (580–669)" />
            <LegendDot color="#10b981" label="Good (670–739)" />
            <LegendDot color="#3b82f6" label="Very good / Exceptional (740+)" />
          </div>
        </Card>

        {/* Row 5: Counterparty table */}
        <Card title="Top counterparty exposures">
          <CounterpartyTable data={counterparties} />
        </Card>

        <footer className={styles.footer}>
          Credit Risk Dashboard · Data as of June 2026 · For demonstration purposes only
        </footer>
      </main>
    </div>
  );
}

function LegendDot({ color, label, dashed }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      {dashed ? (
        <svg width="18" height="2" style={{ flexShrink: 0 }}>
          <line x1="0" y1="1" x2="18" y2="1"
            stroke={color} strokeWidth="2" strokeDasharray="4 3" />
        </svg>
      ) : (
        <div style={{ width: 10, height: 10, borderRadius: 2, background: color, flexShrink: 0 }} />
      )}
      <span style={{ fontSize: 11, color: '#4a6080' }}>{label}</span>
    </div>
  );
}
