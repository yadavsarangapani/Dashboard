// ============================================
// EMPLOYEE LIST PAGE — Table + Search + Filter
// ============================================

var EmployeeListPage = (function () {
    var _currentPage = 1;
    var _perPage = 8;
    var _searchQuery = '';
    var _deptFilter = '';
    var _statusFilter = '';

    function render() {
        _currentPage = 1;
        _searchQuery = '';
        _deptFilter = '';
        _statusFilter = '';
        _buildPage();
    }

    function _buildPage() {
        var container = document.getElementById('app');
        var employees = _getFilteredEmployees();
        var totalPages = Math.ceil(employees.length / _perPage) || 1;
        if (_currentPage > totalPages) _currentPage = totalPages;
        var start = (_currentPage - 1) * _perPage;
        var pageEmployees = employees.slice(start, start + _perPage);

        container.innerHTML =
            '<div class="fade-in">' +
            _renderTableWrapper(pageEmployees, employees.length, totalPages) +
            '</div>';

        lucide.createIcons({ nodes: [container] });
        _bindEvents();
    }

    function _getFilteredEmployees() {
        var all = EmployeeData.getAll();
        return all.filter(function (e) {
            var matchSearch = !_searchQuery ||
                e.name.toLowerCase().indexOf(_searchQuery) !== -1 ||
                e.id.toLowerCase().indexOf(_searchQuery) !== -1 ||
                e.email.toLowerCase().indexOf(_searchQuery) !== -1 ||
                e.designation.toLowerCase().indexOf(_searchQuery) !== -1;
            var matchDept = !_deptFilter || e.department === _deptFilter;
            var matchStatus = !_statusFilter || e.status === _statusFilter;
            return matchSearch && matchDept && matchStatus;
        });
    }

    function _renderTableWrapper(employees, totalCount, totalPages) {
        var deptOptions = EmployeeData.DEPARTMENTS.map(function (d) {
            var selected = _deptFilter === d ? ' selected' : '';
            return '<option value="' + d + '"' + selected + '>' + d + '</option>';
        }).join('');

        var statusOptions = EmployeeData.STATUSES.map(function (s) {
            var selected = _statusFilter === s ? ' selected' : '';
            return '<option value="' + s + '"' + selected + '>' + s + '</option>';
        }).join('');

        var addBtn = '';
        if (Auth.canAdd()) {
            addBtn = '<a href="#/add" class="btn btn-primary btn-sm"><i data-lucide="plus"></i> Add Employee</a>';
        }

        var header =
            '<div class="table-header">' +
            '  <div class="table-header-left">' +
            '    <h2 class="table-title">Employees</h2>' +
            '    <span class="table-count">' + totalCount + ' total</span>' +
            '  </div>' +
            '  <div class="table-filters">' +
            '    <input type="text" class="filter-input" id="list-search" placeholder="Search by name, ID..." value="' + (_searchQuery || '') + '">' +
            '    <select class="filter-select" id="filter-dept"><option value="">All Departments</option>' + deptOptions + '</select>' +
            '    <select class="filter-select" id="filter-status"><option value="">All Status</option>' + statusOptions + '</select>' +
            '    ' + addBtn +
            '  </div>' +
            '</div>';

        var rows = '';
        if (employees.length === 0) {
            rows =
                '<tr><td colspan="6">' +
                '<div class="empty-state">' +
                '<div class="empty-state-icon"><i data-lucide="search-x"></i></div>' +
                '<h3>No employees found</h3>' +
                '<p>Try adjusting your search or filters</p>' +
                '</div></td></tr>';
        } else {
            rows = employees.map(function (e) {
                var color = EmployeeData.getAvatarColor(e.name);
                var initials = EmployeeData.getInitials(e.name);
                var statusClass = e.status.toLowerCase().replace(' ', '-');

                var actions =
                    '<button class="action-btn view" data-id="' + e.id + '" title="View"><i data-lucide="eye"></i></button>';
                if (Auth.canEdit()) {
                    actions += '<button class="action-btn edit" data-id="' + e.id + '" title="Edit"><i data-lucide="pencil"></i></button>';
                }
                if (Auth.canDelete()) {
                    actions += '<button class="action-btn delete" data-id="' + e.id + '" title="Delete"><i data-lucide="trash-2"></i></button>';
                }

                return '' +
                    '<tr>' +
                    '<td><div class="emp-cell">' +
                    '<div class="emp-avatar" style="background:' + color + '">' + initials + '</div>' +
                    '<div><div class="emp-name">' + e.name + '</div><div class="emp-email">' + e.email + '</div></div>' +
                    '</div></td>' +
                    '<td>' + e.id + '</td>' +
                    '<td>' + e.department + '</td>' +
                    '<td>' + e.designation + '</td>' +
                    '<td><span class="status-badge ' + statusClass + '"><span class="status-dot"></span>' + e.status + '</span></td>' +
                    '<td><div class="action-btns">' + actions + '</div></td>' +
                    '</tr>';
            }).join('');
        }

        var table =
            '<table class="data-table">' +
            '<thead><tr>' +
            '<th>Employee</th><th>ID</th><th>Department</th><th>Designation</th><th>Status</th><th>Actions</th>' +
            '</tr></thead>' +
            '<tbody>' + rows + '</tbody>' +
            '</table>';

        var start = ((_currentPage - 1) * _perPage) + 1;
        var end = Math.min(_currentPage * _perPage, totalCount);
        var pagination = _renderPagination(totalPages);

        var footer =
            '<div class="table-footer">' +
            '  <span class="pagination-info">Showing ' + (totalCount > 0 ? start : 0) + '–' + end + ' of ' + totalCount + '</span>' +
            '  ' + pagination +
            '</div>';

        return '<div class="table-wrapper">' + header + table + footer + '</div>';
    }

    function _renderPagination(totalPages) {
        if (totalPages <= 1) return '<div class="pagination"></div>';

        var btns = '';
        btns += '<button class="page-btn" data-page="prev"' + (_currentPage === 1 ? ' disabled' : '') + '><i data-lucide="chevron-left"></i></button>';

        for (var i = 1; i <= totalPages; i++) {
            var active = i === _currentPage ? ' active' : '';
            btns += '<button class="page-btn' + active + '" data-page="' + i + '">' + i + '</button>';
        }

        btns += '<button class="page-btn" data-page="next"' + (_currentPage === totalPages ? ' disabled' : '') + '><i data-lucide="chevron-right"></i></button>';

        return '<div class="pagination">' + btns + '</div>';
    }

    function _bindEvents() {
        var searchInput = document.getElementById('list-search');
        var deptSelect = document.getElementById('filter-dept');
        var statusSelect = document.getElementById('filter-status');

        if (searchInput) {
            searchInput.addEventListener('input', function () {
                _searchQuery = this.value.toLowerCase().trim();
                _currentPage = 1;
                _buildPage();
                // Re-focus and restore cursor
                var el = document.getElementById('list-search');
                if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
            });
        }

        if (deptSelect) {
            deptSelect.addEventListener('change', function () {
                _deptFilter = this.value;
                _currentPage = 1;
                _buildPage();
            });
        }

        if (statusSelect) {
            statusSelect.addEventListener('change', function () {
                _statusFilter = this.value;
                _currentPage = 1;
                _buildPage();
            });
        }

        // Pagination
        document.querySelectorAll('.page-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var page = this.getAttribute('data-page');
                if (page === 'prev') _currentPage--;
                else if (page === 'next') _currentPage++;
                else _currentPage = parseInt(page, 10);
                _buildPage();
            });
        });

        // Action buttons
        document.querySelectorAll('.action-btn.view').forEach(function (btn) {
            btn.addEventListener('click', function () {
                window.location.hash = '#/employee/' + this.getAttribute('data-id');
            });
        });

        document.querySelectorAll('.action-btn.edit').forEach(function (btn) {
            btn.addEventListener('click', function () {
                window.location.hash = '#/edit/' + this.getAttribute('data-id');
            });
        });

        document.querySelectorAll('.action-btn.delete').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var id = this.getAttribute('data-id');
                var emp = EmployeeData.getById(id);
                var name = emp ? emp.name : id;
                Modal.show(
                    'Delete Employee',
                    'Are you sure you want to remove ' + name + '? This action cannot be undone.',
                    function () {
                        EmployeeData.remove(id);
                        Toast.show(name + ' has been removed', 'success');
                        _buildPage();
                    }
                );
            });
        });
    }

    return { render: render };
})();
