import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink, BarChart3,
  TrendingUp, Users, ShoppingBag, Code2, AlertTriangle, RotateCcw, Filter, ArrowUpRight, X
} from 'lucide-react';
import { Github } from './SocialIcons';
import {
  PythonIcon, JavaScriptIcon, TypeScriptIcon, HTML5Icon, CSS3Icon,
  ExcelIcon, PowerBIIcon, JupyterIcon, StreamlitIcon
} from './TechIcons';

// Real mock data for the interactive dashboard
const dashboardData = {
  all: {
    revenue: "$384,200",
    orders: "12,450",
    churnRate: "4.8%",
    products: [
      { name: "Electronics", pct: 45, val: "$172,890" },
      { name: "Furniture", pct: 30, val: "$115,260" },
      { name: "Clothing", pct: 25, val: "$96,050" }
    ],
    salesTrend: [35, 48, 62, 55, 78, 92, 85, 99, 110, 105, 120, 135],
    query: `SELECT 
  SUM(sales) as Total_Revenue,
  COUNT(order_id) as Total_Orders,
  ROUND(COUNT(CASE WHEN churned = 1 THEN 1 END) * 100.0 / COUNT(*), 1) as Churn_Rate
FROM customers_db.sales_transactions;`
  },
  north: {
    revenue: "$112,400",
    orders: "3,820",
    churnRate: "5.2%",
    products: [
      { name: "Electronics", pct: 50, val: "$56,200" },
      { name: "Furniture", pct: 25, val: "$28,100" },
      { name: "Clothing", pct: 25, val: "$28,100" }
    ],
    salesTrend: [10, 15, 20, 18, 25, 30, 28, 32, 35, 33, 38, 42],
    query: `SELECT 
  SUM(sales) as Total_Revenue,
  COUNT(order_id) as Total_Orders
FROM customers_db.sales_transactions
WHERE region = 'North';`
  },
  south: {
    revenue: "$95,600",
    orders: "2,980",
    churnRate: "3.9%",
    products: [
      { name: "Electronics", pct: 40, val: "$38,240" },
      { name: "Furniture", pct: 35, val: "$33,460" },
      { name: "Clothing", pct: 25, val: "$23,900" }
    ],
    salesTrend: [8, 12, 15, 14, 20, 22, 20, 25, 28, 26, 30, 32],
    query: `SELECT 
  SUM(sales) as Total_Revenue,
  COUNT(order_id) as Total_Orders
FROM customers_db.sales_transactions
WHERE region = 'South';`
  },
  east: {
    revenue: "$124,500",
    orders: "4,100",
    churnRate: "4.1%",
    products: [
      { name: "Electronics", pct: 48, val: "$59,760" },
      { name: "Furniture", pct: 28, val: "$34,860" },
      { name: "Clothing", pct: 24, val: "$29,880" }
    ],
    salesTrend: [12, 16, 22, 19, 26, 32, 30, 35, 38, 36, 42, 45],
    query: `SELECT 
  SUM(sales) as Total_Revenue,
  COUNT(order_id) as Total_Orders
FROM customers_db.sales_transactions
WHERE region = 'East';`
  },
  west: {
    revenue: "$51,700",
    orders: "1,550",
    churnRate: "6.5%",
    products: [
      { name: "Electronics", pct: 35, val: "$18,095" },
      { name: "Furniture", pct: 35, val: "$18,095" },
      { name: "Clothing", pct: 30, val: "$15,510" }
    ],
    salesTrend: [5, 5, 5, 4, 7, 8, 7, 7, 9, 10, 10, 16],
    query: `SELECT 
  SUM(sales) as Total_Revenue,
  COUNT(order_id) as Total_Orders
FROM customers_db.sales_transactions
WHERE region = 'West';`
  }
};

// Filter categories for projects
const projectCategories = [
  { id: 'all', name: 'All Projects', icon: Filter },
  { id: 'analytics', name: '📊 Data Analytics' },
  { id: 'web', name: '🌐 Web Dev' },
  { id: 'python', name: '🐍 Python' },
  { id: 'ml', name: '🤖 ML / AI' },
];

