// ========== FinVision 投研系统 - 图表配置 ==========

// 主题色
const colors = {
    up: '#f85149',
    down: '#3fb950',
    blue: '#58a6ff',
    purple: '#a371f7',
    orange: '#d29922',
    cyan: '#39c5cf',
    text: '#e6edf3',
    textSecondary: '#8b949e',
    grid: '#30363d',
    bg: '#161b22'
};

// ECharts 默认配置
const defaultOption = {
    backgroundColor: 'transparent',
    textStyle: { fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif' },
    tooltip: {
        backgroundColor: 'rgba(22, 27, 34, 0.95)',
        borderColor: '#30363d',
        textStyle: { color: '#e6edf3', fontSize: 12 },
        padding: [8, 12]
    }
};

// ========== 生成K线数据 ==========
function generateKData(count) {
    const data = [];
    let base = 3000;
    for (let i = 0; i < count; i++) {
        const open = base + (Math.random() - 0.5) * 40;
        const close = open + (Math.random() - 0.5) * 60;
        const low = Math.min(open, close) - Math.random() * 20;
        const high = Math.max(open, close) + Math.random() * 20;
        data.push([open.toFixed(2), close.toFixed(2), low.toFixed(2), high.toFixed(2)]);
        base = close;
    }
    return data;
}

// ========== 生成折线数据 ==========
function generateLineData(count, base, volatility) {
    const data = [];
    let val = base;
    for (let i = 0; i < count; i++) {
        val += (Math.random() - 0.5) * volatility;
        data.push(val.toFixed(2));
    }
    return data;
}

// ========== 生成日期 ==========
function generateDates(count) {
    const dates = [];
    const now = new Date();
    for (let i = count - 1; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        dates.push(`${d.getMonth() + 1}/${d.getDate()}`);
    }
    return dates;
}

// ========== 迷你图 ==========
function initMiniCharts() {
    const configs = [
        { id: 'miniChart1', color: colors.up },
        { id: 'miniChart2', color: colors.up },
        { id: 'miniChart3', color: colors.down },
        { id: 'miniChart4', color: colors.up }
    ];

    configs.forEach(cfg => {
        const el = document.getElementById(cfg.id);
        if (!el) return;

        const chart = echarts.init(el);
        const data = generateLineData(30, 100, 5);

        chart.setOption({
            ...defaultOption,
            grid: { left: 0, right: 0, top: 0, bottom: 0 },
            xAxis: { show: false, data: generateDates(30) },
            yAxis: { show: false, scale: true },
            series: [{
                type: 'line',
                data: data,
                smooth: true,
                symbol: 'none',
                lineStyle: { width: 2, color: cfg.color },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: cfg.color + '40' },
                            { offset: 1, color: cfg.color + '00' }
                        ]
                    }
                }
            }]
        });
    });
}

