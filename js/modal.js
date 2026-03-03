// ============================================
// MODAL — Reusable Confirmation Dialog
// ============================================

var Modal = (function () {
    var _confirmCallback = null;

    function show(title, message, onConfirm) {
        _confirmCallback = onConfirm;
        var overlay = document.getElementById('modal-overlay');
        var titleEl = document.getElementById('modal-title');
        var msgEl = document.getElementById('modal-message');
        if (titleEl) titleEl.textContent = title;
        if (msgEl) msgEl.textContent = message;
        if (overlay) overlay.classList.remove('hidden');
    }

    function hide() {
        var overlay = document.getElementById('modal-overlay');
        if (overlay) overlay.classList.add('hidden');
        _confirmCallback = null;
    }

    function init() {
        var confirmBtn = document.getElementById('modal-confirm');
        var cancelBtn = document.getElementById('modal-cancel');
        var overlay = document.getElementById('modal-overlay');

        if (confirmBtn) {
            confirmBtn.addEventListener('click', function () {
                if (typeof _confirmCallback === 'function') _confirmCallback();
                hide();
            });
        }
        if (cancelBtn) {
            cancelBtn.addEventListener('click', hide);
        }
        if (overlay) {
            overlay.addEventListener('click', function (e) {
                if (e.target === overlay) hide();
            });
        }
    }

    return { show: show, hide: hide, init: init };
})();
