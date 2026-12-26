// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXVI — ACT IV)
// NON-BLOCKING JRPG MILESTONE & ACHIEVEMENT TOAST RIBBON QUEUE
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const MilestoneToast = {
        _queue: [],
        _showing: false,
        _timer: 0,
        stats: { shown: 0 },

        _reduced() {
            return !!document.documentElement?.classList?.contains('user-reduced-motion');
        },

        push(title, sub = '', icon = '🏆', ink = '#ffd466') {
            this._queue.push({ title: String(title || 'Milestone!'), sub: String(sub || ''), icon, ink });
            if (!this._showing) this._next();
            return true;
        },

        _next() {
            if (!this._queue.length) {
                this._showing = false;
                return;
            }
            this._showing = true;
            const item = this._queue.shift();
            this.stats.shown++;

            document.getElementById('mt-toast-ribbon')?.remove();
            const el = document.createElement('aside');
            el.id = 'mt-toast-ribbon';
            el.className = 'mt-ribbon';
            el.setAttribute('role', 'status');
            el.setAttribute('aria-live', 'polite');
            el.style.setProperty('--mt-ink', item.ink);
            el.innerHTML = `<span class="mt-ico">${item.icon}</span><div class="mt-copy"><strong>${item.title}</strong>${item.sub ? `<small>${item.sub}</small>` : ''}</div>`;
            document.body.append(el);

            const dur = this._reduced() ? 900 : 2300;
            clearTimeout(this._timer);
            this._timer = setTimeout(() => {
                el.remove();
                this._next();
            }, dur);
        },

        clear() {
            this._queue = [];
            this._showing = false;
            clearTimeout(this._timer);
            document.getElementById('mt-toast-ribbon')?.remove();
        }
    };

    window.MilestoneToast = MilestoneToast;
})();
