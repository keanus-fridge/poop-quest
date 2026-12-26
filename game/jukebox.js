// ═══════════════════════════════════════════════════════════════════════
// POOP QUEST: SACRED FLUSH — VETERAN'S CUT (WAVE LXXVI — ACT VII)
// ROYAL CHAPEL FF9 JUKEBOX & ADAPTIVE SOUNDSCAPE MIXER ([J])
// Audition all 12 FF9 Medieval Lofi Themes & 8 Pantheon Summon Leitmotifs
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';

    const TRACKS = [
        { id: 'title',          icon: '🌹', name: 'Place of Porcelain',     sub: '3/4 D Dorian Waltz · Flute & Lute',   bpm: '78 BPM' },
        { id: 'house',          icon: '🏡', name: 'Village of the Hearth',  sub: 'Cozy Lofi Beats · Cmaj7 & Vinyl',     bpm: '82 BPM' },
        { id: 'map',            icon: '🗺️', name: 'Crossing Those Pipes',   sub: 'Nostalgic Overworld · Dorian Flute',  bpm: '86 BPM' },
        { id: 'smallIntestine', icon: '🏮', name: 'Tavern of the Gut',      sub: 'A Dorian Lute & Recorder Groove',     bpm: '88 BPM' },
        { id: 'largeIntestine', icon: '🕯️', name: 'Deep Cavern Vespers',    sub: 'Low Cello & Chapel Celesta',          bpm: '84 BPM' },
        { id: 'gurgleworks',    icon: '⚙️', name: 'Gurgleworks Clockwork',  sub: 'Steam-Pipe Rhythmic Lute',            bpm: '94 BPM' },
        { id: 'fight',          icon: '⚔️', name: 'Vamo’ Alla Plunger',    sub: 'Andalusian Flamenco Battle',          bpm: '116 BPM' },
        { id: 'dungeon',        icon: '🌑', name: 'Ninth Stall Nocturne',   sub: 'Shadow Minor Arpeggios',              bpm: '90 BPM' },
        { id: 'palace',         icon: '🎏', name: 'Koi Palace Sakura',      sub: 'Pentatonic Koto-Lute & Bell',         bpm: '84 BPM' },
        { id: 'baths',          icon: '♨️', name: 'Steam Court Pavilion',   sub: 'Warm Lydian Flute & Mist',            bpm: '80 BPM' },
        { id: 'boss',           icon: '👑', name: 'Sovereign’s Judgement',  sub: 'High-Stakes Phase II Orchestral',     bpm: '124 BPM' },
        { id: 'victory',        icon: '🏆', name: 'Sacred Flush Fanfare',   sub: 'Triumphant Medieval Resolution',      bpm: '96 BPM' }
    ];

    const MOTIFS = [
        { id: 'hex',      icon: '🔮', name: 'Hex' },
        { id: 'dragon',   icon: '🐉', name: 'Dragon' },
        { id: 'phoenix',  icon: '🔥', name: 'Phoenix' },
        { id: 'kraken',   icon: '🐙', name: 'Kraken' },
        { id: 'golem',    icon: '🪨', name: 'Golem' },
        { id: 'valkyrie', icon: '🪽', name: 'Valkyrie' },
        { id: 'seraph',   icon: '✨', name: 'Seraph' },
        { id: 'behemoth', icon: '🌋', name: 'Behemoth' }
    ];

    const Jukebox = {
        TRACKS,
        MOTIFS,
        pinnedTrack: null,
        lastMotif: null,
        _hooked: false,
        stats: { opens: 0, plays: 0, motifsPlayed: 0 },

        ensureHook() {
            if (this._hooked || typeof Soundscape === 'undefined' || typeof Soundscape.setMode !== 'function') return;
            this._hooked = true;
            const orig = Soundscape.setMode.bind(Soundscape);
            Soundscape.setMode = (mode, ...rest) => {
                if (this.pinnedTrack && mode !== this.pinnedTrack) return;
                return orig(mode, ...rest);
            };
        },

        playTrack(id) {
            if (!TRACKS.some(t => t.id === id)) return false;
            this.ensureHook();
            const wasPinned = this.pinnedTrack;
            this.pinnedTrack = null;
            if (typeof Soundscape !== 'undefined') {
                Soundscape.setMusicEnabled?.(true);
                Soundscape.setMode?.(id);
            }
            if (wasPinned) this.pinnedTrack = id;
            this.stats.plays++;
            if (document.querySelector('#game-popover .jb-modal')) this.openModal();
            return true;
        },

        togglePin(id) {
            this.ensureHook();
            this.pinnedTrack = this.pinnedTrack === id ? null : id;
            if (this.pinnedTrack) {
                const target = this.pinnedTrack;
                this.pinnedTrack = null;
                Soundscape?.setMode?.(target);
                this.pinnedTrack = target;
            }
            SFX.play?.('click');
            if (document.querySelector('#game-popover .jb-modal')) this.openModal();
            return this.pinnedTrack;
        },

        toggleIntensity() {
            if (typeof Soundscape === 'undefined') return 0;
            const next = Soundscape.intensity ? 0 : 1;
            Soundscape.setIntensity?.(next);
            SFX.play?.('click');
            if (document.querySelector('#game-popover .jb-modal')) this.openModal();
            return next;
        },

        toggleMusic() {
            if (typeof Soundscape === 'undefined') return false;
            const next = !Soundscape.musicEnabled;
            Soundscape.setMusicEnabled?.(next);
            if (typeof G !== 'undefined' && G.updateSetting) G.updateSetting('music', next);
            if (document.querySelector('#game-popover .jb-modal')) this.openModal();
            return next;
        },

        auditionMotif(id) {
            if (!MOTIFS.some(m => m.id === id)) return false;
            this.lastMotif = id;
            this.stats.motifsPlayed++;
            Soundscape?.playSummonMotif?.(id);
            if (document.querySelector('#game-popover .jb-modal')) this.openModal();
            return true;
        },

        openModal() {
            if (typeof G === 'undefined' || typeof G.popShow !== 'function') return false;
            this.ensureHook();
            this.stats.opens++;
            const cur = (typeof Soundscape !== 'undefined' ? (Soundscape.targetMode || Soundscape.mode) : 'title') || 'title';
            const musicOn = typeof Soundscape === 'undefined' || Soundscape.musicEnabled !== false;
            const intense = !!(typeof Soundscape !== 'undefined' && Soundscape.intensity);
            const curMeta = TRACKS.find(t => t.id === cur) || TRACKS[0];

            const eqBars = Array.from({ length: 16 }, (_, i) => {
                const h = musicOn ? (24 + ((i * 37 + this.stats.plays * 13) % 72)) : 10;
                return `<i style="height:${h}%;animation-delay:${(i * 0.06).toFixed(2)}s"></i>`;
            }).join('');

            const trackCards = TRACKS.map(t => {
                const isCur = t.id === cur;
                const isPin = this.pinnedTrack === t.id;
                return `<div class="jb-track${isCur ? ' is-cur' : ''}">` +
                    `<button type="button" class="jb-tplay" onclick="Jukebox.playTrack('${t.id}')">` +
                    `<span class="jb-tico">${t.icon}</span>` +
                    `<span class="jb-tcopy"><strong>${t.name}</strong><small>${t.sub} · ${t.bpm}</small></span>` +
                    `</button>` +
                    `<button type="button" class="jb-pin${isPin ? ' is-on' : ''}" onclick="Jukebox.togglePin('${t.id}')" title="Pin track across screens">${isPin ? '📌' : '📍'}</button>` +
                    `</div>`;
            }).join('');

            const motifBtns = MOTIFS.map(m =>
                `<button type="button" class="jb-motif${this.lastMotif === m.id ? ' is-last' : ''}" onclick="Jukebox.auditionMotif('${m.id}')">${m.icon} ${m.name}</button>`
            ).join('');

            G.popShow('🎵 Royal Chapel FF9 Jukebox & Soundscape Mixer',
                `<section class="jb-modal">` +
                `<div class="jb-now">` +
                `<div class="jb-now-info"><span>NOW PLAYING${this.pinnedTrack ? ' · 📌 PINNED' : ''}</span><strong>${curMeta.icon} ${curMeta.name}</strong><small>${curMeta.sub}</small></div>` +
                `<div class="jb-eq${musicOn ? ' is-live' : ''}">${eqBars}</div>` +
                `<div class="jb-ctrl">` +
                `<button type="button" class="jb-cbtn${musicOn ? ' is-on' : ''}" onclick="Jukebox.toggleMusic()">${musicOn ? '🔊 BGM ON' : '🔇 MUTED'}</button>` +
                `<button type="button" class="jb-cbtn${intense ? ' is-hot' : ''}" onclick="Jukebox.toggleIntensity()">${intense ? '🔥 Phase II Swell' : '🎻 Calm Mix'}</button>` +
                `</div></div>` +
                `<div class="jb-tracks">${trackCards}</div>` +
                `<div class="jb-motif-box"><h4>✨ Audition 8 Pantheon Summon Leitmotifs</h4><div class="jb-motifs">${motifBtns}</div></div>` +
                `</section>`, null, 'Close Jukebox');
            SFX.play?.('click');
            return true;
        }
    };

    window.Jukebox = Jukebox;
})();
