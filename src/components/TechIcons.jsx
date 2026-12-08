import React from 'react';

// Python Logo
export function PythonIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 256 255" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid">
      <defs>
        <linearGradient id="pyA" x1="12.959%" y1="12.039%" x2="79.639%" y2="78.201%">
          <stop offset="0%" stopColor="#387EB8"/>
          <stop offset="100%" stopColor="#366994"/>
        </linearGradient>
        <linearGradient id="pyB" x1="19.128%" y1="20.579%" x2="90.742%" y2="88.429%">
          <stop offset="0%" stopColor="#FFC836"/>
          <stop offset="100%" stopColor="#FFD43B"/>
        </linearGradient>
      </defs>
      <path d="M126.916.072c-64.832 0-60.784 28.115-60.784 28.115l.072 29.128h61.868v8.745H41.631S.145 61.355.145 126.77c0 65.417 36.21 63.097 36.21 63.097h21.61v-30.356s-1.165-36.21 35.632-36.21h61.362s34.475.557 34.475-33.319V33.97S194.67.072 126.916.072zM92.802 19.66a11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13 11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.13z" fill="url(#pyA)"/>
      <path d="M128.757 254.126c64.832 0 60.784-28.115 60.784-28.115l-.072-29.127H127.6v-8.745h86.441s41.486 4.705 41.486-60.712c0-65.416-36.21-63.096-36.21-63.096h-21.61v30.355s1.165 36.21-35.632 36.21h-61.362s-34.475-.557-34.475 33.32v56.013s-5.235 33.897 62.518 33.897zm34.114-19.586a11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.131 11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13z" fill="url(#pyB)"/>
    </svg>
  );
}

// SQL Database Icon
export function SQLIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="24" cy="10" rx="18" ry="6" fill="#4FC3F7"/>
      <path d="M6 10v28c0 3.314 8.059 6 18 6s18-2.686 18-6V10" stroke="#0288D1" strokeWidth="2" fill="none"/>
      <ellipse cx="24" cy="10" rx="18" ry="6" stroke="#0288D1" strokeWidth="2" fill="none"/>
      <path d="M6 20c0 3.314 8.059 6 18 6s18-2.686 18-6" stroke="#0288D1" strokeWidth="2" fill="none"/>
      <path d="M6 30c0 3.314 8.059 6 18 6s18-2.686 18-6" stroke="#0288D1" strokeWidth="2" fill="none"/>
      <text x="24" y="27" textAnchor="middle" fill="#01579B" fontSize="8" fontWeight="bold" fontFamily="sans-serif">SQL</text>
    </svg>
  );
}

// Excel Icon
export function ExcelIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="40" height="40" rx="4" fill="#1D6F42"/>
      <path d="M14 16l8 8-8 8M22 16l8 8-8 8" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// Power BI Icon
export function PowerBIIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="22" width="8" height="20" rx="2" fill="#F2C811"/>
      <rect x="20" y="14" width="8" height="28" rx="2" fill="#F2C811"/>
      <rect x="32" y="6" width="8" height="36" rx="2" fill="#F2C811"/>
      <rect x="8" y="22" width="8" height="20" rx="2" fill="url(#pbi1)" fillOpacity="0.8"/>
      <rect x="20" y="14" width="8" height="28" rx="2" fill="url(#pbi2)" fillOpacity="0.8"/>
      <rect x="32" y="6" width="8" height="36" rx="2" fill="url(#pbi3)" fillOpacity="0.8"/>
      <defs>
        <linearGradient id="pbi1" x1="12" y1="22" x2="12" y2="42">
          <stop stopColor="#E8A500"/><stop offset="1" stopColor="#F2C811"/>
        </linearGradient>
        <linearGradient id="pbi2" x1="24" y1="14" x2="24" y2="42">
          <stop stopColor="#E09200"/><stop offset="1" stopColor="#F2C811"/>
        </linearGradient>
        <linearGradient id="pbi3" x1="36" y1="6" x2="36" y2="42">
          <stop stopColor="#D47F00"/><stop offset="1" stopColor="#F2C811"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

