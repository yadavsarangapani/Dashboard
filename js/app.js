// ============================================
// APP — Router + Initialization
// ============================================

var App = (function () {
    var _pageTitles = {
        'dashboard': 'Dashboard',
        'employees': 'Employees',
        'add': 'Add Employee',
        'edit': 'Edit Employee',
        'employee': 'Employee Details',
        'roles': 'Role Access'
    };

    function init() {
        Auth.init();
        Modal.init();
        _initSidebar();
        _initGlobalSearch();

        window.addEventListener('hashchange', _onRoute);
        _onRoute();
    }

    function navigate(hash) {
        window.location.hash = hash;
    }

    function _onRoute() {
        var hash = window.location.hash || '#/dashboard';
        var parts = hash.replace('#/', '').split('/');
        var page = parts[0] || 'dashboard';
        var param = parts[1] || null;

        // Destroy previous chart instances if leaving dashboard
        if (typeof DashboardPage !== 'undefined' && DashboardPage.destroy) {
            DashboardPage.destroy();
        }

        // Update page title
        var titleKey = page;
        document.getElementById('page-title').textContent = _pageTitles[titleKey] || 'Dashboard';

        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === page) {
                link.classList.add('active');
            }
        });

        // Route to page
        switch (page) {
            case 'dashboard':
                DashboardPage.render();
                break;
            case 'employees':
                EmployeeListPage.render();
                break;
            case 'add':
                if (!Auth.canAdd()) {
                    Toast.show('Only Admins can add employees', 'error');
                    window.location.hash = '#/employees';
                    return;
                }
                EmployeeFormPage.render(null);
                break;
            case 'edit':
                if (!Auth.canEdit()) {
                    Toast.show('You do not have edit permissions', 'error');
                    window.location.hash = '#/employees';
                    return;
                }
                EmployeeFormPage.render(param);
                break;
            case 'employee':
                EmployeeDetailPage.render(param);
                break;
            case 'roles':
                _renderRolesPage();
                break;
            default:
                DashboardPage.render();
        }

        // Close mobile sidebar after navigation
        document.getElementById('sidebar').classList.remove('mobile-open');
    }

    function _initSidebar() {
        var sidebar = document.getElementById('sidebar');
        var toggleBtn = document.getElementById('sidebar-toggle');
        var mobileBtn = document.getElementById('mobile-menu-btn');

        if (toggleBtn) {
            toggleBtn.addEventListener('click', function () {
                sidebar.classList.toggle('collapsed');
            });
        }

        if (mobileBtn) {
            mobileBtn.addEventListener('click', function () {
                sidebar.classList.toggle('mobile-open');
            });
        }

        // Close mobile sidebar on backdrop click
        document.addEventListener('click', function (e) {
            if (window.innerWidth <= 768 && sidebar.classList.contains('mobile-open')) {
                if (!sidebar.contains(e.target) && e.target !== mobileBtn && !mobileBtn.contains(e.target)) {
                    sidebar.classList.remove('mobile-open');
                }
            }
        });
    }

    function _initGlobalSearch() {
        var searchInput = document.getElementById('global-search');
        if (searchInput) {
            searchInput.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' && this.value.trim()) {
                    window.location.hash = '#/employees';
                    // After the route change, set the search value into the list search
                    setTimeout(function () {
                        var listSearch = document.getElementById('list-search');
                        if (listSearch) {
                            listSearch.value = searchInput.value.trim();
                            listSearch.dispatchEvent(new Event('input'));
                            searchInput.value = '';
                        }
                    }, 100);
                }
            });
        }
    }

    function _renderRolesPage() {
        var container = document.getElementById('app');
        var currentRole = Auth.getRole();
        var roles = Auth.getAllRoles();

        var cards = Object.keys(roles).map(function (key) {
            var role = roles[key];
            var isActive = currentRole === key ? ' active-role' : '';
            var badge = currentRole === key ? '<span class="role-badge">Current Role</span>' : '';

            var perms = [
                { label: 'View Records', allowed: true },
                { label: 'Add Employee', allowed: role.canAdd },
                { label: 'Edit Records', allowed: role.canEdit },
                { label: 'Delete Records', allowed: role.canDelete }
            ];

            var permTags = perms.map(function (p) {
                var cls = p.allowed ? 'allowed' : 'denied';
                var icon = p.allowed ? 'check' : 'x';
                return '<span class="perm-tag ' + cls + '"><i data-lucide="' + icon + '"></i> ' + p.label + '</span>';
            }).join('');

            return '' +
                '<div class="role-card' + isActive + '">' +
                '  <div class="role-card-header">' +
                '    <span class="role-card-name">' + key + '</span>' +
                '    ' + badge +
                '  </div>' +
                '  <p style="color:var(--text-secondary);font-size:0.85rem;margin-bottom:14px">' + role.description + '</p>' +
                '  <div class="role-permissions">' + permTags + '</div>' +
                '</div>';
        }).join('');

        container.innerHTML =
            '<div class="roles-container fade-in">' +
            '  <div class="glass-card" style="margin-bottom:24px;">' +
            '    <h2 class="form-title">Role-Based Access Control</h2>' +
            '    <p class="form-subtitle">Switch roles using the dropdown in the top bar to see how permissions affect the dashboard.</p>' +
            '  </div>' +
            '  <div class="roles-grid">' + cards + '</div>' +
            '</div>';

        lucide.createIcons({ nodes: [container] });
    }

    // Init on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    return { navigate: navigate };
})();
