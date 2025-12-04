// Mock Tech Stock Data
const techStocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 189.45, logo: '🍎' },
    { symbol: 'MSFT', name: 'Microsoft Corporation', price: 378.91, logo: '🪟' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 141.32, logo: '🔍' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 153.42, logo: '📦' },
    { symbol: 'NVDA', name: 'NVIDIA Corporation', price: 467.89, logo: '🎮' },
    { symbol: 'META', name: 'Meta Platforms Inc.', price: 325.67, logo: '👤' },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.23, logo: '🚗' },
    { symbol: 'AMD', name: 'Advanced Micro Devices', price: 121.56, logo: '💻' },
    { symbol: 'NFLX', name: 'Netflix Inc.', price: 478.34, logo: '🎬' },
    { symbol: 'CRM', name: 'Salesforce Inc.', price: 263.45, logo: '☁️' },
    { symbol: 'ORCL', name: 'Oracle Corporation', price: 118.92, logo: '🗄️' },
    { symbol: 'INTC', name: 'Intel Corporation', price: 45.23, logo: '🔷' },
];

// Store for stock data with changes
let stockData = techStocks.map(stock => ({
    ...stock,
    previousPrice: stock.price,
    change: (Math.random() * 10 - 5).toFixed(2),
    changePercent: (Math.random() * 6 - 3).toFixed(2),
    volume: Math.floor(Math.random() * 50000000) + 10000000,
    high: stock.price * (1 + Math.random() * 0.03),
    low: stock.price * (1 - Math.random() * 0.03),
    marketCap: `$${(Math.random() * 2000 + 100).toFixed(0)}B`
}));

// Chart colors for each stock
const chartColors = [
    '#58a6ff', '#3fb950', '#f85149', '#a371f7',
    '#f0883e', '#db61a2', '#79c0ff', '#7ee787',
    '#ffa657', '#d2a8ff', '#ff7b72', '#a5d6ff'
];

// Generate mock historical data for chart
function generateHistoricalData(basePrice, points = 24) {
    const data = [];
    let price = basePrice;
    for (let i = 0; i < points; i++) {
        price = price * (1 + (Math.random() * 0.02 - 0.01));
        data.push(price.toFixed(2));
    }
    return data;
}

// Format large numbers
function formatVolume(num) {
    if (num >= 1000000000) return (num / 1000000000).toFixed(1) + 'B';
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num;
}

// Create stock card HTML
function createStockCard(stock) {
    const isPositive = parseFloat(stock.changePercent) >= 0;
    const changeClass = isPositive ? 'positive' : 'negative';
    const changeSign = isPositive ? '+' : '';

    return `
        <div class="stock-card ${changeClass}" data-symbol="${stock.symbol}">
            <div class="stock-header">
                <div class="stock-info">
                    <h3>${stock.symbol}</h3>
                    <span class="company-name">${stock.name}</span>
                </div>
                <div class="stock-logo">${stock.logo}</div>
            </div>
            <div class="stock-price">
                <span class="current-price">$${stock.price.toFixed(2)}</span>
                <div class="price-change">
                    <span class="change-value ${changeClass}">${changeSign}$${Math.abs(stock.change)}</span>
                    <span class="change-percent ${changeClass}">${changeSign}${stock.changePercent}%</span>
                </div>
            </div>
            <div class="stock-meta">
                <span>
                    <span class="label">Volume</span>
                    <span class="value">${formatVolume(stock.volume)}</span>
                </span>
                <span>
                    <span class="label">High</span>
                    <span class="value">$${stock.high.toFixed(2)}</span>
                </span>
                <span>
                    <span class="label">Low</span>
                    <span class="value">$${stock.low.toFixed(2)}</span>
                </span>
                <span>
                    <span class="label">Mkt Cap</span>
                    <span class="value">${stock.marketCap}</span>
                </span>
            </div>
        </div>
    `;
}

// Render all stock cards
function renderStocks(filter = 'all', searchTerm = '') {
    const grid = document.getElementById('stocksGrid');

    let filteredStocks = stockData;

    // Apply search filter
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filteredStocks = filteredStocks.filter(stock =>
            stock.symbol.toLowerCase().includes(term) ||
            stock.name.toLowerCase().includes(term)
        );
    }

    // Apply gain/loss filter
    if (filter === 'gainers') {
        filteredStocks = filteredStocks.filter(stock => parseFloat(stock.changePercent) >= 0);
    } else if (filter === 'losers') {
        filteredStocks = filteredStocks.filter(stock => parseFloat(stock.changePercent) < 0);
    }

    grid.innerHTML = filteredStocks.map(createStockCard).join('');
}

