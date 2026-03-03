// ============================================
// TOAST — Animated Notification System
// ============================================

var Toast = (function () {
    function show(message, type) {
        type = type || 'success';
        var container = document.getElementById('toast-container');
        if (!container) return;

        var iconMap = {
            success: 'check-circle',
            error: 'x-circle',
            info: 'info'
        };

        var toast = document.createElement('div');
        toast.className = 'toast ' + type;
        toast.innerHTML =
            '<div class="toast-icon"><i data-lucide="' + (iconMap[type] || 'info') + '"></i></div>' +
            '<span class="toast-message">' + message + '</span>' +
            '<button class="toast-close" aria-label="Close"><i data-lucide="x"></i></button>';

        container.appendChild(toast);
        lucide.createIcons({ nodes: [toast] });

        var closeBtn = toast.querySelector('.toast-close');
        closeBtn.addEventListener('click', function () { _dismiss(toast); });

        setTimeout(function () { _dismiss(toast); }, 3500);
    }

    function _dismiss(toast) {
        if (toast.classList.contains('removing')) return;
        toast.classList.add('removing');
        setTimeout(function () {
            if (toast.parentNode) toast.parentNode.removeChild(toast);
        }, 300);
    }

    return { show: show };
})();
