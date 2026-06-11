// ========== FinVision 投研系统 - 主应用逻辑 ==========

// DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initSidebar();
    initNavigation();
    initSearch();
    initMarketTable();
    initResearchItems();
    initRiskSlider();
    initToolCalculations();
});

// ========== 侧边栏 ==========
function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const toggle = document.getElementById('sidebarToggle');
    const overlay = document.getElementById('overlay');

    toggle.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        // 触发图表重绘
        setTimeout(() => {
            window.dispatchEvent(new Event('resize'));
        }, 350);
    });

    // 移动端侧边栏
    if (window.innerWidth <= 768) {
        const menuBtn = document.createElement('button');
        menuBtn.className = 'action-btn mobile-menu';
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        menuBtn.addEventListener('click', () => {
            sidebar.classList.add('open');
            overlay.classList.add('show');
        });
        document.querySelector('.topbar-actions').prepend(menuBtn);

        overlay.addEventListener('click', () => {
            sidebar.classList.remove('open');
            overlay.classList.remove('show');
        });
    }
}

// ========== 页面导航 ==========
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetPage = item.dataset.page;

            // 更新导航状态
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');

            // 切换页面
            pages.forEach(page => page.classList.remove('active'));
            const target = document.getElementById(`page-${targetPage}`);
            if (target) {
                target.classList.add('active');
                // 延迟初始化图表
                setTimeout(() => {
                    initPageCharts(targetPage);
                }, 50);
            }

            // 关闭移动端侧边栏
            if (window.innerWidth <= 768) {
                document.getElementById('sidebar').classList.remove('open');
                document.getElementById('overlay').classList.remove('show');
            }
        });
    });
}

// 页面图表初始化
function initPageCharts(page) {
    if (page === 'dashboard') {
        if (typeof initDashboardCharts === 'function') initDashboardCharts();
    } else if (page === 'portfolio') {
        if (typeof initPortfolioCharts === 'function') initPortfolioCharts();
    } else if (page === 'data') {
        if (typeof initMacroChart === 'function') initMacroChart();
    }
}

// ========== 搜索功能 ==========
function initSearch() {
    const searchBox = document.querySelector('.search-box input');

    searchBox.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const query = searchBox.value.trim();
            if (query) {
                showToast(`搜索: ${query}`);
            }
        }
    });

    // Ctrl+K 快捷键
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchBox.focus();
        }
    });
}

// ========== 市场行情表格 ==========
function initMarketTable() {
    const tbody = document.getElementById('marketTableBody');
    if (!tbody) return;

    const stocks = [
        { code: '600519', name: '贵州茅台', price: 1680.00, change: 3.56, changeAmt: 57.80, volume: 12.5, turnover: 21.0, turnoverRate: 0.35, pe: 28.5, marketCap: 21120 },
        { code: '300750', name: '宁德时代', price: 186.50, change: 5.23, changeAmt: 9.28, volume: 85.3, turnover: 159.1, turnoverRate: 2.15, pe: 22.3, marketCap: 8190 },
        { code: '002594', name: '比亚迪', price: 245.80, change: 4.18, changeAmt: 9.87, volume: 42.6, turnover: 104.7, turnoverRate: 1.82, pe: 25.6, marketCap: 7150 },
        { code: '601318', name: '中国平安', price: 42.35, change: -2.14, changeAmt: -0.93, volume: 156.8, turnover: 66.4, turnoverRate: 1.45, pe: 8.2, marketCap: 7740 },
        { code: '600036', name: '招商银行', price: 31.28, change: -1.85, changeAmt: -0.59, volume: 98.5, turnover: 30.8, turnoverRate: 0.48, pe: 5.6, marketCap: 7890 },
        { code: '000858', name: '五粮液', price: 138.90, change: 2.41, changeAmt: 3.27, volume: 28.4, turnover: 39.5, turnoverRate: 0.73, pe: 18.2, marketCap: 5390 },
        { code: '600030', name: '中信证券', price: 19.56, change: 2.73, changeAmt: 0.52, volume: 125.6, turnover: 24.6, turnoverRate: 1.28, pe: 15.8, marketCap: 2900 },
        { code: '000333', name: '美的集团', price: 58.76, change: -0.92, changeAmt: -0.55, volume: 35.2, turnover: 20.7, turnoverRate: 0.51, pe: 12.3, marketCap: 4120 },
        { code: '002475', name: '立讯精密', price: 32.15, change: 1.87, changeAmt: 0.59, volume: 68.4, turnover: 22.0, turnoverRate: 1.35, pe: 20.5, marketCap: 2280 },
        { code: '300059', name: '东方财富', price: 13.28, change: 3.02, changeAmt: 0.39, volume: 312.5, turnover: 41.5, turnoverRate: 2.85, pe: 35.2, marketCap: 2100 },
    ];

    tbody.innerHTML = stocks.map(stock => {
        const changeClass = stock.change >= 0 ? 'up' : 'down';
        const changeIcon = stock.change >= 0 ? '+' : '';
        return `
            <tr>
                <td>${stock.code}</td>
                <td><strong>${stock.name}</strong></td>
                <td>${stock.price.toFixed(2)}</td>
                <td class="${changeClass}">${changeIcon}${stock.change.toFixed(2)}%</td>
                <td class="${changeClass}">${changeIcon}${stock.changeAmt.toFixed(2)}</td>
                <td>${stock.volume.toFixed(1)}</td>
                <td>${stock.turnover.toFixed(1)}</td>
                <td>${stock.turnoverRate.toFixed(2)}%</td>
                <td>${stock.pe.toFixed(1)}</td>
                <td>${stock.marketCap.toLocaleString()}</td>
                <td><button class="btn-secondary" style="padding: 4px 10px; font-size: 12px;">自选</button></td>
            </tr>
        `;
    }).join('');
}

