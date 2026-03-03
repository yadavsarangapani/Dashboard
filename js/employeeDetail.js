// ============================================
// EMPLOYEE DETAIL PAGE — Profile View
// ============================================

var EmployeeDetailPage = (function () {

    function render(empId) {
        var container = document.getElementById('app');
        var emp = EmployeeData.getById(empId);

        if (!emp) {
            container.innerHTML =
                '<div class="empty-state fade-in">' +
                '<div class="empty-state-icon"><i data-lucide="user-x"></i></div>' +
                '<h3>Employee not found</h3>' +
                '<p>The employee record you are looking for does not exist.</p>' +
                '<a href="#/employees" class="btn btn-primary" style="margin-top:16px">Back to List</a>' +
                '</div>';
            lucide.createIcons({ nodes: [container] });
            return;
        }

        var color = EmployeeData.getAvatarColor(emp.name);
        var initials = EmployeeData.getInitials(emp.name);
        var statusClass = emp.status.toLowerCase().replace(' ', '-');

        var actionBtns = '';
        if (Auth.canEdit()) {
            actionBtns += '<a href="#/edit/' + emp.id + '" class="btn btn-primary btn-sm"><i data-lucide="pencil"></i> Edit</a>';
        }
        if (Auth.canDelete()) {
            actionBtns += '<button class="btn btn-danger btn-sm" id="detail-delete"><i data-lucide="trash-2"></i> Delete</button>';
        }

        var formattedSalary = '₹' + emp.salary.toLocaleString('en-IN');
        var formattedDate = new Date(emp.joinDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

        container.innerHTML =
            '<div class="detail-container fade-in">' +
            '<a href="#/employees" class="back-link"><i data-lucide="arrow-left"></i> Back to Employees</a>' +

            '<div class="glass-card" style="margin-bottom:24px">' +
            '  <div class="detail-header">' +
            '    <div class="detail-avatar" style="background:' + color + '">' + initials + '</div>' +
            '    <div style="flex:1">' +
            '      <div class="detail-name">' + emp.name + '</div>' +
            '      <div class="detail-role">' + emp.designation + ' • ' + emp.department + '</div>' +
            '      <div class="detail-id">' + emp.id + ' <span class="status-badge ' + statusClass + '" style="margin-left:8px"><span class="status-dot"></span>' + emp.status + '</span></div>' +
            '    </div>' +
            '    <div class="detail-actions">' + actionBtns + '</div>' +
            '  </div>' +
            '</div>' +

            '<div class="detail-grid">' +
            '  <div class="detail-section">' +
            '    <h3 class="detail-section-title"><i data-lucide="user"></i> Personal Information</h3>' +
            '    <div class="detail-row"><span class="detail-row-label">Full Name</span><span class="detail-row-value">' + emp.name + '</span></div>' +
            '    <div class="detail-row"><span class="detail-row-label">Email</span><span class="detail-row-value">' + emp.email + '</span></div>' +
            '    <div class="detail-row"><span class="detail-row-label">Phone</span><span class="detail-row-value">' + (emp.phone || '—') + '</span></div>' +
            '  </div>' +
            '  <div class="detail-section">' +
            '    <h3 class="detail-section-title"><i data-lucide="briefcase"></i> Employment Details</h3>' +
            '    <div class="detail-row"><span class="detail-row-label">Department</span><span class="detail-row-value">' + emp.department + '</span></div>' +
            '    <div class="detail-row"><span class="detail-row-label">Designation</span><span class="detail-row-value">' + emp.designation + '</span></div>' +
            '    <div class="detail-row"><span class="detail-row-label">Salary</span><span class="detail-row-value">' + formattedSalary + '</span></div>' +
            '    <div class="detail-row"><span class="detail-row-label">Join Date</span><span class="detail-row-value">' + formattedDate + '</span></div>' +
            '    <div class="detail-row"><span class="detail-row-label">Status</span><span class="detail-row-value"><span class="status-badge ' + statusClass + '"><span class="status-dot"></span>' + emp.status + '</span></span></div>' +
            '  </div>' +
            '</div>' +
            '</div>';

        lucide.createIcons({ nodes: [container] });

        var deleteBtn = document.getElementById('detail-delete');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', function () {
                Modal.show(
                    'Delete Employee',
                    'Are you sure you want to remove ' + emp.name + '? This action cannot be undone.',
                    function () {
                        EmployeeData.remove(emp.id);
                        Toast.show(emp.name + ' has been removed', 'success');
                        window.location.hash = '#/employees';
                    }
                );
            });
        }
    }

    return { render: render };
})();