// AWS Icon
export function AWSIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13.5 28.5c-1.5-3-2.5-7-2.5-10.5C11 11 17 6 24 6s13 5 13 12c0 3.5-1 7.5-2.5 10.5" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M8 32c3 2 8 4 16 4s13-2 16-4" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M24 36v4M24 40l-4 3M24 40l4 3" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <text x="24" y="27" textAnchor="middle" fill="#FF9900" fontSize="8" fontWeight="bold" fontFamily="sans-serif">AWS</text>
    </svg>
  );
}

// Databricks Icon
export function DatabricksIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4L4 16l20 12 20-12L24 4z" fill="#FF3621" fillOpacity="0.9"/>
      <path d="M4 16v12l20 12V28L4 16z" fill="#FF3621" fillOpacity="0.7"/>
      <path d="M44 16v12L24 40V28l20-12z" fill="#FF3621" fillOpacity="0.5"/>
      <path d="M24 20l-10-6M24 20l10-6" stroke="white" strokeWidth="1" strokeOpacity="0.4"/>
    </svg>
  );
}

// React Icon
export function ReactIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="4" fill="#61DAFB"/>
      <ellipse cx="24" cy="24" rx="20" ry="8" stroke="#61DAFB" strokeWidth="1.8" fill="none" transform="rotate(0 24 24)"/>
      <ellipse cx="24" cy="24" rx="20" ry="8" stroke="#61DAFB" strokeWidth="1.8" fill="none" transform="rotate(60 24 24)"/>
      <ellipse cx="24" cy="24" rx="20" ry="8" stroke="#61DAFB" strokeWidth="1.8" fill="none" transform="rotate(120 24 24)"/>
    </svg>
  );
}

// JavaScript Icon
export function JavaScriptIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="4" fill="#F7DF1E"/>
      <text x="24" y="35" textAnchor="middle" fill="#323330" fontSize="20" fontWeight="bold" fontFamily="monospace">JS</text>
    </svg>
  );
}

// HTML5 Icon
export function HTML5Icon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 4l3.5 38L24 46l14.5-4L42 4H6z" fill="#E44D26"/>
      <path d="M24 8v34l11.5-3.2L38.5 8H24z" fill="#F16529"/>
      <text x="24" y="30" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" fontFamily="sans-serif">5</text>
    </svg>
  );
}

// CSS3 Icon
export function CSS3Icon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 4l3.5 38L24 46l14.5-4L42 4H6z" fill="#1572B6"/>
      <path d="M24 8v34l11.5-3.2L38.5 8H24z" fill="#33A9DC"/>
      <text x="24" y="30" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" fontFamily="sans-serif">3</text>
    </svg>
  );
}

// Node.js Icon
export function NodeJSIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4L6 14v20l18 10 18-10V14L24 4z" fill="#689F63"/>
      <path d="M24 4v40l18-10V14L24 4z" fill="#3C873A" fillOpacity="0.7"/>
      <text x="24" y="28" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="sans-serif">N</text>
    </svg>
  );
}

// TensorFlow Icon
export function TensorFlowIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4L6 14l18 10 18-10L24 4z" fill="#FF6F00"/>
      <path d="M6 14v20l18 10V24L6 14z" fill="#FF6F00"/>
      <path d="M42 14v20L24 44V24l18-10z" fill="#FFA000"/>
      <path d="M24 24v20M15 19v20M33 19v20" stroke="white" strokeWidth="2" strokeOpacity="0.5"/>
    </svg>
  );
}