// Update stock prices with random changes
function updatePrices() {
    stockData = stockData.map(stock => {
        const changePercent = (Math.random() * 0.4 - 0.2); // -0.2% to +0.2%
        const newPrice = stock.price * (1 + changePercent / 100);
        const totalChange = newPrice - stock.previousPrice;
        const totalChangePercent = ((newPrice - stock.previousPrice) / stock.previousPrice * 100);

        return {
            ...stock,
            price: newPrice,
            change: totalChange.toFixed(2),
            changePercent: totalChangePercent.toFixed(2)
        };
    });

    // Get current filter and search
    const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
    const searchTerm = document.getElementById('searchInput').value;

    renderStocks(activeFilter, searchTerm);
    updateTimestamp();
}

// Update last updated timestamp
function updateTimestamp() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    document.getElementById('lastUpdated').textContent = `Updated: ${timeString}`;
}

// Update market indices
function updateIndices() {
    const indices = [
        { id: 'nasdaq', base: 15832.80 },
        { id: 'sp', base: 4783.45 },
        { id: 'dow', base: 37545.33 }
    ];

    indices.forEach(index => {
        const change = (Math.random() * 0.3 - 0.15);
        const newValue = index.base * (1 + change / 100);
        const changePercent = change.toFixed(2);

        const valueEl = document.getElementById(`${index.id}Value`);
        const changeEl = document.getElementById(`${index.id}Change`);

        valueEl.textContent = newValue.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        changeEl.textContent = `${change >= 0 ? '+' : ''}${changePercent}%`;
        changeEl.className = `summary-change ${change >= 0 ? 'positive' : 'negative'}`;
    });
}

// Initialize Chart
let priceChart;

function initChart() {
    const ctx = document.getElementById('priceChart').getContext('2d');
    const labels = Array.from({ length: 24 }, (_, i) => `${i}:00`);

    // Select top 5 stocks for chart
    const chartStocks = stockData.slice(0, 5);

    const datasets = chartStocks.map((stock, index) => ({
        label: stock.symbol,
        data: generateHistoricalData(stock.price),
        borderColor: chartColors[index],
        backgroundColor: 'transparent',
        borderWidth: 2,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 4
    }));

    priceChart = new Chart(ctx, {
        type: 'line',
        data: { labels, datasets },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#21262d',
                    titleColor: '#f0f6fc',
                    bodyColor: '#8b949e',
                    borderColor: '#30363d',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: $${context.parsed.y}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: '#30363d',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#8b949e',
                        maxTicksLimit: 8
                    }
                },
                y: {
                    grid: {
                        color: '#30363d',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#8b949e',
                        callback: function(value) {
                            return '$' + value.toFixed(0);
                        }
                    }
                }
            }
        }
    });

    // Create legend
    const legendContainer = document.getElementById('chartLegend');
    legendContainer.innerHTML = chartStocks.map((stock, index) => `
        <div class="legend-item">
            <span class="legend-color" style="background: ${chartColors[index]}"></span>
            <span>${stock.symbol}</span>
        </div>
    `).join('');
}

// Update chart data
function updateChart() {
    if (!priceChart) return;

    priceChart.data.datasets.forEach((dataset, index) => {
        const newData = [...dataset.data.slice(1), stockData[index].price.toFixed(2)];
        dataset.data = newData;
    });

    priceChart.update('none');
}

// Set up event listeners
function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const searchTerm = document.getElementById('searchInput').value;
            renderStocks(btn.dataset.filter, searchTerm);
        });
    });

    // Search input
    document.getElementById('searchInput').addEventListener('input', (e) => {
        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
        renderStocks(activeFilter, e.target.value);
    });
}

// Initialize application
function init() {
    renderStocks();
    initChart();
    setupEventListeners();
    updateTimestamp();

    // Update prices every 3 seconds
    setInterval(() => {
        updatePrices();
        updateIndices();
        updateChart();
    }, 3000);
}

// Start when DOM is ready
document.addEventListener('DOMContentLoaded', init);
