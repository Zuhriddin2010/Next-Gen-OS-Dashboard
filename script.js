// 1. Tab almashtirish tizimi
function switchTab(tab) {
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.nav-links button').forEach(b => b.classList.remove('active'));
    
    if(tab === 'stats') document.getElementById('statsTab').classList.add('active');
    if(tab === 'terminal') document.getElementById('terminalTab').classList.add('active');
    
    document.getElementById('tabTitle').innerText = tab.toUpperCase() + " PANELI";
}

// 2. CPU Load Simulyatsiyasi
setInterval(() => {
    let load = Math.floor(Math.random() * 30) + 10;
    document.getElementById('cpuLoad').innerText = load + "%";
}, 2000);

// 3. Grafik (Chart.js ulanadi)
const ctx = document.getElementById('liveChart').getContext('2d');
let liveChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['1s', '2s', '3s', '4s', '5s'],
        datasets: [{
            label: 'Ma\'lumot oqimi',
            data: [12, 19, 3, 5, 2, 3],
            borderColor: '#00f2fe',
            tension: 0.4,
            fill: true,
            backgroundColor: 'rgba(0, 242, 254, 0.1)'
        }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
});

// 4. Terminal Buyruqlari
const termInput = document.getElementById('termInput');
const termLog = document.getElementById('termLog');

termInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const cmd = termInput.value;
        const line = document.createElement('div');
        line.innerHTML = `<span style="color:var(--accent)">></span> ${cmd}`;
        termLog.appendChild(line);
        
        // Sun'iy javob
        const response = document.createElement('div');
        response.style.color = "#0f0";
        if(cmd === "init") response.innerText = ">> Quantum core initialized...";
        else if(cmd === "scan") response.innerText = ">> Scanning network... No threats found.";
        else response.innerText = ">> Command not recognized.";
        
        termLog.appendChild(response);
        termInput.value = "";
    }
});