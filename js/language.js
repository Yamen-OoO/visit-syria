
(function () {
    'use strict';

    var STORAGE_KEY = 'site-lang';
    var DEFAULT_LANG = 'ar';
    var SWIPER_SELECTORS = [
        '.swiper',
        '.swiper-container',
        '.slide-content',
        '#slide-container'
    ];


    function normalizeLang(lang) { return lang === 'en' ? 'en' : 'ar'; }
    function directionFor(lang) { return lang === 'ar' ? 'rtl' : 'ltr'; }

    function getButtons() {
        return document.querySelectorAll('.language-btn[data-lang]');
    }
    function readSaved() {
        try {
            var v = localStorage.getItem(STORAGE_KEY);
            if (v === 'ar' || v === 'en') return v;
        } catch (e) { }
        return null;
    }
    function save(lang) {
        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { }
    }

    function isSwiperRoot(el) {
        if (!el) return false;
        if (el.swiper) return true;
        if (el.id === 'slide-container') return true;
        var c = el.classList;
        if (!c) return false;
        return c.contains('swiper') ||
            c.contains('swiper-container') ||
            c.contains('slide-content');
    }


    function swapContent(lang) {
        document.querySelectorAll('[ar-content], [en-content]').forEach(function (el) {
            var txt = el.getAttribute(lang + '-content');
            if (txt !== null) el.textContent = txt;
        });
    }

    function swapPlaceholders(lang) {
        document.querySelectorAll('[ar-placeholder], [en-placeholder]').forEach(function (el) {
            var txt = el.getAttribute(lang + '-placeholder');
            if (txt !== null) el.setAttribute('placeholder', txt);
        });
    }

    function swapAriaLabels(lang) {
        document.querySelectorAll('[ar-aria-label], [en-aria-label]').forEach(function (el) {
            var txt = el.getAttribute(lang + '-aria-label');
            if (txt !== null) el.setAttribute('aria-label', txt);
        });
    }

    function swapTitles(lang) {
        document.querySelectorAll('[ar-title], [en-title]').forEach(function (el) {
            var txt = el.getAttribute(lang + '-title');
            if (txt !== null) el.setAttribute('title', txt);
        });
    }

    function swapAlts(lang) {
        document.querySelectorAll('[ar-alt], [en-alt]').forEach(function (el) {
            var txt = el.getAttribute(lang + '-alt');
            if (txt !== null) el.setAttribute('alt', txt);
        });
    }

    function swapAll(lang) {
        swapContent(lang);
        swapPlaceholders(lang);
        swapAriaLabels(lang);
        swapTitles(lang);
        swapAlts(lang);
    }


    function updateSwiperDirection(sw, dir) {
        if (!sw) return;

        var currentIndex = 0;
        if (typeof sw.realIndex === 'number') currentIndex = sw.realIndex;
        else if (typeof sw.activeIndex === 'number') currentIndex = sw.activeIndex;

        if (sw.params) sw.params.rtl = (dir === 'rtl');

        if (typeof sw.changeLanguageDirection === 'function') {
            sw.changeLanguageDirection(dir);
        } else {
            sw.rtl = (dir === 'rtl');
            sw.rtlTranslate = !!(sw.params && sw.params.direction === 'horizontal' && sw.rtl);
            if (sw.el) sw.el.dir = dir;
            if (sw.$el) {
                var cls = (sw.params && sw.params.containerModifierClass) || 'swiper-';
                if (sw.rtl) sw.$el.addClass(cls + 'rtl');
                else sw.$el.removeClass(cls + 'rtl');
            }
        }

        if (typeof sw.update === 'function') sw.update();

        if (typeof sw.slideTo === 'function') {
            try { sw.slideTo(currentIndex, 0, false); } catch (e) { }
        }
    }

    function updateSwipers(lang) {
        var dir = directionFor(lang);
        var seen = [];

        function handle(sw) {
            if (!sw || seen.indexOf(sw) !== -1) return;
            seen.push(sw);
            try { updateSwiperDirection(sw, dir); }
            catch (e) { if (window.console) console.warn('[SiteLanguage]', e); }
        }

        SWIPER_SELECTORS.forEach(function (sel) {
            document.querySelectorAll(sel).forEach(function (el) {
                if (el.swiper) handle(el.swiper);
            });
        });
        if (window.swiper) handle(window.swiper);

        return seen.length;
    }


    function updateDirectionalAttrs(lang) {
        var dir = directionFor(lang);
        document.querySelectorAll('[dir]').forEach(function (el) {
            if (el === document.documentElement) return;
            if (isSwiperRoot(el)) return;
            el.setAttribute('dir', dir);
        });
    }

    function updateButtons(lang) {
        getButtons().forEach(function (b) {
            b.disabled = (b.getAttribute('data-lang') === lang);
        });
    }


    function apply(lang) {
        lang = normalizeLang(lang);
        var dir = directionFor(lang);

        document.documentElement.lang = lang;
        document.documentElement.dir = dir;

        swapAll(lang);
        updateDirectionalAttrs(lang);
        updateButtons(lang);
        save(lang);

        try {
            document.dispatchEvent(new CustomEvent('site-language-change', {
                detail: { lang: lang, dir: dir }
            }));
        } catch (e) { }

        requestAnimationFrame(function () { updateSwipers(lang); });
        setTimeout(function () { updateSwipers(lang); }, 60);
    }

    function applyTextOnly(lang) {
        lang = normalizeLang(lang);
        swapAll(lang);
        updateButtons(lang);
        save(lang);
    }

    function current() {
        return normalizeLang(document.documentElement.lang || DEFAULT_LANG);
    }

    function refresh() {
        var lang = current();
        swapAll(lang);
        updateDirectionalAttrs(lang);
        updateButtons(lang);
        requestAnimationFrame(function () { updateSwipers(lang); });
    }

    function bind() {
        getButtons().forEach(function (btn) {
            if (btn.__langBound) return;
            btn.__langBound = true;
            btn.addEventListener('click', function () {
                apply(btn.getAttribute('data-lang'));
            });
        });
    }

    function init() {
        bind();
        var saved = readSaved();
        if (saved && saved !== current()) {
            apply(saved);
        } else {
            updateButtons(current());
        }
    }

    window.SiteLanguage = {
        apply: apply,
        applyTextOnly: applyTextOnly,
        refresh: refresh,
        current: current,
        updateSwipers: function () { return updateSwipers(current()); },
        STORAGE_KEY: STORAGE_KEY
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();