// ========== 研报列表 ==========
function initResearchItems() {
    const container = document.getElementById('researchItems');
    if (!container) return;

    const reports = [
        {
            title: '宁德时代(300750)：全球化布局加速，海外市场打开成长空间',
            author: '张明',
            institution: '中金公司',
            date: '2024-06-10',
            rating: 'buy',
            ratingText: '买入',
            targetPrice: '220.00',
            views: 3256
        },
        {
            title: '2024年下半年A股策略：结构性行情延续，关注高股息与成长',
            author: '李华',
            institution: '中信证券',
            date: '2024-06-09',
            rating: '',
            ratingText: '',
            targetPrice: '',
            views: 5621
        },
        {
            title: '贵州茅台(600519)：批价企稳回升，业绩确定性增强',
            author: '王芳',
            institution: '国泰君安',
            date: '2024-06-08',
            rating: 'buy',
            ratingText: '买入',
            targetPrice: '1850.00',
            views: 2890
        },
        {
            title: '新能源汽车行业深度：渗透率持续提升，产业链龙头受益',
            author: '赵强',
            institution: '华泰证券',
            date: '2024-06-07',
            rating: '',
            ratingText: '',
            targetPrice: '',
            views: 4123
        },
        {
            title: '招商银行(600036)：零售银行优势稳固，资产质量持续改善',
            author: '陈静',
            institution: '招商证券',
            date: '2024-06-06',
            rating: 'hold',
            ratingText: '增持',
            targetPrice: '36.00',
            views: 1876
        },
        {
            title: '人工智能产业研究：大模型商业化加速，算力需求爆发',
            author: '刘洋',
            institution: '中金公司',
            date: '2024-06-05',
            rating: '',
            ratingText: '',
            targetPrice: '',
            views: 6789
        },
        {
            title: '比亚迪(002594)：销量持续高增，垂直整合优势凸显',
            author: '孙磊',
            institution: '中信证券',
            date: '2024-06-04',
            rating: 'buy',
            ratingText: '买入',
            targetPrice: '280.00',
            views: 3456
        },
        {
            title: '半导体行业跟踪：周期底部确认，关注设计端复苏',
            author: '周敏',
            institution: '国泰君安',
            date: '2024-06-03',
            rating: '',
            ratingText: '',
            targetPrice: '',
            views: 2345
        }
    ];

    container.innerHTML = reports.map(report => {
        const ratingBadge = report.rating ?
            `<span class="rating-badge rating-${report.rating}">${report.ratingText}</span>` : '';
        const targetPrice = report.targetPrice ?
            `<span><i class="fas fa-crosshairs"></i> 目标价 ¥${report.targetPrice}</span>` : '';

        return `
            <div class="research-item">
                <div class="research-title">${report.title}</div>
                <div class="research-meta">
                    <span><i class="fas fa-building"></i> ${report.institution}</span>
                    <span><i class="fas fa-user"></i> ${report.author}</span>
                    <span><i class="fas fa-calendar"></i> ${report.date}</span>
                    ${targetPrice}
                    ${ratingBadge}
                    <span><i class="fas fa-eye"></i> ${report.views}</span>
                </div>
            </div>
        `;
    }).join('');
}

// ========== 风险滑块 ==========
function initRiskSlider() {
    const riskSlider = document.getElementById('riskLevel');
    const riskLabel = document.getElementById('riskLabel');
    if (!riskSlider || !riskLabel) return;

    const labels = ['极低风险', '低风险', '中低风险', '中等风险', '中高风险', '高风险', '较高风险', '很高风险', '极高风险', '最大风险'];

    riskSlider.addEventListener('input', () => {
        riskLabel.textContent = labels[riskSlider.value - 1];
    });
}