// Scikit-Learn Icon
export function ScikitLearnIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="20" fill="#F89939" fillOpacity="0.15" stroke="#F89939" strokeWidth="2"/>
      <circle cx="16" cy="18" r="4" fill="#3499CD"/>
      <circle cx="32" cy="18" r="4" fill="#F89939"/>
      <circle cx="24" cy="32" r="4" fill="#9B59B6"/>
      <line x1="19" y1="20" x2="21" y2="29" stroke="#ccc" strokeWidth="1.5"/>
      <line x1="29" y1="20" x2="27" y2="29" stroke="#ccc" strokeWidth="1.5"/>
      <line x1="19" y1="17" x2="29" y2="17" stroke="#ccc" strokeWidth="1.5"/>
    </svg>
  );
}

// Pandas Icon
export function PandasIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="6" width="8" height="12" rx="2" fill="#130754"/>
      <rect x="10" y="22" width="8" height="6" rx="2" fill="#130754"/>
      <rect x="10" y="32" width="8" height="12" rx="2" fill="#130754"/>
      <rect x="30" y="6" width="8" height="12" rx="2" fill="#130754"/>
      <rect x="30" y="22" width="8" height="6" rx="2" fill="#E70488"/>
      <rect x="30" y="32" width="8" height="12" rx="2" fill="#130754"/>
      <rect x="20" y="14" width="8" height="20" rx="2" fill="#130754"/>
    </svg>
  );
}

// NumPy Icon
export function NumPyIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4L8 13v22l16 9 16-9V13L24 4z" fill="#4DABCF" fillOpacity="0.2" stroke="#4DABCF" strokeWidth="2"/>
      <path d="M24 4v40M8 13l16 11 16-11" stroke="#4DABCF" strokeWidth="2"/>
      <path d="M13 18l5 7 5-7 5 7 5-7" stroke="#4D77CF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// Matplotlib Icon (Chart)
export function MatplotlibIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="36" height="36" rx="4" stroke="#11557C" strokeWidth="2" fill="#11557C" fillOpacity="0.1"/>
      <polyline points="10,36 16,28 22,32 28,18 34,22 40,12" stroke="#11557C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <circle cx="16" cy="28" r="2" fill="#E24A33"/>
      <circle cx="22" cy="32" r="2" fill="#348ABD"/>
      <circle cx="28" cy="18" r="2" fill="#988ED5"/>
      <circle cx="34" cy="22" r="2" fill="#FBC15E"/>
    </svg>
  );
}

// Seaborn Icon (Statistical Chart)
export function SeabornIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="36" height="36" rx="4" stroke="#4C72B0" strokeWidth="2" fill="#4C72B0" fillOpacity="0.1"/>
      <rect x="10" y="28" width="6" height="10" rx="1" fill="#4C72B0"/>
      <rect x="18" y="22" width="6" height="16" rx="1" fill="#55A868"/>
      <rect x="26" y="16" width="6" height="22" rx="1" fill="#C44E52"/>
      <rect x="34" y="12" width="6" height="26" rx="1" fill="#8172B2"/>
    </svg>
  );
}

// Apache Spark Icon
export function SparkIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4l3 14 12-8-8 12 14 3-14 3 8 12-12-8-3 14-3-14-12 8 8-12-14-3 14-3-8-12 12 8z" fill="#E25A1C" fillOpacity="0.9"/>
      <circle cx="24" cy="24" r="5" fill="#E25A1C"/>
    </svg>
  );
}

// Gen AI / AI Brain Icon
export function GenAIIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="18" stroke="#8B5CF6" strokeWidth="2" fill="#8B5CF6" fillOpacity="0.1"/>
      <path d="M18 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="20" cy="24" r="2" fill="#8B5CF6"/>
      <circle cx="28" cy="24" r="2" fill="#8B5CF6"/>
      <path d="M20 30c0 0 2 3 4 3s4-3 4-3" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round"/>
      <path d="M12 18l-4-4M36 18l4-4M12 30l-4 4M36 30l4 4M24 6V2M24 46v-4" stroke="#A78BFA" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="8" cy="14" r="1.5" fill="#A78BFA"/>
      <circle cx="40" cy="14" r="1.5" fill="#A78BFA"/>
      <circle cx="8" cy="34" r="1.5" fill="#A78BFA"/>
      <circle cx="40" cy="34" r="1.5" fill="#A78BFA"/>
    </svg>
  );
}

