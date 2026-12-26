// Sacred Flush Studio Audio Engine — Final Fantasy IX Inspired Medieval Lofi Soundtrack & Themed Card SFX.
// Zero harsh square/chiptune buzz: warm nylon-string lute strums & fingerpicking, expressive Celtic wooden flute
// with vibrato, music-box celesta, bowed cello bass, cozy dusty vinyl crackle, tape warmth filter, and studio hall reverb.
const Soundscape = {
    installed: false,
    sfx: null,
    ctx: null,
    masterGain: null,
    tiltFilter: null,
    compressor: null,
    sfxBus: null,
    bgmGain: null,
    bgmMix: null,
    bgmTapeLP: null,
    bgmWarmShelf: null,
    reverbNode: null,
    reverbSendSfx: null,
    reverbSendBgm: null,
    delayNode: null,
    delayFeedback: null,
    delaySendBgm: null,
    vinylSource: null,
    vinylGain: null,
    noiseBuffer: null,
    pinkBuffer: null,
    vinylBuffer: null,
    musicEnabled: true,
    sfxEnabled: true,
    intensity: 0,
    mode: 'title',
    targetMode: 'title',
    step: 0,
    nextNoteTime: 0,
    lookaheadTimer: null,
    stats: { notesPlayed: 0, sfxPlayed: 0, transitions: 0 },
    adaptive: { comboHarp: false, lowHpCello: false, phase2Brass: false, lastMotif: null, motifCount: 0 },

    // Wave XLVIII: 8 Bespoke FF9 Summon Leitmotifs (MIDI intervals relative to D4=62)
    SUMMON_MOTIFS: {
        hex:      [0, 3, 7, 10, 14],
        dragon:   [0, 5, 7, 12, 17],
        phoenix:  [4, 7, 11, 14, 19],
        kraken:   [0, 1, 6, 7, 12],
        golem:    [-5, 0, 7, 12, 7],
        valkyrie: [0, 4, 7, 11, 16, 19],
        seraph:   [7, 11, 14, 19, 23, 26],
        behemoth: [-7, -5, 0, 3, 6, 12]
    },

    syncAdaptiveStems(state = (typeof S !== 'undefined' ? S : null)) {
        const inFight = !!(state && state.screen === 'fight' && !state._finished);
        const comboHarp = inFight && typeof ComboEngine !== 'undefined' && !!ComboEngine.armed();
        const lowHpCello = inFight && !!state.hero && state.hero.maxHp > 0 && (state.hero.hp / state.hero.maxHp) <= 0.4;
        const phase2Brass = inFight && !!(state.enemy?.phaseTwo || (state.enemy?._catacombPhase || 1) >= 2 || this.intensity > 0);
        this.adaptive.comboHarp = comboHarp;
        this.adaptive.lowHpCello = lowHpCello;
        this.adaptive.phase2Brass = phase2Brass;
        return this.adaptive;
    },

    adaptiveState() {
        this.syncAdaptiveStems();
        return { ...this.adaptive };
    },

    playSummonMotif(kind = 'hex') {
        const seq = this.SUMMON_MOTIFS[kind] || this.SUMMON_MOTIFS.hex;
        this.adaptive.lastMotif = kind;
        this.adaptive.motifCount++;
        if (!this.ctx || this.ctx.state !== 'running' || !this.musicEnabled) return true;
        const base = 62;
        const now = this.ctx.currentTime + 0.02;
        seq.forEach((semi, idx) => {
            this.playMusicBox(base + semi, now + idx * 0.075, 0.45, 0.055);
            this.playLute(base + semi - 12, now + idx * 0.075, 0.38, 0.04);
        });
        return true;
    },

    midiToHz(midi) {
        return 440 * Math.pow(2, (midi - 69) / 12);
    },

    // ── FF9-INSPIRED MEDIEVAL LOFI THEMES ─────────────────────────────────────
    // stepsPerBar: 12 for 3/4 medieval waltz (Village of Dali / Rose of May / Treno),
    //              16 for 4/4 cozy lofi & Andalusian flamenco battle (Vamo' Alla Flamenco).
    // Melodies are lyrical and spacious (lots of breathing room, held notes, modal beauty).
    themes: {
        title: {
            // "Place I'll Return to Someday / Rose of May" — dreamy 3/4 D Dorian medieval waltz
            tempo: 78, stepsPerBar: 12, swing: 0.04,
            roots: [50, 48, 46, 45], // Dm - C - Bb - A
            chords: [[0, 7, 12, 15], [0, 7, 12, 16], [0, 7, 12, 16], [0, 7, 12, 16]],
            leadInst: 'flute', leadVol: 0.095, luteVol: 0.068, padVol: 0.046, bassVol: 0.088,
            drumKit: 'waltzSparse',
            melodyA: [12, null, null, null, 14, null, 15, null, null, 19, null, null],
            melodyB: [21, null, null, 19, null, 17, 15, null, null, 14, null, null],
            luteArp: [0, null, 7, null, 12, null, 15, null, 12, null, 7, null],
            bell:    [null, null, null, null, null, null, 24, null, null, null, null, null],
            bass:    [0, null, null, null, null, null, null, null, 7, null, null, null],
        },
        house: {
            // "Village of Dali" meets cozy lofi beats — warm Cmaj7 / Am9 / Fmaj7 / G6
            tempo: 82, stepsPerBar: 16, swing: 0.16,
            roots: [60, 57, 53, 55],
            chords: [[0, 4, 7, 11], [0, 3, 7, 10], [0, 4, 7, 11], [0, 4, 7, 9]],
            leadInst: 'flute', leadVol: 0.086, luteVol: 0.072, padVol: 0.042, bassVol: 0.09,
            drumKit: 'lofiCozy',
            melodyA: [16, null, null, null, 19, null, 21, null, 19, null, null, 16, 14, null, null, null],
            melodyB: [19, null, null, 21, 24, null, null, 23, 21, null, 19, null, 16, null, null, null],
            luteArp: [0, null, 7, null, 11, null, 7, null, 4, null, 11, null, 7, null, 12, null],
            bell:    [null, null, null, null, null, null, null, null, 24, null, null, null, null, null, 19, null],
            bass:    [0, null, null, null, null, null, 7, null, 0, null, null, null, 5, null, 7, null],
            strum:   [0, 8],
        },
        map: {
            // "Crossing Those Hills" medieval lofi — nostalgic D Dorian overworld journey
            tempo: 86, stepsPerBar: 16, swing: 0.12,
            roots: [50, 53, 48, 55], // Dm - F - C - G
            chords: [[0, 3, 7, 10], [0, 4, 7, 11], [0, 4, 7, 11], [0, 4, 7, 10]],
            leadInst: 'flute', leadVol: 0.09, luteVol: 0.074, padVol: 0.044, bassVol: 0.09,
            drumKit: 'lofiJourney',
            melodyA: [12, null, null, 14, 15, null, null, 19, 17, null, 15, null, 14, null, null, null],
            melodyB: [19, null, null, 21, 24, null, 22, 19, 17, null, 15, 14, 12, null, null, null],
            luteArp: [0, null, 7, 12, null, 15, 12, null, 0, null, 7, 12, 14, null, 12, 7],
            bell:    [null, null, null, null, 24, null, null, null, null, null, null, null, 19, null, null, null],
            bass:    [0, null, null, null, 7, null, null, null, 0, null, null, 5, 7, null, null, null],
            strum:   [0],
        },
        smallIntestine: {
            // Cozy medieval tavern corridor — warm A Dorian lute & recorder lofi
            tempo: 88, stepsPerBar: 16, swing: 0.14,
            roots: [45, 48, 50, 43], // Am - C - D - G
            chords: [[0, 3, 7, 10], [0, 4, 7, 11], [0, 4, 7, 10], [0, 4, 7, 10]],
            leadInst: 'flute', leadVol: 0.086, luteVol: 0.074, padVol: 0.04, bassVol: 0.09,
            drumKit: 'lofiCozy',
            melodyA: [12, null, 14, null, 15, null, 19, null, 17, null, 15, null, 14, null, null, null],
            melodyB: [15, null, 19, null, 21, null, 19, 17, 15, null, 14, null, 12, null, null, null],
            luteArp: [0, null, 7, null, 12, null, 15, null, 7, null, 12, null, 14, null, 7, null],
            bass:    [0, null, null, null, 7, null, null, 5, 0, null, null, null, 5, null, 7, null],
            strum:   [0, 8],
        },
        largeIntestine: {
            // Cavernous subterranean aqueduct — echoing harp-lute, flute & crystal water chimes
            tempo: 84, stepsPerBar: 16, swing: 0.08,
            roots: [47, 50, 45, 52], // Bm - D - A - Em
            chords: [[0, 3, 7, 10], [0, 4, 7, 11], [0, 4, 7, 10], [0, 3, 7, 10]],
            leadInst: 'flute', leadVol: 0.088, luteVol: 0.072, padVol: 0.048, bassVol: 0.088,
            drumKit: 'lofiJourney', accent: 'water',
            melodyA: [12, null, null, 15, 19, null, null, 17, 15, null, null, 14, 12, null, null, null],
            melodyB: [19, null, null, 22, 24, null, 22, 19, 17, null, 15, null, 14, null, null, null],
            luteArp: [0, null, 7, 12, 15, null, 12, 7, 0, null, 7, 12, 19, null, 15, 12],
            bell:    [null, null, null, null, null, null, 24, null, null, null, null, null, null, null, 22, null],
            bass:    [0, null, null, null, 7, null, null, null, 0, null, null, 3, 7, null, null, null],
            strum:   [0],
        },
        gurgleworks: {
            // Lindblum steampunk workshop lofi — rhythmic C Dorian lute & warm bodhrán groove
            tempo: 96, stepsPerBar: 16, swing: 0.12,
            roots: [48, 51, 53, 43], // Cm - Eb - F - G
            chords: [[0, 3, 7, 10], [0, 4, 7, 10], [0, 4, 7, 10], [0, 4, 7, 10]],
            leadInst: 'luteLead', leadVol: 0.092, luteVol: 0.072, padVol: 0.04, bassVol: 0.095,
            drumKit: 'lofiBattle', accent: 'valve',
            melodyA: [12, null, 15, 17, 19, null, null, 17, 15, null, 14, 15, 12, null, null, null],
            melodyB: [19, null, 22, null, 24, null, 22, 19, 17, null, 15, 14, 15, null, 12, null],
            luteArp: [0, null, 7, 12, null, 15, 12, 7, 0, null, 7, 12, 10, null, 7, null],
            bass:    [0, null, null, 0, 7, null, 5, null, 0, null, 3, null, 7, null, 5, null],
            strum:   [0, 6, 12],
        },
        fight: {
            // "Vamo' Alla Flamenco" × FF9 Battle Lofi — Andalusian Em - D - C - B7 lute & flute!
            tempo: 108, stepsPerBar: 16, swing: 0.1,
            roots: [52, 50, 48, 47], // Em - D - C - B7
            chords: [[0, 3, 7, 12], [0, 4, 7, 12], [0, 4, 7, 11], [0, 4, 7, 10]],
            leadInst: 'flute', leadVol: 0.096, luteVol: 0.082, padVol: 0.042, bassVol: 0.098,
            drumKit: 'lofiBattle',
            melodyA: [12, null, 15, 17, 19, null, null, 17, 15, 17, 19, null, 24, null, 22, 19],
            melodyB: [24, null, 22, 19, 17, null, 19, 22, 19, null, 17, 15, 14, null, 12, null],
            luteArp: [0, 7, 12, 15, null, 12, 7, 12, 0, 7, 12, 15, 19, null, 15, 12],
            bass:    [0, null, null, 0, 7, null, 5, null, 0, null, 7, null, 5, null, 7, null],
            strum:   [0, 6, 10],
        },
        dungeon: {
            tempo: 104, stepsPerBar: 16, swing: 0.1,
            roots: [50, 48, 46, 45], // Dm - C - Bb - A7 (classic medieval adventure battle lofi)
            chords: [[0, 3, 7, 10], [0, 4, 7, 11], [0, 4, 7, 11], [0, 4, 7, 10]],
            leadInst: 'flute', leadVol: 0.094, luteVol: 0.08, padVol: 0.042, bassVol: 0.096,
            drumKit: 'lofiBattle',
            melodyA: [12, null, 14, 15, 19, null, null, 17, 15, null, 14, 15, 12, null, null, null],
            melodyB: [19, null, 21, 24, 22, null, 19, 17, 15, null, 17, 15, 14, null, 12, null],
            luteArp: [0, null, 7, 12, 15, null, 12, 7, 0, null, 7, 12, 15, null, 12, 7],
            bass:    [0, null, null, 0, 7, null, null, 5, 0, null, 5, null, 7, null, 5, null],
            strum:   [0, 6, 12],
        },
        palace: {
            // Koi Palace — Eastern-Medieval Pentatonic Lofi (koto-lute, warm bamboo flute, soft taiko)
            tempo: 94, stepsPerBar: 16, swing: 0.08,
            roots: [50, 50, 48, 45], // D Yo pentatonic
            chords: [[0, 7, 12, 14], [0, 5, 7, 12], [0, 7, 12, 14], [0, 5, 7, 12]],
            leadInst: 'flute', leadVol: 0.098, luteVol: 0.082, padVol: 0.044, bassVol: 0.095,
            drumKit: 'taikoLofi', accent: 'koto',
            melodyA: [12, null, null, 14, 17, null, 19, null, 17, null, 14, null, 12, null, null, null],
            melodyB: [19, null, null, 21, 24, null, 21, 19, 17, null, 14, 17, 12, null, null, null],
            luteArp: [0, null, 7, 12, 14, null, 19, 14, 0, null, 5, 12, 17, null, 12, 7],
            bell:    [null, null, null, null, null, null, null, null, 24, null, null, null, null, null, 19, null],
            bass:    [0, null, null, null, 7, null, null, null, 0, null, null, 5, 7, null, null, null],
            strum:   [0, 8],
        },
        baths: {
            // "Treno / Sleepless City" — playful 3/4 baroque tavern-lofi waltz in G!
            tempo: 92, stepsPerBar: 12, swing: 0.08,
            roots: [55, 52, 48, 50], // G - Em - C - D7
            chords: [[0, 4, 7, 11], [0, 3, 7, 10], [0, 4, 7, 11], [0, 4, 7, 10]],
            leadInst: 'luteLead', leadVol: 0.092, luteVol: 0.072, padVol: 0.042, bassVol: 0.088,
            drumKit: 'waltzLofi', accent: 'water',
            melodyA: [12, null, 16, 19, null, null, 23, null, 19, 16, null, null],
            melodyB: [24, null, 21, 19, null, 16, 14, null, 16, 19, null, null],
            luteArp: [0, null, 4, 7, null, 12, 7, null, 4, 7, null, 11],
            bell:    [null, null, null, 24, null, null, null, null, null, 19, null, null],
            bass:    [0, null, null, null, 7, null, null, null, 4, null, null, null],
            strum:   [0],
        },
        boss: {
            // "Hunter's Chance / Dark Messenger" medieval lofi boss — C Harmonic Minor / Phrygian!
            tempo: 118, stepsPerBar: 16, swing: 0.06,
            roots: [48, 49, 46, 43], // Cm - Db - Bb - G7
            chords: [[0, 3, 7, 12], [0, 4, 7, 11], [0, 4, 7, 10], [0, 4, 7, 10]],
            leadInst: 'flute', leadVol: 0.102, luteVol: 0.086, padVol: 0.052, bassVol: 0.106,
            drumKit: 'bossLofi',
            melodyA: [12, null, 15, 19, 20, null, 19, 15, 13, null, 15, 19, 24, null, 23, null],
            melodyB: [24, null, 23, 24, 27, null, 25, 24, 20, null, 19, 15, 13, 15, 12, null],
            luteArp: [0, 7, 12, 15, 19, 15, 12, 7, 0, 7, 12, 15, 20, 15, 12, 7],
            bass:    [0, null, 0, null, 7, null, 8, 7, 0, null, 0, null, 10, 8, 7, null],
            strum:   [0, 6, 10, 14],
        },
        victory: {
            // Cozy FF9 Medieval Tavern Victory Fanfare — D Major
            tempo: 94, stepsPerBar: 16, swing: 0.12,
            roots: [50, 55, 57, 50], // D - G - A - D
            chords: [[0, 4, 7, 11], [0, 4, 7, 11], [0, 4, 7, 10], [0, 4, 7, 12]],
            leadInst: 'flute', leadVol: 0.092, luteVol: 0.078, padVol: 0.048, bassVol: 0.088,
            drumKit: 'lofiCozy',
            melodyA: [12, null, 16, null, 19, null, 24, null, 21, null, 19, null, 16, null, null, null],
            melodyB: [24, null, null, 26, 24, null, 21, 19, 16, null, 19, 21, 24, null, null, null],
            luteArp: [0, null, 4, 7, 12, null, 16, 12, 0, null, 4, 7, 12, null, 16, null],
            bell:    [24, null, null, null, null, null, null, null, 28, null, null, null, 24, null, null, null],
            bass:    [0, null, null, null, 7, null, null, null, 0, null, null, 4, 7, null, null, null],
            strum:   [0, 8],
        }
    },

    buildBuffers(ctx) {
        const sr = ctx.sampleRate;
        this.noiseBuffer = ctx.createBuffer(1, Math.ceil(sr * 1.2), sr);
        const w = this.noiseBuffer.getChannelData(0);
        for (let i = 0; i < w.length; i++) w[i] = Math.random() * 2 - 1;

        this.pinkBuffer = ctx.createBuffer(1, Math.ceil(sr * 1.2), sr);
        const p = this.pinkBuffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < p.length; i++) {
            const white = Math.random() * 2 - 1;
            b0 = 0.997 * b0 + white * 0.029;
            b1 = 0.985 * b1 + white * 0.032;
            b2 = 0.950 * b2 + white * 0.048;
            p[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.08) * 2.1));
        }

        // Cozy 4-second looping dusty vinyl crackle bed (warm subtle tape air + rare soft dust pops)
        const vLen = Math.ceil(sr * 4.0);
        this.vinylBuffer = ctx.createBuffer(2, vLen, sr);
        for (let ch = 0; ch < 2; ch++) {
            const vd = this.vinylBuffer.getChannelData(ch);
            let lp = 0;
            for (let i = 0; i < vLen; i++) {
                let sample = (Math.random() * 2 - 1) * 0.028;
                if (Math.random() < 0.00055) sample += (Math.random() - 0.5) * 0.55; // soft vinyl dust tick
                lp = lp * 0.78 + sample * 0.22;
                vd[i] = lp;
            }
        }

        // Lush 1.8s medieval stone-chapel stereo hall impulse response
        const irLen = Math.ceil(sr * 1.8);
        const ir = ctx.createBuffer(2, irLen, sr);
        for (let ch = 0; ch < 2; ch++) {
            const data = ir.getChannelData(ch);
            let lp = 0;
            for (let i = 0; i < irLen; i++) {
                const t = i / irLen;
                const env = Math.pow(1 - t, 2.5) * (i < sr * 0.02 ? i / (sr * 0.02) : 1);
                const raw = (Math.random() * 2 - 1) * env;
                lp = lp * (0.68 + t * 0.26) + raw * (0.32 - t * 0.26);
                data[i] = lp * 0.72;
            }
        }
        return ir;
    },

    initGraph(sfxObj) {
        if (this.ctx) {
            if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
            return true;
        }
        try {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return false;
            const ctx = new AC();
            this.ctx = ctx;

            // Master studio chain: masterGain -> warm high-shelf -> smooth compressor -> destination
            const master = ctx.createGain();
            master.gain.value = sfxObj.masterVol;

            const tilt = ctx.createBiquadFilter();
            tilt.type = 'highshelf';
            tilt.frequency.value = 6500;
            tilt.gain.value = -3.2;

            const comp = ctx.createDynamicsCompressor();
            comp.threshold.value = -15;
            comp.knee.value = 20;
            comp.ratio.value = 3.5;
            comp.attack.value = 0.006;
            comp.release.value = 0.16;

            master.connect(tilt);
            tilt.connect(comp);
            comp.connect(ctx.destination);

            // Medieval chapel stereo reverb bus
            const ir = this.buildBuffers(ctx);
            const reverb = ctx.createConvolver();
            reverb.buffer = ir;
            const reverbOut = ctx.createGain();
            reverbOut.gain.value = 0.92;
            reverb.connect(reverbOut);
            reverbOut.connect(master);

            // Warm tape echo send for dreamy FF9 flute & lute tails
            const delay = ctx.createDelay(0.8);
            delay.delayTime.value = 0.34;
            const delayFilter = ctx.createBiquadFilter();
            delayFilter.type = 'lowpass';
            delayFilter.frequency.value = 1650;
            const delayFb = ctx.createGain();
            delayFb.gain.value = 0.28;
            const delayOut = ctx.createGain();
            delayOut.gain.value = 0.18;
            delay.connect(delayFilter);
            delayFilter.connect(delayFb);
            delayFb.connect(delay);
            delayFilter.connect(delayOut);
            delayOut.connect(master);

            // SFX bus -> dry + subtle chapel reverb
            const sfxBus = ctx.createGain();
            sfxBus.gain.value = this.sfxEnabled ? 1 : 0;
            const sfxRev = ctx.createGain();
            sfxRev.gain.value = 0.18;
            sfxBus.connect(master);
            sfxBus.connect(sfxRev);
            sfxRev.connect(reverb);

            // Music bus: bgmGain (Director.music ducking) -> warm analog lofi tape lowpass + cozy warmth -> bgmMix
            const bgmGain = ctx.createGain();
            bgmGain.gain.value = 0.46;

            const bgmWarm = ctx.createBiquadFilter();
            bgmWarm.type = 'lowshelf';
            bgmWarm.frequency.value = 250;
            bgmWarm.gain.value = 2.4;

            const bgmTapeLP = ctx.createBiquadFilter();
            bgmTapeLP.type = 'lowpass';
            bgmTapeLP.frequency.value = 4100; // silky lofi tape roll-off!
            bgmTapeLP.Q.value = 0.55;

            const bgmMix = ctx.createGain();
            bgmMix.gain.value = this.musicEnabled ? 1 : 0;
            const bgmRev = ctx.createGain();
            bgmRev.gain.value = 0.34; // lush medieval stone hall!
            const bgmDel = ctx.createGain();
            bgmDel.gain.value = 0.15;

            bgmGain.connect(bgmWarm);
            bgmWarm.connect(bgmTapeLP);
            bgmTapeLP.connect(bgmMix);
            bgmMix.connect(master);
            bgmMix.connect(bgmRev);
            bgmRev.connect(reverb);
            bgmMix.connect(bgmDel);
            bgmDel.connect(delay);

            // Gentle looping cozy vinyl dust crackle routed into bgmMix
            const vinyl = ctx.createBufferSource();
            vinyl.buffer = this.vinylBuffer;
            vinyl.loop = true;
            const vinylGain = ctx.createGain();
            vinylGain.gain.value = 0.055;
            vinyl.connect(vinylGain);
            vinylGain.connect(bgmMix);
            vinyl.start();

            this.masterGain = master;
            this.tiltFilter = tilt;
            this.compressor = comp;
            this.reverbNode = reverb;
            this.reverbSendSfx = sfxRev;
            this.reverbSendBgm = bgmRev;
            this.delayNode = delay;
            this.delayFeedback = delayFb;
            this.delaySendBgm = bgmDel;
            this.sfxBus = sfxBus;
            this.bgmGain = bgmGain;
            this.bgmWarmShelf = bgmWarm;
            this.bgmTapeLP = bgmTapeLP;
            this.bgmMix = bgmMix;
            this.vinylSource = vinyl;
            this.vinylGain = vinylGain;

            sfxObj.ctx = ctx;
            sfxObj.masterGain = master;
            sfxObj.bgmGain = bgmGain;
            sfxObj.noiseBuffer = this.noiseBuffer;

            this.startSequencer();
            return true;
        } catch (e) {
            console.warn('Soundscape audio init failed:', e);
            return false;
        }
    },

    // ── WARM ACOUSTIC MEDIEVAL INSTRUMENTS ────────────────────────────────────
    // Nylon-string medieval lute / classical guitar pluck (zero square/saw harshness!)
    playLute(midi, when, dur, vol) {
        const ctx = this.ctx;
        if (!ctx || !this.bgmGain) return;
        const hz = this.midiToHz(midi);
        const o1 = ctx.createOscillator();
        const o2 = ctx.createOscillator();
        const o3 = ctx.createOscillator();
        o1.type = 'triangle';
        o2.type = 'sine';
        o3.type = 'sine';
        o1.frequency.setValueAtTime(hz, when);
        o2.frequency.setValueAtTime(hz * 2, when);
        o3.frequency.setValueAtTime(hz * 3, when);

        const g2 = ctx.createGain();
        g2.gain.setValueAtTime(0.32, when);
        g2.gain.exponentialRampToValueAtTime(0.001, when + Math.min(0.28, dur * 0.7));
        const g3 = ctx.createGain();
        g3.gain.setValueAtTime(0.11, when);
        g3.gain.exponentialRampToValueAtTime(0.001, when + 0.11);

        // Wooden soundboard resonance lowpass envelope
        const body = ctx.createBiquadFilter();
        body.type = 'lowpass';
        body.frequency.setValueAtTime(Math.min(3400, hz * 6.5), when);
        body.frequency.exponentialRampToValueAtTime(Math.max(380, hz * 1.65), when + Math.min(0.45, dur + 0.12));
        body.Q.value = 0.8;

        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, when);
        env.gain.linearRampToValueAtTime(vol, when + 0.006);
        env.gain.exponentialRampToValueAtTime(vol * 0.34, when + Math.min(0.24, dur * 0.5));
        env.gain.exponentialRampToValueAtTime(0.0001, when + dur + 0.38);

        o1.connect(body);
        o2.connect(g2); g2.connect(body);
        o3.connect(g3); g3.connect(body);
        body.connect(env);
        env.connect(this.bgmGain);
        o1.start(when); o2.start(when); o3.start(when);
        const stopAt = when + dur + 0.42;
        o1.stop(stopAt); o2.stop(stopAt); o3.stop(stopAt);

        // Subtle warm fingernail string-pluck chiff
        if (this.pinkBuffer) {
            const p = ctx.createBufferSource();
            p.buffer = this.pinkBuffer;
            const bp = ctx.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.setValueAtTime(Math.min(2800, hz * 4), when);
            bp.Q.value = 2.0;
            const pg = ctx.createGain();
            pg.gain.setValueAtTime(vol * 0.22, when);
            pg.gain.exponentialRampToValueAtTime(0.0001, when + 0.016);
            p.connect(bp); bp.connect(pg); pg.connect(this.bgmGain);
            p.start(when, Math.random() * 0.5, 0.024);
        }
        this.stats.notesPlayed++;
    },

    // Realistic medieval lute chord strum (notes rolled 19ms apart like a bard's fingers!)
    strumLute(notes, when, dur, vol) {
        if (!notes?.length) return;
        const per = vol / Math.sqrt(notes.length);
        notes.forEach((m, idx) => {
            this.playLute(m, when + idx * 0.019, dur, per * (0.9 + idx * 0.04));
        });
    },

    // Expressive Celtic wooden flute / recorder with singing vibrato & warm breath chiff!
    playWoodenFlute(midi, when, dur, vol) {
        const ctx = this.ctx;
        if (!ctx || !this.bgmGain) return;
        const hz = this.midiToHz(midi);

        const o1 = ctx.createOscillator();
        const o2 = ctx.createOscillator();
        o1.type = 'sine';
        o2.type = 'triangle';
        // Gentle expressive baroque pitch scoop into the note
        o1.frequency.setValueAtTime(hz * 0.985, when);
        o1.frequency.exponentialRampToValueAtTime(hz, when + 0.045);
        o2.frequency.setValueAtTime(hz * 2, when);

        // Singing vibrato LFO that blooms on sustained notes
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.value = 5.1;
        lfoGain.gain.setValueAtTime(0.0001, when);
        lfoGain.gain.linearRampToValueAtTime(hz * 0.0055, when + Math.min(0.22, dur * 0.45));
        lfo.connect(lfoGain);
        lfoGain.connect(o1.frequency);

        const g2 = ctx.createGain();
        g2.gain.value = 0.1;

        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, when);
        env.gain.linearRampToValueAtTime(vol, when + 0.055);
        env.gain.setValueAtTime(vol * 0.86, when + Math.max(0.07, dur * 0.72));
        env.gain.exponentialRampToValueAtTime(0.0001, when + dur + 0.2);

        o1.connect(env);
        o2.connect(g2); g2.connect(env);
        env.connect(this.bgmGain);
        o1.start(when); o2.start(when); lfo.start(when);
        const stopAt = when + dur + 0.24;
        o1.stop(stopAt); o2.stop(stopAt); lfo.stop(stopAt);

        // Soft wooden recorder breath chiff
        if (this.pinkBuffer) {
            const br = ctx.createBufferSource();
            br.buffer = this.pinkBuffer;
            const bp = ctx.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.setValueAtTime(Math.min(2600, hz * 2.2), when);
            bp.Q.value = 2.8;
            const bg = ctx.createGain();
            bg.gain.setValueAtTime(0.0001, when);
            bg.gain.linearRampToValueAtTime(vol * 0.16, when + 0.022);
            bg.gain.exponentialRampToValueAtTime(0.0001, when + Math.min(0.11, dur));
            br.connect(bp); bp.connect(bg); bg.connect(this.bgmGain);
            br.start(when, Math.random() * 0.4, 0.14);
        }
        this.stats.notesPlayed++;
    },

    // Dreamy FF9 music-box / celesta sparkle
    playMusicBox(midi, when, dur, vol) {
        const ctx = this.ctx;
        if (!ctx || !this.bgmGain) return;
        const hz = this.midiToHz(midi);
        const o1 = ctx.createOscillator();
        const o2 = ctx.createOscillator();
        o1.type = 'sine';
        o2.type = 'sine';
        o1.frequency.setValueAtTime(hz, when);
        o2.frequency.setValueAtTime(hz * 2, when);
        const g2 = ctx.createGain();
        g2.gain.setValueAtTime(0.22, when);
        g2.gain.exponentialRampToValueAtTime(0.001, when + 0.16);

        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, when);
        env.gain.linearRampToValueAtTime(vol, when + 0.004);
        env.gain.exponentialRampToValueAtTime(0.0001, when + dur + 0.55);

        o1.connect(env);
        o2.connect(g2); g2.connect(env);
        env.connect(this.bgmGain);
        o1.start(when); o2.start(when);
        o1.stop(when + dur + 0.6); o2.stop(when + dur + 0.6);
        this.stats.notesPlayed++;
    },

    // Warm medieval chamber string pad (silky low-passed triangles — zero harshness!)
    playPad(notes, when, dur, vol) {
        const ctx = this.ctx;
        if (!ctx || !this.bgmGain || !notes?.length) return;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(860, when);
        filter.frequency.linearRampToValueAtTime(1180, when + dur * 0.45);
        filter.frequency.linearRampToValueAtTime(740, when + dur);

        const mix = ctx.createGain();
        mix.gain.setValueAtTime(0.0001, when);
        mix.gain.linearRampToValueAtTime(vol, when + Math.min(0.45, dur * 0.28));
        mix.gain.setValueAtTime(vol * 0.85, when + Math.max(0.5, dur * 0.72));
        mix.gain.exponentialRampToValueAtTime(0.0001, when + dur + 0.35);

        filter.connect(mix);
        mix.connect(this.bgmGain);

        const per = 0.55 / Math.sqrt(notes.length);
        for (const midi of notes) {
            const hz = this.midiToHz(midi);
            const o1 = ctx.createOscillator();
            const o2 = ctx.createOscillator();
            o1.type = 'triangle';
            o2.type = 'sine';
            o1.frequency.setValueAtTime(hz * 0.998, when);
            o2.frequency.setValueAtTime(hz * 1.0025, when);
            const g = ctx.createGain();
            g.gain.value = per;
            o1.connect(g); o2.connect(g); g.connect(filter);
            o1.start(when); o2.start(when);
            o1.stop(when + dur + 0.4); o2.stop(when + dur + 0.4);
        }
        this.stats.notesPlayed++;
    },

    // Warm bowed cello / upright acoustic bass
    playCelloBass(midi, when, dur, vol) {
        const ctx = this.ctx;
        if (!ctx || !this.bgmGain) return;
        const hz = this.midiToHz(midi - 12);
        const o1 = ctx.createOscillator();
        const o2 = ctx.createOscillator();
        o1.type = 'sine';
        o2.type = 'triangle';
        o1.frequency.setValueAtTime(hz, when);
        o2.frequency.setValueAtTime(hz, when);

        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(360, when);

        const g2 = ctx.createGain();
        g2.gain.value = 0.35;

        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, when);
        env.gain.linearRampToValueAtTime(vol, when + 0.032);
        env.gain.exponentialRampToValueAtTime(0.0001, when + dur + 0.22);

        o1.connect(env);
        o2.connect(g2); g2.connect(lp); lp.connect(env);
        env.connect(this.bgmGain);
        o1.start(when); o2.start(when);
        o1.stop(when + dur + 0.26); o2.stop(when + dur + 0.26);
        this.stats.notesPlayed++;
    },

    // Cozy dusty lofi & medieval frame-drum percussion (pillowy & warm, zero static hiss!)
    playLofiPerc(type, when, vol = 0.08) {
        const ctx = this.ctx;
        if (!ctx || !this.bgmGain) return;
        if (type === 'lofiKick' || type === 'bodhran') {
            const o = ctx.createOscillator();
            const lp = ctx.createBiquadFilter();
            const env = ctx.createGain();
            o.type = 'sine';
            const isFrame = type === 'bodhran';
            o.frequency.setValueAtTime(isFrame ? 96 : 104, when);
            o.frequency.exponentialRampToValueAtTime(isFrame ? 46 : 38, when + (isFrame ? 0.14 : 0.11));
            lp.type = 'lowpass';
            lp.frequency.value = 180;
            env.gain.setValueAtTime(0.0001, when);
            env.gain.linearRampToValueAtTime(vol * 1.15, when + 0.006);
            env.gain.exponentialRampToValueAtTime(0.0001, when + (isFrame ? 0.26 : 0.19));
            o.connect(lp); lp.connect(env); env.connect(this.bgmGain);
            o.start(when); o.stop(when + 0.3);
        } else if (type === 'brushSnare') {
            // Soft lofi vinyl-brushed snare + warm wood rim
            if (this.pinkBuffer) {
                const src = ctx.createBufferSource();
                src.buffer = this.pinkBuffer;
                const bp = ctx.createBiquadFilter();
                bp.type = 'bandpass';
                bp.frequency.setValueAtTime(1150, when);
                bp.Q.value = 0.85;
                const env = ctx.createGain();
                env.gain.setValueAtTime(vol * 0.46, when);
                env.gain.exponentialRampToValueAtTime(0.0001, when + 0.095);
                src.connect(bp); bp.connect(env); env.connect(this.bgmGain);
                src.start(when, Math.random() * 0.5, 0.12);
            }
            const rim = ctx.createOscillator();
            const re = ctx.createGain();
            rim.type = 'triangle';
            rim.frequency.setValueAtTime(340, when);
            rim.frequency.exponentialRampToValueAtTime(180, when + 0.035);
            re.gain.setValueAtTime(vol * 0.28, when);
            re.gain.exponentialRampToValueAtTime(0.0001, when + 0.045);
            rim.connect(re); re.connect(this.bgmGain);
            rim.start(when); rim.stop(when + 0.055);
        } else if (type === 'shaker' || type === 'tamb') {
            if (!this.pinkBuffer) return;
            const src = ctx.createBufferSource();
            src.buffer = this.pinkBuffer;
            const hp = ctx.createBiquadFilter();
            hp.type = 'bandpass';
            hp.frequency.setValueAtTime(type === 'tamb' ? 3800 : 2800, when);
            hp.Q.value = 1.6;
            const env = ctx.createGain();
            env.gain.setValueAtTime(vol * 0.18, when);
            env.gain.exponentialRampToValueAtTime(0.0001, when + (type === 'tamb' ? 0.07 : 0.04));
            src.connect(hp); hp.connect(env); env.connect(this.bgmGain);
            src.start(when, Math.random() * 0.6, 0.09);
        }
    },

    // ── LOOKAHEAD SEQUENCER ───────────────────────────────────────────────────
    scheduleStep(step, when, stepDur) {
        const theme = this.themes[this.mode] || this.themes.house;
        const spb = theme.stepsPerBar || 16;
        const cycle = spb * theme.roots.length;
        const phrase = Math.floor(step / cycle) % 2;
        const bar = Math.floor((step % cycle) / spb) % theme.roots.length;
        const beat = step % spb;
        const root = theme.roots[bar];
        const swingOffset = (beat % 2 === 1 && theme.swing) ? stepDur * theme.swing : 0;
        const t = when + swingOffset;

        // 1. Warm chamber string pad on bar start
        if (beat === 0 && theme.chords) {
            const chord = theme.chords[bar % theme.chords.length].map(o => root + o);
            this.playPad(chord, t, stepDur * (spb - 0.6), theme.padVol);
        }

        // 2. Rolled medieval lute chord strums on key phrasing beats!
        if (theme.strum && theme.strum.includes(beat) && theme.chords) {
            const chord = theme.chords[bar % theme.chords.length].map(o => root + o);
            this.strumLute(chord, t, stepDur * 4.5, theme.luteVol * 0.92);
        }

        // 3. Fingerpicked lute arpeggio (gentle & humanly spaced)
        if (theme.luteArp) {
            const arpOff = theme.luteArp[beat];
            if (arpOff !== null && arpOff !== undefined) {
                this.playLute(root + arpOff, t, stepDur * 2.1, theme.luteVol * 0.72);
            }
        }

        // 4. Expressive singing wooden flute / lute lead melody (full legato hold!)
        const melArr = phrase === 0 ? theme.melodyA : (theme.melodyB || theme.melodyA);
        const leadOff = melArr[beat];
        if (leadOff !== null && leadOff !== undefined) {
            let hold = 1;
            while (hold < 5 && melArr[(beat + hold) % spb] === null) hold++;
            const noteDur = stepDur * Math.min(4.2, hold * 0.9);
            if (theme.leadInst === 'luteLead') {
                this.playLute(root + leadOff, t, noteDur, theme.leadVol);
            } else {
                this.playWoodenFlute(root + leadOff, t, noteDur, theme.leadVol);
                // Phase II / intense boss adds a soaring soft octave harmony!
                if (this.intensity > 0 && beat % 4 === 0) {
                    this.playMusicBox(root + leadOff + 12, t + 0.015, noteDur * 0.7, theme.leadVol * 0.36);
                }
            }
        }

        // 5. Dreamy music-box celesta sparkles
        if (theme.bell) {
            const bOff = theme.bell[beat];
            if (bOff !== null && bOff !== undefined) {
                this.playMusicBox(root + bOff, t, stepDur * 3.2, 0.036);
            }
        }

        // 6. Warm bowed cello bass
        if (theme.bass) {
            const bOff = theme.bass[beat];
            if (bOff !== null && bOff !== undefined) {
                this.playCelloBass(root + bOff, t, stepDur * 3.4, theme.bassVol);
            }
        }

        // 7. Dusty lofi & medieval frame-drum groove
        const kit = theme.drumKit;
        if (kit === 'lofiCozy') {
            if (beat === 0 || beat === 10) this.playLofiPerc('lofiKick', t, 0.072);
            if (beat === 4 || beat === 12) this.playLofiPerc('brushSnare', t, 0.052);
            if (beat % 2 === 0) this.playLofiPerc('shaker', t, 0.028);
        } else if (kit === 'lofiJourney') {
            if (beat === 0 || beat === 8) this.playLofiPerc('bodhran', t, 0.068);
            if (beat === 12) this.playLofiPerc('brushSnare', t, 0.044);
            if (beat === 6 || beat === 14) this.playLofiPerc('tamb', t, 0.03);
        } else if (kit === 'lofiBattle' || kit === 'bossLofi') {
            if (beat === 0 || beat === 6 || beat === 10 || (this.intensity > 0 && beat === 14)) {
                this.playLofiPerc('bodhran', t, kit === 'bossLofi' ? 0.095 : 0.082);
            }
            if (beat === 4 || beat === 12) this.playLofiPerc('brushSnare', t, 0.068);
            if (beat % 2 === 1) this.playLofiPerc('tamb', t, this.intensity > 0 ? 0.042 : 0.03);
        } else if (kit === 'taikoLofi') {
            if (beat === 0 || beat === 6 || beat === 10) this.playLofiPerc('bodhran', t, 0.086);
            if (beat === 4 || beat === 12) this.playLofiPerc('brushSnare', t, 0.048);
            if (beat === 14) this.playLofiPerc('tamb', t, 0.034);
        } else if (kit === 'waltzLofi') {
            if (beat === 0) this.playLofiPerc('bodhran', t, 0.064);
            if (beat === 4 || beat === 8) this.playLofiPerc('shaker', t, 0.032);
        } else if (kit === 'waltzSparse') {
            if (beat === 0 && bar % 2 === 0) this.playLofiPerc('bodhran', t, 0.046);
        }

        // 8. Biome delicate accents
        if (theme.accent === 'water' && beat === spb - 2) {
            this.playMusicBox(root + 24, t, 0.35, 0.032);
        } else if (theme.accent === 'koto' && beat === spb - 1 && bar === 3) {
            [12, 14, 17, 19].forEach((n, idx) => this.playLute(root + n, t + idx * 0.045, 0.42, 0.042));
        }

        // 9. Wave XLVIII Adaptive Multi-Stem Layering (Combo Harp, Low-HP Cello & Phase II Brass Swell!)
        const ad = this.syncAdaptiveStems();
        if (ad.comboHarp && (beat === 2 || beat === 6 || beat === 10 || beat === 14)) {
            const arpNotes = [12, 16, 19, 24];
            this.playMusicBox(root + arpNotes[Math.floor(beat / 4) % arpNotes.length], t, stepDur * 1.8, 0.034);
        }
        if (ad.lowHpCello && (beat === 3 || beat === 7 || beat === 11 || beat === 15)) {
            this.playCelloBass(root + (beat % 8 === 3 ? 0 : 7), t, stepDur * 0.9, 0.064);
        }
        if (ad.phase2Brass && beat === 0 && (bar % 2 === 0)) {
            this.playPad([root, root + 7, root + 12], t, stepDur * spb * 0.85, 0.046);
        }
    },

    startSequencer() {
        if (this.lookaheadTimer) clearInterval(this.lookaheadTimer);
        if (!this.ctx) return;
        this.nextNoteTime = this.ctx.currentTime + 0.05;
        this.lookaheadTimer = setInterval(() => {
            if (!this.ctx || this.ctx.state !== 'running' || !this.musicEnabled) return;
            if (this.nextNoteTime < this.ctx.currentTime - 0.25) {
                this.nextNoteTime = this.ctx.currentTime + 0.04;
            }
            const theme = this.themes[this.mode] || this.themes.house;
            const tempo = theme.tempo * (this.intensity > 0 ? 1.05 : 1);
            const stepDur = 60 / tempo / 4;
            while (this.nextNoteTime < this.ctx.currentTime + 0.14) {
                this.scheduleStep(this.step++, this.nextNoteTime, stepDur);
                this.nextNoteTime += stepDur;
            }
        }, 28);
    },

    setMode(mode = 'house') {
        const next = this.themes[mode] ? mode : 'fight';
        this.targetMode = next;
        if (this.sfx) this.sfx.musicMode = next;
        if (this.mode === next) return;
        this.mode = next;
        this.step = 0;
        this.stats.transitions++;
        if (this.ctx && this.bgmMix) {
            const now = this.ctx.currentTime;
            const target = this.musicEnabled ? 1 : 0;
            this.bgmMix.gain.cancelScheduledValues(now);
            this.bgmMix.gain.setTargetAtTime(target * 0.25, now, 0.06);
            this.bgmMix.gain.setTargetAtTime(target, now + 0.16, 0.16);
            this.nextNoteTime = now + 0.09;
        }
    },

    setIntensity(level = 0) {
        this.intensity = Math.max(0, Math.min(1, Number(level) || 0));
        if (this.ctx && this.bgmTapeLP) {
            this.bgmTapeLP.frequency.setTargetAtTime(this.intensity > 0 ? 4900 : 4100, this.ctx.currentTime, 0.25);
        }
    },

    setMusicEnabled(enabled) {
        this.musicEnabled = Boolean(enabled);
        if (this.ctx && this.bgmMix) {
            const now = this.ctx.currentTime;
            this.bgmMix.gain.cancelScheduledValues(now);
            this.bgmMix.gain.setTargetAtTime(this.musicEnabled ? 1 : 0, now, 0.06);
        }
    },

    // ── LAYERED SFX PRIMITIVES ────────────────────────────────────────────────
    osc({ type = 'sine', from = 440, to = null, dur = 0.15, vol = 0.25, delay = 0, attack = 0.004, filterHz = null, q = 1 }) {
        const ctx = this.ctx;
        if (!ctx || !this.sfxBus) return;
        const t = ctx.currentTime + delay;
        const o = ctx.createOscillator();
        const env = ctx.createGain();
        o.type = type;
        o.frequency.setValueAtTime(Math.max(20, from), t);
        if (to !== null && to !== from) {
            o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
        }
        env.gain.setValueAtTime(0.0001, t);
        env.gain.linearRampToValueAtTime(Math.max(0.0002, vol), t + Math.min(attack, dur * 0.4));
        env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

        if (filterHz) {
            const f = ctx.createBiquadFilter();
            f.type = 'lowpass';
            f.frequency.setValueAtTime(filterHz, t);
            f.Q.value = q;
            o.connect(f);
            f.connect(env);
        } else {
            o.connect(env);
        }
        env.connect(this.sfxBus);
        o.start(t);
        o.stop(t + dur + 0.03);
    },

    noise({ dur = 0.14, vol = 0.22, delay = 0, type = 'bandpass', fromHz = 1600, toHz = null, q = 1.2, attack = 0.004, pink = false }) {
        const ctx = this.ctx;
        const buf = pink ? this.pinkBuffer : this.noiseBuffer;
        if (!ctx || !this.sfxBus || !buf) return;
        const t = ctx.currentTime + delay;
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const f = ctx.createBiquadFilter();
        f.type = type;
        f.frequency.setValueAtTime(Math.max(40, fromHz), t);
        if (toHz !== null && toHz !== fromHz) {
            f.frequency.exponentialRampToValueAtTime(Math.max(40, toHz), t + dur);
        }
        f.Q.value = q;

        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, t);
        env.gain.linearRampToValueAtTime(Math.max(0.0002, vol), t + Math.min(attack, dur * 0.45));
        env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

        src.connect(f);
        f.connect(env);
        env.connect(this.sfxBus);
        src.start(t, Math.random() * 0.4, dur + 0.03);
    },

    // ── CLEAN ORGANIC FOLEY SFX LIBRARY (Zero harsh 8-bit square/saw buzz!) ───
    // Reusable glass/steel modal ping & liquid glug primitives
    modalPing(partials, whenOffset, dur, vol) {
        partials.forEach(([hz, weight], i) => {
            this.osc({ type: 'sine', from: hz, to: hz * 0.996, dur: dur * (1 - i * 0.14), vol: vol * weight, delay: whenOffset, attack: 0.002 });
        });
    },

    liquidGlug(baseHz, delay, vol) {
        this.osc({ type: 'sine', from: baseHz, to: baseHz * 2.15, dur: 0.075, vol, delay, attack: 0.006 });
        this.noise({ dur: 0.06, vol: vol * 0.4, delay, type: 'bandpass', fromHz: baseHz * 2.2, toHz: baseHz * 4.2, q: 3.2, pink: true });
    },

    playSfx(type, vol = 1) {
        if (!this.ctx && this.sfx) this.initGraph(this.sfx);
        if (!this.ctx || !this.sfxBus || !this.sfxEnabled) return;
        const v = Math.max(0, Math.min(1.5, Number.isFinite(Number(vol)) ? Number(vol) : 1));
        if (v <= 0) return;
        this.stats.sfxPlayed++;
        const j = () => 0.96 + Math.random() * 0.08;

        switch (type) {
            case 'hover':
                this.noise({ dur: 0.022, vol: v * 0.045, type: 'bandpass', fromHz: 2400, q: 2.2, pink: true });
                break;
            case 'click':
                // Crisp warm wooden medieval button tap
                this.osc({ type: 'sine', from: 320 * j(), to: 145, dur: 0.042, vol: v * 0.16 });
                this.noise({ dur: 0.014, vol: v * 0.11, type: 'bandpass', fromHz: 2100, q: 2.0, pink: true });
                break;
            case 'draw':
                // Realistic parchment card slide
                this.noise({ dur: 0.085, vol: v * 0.14, type: 'bandpass', fromHz: 1400, toHz: 3000, q: 1.5, pink: true });
                break;
            case 'card':
                // Crisp paper flick (clean, never squeaky!)
                this.noise({ dur: 0.065, vol: v * 0.16, type: 'bandpass', fromHz: 1900, toHz: 850, q: 1.6, pink: true });
                this.osc({ type: 'sine', from: 260 * j(), to: 130, dur: 0.045, vol: v * 0.1 });
                break;
            case 'skill':
                // Soft warm harp shimmer
                [523.25, 659.25, 783.99].forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz, dur: 0.28, vol: v * 0.085, delay: i * 0.045 }));
                break;
            case 'hit': {
                // Clean martial-arts Foley punch: tight sub thump + organic leather slap
                const pitch = j();
                this.osc({ type: 'sine', from: 118 * pitch, to: 38, dur: 0.15, vol: v * 0.42 });
                this.noise({ dur: 0.055, vol: v * 0.28, type: 'bandpass', fromHz: 1150 * pitch, toHz: 420, q: 1.1, pink: true });
                break;
            }
            case 'swoosh':
                this.noise({ dur: 0.2, vol: v * 0.22, type: 'bandpass', fromHz: 380, toHz: 1600, q: 1.4, attack: 0.04, pink: true });
                break;
            case 'block':
                // Warm wooden/porcelain shield thud + soft bell ring
                this.osc({ type: 'sine', from: 165, to: 72, dur: 0.13, vol: v * 0.28 });
                this.modalPing([[784 * j(), 0.55], [1180 * j(), 0.3], [1860, 0.15]], 0.004, 0.28, v * 0.18);
                break;
            case 'heroHurt':
                this.osc({ type: 'sine', from: 105, to: 34, dur: 0.26, vol: v * 0.42 });
                this.noise({ dur: 0.14, vol: v * 0.26, type: 'lowpass', fromHz: 950, toHz: 220, pink: true });
                break;
            case 'footstep':
                this.osc({ type: 'sine', from: 98 * j(), to: 44, dur: 0.048, vol: v * 0.13 });
                this.noise({ dur: 0.032, vol: v * 0.07, type: 'bandpass', fromHz: 780 * j(), q: 1.6, pink: true });
                break;
            case 'enemy':
                this.osc({ type: 'triangle', from: 132, to: 74, dur: 0.24, vol: v * 0.18, filterHz: 480 });
                this.noise({ dur: 0.18, vol: v * 0.14, type: 'bandpass', fromHz: 420, toHz: 1100, q: 1.3, pink: true });
                break;
            case 'loot':
                [587.33, 739.99, 880, 1174.66].forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz, dur: 0.38, vol: v * 0.12, delay: i * 0.06 }));
                break;
            case 'win':
                [523.25, 659.25, 783.99, 1046.5].forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz, dur: i === 3 ? 0.85 : 0.24, vol: v * 0.15, delay: i * 0.09 }));
                [523.25, 659.25, 783.99].forEach(hz => this.osc({ type: 'triangle', from: hz, to: hz, dur: 0.72, vol: v * 0.06, delay: 0.27, filterHz: 1600 }));
                break;
            case 'lose':
                [392, 349.23, 311.13, 261.63].forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz * 0.98, dur: i === 3 ? 0.85 : 0.28, vol: v * 0.14, delay: i * 0.18 }));
                break;
            case 'spell-slash':
                this.noise({ dur: 0.12, vol: v * 0.2, type: 'bandpass', fromHz: 2800, toHz: 900, q: 1.8, pink: true });
                this.modalPing([[2600, 0.5], [3900, 0.3]], 0, 0.18, v * 0.12);
                break;
            case 'spell-fire':
                this.noise({ dur: 0.34, vol: v * 0.26, type: 'bandpass', fromHz: 260, toHz: 1200, q: 0.9, attack: 0.04, pink: true });
                break;
            case 'spell-ice':
                this.modalPing([[1760, 0.45], [2637, 0.35], [3520, 0.25]], 0, 0.32, v * 0.14);
                break;
            case 'spell-poison':
                this.liquidGlug(240, 0, v * 0.16);
                this.liquidGlug(320, 0.08, v * 0.14);
                break;
            case 'spell-arcane':
                [523.25, 783.99, 1046.5].forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz, dur: 0.32, vol: v * 0.09, delay: i * 0.035 }));
                break;
            case 'spell-plunger':
                this.osc({ type: 'sine', from: 155, to: 72, dur: 0.09, vol: v * 0.28 });
                this.liquidGlug(170, 0.07, v * 0.22);
                break;
            case 'spell-soap':
                [540, 760, 980].forEach((hz, i) => this.osc({ type: 'sine', from: hz * 0.72, to: hz * 1.38, dur: 0.045, vol: v * 0.1, delay: i * 0.055 }));
                break;
            case 'spell-duck':
                this.osc({ type: 'sine', from: 680, to: 1040, dur: 0.07, vol: v * 0.16 });
                this.osc({ type: 'sine', from: 1040, to: 580, dur: 0.085, vol: v * 0.14, delay: 0.068 });
                break;
            case 'pounce':
                this.noise({ dur: 0.16, vol: v * 0.22, type: 'bandpass', fromHz: 450, toHz: 1700, q: 1.3, pink: true });
                this.osc({ type: 'sine', from: 135, to: 36, dur: 0.22, vol: v * 0.42, delay: 0.07 });
                break;
            case 'ultimateCharge':
                [293.66, 369.99, 440, 587.33, 739.99].forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz, dur: 0.36, vol: v * 0.11, delay: i * 0.065 }));
                this.noise({ dur: 0.44, vol: v * 0.14, type: 'bandpass', fromHz: 320, toHz: 2200, q: 1.4, attack: 0.25, pink: true });
                break;
            case 'ultimateImpact':
                this.osc({ type: 'sine', from: 105, to: 26, dur: 0.52, vol: v * 0.54 });
                this.noise({ dur: 0.38, vol: v * 0.32, type: 'lowpass', fromHz: 1600, toHz: 200, pink: true });
                [523.25, 783.99, 1046.5].forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz, dur: 0.58, vol: v * 0.1, delay: 0.05 + i * 0.03 }));
                break;
            case 'combo2':
            case 'combo3':
            case 'combo4':
            case 'combo5': {
                const ladders = {
                    combo2: [523.25, 659.25],
                    combo3: [523.25, 659.25, 783.99],
                    combo4: [523.25, 659.25, 783.99, 1046.5],
                    combo5: [587.33, 739.99, 880, 1174.66, 1567.98]
                };
                (ladders[type] || ladders.combo2).forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz, dur: 0.24, vol: v * 0.09, delay: i * 0.05 }));
                break;
            }
            default:
                this.noise({ dur: 0.05, vol: v * 0.1, type: 'bandpass', fromHz: 1200, q: 1.5, pink: true });
                break;
        }
    },

    // ── REAL FOLEY SFX PER ILLUSTRATED CARD PROP (Zero cheap synth bleeps!) ───
    cardThemeSfx(theme, contactSec = 0.92) {
        if (!this.ctx && this.sfx) this.initGraph(this.sfx);
        if (!this.ctx || !this.sfxBus || !this.sfxEnabled) return;
        this.stats.sfxPlayed++;
        const hitAt = Math.max(0.2, contactSec - 0.04);

        switch (theme) {
            case 'hotsauce':
                // Glass bottle clink -> GLUG-GLUG-GLUG liquid pour -> authentic hot skillet SIZZLE!
                this.modalPing([[2180, 0.55], [3460, 0.35], [5120, 0.18]], 0.05, 0.18, 0.18);
                this.liquidGlug(250, 0.22, 0.22);
                this.liquidGlug(310, 0.42, 0.24);
                this.liquidGlug(270, 0.62, 0.22);
                // Sizzling hot sauce hitting pan!
                this.noise({ dur: 0.68, vol: 0.24, delay: hitAt - 0.18, type: 'highpass', fromHz: 3200, toHz: 1800, attack: 0.06, pink: true });
                this.noise({ dur: 0.32, vol: 0.2, delay: hitAt, type: 'bandpass', fromHz: 540, toHz: 1400, q: 1.0, pink: true });
                this.osc({ type: 'sine', from: 115, to: 42, dur: 0.2, vol: 0.3, delay: hitAt });
                break;

            case 'chili':
                // Deep warm gas-whoosh ignition + woodfire crackle + clean fiery boom!
                this.noise({ dur: contactSec + 0.2, vol: 0.28, delay: 0.06, type: 'bandpass', fromHz: 220, toHz: 1150, q: 0.85, attack: 0.16, pink: true });
                for (let k = 0; k < 5; k++) {
                    this.noise({ dur: 0.02, vol: 0.15, delay: 0.18 + k * 0.13, type: 'highpass', fromHz: 3800 });
                }
                this.osc({ type: 'sine', from: 108, to: 32, dur: 0.32, vol: 0.4, delay: hitAt });
                this.noise({ dur: 0.34, vol: 0.28, delay: hitAt, type: 'lowpass', fromHz: 1500, toHz: 260, pink: true });
                break;

            case 'coldcut':
                // Real steel cleaver SHING -> heavy butcher-block CHOP -> tinkling ice shards!
                this.modalPing([[2860, 0.5], [4310, 0.36], [6140, 0.2]], 0.08, 0.36, 0.18);
                this.noise({ dur: 0.16, vol: 0.18, delay: hitAt - 0.12, type: 'bandpass', fromHz: 900, toHz: 2800, q: 1.5, pink: true });
                this.osc({ type: 'sine', from: 138, to: 44, dur: 0.14, vol: 0.42, delay: hitAt });
                this.noise({ dur: 0.06, vol: 0.3, delay: hitAt, type: 'bandpass', fromHz: 1400, toHz: 520, q: 1.1, pink: true });
                // Sparkling ice-crystal chimes
                [1760, 2349, 2793, 3520].forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz, dur: 0.3, vol: 0.075, delay: hitAt + 0.04 + i * 0.045 }));
                break;

            case 'clockwork':
                // Real antique mechanical pocket-watch TICK-TOCK accelerating -> warm brass chime DING!
                for (let k = 0; k < 6; k++) {
                    const at = 0.08 + k * (0.135 - k * 0.011);
                    const hz = k % 2 === 0 ? 2750 : 3450;
                    this.noise({ dur: 0.012, vol: 0.16, delay: at, type: 'bandpass', fromHz: hz, q: 4.5 });
                    this.osc({ type: 'sine', from: hz * 0.5, to: hz * 0.45, dur: 0.016, vol: 0.07, delay: at });
                }
                this.modalPing([[880, 0.55], [1760, 0.3], [2640, 0.16]], hitAt, 0.65, 0.2);
                break;

            case 'caffeine':
                // Ceramic espresso cup clink + splash -> 3 crisp aerodynamic speed-whips!
                this.modalPing([[1920, 0.5], [3120, 0.3]], 0.04, 0.14, 0.14);
                this.liquidGlug(380, 0.1, 0.15);
                for (let k = 0; k < 3; k++) {
                    const at = 0.22 + k * (contactSec * 0.24);
                    this.noise({ dur: 0.13, vol: 0.22, delay: at, type: 'bandpass', fromHz: 750 + k * 420, toHz: 2600, q: 1.5, pink: true });
                }
                break;

            case 'sniper':
                // Bowstring creak & taut TWANG -> sharp arrow zip -> solid bullseye THWACK!
                this.osc({ type: 'triangle', from: 195, to: 112, dur: 0.16, vol: 0.22, delay: hitAt - 0.22, filterHz: 950 });
                this.noise({ dur: 0.12, vol: 0.22, delay: hitAt - 0.16, type: 'bandpass', fromHz: 1800, toHz: 3800, q: 2.2, pink: true });
                this.osc({ type: 'sine', from: 145, to: 48, dur: 0.14, vol: 0.38, delay: hitAt });
                this.noise({ dur: 0.05, vol: 0.26, delay: hitAt, type: 'bandpass', fromHz: 1500, toHz: 600, q: 1.3, pink: true });
                this.modalPing([[1568, 0.45], [2349, 0.25]], hitAt + 0.02, 0.28, 0.12);
                break;

            case 'meteor':
                // Falling air-whoosh -> earth-shattering cinematic sub crater SLAM!
                this.noise({ dur: hitAt, vol: 0.22, delay: 0.05, type: 'bandpass', fromHz: 1600, toHz: 320, q: 1.1, attack: 0.12, pink: true });
                this.osc({ type: 'sine', from: 108, to: 26, dur: 0.46, vol: 0.52, delay: hitAt });
                this.noise({ dur: 0.34, vol: 0.34, delay: hitAt, type: 'lowpass', fromHz: 1500, toHz: 200, pink: true });
                break;

            case 'water':
                // Real rushing water wave + bubbly liquid droplets + crisp splash!
                this.noise({ dur: contactSec + 0.25, vol: 0.28, delay: 0.05, type: 'bandpass', fromHz: 320, toHz: 1650, q: 0.85, attack: 0.24, pink: true });
                this.liquidGlug(340, 0.24, 0.16);
                this.liquidGlug(460, 0.48, 0.16);
                this.noise({ dur: 0.32, vol: 0.26, delay: hitAt, type: 'bandpass', fromHz: 1600, toHz: 620, q: 0.9, pink: true });
                this.osc({ type: 'sine', from: 118, to: 44, dur: 0.22, vol: 0.28, delay: hitAt });
                break;

            case 'bomb':
                // Sizzling sparkler fuse hiss -> deep muffled movie KABOOM!
                this.noise({ dur: hitAt - 0.08, vol: 0.12, delay: 0.06, type: 'highpass', fromHz: 4200, pink: true });
                this.osc({ type: 'sine', from: 94, to: 24, dur: 0.54, vol: 0.54, delay: hitAt });
                this.noise({ dur: 0.46, vol: 0.36, delay: hitAt, type: 'lowpass', fromHz: 1400, toHz: 160, pink: true });
                break;

            case 'toxic':
                // Wet splat + bubbling potion cauldron glugs!
                this.liquidGlug(220, 0.12, 0.2);
                this.liquidGlug(290, 0.3, 0.2);
                this.liquidGlug(250, 0.48, 0.18);
                this.noise({ dur: 0.22, vol: 0.22, delay: hitAt - 0.04, type: 'bandpass', fromHz: 1100, toHz: 340, q: 1.5, pink: true });
                break;

            case 'bubbles':
                // Clean, joyful rhythmic soap-bubble POPs!
                for (let k = 0; k < 7; k++) {
                    const hz = 460 + k * 115;
                    this.osc({ type: 'sine', from: hz * 0.72, to: hz * 1.48, dur: 0.04, vol: 0.11, delay: 0.08 + k * 0.115 });
                }
                break;

            case 'shield':
                // Plush toilet-paper unroll swoosh + warm solid shield lock thump + soft chime!
                this.noise({ dur: 0.28, vol: 0.16, delay: 0.06, type: 'bandpass', fromHz: 900, toHz: 2200, q: 1.3, pink: true });
                this.osc({ type: 'sine', from: 148, to: 62, dur: 0.16, vol: 0.32, delay: hitAt * 0.65 });
                [392, 587.33, 783.99].forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz, dur: 0.44, vol: 0.1, delay: hitAt * 0.68 + i * 0.045 }));
                break;

            case 'nature':
                // Warm FF9 medieval harp glissando + gentle breeze!
                [392, 493.88, 587.33, 783.99, 987.77, 1174.66].forEach((hz, i) => {
                    this.osc({ type: 'sine', from: hz, to: hz, dur: 0.52, vol: 0.095, delay: 0.06 + i * 0.075 });
                });
                this.noise({ dur: 0.46, vol: 0.08, delay: 0.1, type: 'bandpass', fromHz: 1100, toHz: 2400, q: 1.3, pink: true });
                break;

            case 'starfall':
                // Dreamy celestial crystal chimes + soft cosmic impact!
                [880, 1174.66, 1318.5, 1760, 1567.98].forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz, dur: 0.4, vol: 0.09, delay: 0.06 + i * 0.11 }));
                this.osc({ type: 'sine', from: 120, to: 36, dur: 0.3, vol: 0.34, delay: hitAt });
                break;

            case 'blade':
                // Crisp whip / steel arc slice + clean cut!
                this.modalPing([[2680, 0.45], [4120, 0.25]], 0.06, 0.24, 0.12);
                this.noise({ dur: 0.2, vol: 0.24, delay: hitAt - 0.14, type: 'bandpass', fromHz: 950, toHz: 3400, q: 1.6, pink: true });
                this.osc({ type: 'sine', from: 130, to: 42, dur: 0.16, vol: 0.34, delay: hitAt });
                break;

            case 'lightning':
                // Clean crackle -> crisp thunderclap!
                this.noise({ dur: 0.24, vol: 0.24, delay: hitAt - 0.06, type: 'highpass', fromHz: 2400, pink: true });
                this.osc({ type: 'sine', from: 112, to: 28, dur: 0.36, vol: 0.44, delay: hitAt });
                this.noise({ dur: 0.3, vol: 0.28, delay: hitAt, type: 'lowpass', fromHz: 1350, toHz: 220, pink: true });
                break;

            case 'scan':
                // Crisp brass lens click-click + clean glass shimmer!
                this.noise({ dur: 0.015, vol: 0.14, delay: 0.08, type: 'bandpass', fromHz: 2800, q: 3.5 });
                this.noise({ dur: 0.015, vol: 0.14, delay: 0.26, type: 'bandpass', fromHz: 3400, q: 3.5 });
                this.modalPing([[1175, 0.5], [1760, 0.3]], hitAt * 0.72, 0.42, 0.12);
                break;

            case 'whoopee':
                // Warm cheeky comedy brass/air whoopee-cushion puff!
                this.noise({ dur: 0.28, vol: 0.22, delay: hitAt - 0.06, type: 'bandpass', fromHz: 480, toHz: 180, q: 2.2, pink: true });
                this.osc({ type: 'triangle', from: 158, to: 72, dur: 0.32, vol: 0.28, delay: hitAt - 0.04, filterHz: 420 });
                this.osc({ type: 'sine', from: 92, to: 52, dur: 0.26, vol: 0.24, delay: hitAt + 0.04 });
                break;

            case 'splat':
                // Wet squishy melted cheddar / grease slosh + bubbly pop!
                this.noise({ dur: 0.14, vol: 0.26, delay: hitAt - 0.03, type: 'bandpass', fromHz: 920, toHz: 280, q: 1.6, pink: true });
                this.liquidGlug(240, hitAt, 0.24);
                this.liquidGlug(340, hitAt + 0.11, 0.2);
                this.osc({ type: 'sine', from: 155, to: 54, dur: 0.18, vol: 0.3, delay: hitAt });
                break;

            case 'whip':
                // Fast aerodynamic wind-up -> crisp supersonic whip-crack snap!
                this.noise({ dur: 0.26, vol: 0.2, delay: Math.max(0.06, hitAt - 0.26), type: 'bandpass', fromHz: 520, toHz: 2800, q: 1.7, pink: true });
                this.noise({ dur: 0.045, vol: 0.34, delay: hitAt, type: 'highpass', fromHz: 2900 });
                this.osc({ type: 'triangle', from: 820, to: 180, dur: 0.07, vol: 0.22, delay: hitAt });
                break;

            case 'quack':
                // Cheeky rubber-duck double squeak + rolling surf splash!
                this.osc({ type: 'triangle', from: 620, to: 920, dur: 0.085, vol: 0.16, delay: 0.16, filterHz: 1600 });
                this.osc({ type: 'triangle', from: 900, to: 560, dur: 0.095, vol: 0.15, delay: 0.25, filterHz: 1500 });
                this.noise({ dur: 0.42, vol: 0.26, delay: hitAt - 0.12, type: 'bandpass', fromHz: 420, toHz: 1900, q: 0.9, attack: 0.14, pink: true });
                this.osc({ type: 'sine', from: 122, to: 42, dur: 0.22, vol: 0.3, delay: hitAt });
                break;

            case 'coffee':
                // Warm porcelain cup clink + espresso steam hiss + cozy chime!
                this.modalPing([[1980, 0.5], [3180, 0.3]], 0.05, 0.16, 0.13);
                this.noise({ dur: 0.28, vol: 0.13, delay: 0.12, type: 'bandpass', fromHz: 2200, toHz: 4400, q: 1.5, attack: 0.08, pink: true });
                [523.25, 659.25, 783.99].forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz, dur: 0.36, vol: 0.095, delay: 0.24 + i * 0.06 }));
                break;

            case 'metal':
                // Resonant forged mirror/shield chime + crisp crystalline ring!
                this.modalPing([[987.77, 0.5], [1479.98, 0.32], [2349.32, 0.18]], hitAt * 0.65, 0.54, 0.16);
                this.osc({ type: 'sine', from: 160, to: 74, dur: 0.18, vol: 0.26, delay: hitAt * 0.65 });
                break;

            case 'cosmic':
                // Shimmering FF9 celestial harp sweep + comet impact!
                [659.25, 880, 1174.66, 1318.51, 1760].forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz * 1.004, dur: 0.48, vol: 0.095, delay: 0.05 + i * 0.065 }));
                this.noise({ dur: 0.22, vol: 0.14, delay: hitAt - 0.14, type: 'bandpass', fromHz: 1200, toHz: 3600, q: 1.5, pink: true });
                this.osc({ type: 'sine', from: 128, to: 38, dur: 0.26, vol: 0.34, delay: hitAt });
                break;

            case 'stamp':
                // Crisp conductor ticket-punch ka-chunk + brass express bell!
                this.noise({ dur: 0.04, vol: 0.24, delay: hitAt - 0.08, type: 'bandpass', fromHz: 1800, q: 2.2 });
                this.osc({ type: 'sine', from: 144, to: 46, dur: 0.14, vol: 0.34, delay: hitAt });
                this.modalPing([[1318.51, 0.5], [2637.02, 0.25]], hitAt + 0.03, 0.42, 0.14);
                break;

            case 'umbrella':
                // Crisp canvas umbrella fwoomp opening + silver raindrop chimes!
                this.noise({ dur: 0.18, vol: 0.2, delay: 0.1, type: 'bandpass', fromHz: 480, toHz: 1850, q: 1.3, pink: true });
                this.osc({ type: 'sine', from: 132, to: 68, dur: 0.15, vol: 0.24, delay: 0.24 });
                [783.99, 1046.5, 1318.51, 1567.98].forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz, dur: 0.32, vol: 0.08, delay: 0.32 + i * 0.055 }));
                break;

            default:
                // Authentic martial-arts air whip + heavy body punch!
                this.noise({ dur: 0.18, vol: 0.22, delay: Math.max(0.06, hitAt - 0.18), type: 'bandpass', fromHz: 460, toHz: 1750, q: 1.3, pink: true });
                this.osc({ type: 'sine', from: 122, to: 36, dur: 0.2, vol: 0.42, delay: hitAt });
                this.noise({ dur: 0.06, vol: 0.26, delay: hitAt, type: 'bandpass', fromHz: 1150, toHz: 440, q: 1.1, pink: true });
                break;
        }
    },

    combatStage(mode, inst, card, plan) {
        if (!this.ctx && this.sfx) this.initGraph(this.sfx);
        if (!this.ctx || !this.sfxBus || !this.sfxEnabled) return;
        const theme = typeof CardCinema !== 'undefined' ? CardCinema.themeFor(inst, card, plan) : null;
        if (theme) {
            this.cardThemeSfx(theme, (plan?.contact || 880) / 1000);
            return;
        }
        this.cardThemeSfx(mode === 'guard' ? 'shield' : mode === 'scan' ? 'scan' : 'punch', (plan?.contact || 700) / 1000);
    },

    combatHit(scene, hit, i) {
        if (!this.ctx || !this.sfxBus || !this.sfxEnabled) return;
        const seqLen = scene?.sequence?.length || 1;
        const isLast = i === seqLen - 1;
        const heavy = hit.damage >= 14 || scene?.plan?.heavy || (isLast && seqLen > 1);
        const stepPitch = Math.pow(2, (i * 2) / 12);

        if (hit.damage > 0) {
            if (heavy) {
                this.osc({ type: 'sine', from: 132, to: 30, dur: 0.3, vol: 0.42 });
                this.noise({ dur: 0.18, vol: 0.28, type: 'bandpass', fromHz: 2200, toHz: 440, q: 0.85 });
                this.osc({ type: 'triangle', from: 587.33 * stepPitch, to: 293.66, dur: 0.16, vol: 0.12 });
            } else {
                this.osc({ type: 'triangle', from: 320 * stepPitch, to: 110, dur: 0.11, vol: 0.18 });
                this.noise({ dur: 0.06, vol: 0.14, type: 'highpass', fromHz: 2400 });
            }
            if (hit.bonus) this.osc({ type: 'sine', from: 987.77, to: 1479.98, dur: 0.24, vol: 0.12 });
        } else if (hit.blocked > 0) {
            if (!hit.block) {
                [1318, 1760, 2093, 988].forEach((hz, k) => this.osc({ type: 'triangle', from: hz, to: hz * 0.62, dur: 0.16, vol: 0.12, delay: k * 0.018 }));
                this.noise({ dur: 0.12, vol: 0.22, type: 'highpass', fromHz: 3200 });
            } else {
                this.osc({ type: 'sine', from: 740, to: 520, dur: 0.12, vol: 0.14 });
            }
        }
    },

    enemyStage(phase, strike, form) {
        if (!this.ctx && this.sfx) this.initGraph(this.sfx);
        if (!this.ctx || !this.sfxBus || !this.sfxEnabled) return;
        this.stats.sfxPlayed++;
        const isBoss = typeof S !== 'undefined' && !!S.enemy?.isBoss;
        const heavy = (strike?.damage || 0) >= 10 || (strike?.hits || 1) >= 2 || isBoss;
        this.osc({ type: 'triangle', from: isBoss ? 145 : 195, to: isBoss ? 86 : 112, dur: 0.24, vol: heavy ? 0.22 : 0.16 });
        this.noise({ dur: 0.22, vol: heavy ? 0.22 : 0.16, delay: 0.04, type: 'bandpass', fromHz: 420, toHz: 1950, q: 1.4, pink: true });
    },

    enemyHit(beat, i, totalBeats = 1) {
        if (!this.ctx || !this.sfxBus || !this.sfxEnabled) return;
        this.stats.sfxPlayed++;
        const last = i === totalBeats - 1;
        const pitch = Math.pow(2, (i * 1.5) / 12);
        if (beat.taken > 0) {
            const big = beat.taken >= 8 || beat.hp <= 0 || last;
            this.osc({ type: 'sine', from: (big ? 115 : 138) * pitch, to: 34, dur: big ? 0.28 : 0.18, vol: big ? 0.44 : 0.3 });
            this.noise({ dur: big ? 0.18 : 0.1, vol: big ? 0.3 : 0.2, type: 'lowpass', fromHz: 1800, toHz: 300, pink: true });
        } else if (beat.held > 0) {
            this.osc({ type: 'triangle', from: 360 * pitch, to: 240, dur: 0.14, vol: 0.22 });
            [784, 1175].forEach((hz, k) => this.osc({ type: 'sine', from: hz * pitch, to: hz * 0.98, dur: 0.2, vol: 0.12 - k * 0.03 }));
        }
        if ((beat.strip > 0) || (beat.held > 0 && !beat.block && (beat.taken > 0 || !last))) {
            [1480, 1175, 880].forEach((hz, k) => this.osc({ type: 'triangle', from: hz, to: hz * 0.58, dur: 0.14, vol: 0.11, delay: k * 0.02 }));
        }
    },

    enemySupport(phase, support) {
        if (!this.ctx && this.sfx) this.initGraph(this.sfx);
        if (!this.ctx || !this.sfxBus || !this.sfxEnabled) return;
        this.stats.sfxPlayed++;
        const type = phase?.type || '';
        if (type === 'charge') {
            this.osc({ type: 'triangle', from: 120, to: 340, dur: 0.46, vol: 0.18 });
            this.noise({ dur: 0.4, vol: 0.14, type: 'bandpass', fromHz: 360, toHz: 2400, q: 1.8, attack: 0.2, pink: true });
        } else {
            [392, 523.25, 659.25].forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz, dur: 0.26, vol: 0.11, delay: i * 0.055 }));
        }
    },

    parryRing() {
        if (!this.ctx && this.sfx) this.initGraph(this.sfx);
        if (!this.ctx || !this.sfxBus || !this.sfxEnabled) return;
        this.stats.sfxPlayed++;
        this.noise({ dur: 0.07, vol: 0.24, type: 'highpass', fromHz: 3800 });
        [1046.5, 1567.98, 2093, 2637.02].forEach((hz, i) => {
            this.osc({ type: 'sine', from: hz, to: hz * 1.008, dur: 0.56 - i * 0.06, vol: 0.15 - i * 0.02, delay: i * 0.024 });
        });
    },

    phaseShift() {
        if (!this.ctx && this.sfx) this.initGraph(this.sfx);
        if (!this.ctx || !this.sfxBus || !this.sfxEnabled) return;
        this.stats.sfxPlayed++;
        this.osc({ type: 'sine', from: 110, to: 30, dur: 0.65, vol: 0.52 });
        [130.81, 196, 261.63, 311.13].forEach((hz, i) => {
            this.osc({ type: 'triangle', from: hz * 0.96, to: hz, dur: 0.72, vol: 0.16, delay: 0.06 + i * 0.055 });
        });
        this.noise({ dur: 0.58, vol: 0.24, delay: 0.08, type: 'bandpass', fromHz: 900, toHz: 3200, q: 1.2, attack: 0.08, pink: true });
    },

    koBoom(isBoss = false) {
        if (!this.ctx && this.sfx) this.initGraph(this.sfx);
        if (!this.ctx || !this.sfxBus || !this.sfxEnabled) return;
        this.stats.sfxPlayed++;
        this.osc({ type: 'sine', from: isBoss ? 128 : 148, to: 26, dur: isBoss ? 0.68 : 0.44, vol: isBoss ? 0.58 : 0.46 });
        this.noise({ dur: isBoss ? 0.48 : 0.28, vol: 0.34, type: 'lowpass', fromHz: 2600, toHz: 240, pink: true });
        const bell = isBoss ? [587.33, 880, 1174.66, 1760] : [587.33, 880, 1174.66];
        bell.forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz, dur: isBoss ? 0.85 : 0.52, vol: 0.13, delay: 0.06 + i * 0.04 }));
    },

    stanceShift(stance = 'log') {
        if (!this.ctx && this.sfx) this.initGraph(this.sfx);
        if (!this.ctx || !this.sfxBus || !this.sfxEnabled) return;
        this.stats.sfxPlayed++;
        if (stance === 'pebble') {
            this.osc({ type: 'sine', from: 140, to: 58, dur: 0.2, vol: 0.3 });
            [293.66, 440, 587.33].forEach((hz, i) => this.osc({ type: 'triangle', from: hz, to: hz, dur: 0.28, vol: 0.12, delay: 0.03 + i * 0.04 }));
        } else if (stance === 'log') {
            [523.25, 659.25, 783.99, 1046.5].forEach((hz, i) => this.osc({ type: 'sine', from: hz, to: hz * 1.004, dur: 0.55, vol: 0.11, delay: i * 0.045 }));
        } else if (stance === 'spasm') {
            this.osc({ type: 'triangle', from: 340, to: 1120, dur: 0.22, vol: 0.16 });
            this.noise({ dur: 0.16, vol: 0.14, type: 'highpass', fromHz: 3200 });
        } else {
            this.osc({ type: 'sine', from: 135, to: 38, dur: 0.42, vol: 0.42 });
            this.noise({ dur: 0.36, vol: 0.26, type: 'bandpass', fromHz: 480, toHz: 2800, q: 1.1, pink: true });
        }
    },

    cardDeal(count = 4) {
        if (!this.ctx || !this.sfxBus || !this.sfxEnabled) return;
        this.stats.sfxPlayed++;
        const n = Math.min(5, Math.max(1, Number(count) || 3));
        for (let i = 0; i < n; i++) {
            this.noise({ dur: 0.05, vol: 0.075, delay: i * 0.032, type: 'bandpass', fromHz: 1700 + i * 240, toHz: 3400, q: 1.8 });
        }
    },

    // Ultra-subtle tactile parchment brush when hovering cards in hand (throttled)
    cardHover() {
        const now = performance.now();
        if (now - (this._lastHover || 0) < 95) return;
        this._lastHover = now;
        if (!this.ctx || this.ctx.state !== 'running' || !this.sfxBus || !this.sfxEnabled) return;
        this.noise({ dur: 0.035, vol: 0.042, type: 'bandpass', fromHz: 2200, toHz: 3600, q: 2.0 });
    },

    // Lush FF9-inspired Victory Fanfare harp & wooden flute flourish (extra grand on S / S+ rank!)
    victoryFanfare(rank = 'A') {
        if (!this.ctx && this.sfx) this.initGraph(this.sfx);
        if (!this.ctx || !this.sfxBus || !this.sfxEnabled) return;
        this.stats.sfxPlayed++;
        const notes = (rank === 'S+' || rank === 'S')
            ? [523.25, 659.25, 783.99, 1046.5, 987.77, 1318.51]
            : [440, 554.37, 659.25, 880];
        notes.forEach((hz, i) => {
            this.osc({ type: 'sine', from: hz, to: hz * 1.003, dur: 0.48 + (i === notes.length - 1 ? 0.45 : 0), vol: 0.1, delay: 0.08 + i * 0.085, attack: 0.01 });
        });
    },

    // Crisp metallic coin clink for Monty's Shop purchases
    shopCoin() {
        if (!this.ctx && this.sfx) this.initGraph(this.sfx);
        if (!this.ctx || !this.sfxBus || !this.sfxEnabled) return;
        this.stats.sfxPlayed++;
        this.modalPing([[1760, 0.5], [2637, 0.3]], 0.01, 0.22, 0.14);
        this.modalPing([[2093, 0.5], [3136, 0.25]], 0.09, 0.34, 0.14);
    },

    // Lush FF9-inspired orchestral harp glissando + cello swell + celestial bells for Limit Breaks, Summons & Crown Fusions
    overdriveSwell(kind = 'limit') {
        if (!this.ctx && this.sfx) this.initGraph(this.sfx);
        if (!this.ctx || !this.sfxBus || !this.sfxEnabled) return;
        this.stats.sfxPlayed++;
        // Warm low cello/timpani bloom
        const rootHz = kind === 'crown' ? 110 : kind === 'dragon' ? 98 : kind === 'phoenix' ? 123.47 : 130.81;
        this.osc({ type: 'sine', from: rootHz * 0.96, to: rootHz, dur: 1.35, vol: 0.34, attack: 0.18 });
        this.osc({ type: 'triangle', from: rootHz * 1.5, to: rootHz * 1.5, dur: 1.2, vol: 0.14, delay: 0.08, attack: 0.22 });
        // Silk air rush shimmer
        this.noise({ dur: 0.95, vol: 0.12, type: 'bandpass', fromHz: 420, toHz: 3200, q: 1.5, attack: 0.24, pink: true });
        // Ascending medieval harp / celesta arpeggio
        const scale = kind === 'crown'
            ? [440, 554.37, 659.25, 880, 1108.73, 1318.51, 1760]
            : kind === 'duo'
                ? [293.66, 369.99, 440, 587.33, 739.99, 880, 1174.66]
                : kind === 'dragon' || kind === 'hex'
                    ? [293.66, 349.23, 440, 523.25, 659.25, 880, 1046.5]
                    : [329.63, 392, 493.88, 659.25, 783.99, 987.77, 1318.51];
        scale.forEach((hz, i) => {
            this.osc({ type: 'sine', from: hz, to: hz * 1.003, dur: 0.72 + i * 0.05, vol: 0.11 - i * 0.006, delay: 0.06 + i * 0.065, attack: 0.008 });
            if (i >= 4) {
                this.osc({ type: 'triangle', from: hz * 2, to: hz * 2, dur: 0.45, vol: 0.038, delay: 0.08 + i * 0.065, attack: 0.006 });
            }
        });
    },

    // ── PART IV–X BESPOKE FF9-STYLE LAYERED FOLEY SFX ─────────────────────────
    _canPlaySfx() {
        if (!this.ctx && this.sfx) this.initGraph(this.sfx);
        if (!this.ctx || this.ctx.state === 'closed' || !this.sfxBus || !this.sfxEnabled) return false;
        if (this.sfx && Number.isFinite(this.sfx.masterVol) && this.sfx.masterVol <= 0) return false;
        return true;
    },

    // 1. Deep medieval brass chord swell + low timpani boom + resonant golden porcelain gong shimmer
    bossPhase2Awaken() {
        if (!this._canPlaySfx()) return;
        this.stats.sfxPlayed++;
        // Low kettle-drum timpani boom + felt mallet body
        this.osc({ type: 'sine', from: 118, to: 32, dur: 0.72, vol: 0.5, attack: 0.006 });
        this.osc({ type: 'triangle', from: 176, to: 65, dur: 0.36, vol: 0.17, attack: 0.008, filterHz: 320 });
        this.noise({ dur: 0.24, vol: 0.24, type: 'lowpass', fromHz: 780, toHz: 180, pink: true });
        // Deep noble C-minor medieval brass chord swell (warm low-passed triangles + fundamental sines)
        const brassChord = [65.41, 98.0, 130.81, 155.56, 196.0];
        brassChord.forEach((hz, i) => {
            this.osc({
                type: 'triangle',
                from: hz * 0.986,
                to: hz,
                dur: 1.28,
                vol: i < 2 ? 0.14 : 0.105,
                delay: 0.04 + i * 0.028,
                attack: 0.24,
                filterHz: 760 + i * 110,
                q: 0.9
            });
            this.osc({
                type: 'sine',
                from: hz,
                to: hz * 1.002,
                dur: 1.18,
                vol: 0.065,
                delay: 0.06 + i * 0.025,
                attack: 0.22
            });
        });
        // Resonant golden porcelain gong shimmer + airy chapel wash
        this.modalPing(
            [[392.0, 0.45], [587.33, 0.34], [932.33, 0.25], [1480.0, 0.19], [2217.46, 0.13], [3135.96, 0.08]],
            0.1,
            1.22,
            0.19
        );
        this.modalPing(
            [[1567.98, 0.42], [2349.32, 0.28], [3520.0, 0.15]],
            0.22,
            0.92,
            0.11
        );
        this.noise({ dur: 0.7, vol: 0.14, delay: 0.12, type: 'bandpass', fromHz: 620, toHz: 2600, q: 1.2, attack: 0.22, pink: true });
    },

    // 2. Tense metallic crosshair double-ping chime when an enemy locks onto an ally
    allyTargeted() {
        if (!this._canPlaySfx()) return;
        this.stats.sfxPlayed++;
        // First reticle snap + crisp steel ping
        this.noise({ dur: 0.018, vol: 0.12, type: 'bandpass', fromHz: 2900, q: 4.0 });
        this.modalPing([[1318.51, 0.54], [2637.02, 0.28], [3951.07, 0.12]], 0.002, 0.19, 0.14);
        // Second tighter tension lock-in ping + subtle ominous pulse
        this.noise({ dur: 0.016, vol: 0.13, delay: 0.105, type: 'bandpass', fromHz: 3500, q: 4.5 });
        this.modalPing([[1567.98, 0.54], [2349.32, 0.24], [3135.96, 0.21], [4434.92, 0.08]], 0.105, 0.34, 0.16);
        this.osc({ type: 'sine', from: 185.0, to: 146.83, dur: 0.22, vol: 0.11, delay: 0.105, attack: 0.008 });
    },

    // 3. Dramatic somber descending harp/bell toll when a companion is knocked out
    allyKo() {
        if (!this._canPlaySfx()) return;
        this.stats.sfxPlayed++;
        // Somber stone-chapel funeral bell toll + warm low cello sigh
        this.modalPing([[220.0, 0.52], [261.63, 0.24], [440.0, 0.32], [659.25, 0.16], [1046.5, 0.08]], 0.0, 1.32, 0.23);
        this.osc({ type: 'sine', from: 110.0, to: 82.41, dur: 0.92, vol: 0.23, attack: 0.03 });
        // Weeping descending medieval harp notes (E5 -> D5 -> C5 -> A4 -> E4)
        const lament = [659.25, 587.33, 523.25, 440.0, 329.63];
        lament.forEach((hz, i) => {
            const at = 0.08 + i * 0.125;
            const dur = i === lament.length - 1 ? 0.85 : 0.44;
            this.osc({ type: 'sine', from: hz, to: hz * 0.992, dur, vol: 0.105 - i * 0.008, delay: at, attack: 0.007 });
            this.osc({ type: 'triangle', from: hz * 2, to: hz * 1.985, dur: 0.22, vol: 0.032, delay: at, attack: 0.005, filterHz: 1450 });
        });
        this.noise({ dur: 0.62, vol: 0.08, delay: 0.12, type: 'bandpass', fromHz: 950, toHz: 320, q: 1.4, attack: 0.12, pink: true });
    },

    // 4. Iconic shimmering ascending FF9 Phoenix Down harp arpeggio + warm airy pad lift
    phoenixRevive() {
        if (!this._canPlaySfx()) return;
        this.stats.sfxPlayed++;
        // Warm golden Dmaj9 airy pad lift
        [146.83, 220.0, 369.99, 440.0].forEach((hz, i) => {
            this.osc({ type: 'triangle', from: hz * 0.995, to: hz, dur: 1.32, vol: 0.075, delay: i * 0.035, attack: 0.26, filterHz: 1450 });
            this.osc({ type: 'sine', from: hz, to: hz * 1.003, dur: 1.25, vol: 0.065, delay: 0.02 + i * 0.035, attack: 0.24 });
        });
        // Rising golden feather breeze
        this.noise({ dur: 0.7, vol: 0.11, delay: 0.04, type: 'bandpass', fromHz: 480, toHz: 3400, q: 1.5, attack: 0.24, pink: true });
        // Shimmering ascending FF9 harp glissando + upper celesta sparkles
        const arp = [293.66, 369.99, 440.0, 554.37, 587.33, 739.99, 880.0, 1174.66, 1479.98];
        arp.forEach((hz, i) => {
            const at = 0.04 + i * 0.068;
            this.osc({ type: 'sine', from: hz, to: hz * 1.003, dur: 0.68 + i * 0.04, vol: 0.105 - i * 0.004, delay: at, attack: 0.006 });
            if (i >= 4) {
                this.osc({ type: 'sine', from: hz * 2, to: hz * 2.004, dur: 0.44, vol: 0.034, delay: at + 0.012, attack: 0.005 });
            }
        });
        // Celestial golden bell bloom at apex
        this.modalPing([[1174.66, 0.45], [1760.0, 0.3], [2349.32, 0.19]], 0.64, 0.84, 0.13);
    },

    // 5. Tactile bubbly glass glug followed by a gentle restorative chime sparkle
    potionDrink() {
        if (!this._canPlaySfx()) return;
        this.stats.sfxPlayed++;
        // Soft cork pop + delicate glass vial clink
        this.osc({ type: 'sine', from: 240, to: 520, dur: 0.045, vol: 0.14, attack: 0.004 });
        this.modalPing([[2240, 0.5], [3580, 0.28]], 0.015, 0.12, 0.09);
        // Three tactile bubbly liquid glugs + effervescent pops
        this.liquidGlug(270, 0.07, 0.2);
        this.liquidGlug(340, 0.18, 0.22);
        this.liquidGlug(310, 0.29, 0.18);
        this.osc({ type: 'sine', from: 560, to: 1120, dur: 0.038, vol: 0.075, delay: 0.24 });
        this.osc({ type: 'sine', from: 740, to: 1420, dur: 0.038, vol: 0.07, delay: 0.34 });
        // Gentle restorative celesta sparkle
        [659.25, 783.99, 1046.5, 1318.51].forEach((hz, i) => {
            this.osc({ type: 'sine', from: hz, to: hz * 1.003, dur: 0.42 + (i === 3 ? 0.2 : 0), vol: 0.095, delay: 0.36 + i * 0.055, attack: 0.007 });
        });
    },

    // 6. Crystalline glass-and-steel ward resonance chime (+10 Emergency Block)
    aegisFlask() {
        if (!this._canPlaySfx()) return;
        this.stats.sfxPlayed++;
        // Crystalline flask snap + quick ward elixir swirl
        this.modalPing([[2480, 0.5], [3720, 0.3], [5240, 0.15]], 0.0, 0.18, 0.13);
        this.liquidGlug(360, 0.04, 0.14);
        // Solid forged steel ward lock thump
        this.osc({ type: 'sine', from: 162, to: 68, dur: 0.18, vol: 0.3, delay: 0.11 });
        this.noise({ dur: 0.09, vol: 0.14, delay: 0.11, type: 'bandpass', fromHz: 1400, toHz: 2800, q: 2.0, pink: true });
        // Resonant glass-and-steel protective ward chime + crystalline halo
        this.modalPing([[587.33, 0.48], [880.0, 0.36], [1174.66, 0.28], [1760.0, 0.2], [2637.02, 0.12]], 0.12, 0.78, 0.18);
        [1174.66, 1760.0, 2349.32].forEach((hz, i) => {
            this.osc({ type: 'sine', from: hz, to: hz * 1.002, dur: 0.56, vol: 0.075, delay: 0.18 + i * 0.045, attack: 0.008 });
        });
    },

    // 7. Crisp zippy arpeggio + subtle steam-hiss burst (+2 Energy & Draw 1)
    espressoShot() {
        if (!this._canPlaySfx()) return;
        this.stats.sfxPlayed++;
        // Ceramic demitasse clink + crisp espresso steam-wand hiss burst
        this.modalPing([[2080, 0.5], [3320, 0.28]], 0.0, 0.11, 0.11);
        this.noise({ dur: 0.22, vol: 0.14, delay: 0.02, type: 'bandpass', fromHz: 2400, toHz: 4800, q: 1.8, attack: 0.025, pink: true });
        // Zippy energizing ascending arpeggio
        const zip = [523.25, 659.25, 783.99, 987.77, 1318.51, 1567.98];
        zip.forEach((hz, i) => {
            const at = 0.06 + i * 0.036;
            this.osc({ type: 'sine', from: hz, to: hz * 1.004, dur: i === zip.length - 1 ? 0.38 : 0.16, vol: 0.095, delay: at, attack: 0.004 });
            if (i >= 4) {
                this.osc({ type: 'triangle', from: hz * 1.5, to: hz * 1.5, dur: 0.22, vol: 0.036, delay: at, attack: 0.004, filterHz: 2600 });
            }
        });
        // Crisp card-draw parchment flick accent
        this.noise({ dur: 0.06, vol: 0.09, delay: 0.24, type: 'bandpass', fromHz: 1800, toHz: 3400, q: 1.8, pink: true });
    },

    // 8. Metallic anvil hammer ring + bright harmonic quench hiss (Rest Nook Card Smith ★)
    campfireSmith() {
        if (!this._canPlaySfx()) return;
        this.stats.sfxPlayed++;
        // Strike 1: quick forge setting tap
        this.osc({ type: 'sine', from: 190, to: 78, dur: 0.09, vol: 0.22 });
        this.modalPing([[1396.91, 0.48], [2180.0, 0.34], [3480.0, 0.2]], 0.002, 0.24, 0.15);
        // Strike 2: decisive master hammer strike + singing iron anvil ring
        this.osc({ type: 'sine', from: 155, to: 58, dur: 0.16, vol: 0.34, delay: 0.15 });
        this.noise({ dur: 0.035, vol: 0.18, delay: 0.15, type: 'highpass', fromHz: 3200 });
        this.modalPing([[1174.66, 0.52], [1760.0, 0.36], [2793.83, 0.24], [4186.0, 0.14]], 0.152, 0.82, 0.22);
        // Bright harmonic quench hiss + hot water bubble
        this.noise({ dur: 0.52, vol: 0.19, delay: 0.34, type: 'bandpass', fromHz: 4200, toHz: 1600, q: 1.1, attack: 0.025, pink: true });
        this.liquidGlug(380, 0.38, 0.12);
        // Triumphant ★ forge upgrade harmonic shimmer
        [880.0, 1174.66, 1760.0].forEach((hz, i) => {
            this.osc({ type: 'sine', from: hz, to: hz * 1.003, dur: 0.48 + (i === 2 ? 0.22 : 0), vol: 0.085, delay: 0.42 + i * 0.055, attack: 0.008 });
        });
    },

    resolveFightMode() {
        try {
            if (typeof S === 'undefined') return 'fight';
            if (S.mapCurrent === 'n14' || S.enemy?.name?.includes('Goldie')) return 'palace';
            if (S.mapCurrent === 'n11') return 'baths';
            if (S.enemy?.isBoss || S.enemy?.name === 'The Hush' || S.enemy?.name === 'The Mega Cat') return 'boss';
            return 'fight';
        } catch {
            return 'fight';
        }
    },

    resolveCorridorMode() {
        try {
            if (typeof S === 'undefined') return 'smallIntestine';
            if (S.mapCurrent === 'n14') return 'palace';
            if (S.mapCurrent === 'n11') return 'baths';
            return S._corridorRegion || 'smallIntestine';
        } catch {
            return 'smallIntestine';
        }
    },

    install(sfxObj) {
        if (this.installed || !sfxObj) return;
        this.installed = true;
        this.sfx = sfxObj;
        const engine = this;

        sfxObj.soundscape = engine;
        sfxObj.musicMode = engine.mode;

        sfxObj.init = function () { engine.initGraph(this); };
        sfxObj.startAmbientLoop = function () { engine.initGraph(this); };
        sfxObj.startChipMusic = function () { engine.startSequencer(); };
        sfxObj.setMusicMode = function (mode = 'house') {
            engine.setMode(mode);
            if (!engine.ctx) engine.initGraph(this);
        };
        sfxObj.setVolume = function (v) {
            const val = Number(v);
            this.masterVol = Number.isFinite(val) ? Math.max(0, Math.min(1, val)) : this.masterVol;
            if (engine.masterGain && engine.ctx) {
                engine.masterGain.gain.setTargetAtTime(this.masterVol, engine.ctx.currentTime, 0.025);
            }
        };
        sfxObj.setIntensity = function (level) { engine.setIntensity(level); };
        sfxObj.setMusicEnabled = function (enabled) { engine.setMusicEnabled(enabled); };
        sfxObj.play = function (type, vol = 1) { engine.playSfx(type, vol); };
        sfxObj.combatStage = function (mode, inst, card, plan) { engine.combatStage(mode, inst, card, plan); };
        sfxObj.combatHit = function (scene, hit, i) { engine.combatHit(scene, hit, i); };
        sfxObj.cardThemeSfx = function (theme, sec) { engine.cardThemeSfx(theme, sec); };
        sfxObj.enemyStage = function (phase, strike, form) { engine.enemyStage(phase, strike, form); };
        sfxObj.enemyHit = function (beat, i, totalBeats) { engine.enemyHit(beat, i, totalBeats); };
        sfxObj.enemySupport = function (phase, support) { engine.enemySupport(phase, support); };
        sfxObj.parryRing = function () { engine.parryRing(); };
        sfxObj.phaseShift = function () { engine.phaseShift(); };
        sfxObj.koBoom = function (isBoss) { engine.koBoom(isBoss); };
        sfxObj.stanceShift = function (stance) { engine.stanceShift(stance); };
        sfxObj.cardDeal = function (count) { engine.cardDeal(count); };
        sfxObj.cardHover = function () { engine.cardHover(); };
        sfxObj.victoryFanfare = function (rank) { engine.victoryFanfare(rank); };
        sfxObj.shopCoin = function () { engine.shopCoin(); };
        sfxObj.overdriveSwell = function (kind) { engine.overdriveSwell(kind); };
        sfxObj.bossPhase2Awaken = function () { engine.bossPhase2Awaken(); };
        sfxObj.allyTargeted = function () { engine.allyTargeted(); };
        sfxObj.allyKo = function () { engine.allyKo(); };
        sfxObj.phoenixRevive = function () { engine.phoenixRevive(); };
        sfxObj.potionDrink = function () { engine.potionDrink(); };
        sfxObj.aegisFlask = function () { engine.aegisFlask(); };
        sfxObj.espressoShot = function () { engine.espressoShot(); };
        sfxObj.campfireSmith = function () { engine.campfireSmith(); };
        sfxObj.audioStats = function () {
            return {
                mode: engine.mode,
                style: 'ff9-medieval-lofi',
                intensity: engine.intensity,
                musicEnabled: engine.musicEnabled,
                masterVol: this.masterVol,
                ctxState: engine.ctx?.state || 'uninitialized',
                hasCompressor: !!engine.compressor,
                hasReverb: !!engine.reverbNode,
                hasVinyl: !!engine.vinylSource,
                ...engine.stats
            };
        };

        const unlock = () => {
            engine.initGraph(sfxObj);
            if (engine.ctx?.state === 'running') {
                window.removeEventListener('pointerdown', unlock, true);
                window.removeEventListener('keydown', unlock, true);
            }
        };
        window.addEventListener('pointerdown', unlock, { capture: true, passive: true });
        window.addEventListener('keydown', unlock, { capture: true, passive: true });
    }
};
window.Soundscape = Soundscape;