// ========== 工具计算 ==========
function initToolCalculations() {
    // 收益率计算
    window.calculateReturn = function() {
        const initial = parseFloat(document.getElementById('initialAmount').value) || 0;
        const rate = parseFloat(document.getElementById('annualReturn').value) || 0;
        const years = parseFloat(document.getElementById('years').value) || 0;
        const monthly = parseFloat(document.getElementById('monthlyInvest').value) || 0;

        let total = initial;
        let totalInvested = initial;

        for (let i = 0; i < years; i++) {
            total = total * (1 + rate / 100);
            // 每月定投
            for (let m = 0; m < 12; m++) {
                total += monthly;
                totalInvested += monthly;
                total = total * (1 + rate / 100 / 12);
            }
        }

        const profit = total - totalInvested;
        const profitRate = (profit / totalInvested * 100).toFixed(2);

        const resultBox = document.getElementById('returnResult');
        resultBox.innerHTML = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                <div>
                    <div style="font-size: 12px; color: var(--text-muted);">期末总资产</div>
                    <div style="font-size: 20px; font-weight: 700; color: var(--accent-blue);">¥${total.toLocaleString('zh-CN', {maximumFractionDigits: 0})}</div>
                </div>
                <div>
                    <div style="font-size: 12px; color: var(--text-muted);">累计投入</div>
                    <div style="font-size: 20px; font-weight: 700;">¥${totalInvested.toLocaleString('zh-CN', {maximumFractionDigits: 0})}</div>
                </div>
                <div>
                    <div style="font-size: 12px; color: var(--text-muted);">累计收益</div>
                    <div style="font-size: 18px; font-weight: 700; color: var(--accent-red);">+¥${profit.toLocaleString('zh-CN', {maximumFractionDigits: 0})}</div>
                </div>
                <div>
                    <div style="font-size: 12px; color: var(--text-muted);">收益率</div>
                    <div style="font-size: 18px; font-weight: 700; color: var(--accent-red);">+${profitRate}%</div>
                </div>
            </div>
        `;
        resultBox.classList.add('show');
    };

    // 资产配置计算
    window.calculateAllocation = function() {
        const total = parseFloat(document.getElementById('totalAmount').value) || 0;
        const risk = parseInt(document.getElementById('riskLevel').value) || 5;

        // 根据风险等级计算配置比例
        const stocksRatio = Math.min(risk * 8, 80);
        const bondsRatio = Math.max(40 - risk * 3, 10);
        const cashRatio = 100 - stocksRatio - bondsRatio;
        const altRatio = Math.max(risk * 2 - 5, 0);

        // 归一化
        const totalRatio = stocksRatio + bondsRatio + cashRatio + altRatio;
        const s = Math.round(stocksRatio / totalRatio * 100);
        const b = Math.round(bondsRatio / totalRatio * 100);
        const c = Math.round(cashRatio / totalRatio * 100);
        const a = 100 - s - b - c;

        const resultBox = document.getElementById('allocationResult');
        resultBox.innerHTML = `
            <div style="margin-bottom: 12px;">
                <div style="display: flex; height: 8px; border-radius: 4px; overflow: hidden; margin-bottom: 8px;">
                    <div style="width: ${s}%; background: var(--accent-red);"></div>
                    <div style="width: ${b}%; background: var(--accent-blue);"></div>
                    <div style="width: ${c}%; background: var(--accent-green);"></div>
                    <div style="width: ${a}%; background: var(--accent-purple);"></div>
                </div>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 12px; height: 12px; border-radius: 2px; background: var(--accent-red);"></div>
                    <span>股票: ${s}% (¥${(total * s / 100).toLocaleString()})</span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 12px; height: 12px; border-radius: 2px; background: var(--accent-blue);"></div>
                    <span>债券: ${b}% (¥${(total * b / 100).toLocaleString()})</span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 12px; height: 12px; border-radius: 2px; background: var(--accent-green);"></div>
                    <span>现金: ${c}% (¥${(total * c / 100).toLocaleString()})</span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 12px; height: 12px; border-radius: 2px; background: var(--accent-purple);"></div>
                    <span>另类: ${a}% (¥${(total * a / 100).toLocaleString()})</span>
                </div>
            </div>
        `;
        resultBox.classList.add('show');
    };
}

// ========== Toast提示 ==========
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        padding: 12px 20px;
        background: var(--bg-secondary);
        border: 1px solid var(--border-color);
        border-radius: var(--radius-sm);
        color: var(--text-primary);
        font-size: 14px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ========== 数据模拟更新 ==========
setInterval(() => {
    // 模拟实时数据更新
    const indexValues = document.querySelectorAll('.index-value');
    indexValues.forEach(el => {
        const current = parseFloat(el.textContent.replace(/,/g, ''));
        const change = (Math.random() - 0.5) * 2;
        el.textContent = (current + change).toLocaleString('zh-CN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    });
}, 5000);

// CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100px); opacity: 0; }
    }
`;
document.head.appendChild(style);