// All projects from GitHub
const projectList = [
  // === DATA ANALYTICS ===
  {
    title: "Coffee Shop Sales Dashboard",
    description: "Built a comprehensive sales performance dashboard for a coffee shop chain, tracking revenue trends, product category performance, and store-level KPIs. Implemented advanced data modeling for time-series analysis.",
    tools: ["Excel", "Power BI", "Data Modeling", "KPI Design"],
    github: "https://github.com/Ayushverma-3107/coffee-shop-sales-dashbord",
    category: "analytics",
    Icon: PowerBIIcon,
    langColor: "#F2C811",
    details: "Analyzed daily sales patterns, peak hours, and seasonal trends. Designed interactive slicers for regional and temporal filtering."
  },
  {
    title: "Exploratory Data Analysis (EDA)",
    description: "Performed comprehensive exploratory data analysis using Jupyter Notebooks with Python. Applied statistical methods to uncover data distributions, correlations, and outlier patterns across large datasets.",
    tools: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter"],
    github: "https://github.com/Ayushverma-3107/Exploratory-Data-Analysis--EDA-",
    category: "analytics",
    Icon: JupyterIcon,
    langColor: "#F37626",
    details: "Generated distribution plots, heatmaps, and pair plots to identify feature relationships. Documented insights for data-driven decision-making."
  },
  {
    title: "Streamlit Analytics App",
    description: "Built an interactive web application using Streamlit for data visualization and analytics. Users can upload datasets, apply filters, and generate dynamic visualizations in real-time.",
    tools: ["Python", "Streamlit", "Pandas", "Plotly"],
    github: "https://github.com/Ayushverma-3107/streamlit-project",
    category: "analytics",
    Icon: StreamlitIcon,
    langColor: "#FF4B4B",
    details: "Implemented dynamic chart generation, data filtering pipelines, and export functionality for processed data outputs."
  },
  {
    title: "Streamlit Dashboard v2",
    description: "Advanced version of the Streamlit analytics platform with enhanced visualization capabilities, multi-page navigation, and improved data processing pipeline for handling larger datasets.",
    tools: ["Python", "Streamlit", "NumPy", "Data Pipeline"],
    github: "https://github.com/Ayushverma-3107/3.streamlit_project2",
    category: "analytics",
    Icon: StreamlitIcon,
    langColor: "#FF4B4B",
    details: "Added session state management, caching for performance optimization, and responsive layout design."
  },
  {
    title: "Netflix EDA Project",
    description: "Performed comprehensive exploratory data analysis on Netflix content distribution, country-wise catalogs, release year trends, and genre groupings. Extracted content strategy insights through data storytelling.",
    tools: ["Python", "Pandas", "Matplotlib", "Seaborn", "Data Cleaning"],
    github: "https://github.com/Ayushverma-3107",
    category: "analytics",
    Icon: PythonIcon,
    langColor: "#3776AB",
    details: "Uncovered a significant shift toward TV shows over movies post-2015. Identified top-performing production countries."
  },

  // === MACHINE LEARNING ===
  {
    title: "Customer Churn Prediction",
    description: "Built a classification ML model to predict customer churn using historical data. Performed data preprocessing, feature engineering, and tuned Scikit-Learn classifiers to optimize precision and recall.",
    tools: ["Python", "Pandas", "Scikit-Learn", "Matplotlib", "Model Evaluation"],
    github: "https://github.com/Ayushverma-3107",
    category: "ml",
    Icon: PythonIcon,
    langColor: "#3776AB",
    details: "Trained Random Forest and Logistic Regression models. Focused on recall to capture as many churners as possible."
  },
  {
    title: "SQL Business Insights",
    description: "Designed a suite of advanced analytical SQL queries to answer critical business metrics. Implemented joins, window functions, CTEs, and complex aggregations for efficient reporting.",
    tools: ["SQL", "PostgreSQL", "Window Functions", "CTEs", "Optimization"],
    github: "https://github.com/Ayushverma-3107",
    category: "analytics",
    Icon: ExcelIcon,
    langColor: "#0288D1",
    details: "Optimized multi-table query joins, reducing runtimes by 25%. Extracted rolling LTV and custom transaction schemas."
  },

  // === WEB DEVELOPMENT ===
  {
    title: "Family Travel Tracker",
    description: "A full-stack web application for tracking family travel destinations on an interactive world map. Features user authentication, country selection, and multi-member travel logs with persistent storage.",
    tools: ["JavaScript", "Node.js", "PostgreSQL", "EJS", "Express"],
    github: "https://github.com/Ayushverma-3107/8.5-Family-Travel-Tracker--project-",
    category: "web",
    Icon: JavaScriptIcon,
    langColor: "#F7DF1E",
    details: "Full CRUD operations with PostgreSQL backend. Implemented RESTful API routes and server-side templating with EJS."
  },
  {
    title: "StudySync",
    description: "A beautifully designed educational platform landing page with modern UI/UX, responsive layouts, and smooth animations. Showcases premium CSS design skills with glassmorphism effects.",
    tools: ["HTML", "CSS", "Responsive Design", "Animations"],
    github: "https://github.com/Ayushverma-3107/---StudySync",
    category: "web",
    Icon: CSS3Icon,
    langColor: "#1572B6",
    details: "Implemented modern CSS techniques including grid layouts, custom properties, and scroll-driven animations."
  },
  {
    title: "Habit Tracker",
    description: "A TypeScript-based habit tracking application that helps users build and maintain daily habits. Features streak counting, progress visualization, and data persistence.",
    tools: ["TypeScript", "React", "Local Storage", "Charts"],
    github: "https://github.com/Ayushverma-3107/Habbit-tracker",
    category: "web",
    Icon: TypeScriptIcon,
    langColor: "#3178C6",
    details: "Built with TypeScript for type safety. Implemented habit streaks, weekly views, and progress charts."
  },
  {
    title: "Student Tracker",
    description: "Application that helps students record daily study activities, track subject-wise progress, analyze total and average study hours, and visualize learning patterns over time.",
    tools: ["JavaScript", "HTML", "CSS", "Data Visualization"],
    github: "https://github.com/Ayushverma-3107/student-tracker",
    category: "web",
    Icon: JavaScriptIcon,
    langColor: "#F7DF1E",
    details: "Features subject-wise breakdown, study pattern analysis, and exportable study reports for students."
  },
  {
    title: "Student Tracker 2.0",
    description: "Enhanced version with improved UI, additional features for collaborative study tracking, goal setting, and visual analytics dashboards for study performance insights.",
    tools: ["JavaScript", "CSS", "Analytics", "Progressive Enhancement"],
    github: "https://github.com/Ayushverma-3107/student-tracker-2.0",
    category: "web",
    Icon: JavaScriptIcon,
    langColor: "#F7DF1E",
    details: "Added goal-setting features, collaborative tracking, and enhanced analytics with chart.js visualizations."
  },
  {
    title: "Wedding Invitation",
    description: "A beautifully crafted digital wedding invitation with elegant animations, RSVP functionality, and responsive design. Demonstrates creative web design with attention to aesthetic detail.",
    tools: ["JavaScript", "CSS Animations", "Responsive", "UI Design"],
    github: "https://github.com/Ayushverma-3107/wedding-invitation",
    category: "web",
    Icon: JavaScriptIcon,
    langColor: "#F7DF1E",
    details: "Custom CSS animations, parallax scrolling effects, and an interactive RSVP form with email integration."
  },

  // === PYTHON PROJECTS ===
  {
    title: "Instagram Automation",
    description: "A Python automation project using Selenium and web scraping to automate Instagram interactions. Demonstrates scripting skills for browser automation and API interaction patterns.",
    tools: ["Python", "Selenium", "Web Scraping", "Automation"],
    github: "https://github.com/Ayushverma-3107/Instagram_Automation_Python_Project",
    category: "python",
    Icon: PythonIcon,
    langColor: "#3776AB",
    details: "Implemented browser automation with Selenium WebDriver. Handled dynamic page elements and rate limiting."
  },
  {
    title: "Internet Speed Test",
    description: "A Python utility to measure and log internet download/upload speeds with historical tracking. Features formatted output and speed comparison over time.",
    tools: ["Python", "Speedtest-cli", "Data Logging"],
    github: "https://github.com/Ayushverma-3107/internet_speed_test",
    category: "python",
    Icon: PythonIcon,
    langColor: "#3776AB",
    details: "Automated speed testing with scheduled runs and CSV logging for trend analysis."
  },
  {
    title: "To-Do List Manager",
    description: "A command-line task management application built with Python. Features task CRUD operations, priority levels, due dates, and persistent file-based storage.",
    tools: ["Python", "File I/O", "CLI", "Data Persistence"],
    github: "https://github.com/Ayushverma-3107/To-Do-List-Manager",
    category: "python",
    Icon: PythonIcon,
    langColor: "#3776AB",
    details: "Clean CLI interface with colored output, task filtering by status/priority, and JSON-based storage."
  },
  {
    title: "Tic-Tac-Toe Game",
    description: "An interactive Python console game with AI opponent using minimax algorithm. Features difficulty levels and clean game state management.",
    tools: ["Python", "Algorithms", "Game Logic", "AI"],
    github: "https://github.com/Ayushverma-3107/Tic-Tac-Toe-Game",
    category: "python",
    Icon: PythonIcon,
    langColor: "#3776AB",
    details: "Implemented minimax algorithm for unbeatable AI. Clean separation of game logic and display."
  },
  {
    title: "Rock Paper Scissors",
    description: "A Python-based Rock Paper Scissors game with score tracking, round history, and probability-based AI that adapts to player patterns over time.",
    tools: ["Python", "Random", "Game Design", "Pattern Recognition"],
    github: "https://github.com/Ayushverma-3107/Rock-Paper-Scissors",
    category: "python",
    Icon: PythonIcon,
    langColor: "#3776AB",
    details: "Added adaptive AI that tracks player move frequency and adjusts strategy accordingly."
  },
];

