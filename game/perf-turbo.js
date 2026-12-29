/* Grand Overhaul Phase 43 — GPU Hardware Acceleration Detector & 60/144fps Turbo Manager */
(() => {
    'use strict';

    const SOFT_GPU_RE = /swiftshader|llvmpipe|softpipe|basic render|microsoft basic|software|warp|subzero/i;

    const PerfTurbo = {
        _mode: 'auto',
        _gpu: null,
        _keyBound: false,
        stats: { detections: 0, switches: 0 },

        detectGpu() {
            if (this._gpu) return this._gpu;
            this.stats.detections++;
            let renderer = 'Software Renderer (Hardware Acceleration OFF)';
            let hardwareAccelerated = false;
            try {
                const cv = document.createElement('canvas');
                cv.width = 2;
                cv.height = 2;
                const gl = cv.getContext('webgl', { failIfMajorPerformanceCaveat: false })
                    || cv.getContext('experimental-webgl', { failIfMajorPerformanceCaveat: false });
                if (gl) {
                    const ext = gl.getExtension('WEBGL_debug_renderer_info');
                    const raw = ext
                        ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)
                        : gl.getParameter(gl.RENDERER);
                    renderer = String(raw || 'WebGL GPU');
                    hardwareAccelerated = !!renderer && !SOFT_GPU_RE.test(renderer);
                    try { gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch (_) {}
                }
            } catch (_) {
                hardwareAccelerated = false;
            }
            this._gpu = { hardwareAccelerated, renderer };
            return this._gpu;
        },

        isTurboActive() {
            const cl = document.documentElement.classList;
            return cl.contains('pq-soft-gpu') || cl.contains('pq-turbo-ultra');
        },

        applyMode(mode = 'auto') {
            const next = (mode === 'ultra' || mode === 'cinema') ? mode : 'auto';
            this._mode = next;
            this.stats.switches++;
            const gpu = this.detectGpu();
            const cl = document.documentElement.classList;
            cl.remove('pq-soft-gpu', 'pq-turbo-ultra', 'pq-cinema-force');
            if (next === 'ultra') {
                cl.add('pq-turbo-ultra');
            } else if (next === 'cinema') {
                cl.add('pq-cinema-force');
            } else if (!gpu.hardwareAccelerated) {
                cl.add('pq-soft-gpu');
            }
            const turbo = this.isTurboActive();
            if (!turbo) {
                try { window.ArenaAtmosphere?.ensureLayer?.(); } catch (_) {}
                try { window.BattlefieldWeather3D?.ensureLayer?.(); } catch (_) {}
                try { window.TitleCorridorCinema?.ensureCorridorLayer?.(); } catch (_) {}
                try { window.CorridorOverhaul?.ensureAtmoCanvas?.(); } catch (_) {}
            }
            return this.summary();
        },

        bindHotkey() {
            if (this._keyBound) return;
            this._keyBound = true;
            document.addEventListener('keydown', (e) => {
                if (e.key !== 'p' && e.key !== 'P') return;
                if (e.ctrlKey || e.metaKey || e.altKey) return;
                const tag = (e.target?.tagName || '').toLowerCase();
                if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
                if (document.getElementById('game-popover')?.matches?.(':popover-open')) return;
                window.PerfGuard?.openModal?.();
            });
        },

        summary() {
            const gpu = this.detectGpu();
            return {
                mode: this._mode,
                hardwareAccelerated: gpu.hardwareAccelerated,
                renderer: gpu.renderer,
                turboActive: this.isTurboActive(),
                stats: { ...this.stats }
            };
        }
    };

    window.PerfTurbo = PerfTurbo;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => { PerfTurbo.applyMode('auto'); PerfTurbo.bindHotkey(); }, { once: true });
    } else {
        PerfTurbo.applyMode('auto');
        PerfTurbo.bindHotkey();
    }
})();
