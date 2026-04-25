// 模拟来自全球公开渠道整合的数据源
const publicDataSource = [
    { id: 1, brand: 'MiniGT', name: 'LB-Works Lamborghini Miura', price: '$14.00', mat: 'Diecast', date: '2024 Q3', arrival: 'Aug 2024', img: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&q=80&w=400' },
    { id: 2, brand: 'BBR', name: 'Ferrari Daytona SP3 Rosse Corsa', price: '$45.00', mat: 'Resin', date: '2024-05', arrival: 'In Stock', img: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=400' },
    // 更多厂商数据...
];

function renderGrid(data) {
    const grid = document.getElementById('modelGrid');
    grid.innerHTML = data.map(item => `
        <div class="model-item" onclick="openDetail(${item.id})">
            <img src="${item.img}" class="item-img">
            <div class="item-info">
                <div style="font-size: 12px; color: var(--accent); font-weight: bold;">${item.brand}</div>
                <div style="font-weight: 600; margin-top: 5px;">${item.name}</div>
            </div>
        </div>
    `).join('');
}

// 自动刷新模拟（每天刷新一次逻辑）
function autoRefresh() {
    const lastUpdate = localStorage.getItem('lastUpdate');
    const today = new Date().toDateString();
    
    if (lastUpdate !== today) {
        console.log("检测到新的一天，正在同步全球公开模型数据...");
        localStorage.setItem('lastUpdate', today);
        // 这里将来对接 Python 爬虫生成的 data.json
    }
    document.getElementById('updateTime').innerText = `最后更新日期: ${today}`;
}

// 初始化
window.onload = () => {
    autoRefresh();
    renderGrid(publicDataSource);
    // 品牌按钮生成逻辑...
};

// 黑夜模式切换
document.getElementById('themeBtn').onclick = () => {
    const theme = document.documentElement.getAttribute('data-theme');
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'light' : 'dark');
};