// ========== K线图 ==========
function initKlineChart() {
    const el = document.getElementById('klineChart');
    if (!el) return;

    const chart = echarts.init(el);
    const dates = generateDates(60);
    const kData = generateKData(60);
    const ma5 = [];
    const ma10 = [];
    const ma20 = [];

    // 计算均线
    for (let i = 0; i < kData.length; i++) {
        if (i >= 4) {
            let sum = 0;
            for (let j = 0; j < 5; j++) sum += parseFloat(kData[i - j][1]);
            ma5.push((sum / 5).toFixed(2));
        } else ma5.push('-');

        if (i >= 9) {
            let sum = 0;
            for (let j = 0; j < 10; j++) sum += parseFloat(kData[i - j][1]);
            ma10.push((sum / 10).toFixed(2));
        } else ma10.push('-');

        if (i >= 19) {
            let sum = 0;
            for (let j = 0; j < 20; j++) sum += parseFloat(kData[i - j][1]);
            ma20.push((sum / 20).toFixed(2));
        } else ma20.push('-');
    }

    // 成交量
    const volumes = kData.map(() => Math.floor(Math.random() * 5000 + 1000));

    const option = {
        ...defaultOption,
        animation: true,
        legend: {
            data: ['日K', 'MA5', 'MA10', 'MA20'],
            textStyle: { color: colors.textSecondary, fontSize: 11 },
            top: 0,
            right: 10,
            itemWidth: 14,
            itemHeight: 2
        },
        tooltip: {
            ...defaultOption.tooltip,
            trigger: 'axis',
            axisPointer: { type: 'cross', lineStyle: { color: colors.textSecondary, opacity: 0.3 } }
        },
        grid: [
            { left: '3%', right: '3%', top: '10%', height: '58%' },
            { left: '3%', right: '3%', top: '72%', height: '18%' }
        ],
        xAxis: [
            {
                type: 'category',
                data: dates,
                gridIndex: 0,
                axisLine: { lineStyle: { color: colors.grid } },
                axisLabel: { color: colors.textSecondary, fontSize: 10 },
                axisTick: { show: false }
            },
            {
                type: 'category',
                data: dates,
                gridIndex: 1,
                axisLine: { lineStyle: { color: colors.grid } },
                axisLabel: { show: false },
                axisTick: { show: false }
            }
        ],
        yAxis: [
            {
                type: 'value',
                gridIndex: 0,
                scale: true,
                splitLine: { lineStyle: { color: colors.grid, opacity: 0.5 } },
                axisLine: { show: false },
                axisLabel: { color: colors.textSecondary, fontSize: 10 },
                axisTick: { show: false }
            },
            {
                type: 'value',
                gridIndex: 1,
                splitLine: { show: false },
                axisLine: { show: false },
                axisLabel: { show: false },
                axisTick: { show: false }
            }
        ],
        dataZoom: [
            { type: 'inside', xAxisIndex: [0, 1], start: 50, end: 100 }
        ],
        series: [
            {
                name: '日K',
                type: 'candlestick',
                data: kData,
                itemStyle: {
                    color: colors.up,
                    color0: colors.down,
                    borderColor: colors.up,
                    borderColor0: colors.down
                }
            },
            {
                name: 'MA5',
                type: 'line',
                data: ma5,
                smooth: true,
                symbol: 'none',
                lineStyle: { width: 1, color: colors.purple }
            },
            {
                name: 'MA10',
                type: 'line',
                data: ma10,
                smooth: true,
                symbol: 'none',
                lineStyle: { width: 1, color: colors.orange }
            },
            {
                name: 'MA20',
                type: 'line',
                data: ma20,
                smooth: true,
                symbol: 'none',
                lineStyle: { width: 1, color: colors.cyan }
            },
            {
                name: '成交量',
                type: 'bar',
                xAxisIndex: 1,
                yAxisIndex: 1,
                data: volumes.map((v, i) => ({
                    value: v,
                    itemStyle: { color: parseFloat(kData[i][1]) >= parseFloat(kData[i][0]) ? colors.up : colors.down }
                })),
                barWidth: '60%'
            }
        ]
    };

    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
}

// ========== 板块热力图 ==========
function initSectorHeatmap() {
    const el = document.getElementById('sectorHeatmap');
    if (!el) return;

    const chart = echarts.init(el);

    const sectors = [
        '半导体', '新能源', '人工智能', '医药生物', '消费电子',
        '银行', '证券', '保险', '房地产', '建筑',
        '白酒', '食品饮料', '家电', '纺织服装', '商贸零售',
        '石油化工', '煤炭', '有色金属', '钢铁', '电力',
        '汽车', '机械', '军工', '航空航天', '船舶',
        '传媒', '游戏', '影视', '广告', '出版'
    ];

    const data = sectors.map(name => ({
        name: name,
        value: +(Math.random() * 10 - 3).toFixed(2)
    }));

    // 按涨跌排序
    data.sort((a, b) => b.value - a.value);

    const option = {
        ...defaultOption,
        tooltip: {
            ...defaultOption.tooltip,
            formatter: params => `${params.name}: ${params.value > 0 ? '+' : ''}${params.value}%`
        },
        series: [{
            type: 'treemap',
            data: data.map(item => ({
                name: item.name,
                value: Math.abs(item.value) + 1,
                itemStyle: {
                    color: item.value >= 0
                        ? `rgba(248, 81, 73, ${0.3 + item.value / 15})`
                        : `rgba(63, 185, 80, ${0.3 + Math.abs(item.value) / 15})`
                },
                label: {
                    show: true,
                    formatter: `{name|${item.name}}\n{val|${item.value > 0 ? '+' : ''}${item.value}%}`,
                    rich: {
                        name: { fontSize: 12, color: '#fff', lineHeight: 20 },
                        val: { fontSize: 14, fontWeight: 'bold', color: '#fff' }
                    }
                }
            })),
            breadcrumb: { show: false },
            roam: false,
            nodeClick: false,
            width: '100%',
            height: '100%'
        }]
    };

    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
}

