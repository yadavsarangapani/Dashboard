// ============================================
// AUTH — Role-Based Access Control
// ============================================
// Admin       → Full access (add, edit, delete)
// HR Executive → Limited edit access (view + edit only, no add/delete)
// Viewer      → Read-only access (view only)

var Auth = (function () {
    var ROLE_KEY = 'emp_dashboard_role';

    var ROLES = {
        'Admin': {
            label: 'Admin',
            description: 'Full access to all features',
            canAdd: true,
            canEdit: true,
            canDelete: true
        },
        'HR Executive': {
            label: 'HR Executive',
            description: 'Can view and edit employee records',
            canAdd: false,
            canEdit: true,
            canDelete: false
        },
        'Viewer': {
            label: 'Viewer',
            description: 'Read-only access to employee data',
            canAdd: false,
            canEdit: false,
            canDelete: false
        }
    };

    function getRole() {
        var role = localStorage.getItem(ROLE_KEY);
        if (role && ROLES[role]) return role;
        return 'Admin';
    }

    function setRole(role) {
        if (ROLES[role]) {
            localStorage.setItem(ROLE_KEY, role);
            _updateUI();
        }
    }

    function canAdd() { return ROLES[getRole()].canAdd; }
    function canEdit() { return ROLES[getRole()].canEdit; }
    function canDelete() { return ROLES[getRole()].canDelete; }

    function getPermissions() { return ROLES[getRole()]; }
    function getAllRoles() { return ROLES; }

    function _updateUI() {
        var role = getRole();
        var sidebarRole = document.getElementById('sidebar-role');
        if (sidebarRole) sidebarRole.textContent = role;

        var roleSelect = document.getElementById('role-select');
        if (roleSelect) roleSelect.value = role;

        // Hide/show Add Employee nav link
        var navAdd = document.getElementById('nav-add');
        if (navAdd) {
            navAdd.style.display = canAdd() ? '' : 'none';
        }
    }

    function init() {
        _updateUI();
        var roleSelect = document.getElementById('role-select');
        if (roleSelect) {
            roleSelect.value = getRole();
            roleSelect.addEventListener('change', function () {
                setRole(this.value);
                // Re-render current page to apply role changes
                if (typeof App !== 'undefined' && App.navigate) {
                    App.navigate(window.location.hash || '#/dashboard');
                }
            });
        }
    }

    return {
        getRole: getRole,
        setRole: setRole,
        canAdd: canAdd,
        canEdit: canEdit,
        canDelete: canDelete,
        getPermissions: getPermissions,
        getAllRoles: getAllRoles,
        init: init,
        ROLES: ROLES
    };
})();
