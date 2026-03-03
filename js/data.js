// ============================================
// DATA LAYER — Mock Employees + CRUD Helpers
// ============================================

var EmployeeData = (function () {
    var STORAGE_KEY = 'emp_dashboard_data';

    var AVATAR_COLORS = [
        '#6c63ff', '#48c6ef', '#e74c3c', '#2ecc71', '#f39c12',
        '#9b59b6', '#1abc9c', '#e67e22', '#3498db', '#e84393'
    ];

    var DEPARTMENTS = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Design'];
    var DESIGNATIONS = [
        'Software Engineer', 'Senior Engineer', 'Tech Lead', 'Product Manager',
        'Marketing Manager', 'Sales Executive', 'HR Coordinator', 'Financial Analyst',
        'UX Designer', 'UI Developer', 'DevOps Engineer', 'Data Analyst',
        'Content Writer', 'Business Analyst', 'Team Lead', 'Director'
    ];
    var STATUSES = ['Active', 'On Leave', 'Inactive'];

    var defaultEmployees = [
        { id: 'EMP001', name: 'Aarav Sharma', email: 'aarav.sharma@company.com', phone: '+91 98765 43210', department: 'Engineering', designation: 'Tech Lead', salary: 145000, status: 'Active', joinDate: '2021-03-15' },
        { id: 'EMP002', name: 'Priya Patel', email: 'priya.patel@company.com', phone: '+91 87654 32109', department: 'Marketing', designation: 'Marketing Manager', salary: 110000, status: 'Active', joinDate: '2020-07-22' },
        { id: 'EMP003', name: 'Rohan Gupta', email: 'rohan.gupta@company.com', phone: '+91 76543 21098', department: 'Sales', designation: 'Sales Executive', salary: 85000, status: 'Active', joinDate: '2022-01-10' },
        { id: 'EMP004', name: 'Sneha Reddy', email: 'sneha.reddy@company.com', phone: '+91 65432 10987', department: 'HR', designation: 'HR Coordinator', salary: 78000, status: 'Active', joinDate: '2021-09-05' },
        { id: 'EMP005', name: 'Vikram Singh', email: 'vikram.singh@company.com', phone: '+91 54321 09876', department: 'Finance', designation: 'Financial Analyst', salary: 98000, status: 'On Leave', joinDate: '2020-11-18' },
        { id: 'EMP006', name: 'Ananya Iyer', email: 'ananya.iyer@company.com', phone: '+91 43210 98765', department: 'Design', designation: 'UX Designer', salary: 105000, status: 'Active', joinDate: '2022-04-01' },
        { id: 'EMP007', name: 'Karthik Nair', email: 'karthik.nair@company.com', phone: '+91 32109 87654', department: 'Engineering', designation: 'Senior Engineer', salary: 130000, status: 'Active', joinDate: '2019-06-12' },
        { id: 'EMP008', name: 'Meera Joshi', email: 'meera.joshi@company.com', phone: '+91 21098 76543', department: 'Marketing', designation: 'Content Writer', salary: 65000, status: 'Active', joinDate: '2023-02-14' },
        { id: 'EMP009', name: 'Arjun Desai', email: 'arjun.desai@company.com', phone: '+91 10987 65432', department: 'Engineering', designation: 'DevOps Engineer', salary: 120000, status: 'Active', joinDate: '2021-08-20' },
        { id: 'EMP010', name: 'Divya Menon', email: 'divya.menon@company.com', phone: '+91 99887 65432', department: 'Finance', designation: 'Business Analyst', salary: 92000, status: 'On Leave', joinDate: '2022-06-30' },
        { id: 'EMP011', name: 'Rahul Verma', email: 'rahul.verma@company.com', phone: '+91 88776 54321', department: 'Engineering', designation: 'Software Engineer', salary: 95000, status: 'Active', joinDate: '2023-01-05' },
        { id: 'EMP012', name: 'Kavita Rao', email: 'kavita.rao@company.com', phone: '+91 77665 43210', department: 'HR', designation: 'Team Lead', salary: 115000, status: 'Active', joinDate: '2020-04-17' },
        { id: 'EMP013', name: 'Suresh Kumar', email: 'suresh.kumar@company.com', phone: '+91 66554 32109', department: 'Sales', designation: 'Team Lead', salary: 108000, status: 'Active', joinDate: '2019-12-01' },
        { id: 'EMP014', name: 'Lakshmi Bhat', email: 'lakshmi.bhat@company.com', phone: '+91 55443 21098', department: 'Design', designation: 'UI Developer', salary: 100000, status: 'Active', joinDate: '2022-09-15' },
        { id: 'EMP015', name: 'Amit Chauhan', email: 'amit.chauhan@company.com', phone: '+91 44332 10987', department: 'Engineering', designation: 'Data Analyst', salary: 88000, status: 'Inactive', joinDate: '2021-05-22' },
        { id: 'EMP016', name: 'Neha Kapoor', email: 'neha.kapoor@company.com', phone: '+91 33221 09876', department: 'Marketing', designation: 'Product Manager', salary: 135000, status: 'Active', joinDate: '2020-02-28' },
        { id: 'EMP017', name: 'Sanjay Pillai', email: 'sanjay.pillai@company.com', phone: '+91 22110 98765', department: 'Finance', designation: 'Director', salary: 180000, status: 'Active', joinDate: '2018-10-10' },
        { id: 'EMP018', name: 'Riya Das', email: 'riya.das@company.com', phone: '+91 11009 87654', department: 'Design', designation: 'UX Designer', salary: 97000, status: 'On Leave', joinDate: '2023-03-20' },
        { id: 'EMP019', name: 'Manish Tiwari', email: 'manish.tiwari@company.com', phone: '+91 99001 23456', department: 'Engineering', designation: 'Software Engineer', salary: 92000, status: 'Active', joinDate: '2022-11-08' },
        { id: 'EMP020', name: 'Pooja Saxena', email: 'pooja.saxena@company.com', phone: '+91 88012 34567', department: 'HR', designation: 'HR Coordinator', salary: 72000, status: 'Active', joinDate: '2023-07-01' },
        { id: 'EMP021', name: 'Deepak Mishra', email: 'deepak.mishra@company.com', phone: '+91 77023 45678', department: 'Sales', designation: 'Sales Executive', salary: 80000, status: 'Active', joinDate: '2022-05-15' },
        { id: 'EMP022', name: 'Swati Kulkarni', email: 'swati.kulkarni@company.com', phone: '+91 66034 56789', department: 'Engineering', designation: 'Senior Engineer', salary: 128000, status: 'Active', joinDate: '2020-08-11' },
        { id: 'EMP023', name: 'Aditya Jain', email: 'aditya.jain@company.com', phone: '+91 55045 67890', department: 'Marketing', designation: 'Content Writer', salary: 62000, status: 'Inactive', joinDate: '2021-12-03' },
        { id: 'EMP024', name: 'Nisha Agarwal', email: 'nisha.agarwal@company.com', phone: '+91 44056 78901', department: 'Finance', designation: 'Financial Analyst', salary: 95000, status: 'Active', joinDate: '2022-03-25' },
        { id: 'EMP025', name: 'Rajesh Pandey', email: 'rajesh.pandey@company.com', phone: '+91 33067 89012', department: 'Engineering', designation: 'Director', salary: 195000, status: 'Active', joinDate: '2017-09-18' }
    ];

    function _load() {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            try { return JSON.parse(raw); } catch (e) { /* fall through */ }
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultEmployees));
        return JSON.parse(JSON.stringify(defaultEmployees));
    }

    function _save(list) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }

    function getAll() { return _load(); }

    function getById(id) {
        return _load().find(function (e) { return e.id === id; }) || null;
    }

    function add(emp) {
        var list = _load();
        var maxNum = 0;
        list.forEach(function (e) {
            var n = parseInt(e.id.replace('EMP', ''), 10);
            if (n > maxNum) maxNum = n;
        });
        emp.id = 'EMP' + String(maxNum + 1).padStart(3, '0');
        list.unshift(emp);
        _save(list);
        return emp;
    }

    function update(id, updates) {
        var list = _load();
        var idx = -1;
        for (var i = 0; i < list.length; i++) {
            if (list[i].id === id) { idx = i; break; }
        }
        if (idx === -1) return null;
        Object.keys(updates).forEach(function (key) {
            list[idx][key] = updates[key];
        });
        _save(list);
        return list[idx];
    }

    function remove(id) {
        var list = _load();
        var filtered = list.filter(function (e) { return e.id !== id; });
        _save(filtered);
        return filtered.length < list.length;
    }

    function search(query) {
        var q = query.toLowerCase();
        return _load().filter(function (e) {
            return e.name.toLowerCase().indexOf(q) !== -1
                || e.id.toLowerCase().indexOf(q) !== -1
                || e.email.toLowerCase().indexOf(q) !== -1;
        });
    }

    function getAvatarColor(name) {
        var hash = 0;
        for (var i = 0; i < name.length; i++) {
            hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }
        return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
    }

    function getInitials(name) {
        return name.split(' ').map(function (p) { return p[0]; }).join('').toUpperCase().slice(0, 2);
    }

    function resetData() {
        localStorage.removeItem(STORAGE_KEY);
        _load();
    }

    return {
        getAll: getAll,
        getById: getById,
        add: add,
        update: update,
        remove: remove,
        search: search,
        getAvatarColor: getAvatarColor,
        getInitials: getInitials,
        resetData: resetData,
        DEPARTMENTS: DEPARTMENTS,
        DESIGNATIONS: DESIGNATIONS,
        STATUSES: STATUSES
    };
})();