// ========== 资金流向 ==========
function initFundFlow() {
    const el = document.getElementById('fundFlow');
    if (!el) return;

    const chart = echarts.init(el);

    const sectors = ['半导体', '新能源', '银行', '医药', '白酒', '证券', '地产', '煤炭'];
    const inflow = [45.2, 32.8, -12.5, 28.6, -8.3, 15.4, -22.1, 18.7];

    const option = {
        ...defaultOption,
        tooltip: {
            ...defaultOption.tooltip,
            trigger: 'axis',
            axisPointer: { type: 'shadow' }
        },
        grid: { left: '3%', right: '8%', top: '5%', bottom: '3%', containLabel: true },
        xAxis: {
            type: 'value',
            axisLine: { show: false },
            splitLine: { lineStyle: { color: colors.grid, opacity: 0.3 } },
            axisLabel: { color: colors.textSecondary, fontSize: 10, formatter: '{value}亿' },
            axisTick: { show: false }
        },
        yAxis: {
            type: 'category',
            data: sectors,
            axisLine: { show: false },
            axisLabel: { color: colors.textSecondary, fontSize: 11 },
            axisTick: { show: false }
        },
        series: [{
            type: 'bar',
            data: inflow.map(v => ({
                value: v,
                itemStyle: { color: v >= 0 ? colors.up : colors.down }
            })),
            barWidth: '50%',
            label: {
                show: true,
                position: 'right',
                formatter: params => `${params.value > 0 ? '+' : ''}${params.value}亿`,
                color: colors.textSecondary,
                fontSize: 11
            }
        }]
    };

    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
}

// ========== 组合饼图 ==========
function initPortfolioPie() {
    const el = document.getElementById('portfolioChart');
    if (!el) return;

    const chart = echarts.init(el);

    const data = [
        { name: '股票', value: 45 },
        { name: '债券', value: 25 },
        { name: '基金', value: 15 },
        { name: '现金', value: 10 },
        { name: '另类', value: 5 }
    ];

    const option = {
        ...defaultOption,
        tooltip: {
            ...defaultOption.tooltip,
            trigger: 'item',
            formatter: '{b}: {c}%'
        },
        legend: {
            orient: 'vertical',
            right: '5%',
            top: 'center',
            textStyle: { color: colors.textSecondary, fontSize: 12 },
            itemWidth: 12,
            itemHeight: 12,
            itemGap: 14
        },
        series: [{
            type: 'pie',
            radius: ['45%', '70%'],
            center: ['35%', '50%'],
            avoidLabelOverlap: false,
            itemStyle: {
                borderRadius: 6,
                borderColor: colors.bg,
                borderWidth: 2
            },
            label: { show: false },
            emphasis: {
                label: {
                    show: true,
                    fontSize: 14,
                    fontWeight: 'bold',
                    color: colors.text
                }
            },
            data: data.map((item, i) => ({
                ...item,
                itemStyle: { color: [colors.up, colors.blue, colors.purple, colors.green, colors.orange][i] }
            }))
        }]
    };

    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
}

