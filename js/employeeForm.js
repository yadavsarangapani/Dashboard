// ============================================
// EMPLOYEE FORM — Add / Edit Employee
// ============================================

var EmployeeFormPage = (function () {

    function render(editId) {
        var container = document.getElementById('app');
        var isEdit = !!editId;
        var employee = isEdit ? EmployeeData.getById(editId) : null;

        if (isEdit && !employee) {
            container.innerHTML =
                '<div class="empty-state fade-in">' +
                '<div class="empty-state-icon"><i data-lucide="user-x"></i></div>' +
                '<h3>Employee not found</h3>' +
                '<p>The employee record does not exist.</p>' +
                '<a href="#/employees" class="btn btn-primary" style="margin-top:16px">Back to List</a>' +
                '</div>';
            lucide.createIcons({ nodes: [container] });
            return;
        }

        // Permission checks
        if (isEdit && !Auth.canEdit()) {
            container.innerHTML =
                '<div class="empty-state fade-in">' +
                '<div class="empty-state-icon"><i data-lucide="shield-x"></i></div>' +
                '<h3>Access Denied</h3>' +
                '<p>You do not have permission to edit employee records.</p>' +
                '<a href="#/employees" class="btn btn-primary" style="margin-top:16px">Back to List</a>' +
                '</div>';
            lucide.createIcons({ nodes: [container] });
            return;
        }

        if (!isEdit && !Auth.canAdd()) {
            container.innerHTML =
                '<div class="empty-state fade-in">' +
                '<div class="empty-state-icon"><i data-lucide="shield-x"></i></div>' +
                '<h3>Access Denied</h3>' +
                '<p>You do not have permission to add employees.</p>' +
                '<a href="#/employees" class="btn btn-primary" style="margin-top:16px">Back to List</a>' +
                '</div>';
            lucide.createIcons({ nodes: [container] });
            return;
        }

        var deptOptions = EmployeeData.DEPARTMENTS.map(function (d) {
            var selected = (employee && employee.department === d) ? ' selected' : '';
            return '<option value="' + d + '"' + selected + '>' + d + '</option>';
        }).join('');

        var desigOptions = EmployeeData.DESIGNATIONS.map(function (d) {
            var selected = (employee && employee.designation === d) ? ' selected' : '';
            return '<option value="' + d + '"' + selected + '>' + d + '</option>';
        }).join('');

        var statusOptions = EmployeeData.STATUSES.map(function (s) {
            var selected = (employee && employee.status === s) ? ' selected' : '';
            return '<option value="' + s + '"' + selected + '>' + s + '</option>';
        }).join('');

        container.innerHTML =
            '<div class="form-container fade-in">' +
            '<a href="#/employees" class="back-link"><i data-lucide="arrow-left"></i> Back to Employees</a>' +
            '<div class="form-card">' +
            '  <h2 class="form-title">' + (isEdit ? 'Edit Employee' : 'Add New Employee') + '</h2>' +
            '  <p class="form-subtitle">' + (isEdit ? 'Update details for ' + employee.name : 'Fill in the details to add a new employee') + '</p>' +
            '  <form id="employee-form">' +
            '    <div class="form-grid">' +
            '      <div class="form-group">' +
            '        <label class="form-label">Full Name *</label>' +
            '        <input type="text" class="form-input" id="f-name" placeholder="e.g. Aarav Sharma" value="' + (employee ? employee.name : '') + '" required>' +
            '        <span class="field-error" id="err-name"></span>' +
            '      </div>' +
            '      <div class="form-group">' +
            '        <label class="form-label">Email Address *</label>' +
            '        <input type="email" class="form-input" id="f-email" placeholder="e.g. aarav@company.com" value="' + (employee ? employee.email : '') + '" required>' +
            '        <span class="field-error" id="err-email"></span>' +
            '      </div>' +
            '      <div class="form-group">' +
            '        <label class="form-label">Phone Number</label>' +
            '        <input type="text" class="form-input" id="f-phone" placeholder="+91 98765 43210" value="' + (employee ? employee.phone : '') + '">' +
            '      </div>' +
            '      <div class="form-group">' +
            '        <label class="form-label">Department *</label>' +
            '        <select class="form-select" id="f-dept" required>' +
            '          <option value="">Select Department</option>' + deptOptions +
            '        </select>' +
            '        <span class="field-error" id="err-dept"></span>' +
            '      </div>' +
            '      <div class="form-group">' +
            '        <label class="form-label">Designation *</label>' +
            '        <select class="form-select" id="f-desig" required>' +
            '          <option value="">Select Designation</option>' + desigOptions +
            '        </select>' +
            '        <span class="field-error" id="err-desig"></span>' +
            '      </div>' +
            '      <div class="form-group">' +
            '        <label class="form-label">Salary (₹) *</label>' +
            '        <input type="number" class="form-input" id="f-salary" placeholder="e.g. 95000" value="' + (employee ? employee.salary : '') + '" required>' +
            '        <span class="field-error" id="err-salary"></span>' +
            '      </div>' +
            '      <div class="form-group">' +
            '        <label class="form-label">Status</label>' +
            '        <select class="form-select" id="f-status">' + statusOptions + '</select>' +
            '      </div>' +
            '      <div class="form-group">' +
            '        <label class="form-label">Join Date *</label>' +
            '        <input type="date" class="form-input" id="f-date" value="' + (employee ? employee.joinDate : '') + '" required>' +
            '        <span class="field-error" id="err-date"></span>' +
            '      </div>' +
            '    </div>' +
            '    <div class="form-actions">' +
            '      <a href="#/employees" class="btn btn-secondary">Cancel</a>' +
            '      <button type="submit" class="btn btn-primary"><i data-lucide="save"></i> ' + (isEdit ? 'Update' : 'Add Employee') + '</button>' +
            '    </div>' +
            '  </form>' +
            '</div></div>';

        lucide.createIcons({ nodes: [container] });

        document.getElementById('employee-form').addEventListener('submit', function (e) {
            e.preventDefault();
            _handleSubmit(isEdit, editId);
        });
    }

    function _handleSubmit(isEdit, editId) {
        _clearErrors();
        var name = document.getElementById('f-name').value.trim();
        var email = document.getElementById('f-email').value.trim();
        var phone = document.getElementById('f-phone').value.trim();
        var dept = document.getElementById('f-dept').value;
        var desig = document.getElementById('f-desig').value;
        var salary = document.getElementById('f-salary').value;
        var status = document.getElementById('f-status').value;
        var joinDate = document.getElementById('f-date').value;

        var valid = true;

        if (!name) { _showError('name', 'Name is required'); valid = false; }
        if (!email || email.indexOf('@') === -1) { _showError('email', 'Valid email is required'); valid = false; }
        if (!dept) { _showError('dept', 'Select a department'); valid = false; }
        if (!desig) { _showError('desig', 'Select a designation'); valid = false; }
        if (!salary || isNaN(salary) || Number(salary) <= 0) { _showError('salary', 'Enter a valid salary'); valid = false; }
        if (!joinDate) { _showError('date', 'Join date is required'); valid = false; }

        if (!valid) return;

        var data = {
            name: name,
            email: email,
            phone: phone,
            department: dept,
            designation: desig,
            salary: Number(salary),
            status: status || 'Active',
            joinDate: joinDate
        };

        if (isEdit) {
            EmployeeData.update(editId, data);
            Toast.show(name + ' updated successfully', 'success');
        } else {
            EmployeeData.add(data);
            Toast.show(name + ' added successfully', 'success');
        }

        window.location.hash = '#/employees';
    }

    function _showError(field, msg) {
        var el = document.getElementById('err-' + field);
        var input = document.getElementById('f-' + field);
        if (el) el.textContent = msg;
        if (input) input.classList.add('error');
    }

    function _clearErrors() {
        document.querySelectorAll('.field-error').forEach(function (el) { el.textContent = ''; });
        document.querySelectorAll('.form-input.error, .form-select.error').forEach(function (el) { el.classList.remove('error'); });
    }

    return { render: render };
})();
