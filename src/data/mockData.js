export const kpis = [
  {
    label: 'Total Exposure',
    value: '$4.82B',
    delta: '+3.2%',
    trend: 'up',
    icon: 'building',
    color: 'blue',
    sub: 'vs last quarter',
  },
  {
    label: 'Non-Performing Loans',
    value: '2.4%',
    delta: '-0.3%',
    trend: 'down',
    icon: 'alert',
    color: 'green',
    sub: 'vs last quarter',
  },
  {
    label: 'Expected Credit Loss',
    value: '$58.3M',
    delta: '+1.1%',
    trend: 'up',
    icon: 'coins',
    color: 'amber',
    sub: 'vs last quarter',
  },
  {
    label: 'Provision Coverage',
    value: '81.6%',
    delta: '-0.8%',
    trend: 'down',
    icon: 'shield',
    color: 'red',
    sub: 'vs last quarter',
  },
];

export const counterparties = [
  { name: 'Meridian Corp',    sector: 'Energy',      exposure: 420, expStr: '$420M', pd: 0.8,  lgd: 45, grade: 'BBB', util: 72 },
  { name: 'NovaTech Ltd',     sector: 'Technology',  exposure: 315, expStr: '$315M', pd: 0.3,  lgd: 38, grade: 'A',   util: 55 },
  { name: 'Apex Retail',      sector: 'Retail',      exposure: 280, expStr: '$280M', pd: 2.1,  lgd: 52, grade: 'BB',  util: 88 },
  { name: 'BlueHorizon RE',   sector: 'Real Estate', exposure: 260, expStr: '$260M', pd: 1.4,  lgd: 48, grade: 'BBB', util: 61 },
  { name: 'Sterling Mfg',     sector: 'Industrial',  exposure: 195, expStr: '$195M', pd: 3.8,  lgd: 60, grade: 'B',   util: 94 },
  { name: 'Crestline Finance',sector: 'Financial',   exposure: 180, expStr: '$180M', pd: 0.6,  lgd: 35, grade: 'A',   util: 48 },
  { name: 'PrimeAg Holdings', sector: 'Agriculture', exposure: 155, expStr: '$155M', pd: 2.7,  lgd: 55, grade: 'BB',  util: 76 },
];

export const eclTrend = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  ecl:       [51.2, 53.8, 55.1, 56.7, 57.4, 58.3],
  threshold: [60,   60,   60,   60,   60,   60],
};

export const riskGrade = {
  labels: ['AAA – A', 'BBB', 'BB', 'B & below'],
  data:   [42, 28, 18, 12],
  colors: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'],
};

export const scoreDistribution = {
  labels: ['300–499', '500–579', '580–669', '670–739', '740–799', '800+'],
  data:   [180, 420, 870, 1240, 980, 510],
  colors: ['#ef4444', '#f59e0b', '#f59e0b', '#10b981', '#3b82f6', '#3b82f6'],
};

export const sectors = [
  { name: 'Real Estate', pct: 28, color: '#3b82f6' },
  { name: 'Energy',      pct: 22, color: '#10b981' },
  { name: 'Technology',  pct: 18, color: '#8b5cf6' },
  { name: 'Retail',      pct: 16, color: '#f59e0b' },
  { name: 'Industrial',  pct: 10, color: '#ef4444' },
  { name: 'Other',       pct: 6,  color: '#4a6080' },
];

export const monthlyExposure = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  performing:    [3800, 3850, 3900, 3950, 4020, 4100],
  watchlist:     [450,  460,  470,  480,  490,  510],
  nonPerforming: [100,  108,  112,  108,  106,  116],
};
