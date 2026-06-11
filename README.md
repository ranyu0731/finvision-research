# FinVision 投研系统

<p align="center">
  <i class="fas fa-chart-line" style="font-size: 48px; color: #58a6ff;"></i>
</p>

<p align="center">
  <strong>专业金融投研平台 - 为投资决策赋能</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/ECharts-FF6B6B?style=flat" alt="ECharts">
</p>

---

## 📋 项目简介

FinVision 是一个专为投资研究人员设计的**前端金融资讯系统**。系统采用现代化深色主题UI设计，集成了市场行情、研报中心、数据中心、投研工具、组合管理、智能选股等核心功能模块，为投研工作提供一站式解决方案。

## ✨ 功能特性

### 🎯 核心功能

| 模块 | 功能描述 |
|------|---------|
| **📊 投研仪表盘** | 实时指数概览、K线走势图、涨跌排行、板块热力图、资金流向 |
| **📈 市场行情** | A股市场数据表格、多维度筛选、分页展示、实时价格变动 |
| **📄 研报中心** | 研报分类浏览、机构筛选、评级标签、搜索排序 |
| **🗄️ 数据中心** | 宏观经济指标、行业数据、财务数据、全球市场、估值数据 |
| **🛠️ 分析工具** | 收益率计算器、资产配置计算器、PE/PB估值工具、蒙特卡洛模拟 |
| **💼 组合管理** | 资产总览、持仓分布饼图、收益走势图、风险控制指标 |
| **🔍 智能选股** | 多条件筛选、财务指标范围、行业分类、排序方式 |

### 🎨 设计亮点

- **深色主题** - 专业金融场景优化的暗色界面，长时间使用不疲劳
- **响应式布局** - 自适应桌面端、平板和移动端
- **实时模拟** - 模拟实时行情数据更新（5秒间隔）
- **交互图表** - 基于 ECharts 的专业金融图表（K线、热力图、资金流向等）
- **流畅动画** - 页面切换、数据更新均有平滑过渡效果
- **快捷键支持** - `Ctrl+K` 快速搜索

## 🚀 快速开始

### 方式一：直接打开

```bash
# 克隆仓库
git clone https://github.com/你的用户名/finvision-research.git

# 进入目录
cd finvision-research

# 用浏览器打开 index.html
# 或者在命令行启动本地服务器
npx serve .
```

### 方式二：本地服务器

```bash
# 使用 Python
python -m http.server 8080

# 使用 Node.js
npx serve -p 8080

# 然后访问 http://localhost:8080
```

## 📁 项目结构

```
finvision-research/
├── index.html          # 主页面入口
├── css/
│   └── style.css       # 全局样式（深色主题、布局、组件）
├── js/
│   ├── app.js          # 应用逻辑（导航、数据、工具计算）
│   └── charts.js       # 图表配置（ECharts 图表初始化）
└── README.md           # 项目说明文档
```

## 🔧 技术栈

- **HTML5** - 语义化页面结构
- **CSS3** - Flexbox/Grid 布局、CSS 变量、动画
- **Vanilla JavaScript** - 无框架依赖，原生 ES6+
- **ECharts 5** - 专业金融图表库
- **Font Awesome 6** - 图标库

## 📸 页面预览

### 投研仪表盘
- 四大指数实时卡片（上证、深证、创业板、科创50）
- 上证指数K线图（含MA5/MA10/MA20均线 + 成交量）
- 实时涨跌排行列表
- 板块热力图（Treemap）
- 资金流向柱状图

### 市场行情
- 完整的A股行情数据表格
- 支持按市场、行业筛选
- 分页浏览

### 研报中心
- 研报分类标签（宏观策略/行业研究/个股深度/量化研究/固收研究）
- 机构筛选（中金/中信/国泰君安等）
- 评级标签（买入/增持/中性/减持）

### 分析工具
- **收益率计算器** - 支持定投计算复利收益
- **资产配置计算器** - 根据风险等级智能分配
- **PE/PB估值工具** - 历史估值分位数查询
- **蒙特卡洛模拟** - 投资组合收益概率分布

## 🛣️ 路线图

- [ ] 接入真实行情API（如Tushare、AkShare）
- [ ] 添加用户登录与数据持久化
- [ ] 实现自选股功能（LocalStorage）
- [ ] 添加更多技术指标（MACD、KDJ、RSI）
- [ ] 支持自定义选股策略保存
- [ ] 添加新闻资讯模块
- [ ] 实现回测功能

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建你的功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启一个 Pull Request

## 📄 许可证

本项目基于 [MIT](LICENSE) 许可证开源。

## ⚠️ 免责声明

本项目仅用于学习和研究目的，所有数据均为模拟数据，不构成任何投资建议。投资有风险，入市需谨慎。

---

<p align="center">
  <em>Made with ❤️ for Investment Research</em>
</p>
