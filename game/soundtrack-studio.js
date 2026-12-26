// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE CXXV — ACT XIX)
// FF9 MEDIEVAL LOFI STEM MIXER & DYNAMIC COMBAT TENSION PREVIEWER
// Audition All 4 Adaptive Tension Layers, 12 Themes & 8 Summon Leitmotifs!
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const LAYERS = [
        { id: 'calm',   icon: '🕯️', name: 'Chapel Exploration', desc: 'Nylon lute, wooden Celtic flute, warm tape warmth & gentle vinyl crackle', mode: 'house', intensity: 0 },
        { id: 'combo',  icon: '🪕', name: 'Combo Harp Surge',   desc: 'Sparkling arpeggiated harp layer ignites as your Setup → Finisher chain builds', mode: 'fight', intensity: 1 },
        { id: 'lowhp',  icon: '🎻', name: 'Low-HP Cello Drama', desc: 'Urgent bowed cello ostinato triggers when Hero or Squad enters critical HP', mode: 'dungeon', intensity: 2 },
        { id: 'phase2', icon: '🎺', name: 'Boss Phase II Brass', desc: 'Full Final Fantasy IX orchestral brass swell & high-tempo battle percussion', mode: 'boss', intensity: 3 }
    ];

    function esc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const SoundtrackStudio = {
        LAYERS,
        stats: { opens: 0, auditions: 0 },
        activeLayer: 'phase2',
        lastMotif: 'seraph',

        previewLayer(id) {
            const lyr = LAYERS.find(x => x.id === id);
            if (!lyr) return false;
            this.activeLayer = lyr.id;
            this.stats.auditions++;
            try {
                if (typeof Soundscape !== 'undefined') {
                    Soundscape.setMusicEnabled?.(true);
                    Soundscape.setMode?.(lyr.mode);
                    if (typeof Soundscape.setBattleIntensity === 'function') {
                        Soundscape.setBattleIntensity({
                            combo: lyr.intensity >= 1 ? 3 : 0,
                            lowHp: lyr.intensity === 2,
                            phase2: lyr.intensity >= 3
                        });
                    }
                }
            } catch (_) {}
            this.openModal();
            return true;
        },

        playMotif(id) {
            this.lastMotif = id;
            this.stats.auditions++;
            try {
                if (typeof Jukebox !== 'undefined' && typeof Jukebox.playMotif === 'function') {
                    Jukebox.playMotif(id);
                } else if (typeof Soundscape !== 'undefined' && typeof Soundscape.playSummonMotif === 'function') {
                    Soundscape.playSummonMotif(id);
                }
            } catch (_) {}
            this.openModal();
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.stats.opens++;
            const tracks = (typeof Jukebox !== 'undefined' && Array.isArray(Jukebox.TRACKS)) ? Jukebox.TRACKS : [];
            const motifs = (typeof Jukebox !== 'undefined' && Array.isArray(Jukebox.MOTIFS)) ? Jukebox.MOTIFS : [];

            const layerHtml = LAYERS.map(l =>
                `<button type="button" class="sts-layer${this.activeLayer === l.id ? ' on' : ''}" onclick="SoundtrackStudio.previewLayer('${l.id}')">` +
                `<div class="sts-lhead"><span>${l.icon} <strong>${esc(l.name)}</strong></span><small>${this.activeLayer === l.id ? '● ACTIVE' : 'Preview'}</small></div>` +
                `<p>${esc(l.desc)}</p></button>`
            ).join('');

            const motifHtml = motifs.map(m =>
                `<button type="button" class="sts-motif${this.lastMotif === m.id ? ' on' : ''}" onclick="SoundtrackStudio.playMotif('${esc(m.id)}')">` +
                `<span>${m.icon}</span><b>${esc(m.name)}</b></button>`
            ).join('');

            const trackHtml = tracks.slice(0, 6).map(t =>
                `<div class="sts-tr"><span>${t.icon} <b>${esc(t.name)}</b></span><small>${esc(t.bpm)} · ${esc(t.sub)}</small></div>`
            ).join('');

            const html = `<div class="sts-shell">` +
                `<div class="sts-top"><h4>🎚️ 4-Layer Adaptive FF9 Combat Stem Previewer</h4><button type="button" class="sts-juke" onclick="Jukebox?.openModal?.()">🎵 Open Full 12-Track Jukebox [J]</button></div>` +
                `<div class="sts-layers">${layerHtml}</div>` +
                `<div class="sts-box"><h4>✨ 8 Pantheon Summon Leitmotifs (Instant Audition)</h4><div class="sts-motifs">${motifHtml}</div></div>` +
                `<div class="sts-box"><h4>🎼 Signature Chapel & Battle Arrangements (${tracks.length} Total)</h4><div class="sts-tracks">${trackHtml}</div></div>` +
                `</div>`;

            G.popShow('🎼 FF9 Medieval Lofi Stem Mixer & Dynamic Tension Studio', html, null, 'Close Audio Studio');
            return true;
        }
    };

    window.SoundtrackStudio = SoundtrackStudio;
})();
