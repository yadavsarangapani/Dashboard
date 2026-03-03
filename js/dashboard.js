// ============================================
// DASHBOARD PAGE — Stats + Charts + Activity
// ============================================

var DashboardPage = (function () {
    var chartInstances = [];

    function render() {
        var container = document.getElementById('app');
        var employees = EmployeeData.getAll();
        var stats = _calcStats(employees);

        container.innerHTML =
            '<div class="fade-in">' +
            _renderStats(stats) +
            _renderCharts() +
            _renderActivity(employees) +
            '</div>';

        lucide.createIcons({ nodes: [container] });
        setTimeout(function () { _initCharts(employees, stats); }, 100);
    }

    function _calcStats(employees) {
        var active = employees.filter(function (e) { return e.status === 'Active'; }).length;
        var onLeave = employees.filter(function (e) { return e.status === 'On Leave'; }).length;
        var depts = {};
        employees.forEach(function (e) { depts[e.department] = true; });
        return {
            total: employees.length,
            active: active,
            onLeave: onLeave,
            departments: Object.keys(depts).length
        };
    }

    function _renderStats(stats) {
        return '' +
            '<div class="stats-grid">' +
            '<div class="stat-card slide-up">' +
            '  <div class="stat-icon purple"><i data-lucide="users"></i></div>' +
            '  <div class="stat-info">' +
            '    <div class="stat-label">Total Employees</div>' +
            '    <div class="stat-value">' + stats.total + '</div>' +
            '    <span class="stat-change up"><i data-lucide="trending-up"></i> +3 this month</span>' +
            '  </div>' +
            '</div>' +
            '<div class="stat-card slide-up" style="animation-delay:0.1s">' +
            '  <div class="stat-icon green"><i data-lucide="user-check"></i></div>' +
            '  <div class="stat-info">' +
            '    <div class="stat-label">Active</div>' +
            '    <div class="stat-value">' + stats.active + '</div>' +
            '    <span class="stat-change up"><i data-lucide="trending-up"></i> ' + Math.round(stats.active / stats.total * 100) + '%</span>' +
            '  </div>' +
            '</div>' +
            '<div class="stat-card slide-up" style="animation-delay:0.2s">' +
            '  <div class="stat-icon orange"><i data-lucide="clock"></i></div>' +
            '  <div class="stat-info">' +
            '    <div class="stat-label">On Leave</div>' +
            '    <div class="stat-value">' + stats.onLeave + '</div>' +
            '    <span class="stat-change down"><i data-lucide="trending-down"></i> 2 returning soon</span>' +
            '  </div>' +
            '</div>' +
            '<div class="stat-card slide-up" style="animation-delay:0.3s">' +
            '  <div class="stat-icon blue"><i data-lucide="building-2"></i></div>' +
            '  <div class="stat-info">' +
            '    <div class="stat-label">Departments</div>' +
            '    <div class="stat-value">' + stats.departments + '</div>' +
            '    <span class="stat-change up"><i data-lucide="trending-up"></i> All Active</span>' +
            '  </div>' +
            '</div>' +
            '</div>';
    }

    function _renderCharts() {
        return '' +
            '<div class="charts-grid">' +
            '<div class="chart-card slide-up" style="animation-delay:0.15s">' +
            '  <div class="chart-header">' +
            '    <h3 class="chart-title">Department Distribution</h3>' +
            '  </div>' +
            '  <div class="chart-container"><canvas id="deptChart"></canvas></div>' +
            '</div>' +
            '<div class="chart-card slide-up" style="animation-delay:0.25s">' +
            '  <div class="chart-header">' +
            '    <h3 class="chart-title">Monthly Hiring Trends</h3>' +
            '  </div>' +
            '  <div class="chart-container"><canvas id="hiringChart"></canvas></div>' +
            '</div>' +
            '<div class="chart-card chart-card-full slide-up" style="animation-delay:0.35s">' +
            '  <div class="chart-header">' +
            '    <h3 class="chart-title">Salary Distribution by Department</h3>' +
            '  </div>' +
            '  <div class="chart-container"><canvas id="salaryChart"></canvas></div>' +
            '</div>' +
            '</div>';
    }

    function _renderActivity(employees) {
        var activities = [
            { type: 'add', text: '<strong>Pooja Saxena</strong> joined the HR department', time: '2 hours ago' },
            { type: 'edit', text: '<strong>Vikram Singh</strong> salary updated to ₹98,000', time: '5 hours ago' },
            { type: 'edit', text: '<strong>Rohan Gupta</strong> promoted to Sales Executive', time: '1 day ago' },
            { type: 'delete', text: '<strong>Former employee</strong> record archived', time: '2 days ago' },
            { type: 'add', text: '<strong>Manish Tiwari</strong> joined Engineering team', time: '3 days ago' }
        ];

        var items = activities.map(function (a) {
            return '' +
                '<div class="activity-item">' +
                '  <div class="activity-dot ' + a.type + '"></div>' +
                '  <div class="activity-text">' + a.text + '</div>' +
                '  <span class="activity-time">' + a.time + '</span>' +
                '</div>';
        }).join('');

        return '' +
            '<div class="glass-card slide-up" style="animation-delay:0.4s">' +
            '  <div class="chart-header">' +
            '    <h3 class="chart-title">Recent Activity</h3>' +
            '  </div>' +
            '  <div class="activity-list">' + items + '</div>' +
            '</div>';
    }

    function _initCharts(employees, stats) {
        _destroyCharts();

        // --- Department Distribution (Doughnut) ---
        var deptCounts = {};
        employees.forEach(function (e) {
            deptCounts[e.department] = (deptCounts[e.department] || 0) + 1;
        });
        var deptLabels = Object.keys(deptCounts);
        var deptData = deptLabels.map(function (d) { return deptCounts[d]; });
        var deptColors = ['#6c63ff', '#48c6ef', '#2ecc71', '#f39c12', '#e74c3c', '#9b59b6'];

        var deptCanvas = document.getElementById('deptChart');
        if (deptCanvas) {
            chartInstances.push(new Chart(deptCanvas, {
                type: 'doughnut',
                data: {
                    labels: deptLabels,
                    datasets: [{
                        data: deptData,
                        backgroundColor: deptColors,
                        borderColor: 'transparent',
                        borderWidth: 0,
                        hoverOffset: 8
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    cutout: '68%',
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { color: '#9ea4c1', padding: 16, usePointStyle: true, pointStyleWidth: 10, font: { size: 12, family: 'Inter' } }
                        }
                    }
                }
            }));
        }

        // --- Hiring Trends (Bar) ---
        var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        var monthCounts = new Array(12).fill(0);
        employees.forEach(function (e) {
            if (e.joinDate) {
                var m = new Date(e.joinDate).getMonth();
                monthCounts[m]++;
            }
        });

        var hiringCanvas = document.getElementById('hiringChart');
        if (hiringCanvas) {
            chartInstances.push(new Chart(hiringCanvas, {
                type: 'bar',
                data: {
                    labels: months,
                    datasets: [{
                        label: 'Hires',
                        data: monthCounts,
                        backgroundColor: 'rgba(108, 99, 255, 0.6)',
                        borderColor: '#6c63ff',
                        borderWidth: 1,
                        borderRadius: 6,
                        borderSkipped: false
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        x: { grid: { display: false }, ticks: { color: '#5c6290', font: { size: 11, family: 'Inter' } } },
                        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#5c6290', stepSize: 1, font: { size: 11, family: 'Inter' } } }
                    }
                }
            }));
        }

        // --- Salary Distribution (Horizontal Bar) ---
        var deptSalaries = {};
        employees.forEach(function (e) {
            if (!deptSalaries[e.department]) deptSalaries[e.department] = [];
            deptSalaries[e.department].push(e.salary);
        });
        var salaryLabels = Object.keys(deptSalaries);
        var avgSalaries = salaryLabels.map(function (d) {
            var arr = deptSalaries[d];
            return Math.round(arr.reduce(function (a, b) { return a + b; }, 0) / arr.length);
        });

        var salaryCanvas = document.getElementById('salaryChart');
        if (salaryCanvas) {
            chartInstances.push(new Chart(salaryCanvas, {
                type: 'bar',
                data: {
                    labels: salaryLabels,
                    datasets: [{
                        label: 'Avg Salary (₹)',
                        data: avgSalaries,
                        backgroundColor: deptColors.map(function (c) { return c + '99'; }),
                        borderColor: deptColors,
                        borderWidth: 1,
                        borderRadius: 6,
                        borderSkipped: false
                    }]
                },
                options: {
                    indexAxis: 'y',
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            callbacks: {
                                label: function (ctx) { return '₹' + ctx.parsed.x.toLocaleString('en-IN'); }
                            }
                        }
                    },
                    scales: {
                        x: {
                            grid: { color: 'rgba(255,255,255,0.04)' },
                            ticks: {
                                color: '#5c6290',
                                callback: function (v) { return '₹' + (v / 1000) + 'k'; },
                                font: { size: 11, family: 'Inter' }
                            }
                        },
                        y: {
                            grid: { display: false },
                            ticks: { color: '#9ea4c1', font: { size: 12, family: 'Inter' } }
                        }
                    }
                }
            }));
        }
    }

    function _destroyCharts() {
        chartInstances.forEach(function (c) { c.destroy(); });
        chartInstances = [];
    }

    function destroy() { _destroyCharts(); }

    return { render: render, destroy: destroy };
})();
