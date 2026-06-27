import { Building2, AlertTriangle, Coins, ShieldAlert, TrendingUp, TrendingDown } from 'lucide-react';
import styles from './KPICard.module.css';

const iconMap = {
  building: Building2,
  alert:    AlertTriangle,
  coins:    Coins,
  shield:   ShieldAlert,
};

const colorMap = {
  blue:  { accent: '#3b82f6', dim: 'rgba(59,130,246,0.12)' },
  green: { accent: '#10b981', dim: 'rgba(16,185,129,0.12)' },
  amber: { accent: '#f59e0b', dim: 'rgba(245,158,11,0.12)' },
  red:   { accent: '#ef4444', dim: 'rgba(239,68,68,0.12)' },
};

export default function KPICard({ label, value, delta, trend, icon, color, sub }) {
  const Icon = iconMap[icon] || Building2;
  const { accent, dim } = colorMap[color] || colorMap.blue;
  const isUp = trend === 'up';
  const DeltaIcon = isUp ? TrendingUp : TrendingDown;
  const deltaColor = isUp ? '#ef4444' : '#10b981';

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.label}>{label}</span>
        <span className={styles.iconWrap} style={{ background: dim }}>
          <Icon size={16} style={{ color: accent }} />
        </span>
      </div>
      <div className={styles.value}>{value}</div>
      <div className={styles.delta} style={{ color: deltaColor }}>
        <DeltaIcon size={12} />
        <span>{delta} {sub}</span>
      </div>
      <div className={styles.bar}>
        <div className={styles.barFill} style={{ background: accent, width: '60%' }} />
      </div>
    </div>
  );
}