// Data Pipeline Icon
export function DataPipelineIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="18" width="12" height="12" rx="3" stroke="#06B6D4" strokeWidth="2" fill="#06B6D4" fillOpacity="0.15"/>
      <rect x="18" y="18" width="12" height="12" rx="3" stroke="#6366F1" strokeWidth="2" fill="#6366F1" fillOpacity="0.15"/>
      <rect x="32" y="18" width="12" height="12" rx="3" stroke="#8B5CF6" strokeWidth="2" fill="#8B5CF6" fillOpacity="0.15"/>
      <path d="M16 24h2M30 24h2" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round"/>
      <path d="M7 24h6M21 24h6M35 24h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.4"/>
    </svg>
  );
}

// TypeScript Icon
export function TypeScriptIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="4" fill="#3178C6"/>
      <text x="24" y="35" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold" fontFamily="monospace">TS</text>
    </svg>
  );
}

// Streamlit Icon
export function StreamlitIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4L4 20h40L24 4z" fill="#FF4B4B"/>
      <path d="M4 28h40L24 44 4 28z" fill="#FF4B4B" fillOpacity="0.6"/>
      <path d="M4 20v8l20 16 20-16v-8" stroke="#FF4B4B" strokeWidth="1" strokeOpacity="0.3"/>
    </svg>
  );
}

// Jupyter Notebook Icon
export function JupyterIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="20" stroke="#F37626" strokeWidth="2" fill="none"/>
      <circle cx="24" cy="10" r="3" fill="#F37626"/>
      <circle cx="12" cy="36" r="2.5" fill="#989898"/>
      <circle cx="38" cy="32" r="2" fill="#989898"/>
      <path d="M8 18c4-4 12-6 20-4" stroke="#767677" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M40 30c-4 4-12 6-20 4" stroke="#767677" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

// EDA / Bar Chart Analysis Icon
export function EDAIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="36" height="36" rx="4" stroke="#10B981" strokeWidth="2" fill="#10B981" fillOpacity="0.1"/>
      <rect x="10" y="28" width="5" height="10" rx="1" fill="#10B981"/>
      <rect x="17" y="22" width="5" height="16" rx="1" fill="#059669"/>
      <rect x="24" y="14" width="5" height="24" rx="1" fill="#047857"/>
      <rect x="31" y="18" width="5" height="20" rx="1" fill="#10B981"/>
      <circle cx="36" cy="10" r="4" stroke="#F59E0B" strokeWidth="1.5" fill="none"/>
      <line x1="39" y1="13" x2="42" y2="16" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

// Statistical Analysis Icon
export function StatsIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 40c4-8 8-20 12-22s8 10 12 8 6-18 8-22 6 2 4 6" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <circle cx="18" cy="18" r="2" fill="#EC4899"/>
      <circle cx="30" cy="26" r="2" fill="#EC4899"/>
      <line x1="6" y1="42" x2="42" y2="42" stroke="#475569" strokeWidth="1.5"/>
      <line x1="6" y1="6" x2="6" y2="42" stroke="#475569" strokeWidth="1.5"/>
    </svg>
  );
}

// Data Cleaning Icon
export function DataCleaningIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="32" height="32" rx="4" stroke="#06B6D4" strokeWidth="2" fill="#06B6D4" fillOpacity="0.1"/>
      <path d="M16 20h16M16 26h10M16 32h14" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round"/>
      <path d="M34 22l4 4-4 4" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="12" r="2" fill="#EF4444"/>
      <path d="M11 11l2 2M13 11l-2 2" stroke="white" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  );
}

// Model Evaluation Icon
export function ModelEvalIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="18" stroke="#F59E0B" strokeWidth="2" fill="#F59E0B" fillOpacity="0.1"/>
      <path d="M24 10v14l10 6" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="24" cy="24" r="3" fill="#F59E0B"/>
      <path d="M15 38l3-5M33 38l-3-5" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}