// ========== 收益走势图 ==========
function initProfitLine() {
    const el = document.getElementById('profitChart');
    if (!el) return;

    const chart = echarts.init(el);

    const dates = generateDates(90);
    const myProfit = [];
    const benchmark = [];
    let myVal = 100;
    let benchVal = 100;

    for (let i = 0; i < 90; i++) {
        myVal *= (1 + (Math.random() - 0.4) * 0.02);
        benchVal *= (1 + (Math.random() - 0.45) * 0.015);
        myProfit.push(myVal.toFixed(2));
        benchmark.push(benchVal.toFixed(2));
    }

    const option = {
        ...defaultOption,
        tooltip: {
            ...defaultOption.tooltip,
            trigger: 'axis',
            formatter: params => {
                let html = `<div style="font-weight:600;margin-bottom:4px">${params[0].axisValue}</div>`;
                params.forEach(p => {
                    html += `<div style="display:flex;align-items:center;gap:6px;margin:2px 0">
                        <span style="width:8px;height:8px;border-radius:50%;background:${p.color}"></span>
                        <span>${p.seriesName}: ${p.value}</span>
                    </div>`;
                });
                return html;
            }
        },
        legend: {
            data: ['我的组合', '沪深300'],
            textStyle: { color: colors.textSecondary, fontSize: 11 },
            top: 5,
            right: 10
        },
        grid: { left: '3%', right: '4%', top: '15%', bottom: '3%', containLabel: true },
        xAxis: {
            type: 'category',
            data: dates,
            axisLine: { lineStyle: { color: colors.grid } },
            axisLabel: { color: colors.textSecondary, fontSize: 10 },
            axisTick: { show: false }
        },
        yAxis: {
            type: 'value',
            scale: true,
            splitLine: { lineStyle: { color: colors.grid, opacity: 0.3 } },
            axisLine: { show: false },
            axisLabel: { color: colors.textSecondary, fontSize: 10 },
            axisTick: { show: false }
        },
        series: [
            {
                name: '我的组合',
                type: 'line',
                data: myProfit,
                smooth: true,
                symbol: 'none',
                lineStyle: { width: 2, color: colors.up },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: colors.up + '30' },
                            { offset: 1, color: colors.up + '00' }
                        ]
                    }
                }
            },
            {
                name: '沪深300',
                type: 'line',
                data: benchmark,
                smooth: true,
                symbol: 'none',
                lineStyle: { width: 2, color: colors.blue }
            }
        ]
    };

    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
}

// ========== 宏观经济图表 ==========
function initMacroChart() {
    const el = document.getElementById('macroChart');
    if (!el) return;

    const chart = echarts.init(el);

    const years = ['2019', '2020', '2021', '2022', '2023', '2024Q1'];

    const option = {
        ...defaultOption,
        tooltip: {
            ...defaultOption.tooltip,
            trigger: 'axis'
        },
        legend: {
            data: ['GDP增速(%)', 'CPI(%)', 'M2增速(%)'],
            textStyle: { color: colors.textSecondary, fontSize: 11 },
            top: 5
        },
        grid: { left: '3%', right: '4%', top: '15%', bottom: '3%', containLabel: true },
        xAxis: {
            type: 'category',
            data: years,
            axisLine: { lineStyle: { color: colors.grid } },
            axisLabel: { color: colors.textSecondary },
            axisTick: { show: false }
        },
        yAxis: {
            type: 'value',
            splitLine: { lineStyle: { color: colors.grid, opacity: 0.3 } },
            axisLine: { show: false },
            axisLabel: { color: colors.textSecondary, fontSize: 10 },
            axisTick: { show: false }
        },
        series: [
            {
                name: 'GDP增速(%)',
                type: 'line',
                data: [6.0, 2.2, 8.4, 3.0, 5.2, 5.3],
                smooth: true,
                lineStyle: { width: 2, color: colors.up },
                itemStyle: { color: colors.up },
                symbol: 'circle',
                symbolSize: 8
            },
            {
                name: 'CPI(%)',
                type: 'line',
                data: [2.9, 2.5, 0.9, 2.0, 0.2, 0.0],
                smooth: true,
                lineStyle: { width: 2, color: colors.blue },
                itemStyle: { color: colors.blue },
                symbol: 'circle',
                symbolSize: 8
            },
            {
                name: 'M2增速(%)',
                type: 'bar',
                data: [8.7, 10.1, 9.0, 11.8, 9.7, 8.3],
                barWidth: '20%',
                itemStyle: { color: colors.purple, opacity: 0.7 },
                yAxisIndex: 0
            }
        ]
    };

    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
}

// ========== 仪表盘图表初始化入口 ==========
function initDashboardCharts() {
    initMiniCharts();
    initKlineChart();
    initSectorHeatmap();
    initFundFlow();
}

// ========== 组合管理图表 ==========
function initPortfolioCharts() {
    initPortfolioPie();
    initProfitLine();
}

// ========== DOM加载完成后初始化仪表盘 ==========
document.addEventListener('DOMContentLoaded', function() {
    // 延迟初始化确保DOM完全渲染
    setTimeout(() => {
        initDashboardCharts();
    }, 100);
});
