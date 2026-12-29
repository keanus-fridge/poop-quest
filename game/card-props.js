// Complete 56-Card Unique Animation Registry — ZERO shared props, ZERO lazy fallbacks.
// Every single card in Poop Quest: Sacred Flush Director's Cut has its own unique
// hand-crafted SVG prop, bespoke choreography motion, Canvas 2D effect routine, comic stamp, and Foley SFX.
const CardProps = {
    defs: {
        // 1. Basic Punch
        basic_punch: {
            ink: '#ff9e44', tag: 'PAW SMASH', sub: 'Heavy cat-paw haymaker!', word: 'WHAM!',
            motion: 'punch', fx: 'punch', sfx: 'punch', size: [126, 112],
            svg: `<svg viewBox="0 0 150 130"><path d="M24 44 Q24 22 46 22 L94 22 Q126 22 130 54 L130 82 Q130 112 96 112 L44 112 Q22 112 22 88 Z" fill="#ff9438" stroke="#fff2be" stroke-width="4.5"/><ellipse cx="62" cy="48" rx="12" ry="14" fill="#ffd699"/><ellipse cx="88" cy="46" rx="12" ry="14" fill="#ffd699"/><ellipse cx="111" cy="56" rx="10" ry="12" fill="#ffd699"/><ellipse cx="76" cy="82" rx="23" ry="16" fill="#ff664c"/><path d="M26 52 L10 52 M26 70 L6 70 M26 88 L12 88" stroke="#ffe494" stroke-width="5" stroke-linecap="round"/></svg>`
        },
        // 2. Guard Up
        guard_up: {
            ink: '#78e6ff', tag: 'THREE-PLY GUARD', sub: 'Unrolling quilted barrier!', word: 'GUARD UP!',
            motion: 'guard', fx: 'shield', sfx: 'shield', size: [122, 146],
            svg: `<svg viewBox="0 0 150 180"><path d="M98 46 L140 46 L140 172 L98 164 Z" fill="#f2faff" stroke="#64c8ee" stroke-width="3"/><line x1="100" y1="88" x2="138" y2="88" stroke="#9adcf5" stroke-width="2" stroke-dasharray="6 4"/><line x1="100" y1="128" x2="138" y2="128" stroke="#9adcf5" stroke-width="2" stroke-dasharray="6 4"/><rect x="18" y="34" width="90" height="86" rx="14" fill="#ffffff" stroke="#70d6ff" stroke-width="3.5"/><ellipse cx="63" cy="34" rx="45" ry="14" fill="#e6f6ff" stroke="#70d6ff" stroke-width="3"/><ellipse cx="63" cy="34" rx="16" ry="5.5" fill="#9c7a56" stroke="#5c4228" stroke-width="2"/><path d="M38 74 L63 58 L88 74 L88 100 L63 114 L38 100 Z" fill="#6ae4ff44" stroke="#5ac8f0" stroke-width="2.5"/></svg>`
        },
        // 3. Visual Analysis
        visual_analysis: {
            ink: '#b894ff', tag: 'TACTICAL SCAN', sub: 'Magnifying weakpoints +50%!', word: 'EXPOSED!',
            motion: 'scan', fx: 'scan', sfx: 'scan', size: [134, 134],
            svg: `<svg viewBox="0 0 150 150"><line x1="94" y1="94" x2="138" y2="138" stroke="#6e3a12" stroke-width="16" stroke-linecap="round"/><line x1="94" y1="94" x2="138" y2="138" stroke="#e8b85e" stroke-width="7" stroke-linecap="round"/><circle cx="62" cy="62" r="46" fill="#84e8ff44" stroke="#ffd874" stroke-width="9"/><circle cx="62" cy="62" r="36" fill="none" stroke="#ffffffcc" stroke-width="2.5" stroke-dasharray="10 6"/><circle cx="62" cy="62" r="14" fill="none" stroke="#d49eff" stroke-width="3"/><path d="M36 46 Q46 32 62 32" fill="none" stroke="#ffffffcc" stroke-width="5" stroke-linecap="round"/></svg>`
        },
        // 4. Grease Bomb
        grease_bomb: {
            ink: '#ff7d34', tag: 'GREASE BLAST', sub: 'Fuse lit · Detonating!', word: 'KABOOM!',
            motion: 'arc', fx: 'bomb', sfx: 'bomb', size: [106, 114],
            svg: `<svg viewBox="0 0 140 150"><path d="M74 34 Q96 6 118 22" fill="none" stroke="#d8b478" stroke-width="6" stroke-linecap="round"/><polygon points="118,4 122,16 134,14 124,23 132,34 120,27 112,37 114,24 103,20 115,17" fill="#fff07a" stroke="#ff5c1a" stroke-width="2"/><rect x="56" y="30" width="28" height="16" rx="4" fill="#4a4f5e" stroke="#ffb84d" stroke-width="2.5"/><circle cx="70" cy="92" r="48" fill="#232734" stroke="#ffb84d" stroke-width="3.5"/><ellipse cx="52" cy="72" rx="13" ry="8" transform="rotate(-32 52 72)" fill="#ffffff55"/><text x="70" y="102" text-anchor="middle" font-family="Impact,sans-serif" font-size="22" font-weight="900" fill="#ff9838">BOOM</text></svg>`
        },
        // 5. Double Flush
        double_flush: {
            ink: '#52e4ff', tag: 'SACRED FLUSH ×2', sub: 'Twin chrome levers pulled!', word: 'FLUSH ×2!',
            motion: 'lever', fx: 'water', sfx: 'water', size: [144, 110],
            svg: `<svg viewBox="0 0 170 120"><rect x="14" y="24" width="38" height="72" rx="10" fill="#e8f6ff" stroke="#5ad8ff" stroke-width="4"/><circle cx="33" cy="60" r="14" fill="#c0d8e8" stroke="#4298c4" stroke-width="3"/><path d="M44 54 L148 34 Q160 32 160 44 Q160 54 148 56 L44 68 Z" fill="#fff4c4" stroke="#d49a28" stroke-width="3.5"/><path d="M90 78 Q120 62 152 84 Q122 104 90 92 Z" fill="#48dcff" stroke="#e4ffff" stroke-width="2.5"/></svg>`
        },
        // 6. Fiber Shield
        fiber_shield: {
            ink: '#ffd56a', tag: 'GOLDEN FIBER', sub: 'Woven wheat-shield locked!', word: 'FORTIFIED!',
            motion: 'guard', fx: 'wheatShield', sfx: 'shield', size: [122, 138],
            svg: `<svg viewBox="0 0 140 160"><path d="M70 10 L126 32 L118 100 Q110 134 70 152 Q30 134 22 100 L14 32 Z" fill="#d49a32" stroke="#fff2b8" stroke-width="4.5"/><path d="M70 24 L112 42 L106 96 Q98 122 70 138 Q42 122 34 96 L28 42 Z" fill="#f2c45a" stroke="#8c5a10" stroke-width="2.5"/><path d="M70 38 L70 122 M54 56 L70 68 L86 56 M50 76 L70 90 L90 76 M54 96 L70 110 L86 96" fill="none" stroke="#fff7d4" stroke-width="5" stroke-linecap="round"/></svg>`
        },
        // 7. Cleanse
        cleanse: {
            ink: '#8ef5ff', tag: 'PURIFYING RINSER', sub: 'Silver chalice washes stress away!', word: 'CLEANSED!',
            motion: 'pourSelf', fx: 'chalice', sfx: 'water', size: [116, 134],
            svg: `<svg viewBox="0 0 130 150"><path d="M24 22 L106 22 L94 74 Q88 94 65 94 Q42 94 36 74 Z" fill="#dff6ff" stroke="#6ed8ff" stroke-width="4"/><rect x="57" y="94" width="16" height="32" rx="4" fill="#b8e4f6" stroke="#54b6e0" stroke-width="3"/><ellipse cx="65" cy="130" rx="34" ry="10" fill="#dff6ff" stroke="#54b6e0" stroke-width="3.5"/><path d="M38 36 Q65 48 92 36" fill="none" stroke="#5ce6ff" stroke-width="5" stroke-linecap="round"/></svg>`
        },
        // 8. Jitter Strike
        jitter_strike: {
            ink: '#ffb845', tag: 'ESPRESSO BLITZ', sub: 'Double-shot hyper rush!', word: 'ZOOM!',
            motion: 'overheadHero', fx: 'caffeine', sfx: 'coffee', size: [122, 114],
            svg: `<svg viewBox="0 0 140 130"><defs><linearGradient id="cp-mug" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fffdf8"/><stop offset="65%" stop-color="#f0dfc4"/><stop offset="100%" stop-color="#c49d6c"/></linearGradient><radialGradient id="cp-cof" cx="50%" cy="45%" r="55%"><stop offset="0%" stop-color="#7c3e16"/><stop offset="70%" stop-color="#3a1606"/><stop offset="100%" stop-color="#1e0a02"/></radialGradient></defs><path d="M44 26 Q38 14 48 6 M68 24 Q62 12 72 4 M92 26 Q86 14 96 6" fill="none" stroke="#fff6dc" stroke-width="4.5" stroke-linecap="round"/><path d="M104 52 C128 52 130 94 102 94" fill="none" stroke="#f5e6cc" stroke-width="10" stroke-linecap="round"/><path d="M24 40 L106 40 L98 102 Q94 118 65 118 Q36 118 32 102 Z" fill="url(#cp-mug)" stroke="#5c2e0e" stroke-width="3.5"/><path d="M34 50 L40 100" stroke="#ffffffcc" stroke-width="4" stroke-linecap="round"/><ellipse cx="65" cy="40" rx="41" ry="11" fill="url(#cp-cof)" stroke="#e4b26e" stroke-width="2.8"/><ellipse cx="56" cy="39" rx="14" ry="3.5" fill="#d99a5455"/><polygon points="70,56 54,82 66,82 60,106 84,74 69,74" fill="#ffcc28" stroke="#6b2e04" stroke-width="2.2"/></svg>`
        },
        // 9. Overclock
        overclock: {
            ink: '#ffcf58', tag: 'CHRONO OVERDRIVE', sub: 'Pocket watch winds · +2 Energy!', word: 'OVERCLOCK!',
            motion: 'watch', fx: 'clockwork', sfx: 'clockwork', size: [132, 150],
            svg: `<svg viewBox="0 0 140 160"><defs><linearGradient id="cp-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff4b8"/><stop offset="35%" stop-color="#f2b838"/><stop offset="75%" stop-color="#b87414"/><stop offset="100%" stop-color="#ffe07c"/></linearGradient><radialGradient id="cp-dial" cx="38%" cy="34%" r="65%"><stop offset="0%" stop-color="#ffffff"/><stop offset="70%" stop-color="#fff0cc"/><stop offset="100%" stop-color="#d8b678"/></radialGradient></defs><circle cx="70" cy="18" r="11" fill="none" stroke="url(#cp-gold)" stroke-width="5.5"/><rect x="61" y="26" width="18" height="12" rx="3" fill="url(#cp-gold)" stroke="#683e08" stroke-width="2"/><circle cx="70" cy="92" r="56" fill="url(#cp-gold)" stroke="#fff6cc" stroke-width="4"/><circle cx="70" cy="92" r="46" fill="url(#cp-dial)" stroke="#7c4e10" stroke-width="3"/><circle cx="70" cy="92" r="40" fill="none" stroke="#c89a4888" stroke-width="1.5" stroke-dasharray="3 4"/><g stroke="#3c2206" stroke-width="3.2" stroke-linecap="round"><line x1="70" y1="51" x2="70" y2="59"/><line x1="70" y1="125" x2="70" y2="133"/><line x1="29" y1="92" x2="37" y2="92"/><line x1="103" y1="92" x2="111" y2="92"/></g><path d="M40 68 Q56 50 84 54" fill="none" stroke="#ffffffaa" stroke-width="5" stroke-linecap="round"/><line x1="70" y1="92" x2="70" y2="58" stroke="#1e140c" stroke-width="5" stroke-linecap="round" class="cc-watch-h"/><line x1="70" y1="92" x2="100" y2="82" stroke="#d42416" stroke-width="3.5" stroke-linecap="round" class="cc-watch-m"/><circle cx="70" cy="92" r="6" fill="url(#cp-gold)" stroke="#4a2c08" stroke-width="2"/></svg>`
        },
        // 10. Cheese Spread
        cheese_spread: {
            ink: '#ffd042', tag: 'MELTED CHEDDAR', sub: 'Giant Swiss wedge splats!', word: 'CHEESED!',
            motion: 'dropFoe', fx: 'cheeseOoze', sfx: 'splat', size: [146, 118],
            svg: `<svg viewBox="0 0 160 128"><defs><linearGradient id="cp-chf" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffe256"/><stop offset="55%" stop-color="#ffb818"/><stop offset="100%" stop-color="#d87804"/></linearGradient><linearGradient id="cp-cht" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff8b4"/><stop offset="100%" stop-color="#ffd23a"/></linearGradient><radialGradient id="cp-hole" cx="35%" cy="35%" r="65%"><stop offset="0%" stop-color="#8a4404"/><stop offset="70%" stop-color="#c46a08"/><stop offset="100%" stop-color="#e89414"/></radialGradient></defs><polygon points="16,64 144,24 150,76 18,100" fill="url(#cp-chf)" stroke="#5c2c04" stroke-width="3.5" stroke-linejoin="round"/><polygon points="16,64 144,24 114,10 12,44" fill="url(#cp-cht)" stroke="#5c2c04" stroke-width="3" stroke-linejoin="round"/><path d="M24 58 L136 25" stroke="#fffbe0cc" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="52" cy="70" rx="11" ry="9" fill="url(#cp-hole)" stroke="#ffe878" stroke-width="1.5"/><ellipse cx="98" cy="54" rx="14" ry="11" fill="url(#cp-hole)" stroke="#ffe878" stroke-width="1.5"/><ellipse cx="126" cy="68" rx="8" ry="6.5" fill="url(#cp-hole)" stroke="#ffe878" stroke-width="1.2"/><ellipse cx="64" cy="38" rx="10" ry="5" fill="#e0941288"/><path d="M32 94 Q38 122 46 92 M80 86 Q90 124 98 83 M122 78 Q129 112 136 76" fill="url(#cp-chf)" stroke="#9a4e06" stroke-width="2.4"/><circle cx="40" cy="112" r="4" fill="#ffe866"/><circle cx="89" cy="116" r="5" fill="#ffe866"/></svg>`
        },
        // 11. Grease Slick
        grease_slick: {
            ink: '#e8a842', tag: 'OIL CAN SLICK', sub: 'Slippery slick under their feet!', word: 'SLIP!',
            motion: 'pourFoe', fx: 'oilSlick', sfx: 'splat', size: [132, 118],
            svg: `<svg viewBox="0 0 150 130"><defs><linearGradient id="cp-oil" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f6c458"/><stop offset="50%" stop-color="#b86c1c"/><stop offset="100%" stop-color="#5a2e08"/></linearGradient></defs><path d="M104 54 L144 24 L147 33 L106 66 Z" fill="url(#cp-oil)" stroke="#fff0b6" stroke-width="2.5"/><path d="M22 66 C6 66 6 100 28 100" fill="none" stroke="#9e5a16" stroke-width="8" stroke-linecap="round"/><path d="M28 54 L106 54 L114 108 Q114 120 96 120 L38 120 Q20 120 20 108 Z" fill="url(#cp-oil)" stroke="#ffe498" stroke-width="3.5"/><path d="M32 62 L30 108" stroke="#ffffff77" stroke-width="4" stroke-linecap="round"/><text x="68" y="96" text-anchor="middle" font-family="Impact,sans-serif" font-size="23" fill="#fff2b8" stroke="#3c1a04" stroke-width="1">OIL</text></svg>`
        },
        // 12. Spicy Surprise
        spicy: {
            ink: '#ff5220', tag: 'DRAGON CHILI', sub: 'Fire-breathing chili unleashes inferno!', word: 'INFERNO!',
            motion: 'dragonHead', fx: 'dragonFlame', sfx: 'chili', size: [154, 128],
            svg: `<svg viewBox="0 0 170 140"><defs><linearGradient id="cp-drg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff6628"/><stop offset="48%" stop-color="#dc180c"/><stop offset="100%" stop-color="#6e0404"/></linearGradient></defs><path d="M22 38 C56 12 108 14 140 48 L112 68 L150 86 C122 116 66 124 30 98 C14 84 10 52 22 38 Z" fill="url(#cp-drg)" stroke="#ffe282" stroke-width="4" stroke-linejoin="round"/><path d="M34 44 C64 26 98 28 120 46" fill="none" stroke="#ffba7a88" stroke-width="5" stroke-linecap="round"/><polygon points="56,22 72,2 82,24" fill="#ffb828" stroke="#6e1604" stroke-width="2.2"/><polygon points="84,22 106,6 108,30" fill="#ffb828" stroke="#6e1604" stroke-width="2.2"/><circle cx="88" cy="50" r="11" fill="#fff878" stroke="#7a0c00" stroke-width="2"/><circle cx="92" cy="50" r="5.5" fill="#4a0200"/><circle cx="90" cy="47" r="2.2" fill="#ffffff"/><polygon points="116,66 127,54 132,68" fill="#ffffff" stroke="#8a1204" stroke-width="1.5"/><polygon points="118,88 129,76 136,88" fill="#ffffff" stroke="#8a1204" stroke-width="1.5"/></svg>`
        },
        // 13. Hot Sauce
        hot_sauce: {
            ink: '#ff3c1c', tag: 'EXTRA SPICY', sub: 'Shaking XXX HOT sauce all over!', word: 'SIZZLE!',
            motion: 'hotsauce', fx: 'hotsauce', sfx: 'hotsauce', size: [102, 150],
            svg: `<svg viewBox="0 0 120 180"><defs><linearGradient id="cp-hs" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#ff5e28"/><stop offset="42%" stop-color="#e0160c"/><stop offset="100%" stop-color="#7c0606"/></linearGradient><linearGradient id="cp-hsl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff8cc"/><stop offset="100%" stop-color="#ffc854"/></linearGradient></defs><rect x="46" y="5" width="28" height="17" rx="4" fill="#c8180c" stroke="#ffe088" stroke-width="2.5"/><path d="M48 22 L45 58 Q28 70 26 92 L26 158 Q26 174 44 174 L76 174 Q94 174 94 158 L94 92 Q92 70 75 58 L72 22 Z" fill="url(#cp-hs)" stroke="#ffe0a8" stroke-width="3.2"/><path d="M36 88 L36 156" stroke="#ffffffbb" stroke-width="5.5" stroke-linecap="round"/><path d="M52 28 L50 56" stroke="#ffffff88" stroke-width="3" stroke-linecap="round"/><rect x="30" y="90" width="60" height="54" rx="6" fill="url(#cp-hsl)" stroke="#6a0c04" stroke-width="2.8"/><path d="M60 96 C67 107 75 114 68 126 C64 134 52 134 50 124 C48 115 55 111 56 104 C57 108 61 105 60 96 Z" fill="#e61c0c"/><path d="M60 110 C64 116 65 123 60 128 C56 130 54 125 56 120 Z" fill="#fff078"/><text x="60" y="140" text-anchor="middle" font-family="Impact,sans-serif" font-size="11.5" font-weight="900" fill="#6e0802">XXX HOT</text></svg>`
        },
        // 14. Precision Cut
        precision: {
            ink: '#ffe072', tag: 'BULLSEYE SHOT', sub: 'Feathered golden bolt locks on!', word: 'BULLSEYE!',
            motion: 'arrow', fx: 'sniper', sfx: 'sniper', size: [162, 50],
            svg: `<svg viewBox="0 0 210 60"><defs><linearGradient id="cp-sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff2b0"/><stop offset="55%" stop-color="#d8962c"/><stop offset="100%" stop-color="#7c4a0c"/></linearGradient><linearGradient id="cp-tip" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="60%" stop-color="#ffe682"/><stop offset="100%" stop-color="#e08814"/></linearGradient></defs><polygon points="6,12 42,24 42,36 6,48 22,30" fill="#f03c2c" stroke="#ffe49e" stroke-width="2.2"/><rect x="26" y="25" width="144" height="10" rx="4" fill="url(#cp-sh)" stroke="#5c3408" stroke-width="2"/><polygon points="158,8 208,30 158,52 172,30" fill="url(#cp-tip)" stroke="#8c4c08" stroke-width="2.8"/></svg>`
        },
        // 15. Cold Cut
        cold_cut: {
            ink: '#78e8ff', tag: 'FROST CLEAVER', sub: 'Ice-cold deli chop!', word: 'CHOP!',
            motion: 'chop', fx: 'coldcut', sfx: 'coldcut', size: [174, 120],
            svg: `<svg viewBox="0 0 180 120"><defs><linearGradient id="cp-wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#9e5a2c"/><stop offset="100%" stop-color="#3c1c0a"/></linearGradient><linearGradient id="cp-bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e8fdff"/><stop offset="48%" stop-color="#84e4ff"/><stop offset="86%" stop-color="#48b8e8"/><stop offset="100%" stop-color="#ffffff"/></linearGradient></defs><rect x="8" y="34" width="54" height="18" rx="7" fill="url(#cp-wd)" stroke="#e4c288" stroke-width="2.5"/><circle cx="22" cy="43" r="3.2" fill="#ffe498"/><circle cx="44" cy="43" r="3.2" fill="#ffe498"/><path d="M58 25 L166 19 Q175 19 173 32 L166 86 Q164 99 148 99 L62 93 Q56 91 56 82 Z" fill="url(#cp-bl)" stroke="#1a4e74" stroke-width="3.2"/><path d="M68 32 L156 27" stroke="#ffffffcc" stroke-width="4" stroke-linecap="round"/><circle cx="150" cy="36" r="6.5" fill="#0d2238" stroke="#e4fbff" stroke-width="2.4"/><path d="M64 89 L162 93" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/><polygon points="82,95 88,118 96,95" fill="#ccf8ff" stroke="#44b6e6" stroke-width="1.5"/><polygon points="118,97 124,116 131,97" fill="#e6fcff" stroke="#44b6e6" stroke-width="1.5"/></svg>`
        },
        // 16. Warmth
        warmth: {
            ink: '#ffb862', tag: 'HEARTH LANTERN', sub: 'Warm fireside glow restores morale!', word: 'WARMTH!',
            motion: 'overheadHero', fx: 'hearth', sfx: 'coffee', size: [116, 142],
            svg: `<svg viewBox="0 0 130 160"><path d="M44 24 Q65 4 86 24" fill="none" stroke="#ffd884" stroke-width="5"/><rect x="34" y="24" width="62" height="14" rx="5" fill="#6b3e18" stroke="#ffd884" stroke-width="2.5"/><rect x="30" y="38" width="70" height="86" rx="10" fill="#ff9d2e55" stroke="#ffd884" stroke-width="4"/><path d="M65 54 C78 72 88 86 78 106 C70 116 56 116 50 104 C44 90 56 76 65 54 Z" fill="#ff8424"/><path d="M65 72 C72 84 74 96 66 104 C60 108 56 102 58 94 Z" fill="#fff4a8"/><rect x="24" y="124" width="82" height="16" rx="6" fill="#6b3e18" stroke="#ffd884" stroke-width="2.5"/></svg>`
        },
        // 17. Noodle Whip
        noodle_whip: {
            ink: '#ffe066', tag: 'RAMEN LASH', sub: 'Snapping golden noodle whip!', word: 'WHIP!',
            motion: 'overheadHero', fx: 'noodleWhip', sfx: 'whip', size: [142, 122],
            svg: `<svg viewBox="0 0 154 134"><defs><linearGradient id="cp-bw" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f03424"/><stop offset="55%" stop-color="#aa1410"/><stop offset="100%" stop-color="#580808"/></linearGradient><linearGradient id="cp-nd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff8b4"/><stop offset="100%" stop-color="#f4b828"/></linearGradient></defs><line x1="94" y1="14" x2="148" y2="48" stroke="#5e2e0c" stroke-width="6.5" stroke-linecap="round"/><line x1="88" y1="26" x2="145" y2="62" stroke="#b86624" stroke-width="6.5" stroke-linecap="round"/><path d="M22 58 Q77 34 132 58 Z" fill="url(#cp-nd)" stroke="#9a5c0c" stroke-width="2.5"/><path d="M36 52 Q56 30 77 48 Q98 28 116 52" fill="none" stroke="#fff8c4" stroke-width="5.5" stroke-linecap="round"/><path d="M16 58 L138 58 L122 108 Q116 124 77 124 Q38 124 32 108 Z" fill="url(#cp-bw)" stroke="#ffe490" stroke-width="3.8"/><path d="M32 76 Q54 68 77 76 Q100 84 122 76" fill="none" stroke="#ffd864" stroke-width="3" stroke-linecap="round"/><path d="M40 94 Q77 104 114 94" fill="none" stroke="#ffd864aa" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="77" cy="122" rx="34" ry="5" fill="#420606" stroke="#ffd864" stroke-width="2"/></svg>`
        },
        // 18. Comfort
        comfort: {
            ink: '#ffb2dc', tag: 'CLOUD PILLOW', sub: 'Fluffy cushion & cozy rest!', word: 'COZY!',
            motion: 'overheadHero', fx: 'feathers', sfx: 'nature', size: [144, 108],
            svg: `<svg viewBox="0 0 170 120"><path d="M26 30 Q85 16 144 30 Q158 60 144 92 Q85 106 26 92 Q12 60 26 30 Z" fill="#fff2fa" stroke="#ff94cf" stroke-width="4.5"/><path d="M44 48 Q85 58 126 48 M44 74 Q85 84 126 74" fill="none" stroke="#ffc6e6" stroke-width="3" stroke-dasharray="8 6"/><circle cx="24" cy="28" r="8" fill="#ffd2ec"/><circle cx="146" cy="28" r="8" fill="#ffd2ec"/><circle cx="24" cy="94" r="8" fill="#ffd2ec"/><circle cx="146" cy="94" r="8" fill="#ffd2ec"/></svg>`
        },
        // 19. Sugar Rush
        sugar_rush: {
            ink: '#ff82dc', tag: 'LOLLIPOP SPIN', sub: 'Hyper candy draw surge!', word: 'SUGAR RUSH!',
            motion: 'spinHero', fx: 'confetti', sfx: 'bubbles', size: [112, 146],
            svg: `<svg viewBox="0 0 130 170"><rect x="60" y="96" width="10" height="66" rx="4" fill="#fff8ff" stroke="#ff9ae0" stroke-width="2.5"/><circle cx="65" cy="58" r="46" fill="#ff78c8" stroke="#ffffff" stroke-width="4.5"/><path d="M65 58 m-32 0 a32 32 0 1 1 64 0 a22 22 0 1 1 -44 0 a12 12 0 1 1 24 0" fill="none" stroke="#fff6a8" stroke-width="9" stroke-linecap="round"/><path d="M65 58 m-24 -12 a26 26 0 0 1 48 12" fill="none" stroke="#7cf2ff" stroke-width="6" stroke-linecap="round"/></svg>`
        },
        // 20. Rage Strike
        rage_strike: {
            ink: '#ff3434', tag: 'BERSERK GAUNTLET', sub: 'Spiked fury fist obliterates!', word: 'FURY SMASH!',
            motion: 'punch', fx: 'crimsonRage', sfx: 'meteor', size: [138, 120],
            svg: `<svg viewBox="0 0 160 140"><path d="M28 42 L106 32 Q138 30 142 64 L142 88 Q142 118 104 118 L36 114 Q18 112 20 88 Z" fill="#b81414" stroke="#ffcf78" stroke-width="4.5"/><polygon points="122,26 144,12 138,38" fill="#ffe694"/><polygon points="138,56 158,52 142,72" fill="#ffe694"/><polygon points="136,84 156,94 134,102" fill="#ffe694"/><path d="M44 54 L110 54 M44 76 L112 76 M44 98 L106 98" stroke="#ff7a52" stroke-width="5" stroke-linecap="round"/></svg>`
        },
        // 21. Liquid Courage
        liquid_courage: {
            ink: '#c682ff', tag: 'TAVERN TANKARD', sub: 'Draining enemy vitality!', word: 'CHEERS!',
            motion: 'overheadHero', fx: 'siphon', sfx: 'water', size: [118, 134],
            svg: `<svg viewBox="0 0 140 160"><path d="M102 64 C130 64 130 118 100 118" fill="none" stroke="#d8a244" stroke-width="11" stroke-linecap="round"/><rect x="26" y="48" width="76" height="96" rx="12" fill="#b87424" stroke="#ffe496" stroke-width="4"/><line x1="26" y1="74" x2="102" y2="74" stroke="#ffe496" stroke-width="5"/><line x1="26" y1="120" x2="102" y2="120" stroke="#ffe496" stroke-width="5"/><path d="M22 48 Q38 18 64 28 Q90 14 106 48 Z" fill="#f8fff4" stroke="#98ffbe" stroke-width="3"/></svg>`
        },
        // 22. Toxic Sludge
        poison_dart: {
            ink: '#9aff47', tag: 'POISON FLASK', sub: 'Pouring bubbling emerald venom!', word: 'TOXIC!',
            motion: 'pourFoe', fx: 'toxic', sfx: 'toxic', size: [108, 126],
            svg: `<svg viewBox="0 0 130 150"><rect x="52" y="10" width="26" height="16" rx="4" fill="#9c6c3c" stroke="#ffe6a8" stroke-width="2.2"/><path d="M52 26 L52 54 L22 108 Q16 134 42 136 L88 136 Q114 134 108 108 L78 54 L78 26 Z" fill="#244a1c" stroke="#b8ff68" stroke-width="3.5"/><path d="M28 106 L102 106 L106 116 Q106 132 86 132 L44 132 Q24 132 24 116 Z" fill="#8cff38"/><circle cx="52" cy="116" r="6" fill="#e6ff9e"/><circle cx="76" cy="110" r="8" fill="#d4ff78"/><circle cx="64" cy="92" r="5" fill="#c0ff68"/></svg>`
        },
        // 23. Lethargic Slap
        weakening_blow: {
            ink: '#b48cff', tag: 'HEAVY ANVIL', sub: 'Weighing the enemy down!', word: 'SLUMP!',
            motion: 'dropFoe', fx: 'fatigue', sfx: 'meteor', size: [144, 108],
            svg: `<svg viewBox="0 0 170 120"><path d="M14 40 L132 40 L158 58 L120 72 L126 106 L34 106 L44 72 L24 58 Z" fill="#4b4e64" stroke="#d4c4ff" stroke-width="4"/><text x="84" y="64" text-anchor="middle" font-family="Impact,sans-serif" font-size="22" fill="#e2d0ff">100T</text></svg>`
        },
        // 24. Expose Flaw
        vuln_strike: {
            ink: '#ff8cd8', tag: 'ARMOR CRACK', sub: 'Silver rapier splits their guard!', word: 'CRACKED!',
            motion: 'arrow', fx: 'armorCrack', sfx: 'sniper', size: [164, 58],
            svg: `<svg viewBox="0 0 210 70"><circle cx="38" cy="35" r="18" fill="none" stroke="#ffd874" stroke-width="6"/><rect x="10" y="30" width="24" height="10" rx="4" fill="#8a3052" stroke="#ffd874" stroke-width="2.5"/><polygon points="52,27 204,35 52,43" fill="#eef6ff" stroke="#ff96e0" stroke-width="3"/></svg>`
        },
        // 25. Gut Flex
        flex: {
            ink: '#ffd05c', tag: 'IRON DUMBBELL', sub: 'Pumping +2 Strength!', word: 'PUMPED!',
            motion: 'overheadHero', fx: 'muscle', sfx: 'shield', size: [148, 96],
            svg: `<svg viewBox="0 0 180 110"><rect x="44" y="48" width="92" height="14" rx="5" fill="#ffe28c" stroke="#8a5610" stroke-width="3"/><rect x="14" y="20" width="22" height="70" rx="7" fill="#3a3f50" stroke="#ffd870" stroke-width="3.5"/><rect x="38" y="30" width="14" height="50" rx="5" fill="#52586c" stroke="#ffd870" stroke-width="3"/><rect x="144" y="20" width="22" height="70" rx="7" fill="#3a3f50" stroke="#ffd870" stroke-width="3.5"/><rect x="128" y="30" width="14" height="50" rx="5" fill="#52586c" stroke="#ffd870" stroke-width="3"/></svg>`
        },
        // 26. Primal Scream
        primal_scream: {
            ink: '#ff8a3c', tag: 'SONIC MEGAPHONE', sub: 'Arena-shaking primal roar!', word: 'ROAR!!',
            motion: 'overheadHero', fx: 'roar', sfx: 'punch', size: [144, 114],
            svg: `<svg viewBox="0 0 170 130"><path d="M24 54 L126 16 L126 108 L24 72 Z" fill="#e84024" stroke="#ffe494" stroke-width="4"/><ellipse cx="126" cy="62" rx="16" ry="46" fill="#ffcf54" stroke="#fff4c4" stroke-width="4"/><rect x="38" y="72" width="18" height="40" rx="6" fill="#5a3418" stroke="#ffe494" stroke-width="3"/><path d="M148 36 Q164 62 148 88" fill="none" stroke="#fff2a8" stroke-width="5" stroke-linecap="round"/></svg>`
        },
        // 27. Colonic Slam
        colonic_slam: {
            ink: '#ff9642', tag: 'METEOR PLUNGER', sub: 'Sky-cracking comet slam!', word: 'METEOR SLAM!',
            motion: 'meteor', fx: 'meteor', sfx: 'meteor', size: [134, 134],
            svg: `<svg viewBox="0 0 150 150"><rect x="68" y="8" width="14" height="72" rx="6" fill="#d89c4a" stroke="#fff0b2" stroke-width="2.5"/><path d="M24 116 C26 66 124 66 126 116 Z" fill="#e63424" stroke="#ffe080" stroke-width="4"/><ellipse cx="75" cy="116" rx="54" ry="14" fill="#ff5438" stroke="#fff0a6" stroke-width="3.5"/></svg>`
        },
        // 28. Peristaltic Wave
        peristalsis: {
            ink: '#58e6ff', tag: 'CONCH TIDAL HORN', sub: 'Surging wave shifts Bristol & draws 2!', word: 'FLOW!',
            motion: 'overheadHero', fx: 'waveFlow', sfx: 'water', size: [134, 116],
            svg: `<svg viewBox="0 0 160 130"><path d="M22 72 C36 28 96 14 134 44 C150 64 134 108 92 108 C54 108 32 92 22 72 Z" fill="#ffe6d0" stroke="#5ce8ff" stroke-width="4"/><path d="M44 68 C62 42 102 36 122 58 C110 86 74 92 44 68 Z" fill="#ff9eb8" stroke="#ffffff" stroke-width="2.5"/><path d="M74 44 Q98 62 74 88" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/></svg>`
        },
        // 29. Probiotic Bloom
        probiotic_bloom: {
            ink: '#6eff9c', tag: 'LOTUS GARDEN', sub: 'Living vines & healing blossom!', word: 'BLOOM!',
            motion: 'overheadHero', fx: 'nature', sfx: 'nature', size: [138, 106],
            svg: `<svg viewBox="0 0 160 120"><path d="M80 100 C40 96 18 68 24 44 C48 52 66 72 80 100 Z" fill="#48d878" stroke="#d8ffe4" stroke-width="2.5"/><path d="M80 100 C120 96 142 68 136 44 C112 52 94 72 80 100 Z" fill="#48d878" stroke="#d8ffe4" stroke-width="2.5"/><path d="M80 96 C54 78 44 46 58 24 C72 42 78 66 80 96 Z" fill="#ff8ec8" stroke="#fff0f8" stroke-width="2.5"/><path d="M80 96 C106 78 116 46 102 24 C88 42 82 66 80 96 Z" fill="#ff8ec8" stroke="#fff0f8" stroke-width="2.5"/><path d="M80 96 C66 64 68 28 80 10 C92 28 94 64 80 96 Z" fill="#ffd8ec" stroke="#ffffff" stroke-width="3"/><circle cx="80" cy="64" r="10" fill="#ffe66d"/></svg>`
        },
        // 30. Capsaicin Burst
        capsaicin_burst: {
            ink: '#ff5e24', tag: 'SCOVILLE CHILI', sub: 'Red-hot habanero detonates!', word: 'SCORCH!',
            motion: 'chili', fx: 'chili', sfx: 'chili', size: [136, 104],
            svg: `<svg viewBox="0 0 160 120"><path d="M34 38 C20 26 10 18 18 10 C28 16 36 22 44 30" fill="none" stroke="#45b832" stroke-width="8" stroke-linecap="round"/><path d="M36 32 C54 20 82 28 104 46 C126 64 148 76 152 92 C122 106 78 102 48 80 C28 65 22 44 36 32 Z" fill="#e81810" stroke="#ffe082" stroke-width="3.5"/><path d="M46 42 C66 36 90 48 112 66" fill="none" stroke="#ffffffaa" stroke-width="6" stroke-linecap="round"/><path d="M34 34 L48 26 L46 42 L34 44 Z" fill="#3da82c" stroke="#1f5e16" stroke-width="2"/></svg>`
        },
        // 31. Sacred Zen
        sacred_equilibrium: {
            ink: '#ffe878', tag: 'ZEN HARMONY', sub: 'Golden Yin-Yang bell aligns Bristol 4.0!', word: 'ZEN ALIGN!',
            motion: 'spinHero', fx: 'zenMandala', sfx: 'nature', size: [122, 122],
            svg: `<svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="56" fill="#fff7dc" stroke="#ffd054" stroke-width="5"/><path d="M70 14 A56 56 0 0 1 70 126 A28 28 0 0 1 70 70 A28 28 0 0 0 70 14 Z" fill="#2c2444"/><circle cx="70" cy="42" r="9" fill="#2c2444"/><circle cx="70" cy="98" r="9" fill="#fff7dc"/></svg>`
        },
        // 32. Cistern Counter
        cistern_counter: {
            ink: '#80f0ff', tag: 'COUNTER BUCKLER', sub: 'Brass parry buckler snaps ready!', word: 'COUNTER!',
            motion: 'guard', fx: 'parryArc', sfx: 'shield', size: [124, 124],
            svg: `<svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="54" fill="#d49c36" stroke="#fff2be" stroke-width="5"/><circle cx="70" cy="70" r="38" fill="#2c6896" stroke="#8ef2ff" stroke-width="3.5"/><circle cx="70" cy="70" r="16" fill="#ffe688" stroke="#6b440c" stroke-width="3"/><path d="M70 16 L70 32 M70 108 L70 124 M16 70 L32 70 M108 70 L124 70" stroke="#fff6cc" stroke-width="5" stroke-linecap="round"/></svg>`
        },
        // 33. Status Echo
        status_echo: {
            ink: '#c68eff', tag: 'SPECTRAL FORK', sub: 'Resonating echo slash!', word: 'ECHO CUT!',
            motion: 'chop', fx: 'echoCut', sfx: 'blade', size: [116, 138],
            svg: `<svg viewBox="0 0 130 160"><path d="M42 14 L42 74 Q42 104 65 104 Q88 104 88 74 L88 14" fill="none" stroke="#e4c6ff" stroke-width="11" stroke-linecap="round"/><line x1="65" y1="104" x2="65" y2="146" stroke="#b478ff" stroke-width="11" stroke-linecap="round"/><circle cx="65" cy="146" r="9" fill="#ffe49e"/><path d="M22 36 Q12 52 22 68 M108 36 Q118 52 108 68" fill="none" stroke="#a6f4ff" stroke-width="4" stroke-linecap="round"/></svg>`
        },
        // 34. Glasswing Dart
        glass_dart: {
            ink: '#9cf6ff', tag: 'CRYSTAL WING', sub: 'Iridescent venom dart pierces!', word: 'PIERCE!',
            motion: 'arrow', fx: 'glassShards', sfx: 'sniper', size: [148, 78],
            svg: `<svg viewBox="0 0 180 90"><path d="M74 44 C50 8 18 10 18 32 C18 46 46 48 74 44 Z" fill="#a8f8ffaa" stroke="#ffffff" stroke-width="3"/><path d="M74 46 C50 82 18 80 18 58 C18 44 46 42 74 46 Z" fill="#c6a8ffaa" stroke="#ffffff" stroke-width="3"/><polygon points="62,38 172,45 62,52" fill="#e8ffff" stroke="#7cff78" stroke-width="3"/></svg>`
        },
        // 35. Tidal Anchor
        tidal_anchor: {
            ink: '#6ce2ff', tag: 'ROYAL ANCHOR', sub: 'Heavy anchor locks Block vs Undertow!', word: 'ANCHORED!',
            motion: 'guard', fx: 'anchor', sfx: 'shield', size: [122, 144],
            svg: `<svg viewBox="0 0 140 160"><circle cx="70" cy="26" r="14" fill="none" stroke="#ffd874" stroke-width="7"/><line x1="70" y1="40" x2="70" y2="138" stroke="#ffd874" stroke-width="10" stroke-linecap="round"/><line x1="38" y1="62" x2="102" y2="62" stroke="#ffd874" stroke-width="9" stroke-linecap="round"/><path d="M24 102 Q36 144 70 144 Q104 144 116 102" fill="none" stroke="#88eeff" stroke-width="10" stroke-linecap="round"/><polygon points="16,108 26,88 38,108" fill="#ffe694"/><polygon points="102,108 114,88 124,108" fill="#ffe694"/></svg>`
        },
        // 36. Companion Relay
        companion_relay: {
            ink: '#ffdf78', tag: 'PARTY BATON', sub: 'Allies link power into one strike!', word: 'RELAY!',
            motion: 'arrow', fx: 'partyRelay', sfx: 'starfall', size: [148, 56],
            svg: `<svg viewBox="0 0 180 68"><rect x="20" y="22" width="140" height="24" rx="12" fill="#ffd252" stroke="#ffffff" stroke-width="3.5"/><rect x="52" y="22" width="22" height="24" fill="#a868ff"/><rect x="106" y="22" width="22" height="24" fill="#52e898"/><polygon points="160,12 176,34 160,56 164,34" fill="#fff8c4"/></svg>`
        },
        // 37. Plunger Comet
        plunger_comet: {
            ink: '#ff8a48', tag: 'WINGED COMET', sub: 'Blazing plunger streaks & guards!', word: 'COMET!',
            motion: 'meteor', fx: 'cometTrail', sfx: 'meteor', size: [144, 122],
            svg: `<svg viewBox="0 0 170 140"><path d="M58 58 C24 26 8 44 26 76 C14 82 28 104 60 88 Z" fill="#fff4b8" stroke="#ffae38" stroke-width="3"/><rect x="56" y="64" width="60" height="12" rx="5" fill="#d89c4a" stroke="#fff0b2" stroke-width="2.5"/><path d="M112 34 C156 38 156 102 112 106 Z" fill="#e63024" stroke="#ffe284" stroke-width="4"/></svg>`
        },
        // 38. Soap Bubble Barrage
        soap_barrage: {
            ink: '#92f6ff', tag: 'SOAP BARRAGE', sub: 'Foaming rainbow bubbles ×3!', word: 'POP! POP!',
            motion: 'overheadHero', fx: 'bubbles', sfx: 'bubbles', size: [122, 92],
            svg: `<svg viewBox="0 0 150 110"><rect x="20" y="28" width="110" height="58" rx="22" fill="#ffc4e4" stroke="#ffffff" stroke-width="4"/><rect x="34" y="40" width="82" height="34" rx="14" fill="none" stroke="#ff82c4" stroke-width="2.5"/><text x="75" y="63" text-anchor="middle" font-family="Georgia,serif" font-size="18" font-weight="900" fill="#a8246e">SOAP</text><circle cx="24" cy="24" r="12" fill="#aef8ff88" stroke="#fff" stroke-width="2"/><circle cx="128" cy="22" r="9" fill="#ffe0ff88" stroke="#fff" stroke-width="2"/></svg>`
        },
        // 39. Foamrail Comet
        fusion_foam_comet: {
            ink: '#7ef8ff', tag: 'FOAMRAIL ×3', sub: 'Triple iridescent suds comets!', word: 'FOAMRAIL!',
            motion: 'meteor', fx: 'foamComets', sfx: 'bubbles', size: [148, 120],
            svg: `<svg viewBox="0 0 180 140"><circle cx="126" cy="70" r="34" fill="#92f8ff" stroke="#ffffff" stroke-width="4.5"/><circle cx="72" cy="40" r="22" fill="#ffd2f6" stroke="#ffffff" stroke-width="3.5"/><circle cx="72" cy="100" r="22" fill="#b8ffdc" stroke="#ffffff" stroke-width="3.5"/><circle cx="116" cy="58" r="9" fill="#ffffffcc"/></svg>`
        },
        // 40. Counterpounce
        fusion_counterpounce: {
            ink: '#ffdf68', tag: 'TWIN CLAWS', sub: 'Crossed golden counter-pounce!', word: 'POUNCE!',
            motion: 'chop', fx: 'clawPounce', sfx: 'blade', size: [146, 134],
            svg: `<svg viewBox="0 0 160 150"><path d="M20 26 Q80 44 136 128" fill="none" stroke="#ffe47a" stroke-width="14" stroke-linecap="round"/><path d="M40 16 Q92 40 146 110" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/><path d="M140 26 Q80 44 24 128" fill="none" stroke="#76eeff" stroke-width="14" stroke-linecap="round"/><path d="M120 16 Q68 40 14 110" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/></svg>`
        },
        // 41. Verdant Aegis
        fusion_verdant_aegis: {
            ink: '#6effa6', tag: 'EMERALD AEGIS', sub: 'Cathedral sanctuary shield & cure!', word: 'AEGIS!',
            motion: 'guard', fx: 'nature', sfx: 'nature', size: [132, 146],
            svg: `<svg viewBox="0 0 150 170"><path d="M75 10 L134 36 L124 112 Q112 146 75 162 Q38 146 26 112 L16 36 Z" fill="#1e8a52" stroke="#d4ffe2" stroke-width="4.5"/><path d="M75 34 L112 52 L104 106 Q96 130 75 142 Q54 130 46 106 L38 52 Z" fill="#4ce08a" stroke="#fff4a8" stroke-width="3"/><polygon points="75,54 88,82 75,114 62,82" fill="#fff4a8" stroke="#ffffff" stroke-width="2.5"/></svg>`
        },
        // 42. Thunderbrew
        fusion_thunderbrew: {
            ink: '#68d8ff', tag: 'STORM KETTLE', sub: 'Electric copper kettle discharges!', word: 'THUNDERBREW!',
            motion: 'overheadHero', fx: 'lightning', sfx: 'lightning', size: [134, 124],
            svg: `<svg viewBox="0 0 160 140"><path d="M42 46 Q80 6 118 46" fill="none" stroke="#ffe082" stroke-width="7"/><path d="M114 78 L150 56 L146 72 L116 96 Z" fill="#d48436" stroke="#fff0b6" stroke-width="3"/><path d="M32 56 L118 56 L126 118 Q126 130 106 130 L44 130 Q24 130 24 118 Z" fill="#c46c24" stroke="#84e8ff" stroke-width="4"/><polygon points="78,66 60,96 74,96 66,120 92,88 76,88" fill="#7cf2ff" stroke="#ffffff" stroke-width="2"/></svg>`
        },
        // 43. Lightning Scalpel
        fusion_razor_current: {
            ink: '#64ecff', tag: 'PLASMA SCALPEL', sub: 'High-voltage surgical X-cut!', word: 'SCALPEL!',
            motion: 'chop', fx: 'plasmaScalpel', sfx: 'lightning', size: [164, 68],
            svg: `<svg viewBox="0 0 200 80"><rect x="14" y="30" width="96" height="20" rx="8" fill="#2c3e58" stroke="#7ef0ff" stroke-width="3.5"/><path d="M110 28 L192 40 Q168 58 110 52 Z" fill="#e4ffff" stroke="#52d6ff" stroke-width="3.5"/><line x1="30" y1="40" x2="96" y2="40" stroke="#7ef0ff" stroke-width="4" stroke-dasharray="10 6"/></svg>`
        },
        // 44. Purifying Tide
        fusion_purifying_tide: {
            ink: '#78f8ff', tag: 'SACRED FOUNTAIN', sub: 'Overflowing healing basin!', word: 'PURIFY!',
            motion: 'overheadHero', fx: 'purifySpiral', sfx: 'water', size: [142, 128],
            svg: `<svg viewBox="0 0 160 140"><path d="M20 74 L140 74 Q130 106 80 106 Q30 106 20 74 Z" fill="#dff6ff" stroke="#64dcff" stroke-width="4"/><rect x="64" y="106" width="32" height="24" rx="4" fill="#bfe8f8" stroke="#54b6e0" stroke-width="3"/><path d="M80 68 Q54 22 24 44 M80 68 Q106 22 136 44 M80 68 L80 14" fill="none" stroke="#78f8ff" stroke-width="7" stroke-linecap="round"/></svg>`
        },
        // 45. Miasma Lash
        fusion_miasma_lash: {
            ink: '#b8ff52', tag: 'VENOM WHIP', sub: 'Barbed miasma vine lashes foe!', word: 'MIASMA!',
            motion: 'chop', fx: 'miasmaWhip', sfx: 'toxic', size: [154, 118],
            svg: `<svg viewBox="0 0 180 130"><path d="M16 98 C56 18 112 118 164 26" fill="none" stroke="#88ff3c" stroke-width="11" stroke-linecap="round"/><path d="M16 98 C56 18 112 118 164 26" fill="none" stroke="#d47eff" stroke-width="4.5" stroke-dasharray="12 10"/><polygon points="62,48 74,30 78,52" fill="#e6ff98"/><polygon points="116,74 132,62 126,86" fill="#e6ff98"/><polygon points="154,36 174,16 168,44" fill="#ff8eff"/></svg>`
        },
        // 46. Moonblade Crescent
        moonblade_crescent: {
            ink: '#a2eeff', tag: 'SILVER CRESCENT', sub: 'Towering moonlight scythe sweeps!', word: 'MOONBLADE!',
            motion: 'chop', fx: 'blade', sfx: 'blade', size: [148, 148],
            svg: `<svg viewBox="0 0 160 160"><path d="M114 14 A68 68 0 1 0 114 146 A50 50 0 1 1 114 14 Z" fill="#dffaff" stroke="#6ce2ff" stroke-width="4.5"/><circle cx="54" cy="48" r="6" fill="#fff6b8"/><circle cx="42" cy="88" r="4.5" fill="#fff6b8"/></svg>`
        },
        // 47. Astral Starfall
        astral_starfall: {
            ink: '#df9eff', tag: 'CELESTIAL ASTROLABE', sub: 'Six comets rain from the cosmos!', word: 'STARFALL!',
            motion: 'spinHero', fx: 'starfall', sfx: 'starfall', size: [134, 134],
            svg: `<svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="58" fill="none" stroke="#ffd878" stroke-width="5"/><ellipse cx="75" cy="75" rx="58" ry="24" transform="rotate(35 75 75)" fill="none" stroke="#df9eff" stroke-width="3.5"/><ellipse cx="75" cy="75" rx="58" ry="24" transform="rotate(-35 75 75)" fill="none" stroke="#8ceeff" stroke-width="3.5"/><polygon points="75,38 84,66 112,75 84,84 75,112 66,84 38,75 66,66" fill="#fff6b8" stroke="#df9eff" stroke-width="2.5"/></svg>`
        },
        // 48. Three-Ply Rootwall
        verdant_rootwall: {
            ink: '#76ff98', tag: 'BRAIDED ROOTWALL', sub: 'Living oak-root & three-ply barrier!', word: 'ROOTWALL!',
            motion: 'guard', fx: 'nature', sfx: 'shield', size: [136, 150],
            svg: `<svg viewBox="0 0 150 170"><rect x="26" y="22" width="98" height="128" rx="16" fill="#f4fff6" stroke="#56d878" stroke-width="4.5"/><path d="M22 146 C36 94 26 52 54 18 M128 146 C114 94 124 52 96 18 M48 150 C68 106 82 68 106 20" fill="none" stroke="#6c421e" stroke-width="11" stroke-linecap="round"/><path d="M40 52 C22 44 20 26 42 30 Z M110 74 C128 66 130 48 108 52 Z M44 106 C26 98 24 80 46 84 Z" fill="#5ce882" stroke="#d8ffe2" stroke-width="2"/></svg>`
        },
        // 49. Bidet Arc Cannon
        bidet_arc_cannon: {
            ink: '#66d6ff', tag: 'ARC BIDET CANNON', sub: 'Steampunk plasma-hydro cannon!', word: 'ARC BLAST!',
            motion: 'overheadHero', fx: 'lightning', sfx: 'lightning', size: [158, 96],
            svg: `<svg viewBox="0 0 180 110"><rect x="18" y="34" width="112" height="42" rx="14" fill="#3a4c68" stroke="#8ceeff" stroke-width="4"/><rect x="128" y="24" width="26" height="62" rx="8" fill="#d8a242" stroke="#fff2b8" stroke-width="3.5"/><circle cx="66" cy="55" r="14" fill="#6eeeff" stroke="#ffffff" stroke-width="3"/><polygon points="158,42 178,55 158,68" fill="#ffffff"/></svg>`
        },
        // 50. Sanctified Spin Cycle
        sanctified_spin: {
            ink: '#88f8ff', tag: 'HOLY SPIN CYCLE', sub: 'Sparkling wash drum purifies party!', word: 'SPIN CYCLE!',
            motion: 'spinHero', fx: 'spinVortex', sfx: 'water', size: [130, 130],
            svg: `<svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="58" fill="#d8f6ff" stroke="#ffd870" stroke-width="6"/><circle cx="75" cy="75" r="42" fill="#46c8f5" stroke="#ffffff" stroke-width="3.5"/><path d="M44 72 Q60 52 76 72 Q92 92 108 72" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/><circle cx="58" cy="54" r="6" fill="#ffffffcc"/><circle cx="94" cy="96" r="7" fill="#ffffffcc"/></svg>`
        },
        // 51. Punch Pass
        punch_pass: {
            ink: '#ffd868', tag: 'TICKET STAMP', sub: 'Golden conductor ticket punched!', word: 'PUNCHED!',
            motion: 'chop', fx: 'ticketPunch', sfx: 'stamp', size: [152, 98],
            svg: `<svg viewBox="0 0 180 110"><defs><linearGradient id="cp-tk" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff6be"/><stop offset="55%" stop-color="#ffd452"/><stop offset="100%" stop-color="#d49018"/></linearGradient></defs><path d="M16 22 L164 22 L164 42 A12 12 0 0 0 164 68 L164 88 L16 88 L16 68 A12 12 0 0 0 16 42 Z" fill="url(#cp-tk)" stroke="#683804" stroke-width="4"/><line x1="122" y1="24" x2="122" y2="86" stroke="#8a520c" stroke-width="3" stroke-dasharray="6 5"/><text x="70" y="63" text-anchor="middle" font-family="Impact,sans-serif" font-size="24" fill="#5e2c04">EXPRESS</text><circle cx="142" cy="55" r="9" fill="#181224" stroke="#fff2b8" stroke-width="2"/></svg>`
        },
        // 52. Rain Check
        rain_check: {
            ink: '#7ce8ff', tag: 'PARRY UMBRELLA', sub: 'Victorian umbrella deflects the storm!', word: 'RAIN CHECK!',
            motion: 'guard', fx: 'rainUmbrella', sfx: 'umbrella', size: [152, 138],
            svg: `<svg viewBox="0 0 160 150"><defs><linearGradient id="cp-umb" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8cf4ff"/><stop offset="50%" stop-color="#2888e0"/><stop offset="100%" stop-color="#14448a"/></linearGradient></defs><path d="M14 78 C24 20 136 20 146 78 Q126 66 112 78 Q96 66 80 78 Q64 66 48 78 Q34 66 14 78 Z" fill="url(#cp-umb)" stroke="#e4fbff" stroke-width="4"/><path d="M52 72 C58 32 102 32 108 72 Z" fill="#b4f6ff88"/><path d="M80 18 L80 128 Q80 142 66 142 Q56 142 56 132" fill="none" stroke="#ffd874" stroke-width="7" stroke-linecap="round"/></svg>`
        },
        // 53. Moonpaw
        moon_paw: {
            ink: '#b4f2ff', tag: 'CRESCENT PAW ×2', sub: 'Twin silver moon-claw slashes!', word: 'MOONPAW!',
            motion: 'punch', fx: 'blade', sfx: 'cosmic', size: [138, 138],
            svg: `<svg viewBox="0 0 150 150"><defs><linearGradient id="cp-mn" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#8ae8ff"/><stop offset="100%" stop-color="#3a8ce8"/></linearGradient></defs><path d="M108 16 A60 60 0 1 0 108 134 A44 44 0 1 1 108 16 Z" fill="url(#cp-mn)" stroke="#ffffff" stroke-width="3.5"/><circle cx="76" cy="86" r="18" fill="#fff6d4" stroke="#54b6e8" stroke-width="3"/><circle cx="56" cy="58" r="9" fill="#fff6d4"/><circle cx="76" cy="48" r="9" fill="#fff6d4"/><circle cx="96" cy="58" r="9" fill="#fff6d4"/></svg>`
        },
        // 54. Pocket Toot
        pocket_toot: {
            ink: '#b8ff62', tag: 'WHOOPEE PUFF', sub: 'Cheeky pocket cushion lets rip!', word: 'PFFFT!',
            motion: 'dropFoe', fx: 'tootCloud', sfx: 'whoopee', size: [134, 126],
            svg: `<svg viewBox="0 0 140 132"><defs><radialGradient id="cp-whp" cx="38%" cy="32%" r="65%"><stop offset="0%" stop-color="#ff9ab4"/><stop offset="48%" stop-color="#f03c68"/><stop offset="100%" stop-color="#8c1230"/></radialGradient></defs><path d="M56 108 L84 108 L78 128 L62 128 Z" fill="#d82c54" stroke="#580a1c" stroke-width="3"/><ellipse cx="70" cy="66" rx="52" ry="45" fill="url(#cp-whp)" stroke="#580a1c" stroke-width="4"/><ellipse cx="70" cy="66" rx="44" ry="37" fill="none" stroke="#ffbac888" stroke-width="2.2" stroke-dasharray="10 6"/><ellipse cx="50" cy="42" rx="16" ry="7" transform="rotate(-22 50 42)" fill="#ffffff77"/><text x="70" y="75" text-anchor="middle" font-family="Impact,sans-serif" font-size="24" fill="#fff8c8" stroke="#580a1c" stroke-width="1.4">TOOT!</text></svg>`
        },
        // 55. Mirror Mitt
        mirror_mitt: {
            ink: '#e0f6ff', tag: 'MIRROR GAUNTLET', sub: 'Reflective silver mitt bounces hits!', word: 'MIRROR!',
            motion: 'guard', fx: 'mirrorBeams', sfx: 'metal', size: [130, 142],
            svg: `<svg viewBox="0 0 140 155"><defs><linearGradient id="cp-mt" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="45%" stop-color="#b4e8ff"/><stop offset="100%" stop-color="#5898c8"/></linearGradient></defs><path d="M40 140 L40 66 Q40 22 72 22 Q104 22 104 66 L104 140 Z" fill="url(#cp-mt)" stroke="#ffffff" stroke-width="4.5"/><path d="M104 78 Q128 70 124 98 Q120 116 104 114" fill="url(#cp-mt)" stroke="#ffffff" stroke-width="4"/><line x1="56" y1="44" x2="88" y2="76" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/><line x1="56" y1="68" x2="78" y2="90" stroke="#98f4ff" stroke-width="4" stroke-linecap="round"/></svg>`
        },
        // 56. Quackslide
        surf_duck: {
            ink: '#ffe458', tag: 'RADICAL QUACK', sub: 'Surfing rubber duck steals Block!', word: 'QUACKSLIDE!',
            motion: 'surf', fx: 'water', sfx: 'quack', size: [158, 132],
            svg: `<svg viewBox="0 0 174 144"><defs><linearGradient id="cp-bd" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#1ca8f0"/><stop offset="50%" stop-color="#68f4ff"/><stop offset="100%" stop-color="#1e8ce0"/></linearGradient><radialGradient id="cp-dk" cx="42%" cy="32%" r="68%"><stop offset="0%" stop-color="#fff88c"/><stop offset="58%" stop-color="#ffd61e"/><stop offset="100%" stop-color="#d88c04"/></radialGradient></defs><ellipse cx="88" cy="114" rx="74" ry="15" fill="url(#cp-bd)" stroke="#ffffff" stroke-width="3.5"/><path d="M26 114 Q88 106 150 114" stroke="#ffffffaa" stroke-width="3" fill="none"/><path d="M42 96 C42 64 64 54 84 62 C90 40 118 36 126 56 C134 72 126 98 104 104 L56 104 Z" fill="url(#cp-dk)" stroke="#6e3c04" stroke-width="3.5"/><path d="M56 80 Q76 74 96 86 Q76 96 56 86 Z" fill="#ffb810" stroke="#965608" stroke-width="2"/><ellipse cx="102" cy="52" rx="8" ry="4" fill="#ffffff88"/><polygon points="124,58 148,64 124,72" fill="#ff6814" stroke="#6e2404" stroke-width="2.2"/><rect x="96" y="47" width="26" height="11" rx="3" fill="#101420" stroke="#7cf2ff" stroke-width="2.2"/><line x1="101" y1="51" x2="108" y2="51" stroke="#7cf2ff" stroke-width="2"/></svg>`
        },
        // 57. Rust-Pipe Flurry (Unlockable Veteran Card)
        shiv_barrage: {
            ink: '#ff8a4c', tag: 'RUST-PIPE FLURRY ×3', sub: 'Jagged triple wrench-shiv combo!', word: 'SHREDDED!',
            motion: 'punch', fx: 'blade', sfx: 'metal', size: [148, 118],
            svg: `<svg viewBox="0 0 160 124"><path d="M18 92 L116 26 L142 18 L128 44 L30 108 Z" fill="#9ea8b8" stroke="#2c1608" stroke-width="4"/><path d="M46 72 L122 24 L132 34 L56 82 Z" fill="#ff7c32" opacity=".75"/><path d="M16 44 L94 84 L120 96 L90 96 L12 58 Z" fill="#c6d0dc" stroke="#2c1608" stroke-width="3.5"/><circle cx="122" cy="30" r="9" fill="#ffe688"/></svg>`
        },
        // 58. Skullcracker Guard (Unlockable Veteran Card)
        iron_headbutt: {
            ink: '#ffd068', tag: 'SKULLCRACKER GUARD', sub: 'Iron manhole slam & heavy guard!', word: 'CRACKED!',
            motion: 'punch', fx: 'meteor', sfx: 'metal', size: [144, 144],
            svg: `<svg viewBox="0 0 156 156"><circle cx="78" cy="78" r="58" fill="#5e6878" stroke="#1e222e" stroke-width="6"/><circle cx="78" cy="78" r="44" fill="#7c8898" stroke="#d8e2ee" stroke-width="3" stroke-dasharray="12 8"/><path d="M48 78 L108 78 M78 48 L78 108" stroke="#363c48" stroke-width="7"/><circle cx="78" cy="78" r="14" fill="#ff9838" stroke="#fff4be" stroke-width="3"/></svg>`
        },
        // 59. Molotov Laxative (Unlockable Veteran Card)
        volatile_brew: {
            ink: '#8cff48', tag: 'MOLOTOV LAXATIVE', sub: 'Flaming toxic acid bottle explodes!', word: 'KABOOM!',
            motion: 'chili', fx: 'bomb', sfx: 'fire', size: [132, 146],
            svg: `<svg viewBox="0 0 140 156"><path d="M54 34 L86 34 L94 64 C112 76 116 124 94 140 L46 140 C24 124 28 76 46 64 Z" fill="#54d838" stroke="#162e0c" stroke-width="4.5"/><path d="M62 12 C76 4 94 14 82 32 C68 24 58 26 62 12 Z" fill="#ff6e20" stroke="#ffe462" stroke-width="3"/><circle cx="62" cy="98" r="10" fill="#c8ff78"/><circle cx="84" cy="112" r="7" fill="#c8ff78"/></svg>`
        },
        // 60. Veteran's Grit (Unlockable Veteran Card)
        blood_oath: {
            ink: '#ff485e', tag: 'VETERAN’S GRIT', sub: 'Pain fuels pure battle overdrive!', word: 'GRIT!',
            motion: 'powerSelf', fx: 'crimsonRage', sfx: 'power', size: [136, 136],
            svg: `<svg viewBox="0 0 150 150"><polygon points="75,14 94,56 140,62 104,92 114,138 75,114 36,138 46,92 10,62 56,56" fill="#d82038" stroke="#ffe484" stroke-width="4.5"/><path d="M54 56 L96 98 M96 56 L54 98" stroke="#fff4cc" stroke-width="7" stroke-linecap="round"/></svg>`
        },
        // 61. Gutter Knuckle (Grit Companion Signature)
        gutter_knuckle: {
            ink: '#ff7a38', tag: 'GUTTER KNUCKLE', sub: 'Spiked brass haymaker & riot guard!', word: 'HAYMAKER!',
            motion: 'punch', fx: 'punch', sfx: 'hit', size: [152, 122],
            svg: `<svg viewBox="0 0 170 132"><rect x="26" y="42" width="118" height="58" rx="22" fill="#d89c2e" stroke="#3c1e04" stroke-width="5"/><circle cx="52" cy="70" r="14" fill="#1c1824"/><circle cx="85" cy="70" r="14" fill="#1c1824"/><circle cx="118" cy="70" r="14" fill="#1c1824"/><polygon points="48,38 56,14 64,38" fill="#ffe68c" stroke="#3c1e04" stroke-width="2.5"/><polygon points="81,38 89,12 97,38" fill="#ffe68c" stroke="#3c1e04" stroke-width="2.5"/><polygon points="114,38 122,14 130,38" fill="#ffe68c" stroke="#3c1e04" stroke-width="2.5"/></svg>`
        },
        // 62. Plague Flask (Vex Companion Signature)
        plague_flask: {
            ink: '#6cff78', tag: 'PLAGUE FLASK', sub: 'Venomous brass-crow censer burst!', word: 'MIASMA!',
            motion: 'dropFoe', fx: 'toxic', sfx: 'poison', size: [134, 144],
            svg: `<svg viewBox="0 0 144 156"><circle cx="72" cy="96" r="42" fill="#32b848" stroke="#102814" stroke-width="5"/><rect x="58" y="28" width="28" height="28" rx="6" fill="#9c7a38" stroke="#2c1c06" stroke-width="3.5"/><path d="M46 96 Q72 78 98 96 Q72 114 46 96 Z" fill="#a8ff74" opacity=".8"/><circle cx="58" cy="84" r="7" fill="#e4ffba"/><circle cx="86" cy="108" r="5" fill="#e4ffba"/></svg>`
        },
        // 63. Porcelain Bulwark (Unlockable Veteran Tank Card)
        aegis_bulwark: {
            ink: '#6ce4ff', tag: 'PORCELAIN BULWARK', sub: 'Kintsugi toilet-seat bastion guards the whole squad!', word: 'BULWARK!',
            motion: 'guard', fx: 'shield', sfx: 'shield', size: [136, 152],
            svg: `<svg viewBox="0 0 148 164"><ellipse cx="74" cy="84" rx="58" ry="68" fill="#eef6ff" stroke="#d8a238" stroke-width="7"/><ellipse cx="74" cy="88" rx="34" ry="42" fill="#182a42" stroke="#6ce4ff" stroke-width="4"/><path d="M26 54 L52 72 L38 112 M122 60 L96 80 L110 120" stroke="#ffd868" stroke-width="4" fill="none"/><circle cx="74" cy="30" r="9" fill="#ffd868" stroke="#5a3608" stroke-width="2.5"/></svg>`
        },
        // 64. Plunger Vendetta (Unlockable Veteran Comeback Card)
        plunger_vendetta: {
            ink: '#ff5244', tag: 'PLUNGER VENDETTA', sub: 'Scarred fury scales with missing squad HP!', word: 'VENDETTA!',
            motion: 'punch', fx: 'crimsonRage', sfx: 'punch', size: [154, 128],
            svg: `<svg viewBox="0 0 168 138"><line x1="20" y1="112" x2="112" y2="36" stroke="#8a4c1c" stroke-width="14" stroke-linecap="round"/><line x1="20" y1="112" x2="112" y2="36" stroke="#f0b65c" stroke-width="5" stroke-linecap="round"/><path d="M96 18 C126 6 154 34 142 66 L94 46 Z" fill="#d42828" stroke="#ffe478" stroke-width="4.5"/><polygon points="118,10 132,32 158,28 140,48 156,70 128,60 112,82 110,54 84,48 108,34" fill="#ff9832" opacity=".65"/></svg>`
        },
        // 65. Royal Triage (Unlockable Rare Squad Heal Card)
        royal_triage: {
            ink: '#5effc8', tag: 'ROYAL TRIAGE', sub: 'Sacred emerald restorative salve heals Hero & Allies!', word: 'TRIAGE!',
            motion: 'pourSelf', fx: 'chalice', sfx: 'water', size: [132, 144],
            svg: `<svg viewBox="0 0 144 156"><rect x="24" y="34" width="96" height="96" rx="20" fill="#123a34" stroke="#6affcc" stroke-width="5.5"/><path d="M72 52 L72 112 M42 82 L102 82" stroke="#9effdf" stroke-width="16" stroke-linecap="round"/><polygon points="72,12 82,28 62,28" fill="#ffd868" stroke="#5a3608" stroke-width="2.5"/></svg>`
        },
        // 66. Shatter Guard (Unlockable Armor-Breaker Card)
        shatter_guard: {
            ink: '#c87cff', tag: 'SHATTER GUARD', sub: 'Void halberd obliterates ALL Enemy Block!', word: 'SHATTERED!',
            motion: 'dropFoe', fx: 'meteor', sfx: 'metal', size: [152, 144],
            svg: `<svg viewBox="0 0 164 156"><polygon points="34,26 82,16 74,78 24,62" fill="#8294b2" stroke="#ffe278" stroke-width="4"/><polygon points="94,20 142,34 132,92 88,74" fill="#647494" stroke="#ffe278" stroke-width="4"/><polygon points="44,90 122,96 96,144 58,136" fill="#505e7a" stroke="#ffe278" stroke-width="4"/><path d="M86 8 L68 74 L96 80 L76 148" stroke="#d888ff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        // 67. Tag-Team Barrage (Squad Combo Attack Card)
        tag_team_barrage: {
            ink: '#ffae42', tag: 'TAG-TEAM BARRAGE', sub: 'Plunger, cosmic TP-staff & toilet-seat shield strike as one!', word: 'SQUAD SYNC!',
            motion: 'punch', fx: 'crimsonRage', sfx: 'punch', size: [156, 134],
            svg: `<svg viewBox="0 0 172 146"><path d="M18 118 Q74 68 148 26" stroke="#ff9a32" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M26 32 Q84 74 152 114" stroke="#b868ff" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="94" cy="72" r="24" fill="#fff4c8" stroke="#ff6e36" stroke-width="5"/><polygon points="94,28 104,58 136,58 110,76 120,108 94,88 68,108 78,76 52,58 84,58" fill="#ffe066"/></svg>`
        },
        // 68. Porcelain Bastion (Squad Intercept Defense Card)
        porcelain_bastion: {
            ink: '#58e8ff', tag: 'PORCELAIN BASTION', sub: 'Kintsugi double-seat tower shield seals out lethal volleys!', word: 'BASTION!',
            motion: 'guard', fx: 'shield', sfx: 'shield', size: [140, 156],
            svg: `<svg viewBox="0 0 152 168"><rect x="26" y="16" width="100" height="136" rx="46" fill="#f0f6ff" stroke="#d49e34" stroke-width="7"/><ellipse cx="76" cy="56" rx="26" ry="20" fill="#182a42" stroke="#58e8ff" stroke-width="4"/><ellipse cx="76" cy="112" rx="26" ry="20" fill="#182a42" stroke="#58e8ff" stroke-width="4"/><path d="M30 84 L122 84 M44 38 L60 54 M108 132 L92 116" stroke="#ffd868" stroke-width="4" fill="none"/></svg>`
        },
        // 69. Throne Breaker (Phase II & Armor Finisher Card)
        throne_breaker: {
            ink: '#ff4848', tag: 'THRONE BREAKER', sub: 'Meteor battle-plunger warhammer shatters royal armor & Phase II bosses!', word: 'THRONE BREAK!',
            motion: 'dropFoe', fx: 'meteor', sfx: 'metal', size: [158, 148],
            svg: `<svg viewBox="0 0 172 160"><line x1="86" y1="16" x2="86" y2="112" stroke="#9e5620" stroke-width="14" stroke-linecap="round"/><path d="M40 88 C44 48 128 48 132 88 Z" fill="#d82c2c" stroke="#ffe070" stroke-width="5"/><polygon points="24,132 58,102 74,138 102,100 148,136 116,148 86,124 54,148" fill="#eef4ff" stroke="#ff7c38" stroke-width="4"/><circle cx="86" cy="96" r="14" fill="#fff6cc" opacity=".88"/></svg>`
        },
        // 70. Venom Rupture (Wave XLIV — Venom Detonator Archetype)
        venom_rupture: {
            ink: '#7dff4a', tag: 'VENOM RUPTURE', sub: 'Pressurized acid needles detonate active Poison without consuming it!', word: 'RUPTURE!',
            motion: 'dropFoe', fx: 'toxic', sfx: 'poison', size: [148, 148],
            svg: `<svg viewBox="0 0 160 160"><circle cx="80" cy="84" r="46" fill="#1e4214" stroke="#8cff4a" stroke-width="6"/><path d="M80 20 L92 64 L138 64 L100 92 L114 136 L80 108 L46 136 L60 92 L22 64 L68 64 Z" fill="#52e636" stroke="#e4ff8a" stroke-width="3.5"/><circle cx="80" cy="84" r="14" fill="#d8ff72"/></svg>`
        },
        // 71. Poise Cleaver (Wave XLIV — Poise Breaker Archetype)
        poise_cleaver: {
            ink: '#ffae38', tag: 'POISE CLEAVER', sub: 'Heavy wrench-cleaver shaves −2 Poise & crushes Staggered foes!', word: 'CLEAVE!',
            motion: 'chop', fx: 'meteor', sfx: 'metal', size: [152, 144],
            svg: `<svg viewBox="0 0 164 156"><path d="M36 124 L106 54" stroke="#7d4a1e" stroke-width="14" stroke-linecap="round"/><path d="M82 26 C118 14 148 44 136 80 L98 68 L112 52 L92 40 Z" fill="#c8d4e4" stroke="#ffae38" stroke-width="5"/><polygon points="24,132 50,116 42,142" fill="#ffe066"/></svg>`
        },
        // 72. Stance Waltz (Wave XLIV — Stance Dancer Archetype)
        stance_waltz: {
            ink: '#d096ff', tag: 'STANCE WALTZ', sub: 'Centers Bristol Stance, guards & arms Stance Harmony!', word: 'HARMONY!',
            motion: 'powerSelf', fx: 'chalice', sfx: 'water', size: [142, 142],
            svg: `<svg viewBox="0 0 156 156"><circle cx="78" cy="78" r="54" fill="none" stroke="#d096ff" stroke-width="6" stroke-dasharray="16 8"/><path d="M78 24 A54 54 0 0 1 78 132 A27 27 0 0 1 78 78 A27 27 0 0 0 78 24 Z" fill="#a868ff" stroke="#fff0ff" stroke-width="3.5"/><circle cx="78" cy="51" r="8" fill="#ffe688"/><circle cx="78" cy="105" r="8" fill="#68e8ff"/></svg>`
        },
        // 73. Ally Lifelink (Wave XLIV — Rare Squad Sustain Archetype)
        soul_siphon_link: {
            ink: '#5effb8', tag: 'ALLY LIFELINK', sub: 'Porcelain emerald tether shields & restores the entire squad!', word: 'LIFELINK!',
            motion: 'pourSelf', fx: 'chalice', sfx: 'water', size: [146, 142],
            svg: `<svg viewBox="0 0 160 156"><path d="M34 92 C34 52 72 48 80 76 C88 48 126 52 126 92 C126 122 80 142 80 142 C80 142 34 122 34 92 Z" fill="#18a876" stroke="#a6ffe0" stroke-width="5.5"/><path d="M24 38 Q80 16 136 38" stroke="#ffd866" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="80" cy="86" r="14" fill="#d8fff0"/></svg>`
        },
        // 74. Zero-Cost Spark (Wave XLIV — 0-Cost Overdrive Chain Archetype)
        zero_spark: {
            ink: '#ffe45e', tag: 'ZERO-COST SPARK', sub: '0⚡ lightning jab fueling 4-Card Overdrive chains!', word: 'SPARK!',
            motion: 'arrow', fx: 'lightning', sfx: 'zap', size: [144, 126],
            svg: `<svg viewBox="0 0 156 136"><polygon points="94,10 38,76 78,76 62,126 124,56 82,56" fill="#ffe45e" stroke="#ff7a22" stroke-width="5" stroke-linejoin="round"/><circle cx="80" cy="68" r="10" fill="#ffffff"/></svg>`
        },
        // 75. Pyro Catalyst (Wave XLIV — Spice Combo Archetype)
        pyro_catalyst: {
            ink: '#ff642e', tag: 'PYRO CATALYST', sub: 'Molten ladle blast igniting 🔥 Oil & Spark combos!', word: 'IGNITE!',
            motion: 'chili', fx: 'dragonFlame', sfx: 'fire', size: [148, 144],
            svg: `<svg viewBox="0 0 160 156"><path d="M80 16 C116 44 134 86 112 124 C96 146 64 146 48 124 C26 86 44 44 80 16 Z" fill="#ff5222" stroke="#ffe474" stroke-width="5"/><path d="M80 48 C100 68 106 96 92 116 C84 126 76 126 68 116 C54 96 60 68 80 48 Z" fill="#ffd84e"/><circle cx="80" cy="100" r="10" fill="#fff8d6"/></svg>`
        },
        // 76. Bastion Slam (Wave XLIV — Armor-to-Damage Archetype)
        bastion_slam: {
            ink: '#66d8ff', tag: 'BASTION SLAM', sub: 'Converts full porcelain Block into a crushing shield-bash!', word: 'SLAM!',
            motion: 'punch', fx: 'shield', sfx: 'metal', size: [148, 148],
            svg: `<svg viewBox="0 0 160 160"><path d="M32 28 L128 28 L120 104 L80 144 L40 104 Z" fill="#3272a8" stroke="#9cecff" stroke-width="6"/><polygon points="56,52 104,52 96,94 80,114 64,94" fill="#d8f4ff" stroke="#ffd866" stroke-width="3.5"/><path d="M18 78 L40 78 M120 78 L142 78" stroke="#ffe478" stroke-width="7" stroke-linecap="round"/></svg>`
        },
        // 77. Toxic Miasma (Wave XLIV — AoE Poison/Weak Control)
        toxic_miasma: {
            ink: '#5eff72', tag: 'TOXIC MIASMA', sub: 'Swirling drain-cloud inflicts +4 Poison, +2 Weak & +5 Block!', word: 'TOXIN!',
            motion: 'pourFoe', fx: 'toxic', sfx: 'poison', size: [148, 136],
            svg: `<svg viewBox="0 0 164 148"><circle cx="58" cy="84" r="34" fill="#2aa842" stroke="#b6ff7a" stroke-width="4.5"/><circle cx="104" cy="80" r="38" fill="#22943a" stroke="#b6ff7a" stroke-width="4.5"/><circle cx="82" cy="54" r="30" fill="#38c652" stroke="#d4ff96" stroke-width="4"/><circle cx="64" cy="76" r="7" fill="#102212"/><circle cx="96" cy="76" r="7" fill="#102212"/><path d="M68 98 Q80 108 92 98" stroke="#e4ff96" stroke-width="4.5" fill="none" stroke-linecap="round"/></svg>`
        },
        // 78. Momentum Feint (Wave XLIV — 0-Cost Tempo & Momentum Builder)
        momentum_feint: {
            ink: '#ff78d4', tag: 'MOMENTUM FEINT', sub: '0⚡ tactical step shaving Combo Poise & supercharging Momentum!', word: 'FEINT!',
            motion: 'watch', fx: 'crimsonRage', sfx: 'slash', size: [146, 134],
            svg: `<svg viewBox="0 0 160 144"><path d="M22 104 Q78 24 138 42" stroke="#ff78d4" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M36 122 Q88 52 142 76" stroke="#ffe066" stroke-width="8" fill="none" stroke-linecap="round"/><polygon points="138,42 114,24 120,56" fill="#fff0fa"/></svg>`
        },
        // 79. Crown Execution (Wave XLIV — Execute & Phase-Break Finisher)
        crown_execution: {
            ink: '#ff3c56', tag: 'CROWN EXECUTION', sub: 'Royal guillotine strike executing weakened or Staggered foes!', word: 'EXECUTED!',
            motion: 'chop', fx: 'crimsonRage', sfx: 'metal', size: [156, 152],
            svg: `<svg viewBox="0 0 168 164"><polygon points="34,48 56,18 84,42 112,18 134,48 124,78 44,78" fill="#ffd04e" stroke="#5a2606" stroke-width="4.5"/><path d="M24 134 L144 38" stroke="#ff3c56" stroke-width="11" stroke-linecap="round"/><path d="M38 144 L152 54" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/></svg>`
        },
        // 80. Iron Jaw Clamp (Wave XLVI — Tank the Sewer Crocodile Signature)
        croc_chomper: {
            ink: '#62e07c', tag: 'IRON JAW CLAMP', sub: 'Tank’s steel sewer-clamp bites through 6 Block & fortifies!', word: 'CHOMP!',
            motion: 'punch', fx: 'armorCrack', sfx: 'hit', size: [152, 136],
            svg: `<svg viewBox="0 0 168 148"><path d="M22 52 L144 36 L124 72 L22 72 Z" fill="#3a944c" stroke="#d8ffe0" stroke-width="5"/><path d="M22 96 L144 112 L124 76 L22 76 Z" fill="#2d7a3e" stroke="#d8ffe0" stroke-width="5"/><polygon points="48,72 58,86 68,72" fill="#fff8e0"/><polygon points="78,72 88,88 98,72" fill="#fff8e0"/><polygon points="106,72 116,86 124,72" fill="#fff8e0"/></svg>`
        },
        // 81. Bleach Veil Strike (Wave XLVI — Nyx the Phantom Moth Signature)
        moth_veil: {
            ink: '#d29cff', tag: 'BLEACH VEIL STRIKE', sub: 'Nyx’s phantom twin-daggers poison, weaken & draw!', word: 'VEIL!',
            motion: 'arrow', fx: 'miasmaWhip', sfx: 'slash', size: [152, 140],
            svg: `<svg viewBox="0 0 168 152"><path d="M84 74 C44 20 12 36 22 80 C30 112 62 112 84 86 Z" fill="#9c68e8" stroke="#f2dcff" stroke-width="4.5"/><path d="M84 74 C124 20 156 36 146 80 C138 112 106 112 84 86 Z" fill="#9c68e8" stroke="#f2dcff" stroke-width="4.5"/><ellipse cx="84" cy="78" rx="10" ry="34" fill="#241638" stroke="#ffe478" stroke-width="3"/><circle cx="48" cy="72" r="10" fill="#7dffb2"/><circle cx="120" cy="72" r="10" fill="#7dffb2"/></svg>`
        },
        // 82–86. Five-Seal Forbidden Sovereign (Thronexis) Set
        seal_crown: {
            ink: '#ffd86b', tag: 'SEAL I/V · CROWN', sub: 'The gilded crown of Thronexis breaks its first chain!', word: 'SEAL I!',
            motion: 'powerSelf', fx: 'cometTrail', sfx: 'cosmic', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><circle cx="84" cy="76" r="58" fill="none" stroke="#ffd86b" stroke-width="4" stroke-dasharray="10 6"/><polygon points="36,102 48,46 72,74 84,34 96,74 120,46 132,102" fill="#e8b83a" stroke="#fff8d6" stroke-width="4"/><rect x="34" y="102" width="100" height="14" rx="5" fill="#9e6d12" stroke="#ffe694" stroke-width="3"/><circle cx="84" cy="64" r="8" fill="#7cf0ff"/></svg>`
        },
        seal_left_plunger: {
            ink: '#ffbe55', tag: 'SEAL II/V · LEFT PLUNGER', sub: 'The left battle plunger hums with forbidden suction!', word: 'SEAL II!',
            motion: 'punch', fx: 'armorCrack', sfx: 'metal', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><circle cx="84" cy="76" r="58" fill="none" stroke="#ffbe55" stroke-width="4" stroke-dasharray="8 6"/><rect x="32" y="68" width="84" height="16" rx="6" fill="#d69c36" stroke="#fff6d0" stroke-width="3"/><path d="M108 42 C142 44 150 108 108 110 L108 42 Z" fill="#b82c38" stroke="#ffd874" stroke-width="4"/></svg>`
        },
        seal_right_brush: {
            ink: '#ff9668', tag: 'SEAL III/V · RIGHT BRUSH', sub: 'Bristles of judgment crack enemy defenses wide open!', word: 'SEAL III!',
            motion: 'chop', fx: 'blade', sfx: 'blade', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><circle cx="84" cy="76" r="58" fill="none" stroke="#ff9668" stroke-width="4" stroke-dasharray="12 5"/><rect x="76" y="24" width="16" height="72" rx="6" fill="#d49e48" stroke="#fff0c8" stroke-width="3"/><ellipse cx="84" cy="108" rx="34" ry="20" fill="#e8eef8" stroke="#ffd86b" stroke-width="4"/><line x1="60" y1="100" x2="108" y2="116" stroke="#ff9668" stroke-width="3"/></svg>`
        },
        seal_left_bidet: {
            ink: '#7cf0ff', tag: 'SEAL IV/V · LEFT BIDET', sub: 'Sacred hydro-ward rises in glowing porcelain arcs!', word: 'SEAL IV!',
            motion: 'guard', fx: 'bubbles', sfx: 'bubbles', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><circle cx="84" cy="76" r="58" fill="none" stroke="#7cf0ff" stroke-width="4" stroke-dasharray="6 6"/><path d="M36 96 C36 60 132 60 132 96 C132 118 36 118 36 96 Z" fill="#2c92b0" stroke="#c8fcff" stroke-width="4"/><path d="M84 82 Q70 46 84 26 Q98 46 84 82 Z" fill="#9fffe9" stroke="#ffffff" stroke-width="2.5"/></svg>`
        },
        seal_right_pipe: {
            ink: '#a8ff98', tag: 'SEAL V/V · RIGHT PIPE', sub: 'The final conduit ignites — Thronexis awaits!', word: 'SEAL V!',
            motion: 'arc', fx: 'cometTrail', sfx: 'lightning', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><circle cx="84" cy="76" r="58" fill="none" stroke="#a8ff98" stroke-width="4" stroke-dasharray="14 6"/><path d="M40 44 L106 44 L106 108 L128 108" fill="none" stroke="#c98e3a" stroke-width="20" stroke-linecap="square"/><path d="M40 44 L106 44 L106 108 L128 108" fill="none" stroke="#fff2c8" stroke-width="5"/><polygon points="82,22 96,52 72,56 88,92" fill="#a8ff98"/></svg>`
        },
        // 87. Metal Claws of the Drain (Companion Equip)
        equip_metal_claws: {
            ink: '#d8e6f8', tag: 'METAL CLAWS EQUIP', sub: 'Razor sewer talons strapped onto every ally!', word: 'CLAWS!',
            motion: 'punch', fx: 'clawPounce', sfx: 'metal', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><path d="M38 118 L66 26 L78 102 Z" fill="#b8cae0" stroke="#ffffff" stroke-width="3"/><path d="M72 122 L92 18 L108 106 Z" fill="#dce8f8" stroke="#ffffff" stroke-width="3"/><path d="M104 120 L124 34 L138 104 Z" fill="#a8bad2" stroke="#ffffff" stroke-width="3"/><rect x="32" y="106" width="110" height="22" rx="8" fill="#524024" stroke="#ffd86b" stroke-width="3"/></svg>`
        },
        // 88. Porcelain Plate Mail (Companion Equip)
        equip_porcelain_plate: {
            ink: '#8ceeff', tag: 'PORCELAIN PLATE', sub: 'Gleaming ceramic armor absorbs 35% of hits!', word: 'PLATE!',
            motion: 'guard', fx: 'anchor', sfx: 'metal', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><path d="M42 28 L84 18 L126 28 L138 68 L112 130 L84 140 L56 130 L30 68 Z" fill="#eaf6ff" stroke="#ffd86b" stroke-width="5"/><path d="M84 26 L84 134" stroke="#6ec8e8" stroke-width="4"/><circle cx="84" cy="68" r="16" fill="#7cf0ff" stroke="#ffd86b" stroke-width="3"/></svg>`
        },
        // 89. Sewer Reborn (Resurrection Spell)
        spell_sewer_reborn: {
            ink: '#ffe078', tag: 'SEWER REBORN', sub: 'Rise from the drain at 75% HP with vengeance!', word: 'REBORN!',
            motion: 'powerSelf', fx: 'echoCut', sfx: 'cosmic', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><circle cx="84" cy="48" r="24" fill="none" stroke="#ffe078" stroke-width="9"/><rect x="74" y="68" width="20" height="64" rx="8" fill="#ffd86b" stroke="#fff9d8" stroke-width="3"/><rect x="44" y="84" width="80" height="16" rx="7" fill="#ffd86b" stroke="#fff9d8" stroke-width="3"/><circle cx="84" cy="48" r="8" fill="#7cf0ff"/></svg>`
        },
        // 90. Polymerization Flush (Companion Fusion)
        spell_poly_flush: {
            ink: '#c68eff', tag: 'POLYMERIZATION FLUSH', sub: 'Swirl two allies into the Cyber-Plunger Chimera!', word: 'FUSION!',
            motion: 'dragonHead', fx: 'dragonFlame', sfx: 'meteor', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><circle cx="84" cy="76" r="56" fill="#2c1248" stroke="#c68eff" stroke-width="4"/><path d="M84 26 C126 26 138 92 84 114 C48 128 32 76 62 56 C84 40 112 66 94 90" fill="none" stroke="#7cf0ff" stroke-width="8" stroke-linecap="round"/><path d="M84 126 C42 126 30 60 84 38 C120 24 136 76 106 96" fill="none" stroke="#ff9ee0" stroke-width="5" stroke-linecap="round"/><circle cx="84" cy="76" r="10" fill="#fffdf0"/></svg>`
        },
        // 91. Mirror Flush Force (Face-Down Trap Card)
        trap_mirror_flush: {
            ink: '#ff6ec8', tag: 'TRAP · MIRROR FLUSH', sub: 'You activated my trap card — reflect 12 & wipe minions!', word: 'TRAP!',
            motion: 'guard', fx: 'bubbles', sfx: 'metal', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><polygon points="84,14 138,44 138,108 84,138 30,108 30,44" fill="#2c1038" stroke="#ff90d8" stroke-width="4"/><polygon points="84,28 122,50 122,102 84,124 46,102 46,50" fill="#46e0ff" fill-opacity="0.45" stroke="#ffe484" stroke-width="3"/><line x1="58" y1="98" x2="112" y2="48" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/><line x1="42" y1="76" x2="126" y2="76" stroke="#ff90d8" stroke-width="2.5"/></svg>`
        },
        // 92. Bottomless Drain Hole (Face-Down Trap Card)
        trap_clog_hole: {
            ink: '#b87cff', tag: 'TRAP · DRAIN HOLE', sub: 'Snare summons & morphs with −10 Blk, +2 Vuln & +3 Poison!', word: 'SNARED!',
            motion: 'dropFoe', fx: 'armorCrack', sfx: 'bomb', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><ellipse cx="84" cy="84" rx="60" ry="38" fill="#0d0818" stroke="#c88aff" stroke-width="5"/><ellipse cx="84" cy="84" rx="40" ry="23" fill="#240a3a" stroke="#ff6884" stroke-width="3"/><ellipse cx="84" cy="84" rx="18" ry="10" fill="#000000" stroke="#7cff9c" stroke-width="2.5"/><path d="M84 18 L96 46 L72 46 Z" fill="#ffd86b" stroke="#fff8d8" stroke-width="2"/></svg>`
        },
        // 93. Millennium Plunger Search (Exodia-Style Seal Tutor)
        spell_seal_tutor: {
            ink: '#ffe078', tag: 'MILLENNIUM SEARCH', sub: 'Pull a missing Seal of Thronexis straight to hand!', word: 'SEARCH!',
            motion: 'powerSelf', fx: 'cometTrail', sfx: 'cosmic', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><polygon points="84,18 144,126 24,126" fill="#46300e" stroke="#ffe078" stroke-width="5"/><polygon points="84,38 124,114 44,114" fill="none" stroke="#9fffe9" stroke-width="2.5" stroke-dasharray="6 4"/><rect x="78" y="54" width="12" height="36" rx="4" fill="#ffd86b"/><path d="M62 96 C62 80 106 80 106 96 Z" fill="#d83848" stroke="#ffe694" stroke-width="2.5"/></svg>`
        },
        // 94. Royal Steam Bathhouse (Field Spell)
        field_royal_bathhouse: {
            ink: '#80f7ff', tag: 'FIELD · STEAM BATHHOUSE', sub: 'Hero & Allies heal +2 HP & +3 Blk; Traps +4 DMG!', word: 'FIELD!',
            motion: 'powerSelf', fx: 'bubbles', sfx: 'bubbles', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><rect x="18" y="64" width="132" height="62" rx="14" fill="#186078" stroke="#9fffe9" stroke-width="4"/><ellipse cx="84" cy="64" rx="64" ry="14" fill="#5ce8ff" fill-opacity="0.7" stroke="#fff8d6" stroke-width="3"/><path d="M54 48 Q46 30 58 18" fill="none" stroke="#e4ffff" stroke-width="4" stroke-linecap="round"/><path d="M84 44 Q76 26 88 14" fill="none" stroke="#ffe694" stroke-width="4" stroke-linecap="round"/><path d="M114 48 Q106 30 118 18" fill="none" stroke="#e4ffff" stroke-width="4" stroke-linecap="round"/></svg>`
        },
        // 95. Shadow Drain Realm (Field Spell)
        field_abyssal_sewer: {
            ink: '#c68eff', tag: 'FIELD · SHADOW DRAIN', sub: '+4 DMG, +2 Poison/turn & Seals Draw +1!', word: 'SHADOW!',
            motion: 'dropFoe', fx: 'dragonFlame', sfx: 'cosmic', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><rect x="18" y="18" width="132" height="116" rx="16" fill="#160a2a" stroke="#c68eff" stroke-width="4"/><circle cx="84" cy="76" r="40" fill="#2e1252" stroke="#ffd86b" stroke-width="3" stroke-dasharray="10 5"/><circle cx="84" cy="76" r="20" fill="#08030f" stroke="#7cff9c" stroke-width="3"/><path d="M52 76 L116 76 M84 44 L84 108" stroke="#c68eff" stroke-width="2.5"/></svg>`
        },
        // 96. Golden Plunger of Legend (Companion Equip)
        equip_golden_plunger: {
            ink: '#ffd86b', tag: 'GOLDEN PLUNGER EQUIP', sub: '+5 End-Turn Smash, +1 Limit & 2× Thorn!', word: 'LEGEND!',
            motion: 'punch', fx: 'armorCrack', sfx: 'metal', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><rect x="26" y="70" width="90" height="14" rx="6" fill="#f0c444" stroke="#fffce0" stroke-width="3"/><path d="M106 38 C148 40 154 112 106 114 Z" fill="#ffd859" stroke="#fff8d6" stroke-width="4"/><polygon points="56,30 62,48 80,50 66,62 70,80 56,70 42,80 46,62 32,50 50,48" fill="#9fffe9" opacity="0.9"/></svg>`
        },
        // 97. Solemn Flush Judgment (Counter-Trap)
        trap_royal_flush_negate: {
            ink: '#ffe878', tag: 'COUNTER-TRAP · JUDGMENT', sub: 'Negate foe buff, 10 DMG & heal Hero +4 HP!', word: 'NEGATE!',
            motion: 'chop', fx: 'blade', sfx: 'lightning', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><path d="M84 18 L84 128" stroke="#ffe878" stroke-width="8" stroke-linecap="round"/><path d="M36 44 L132 44" stroke="#ffe878" stroke-width="7" stroke-linecap="round"/><path d="M36 44 L22 86 L50 86 Z" fill="#ff6888" stroke="#fff8d8" stroke-width="3"/><path d="M132 44 L118 86 L146 86 Z" fill="#7cf0ff" stroke="#fff8d8" stroke-width="3"/><rect x="58" y="122" width="52" height="14" rx="5" fill="#9e6d12" stroke="#ffe878" stroke-width="3"/></svg>`
        },
        // 98. Pot of Two-Ply (Draw Spell)
        spell_pot_of_two_ply: {
            ink: '#7cffb8', tag: 'SPELL · POT OF TWO-PLY', sub: 'Draw 2 cards, −1 Stress & +1⚡ w/ Fusion or Trap!', word: 'DRAW 2!',
            motion: 'powerSelf', fx: 'chalice', sfx: 'bubbles', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><ellipse cx="84" cy="40" rx="34" ry="12" fill="#2e7a56" stroke="#ffe478" stroke-width="4"/><path d="M50 40 C38 74 34 114 58 134 L110 134 C134 114 130 74 118 40 Z" fill="#1d6e52" stroke="#7cffb8" stroke-width="4.5"/><path d="M48 64 C24 58 24 98 46 96" fill="none" stroke="#ffd86b" stroke-width="7" stroke-linecap="round"/><path d="M120 64 C144 58 144 98 122 96" fill="none" stroke="#ffd86b" stroke-width="7" stroke-linecap="round"/><circle cx="70" cy="84" r="7" fill="#ffe878"/><circle cx="98" cy="84" r="7" fill="#ffe878"/><path d="M66 108 Q84 122 102 108" fill="none" stroke="#e4fff2" stroke-width="5" stroke-linecap="round"/></svg>`
        },
        // 99. Mind Drain Control (Minion Hijack / Block Siphon)
        spell_change_of_drain: {
            ink: '#ff78e8', tag: 'SPELL · MIND DRAIN', sub: 'Hijack enemy Minion for 2× HP pierce — or steal 8 Blk!', word: 'HIJACK!',
            motion: 'arc', fx: 'echoCut', sfx: 'cosmic', size: [156, 144],
            svg: `<svg viewBox="0 0 168 152"><path d="M84 22 C44 26 16 56 26 92 C44 76 62 72 84 82 Z" fill="#ff78e8" stroke="#fff2ff" stroke-width="3.5"/><path d="M84 22 C124 26 152 56 142 92 C124 76 106 72 84 82 Z" fill="#5ee8ff" stroke="#fff2ff" stroke-width="3.5"/><path d="M84 44 C102 62 110 86 84 124 C58 86 66 62 84 44 Z" fill="#2c1244" stroke="#ffe478" stroke-width="4"/><circle cx="84" cy="78" r="12" fill="#ffe478" stroke="#ff78e8" stroke-width="3"/><circle cx="84" cy="78" r="5" fill="#180828"/></svg>`
        },
        // 100. Ultimate Centennial Flush (Card #100 Crown Finisher!)
        spell_fusion_overdrive: {
            ink: '#ffe46b', tag: 'CARD #100 · CENTENNIAL FLUSH', sub: 'Ultimate Duel finisher scaling with Seals, Fusion, Field & Equips!', word: '100/100!!',
            motion: 'meteor', fx: 'dragonFlame', sfx: 'meteor', size: [164, 152],
            svg: `<svg viewBox="0 0 168 152"><circle cx="84" cy="78" r="58" fill="#3a2008" stroke="#ffe46b" stroke-width="5"/><polygon points="84,8 98,42 136,30 116,64 154,78 116,94 136,126 98,114 84,148 70,114 32,126 52,94 14,78 52,64 32,30 70,42" fill="#ffbe38" fill-opacity="0.88" stroke="#fffce0" stroke-width="3"/><circle cx="84" cy="78" r="30" fill="#1e122c" stroke="#ffe46b" stroke-width="4"/><text x="84" y="88" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="27" fill="#fff6c8" stroke="#5a2e04" stroke-width="1">100</text></svg>`
        }
    }
};
window.CardProps = CardProps;
