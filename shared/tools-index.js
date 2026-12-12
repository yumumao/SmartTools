var themes = [
    { id: 'nebula', icon: '🌌', label: 'Nebula' },
    { id: 'notion', icon: '📄', label: 'Notion' },
    { id: 'stripe', icon: '💎', label: 'Stripe' },
    { id: 'dark',   icon: '🖤', label: 'Framer' },
    { id: 'mint',   icon: '🌿', label: 'Mintlify' }
];

/* 主题与收藏夹页面对应关系 */
var themeToIndex = {
    'nebula': 'index1.html',
    'notion': 'index2.html',
    'stripe': 'index3.html',
    'dark':   'index4.html',
    'mint':   'index5.html'
};

var currentThemeIndex = 0;

function findThemeIndex(id) {
    for (var i = 0; i < themes.length; i++) {
        if (themes[i].id === id) return i;
    }
    return -1;
}

/* 同步收藏夹主题 */
function applyTheme(index) {
    if (index < 0 || index >= themes.length) index = themes.length - 1;
    var theme = themes[index];
    var next  = themes[(index + 1) % themes.length];

    document.body.setAttribute('data-theme', theme.id);

    var iconEl = document.getElementById('themeIcon');
    if (iconEl) iconEl.textContent = theme.icon;

    var toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn) toggleBtn.title = theme.label + ' → 点击切换至 ' + next.label;

    currentThemeIndex = index;
    try {
        localStorage.setItem('smarttools_theme', theme.id);
        // 同步写 fav_last_style，让收藏夹页面也跟随
        var indexFile = themeToIndex[theme.id];
        if (indexFile) localStorage.setItem('fav_last_style', indexFile);
    } catch(e) {}
}

function cycleTheme() {
    var iconEl = document.getElementById('themeIcon');
    iconEl.style.transition = 'transform 0.18s ease-in';
    iconEl.style.transform = 'scale(0) rotate(60deg)';

    setTimeout(function() {
        var nextIndex = (currentThemeIndex + 1) % themes.length;
        applyTheme(nextIndex);

        iconEl.style.transition = 'transform 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        iconEl.style.transform = 'scale(1) rotate(0deg)';
    }, 180);
}

// 首页和学习入口共用优先级：链接指定主题、收藏夹主题、上次选择、薄荷绿。
function initialThemeIndex() {
    var index = findThemeIndex(new URLSearchParams(window.location.search).get('theme'));
    if (index !== -1) return index;
    try {
        var favorite = localStorage.getItem('fav_last_style');
        for (var i = 0; i < themes.length; i++) {
            if (themeToIndex[themes[i].id] === favorite) return i;
        }
        index = findThemeIndex(localStorage.getItem('smarttools_theme'));
    } catch (e) {}
    return index === -1 ? findThemeIndex('mint') : index;
}

applyTheme(initialThemeIndex());
document.getElementById('themeToggle').addEventListener('click', function(e) {
    e.stopPropagation();
    cycleTheme();
});

function navigateTo(url) {
    var themeId = themes[currentThemeIndex].id;

    // 如果目标是 index.html（收藏夹），跳转到当前主题对应的 indexN.html
    if (url === 'index.html') {
        window.location.href = themeToIndex[themeId] || 'index1.html';
        return;
    }

    // 其他页面照旧带 ?theme= 参数
    var sep = url.indexOf('?') === -1 ? '?' : '&';
    window.location.href = url + sep + 'theme=' + themeId;
}

document.addEventListener('click', function(e) {
    var a = e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href || href.indexOf('://') !== -1 || href.charAt(0) === '#' ||
        href.indexOf('mailto:') === 0 || href.indexOf('javascript:') === 0) return;
    e.preventDefault();
    navigateTo(href);
});

/* ============================================================
 * [✨ 新增] 波纹效果 Ripple Effect
 * ============================================================ */
(function() {
    'use strict';

    var RIPPLE_SELECTOR = '.tool-card, .nav-card, .sub-card, .theme-toggle';

    function getRippleContainer(host) {
        var container = host.querySelector(':scope > .ripple-container');
        if (!container) {
            container = document.createElement('span');
            container.className = 'ripple-container';
            host.appendChild(container);
        }
        return container;
    }

    function createRipple(host, clientX, clientY) {
        var rect = host.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        var x = clientX - rect.left;
        var y = clientY - rect.top;

        var size = Math.max(rect.width, rect.height);

        var container = getRippleContainer(host);
        var ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.width = size + 'px';
        ripple.style.height = size + 'px';
        ripple.style.left = (x - size / 2) + 'px';
        ripple.style.top = (y - size / 2) + 'px';

        container.appendChild(ripple);

        ripple.addEventListener('animationend', function() {
            if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
        });
    }

    document.addEventListener('pointerdown', function(e) {
        if (e.button !== undefined && e.button !== 0) return;

        var host = e.target.closest(RIPPLE_SELECTOR);
        if (!host) return;

        if (host.hasAttribute('disabled')) return;

        createRipple(host, e.clientX, e.clientY);
    }, { passive: true });
})();
