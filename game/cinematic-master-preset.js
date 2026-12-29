/* Wave CCXXXI — 1-Click Global Visual Cohesion Master Presets */
(() => {
    'use strict';

    const PRESETS = {
        aaa_cinema: { label: 'AAA Cinema', icon: '🎬', desc: 'Every lighting, weather, slash, cut-in & aura engine active' },
        competitive_crisp: { label: 'Pro Crisp', icon: '⚡', desc: 'Tactical overlays ON; ornamental cut-ins/weather paused' },
        dark_oil: { label: 'Dark Oil', icon: '🎨', desc: 'All cinema engines + deep golden painterly contrast' },
        photo_pure: { label: 'Photo Pure', icon: '📸', desc: 'Soft atmospheric warmth & depth lighting for showcases' }
    };

    const CinematicMasterPreset = {
        PRESETS,
        _current: 'aaa_cinema',
        stats: {
            switches: 0,
            current: 'aaa_cinema'
        },

        current() {
            return this._current;
        },

        _toggle(mod, flag) {
            try {
                if (mod && typeof mod.setEnabled === 'function') mod.setEnabled(!!flag);
            } catch (_) {}
        },

        applyPreset(key) {
            const p = PRESETS[key] ? key : 'aaa_cinema';
            this._current = p;
            this.stats.current = p;
            this.stats.switches++;

            const root = document.documentElement;
            root.classList.remove('cmp-oil', 'cmp-photo');

            const isCrisp = p === 'competitive_crisp';
            const isPhoto = p === 'photo_pure';
            const isOil = p === 'dark_oil';

            if (isOil) root.classList.add('cmp-oil');
            if (isPhoto) root.classList.add('cmp-photo');

            // Tactical core stays ON in every preset
            this._toggle(window.CombatHudHarmony, true);
            this._toggle(window.StatusAuraVfx, true);
            this._toggle(window.BossTelegraphCinema, true);
            this._toggle(window.CardRarityAura, true);
            this._toggle(window.ComboChainAuraHud, true);
            this._toggle(window.EnergyOrbCinema, true);
            this._toggle(window.LimitReadyAura, true);
            this._toggle(window.BlockShieldCinema, true);
            this._toggle(window.BristolGaugeCinema, true);
            this._toggle(window.DeckPileCinema, true);
            this._toggle(window.IntentUrgencyCinema, true);
            this._toggle(window.CombatDockPolish, true);
            this._toggle(window.CardFocusCinema, true);
            this._toggle(window.HeaderBarCinema, true);
            this._toggle(window.AllyTriageCinema, true);
            this._toggle(window.StatusPillCinema, true);
            this._toggle(window.BossThresholdBeacon, true);
            this._toggle(window.CombatFloatPolish, true);
            this._toggle(window.CardAffordCinema, true);
            this._toggle(window.TactileFocusPolish, true);
            this._toggle(window.TurnRefillCinema, true);
            this._toggle(window.VulnerableReticleFx, true);
            this._toggle(window.WeaponEvoAura, true);
            this._toggle(window.StressPulseCinema, true);
            this._toggle(window.CombatLogCinema, true);
            this._toggle(window.PounceOverdriveCinema, true);
            this._toggle(window.AscensionBadgeCinema, true);
            this._toggle(window.LevelTagCinema, true);
            this._toggle(window.AfflictionMeterCinema, true);
            this._toggle(window.RiposteChipCinema, true);
            this._toggle(window.PopoverActionCinema, true);
            this._toggle(window.EnemyIntentBadgeFx, true);
            this._toggle(window.HeroStatusTagCinema, true);
            this._toggle(window.EnemyNameplateCinema, true);
            this._toggle(window.HpBarSparkCinema, true);
            this._toggle(window.PileCounterCinema, true);
            this._toggle(window.StatusIconsCinema, true);
            this._toggle(window.EndTurnCinema, true);
            this._toggle(window.TacticalDockCinema, true);
            this._toggle(window.HeroWeaponCinema, true);
            this._toggle(window.UnitAuraCinema, true);
            this._toggle(window.DuelHudCinema, true);
            this._toggle(window.BattleBiomeCinema, true);
            this._toggle(window.BattleLogBtnCinema, true);
            this._toggle(window.BattlePartyCinema, true);
            this._toggle(window.BristolNameCinema, true);
            this._toggle(window.BristolBadgeCinema, true);
            this._toggle(window.BristolMarkerCinema, true);
            this._toggle(window.PressureBarCinema, true);
            this._toggle(window.PopoverCtaCinema, true);
            this._toggle(window.FighterChipsCinema, true);
            this._toggle(window.StressReadoutCinema, true);
            this._toggle(window.CombatStageRimCinema, true);
            this._toggle(window.BattleFlushBtnCinema, true);
            this._toggle(window.FightIntroBannerCinema, true);
            this._toggle(window.BattleStageBeamCinema, true);
            this._toggle(window.BattleTagInCinema, true);
            this._toggle(window.BattleCompanionDockCinema, true);
            this._toggle(window.CombatArenaFrameCinema, true);
            this._toggle(window.CombatVitalsRailCinema, true);
            this._toggle(window.CombatVictoryLootCinema, true);
            this._toggle(window.CombatEndgameRailCinema, true);
            this._toggle(window.CombatUltimateLiveCinema, true);
            this._toggle(window.CombatSpriteStageCinema, true);
            this._toggle(window.CombatActionRailCinema, true);
            this._toggle(window.CombatStageParallaxCinema, true);
            this._toggle(window.CombatQuadCentennialCinema, true);
            this._toggle(window.CombatBristolSegCinema, true);
            this._toggle(window.CombatPileChipsCinema, true);
            this._toggle(window.CombatEndBtnCinema, true);
            this._toggle(window.CombatMidRailCinema, true);
            this._toggle(window.CombatCentennialSealCinema, true);
            this._toggle(window.CombatDuelBtnCinema, true);
            this._toggle(window.CombatChipBlkCinema, true);
            this._toggle(window.CombatAscCueCinema, true);
            this._toggle(window.CombatPrValCinema, true);
            this._toggle(window.CombatStageBeamCinema, true);
            this._toggle(window.CombatStageSigilCinema, true);
            this._toggle(window.CombatVictoryLineupCinema, true);
            this._toggle(window.CombatLegendPortraitCinema, true);
            this._toggle(window.CombatDuelSpritesCinema, true);
            this._toggle(window.CombatUltimateCinemaFx, true);
            this._toggle(window.CombatFnCaptionCinema, true);
            this._toggle(window.CombatQuincentennialHudCinema, true);
            this._toggle(window.CombatHudBoxCinema, true);
            this._toggle(window.CombatWarpIntroCinema, true);
            this._toggle(window.CombatWave512BinaryCinema, true);
            this._toggle(window.CombatEnemyIntentCinema, true);
            this._toggle(window.CombatWave490TricentennialCinema, true);
            this._toggle(window.CombatLimitTableCinema, true);
            this._toggle(window.CombatBristolPressureCinema, true);
            this._toggle(window.CombatGiga500VitalsCinema, true);
            this._toggle(window.CombatPilesCompanionsCinema, true);
            this._toggle(window.CombatWave510CuePounceCinema, true);
            this._toggle(window.CombatRiposteLineupCinema, true);
            this._toggle(window.CombatQuincentennialCrownCinema, true);
            this._toggle(window.CombatGiga520SilverCinema, true);
            this._toggle(window.CombatWave555OverdriveCinema, true);
            this._toggle(window.CombatGiga530MonumentCinema, true);
            this._toggle(window.CombatBinary128StageCinema, true);
            this._toggle(window.CombatMode300CrownCinema, true);
            this._toggle(window.CombatGiga540SolarCinema, true);
            this._toggle(window.CombatWave576VitalsCinema, true);
            this._toggle(window.CombatGiga550MonumentCinema, true);
            this._toggle(window.CombatTriple555OverdriveCinema, true);
            this._toggle(window.CombatCrown540DuelCinema, true);
            this._toggle(window.CombatGiga560JubileeCinema, true);
            this._toggle(window.FFCombatPolish, !isCrisp);
            this._toggle(window.FFAttackChoreo, !isCrisp);

            // Ambient / cinema layers
            this._toggle(window.ArenaFloorDepth, true);
            this._toggle(window.DynamicStageLighting, true);
            this._toggle(window.ArenaTorchlightFx, !isCrisp);
            this._toggle(window.CombatEntrances, !isCrisp);
            this._toggle(window.BanterFrameCinema, !isCrisp);
            this._toggle(window.AftermathScreenCinema, !isCrisp);
            this._toggle(window.FighterRimlightFx, !isCrisp);
            this._toggle(window.MapConstellationFx, !isCrisp);
            this._toggle(window.SanctuaryDepthFx, !isCrisp);
            this._toggle(window.ModalAmbianceFx, !isCrisp);
            this._toggle(window.TitleEmblemCinema, !isCrisp);
            this._toggle(window.BossLetterboxFx, !isCrisp);
            this._toggle(window.KoFinisherPulse, !isCrisp);
            this._toggle(window.QuarterMillenniumAura, !isCrisp);
            this._toggle(window.ShopLootCinema, !isCrisp);
            this._toggle(window.HandDrawGlint, !isCrisp);
            this._toggle(window.FameMuseumPolish, !isCrisp);
            this._toggle(window.HudTelemetryPolish, !isCrisp);
            this._toggle(window.ComboBannerCinema, !isCrisp);
            this._toggle(window.CorridorScouterFx, !isCrisp);
            this._toggle(window.UltimateCaptionCinema, !isCrisp);
            this._toggle(window.AchievementToastCinema, !isCrisp);
            this._toggle(window.HouseRitualCinema, !isCrisp);
            this._toggle(window.BreachWeaponCinema, !isCrisp);
            this._toggle(window.PartyRosterCinema, !isCrisp);
            this._toggle(window.MapFooterCinema, !isCrisp);
            this._toggle(window.TitleVolumeCinema, !isCrisp);
            this._toggle(window.HomecomingDialogCinema, !isCrisp);
            this._toggle(window.DefeatEmbersCinema, !isCrisp);
            this._toggle(window.FameStatueCinema, !isCrisp);
            this._toggle(window.VictoryOverlayCinema, !isCrisp);
            this._toggle(window.HouseFooterCinema, !isCrisp);
            this._toggle(window.TouchPadCinema, !isCrisp);
            this._toggle(window.ResultScoreCinema, !isCrisp);
            this._toggle(window.RunChronicleCinema, !isCrisp);
            this._toggle(window.TideModeCinema, !isCrisp);
            this._toggle(window.MuseumGridCinema, !isCrisp);
            this._toggle(window.MapHeaderCinema, !isCrisp);
            this._toggle(window.BreachProfileCinema, !isCrisp);
            this._toggle(window.FameLedgerCinema, !isCrisp);
            this._toggle(window.RoomBarCinema, !isCrisp);
            this._toggle(window.HouseSidebarCinema, !isCrisp);
            this._toggle(window.TitleWordmarkCinema, !isCrisp);
            this._toggle(window.MapBriefCinema, !isCrisp);
            this._toggle(window.BreachAlchemyCinema, !isCrisp);
            this._toggle(window.HouseStatsCinema, !isCrisp);
            this._toggle(window.InteractHudCinema, !isCrisp);
            this._toggle(window.ModalHeaderCinema, !isCrisp);
            this._toggle(window.HouseHeadingCinema, !isCrisp);
            this._toggle(window.BreachSquadCinema, !isCrisp);
            this._toggle(window.CorridorHeaderCinema, !isCrisp);
            this._toggle(window.HouseProgressCinema, !isCrisp);
            this._toggle(window.HousePartyBtnCinema, !isCrisp);
            this._toggle(window.FamePlateCinema, !isCrisp);
            this._toggle(window.BreachHeadingCinema, !isCrisp);
            this._toggle(window.MapStatusCinema, !isCrisp);
            this._toggle(window.ResultBtnsCinema, !isCrisp);
            this._toggle(window.HouseKeysHintCinema, !isCrisp);
            this._toggle(window.CorridorOmenCinema, !isCrisp);
            this._toggle(window.BreachChoiceHeadCinema, !isCrisp);
            this._toggle(window.FameBookCinema, !isCrisp);
            this._toggle(window.HouseRitualBtnCinema, !isCrisp);
            this._toggle(window.CorridorDashBtnCinema, !isCrisp);
            this._toggle(window.FameDetailCinema, !isCrisp);
            this._toggle(window.BreachLedgerCinema, !isCrisp);
            this._toggle(window.HouseCardsCinema, !isCrisp);
            this._toggle(window.TitleGhostBtnsCinema, !isCrisp);
            this._toggle(window.CorridorViewportCinema, !isCrisp);
            this._toggle(window.MapNodesFrameCinema, !isCrisp);
            this._toggle(window.HouseSceneFrameCinema, !isCrisp);
            this._toggle(window.BreachWeaponsGridCinema, !isCrisp);
            this._toggle(window.ResultWrapPlaqueCinema, !isCrisp);
            this._toggle(window.HomecomingSealCinema, !isCrisp);
            this._toggle(window.CorridorWorldRailCinema, !isCrisp);
            this._toggle(window.FameStageEyeCinema, !isCrisp);
            this._toggle(window.DefeatScreenHaloCinema, !isCrisp);
            this._toggle(window.TitleContentAuraCinema, !isCrisp);
            this._toggle(window.MapRouteSvgCinema, !isCrisp);
            this._toggle(window.CorridorParallaxCinema, !isCrisp);
            this._toggle(window.HouseFloorAuraCinema, !isCrisp);
            this._toggle(window.BreachLineupCinema, !isCrisp);
            this._toggle(window.HouseDeckPreviewCinema, !isCrisp);
            this._toggle(window.TitleSublineCinema, !isCrisp);
            this._toggle(window.CorridorThroneGlowCinema, !isCrisp);
            this._toggle(window.HouseExteriorCinema, !isCrisp);
            this._toggle(window.BreachArchetypeCinema, !isCrisp);
            this._toggle(window.MapBestiaryBtnsCinema, !isCrisp);
            this._toggle(window.CorridorBgLayersCinema, !isCrisp);
            this._toggle(window.FameMuseumBountyCinema, !isCrisp);
            this._toggle(window.ResultChronicleStopsCinema, !isCrisp);
            this._toggle(window.HouseRitualCopyCinema, !isCrisp);
            this._toggle(window.BreachChoicePanelCinema, !isCrisp);
            this._toggle(window.TitleThroneBtnCinema, !isCrisp);
            this._toggle(window.HouseHudActsCinema, !isCrisp);
            this._toggle(window.CorridorHdrTitleCinema, !isCrisp);
            this._toggle(window.BreachHeroPanelCinema, !isCrisp);
            this._toggle(window.FameSquadPlateCinema, !isCrisp);
            this._toggle(window.ResultStatsEyeCinema, !isCrisp);
            this._toggle(window.HouseStatLabelsCinema, !isCrisp);
            this._toggle(window.MapFooterHintCinema, !isCrisp);
            this._toggle(window.CorridorThroneArchCinema, !isCrisp);
            this._toggle(window.HouseFloorBadgeCinema, !isCrisp);
            this._toggle(window.BreachTitleFlavCinema, !isCrisp);
            this._toggle(window.FameMuseumNoteCinema, !isCrisp);
            this._toggle(window.HouseRitualSigilCinema, !isCrisp);
            this._toggle(window.CorridorVaultFlowCinema, !isCrisp);
            this._toggle(window.ResultRatingScoreCinema, !isCrisp);
            this._toggle(window.BreachDimFlavCinema, !isCrisp);
            this._toggle(window.HouseTouchRecCinema, !isCrisp);
            this._toggle(window.CorridorStatusFarCinema, !isCrisp);
            this._toggle(window.MapNodesSvgCinema, !isCrisp);
            this._toggle(window.HouseTouchDpadCinema, !isCrisp);
            this._toggle(window.TitleContinueEyeCinema, !isCrisp);
            this._toggle(window.CorridorScouterLedgeCinema, !isCrisp);
            this._toggle(window.CorridorVaultDepthCinema, !isCrisp);
            this._toggle(window.CombatVictoryScrollCinema, !isCrisp);
            this._toggle(window.CorridorScouterHudCinema, !isCrisp);
            this._toggle(window.FameWrapStatueCinema, !isCrisp);
            this._toggle(window.CorridorInteractBtnCinema, !isCrisp);
            this._toggle(window.BreachLedgerPartyCinema, !isCrisp);
            this._toggle(window.CorridorTitleZoneCinema, !isCrisp);
            this._toggle(window.HouseHdrFooterCinema, !isCrisp);
            this._toggle(window.TitleTideBtnsCinema, !isCrisp);
            this._toggle(window.MapHdrStatusCinema, !isCrisp);
            this._toggle(window.BreachLegacyKitCinema, !isCrisp);
            this._toggle(window.FameTricentennialAuraCinema, !isCrisp);
            this._toggle(window.ResultUnlocksChronicleCinema, !isCrisp);
            this._toggle(window.DefeatStatsMsgCinema, !isCrisp);
            this._toggle(window.HouseDietCountsCinema, !isCrisp);
            this._toggle(window.CorridorScouterWorldCinema, !isCrisp);
            this._toggle(window.BreachArchDescCinema, !isCrisp);
            this._toggle(window.HouseProgressToiletCinema, !isCrisp);
            this._toggle(window.TitleSilverCrestCinema, !isCrisp);
            this._toggle(window.MapConstellationRailCinema, !isCrisp);
            this._toggle(window.CorridorLayersVaultCinema, !isCrisp);
            this._toggle(window.HousePartyChoicesCinema, !isCrisp);
            this._toggle(window.BreachClassRitualCinema, !isCrisp);
            this._toggle(window.ResultChronicleHintCinema, !isCrisp);
            this._toggle(window.HouseRitualPreviewCinema, !isCrisp);
            this._toggle(window.FameLegendPathCinema, !isCrisp);
            this._toggle(window.MapRunKitSilverCinema, !isCrisp);
            this._toggle(window.CorridorScouterSilverCinema, !isCrisp);
            this._toggle(window.TitleRoyalSealCinema, !isCrisp);
            this._toggle(window.BreachLoadoutCompanionsCinema, !isCrisp);
            this._toggle(window.HouseFloorHudCinema, !isCrisp);
            this._toggle(window.FameMuseumGridCinema, !isCrisp);
            this._toggle(window.ResultWinnerScoreCinema, !isCrisp);
            this._toggle(window.CorridorHeroOmenCinema, !isCrisp);
            this._toggle(window.MapMode300ConstellationCinema, !isCrisp);
            this._toggle(window.DefeatEmberCrownCinema, !isCrisp);
            this._toggle(window.TitleGrokVolCinema, !isCrisp);
            this._toggle(window.HouseScenePlayerCinema, !isCrisp);
            this._toggle(window.BreachDimArchetypeCinema, !isCrisp);
            this._toggle(window.FameStatueSquadCinema, !isCrisp);
            this._toggle(window.MapRunStatusWineCinema, !isCrisp);
            this._toggle(window.CorridorVaultHeroCinema, !isCrisp);
            this._toggle(window.HouseRitualDeckEmeraldCinema, !isCrisp);
            this._toggle(window.ResultChronicleAmberCinema, !isCrisp);
            this._toggle(window.BreachWeaponsCobaltCinema, !isCrisp);
            this._toggle(window.FameBountyPeriwinkleCinema, !isCrisp);
            this._toggle(window.TitleBestiaryPlatinumCinema, !isCrisp);
            this._toggle(window.MapNodesPlatinumCinema, !isCrisp);
            this._toggle(window.CardHandCinema, !isCrisp);
            this._toggle(window.WeaponSlashVfx, !isCrisp);
            this._toggle(window.ElementalImpactVfx, !isCrisp);
            this._toggle(window.PoiseShatterCinema, !isCrisp);
            this._toggle(window.VictoryPlaqueCinema, !isCrisp);
            this._toggle(window.ComboFinisherCinema, !isCrisp && !isPhoto);
            this._toggle(window.CombatHitstopCamera, !isCrisp && !isPhoto);
            this._toggle(window.CompanionCalloutCinema, !isCrisp && !isPhoto);
            this._toggle(window.RelicProcCinema, !isCrisp && !isPhoto);
            this._toggle(window.CritImpactFlash, !isCrisp && !isPhoto);
            this._toggle(window.OverdriveSparksFx, !isCrisp && !isPhoto);
            this._toggle(window.BattlefieldWeather3D, !isCrisp);
            this._toggle(window.CombatAudioVisualizer, !isCrisp && !isPhoto);
            this._toggle(window.BossPhaseArenaMorph, !isCrisp);
            this._toggle(window.TurnBannerCinema, !isCrisp && !isPhoto);

            return this._current;
        }
    };

    window.CinematicMasterPreset = CinematicMasterPreset;
})();