export default function Projects() {
  const [activeRegion, setActiveRegion] = useState("all");
  const [dashboardTab, setDashboardTab] = useState("dashboard");
  const [projectFilter, setProjectFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const currentData = dashboardData[activeRegion];

  useEffect(() => {
    if (!selectedProject) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const filteredProjects = projectFilter === 'all'
    ? projectList
    : projectList.filter(p => p.category === projectFilter);

  // SVG Chart path calculation helper
  const getMaxY = () => Math.max(...currentData.salesTrend);
  const chartPoints = currentData.salesTrend.map((val, idx) => {
    const x = (idx / 11) * 100;
    const maxY = getMaxY();
    const y = 100 - (val / maxY) * 75;
    return `${x},${y}`;
  }).join(" ");

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-950">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">

        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-200">02 / Selected work</h2>
            <p className="mt-2 text-3xl font-extrabold text-white sm:text-4xl font-sans">
              Projects with a point of view
            </p>
            <div className="mt-4 h-1 w-20 bg-indigo-500 mx-auto rounded-full" />
            <p className="mt-4 text-gray-400">
              Explore an interactive dashboard preview and projects across analytics, web development, and Python.
            </p>
          </motion.div>
        </div>

        {/* 1. SALES PERFORMANCE DASHBOARD (PREMIUM LIVE WIDGET) */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl overflow-hidden border border-indigo-500/20 shadow-2xl shadow-indigo-500/5"
          >
            {/* Dashboard Header Bar */}
            <div className="bg-slate-900/60 px-6 py-5 border-b border-white/5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-indigo-500/10 text-indigo-400 rounded-lg flex items-center justify-center">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-bold text-white leading-tight">Sales & Customer Churn Performance Dashboard</h3>
                  <p className="text-xs text-indigo-300 font-semibold mt-0.5">Interactive preview · illustrative sample data</p>
                </div>
              </div>

              {/* Region Selector Filter */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 font-semibold mr-1">Region:</span>
                <div className="flex bg-slate-950 p-1 rounded-xl border border-white/5">
                  {["all", "north", "south", "east", "west"].map((region) => (
                    <button
                      key={region}
                      onClick={() => setActiveRegion(region)}
                      aria-pressed={activeRegion === region}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all uppercase ${
                        activeRegion === region
                          ? 'bg-indigo-600 text-white shadow'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      {region}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Dashboard Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12">

              {/* Left Column: Metrics & Visualization */}
              <div className="lg:col-span-8 p-6 lg:p-8 border-r border-white/5">

                {/* Dashboard Tabs */}
                <div className="flex border-b border-white/5 mb-6">
                  <button
                    onClick={() => setDashboardTab("dashboard")}
                    className={`pb-3 text-sm font-semibold border-b-2 px-4 transition-colors ${
                      dashboardTab === "dashboard"
                        ? 'border-cyan-400 text-cyan-400'
                        : 'border-transparent text-gray-400 hover:text-white'
                    }`}
                  >
                    Visual Analytics
                  </button>
                  <button
                    onClick={() => setDashboardTab("code")}
                    className={`pb-3 text-sm font-semibold border-b-2 px-4 transition-colors flex items-center gap-1.5 ${
                      dashboardTab === "code"
                        ? 'border-cyan-400 text-cyan-400'
                        : 'border-transparent text-gray-400 hover:text-white'
                    }`}
                  >
                    <Code2 className="h-4 w-4" />
                    SQL Query Viewer
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {dashboardTab === "dashboard" ? (
                    <motion.div
                      key="analytics"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      {/* KPI Cards Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-slate-900/40 p-5 rounded-2xl border border-white/5 flex items-center justify-between">
                          <div className="text-left">
                            <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Total Revenue</span>
                            <h4 className="text-2xl font-black text-white mt-1">{currentData.revenue}</h4>
                            <span className="text-xs text-emerald-400 flex items-center mt-1">
                              <TrendingUp className="h-3 w-3 mr-0.5" /> +12.4% MoM
                            </span>
                          </div>
                          <div className="h-10 w-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center">
                            <ShoppingBag className="h-5 w-5" />
                          </div>
                        </div>

                        <div className="bg-slate-900/40 p-5 rounded-2xl border border-white/5 flex items-center justify-between">
                          <div className="text-left">
                            <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Total Orders</span>
                            <h4 className="text-2xl font-black text-white mt-1">{currentData.orders}</h4>
                            <span className="text-xs text-cyan-400 flex items-center mt-1">
                              <TrendingUp className="h-3 w-3 mr-0.5" /> +8.1% MoM
                            </span>
                          </div>
                          <div className="h-10 w-10 bg-cyan-500/10 text-cyan-400 rounded-xl flex items-center justify-center">
                            <Users className="h-5 w-5" />
                          </div>
                        </div>

                        <div className="bg-slate-900/40 p-5 rounded-2xl border border-white/5 flex items-center justify-between">
                          <div className="text-left">
                            <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Churn Risk Rate</span>
                            <h4 className="text-2xl font-black text-white mt-1">{currentData.churnRate}</h4>
                            <span className={`text-xs flex items-center mt-1 ${
                              parseFloat(currentData.churnRate) > 5 ? 'text-rose-400' : 'text-emerald-400'
                            }`}>
                              <AlertTriangle className="h-3 w-3 mr-0.5" />
                              {parseFloat(currentData.churnRate) > 5 ? 'Needs Retention Focus' : 'Stable Health'}
                            </span>
                          </div>
                          <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                            parseFloat(currentData.churnRate) > 5 ? 'bg-rose-500/10 text-rose-400' : 'bg-indigo-500/10 text-indigo-400'
                          }`}>
                            <BarChart3 className="h-5 w-5" />
                          </div>
                        </div>
                      </div>

                      {/* Main Trend Line Chart */}
                      <div className="bg-slate-900/30 p-5 rounded-2xl border border-white/5 text-left">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-sm font-bold text-gray-300">Revenue Sales Trend (12 Months)</h4>
                          <span className="text-xs text-gray-500 font-medium">Value scaled ($K)</span>
                        </div>
                        <div className="h-48 w-full relative">
                          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <line x1="0" y1="25" x2="100" y2="25" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="0.5" />
                            <line x1="0" y1="50" x2="100" y2="50" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="0.5" />
                            <line x1="0" y1="75" x2="100" y2="75" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="0.5" />

                            <path
                              d={`M 0,100 L ${chartPoints} L 100,100 Z`}
                              fill="url(#chartGradient)"
                              opacity="0.15"
                            />

                            <motion.path
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 1 }}
                              d={`M ${chartPoints}`}
                              fill="none"
                              stroke="#6366f1"
                              strokeWidth="2"
                              strokeLinecap="round"
                            />

                            <defs>
                              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#6366f1" />
                                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                          </svg>

                          <div className="flex justify-between mt-2 text-[10px] text-gray-500 font-semibold px-1">
                            <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span><span>Dec</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="code"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="text-left"
                    >
                      <p className="text-xs text-gray-400 mb-2 font-medium">
                        The metrics and chart above dynamically map to executing the following aggregated query based on filter tags:
                      </p>
                      <pre className="p-4 rounded-xl bg-slate-950 border border-white/5 text-cyan-300 font-mono text-xs overflow-x-auto leading-relaxed">
                        <code>{currentData.query}</code>
                      </pre>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

              {/* Right Column: Project Summary & Details */}
              <div className="lg:col-span-4 p-6 lg:p-8 flex flex-col justify-between text-left bg-slate-900/30">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-400">Power BI Project Showcase</h4>
                  <h3 className="text-2xl font-black text-white mt-2 mb-4">Sales Performance Analysis</h3>

                  <p className="text-sm text-gray-400 leading-relaxed mb-6">
                    A comprehensive dashboard analyzing business KPIs, revenue pipelines, and regional performance trends.
                    This interactive component mirrors the layout built inside Power BI Desktop.
                  </p>

                  <div className="space-y-4">
                    <div>
                      <span className="text-xs text-gray-500 uppercase font-semibold">Key Tools & Concepts</span>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {["Power BI", "Excel", "SQL Analytics", "DAX Modeling", "KPI Metrics"].map(tool => (
                          <span key={tool} className="px-2.5 py-1 bg-indigo-500/10 text-indigo-300 border border-indigo-500/10 rounded-lg text-xs font-bold">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex gap-4 mt-6">
                  <a
                    href="https://github.com/Ayushverma-3107"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex justify-center items-center gap-2 px-4 py-2.5 glass hover:bg-slate-900 text-sm font-bold text-white rounded-xl transition-all"
                  >
                    <Github className="h-4 w-4" />
                    GitHub Repo
                  </a>
                  <button
                    onClick={() => {
                      setActiveRegion("all");
                      setDashboardTab("dashboard");
                    }}
                    className="flex-1 inline-flex justify-center items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-sm font-bold text-white rounded-xl transition-all shadow shadow-indigo-500/20"
                  >
                    <RotateCcw className="h-4 w-4 text-cyan-300" />
                    Reset Preview
                  </button>
                </div>
              </div>

            </div>

          </motion.div>
        </div>

        {/* 2. PROJECT FILTER & GRID */}
        <div className="mb-10">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {projectCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setProjectFilter(cat.id)}
                aria-pressed={projectFilter === cat.id}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  projectFilter === cat.id
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20 scale-105'
                    : 'glass text-gray-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <p className="text-center text-sm text-gray-500 mb-8">
            Showing <span className="text-indigo-400 font-bold">{filteredProjects.length}</span> of {projectList.length} projects
          </p>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-x-10 gap-y-12 text-left md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group flex flex-col justify-between border-t border-white/15 pt-6 transition-colors hover:border-cyan-200/60"
              >
                <div>
                  {/* Header: Icon + Category */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-11 w-11 rounded-xl flex items-center justify-center p-2 transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${project.langColor}15`, border: `1px solid ${project.langColor}25` }}
                    >
                      <project.Icon className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full border"
                      style={{
                        color: project.langColor,
                        backgroundColor: `${project.langColor}10`,
                        borderColor: `${project.langColor}20`
                      }}
                    >
                      {project.category === "ml" ? "Machine Learning" : project.category === "analytics" ? "Data Analytics" : project.category === "web" ? "Web Dev" : "Python"}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mt-2 mb-3 leading-tight">{project.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-4">{project.description}</p>

                </div>

                <div>
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tools.map(tool => (
                      <span key={tool} className="px-2 py-0.5 bg-slate-900 text-gray-400 rounded-md text-[10px] font-semibold border border-white/5">
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Footer Buttons */}
                  <div className="flex gap-3 pt-4 border-t border-white/5">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex justify-center items-center gap-1.5 px-3 py-2 text-xs font-bold text-gray-300 hover:text-white glass hover:bg-slate-900 rounded-xl transition-all"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-haspopup="dialog"
                      aria-label={`View details for ${project.title}`}
                      className="flex-1 inline-flex justify-center items-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-all"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5 text-cyan-300" />
                      Details
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              role="presentation"
            >
              <button
                type="button"
                className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              />
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-detail-title"
                aria-describedby="project-detail-description"
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl glass p-6 sm:p-8 shadow-2xl shadow-black/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-indigo-300">
                      {selectedProject.category === "ml" ? "Machine Learning" : selectedProject.category === "analytics" ? "Data Analytics" : selectedProject.category === "web" ? "Web Development" : "Python"}
                    </span>
                    <h3 id="project-detail-title" className="mt-2 text-2xl font-bold text-white">
                      {selectedProject.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="shrink-0 rounded-xl border border-white/10 p-2 text-gray-400 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400"
                    aria-label="Close project details"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <p id="project-detail-description" className="mt-5 leading-relaxed text-gray-300">
                  {selectedProject.description}
                </p>

                <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                  <h4 className="text-sm font-semibold text-cyan-300">Approach</h4>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">{selectedProject.details}</p>
                </div>

                <div className="mt-6">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500">Tools and concepts</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.tools.map((tool) => (
                      <span key={tool} className="rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs font-medium text-gray-300">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
                  >
                    <Github className="h-4 w-4" />
                    View on GitHub
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-gray-300 transition-colors hover:text-white"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* View All on GitHub */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/Ayushverma-3107?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass glass-hover text-sm font-bold text-white hover:text-cyan-400 transition-all group"
          >
            <Github className="h-5 w-5" />
            Explore More Projects on GitHub
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
