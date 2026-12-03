import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { getIPAPronunciation } from "@/lib/cmuDictWrapper";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Flame, Trophy, Skull, Star, AlertTriangle, Coins, Volume2, VolumeX, Snowflake, Zap, Sword, Flower2, Heart, Wind as WindIcon, Binary, Shield as ShieldIcon, Bomb, Target, Sparkles, Ban as SparklesIconOff } from "lucide-react";
import { RPGBattleBackground } from "./RPGBattleBackground";
import { RPGCharacter } from "./RPGCharacter";
import { RPGDialogueBox } from "./RPGDialogueBox";
import { RPGCommandMenu } from "./RPGCommandMenu";
import { RPGPartyStats } from "./RPGPartyStats";

import { RPGWordReader } from "./RPGWordReader";
import { RPGWordBarrage } from "./RPGWordBarrage";
import { RPGFireballBarrage } from "./RPGFireballBarrage";
import { RPGAsteroidBarrage } from "./RPGAsteroidBarrage";
import { RPGBeastSwarm } from "./RPGBeastSwarm";
import { RPGIceCrystalBarrage } from "./RPGIceCrystalBarrage";
import { RPGGhostlyWhispers } from "./RPGGhostlyWhispers";
import { RPGRollingBoulders } from "./RPGRollingBoulders";
import { RPGEnemyTransition } from "./RPGEnemyTransition";
import { RPGSpellEffects } from "./RPGSpellEffects";
import { RPGDataBurstEffect } from "./RPGDataBurstEffect";
import { RPGCoinDrop } from "./RPGCoinDrop";
// NEW: Import the attack mini-games (Word Blitz removed - caused crashes)
import { RPGWordShield } from "./RPGWordShield";
import { RPGSpellCombo } from "./RPGSpellCombo";
// NEW: Import 2 new mini-games
import { RPGWordCannon } from "./RPGWordCannon";
import { RPGSpeedTypist } from "./RPGSpeedTypist";
// NEW: Import Quick Block for enemy attacks
import { RPGQuickBlock } from "./RPGQuickBlock";
// NEW: Import Tug of War and Balloon Battle modes
import { RPGTugOfWar } from "./RPGTugOfWar";
import { RPGBalloonBattle } from "./RPGBalloonBattle";
import { RPGGoblinHorde } from "./RPGGoblinHorde";
// NEW: Import Fireball Defense mode
import { RPGFireballDefense } from "./RPGFireballDefense";
import { RPGWordNinja } from "./RPGWordNinja";
import { RPGPvPBattle } from "./RPGPvPBattle";
import { RPGCoopBattle } from "./RPGCoopBattle";
import { RPGVictoryArena } from "./RPGVictoryArena";
import { RPGConnectionChooser, ConnectionMode } from "./RPGConnectionChooser";
import { RPGMultiplayerLobby } from "./RPGMultiplayerLobby";
import { RPGOnlinePvPBattle } from "./RPGOnlinePvPBattle";
import { RPGOnlineCoopBattle } from "./RPGOnlineCoopBattle";
import { MultiplayerRoomReadyPayload, MultiplayerRoomSnapshot } from "./multiplayerRoomTypes";
// NEW: Import 6 new world mini-games
import { RPGWordEcho } from "./RPGWordEcho";
import { RPGWindChase } from "./RPGWindChase";
import { RPGInkSplash } from "./RPGInkSplash";
import { RPGCrystalPrison } from "./RPGCrystalPrison";
// RPGLightningStorm retired — caused tab/computer freeze. Trigger path is defensively remapped.
import { RPGVoidPull } from "./RPGVoidPull";
import { RPGGroundRipple } from "./RPGGroundRipple";
import { RPGWebTrap } from "./RPGWebTrap";
// NEW: Import character selection
import { RPGCharacterSelect, PlayableCharacter } from "./RPGCharacterSelect";
import { Spell } from "./RPGSpellMenu";
import { Item } from "./RPGItemMenu";
// NEW: Literacy features
import { RPGWordPowerUp } from "./RPGWordPowerUp";
import { RPGVocabShield } from "./RPGVocabShield";
import { RPGContextClue } from "./RPGContextClue";
import { ComprehensionQuiz } from "./ComprehensionQuiz";
import { isPowerWord, getWordDefinition, WORD_DEFINITIONS } from "./VocabularyTracker";
import { 
  heroKnight, 
  allyWizard,
  princessElla,
  getEnemyForBattle,
  heroDialogue,
  wizardDialogue,
  RPGEnemy,
  MiniGameType,
  RPGCharacter as RPGCharacterType,
} from "@/lib/rpgBattleData";
import { getAgentHero, getAgentEnemy, getAgentBossForWorld, agentHeroDialogue, agentCompanionDialogue } from "@/lib/agentBattleData";
import { getStoredTheme } from "@/lib/gameTheme";
import { CuratedStory } from "@/data/curatedStories";
import { calculateGoldEarned, calculateXpEarned, STORE_ITEMS } from "@/lib/gameEconomy";
import { SoundEffects } from "@/lib/pronunciationPlayer";
import { speechManager } from "@/lib/speechRecognitionManager";
import { supabase } from "@/integrations/supabase/client";
import { updateStudentReadingStats as updateSharedReadingStats } from "@/lib/updateStudentReadingStats";
import { useMLIntegration } from "@/hooks/useMLIntegration";
import { usePlayerInventory } from "@/hooks/usePlayerInventory";
import { usePlayerPets } from "@/hooks/usePlayerPets";
import { useEquippedStats } from "@/hooks/useEquippedStats";
import { generateHighlight } from "@/hooks/useHighlightCards";
import { RPGHighlightCard, type HighlightPayload } from "./v2/RPGHighlightCard";
import { isBossType, getBossSpectacle } from "@/lib/rpgBossSpectacle";
import { calculatePetBonus, calculatePetAttackDamage } from "@/lib/petsData";
import { PetBattleCompanion } from "./PetBattleCompanion";
import { useVerbAnimation, type VerbTrigger } from "@/hooks/useVerbAnimation";
import { VerbAnimationLayer } from "@/components/aura/game/effects/VerbAnimationLayer";
import { awardQuestProgress } from "@/hooks/useDailyQuests";
import {
  getImpactProfile,
  prefersReducedMotion,
  intensityForDamage,
  hapticForIntensity,
  haptic,
  setHapticsEnabled,
  streakHeat,
  streakTier,
  ULTIMATE_MAX,
  ultimateChargeForWord,
  ultimateDamage,
  type ImpactIntensity,
} from "@/lib/rpgGameFeel";
// SPECTACLE ENGINE — canvas particle/beam layer + camera rig. Presentation
// only: it draws on top of the arena and never touches damage or speech.
import { RPGSpectacleCanvas } from "./v2/RPGSpectacleCanvas";
import { RPGBossSpectacle } from "./v2/RPGBossSpectacle";
import { getPresentationMode, setPresentationMode, nextPresentationMode, shouldShowWordCue } from '@/lib/rpg/presentationPreference';
import { setSpectacleAudioEnabled } from "@/lib/rpg/spectacleAudio";
import { emitSpectacle, setSpectacleEnabled } from "@/lib/rpg/spectacleEngine";
import { ARENA_ANCHORS, ELEMENT_HUES, playAttack, playEnemyAttack, playBossTransform, playFinalBlow, playBossMechanic, hexToHslTriplet } from "@/lib/rpg/attackChoreography";
import { cameraPunch, cameraReset, cameraBossDrift, useSpectacleCamera } from "@/lib/rpg/spectacleCamera";
import { bumpProgress } from "@/lib/rpg/rpgUnlocks";
import { RPGCombatCoachMarks, hasSeenCombatCoach } from "./v2/RPGCombatCoachMarks";
import { readScopedFlag, writeScopedFlag } from "@/lib/rpg/tutorialScope";

/* ------------------------------------------------------------------ */
/* Block-training counter                                              */
/* ------------------------------------------------------------------ */
// The loud "READ FAST TO BLOCK!" prompt is training wheels. Once a child has
// actually blocked a few times, it retires to the subtle red flash so the
// arena stops shouting instructions they already know.
// Scoped per student, not per device: a shared classroom iPad must teach every
// child, not just the first one to pick it up.
const BLOCK_TRAINING_KEY = 'yubi.rpg.blocks.landed.v1';
const BLOCK_TRAINING_TARGET = 3;

function blockSuccessCount(): number {
  return Number(readScopedFlag(BLOCK_TRAINING_KEY) ?? 0) || 0;
}

function bumpBlockSuccess() {
  writeScopedFlag(BLOCK_TRAINING_KEY, String(blockSuccessCount() + 1));
}








// Sound effects singleton
const battleSounds = new SoundEffects();

type EnemyType = 'minion' | 'guard' | 'elite' | 'boss' | 'final_boss' | 'dragon' | 'mini_beast' | 'ice_golem' | 'shadow_wraith' | 'stone_guardian' | 'cave_troll' | 'crystal_spider' | 'echo_wraith' | 'storm_harpy' | 'cloud_giant' | 'zephyr' | 'ink_kraken' | 'reef_guardian' | 'leviathan' | 'void_phantom' | 'reality_shifter' | 'word_eater' | 'goblin_shaman' | 'fire_elemental' | 'lava_hound' | 'ember_drake' | 'crystal_knight' | 'prism_mage' | 'crystal_queen' | 'star_sprite' | 'comet_wolf' | 'nova_titan' | 'tome_golem' | 'page_wraith' | 'the_librarian' | 'vault_sentinel' | 'vault_drone' | 'the_vault_keeper' | 'shadow_operative' | 'shadow_drone' | 'the_shadow_broker' | 'frost_trooper' | 'ice_drone' | 'the_frostbite' | 'maze_runner' | 'tunnel_rat' | 'the_minotaur' | 'lab_guard' | 'bio_drone' | 'the_catalyst' | 'omega_soldier' | 'omega_elite' | 'the_omega';
// UPDATED: Added goblin_horde for Classic mode mini-game + quick_block for enemy attacks
type BattlePhase = 'intro' | 'dialogue' | 'reading' | 'combat' | 'barrage' | 'fireball_barrage' | 'asteroid_barrage' | 'beast_swarm' | 'ice_crystal_barrage' | 'ghostly_whispers' | 'rolling_boulders' | 'word_shield' | 'spell_combo' | 'dodge_words' | 'rhyme_chain' | 'speed_typist' | 'tug_of_war' | 'balloon_battle' | 'goblin_horde' | 'fireball_defense' | 'quick_block' | 'enemy_turn' | 'enemy_transition' | 'victory' | 'defeat' | 'word_echo' | 'wind_chase' | 'ink_splash' | 'crystal_prison' | 'lightning_storm' | 'void_pull' | 'ground_ripple' | 'web_trap' | 'vocab_shield' | 'context_clue' | 'boss_gate' | 'word_ninja';

// Phases that represent an active mini-game. Leaving one of these while still
// alive counts as clearing it (drives the `minigame_wins` daily quest).
const MINIGAME_PHASES = new Set<BattlePhase>([
  'barrage', 'fireball_barrage', 'asteroid_barrage', 'beast_swarm',
  'ice_crystal_barrage', 'ghostly_whispers', 'rolling_boulders', 'word_shield',
  'spell_combo', 'dodge_words', 'rhyme_chain', 'speed_typist', 'tug_of_war',
  'balloon_battle', 'goblin_horde', 'fireball_defense', 'word_echo',
  'wind_chase', 'ink_splash', 'crystal_prison', 'lightning_storm', 'void_pull',
  'ground_ripple', 'web_trap', 'vocab_shield', 'context_clue', 'word_ninja',
]);

// InventoryKey removed — now uses string keys from store items

type CommandType = 'read' | 'magic' | 'defend' | 'items';

export type BattleModeType = 'classic' | 'tug_of_war' | 'balloon' | 'pvp' | 'coop';

interface RPGBattleArenaProps {
  story: CuratedStory;
  enemyType: EnemyType;
  studentId: string;
  battleMode?: BattleModeType;
  worldNumber?: number;
  gradeMode?: string;
  onBack: () => void;
  onComplete: (victory: boolean, stats: BattleStats) => void;
}

interface BattleStats {
  wordsRead: number;
  correctWords: number;
  longestStreak: number;
  damageDealt: number;
  xpEarned: number;
  goldEarned?: number; // NEW: Add gold to stats
}

export const RPGBattleArena = ({
  story,
  enemyType,
  studentId,
  battleMode = 'classic',
  worldNumber = 1,
  gradeMode,
  onBack,
  onComplete,
}: RPGBattleArenaProps) => {
  // ML Integration for saving training data
  const { saveToAuraRecords, triggerQLearningUpdate } = useMLIntegration();
  // STORE INVENTORY: Read real purchased items from database
  const playerInventory = usePlayerInventory(studentId, gradeMode);
  // Always-current handle to the inventory API. Used inside callbacks so that
  // react-query's per-render mutation objects never destabilize dependencies.
  const inventoryApiRef = useRef(playerInventory);
  inventoryApiRef.current = playerInventory;
  const activeUpgrades = useMemo(() => playerInventory.getActiveUpgrades(), [playerInventory.getActiveUpgrades]);

  // EQUIPPED PET — drives passive bonuses + charge attack
  const { equippedPet, equippedPetData } = usePlayerPets(studentId, gradeMode);
  // EQUIPPED LOOT — RPG v2 Phase 1: adds HP + attack % + mp_regen
  const { stats: lootStats } = useEquippedStats();
  // Battle highlight card (RPG v2 Phase 4) — shown after boss defeats
  const [highlightPayload, setHighlightPayload] = useState<HighlightPayload | null>(null);
  const [highlightOpen, setHighlightOpen] = useState(false);
  const highlightFiredRef = useRef(false);
  const petBonusValue = useMemo(() => (
    equippedPet && equippedPetData ? calculatePetBonus(equippedPetData, equippedPet.level) : 0
  ), [equippedPet, equippedPetData]);
  const petBonusType = equippedPetData?.baseBonus.type;
  const petDamageBonusPct = petBonusType === 'damage_bonus' ? petBonusValue : 0;
  const petDefenseBonusPct = petBonusType === 'defense_bonus' ? petBonusValue : 0;
  const petStreakBonusPct = petBonusType === 'streak_bonus' ? petBonusValue : 0;
  const petGoldBonusPct = petBonusType === 'gold_bonus' ? petBonusValue : 0;
  const petXpBonusPct = petBonusType === 'xp_bonus' ? petBonusValue : 0;
  // Pet charge state (battle-scoped)
  const [petCharge, setPetCharge] = useState(0);
  const [petAttacking, setPetAttacking] = useState(false);
  // Multi-enemy queue system
  const buildEnemyQueue = useCallback((primaryType: EnemyType): EnemyType[] => {
    // For certain levels, add Drake the Dragon after the primary enemy
    if (primaryType === 'guard' || primaryType === 'elite') {
      return [primaryType, 'dragon'];
    }
    return [primaryType];
  }, []);
  
  const [enemyQueue] = useState<EnemyType[]>(() => buildEnemyQueue(enemyType));
  const [currentEnemyIndex, setCurrentEnemyIndex] = useState(0);
  const currentEnemyType = enemyQueue[currentEnemyIndex];
  // Memoized: `enemy` is used in many effect dependency arrays. A fresh object
  // per render would retrigger those effects forever.
  const enemy = useMemo(() => {
    const theme = getStoredTheme();
    if (theme === 'agent') {
      if (currentEnemyType === 'boss' || currentEnemyType === 'final_boss') {
        return getAgentBossForWorld(worldNumber);
      }
      return getAgentEnemy(currentEnemyType);
    }
    return getEnemyForBattle(currentEnemyType);
  }, [currentEnemyType, worldNumber]);

  const [defeatedEnemy, setDefeatedEnemy] = useState<RPGEnemy | null>(null);
  
  // Battle state
  const [phase, setPhase] = useState<BattlePhase>('intro');
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [currentSpeaker, setCurrentSpeaker] = useState<'hero' | 'wizard' | 'enemy'>('hero');
  const [currentCommand, setCurrentCommand] = useState<CommandType | null>(null);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [screenShake, setScreenShake] = useState(false);
  // === GAME FEEL ===
  // The impact layer: damage-scaled shake, hit-stop and flash. `hitStop` is a
  // VISUAL freeze only — it never gates the speech recognizer or game logic.
  const [impactIntensity, setImpactIntensity] = useState<ImpactIntensity>('normal');
  const [impactNonce, setImpactNonce] = useState(0);
  const [hitStop, setHitStop] = useState(false);
  const [impactFlash, setImpactFlash] = useState(0);
  // Boss phase gates (presentation only): 1 = normal, 2 = transformed, 3 = desperate.
  const [bossPhase, setBossPhase] = useState<1 | 2 | 3>(1);
  const [bossPhaseLabel, setBossPhaseLabel] = useState<string | null>(null);
  const bossPhasesFiredRef = useRef<Set<number>>(new Set());
  const finalBlowFiredRef = useRef(false);
  // Camera rig: push-in on charge, punch-out on contact. Declared here (above
  // every early return) so hook order stays stable across battle modes.
  const camera = useSpectacleCamera();
  useEffect(() => () => cameraReset(), []);




  
  // ========== TERMINAL STATE SAFETY INFRASTRUCTURE ==========
  // phaseRef tracks current phase synchronously for use in callbacks
  const phaseRef = useRef<BattlePhase>(phase);
  useEffect(() => { phaseRef.current = phase; }, [phase]);
  
  // Timeout registry - all game timeouts go through this so we can cancel on game-over
  const timeoutsRef = useRef<number[]>([]);
  
  const scheduleTimeout = useCallback((fn: () => void, ms: number): number => {
    const id = window.setTimeout(() => {
      // Remove from registry when executed
      timeoutsRef.current = timeoutsRef.current.filter(t => t !== id);
      fn();
    }, ms);
    timeoutsRef.current.push(id);
    return id;
  }, []);
  
  const clearAllTimeouts = useCallback(() => {
    console.log('[RPGBattle] Clearing all pending timeouts:', timeoutsRef.current.length);
    timeoutsRef.current.forEach(id => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);
  
  // Safe phase setter - BLOCKS changes if already in terminal state
  const setPhaseSafe = useCallback((next: BattlePhase, reason?: string) => {
    const current = phaseRef.current;
    // Terminal states cannot be overwritten
    if (current === 'victory' || current === 'defeat') {
      console.log('[RPGBattle] BLOCKED phase change:', next, '- already in terminal state:', current);
      return false;
    }
    console.log('[RPGBattle] Phase change:', current, '->', next, reason ? `(${reason})` : '');
    setPhase(next);
    return true;
  }, []);
  
  // Centralized game-over triggers
  const triggerVictory = useCallback((reason: string) => {
    if (phaseRef.current === 'victory' || phaseRef.current === 'defeat') {
      console.log('[RPGBattle] triggerVictory BLOCKED - already terminal');
      return;
    }
    console.log('[RPGBattle] 🏆 TRIGGERING VICTORY:', reason);
    clearAllTimeouts();
    speechManager.forceStop();
    
    // FIXED: Save collected power words to student_vocabulary on victory
    const wordsToSave = collectedPowerWordsRef.current;
    if (wordsToSave.length > 0) {
      const records = wordsToSave.map(w => ({
        student_id: studentId,
        word: w.toLowerCase(),
        definition: getWordDefinition(w),
        times_seen: 1,
        times_correct: 0,
        mastered: false,
      }));
      supabase
        .from('student_vocabulary')
        .upsert(records, { onConflict: 'student_id,word', ignoreDuplicates: true })
        .then(({ error }) => {
          if (error) console.error('[RPGBattle] Failed to save power words:', error);
          else console.log('[RPGBattle] Saved', records.length, 'power words');
        });
    }
    
    battleSounds.victoryFanfare();
    setPhase('victory');
  }, [clearAllTimeouts, studentId]);
  
  const triggerDefeat = useCallback((reason: string) => {
    if (phaseRef.current === 'victory' || phaseRef.current === 'defeat') {
      console.log('[RPGBattle] triggerDefeat BLOCKED - already terminal');
      return;
    }
    console.log('[RPGBattle] 💀 TRIGGERING DEFEAT:', reason);
    clearAllTimeouts();
    speechManager.forceStop();
    setPhase('defeat');
  }, [clearAllTimeouts]);
  // REMOVED: HP-based barrage triggers - now all mini-games are random
  
  // Character selection state for Classic mode
  const [showCharacterSelect, setShowCharacterSelect] = useState(battleMode === 'classic');
  const [selectedCharacter, setSelectedCharacter] = useState<PlayableCharacter | null>(null);
  const [companionCharacter, setCompanionCharacter] = useState<PlayableCharacter | null>(null);
  
  // Get character data from selection
  const getCharacterData = useCallback((charId: PlayableCharacter | null): RPGCharacterType => {
    const theme = getStoredTheme();
    if (theme === 'agent') {
      return getAgentHero(charId || 'valor');
    }
    switch (charId) {
      case 'elara': return allyWizard;
      case 'ella': return princessElla;
      default: return heroKnight;
    }
  }, []);
  
  const playerCharacter = getCharacterData(selectedCharacter);
  const companion = getCharacterData(companionCharacter);
  
  // Mini-game trigger states - track which games have been triggered this battle
  const [triggeredMiniGames, setTriggeredMiniGames] = useState<Set<MiniGameType>>(new Set());
  const [lastMiniGameCheck, setLastMiniGameCheck] = useState(0); // Track words read since last check
  
  // Dynamic HP-based mini-game trigger tracking - thresholds based on enemy maxHp
  const [triggeredThresholds, setTriggeredThresholds] = useState<Set<number>>(new Set());
  
  // Calculate HP thresholds based on enemy max HP
  const getHPThresholds = useCallback((maxHp: number): number[] => {
    if (maxHp >= 500) return [75, 50, 25, 10]; // 4 triggers
    if (maxHp >= 300) return [65, 50, 30, 10]; // 4 triggers
    if (maxHp >= 200) return [65, 50, 25]; // 3 triggers
    if (maxHp >= 120) return [50, 25]; // 2 triggers
    return [50]; // 1 trigger for 80-120 HP enemies
  }, []);
  
  // Random enemy attack tracking for quick block
  const [lastAttackCheck, setLastAttackCheck] = useState(0);
  const [quickBlockWords, setQuickBlockWords] = useState<string[]>([]);
  
  // Combat stats - player HP initialized based on selected character + health_boost upgrade
  const maxHpWithBoost = useMemo(() => {
    const baseHp = playerCharacter?.maxHp || heroKnight.maxHp;
    return baseHp + (activeUpgrades.health_boost || 0) + (lootStats.hp || 0);
  }, [playerCharacter?.maxHp, activeUpgrades.health_boost, lootStats.hp]);
  const [playerHp, setPlayerHp] = useState(maxHpWithBoost);

  // RPG v2 Phase 4: passive HP regen from equipped loot's mp_regen stat.
  // 1 HP per mp_regen point every 8 seconds during active battle. Cannot revive from 0.
  useEffect(() => {
    const regen = lootStats.mp_regen || 0;
    if (regen <= 0) return;
    const id = setInterval(() => {
      setPlayerHp((prev) => {
        if (prev <= 0 || prev >= maxHpWithBoost) return prev;
        return Math.min(maxHpWithBoost, prev + regen);
      });
    }, 8000);
    return () => clearInterval(id);
  }, [lootStats.mp_regen, maxHpWithBoost]);
  const [wizardMp, setWizardMp] = useState(50 + (activeUpgrades.mp_boost || 0));
  const [enemyHp, setEnemyHp] = useState(enemy.maxHp);
  const [streak, setStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [wordsRead, setWordsRead] = useState(0);
  const [correctWords, setCorrectWords] = useState(0);
  const [totalDamage, setTotalDamage] = useState(0);
  
  // Refs for volatile combat counters (prevents stale closures in callbacks)
  const streakRef = useRef(0);
  const hasManualSpellRef = useRef(false);
  const longestStreakRef = useRef(0);
  const wordsReadRef = useRef(0);
  const correctWordsRef = useRef(0);

  // ── Daily quest instrumentation ────────────────────────────────────────────
  // `words_read` fires on every correct word, so batch it instead of issuing one
  // network call per word. Flushed every WORDS_QUEST_BATCH words and on victory.
  const WORDS_QUEST_BATCH = 5;
  const pendingWordsQuestRef = useRef(0);
  const flushWordsQuest = useCallback(() => {
    const pending = pendingWordsQuestRef.current;
    if (pending <= 0) return;
    pendingWordsQuestRef.current = 0;
    void awardQuestProgress('words_read', pending);
  }, []);

  // `perfect_battles` requires finishing a battle without losing any HP. A single
  // effect on playerHp catches every damage source (attacks, mini-games, traps).
  const tookDamageRef = useRef(false);
  useEffect(() => {
    if (playerHp < maxHpWithBoost) tookDamageRef.current = true;
  }, [playerHp, maxHpWithBoost]);

  // `minigame_wins`: mini-games have ~25 separate completion handlers, so instead
  // of touching each one we watch the single phase transition every one of them
  // performs. Leaving alive is NOT enough — failed mini-games also return to
  // `reading`/`combat` alive, they just cost the player HP. So a clear is
  // "exited the mini-game phase without losing any HP while inside it".
  const prevPhaseRef = useRef<BattlePhase>('intro');
  const minigameEntryHpRef = useRef<number>(0);
  const playerHpRef = useRef(playerHp);
  useEffect(() => { playerHpRef.current = playerHp; }, [playerHp]);
  useEffect(() => {
    const prev = prevPhaseRef.current;
    prevPhaseRef.current = phase;
    if (prev === phase) return;
    if (MINIGAME_PHASES.has(phase) && !MINIGAME_PHASES.has(prev)) {
      minigameEntryHpRef.current = playerHpRef.current;
      return;
    }
    if (MINIGAME_PHASES.has(prev) && !MINIGAME_PHASES.has(phase) && phase !== 'defeat') {
      if (playerHpRef.current >= minigameEntryHpRef.current) {
        void awardQuestProgress('minigame_wins');
      }
    }
  }, [phase]);

  // Terminal phase: flush buffered words and credit every end-of-battle quest.
  // This is the ONLY place battle/boss credit is awarded — the old
  // `RPGCombatPhase` component was dead code and `RPGVictoryArena` is a bonus
  // brawl, so neither can double-count here.
  const questsSettledRef = useRef(false);
  useEffect(() => {
    if (phase !== 'victory' && phase !== 'defeat') return;
    if (questsSettledRef.current) return;
    questsSettledRef.current = true;
    flushWordsQuest();
    if (phase === 'victory') {
      void awardQuestProgress('defeat_enemies');
      void awardQuestProgress('battle_wins');
      if (isBossType(enemy.type)) void awardQuestProgress('defeat_bosses');
      if (!tookDamageRef.current) void awardQuestProgress('perfect_battles');
      // FOCUS PASS: feed the local unlock pacing (store / locker / ranks).
      // Purely onboarding cadence — it grants nothing server-side.
      bumpProgress({
        battlesWon: 1,
        levelsCompleted: 1,
        worldsCleared: enemy.type === 'final_boss' ? 1 : 0,
      });
    }

  }, [phase, flushWordsQuest, enemy.type]);


  // Never lose buffered word progress if the student leaves mid-battle.
  useEffect(() => flushWordsQuest, [flushWordsQuest]);



  
  // Track whether starter kit has been seeded (prevents re-adding mid-battle after potions are used)
  const starterKitSeededRef = useRef(false);

  // REAL INVENTORY: Build from database. Live-rebuilds on every inventory change so
  // mid-battle store purchases appear immediately.
  const battleInventory = useMemo(() => {
    const inv: Record<string, number> = {};
    const potionItems = STORE_ITEMS.filter(item => item.category === 'potion');
    potionItems.forEach(item => {
      const qty = playerInventory.getItemQuantity(item.id);
      if (qty > 0) inv[item.id] = qty;
    });
    // Starter kit ONLY on first ever load when player truly has no potions in DB.
    const totalPotions = Object.values(inv).reduce((s, v) => s + v, 0);
    if (totalPotions === 0 && !starterKitSeededRef.current) {
      starterKitSeededRef.current = true;
      inv['health_potion'] = 2;
      inv['magic_potion'] = 1;
    }
    return inv;
  }, [playerInventory.getItemQuantity]);

  // PURCHASED POWERS: Convert store power items in inventory to Spell objects
  const purchasedPowerSpells: Spell[] = useMemo(() => {
    const theme = getStoredTheme();
    const powerItems = STORE_ITEMS.filter(item => 
      item.category === 'power' && 
      playerInventory.ownedItems.includes(item.id) &&
      (item.theme === theme || item.theme === 'shared')
    );
    // Map store effect strings to Spell effect types
    const effectMap: Record<string, Spell['effect']> = {
      fire: 'fire', ice: 'ice', lightning: 'lightning', earth: 'slash',
      holy: 'nature', shadow: 'slash', nature: 'nature', wind: 'wind',
      arcane: 'lightning', nova: 'fire', time: 'ice', heal: 'heal',
      emp: 'lightning', drone: 'fire', hack: 'ice', data_wipe: 'data_burst',
      flash: 'lightning', shield: 'heal', jam: 'data_burst', plasma: 'fire',
      neural: 'lightning',
    };
    const iconMap: Record<string, any> = {
      fire: Flame, ice: Snowflake, lightning: Zap, earth: Sword,
      holy: Flower2, shadow: Sword, nature: Flower2, wind: WindIcon,
      arcane: Zap, nova: Flame, time: Snowflake, heal: Heart,
      emp: Zap, drone: Target, hack: Binary, data_wipe: Binary,
      flash: Zap, shield: ShieldIcon, jam: Binary, plasma: Bomb,
      neural: Zap,
    };
    return powerItems.map(item => {
      // Special-case powers whose value is 0 in store but have meaningful effects:
      // - time_stop / system_override: spells already skip enemy counter (free action),
      //   plus deal solid damage and grant 3 shield-charges to feel "legendary"
      // - cyber_shield: deploys 5 shield-charges (handled in handleCastSpell)
      const isTimeSkip = item.id === 'time_stop' || item.id === 'system_override';
      const baseDamage = isTimeSkip ? 45 : (item.value || 0);
      return {
        id: item.id,
        name: item.name,
        damage: baseDamage,
        mpCost: Math.max(15, Math.floor((item.price || 300) / 20)),
        icon: iconMap[item.effect || 'fire'] || Flame,
        color: theme === 'agent' ? 'from-cyan-500 to-teal-600' : 'from-purple-500 to-indigo-600',
        effect: effectMap[item.effect || 'fire'] || 'fire',
        description: item.description,
      };
    }) as Spell[];
  }, [playerInventory.ownedItems]);
  const [inventory, setInventory] = useState<Record<string, number>>({});
  
  // Ref to track latest enemyHp for use in callbacks (prevents stale closure issues in mini-games)
  const enemyHpRef = useRef(enemyHp);
  
  // Keep enemyHpRef in sync with state
  useEffect(() => {
    enemyHpRef.current = enemyHp;
  }, [enemyHp]);
  
  // Track which word indices have already been counted for accuracy (to prevent double-counting)
  // When onMiss fires, we count the miss immediately. When handleWordResult(false) fires later via "Continue",
  // we skip the wordsRead increment if already counted.
  const countedWordIndicesRef = useRef<Set<number>>(new Set());

  // Verb animation trigger — fires when student correctly reads a known verb.
  const shownWordCues = useRef(new Set<string>());
  const [triggerVerb, setTriggerVerb] = useState<VerbTrigger>(null);
  const verb = useVerbAnimation(triggerVerb);
  const verbEmoji = verb?.descriptor.kind === 'emoji' ? verb : null;
  
  // Phoneme tracking: accumulate per-phoneme accuracy throughout the battle
  const phonemeAccumulatorRef = useRef<Record<string, { correct: number; total: number }>>({});
  
  // Elara-specific: 5-word charge system for plasma barrage
  const [elaraChargeCount, setElaraChargeCount] = useState(0);
  const elaraChargeRef = useRef(0); // For stable reference in callbacks
  
  // Keep ref in sync
  useEffect(() => {
    elaraChargeRef.current = elaraChargeCount;
  }, [elaraChargeCount]);
  
  // Status effects
  const [isPoisoned, setIsPoisoned] = useState(false);
  const [poisonDamage, setPoisonDamage] = useState(0);
  const [isDebuffed, setIsDebuffed] = useState(false);
  const [debuffTurns, setDebuffTurns] = useState(0);

  // Purchased-potion buffs (battle-scoped)
  const [shieldHits, setShieldHits] = useState(0); // Shield Potion: -50% damage taken for N hits
  const [rageHits, setRageHits] = useState(0); // Rage Potion: +100% outgoing damage for N hits
  const [speedHits, setSpeedHits] = useState(0); // Speed Potion: bonus speed damage for N hits
  const [xpMultiplier, setXpMultiplier] = useState(1); // Double XP elixir
  const [goldMultiplier, setGoldMultiplier] = useState(1); // Lucky Coin
  const [reviveAvailable, setReviveAvailable] = useState(false); // Set true once revive happens to prevent loop
  const reviveAvailableRef = useRef(false);
  const rageHitsRef = useRef(0);
  useEffect(() => { rageHitsRef.current = rageHits; }, [rageHits]);

  // Apply incoming damage with defense_boost upgrade + pet defense bonus + shield potion.
  const takePlayerDamage = useCallback((raw: number) => {
    if (raw <= 0) return;
    const defensePct = (activeUpgrades.defense_boost || 0) + petDefenseBonusPct;
    let amount = raw * (1 - Math.min(80, defensePct) / 100);
    if (shieldHits > 0) {
      amount = amount * 0.5;
      setShieldHits(h => Math.max(0, h - 1));
    }
    const final = Math.max(1, Math.floor(amount));
    setPlayerHp(prev => {
      const next = Math.max(0, prev - final);
      // Revive: if hit would kill and feather is available, restore instead of dying.
      if (next === 0 && !reviveAvailableRef.current) {
        const reviveQty = inventoryApiRef.current.getItemQuantity('revive_feather');
        if (reviveQty > 0) {
          reviveAvailableRef.current = true;
          setReviveAvailable(true);
          inventoryApiRef.current.usePotion.mutate('revive_feather');
          const restored = Math.max(1, Math.floor(maxHpWithBoost * 0.5));
          // Synchronously return restored HP so the defeat useEffect never sees 0
          return restored;
        }
      }
      return next;
    });
  }, [activeUpgrades.defense_boost, petDefenseBonusPct, shieldHits, maxHpWithBoost]);


  
  // Word reading state
  const [words, setWords] = useState<string[]>([]);
  const [batchStartIndex, setBatchStartIndex] = useState(0); // Start of current 5-word batch (0, 5, 10, ...)
  const lastBatchAdvanceGlobalIndexRef = useRef<number | null>(null);
  const [lastSpokenGlobalIndex, setLastSpokenGlobalIndex] = useState(-1); // For attack display
  const [currentWordResult, setCurrentWordResult] = useState<boolean | null>(null);
  const [attackType, setAttackType] = useState<'fire' | 'ice' | 'lightning' | 'slash' | 'nature' | 'heal' | 'wind' | 'data_burst'>('lightning');
  const [barrageWords, setBarrageWords] = useState<string[]>([]);

  // Animation states
  const [heroAttacking, setHeroAttacking] = useState(false);
  const [enemyAttacking, setEnemyAttacking] = useState(false);
  const [enemyTakingDamage, setEnemyTakingDamage] = useState(false);
  const [heroTakingDamage, setHeroTakingDamage] = useState(false);
  const [showDamageNumber, setShowDamageNumber] = useState(false);
  const [damageAmount, setDamageAmount] = useState(0);
  const [enemyAbilityMessage, setEnemyAbilityMessage] = useState<string | null>(null);

  // Verb transform: only apply when enemy is idle (avoid conflict with attack/hit animations).
  const verbTransform = verb?.descriptor.kind === 'transform' && !enemyAttacking && !enemyTakingDamage ? verb : null;
  
  // Spell effects state
  const [activeSpell, setActiveSpell] = useState<'fire' | 'ice' | 'lightning' | 'slash' | 'nature' | 'heal' | 'wind' | 'data_burst' | null>(null);
  const [showSpellEffect, setShowSpellEffect] = useState(false);
  
  // Currency/rewards state
  const [goldEarned, setGoldEarned] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [showCoinDrop, setShowCoinDrop] = useState(false);
  const [pendingGold, setPendingGold] = useState(0);
  const [pendingXp, setPendingXp] = useState(0);
  
  // Combo power-up announcements
  const [comboAnnouncement, setComboAnnouncement] = useState<string | null>(null);
  const [comboPowerLevel, setComboPowerLevel] = useState<'normal' | 'power' | 'mega' | 'ultra'>('normal');
  
  // Floating damage numbers
  const [floatingDamages, setFloatingDamages] = useState<{id: number; damage: number; x: number; y: number; isPlayer: boolean; isCritical?: boolean}[]>([]);
  
  // Speed/accuracy bonus HUD indicators (patent-visible mechanics)
  const [speedBonusFlash, setSpeedBonusFlash] = useState<{ tier: 'fast' | 'normal' | 'slow'; timeMs: number } | null>(null);
  const [accuracyTier, setAccuracyTier] = useState<{ multiplier: number; percent: number }>({ multiplier: 1.0, percent: 100 });
  
  // Sound toggle
  const [soundEnabled, setSoundEnabled] = useState(true);

  // === ULTIMATE METER ===
  // Fills from correct reading. The thing the child is saving up for.
  const [ultCharge, setUltCharge] = useState(0);
  const ultChargeRef = useRef(0);
  const [ultFiring, setUltFiring] = useState(false);
  const ultReadyAnnouncedRef = useRef(false);

  // Streak heat tier (drives the escalating aura + rising pitch ladder)
  const prevStreakTierRef = useRef(0);

  // === STREAK DECAY ===
  // A streak the child can see draining converts reading speed into felt urgency.
  // Ref + rAF + CSS var so the arena never re-renders per frame.
  const decayBarRef = useRef<HTMLDivElement | null>(null);
  const lastCorrectAtRef = useRef<number>(0);
  const STREAK_DECAY_MS = 7000;

  // === ENEMY TELEGRAPH / BLOCK BEAT ===
  // The enemy winds up before it swings. Reading the next word correctly inside
  // that window blocks most of the hit — reading becomes moment-to-moment defence.
  const [enemyTelegraph, setEnemyTelegraph] = useState(false);
  const blockWindowRef = useRef(false);
  const blockedRef = useRef(false);
  const [showBlockSpark, setShowBlockSpark] = useState(false);
  // Training wheels: loud block prompt until the child has landed a few blocks.
  const [blockTraining] = useState(() => blockSuccessCount() < BLOCK_TRAINING_TARGET);

  // First-battle combat tour (read → block → ultimate).
  const [combatCoachOpen, setCombatCoachOpen] = useState(false);
  useEffect(() => {
    if (!hasSeenCombatCoach()) setCombatCoachOpen(true);
  }, []);

  // "ULTIMATE READY" callout — one per battle, so the meter is impossible to miss.
  const [showUltReadyBanner, setShowUltReadyBanner] = useState(false);

  // Extra-effects preference (persisted; also honours OS reduced-motion).
  const [presentationMode, setPresentationModeState] = useState(() => getPresentationMode());
  const effectsEnabled = presentationMode !== 'off';
  useEffect(() => {
    setSpectacleEnabled(effectsEnabled);
  }, [effectsEnabled]);



  // Never leave a wind-up hanging once the fight is over.
  useEffect(() => {
    if (phase === 'victory' || phase === 'defeat') {
      setEnemyTelegraph(false);
      blockWindowRef.current = false;
    }
  }, [phase]);

  // Prune spent damage numbers so the overlay never accumulates.

  useEffect(() => {
    if (floatingDamages.length === 0) return;
    const t = setTimeout(() => {
      const cutoff = Date.now() - 1200;
      setFloatingDamages((prev) => prev.filter((f) => f.id > cutoff));
    }, 1200);
    return () => clearTimeout(t);
  }, [floatingDamages]);

  // Drain loop for the streak meter. Writes a CSS variable directly, so no

  // per-frame React render (ref-based counter rule).
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const bar = decayBarRef.current;
      const s = streakRef.current;
      if (bar) {
        if (s <= 0 || !lastCorrectAtRef.current) {
          bar.style.setProperty('--streak-decay', '0%');
        } else {
          const pct = Math.max(0, 1 - (Date.now() - lastCorrectAtRef.current) / STREAK_DECAY_MS);
          bar.style.setProperty('--streak-decay', `${(pct * 100).toFixed(1)}%`);
          if (pct <= 0) {
            // Drop one heat tier — never straight to zero. Struggling readers
            // should feel urgency, not punishment.
            const dropped = s >= 8 ? 7 : s >= 5 ? 4 : s >= 3 ? 2 : Math.max(0, s - 1);
            streakRef.current = dropped;
            setStreak(dropped);
            prevStreakTierRef.current = streakTier(dropped);
            lastCorrectAtRef.current = dropped > 0 ? Date.now() : 0;
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);


  // Boss break moments: which HP thresholds have already staggered the boss,
  // plus the pending double-damage free hit they grant.
  const bossBreaksFiredRef = useRef<Set<number>>(new Set());
  const freeHitRef = useRef(false);
  const [bossBreakLabel, setBossBreakLabel] = useState<string | null>(null);


  
  // === LITERACY FEATURES STATE ===
  const [activePowerWord, setActivePowerWord] = useState<{ id: number; word: string; definition: string | null } | null>(null);
  const [collectedPowerWords, setCollectedPowerWords] = useState<string[]>([]);
  const collectedPowerWordsRef = useRef<string[]>([]);
  const [vocabShieldData, setVocabShieldData] = useState<{ word: string; definition: string; distractors: string[] } | null>(null);
  const [contextClueData, setContextClueData] = useState<{ sentence: string; blankWord: string; options: string[] } | null>(null);
  const [bossGateTriggered, setBossGateTriggered] = useState(false);
  const [wordMasteryBonus, setWordMasteryBonus] = useState<{ word: string; multiplier: number } | null>(null);
  
  // Victory Arena state
  const [showVictoryArena, setShowVictoryArena] = useState(false);
  const [pendingBattleStats, setPendingBattleStats] = useState<BattleStats | null>(null);
  
  // Online multiplayer state
  const [connectionMode, setConnectionMode] = useState<ConnectionMode | null>(null);
  const [showConnectionChooser, setShowConnectionChooser] = useState(battleMode === 'pvp' || battleMode === 'coop');
  const [showLobby, setShowLobby] = useState(false);
  const [onlineRoomId, setOnlineRoomId] = useState<string | null>(null);
  const [isOnlineHost, setIsOnlineHost] = useState(false);
  const [onlineRoomSnapshot, setOnlineRoomSnapshot] = useState<MultiplayerRoomSnapshot | null>(null);

  // Backup room-ready watcher at arena level
  // If the lobby's realtime/poll somehow fails, this catches the active room
  useEffect(() => {
    if (!showLobby || connectionMode !== 'online' || onlineRoomId) return;

    // We need to wait for a roomId to be set before we can poll
    // The lobby sets roomId internally, but we don't have it here yet
    // So we'll skip this backup for now — the lobby itself is hardened
  }, [showLobby, connectionMode, onlineRoomId]);

  useEffect(() => {
    if (!playerInventory.isLoading) {
      // Only commit when the contents actually changed — writing a new object
      // identity every render would re-render forever.
      setInventory(prev => {
        const prevKeys = Object.keys(prev);
        const nextKeys = Object.keys(battleInventory);
        const same = prevKeys.length === nextKeys.length &&
          nextKeys.every(k => prev[k] === battleInventory[k]);
        return same ? prev : battleInventory;
      });
    }

  }, [battleInventory, playerInventory.isLoading]);

  const knownWordsRef = useRef<Record<string, number>>({});
  useEffect(() => {
    if (!studentId) return;
    supabase
      .from('student_vocabulary')
      .select('word, times_correct')
      .eq('student_id', studentId)
      .then(({ data }) => {
        if (data) {
          const map: Record<string, number> = {};
          data.forEach((row: { word: string; times_correct: number }) => {
            map[row.word.toLowerCase()] = row.times_correct ?? 0;
          });
          knownWordsRef.current = map;
        }
      });
  }, [studentId]);
  
  // Update sound effects when toggle changes.
  // Haptics ride the same switch so a classroom can silence buzzing too.
  useEffect(() => {
    battleSounds.setSoundEnabled(soundEnabled);
    setSpectacleAudioEnabled(soundEnabled);
    setHapticsEnabled(soundEnabled);
  }, [soundEnabled]);

  
  // Cleanup all timeouts on unmount
  useEffect(() => {
    return () => {
      console.log('[RPGBattle] Component unmounting - clearing all timeouts');
      clearAllTimeouts();
      speechManager.forceStop();
    };
  }, [clearAllTimeouts]);
  
  // Helper function to check if this is the final enemy
  const isFinalEnemy = useMemo(() => currentEnemyIndex >= enemyQueue.length - 1, [currentEnemyIndex, enemyQueue.length]);
  
  // Helper function to return to reading state cleanly after any mini-game/barrage
  // CRITICAL: Also checks for victory condition
  // CRITICAL: Uses enemyHpRef to get the LATEST HP value (prevents stale closure from mini-games)
  // CRITICAL: Uses setPhaseSafe to prevent overwriting terminal states
  const returnToReading = useCallback(() => {
    console.log('[RPGBattle] returnToReading called, enemyHpRef:', enemyHpRef.current, 'isFinalEnemy:', isFinalEnemy, 'currentPhase:', phaseRef.current);
    
    // BLOCK if already in terminal state
    if (phaseRef.current === 'victory' || phaseRef.current === 'defeat') {
      console.log('[RPGBattle] returnToReading BLOCKED - already terminal');
      return;
    }
    
    // Force stop any lingering recognition
    speechManager.forceStop();
    
    // Check if we should trigger victory instead - USE REF for latest value!
    if (enemyHpRef.current <= 0 && isFinalEnemy) {
      triggerVictory('Enemy HP reached 0 in returnToReading');
      return;
    }
    
    // Check if we should transition to next enemy - USE REF for latest value!
    if (enemyHpRef.current <= 0 && !isFinalEnemy) {
      console.log('[RPGBattle] Enemy defeated - transitioning to next enemy');
      setDefeatedEnemy(enemy);
      setPhaseSafe('enemy_transition', 'next enemy');
      return;
    }
    
    // Clear any pending state immediately
    setCurrentWordResult(null);
    setEnemyAbilityMessage(null);
    
    // Small delay to ensure cleanup completes - USE SAFE SETTER
    scheduleTimeout(() => {
      // Double-check we haven't entered terminal state during the timeout
      if (phaseRef.current === 'victory' || phaseRef.current === 'defeat') {
        console.log('[RPGBattle] returnToReading timeout BLOCKED - terminal state reached');
        return;
      }
      setPhaseSafe('reading', 'returnToReading');
      setCurrentCommand('read');
      setIsPlayerTurn(true);
      console.log('[RPGBattle] State reset complete - phase: reading, command: read');
    }, 100);
  }, [isFinalEnemy, enemy, triggerVictory, setPhaseSafe, scheduleTimeout]);

  // Parse story into words - memoized for stability
  const storyWords = useMemo(() => {
    if (!story?.passage_text) return [];
    return story.passage_text.split(/\s+/).filter(w => w.length > 0 && !/^[\u2014\u2013\u2012\-—–]+$/.test(w));
  }, [story?.passage_text]);

  // Set words on mount
  useEffect(() => {
    setWords(storyWords);
    lastBatchAdvanceGlobalIndexRef.current = null;
  }, [storyWords]);

  // Handle non-classic battle modes - skip intro and go directly to the selected mode
  useEffect(() => {
    if (battleMode === 'tug_of_war' && storyWords.length > 0) {
      console.log('[RPGBattle] Starting in Tug of War mode with', storyWords.length, 'words');
      setBarrageWords(storyWords);
      setPhase('tug_of_war');
      setShowCharacterSelect(false);
    } else if (battleMode === 'balloon' && storyWords.length > 0) {
      console.log('[RPGBattle] Starting in Balloon Bonanza mode with', storyWords.length, 'words');
      setBarrageWords(storyWords);
      setPhase('balloon_battle');
      setShowCharacterSelect(false);
    }
  }, [battleMode, storyWords]);

  // Handle character selection for Classic mode
  const handleCharacterSelect = useCallback((character: PlayableCharacter) => {
    console.log('[RPGBattle] Character selected:', character);
    setSelectedCharacter(character);
    
    // Pick random companion from remaining 2 characters
    const isAgent = getStoredTheme() === 'agent';
    const allCharacters: PlayableCharacter[] = isAgent ? ['agent_x', 'cipher', 'shadow'] : ['valor', 'elara', 'ella'];
    const remaining = allCharacters.filter(c => c !== character);
    const randomCompanion = remaining[Math.floor(Math.random() * remaining.length)];
    setCompanionCharacter(randomCompanion);
    
    // Set player HP based on selected character + health_boost upgrade
    const charData = getCharacterData(character);
    setPlayerHp(charData.maxHp + (activeUpgrades.health_boost || 0));
    
    // Hide selection and start battle
    setShowCharacterSelect(false);
  }, [getCharacterData]);

  // HYBRID COMBAT SYSTEM:
  // 1. HP-based mini-game triggers at 50% and 25% enemy HP (anticipation moments)
  // 2. Random enemy attacks every 4 words (40% chance) - player must quick block
  // This creates exciting rhythm: READ -> ATTACK -> BLOCK -> MINI-GAME -> READ...
  const triggerRandomMiniGame = useCallback((rawGameType: MiniGameType) => {
    // SAFETY: Lightning Storm has been retired (caused tab freeze).
    // Any stale data or saved progress that still requests it gets routed to Word Shield.
    const gameType: MiniGameType = (rawGameType === 'lightning_storm' ? 'word_shield' : rawGameType);
    const wordCount = gameType === 'speed_typist' ? 12 :
                      gameType === 'tug_of_war' ? 15 :
                      gameType === 'goblin_horde' ? 6 :
                      gameType === 'rhyme_chain' ? 6 : 5;
    let availableWords = words.slice(batchStartIndex, batchStartIndex + wordCount + 10);
    // Near the end of a passage the slice can be empty/short — wrap around so
    // a mini-game never mounts with zero words and instantly auto-fails.
    if (availableWords.length < wordCount && words.length > 0) {
      availableWords = [...availableWords, ...words.slice(0, wordCount - availableWords.length)];
    }
    setBarrageWords(availableWords.slice(0, wordCount));
    
    // Different announcements per mini-game
    const isAgent = getStoredTheme() === 'agent';
    const announcements: Record<MiniGameType, string> = {
      'word_shield': `${enemy.name} charges a devastating attack!`,
      'spell_combo': `POWER SURGE! Chain a spell combo!`,
      'dodge_words': `INCOMING ATTACK! Dodge the wrong words!`,
      'rhyme_chain': `RHYME TIME! Chain rhyming words!`,
      'speed_typist': `SPEED BLITZ! Read as fast as you can!`,
      'tug_of_war': `TUG OF WAR! Pull the rope with reading power!`,
      'goblin_horde': isAgent ? `🎯 HOSTILE SQUAD! Speak words to eliminate them! 🎯` : `⚔️ GOBLIN HORDE! Speak words to defeat them! ⚔️`,
      'fireball_defense': isAgent ? `🚀 ${enemy.name} LAUNCHES MISSILES! 🚀` : `🔥 ${enemy.name} UNLEASHES FIREBALLS! 🔥`,
      'beast_swarm': isAgent ? `${enemy.name} deploys DRONE SWARM!` : `${enemy.name} summons BEAST SWARM!`,
      'ice_crystal_barrage': isAgent ? `${enemy.name} deploys EMP PULSE!` : `${enemy.name} unleashes ICE CRYSTAL BARRAGE!`,
      'ghostly_whispers': isAgent ? `${enemy.name} activates SIGNAL JAMMER!` : `${enemy.name} summons GHOSTLY WHISPERS!`,
      'rolling_boulders': isAgent ? `${enemy.name} triggers CONCUSSION GRENADES!` : `${enemy.name} triggers ROLLING BOULDERS!`,
      'word_barrage': isAgent ? `${enemy.name} launches DATA BARRAGE!` : `${enemy.name} launches WORD BARRAGE!`,
      'fireball_barrage': isAgent ? `🚀 ${enemy.name} launches MISSILE BARRAGE! 🚀` : `🔥 ${enemy.name} unleashes FIREBALL BARRAGE! 🔥`,
      'asteroid_barrage': isAgent ? `${enemy.name} activates CONTAINMENT FIELD!` : `${enemy.name} summons WORD PRISON!`,
      'ground_ripple': isAgent ? `💥 ${enemy.name} DETONATES CHARGES! 💥` : `🏔️ ${enemy.name} SMASHES THE GROUND! 🏔️`,
      'web_trap': isAgent ? `🔒 ${enemy.name} DEPLOYS SECURITY NET! 🔒` : `🕸️ ${enemy.name} TRAPS YOU IN A WEB! 🕸️`,
      // NEW mini-games
      'word_echo': `🗣️ WORD ECHO! Say each word TWICE! 🗣️`,
      'wind_chase': `💨 WIND CHASE! Catch the words! 💨`,
      'ink_splash': `🦑 INK SPLASH! Read through the ink! 🦑`,
      'crystal_prison': `❄️ CRYSTAL PRISON! Break the ice! ❄️`,
      'lightning_storm': `⚡ LIGHTNING STORM! Speak FAST! ⚡`,
      'void_pull': `🕳️ VOID PULL! Save words from the void! 🕳️`,
      'word_ninja': `🗡️ WORD NINJA! Speak & Slice! 🗡️`,
    };
    
    setEnemyAbilityMessage(announcements[gameType] || `${enemy.name} attacks!`);
    battleSounds.miniGameStart();
    
    // Mark this mini-game as triggered
    setTriggeredMiniGames(prev => new Set([...prev, gameType]));
    
    setTimeout(() => {
      setEnemyAbilityMessage(null);
      // Map game type to phase
      const phaseMap: Record<MiniGameType, BattlePhase> = {
        'word_shield': 'word_shield',
        'spell_combo': 'spell_combo',
        'dodge_words': 'dodge_words',
        'rhyme_chain': 'rhyme_chain',
        'speed_typist': 'speed_typist',
        'tug_of_war': 'tug_of_war',
        'goblin_horde': 'goblin_horde',
        'fireball_defense': 'fireball_defense',
        'beast_swarm': 'beast_swarm',
        'ice_crystal_barrage': 'ice_crystal_barrage',
        'ghostly_whispers': 'ghostly_whispers',
        'rolling_boulders': 'rolling_boulders',
        'word_barrage': 'barrage',
        'fireball_barrage': 'fireball_barrage',
        'asteroid_barrage': 'asteroid_barrage',
        'ground_ripple': 'ground_ripple',
        'web_trap': 'web_trap',
        // NEW mini-games
        'word_echo': 'word_echo',
        'wind_chase': 'wind_chase',
        'ink_splash': 'ink_splash',
        'crystal_prison': 'crystal_prison',
        'lightning_storm': 'lightning_storm',
        'void_pull': 'void_pull',
        'word_ninja': 'word_ninja',
      };
      setPhase(phaseMap[gameType]);
    }, 1000);
  }, [words, batchStartIndex, enemy.name]);
  
  // HP-BASED mini-game triggers - DYNAMIC based on enemy maxHp
  // Uses signatureMiniGame at 50% HP, random from miniGames at other thresholds
  const checkHPBasedMiniGame = useCallback(() => {
    if (phase !== 'reading') return;
    if (battleMode !== 'classic') return;
    if (!enemy.miniGames || enemy.miniGames.length === 0) return;
    
    const hpPercent = (enemyHp / enemy.maxHp) * 100;
    const thresholds = getHPThresholds(enemy.maxHp);
    
    // Check each threshold in order (highest to lowest)
    for (const threshold of thresholds) {
      if (triggeredThresholds.has(threshold)) continue;
      if (hpPercent > threshold) continue;
      
      // This threshold has been crossed and not yet triggered
      setTriggeredThresholds(prev => new Set([...prev, threshold]));
      
      // At 50% HP - ALWAYS use the signature mini-game!
      if (threshold === 50 && enemy.signatureMiniGame) {
        console.log(`[RPGBattle] Triggering SIGNATURE mini-game: ${enemy.signatureMiniGame} at ${threshold}% HP`);
        triggerRandomMiniGame(enemy.signatureMiniGame);
        return;
      }
      
      // At other thresholds - random selection from available games
      const availableGames = enemy.miniGames.filter(game => !triggeredMiniGames.has(game));
      if (availableGames.length > 0) {
        const randomGame = availableGames[Math.floor(Math.random() * availableGames.length)];
        console.log(`[RPGBattle] Triggering random mini-game: ${randomGame} at ${threshold}% HP`);
        triggerRandomMiniGame(randomGame);
        return;
      } else {
        // All games used, pick from full list
        const randomGame = enemy.miniGames[Math.floor(Math.random() * enemy.miniGames.length)];
        console.log(`[RPGBattle] All mini-games used, repeating: ${randomGame} at ${threshold}% HP`);
        triggerRandomMiniGame(randomGame);
        return;
      }
    }
  }, [phase, battleMode, enemy.miniGames, enemy.signatureMiniGame, enemy.maxHp, enemyHp, triggeredThresholds, triggeredMiniGames, triggerRandomMiniGame, getHPThresholds]);
  
  // Check for RANDOM ENEMY ATTACK - Bosses attack more frequently!
  // Bosses: 50% chance every 3 words
  // Regular enemies: 40% chance every 4 words
  const checkRandomEnemyAttack = useCallback(() => {
    if (phase !== 'reading') return;
    if (battleMode !== 'classic') return;
    
    // Bosses and final bosses attack more frequently
    const isBoss = enemy.type === 'boss' || enemy.type === 'final_boss';
    const attackInterval = isBoss ? 5 : 6;
    const attackChance = isBoss ? 0.35 : 0.3;
    
    const wordsSinceLastAttack = correctWords - lastAttackCheck;
    if (wordsSinceLastAttack < attackInterval) return;
    
    // Chance to trigger attack
    if (Math.random() > attackChance) {
      setLastAttackCheck(correctWords);
      return;
    }
    
    // Trigger quick block!
    setLastAttackCheck(correctWords);
    let blockWordSelection = words.slice(batchStartIndex, batchStartIndex + 3);
    if (blockWordSelection.length < 3 && words.length > 0) {
      blockWordSelection = [...blockWordSelection, ...words.slice(0, 3 - blockWordSelection.length)];
    }
    setQuickBlockWords(blockWordSelection);
    setEnemyAbilityMessage(`${enemy.name} ATTACKS!`);
    battleSounds.incorrectWord(); // Use as attack warning sound
    
    setTimeout(() => {
      setEnemyAbilityMessage(null);
      setPhase('quick_block');
    }, 800);
  }, [phase, battleMode, correctWords, lastAttackCheck, words, batchStartIndex, enemy.name, enemy.type]);
  
  // Call HP-based mini-game check when enemyHp changes
  useEffect(() => {
    if (battleMode === 'classic' && phase === 'reading') {
      checkHPBasedMiniGame();
    }
  }, [enemyHp, battleMode, phase, checkHPBasedMiniGame]);
  
  // Call random enemy attack check when correctWords changes
  useEffect(() => {
    if (battleMode === 'classic' && phase === 'reading') {
      checkRandomEnemyAttack();
    }
  }, [correctWords, battleMode, phase, checkRandomEnemyAttack]);
  
  // Trigger Tug of War - for use in tug_of_war battle mode only
  const triggerTugOfWar = useCallback(() => {
    const wordCount = 15;
    let availableWords = words.slice(batchStartIndex, batchStartIndex + wordCount + 10);
    // Near the end of a passage the slice can be empty/short — wrap around so
    // a mini-game never mounts with zero words and instantly auto-fails.
    if (availableWords.length < wordCount && words.length > 0) {
      availableWords = [...availableWords, ...words.slice(0, wordCount - availableWords.length)];
    }
    setBarrageWords(availableWords.slice(0, wordCount));
    setEnemyAbilityMessage(`TUG OF WAR! Pull the rope with reading power!`);
    battleSounds.miniGameStart();
    setTimeout(() => {
      setEnemyAbilityMessage(null);
      setPhase('tug_of_war');
    }, 1000);
  }, [words, batchStartIndex]);
  
  // Handle Fireball Defense complete
  // UPDATED: Syncs enemyHpRef for terminal state detection in returnToReading
  const handleFireballDefenseComplete = useCallback((blocked: number, hit: number, damage: number) => {
    console.log('[RPGBattle] Fireball Defense complete:', { blocked, hit, damage });
    if (damage > 0) {
      takePlayerDamage(damage);
    }
    const bonusDamage = blocked * 10;
    if (bonusDamage > 0) {
      const newHp = Math.max(0, enemyHpRef.current - bonusDamage);
      enemyHpRef.current = newHp;
      setEnemyHp(newHp);
      setTotalDamage(prev => prev + bonusDamage);
    }
    setCorrectWords(prev => prev + blocked);
    setWordsRead(prev => prev + blocked + hit);
    setBatchStartIndex(prev => prev + barrageWords.length);
    returnToReading();
  }, [barrageWords.length, returnToReading]);
  
  // Handle Word Shield complete - uses returnToReading for clean state
  // UPDATED: Syncs enemyHpRef for terminal state detection in returnToReading
  const handleWordShieldComplete = useCallback((shieldStrength: number, damage: number) => {
    console.log('[RPGBattle] Word Shield complete:', { shieldStrength, damage });
    // Play shield block sound
    if (shieldStrength > 50) {
      battleSounds.shieldBlock();
    }
    
    const reducedDamage = Math.floor(20 * (1 - shieldStrength / 100));
    if (reducedDamage > 0) {
      takePlayerDamage(reducedDamage);
    }
    if (shieldStrength > 50) {
      const newHp = Math.max(0, enemyHpRef.current - damage);
      enemyHpRef.current = newHp;
      setEnemyHp(newHp);
      setTotalDamage(prev => prev + damage);
    }
    // FIX: Track accuracy for words consumed by this mini-game
    const wordsCorrectInShield = Math.round((shieldStrength / 100) * barrageWords.length);
    setCorrectWords(prev => prev + wordsCorrectInShield);
    setWordsRead(prev => prev + barrageWords.length);
    setBatchStartIndex(prev => prev + barrageWords.length);
    returnToReading();
  }, [barrageWords.length, returnToReading]);
  
  // Handle Spell Combo complete - uses returnToReading for clean state
  // UPDATED: Syncs enemyHpRef for terminal state detection in returnToReading
  const handleSpellComboComplete = useCallback((success: boolean, multiplier: number) => {
    console.log('[RPGBattle] Spell Combo complete:', { success, multiplier });
    if (success) {
      battleSounds.comboSuccess();
      battleSounds.magicSparkle();
      const damage = Math.floor(50 * multiplier);
      const newHp = Math.max(0, enemyHpRef.current - damage);
      enemyHpRef.current = newHp;
      setEnemyHp(newHp);
      setTotalDamage(prev => prev + damage);
      setCorrectWords(prev => prev + barrageWords.length);
      setWordsRead(prev => prev + barrageWords.length);
    } else {
      setWordsRead(prev => prev + barrageWords.length);
    }
    setBatchStartIndex(prev => prev + barrageWords.length);
    returnToReading();
  }, [barrageWords.length, returnToReading]);
  
  // Handle Dodge Words complete
  // UPDATED: Syncs enemyHpRef for terminal state detection in returnToReading
  const handleDodgeWordsComplete = useCallback((correctHits: number, wrongHits: number, dodged: number) => {
    console.log('[RPGBattle] Dodge Words complete:', { correctHits, wrongHits, dodged });
    const damage = correctHits * 15;
    const newHp = Math.max(0, enemyHpRef.current - damage);
    enemyHpRef.current = newHp;
    setEnemyHp(newHp);
    setTotalDamage(prev => prev + damage);
    setCorrectWords(prev => prev + correctHits);
    setWordsRead(prev => prev + correctHits + wrongHits);
    returnToReading();
  }, [returnToReading]);
  
  // (handleDodgeWordsDamage removed - Word Blitz replaced with Word Shield)
  
  // Handle Rhyme Chain complete - uses returnToReading for clean state
  // UPDATED: Syncs enemyHpRef for terminal state detection in returnToReading
  const handleRhymeChainComplete = useCallback((score: number, damage: number) => {
    console.log('[RPGBattle] Word Cannon complete:', { score, damage });
    if (damage > 0) {
      battleSounds.magicSparkle();
      const newHp = Math.max(0, enemyHpRef.current - damage);
      enemyHpRef.current = newHp;
      setEnemyHp(newHp);
      setTotalDamage(prev => prev + damage);
    }
    setCorrectWords(prev => prev + score);
    setWordsRead(prev => prev + barrageWords.length);
    setBatchStartIndex(prev => prev + barrageWords.length);
    returnToReading();
  }, [barrageWords.length, returnToReading]);
  
  // Handle Speed Typist complete - uses returnToReading for clean state
  // UPDATED: Syncs enemyHpRef for terminal state detection in returnToReading
  const handleSpeedTypistComplete = useCallback((wordsSpoken: number, damage: number) => {
    console.log('[RPGBattle] Speed Typist complete:', { wordsSpoken, damage });
    if (damage > 0) {
      battleSounds.lightningCrack();
      const newHp = Math.max(0, enemyHpRef.current - damage);
      enemyHpRef.current = newHp;
      setEnemyHp(newHp);
      setTotalDamage(prev => prev + damage);
    }
    setCorrectWords(prev => prev + wordsSpoken);
    setWordsRead(prev => prev + barrageWords.length);
    setBatchStartIndex(prev => prev + barrageWords.length);
    returnToReading();
  }, [barrageWords.length, returnToReading]);
  
  // Handle Tug of War complete
  // UPDATED: Uses triggerVictory/triggerDefeat for terminal state safety
  const handleTugOfWarComplete = useCallback((victory: boolean, stats: { wordsRead: number; correctWords: number; incorrectWords: number }) => {
    console.log('[RPGBattle] Tug of War complete:', { victory, stats, battleMode });
    setWordsRead(prev => prev + stats.wordsRead);
    setCorrectWords(prev => prev + stats.correctWords);
    
    // If this is the main battle mode (not a mini-game), trigger full victory/defeat
    if (battleMode === 'tug_of_war') {
      if (victory) {
        battleSounds.celebrationSound();
        setTotalDamage(stats.correctWords * 5);
        triggerVictory('Tug of War won');
      } else {
        triggerDefeat('Tug of War lost');
      }
      return;
    }
    
    // Mini-game behavior
    if (victory) {
      const bonusDamage = Math.floor(stats.correctWords * 5);
      battleSounds.celebrationSound();
      const newHp = Math.max(0, enemyHpRef.current - bonusDamage);
      enemyHpRef.current = newHp;
      setEnemyHp(newHp);
      setTotalDamage(prev => prev + bonusDamage);
    } else {
      takePlayerDamage(20);
    }
    setBatchStartIndex(prev => prev + barrageWords.length);
    returnToReading();
  }, [barrageWords.length, returnToReading, battleMode, triggerVictory, triggerDefeat]);
  
  // Handle Balloon Battle complete
  // UPDATED: Uses triggerVictory/triggerDefeat for terminal state safety
  const handleBalloonBattleComplete = useCallback((victory: boolean, stats: { wordsRead: number; correctWords: number; balloonsLost: number }) => {
    console.log('[RPGBattle] Balloon Battle complete:', { victory, stats, battleMode });
    setWordsRead(prev => prev + stats.wordsRead);
    setCorrectWords(prev => prev + stats.correctWords);
    
    // If this is the main battle mode (not a mini-game), trigger full victory/defeat
    if (battleMode === 'balloon') {
      if (victory) {
        battleSounds.celebrationSound();
        setTotalDamage(stats.correctWords * 3 + (stats.balloonsLost === 0 ? 50 : 0));
        triggerVictory('Balloon Battle won');
      } else {
        triggerDefeat('Balloon Battle lost');
      }
      return;
    }
    
    // Mini-game behavior
    if (victory) {
      const bonusDamage = Math.floor(stats.correctWords * 3) + (stats.balloonsLost === 0 ? 50 : 0);
      battleSounds.celebrationSound();
      const newHp = Math.max(0, enemyHpRef.current - bonusDamage);
      enemyHpRef.current = newHp;
      setEnemyHp(newHp);
      setTotalDamage(prev => prev + bonusDamage);
    } else {
      takePlayerDamage(30);
    }
    setBatchStartIndex(prev => prev + barrageWords.length);
    returnToReading();
  }, [barrageWords.length, returnToReading, battleMode, triggerVictory, triggerDefeat]);
  
  // Handle Goblin Horde complete (mini goblin attack mini-game in Classic mode)
  // UPDATED: Syncs enemyHpRef for terminal state detection in returnToReading
  const handleGoblinHordeComplete = useCallback((result: { success: boolean; wordsSpoken: number; totalWords: number }) => {
    console.log('[RPGBattle] Goblin Horde complete:', result);
    const bonusDamage = result.wordsSpoken * 8;
    if (bonusDamage > 0) {
      battleSounds.celebrationSound();
      const newHp = Math.max(0, enemyHpRef.current - bonusDamage);
      enemyHpRef.current = newHp;
      setEnemyHp(newHp);
      setTotalDamage(prev => prev + bonusDamage);
    }
    setCorrectWords(prev => prev + result.wordsSpoken);
    setWordsRead(prev => prev + result.totalWords);
    setBatchStartIndex(prev => prev + barrageWords.length);
    returnToReading();
  }, [barrageWords.length, returnToReading]);
  
  // Handle Ground Ripple complete (Grog's signature mini-game)
  // UPDATED: Syncs enemyHpRef for terminal state detection in returnToReading
  const handleGroundRippleComplete = useCallback((destroyed: number, missed: number) => {
    console.log('[RPGBattle] Ground Ripple complete:', { destroyed, missed });
    const bonusDamage = destroyed * 12;
    if (bonusDamage > 0) {
      battleSounds.celebrationSound();
      const newHp = Math.max(0, enemyHpRef.current - bonusDamage);
      enemyHpRef.current = newHp;
      setEnemyHp(newHp);
      setTotalDamage(prev => prev + bonusDamage);
    }
    if (missed > 0) {
      takePlayerDamage(missed * 15);
    }
    setCorrectWords(prev => prev + destroyed);
    setWordsRead(prev => prev + destroyed + missed);
    setBatchStartIndex(prev => prev + barrageWords.length);
    returnToReading();
  }, [barrageWords.length, returnToReading]);
  
  // Handle Web Trap complete (Crystal Spider's signature mini-game)
  // UPDATED: Syncs enemyHpRef for terminal state detection in returnToReading
  const handleWebTrapComplete = useCallback((wordsFreed: number, damage: number) => {
    console.log('[RPGBattle] Web Trap complete:', { wordsFreed, damage });
    const bonusDamage = wordsFreed * 10;
    if (bonusDamage > 0) {
      battleSounds.celebrationSound();
      const newHp = Math.max(0, enemyHpRef.current - bonusDamage);
      enemyHpRef.current = newHp;
      setEnemyHp(newHp);
      setTotalDamage(prev => prev + bonusDamage);
    }
    if (damage > 0) {
      takePlayerDamage(damage);
    }
    setCorrectWords(prev => prev + wordsFreed);
    setWordsRead(prev => prev + barrageWords.length);
    setBatchStartIndex(prev => prev + barrageWords.length);
    returnToReading();
  }, [barrageWords.length, returnToReading]);
  
  // Handle Quick Block complete (enemy attack defense)
  // UPDATED: Syncs enemyHpRef for terminal state detection in returnToReading
  const handleQuickBlockComplete = useCallback((blocked: number, total: number, counterDamage: number) => {
    console.log('[RPGBattle] Quick Block complete:', { blocked, total, counterDamage });
    
    // Calculate damage based on block success
    const fullDamage = 15; // Base enemy attack damage
    let damageTaken = fullDamage;
    
    if (blocked === total) {
      // Perfect block - no damage + counter attack
      damageTaken = 0;
      if (counterDamage > 0) {
        battleSounds.comboSuccess();
        const newHp = Math.max(0, enemyHpRef.current - counterDamage);
        enemyHpRef.current = newHp;
        setEnemyHp(newHp);
        setTotalDamage(prev => prev + counterDamage);
      }
    } else if (blocked >= 2) {
      // Good block - 50% damage
      damageTaken = Math.floor(fullDamage * 0.5);
    } else if (blocked === 1) {
      // Weak block - 75% damage
      damageTaken = Math.floor(fullDamage * 0.75);
    }
    
    if (damageTaken > 0) {
      takePlayerDamage(damageTaken);
      triggerScreenShake('heavy');
    }
    
    // FIX: Track accuracy for words consumed by quick block
    setCorrectWords(prev => prev + blocked);
    setWordsRead(prev => prev + total);
    // Advance past the words used
    setBatchStartIndex(prev => prev + 3);
    returnToReading();
  }, [returnToReading]);
  
  // Handle mini-game damage
  const handleMiniGameDamage = useCallback((damage: number) => {
    takePlayerDamage(damage);
    triggerScreenShake('heavy');
  }, []);

  // === LITERACY FEATURE HANDLERS ===
  
  // Handle power word detection (called after a correct word read)
  const handlePowerWordCheck = useCallback((word: string) => {
    if (!isPowerWord(word)) return;
    const definition = getWordDefinition(word);
    setActivePowerWord({ id: Date.now(), word, definition });
    setCollectedPowerWords(prev => [...prev, word.toLowerCase()]);
    collectedPowerWordsRef.current = [...collectedPowerWordsRef.current, word.toLowerCase()];
    // Bonus gold for power words
    setGoldEarned(prev => prev + 2);
    // Auto-dismiss after 2.5 seconds
    setTimeout(() => setActivePowerWord(null), 2500);
  }, []);

  // Generate context clue data from current story
  const generateContextClue = useCallback((): { sentence: string; blankWord: string; options: string[] } | null => {
    const sentences = (story.passage_text || '').split(/[.!?]+/).filter(s => s.trim().length > 15);
    if (sentences.length < 2) return null;
    
    const sentence = sentences[Math.floor(Math.random() * sentences.length)].trim();
    // Keep the raw word tokens so we can find them in the original sentence even with punctuation
    const wordTokens = sentence.split(/\s+/).filter(w => w.replace(/[^a-zA-Z]/g, '').length >= 4);
    if (wordTokens.length < 3) return null;
    
    const rawToken = wordTokens[Math.floor(Math.random() * wordTokens.length)];
    const blankWord = rawToken.replace(/[^a-zA-Z]/g, '');
    // Generate distractors from other words in passage
    const allWords = (story.passage_text || '').match(/\b[a-zA-Z]{4,}\b/g) || [];
    const uniqueWords = [...new Set(allWords.map(w => w.toLowerCase()))].filter(w => w !== blankWord.toLowerCase());
    const distractors = uniqueWords.sort(() => Math.random() - 0.5).slice(0, 2);
    if (distractors.length < 2) return null;
    
    const options = [blankWord, ...distractors].sort(() => Math.random() - 0.5);
    return { sentence: sentence + '.', blankWord, options };
  }, [story.passage_text]);

  // Generate vocab shield data — uses full WORD_DEFINITIONS from VocabularyTracker
  const generateVocabShield = useCallback((): { word: string; definition: string; distractors: string[] } | null => {
    const definedWords = Object.entries(WORD_DEFINITIONS) as [string, string][];
    if (definedWords.length < 4) return null;
    
    const picked = definedWords[Math.floor(Math.random() * definedWords.length)];
    const otherDefs = definedWords.filter(([w]) => w !== picked[0]).map(([, d]) => d as string);
    const distractors = otherDefs.sort(() => Math.random() - 0.5).slice(0, 2);
    
    return { word: picked[0], definition: picked[1], distractors };
  }, []);

  // Handle vocab shield complete
  const handleVocabShieldComplete = useCallback((correct: boolean, damage: number) => {
    if (correct && damage > 0) {
      const newHp = Math.max(0, enemyHpRef.current - damage);
      enemyHpRef.current = newHp;
      setEnemyHp(newHp);
      setTotalDamage(prev => prev + damage);
      battleSounds.comboSuccess();
    } else {
      // Boss counter-attacks
      takePlayerDamage(15);
      triggerScreenShake('heavy');
    }
    setVocabShieldData(null);
    returnToReading();
  }, [returnToReading]);

  // Handle context clue complete
  const handleContextClueComplete = useCallback((correct: boolean, damage: number) => {
    if (correct && damage > 0) {
      const newHp = Math.max(0, enemyHpRef.current - damage);
      enemyHpRef.current = newHp;
      setEnemyHp(newHp);
      setTotalDamage(prev => prev + damage);
    } else {
      takePlayerDamage(10);
      triggerScreenShake('heavy');
    }
    setContextClueData(null);
    returnToReading();
  }, [returnToReading]);

  // Handle boss gate complete
  const handleBossGateComplete = useCallback((score: number, total: number, bonusXp: number, bonusGold: number) => {
    if (score > 0) {
      // Correct - kill the boss!
      setXpEarned(prev => prev + bonusXp);
      setGoldEarned(prev => prev + bonusGold);
      enemyHpRef.current = 0;
      setEnemyHp(0);
      battleSounds.celebrationSound();
      // FIXED: Explicitly trigger victory since phase is 'boss_gate', not 'reading'/'combat'
      triggerVictory('Boss gate answered correctly — final blow!');
    } else {
      // Wrong - boss heals 15%
      const healAmount = Math.floor(enemy.maxHp * 0.15);
      const newHp = Math.min(enemy.maxHp, enemyHpRef.current + healAmount);
      enemyHpRef.current = newHp;
      setEnemyHp(newHp);
      setBossGateTriggered(false); // Allow re-trigger
      returnToReading();
    }
  }, [enemy.maxHp, returnToReading, triggerVictory]);

  // Check for vocab shield / context clue triggers at HP thresholds
  // These piggyback on the existing HP-based mini-game system
  const checkLiteracyMiniGame = useCallback(() => {
    if (phase !== 'reading' || battleMode !== 'classic') return;
    
    const hpPercent = (enemyHpRef.current / enemy.maxHp) * 100;
    
    // Boss gate at 25% HP for boss/elite enemies
    if (!bossGateTriggered && hpPercent <= 25 && hpPercent > 0 && 
        (enemy.type === 'boss' || enemy.type === 'final_boss' || enemy.type === 'elite')) {
      setBossGateTriggered(true);
      setEnemyAbilityMessage(`${enemy.name} ${getStoredTheme() === 'agent' ? 'deploys FIREWALL BARRIER!' : 'raises a LAST STAND BARRIER!'}`);
      battleSounds.miniGameStart();
      setTimeout(() => {
        setEnemyAbilityMessage(null);
        setPhaseSafe('boss_gate', 'boss gate trigger');
      }, 1200);
      return;
    }
    
    // Vocab shield at 65% HP for boss/elite (only once)
    if (hpPercent <= 65 && hpPercent > 60 && !triggeredThresholds.has(65) &&
        (enemy.type === 'boss' || enemy.type === 'final_boss' || enemy.type === 'elite')) {
      const shieldData = generateVocabShield();
      if (shieldData) {
        setTriggeredThresholds(prev => new Set([...prev, 65]));
        setVocabShieldData(shieldData);
        setEnemyAbilityMessage(`${enemy.name} ${getStoredTheme() === 'agent' ? 'activates ENCRYPTION!' : 'activates WORD SHIELD!'}`);
        battleSounds.miniGameStart();
        setTimeout(() => {
          setEnemyAbilityMessage(null);
          setPhaseSafe('vocab_shield', 'vocab shield trigger');
        }, 1000);
        return;
      }
    }
    
    // Context clue at 40% HP (only once)
    if (hpPercent <= 40 && hpPercent > 35 && !triggeredThresholds.has(40)) {
      const clueData = generateContextClue();
      if (clueData) {
        setTriggeredThresholds(prev => new Set([...prev, 40]));
        setContextClueData(clueData);
        setEnemyAbilityMessage(`${enemy.name} ${getStoredTheme() === 'agent' ? 'jams COMMS SIGNAL!' : 'casts WORD FOG!'}`);
        battleSounds.miniGameStart();
        setTimeout(() => {
          setEnemyAbilityMessage(null);
          setPhaseSafe('context_clue', 'context clue trigger');
        }, 1000);
        return;
      }
    }
  }, [phase, battleMode, enemy, bossGateTriggered, triggeredThresholds, generateVocabShield, generateContextClue, setPhaseSafe]);

  // Call literacy mini-game check when enemyHp changes
  useEffect(() => {
    if (battleMode === 'classic' && phase === 'reading') {
      checkLiteracyMiniGame();
    }
  }, [enemyHp, battleMode, phase, checkLiteracyMiniGame]);

  // Trigger word barrage attack
  const triggerWordBarrage = useCallback(() => {
    const wordCount = enemy.barrageWordCount || 5;
    const availableWords = words.slice(batchStartIndex, batchStartIndex + wordCount + 10);
    const barrageSelection = availableWords.slice(0, wordCount);
    setBarrageWords(barrageSelection);
    setPhase('barrage');
  }, [words, batchStartIndex, enemy.barrageWordCount]);

  // Trigger special barrage based on enemy type
  const triggerSpecialBarrage = useCallback(() => {
    const wordCount = (enemy.barrageWordCount || 5) + 2;
    const availableWords = words.slice(batchStartIndex, batchStartIndex + wordCount + 10);
    const barrageSelection = availableWords.slice(0, wordCount);
    setBarrageWords(barrageSelection);
    
    // Different attacks based on enemy type
    if (currentEnemyType === 'dragon') {
      setEnemyAbilityMessage(`${enemy.name} unleashes FIREBALL BARRAGE!`);
      setTimeout(() => {
        setEnemyAbilityMessage(null);
        setPhase('fireball_barrage');
      }, 1000);
    } else if (currentEnemyType === 'ice_golem') {
      setEnemyAbilityMessage(`${enemy.name} unleashes ICE CRYSTAL BARRAGE!`);
      setTimeout(() => {
        setEnemyAbilityMessage(null);
        setPhase('ice_crystal_barrage');
      }, 1000);
    } else if (currentEnemyType === 'shadow_wraith') {
      setEnemyAbilityMessage(`${enemy.name} summons GHOSTLY WHISPERS!`);
      setTimeout(() => {
        setEnemyAbilityMessage(null);
        setPhase('ghostly_whispers');
      }, 1000);
    } else if (currentEnemyType === 'stone_guardian') {
      setEnemyAbilityMessage(`${enemy.name} triggers ROLLING BOULDERS!`);
      setTimeout(() => {
        setEnemyAbilityMessage(null);
        setPhase('rolling_boulders');
      }, 1000);
    } else {
      const isAgent = getStoredTheme() === 'agent';
      if (isAgent) {
        const agentAttacks: Record<string, string> = {
          minion: 'deploys PIPE BARRAGE!',
          guard: 'fires SUPPRESSION VOLLEY!',
          elite: 'uploads MALWARE SWARM!',
          boss: 'activates SCORCHED EARTH PROTOCOL!',
          final_boss: 'activates SCORCHED EARTH PROTOCOL!',
        };
        const msg = agentAttacks[currentEnemyType] || 'launches CYBER ASSAULT!';
        setEnemyAbilityMessage(`${enemy.name} ${msg}`);
      } else {
        setEnemyAbilityMessage(`${enemy.name} summons WORD PRISON!`);
      }
      setTimeout(() => {
        setEnemyAbilityMessage(null);
        setPhase('asteroid_barrage');
      }, 1000);
    }
  }, [words, batchStartIndex, enemy.barrageWordCount, enemy.name, currentEnemyType]);

  // Trigger beast swarm attack (Drake only)
  const triggerBeastSwarm = useCallback(() => {
    const wordCount = 6;
    const availableWords = words.slice(batchStartIndex, batchStartIndex + wordCount + 10);
    const swarmSelection = availableWords.slice(0, wordCount);
    setBarrageWords(swarmSelection);
    setEnemyAbilityMessage(getStoredTheme() === 'agent' ? `${enemy.name} deploys DRONE SWARM!` : `${enemy.name} summons BEAST SWARM!`);
    setTimeout(() => {
      setEnemyAbilityMessage(null);
      setPhase('beast_swarm');
    }, 1000);
  }, [words, batchStartIndex, enemy.name]);

  // Handle barrage completion - CRITICAL: advance batchStartIndex by words used in barrage
  const handleBarrageComplete = useCallback((destroyed: number, missed: number) => {
    console.log('[RPGBattle] Barrage complete:', { destroyed, missed });
    if (destroyed > 0) {
      setCorrectWords(prev => prev + destroyed);
    }
    setWordsRead(prev => prev + destroyed + missed);
    const wordsUsedInBarrage = barrageWords.length;
    setBatchStartIndex(prev => prev + wordsUsedInBarrage);
    returnToReading();
  }, [barrageWords.length, returnToReading]);

  // Handle barrage word hit
  const handleBarrageWordHit = useCallback((damage: number) => {
    takePlayerDamage(damage);
    // Add floating damage number
    setFloatingDamages(prev => [...prev, {
      id: Date.now(),
      damage,
      x: 70 + Math.random() * 10,
      y: 60 + Math.random() * 10,
      isPlayer: true
    }]);
    triggerScreenShake('heavy');
  }, []);

  // Get current dialogue
  const getCurrentDialogue = useCallback(() => {
    if (phase === 'intro') {
      const isAgent = getStoredTheme() === 'agent';
      const heroLines = isAgent ? agentHeroDialogue : heroDialogue;
      const companionLines = isAgent ? agentCompanionDialogue : wizardDialogue;
      if (currentSpeaker === 'hero') {
        return heroLines.intro[dialogueIndex % heroLines.intro.length];
      } else if (currentSpeaker === 'wizard') {
        return companionLines.intro[dialogueIndex % companionLines.intro.length];
      } else {
        return enemy.dialogueIntro[dialogueIndex % enemy.dialogueIntro.length];
      }
    }
    return "";
  }, [phase, currentSpeaker, dialogueIndex, enemy.dialogueIntro]);

  // Handle dialogue progression
  const handleDialogueComplete = useCallback(() => {
    if (phase === 'intro') {
      if (currentSpeaker === 'hero' && dialogueIndex === 0) {
        setCurrentSpeaker('wizard');
      } else if (currentSpeaker === 'wizard') {
        setCurrentSpeaker('enemy');
        setDialogueIndex(0);
      } else if (currentSpeaker === 'enemy') {
        if (dialogueIndex < enemy.dialogueIntro.length - 1) {
          setDialogueIndex(prev => prev + 1);
        } else {
          setPhase('reading');
          setCurrentCommand('read');
        }
      } else {
        setDialogueIndex(prev => prev + 1);
      }
    }
  }, [phase, currentSpeaker, dialogueIndex, enemy.dialogueIntro.length]);

  // Calculate word damage — PATENT-CRITICAL: based on word length, reading speed, streak, and session accuracy
  // No random component — all damage is deterministic from reading performance
  const calculateDamage = useCallback((wordLength: number, currentStreak: number, responseTimeMs?: number, sessionAccuracy?: number): { damage: number; speedTier: 'fast' | 'normal' | 'slow'; isCritical: boolean; accuracyMultiplier: number } => {
    let baseDamage = Math.max(8, wordLength * 3);
    // Streak bonus + upgrade + pet streak bonus all stack
    const streakBoostPct = (activeUpgrades.streak_boost || 0) + petStreakBonusPct;
    const streakBonus = Math.floor(Math.floor(currentStreak / 2) * 5 * (1 + streakBoostPct / 100));

    let speedBonus = 0;
    let speedTier: 'fast' | 'normal' | 'slow' = 'normal';
    let isCritical = false;
    if (responseTimeMs !== undefined && responseTimeMs > 0) {
      if (responseTimeMs < 1500) { speedBonus = 15; speedTier = 'fast'; isCritical = true; }
      else if (responseTimeMs < 3000) { speedBonus = 8; speedTier = 'normal'; }
      else { speedBonus = 0; speedTier = 'slow'; }
    }
    if (speedHits > 0) {
      speedBonus += 10; isCritical = true;
      setSpeedHits(h => Math.max(0, h - 1));
    }

    let accuracyMultiplier = 1.0;
    if (sessionAccuracy !== undefined) {
      if (sessionAccuracy >= 0.90) accuracyMultiplier = 1.2;
      else if (sessionAccuracy >= 0.75) accuracyMultiplier = 1.1;
    }
    if (isDebuffed) baseDamage = Math.floor(baseDamage * 0.7);

    // attack_boost is now a true % multiplier + pet damage bonus + loot attack bonus (%)
    const attackBoostPct = (activeUpgrades.attack_boost || 0) + petDamageBonusPct + (lootStats.attack || 0);
    let totalDamage = Math.floor(
      (baseDamage + streakBonus + speedBonus) * accuracyMultiplier * (1 + attackBoostPct / 100)
    );

    const critPct = activeUpgrades.crit_boost || 0;
    if (critPct > 0 && Math.random() * 100 < critPct) { totalDamage *= 2; isCritical = true; }
    if (rageHitsRef.current > 0) {
      totalDamage *= 2;
      setRageHits(h => Math.max(0, h - 1));
    }
    return { damage: totalDamage, speedTier, isCritical, accuracyMultiplier };
  }, [isDebuffed, activeUpgrades.attack_boost, activeUpgrades.streak_boost, activeUpgrades.crit_boost, speedHits, petDamageBonusPct, petStreakBonusPct, lootStats.attack]);

  // Pet auto-attack — call after a correct word.
  // Increments charge; when full, deals pet damage and resets.
  const triggerPetTick = useCallback(() => {
    if (!equippedPetData || !equippedPet) return;
    const max = equippedPetData.attack.chargeWords;
    setPetCharge(prev => {
      const next = prev + 1;
      if (next >= max) {
        // FIRE!
        const dmg = calculatePetAttackDamage(equippedPetData, equippedPet.level);
        setPetAttacking(true);
        setEnemyHp(prevHp => {
          const updated = Math.max(0, prevHp - dmg);
          enemyHpRef.current = updated;
          return updated;
        });
        setTotalDamage(d => d + dmg);
        setFloatingDamages(fd => [...fd, {
          id: Date.now() + 9999,
          damage: dmg,
          x: 25 + Math.random() * 10,
          y: 40 + Math.random() * 10,
          isPlayer: false,
          isCritical: true,
        }]);
        setTimeout(() => setPetAttacking(false), 700);
        return 0;
      }
      return next;
    });
  }, [equippedPet, equippedPetData]);



  /**
   * The single impact choke point: damage-scaled shake + hit-stop + flash +
   * haptic + weighted thud. Every hit in the battle routes through here, so a
   * 4-damage poke and a 90-damage crit can never feel the same again.
   *
   * `hitStop` freezes VISUALS only — reading, speech and timers keep running.
   */
  const triggerScreenShake = useCallback((intensity: ImpactIntensity = 'normal') => {
    const profile = getImpactProfile(intensity);

    setImpactIntensity(intensity);
    setImpactNonce(n => n + 1);
    setScreenShake(true);
    setTimeout(() => setScreenShake(false), profile.shakeDuration * 1000);

    if (profile.hitStopMs > 0) {
      setHitStop(true);
      setTimeout(() => setHitStop(false), profile.hitStopMs);
    }

    if (profile.flashOpacity > 0) {
      setImpactFlash(profile.flashOpacity);
      setTimeout(() => setImpactFlash(0), 110);
    }

    hapticForIntensity(intensity);

    // SPECTACLE: the canvas beat fires on the SAME frame as shake + haptic,
    // so the flash, the shockwave and the rumble all land together.
    const power =
      intensity === 'tap' ? 0.15 :
      intensity === 'normal' ? 0.4 :
      intensity === 'heavy' ? 0.62 :
      intensity === 'crit' ? 0.82 :
      1;
    const hue =
      intensity === 'ultimate' ? ELEMENT_HUES.arcane :
      intensity === 'crit' ? ELEMENT_HUES.lightning :
      intensity === 'break' ? ELEMENT_HUES.holy :
      ELEMENT_HUES.physical;
    const at = ARENA_ANCHORS.enemy;
    emitSpectacle({ type: 'burst', x: at.x, y: at.y, power, hue });
    emitSpectacle({ type: 'shockwave', x: at.x, y: at.y, power, hue });
    if (power >= 0.55) {
      emitSpectacle({ type: 'debris', x: at.x, y: at.y, power, hue });
      emitSpectacle({ type: 'screenFlash', x: 0.5, y: 0.5, power: power * 0.5, hue: '0 0% 100%' });
    }
    if (intensity === 'ultimate' || intensity === 'break') {
      emitSpectacle({ type: 'beam', x: ARENA_ANCHORS.hero.x, y: ARENA_ANCHORS.hero.y, tx: at.x, ty: at.y, power: 1, hue, durationMs: 520 });
      emitSpectacle({ type: 'embers', x: at.x, y: at.y, power: 1, hue });
    }
    cameraPunch(power);


    const weight =
      intensity === 'tap' ? 0.15 :
      intensity === 'normal' ? 0.4 :
      intensity === 'heavy' ? 0.7 : 1;
    if (intensity === 'crit') battleSounds.critHit();
    else if (intensity === 'break') battleSounds.bossBreakCue();
    else battleSounds.impactThud(weight);
  }, []);

  /**
   * ULTIMATE — the payoff the child has been saving up for all battle.
   * Charge comes only from correct reading, so the spectacle is earned.
   * Presentation-only: it drains the meter and deals damage through the same
   * enemyHp path as any other hit, so victory/quest logic is untouched.
   */
  const fireUltimate = useCallback(() => {
    if (ultChargeRef.current < ULTIMATE_MAX) return;
    if (ultFiring) return;

    setUltFiring(true);
    ultChargeRef.current = 0;
    setUltCharge(0);
    ultReadyAnnouncedRef.current = false;

    battleSounds.ultimateBlast();
    haptic('heavy');
    setHeroAttacking(true);
    setActiveSpell(attackType);
    setShowSpellEffect(true);
    setComboAnnouncement('💥 ULTIMATE UNLEASHED! 💥');
    setComboPowerLevel('ultra');

    // Charge-up beat, then the detonation lands.
    setTimeout(() => {
      const dmg = ultimateDamage(enemy.maxHp, lootStats.attack || 0);
      setHeroAttacking(false);
      setEnemyTakingDamage(true);
      setEnemyHp(prev => Math.max(0, prev - dmg));
      setTotalDamage(prev => prev + dmg);
      triggerScreenShake('ultimate');

      setFloatingDamages(prev => [...prev, {
        id: Date.now(),
        damage: dmg,
        x: 28 + Math.random() * 14,
        y: 26 + Math.random() * 12,
        isPlayer: false,
        isCritical: true,
      }]);

      setTimeout(() => {
        setEnemyTakingDamage(false);
        setShowSpellEffect(false);
        setComboAnnouncement(null);
        setUltFiring(false);
      }, 800);
    }, 520);
  }, [ultFiring, enemy.maxHp, lootStats.attack, attackType, triggerScreenShake]);




  // Handle command selection
  const handleCommand = (command: CommandType) => {
    setCurrentCommand(command);
    if (command === 'defend') {
      setIsPlayerTurn(false);
      setTimeout(() => {
        setIsPlayerTurn(true);
        setCurrentCommand(null);
      }, 1500);
    }
  };

  // Handle spell casting - spells are powerful and DON'T trigger enemy counter-attack
  const handleCastSpell = useCallback((spell: Spell) => {
    if (wizardMp < spell.mpCost) return;
    
    setWizardMp(prev => prev - spell.mpCost);
    setAttackType(spell.effect);
    hasManualSpellRef.current = true;
    setDamageAmount(spell.damage);

    // Power-specific side effects (purchased powers from the store)
    if (spell.id === 'time_stop' || spell.id === 'system_override') {
      // Legendary "skip turn" powers: spells already skip enemy counter, but also
      // grant 3 shield charges so the player gets a meaningful defensive window.
      setShieldHits(h => h + 3);
    } else if (spell.id === 'cyber_shield') {
      // Cyber Shield: deploys a 5-hit digital barrier
      setShieldHits(h => h + 5);
    }

    // Handle healing spells differently - they target the player
    if (spell.effect === 'heal') {
      battleSounds.magicSparkle();
      battleSounds.healingChime();
      setActiveSpell('heal');
      setShowSpellEffect(true);

      // Heal the player
      setPlayerHp(prev => Math.min(maxHpWithBoost, prev + 25));
      
      // Clear poison on healing
      setIsPoisoned(false);
      setPoisonDamage(0);
      
      // Add floating heal number
      setFloatingDamages(prev => [...prev, {
        id: Date.now(),
        damage: 25,
        x: 70 + Math.random() * 10,
        y: 30 + Math.random() * 10,
        isPlayer: true,
        isCritical: true
      }]);
      
      setTimeout(() => {
        setPhaseSafe('reading', 'heal complete');
        setCurrentCommand('read');
        setIsPlayerTurn(true);
      }, 600);
      return;
    }
    
    setHeroAttacking(true);
    
    // Play appropriate spell sound based on effect
    switch (spell.effect) {
      case 'fire':
        battleSounds.fireWhoosh();
        break;
      case 'ice':
        battleSounds.iceShimmer();
        break;
      case 'lightning':
        battleSounds.lightningCrack();
        break;
      case 'slash':
        battleSounds.rockCrumble();
        break;
      case 'nature':
        battleSounds.petalBurst();
        break;
      case 'wind':
        battleSounds.windGust();
        break;
      case 'data_burst':
        battleSounds.lightningCrack();
        break;
    }
    
    // Trigger spell visual effect
    setActiveSpell(spell.effect);
    setShowSpellEffect(true);
    
    setTimeout(() => {
      setHeroAttacking(false);
      setEnemyTakingDamage(true);
      setShowDamageNumber(true);
      
      // Apply spell damage with bonus effects
      let finalDamage = spell.damage;
      
      // Ice spell has freeze effect - reduce enemy's next attack
      if (spell.effect === 'ice') {
        setIsDebuffed(false); // Clear any debuffs on player as bonus
      }
      
      setEnemyHp(prev => Math.max(0, prev - finalDamage));
      setTotalDamage(prev => prev + finalDamage);
      triggerScreenShake(intensityForDamage(finalDamage, enemy.maxHp, { isCritical: true }));
      
      // Add floating damage number for spell
      setFloatingDamages(prev => [...prev, {
        id: Date.now(),
        damage: finalDamage,
        x: 30 + Math.random() * 10,
        y: 30 + Math.random() * 10,
        isPlayer: false,
        isCritical: true
      }]);
      
      setTimeout(() => {
        setEnemyTakingDamage(false);
        setShowDamageNumber(false);
        // IMPORTANT: Spells are FREE ACTIONS - no enemy counter-attack!
        // This makes magic strategic and powerful
        setPhaseSafe('reading', 'spell complete');
        setCurrentCommand('read'); // Auto-switch to Read after spell
        setIsPlayerTurn(true);
      }, 600);
    }, 400);
  }, [wizardMp, playerCharacter.maxHp]);

  // Handle item usage - WIRED TO DATABASE
  const handleUseItem = useCallback((item: Item) => {
    const itemKey = item.id;
    if (!inventory[itemKey] || inventory[itemKey] <= 0) return;

    // Revive feather is passive (auto-consumed on death). Manual use is a no-op.
    if (item.effect === 'revive') return;
    
    // Deduct from local state immediately for responsive UI
    setInventory(prev => ({ ...prev, [itemKey]: (prev[itemKey] || 0) - 1 }));
    
    // Deduct from database via usePlayerInventory hook
    inventoryApiRef.current.usePotion.mutate(itemKey);
    
    const maxHp = maxHpWithBoost;
    const maxMp = 50 + (activeUpgrades.mp_boost || 0);
    
    switch (item.effect) {
      case 'heal_hp':
        setPlayerHp(prev => Math.min(maxHp, prev + item.value));
        setIsPoisoned(false);
        setPoisonDamage(0);
        break;
      case 'restore_mp':
        setWizardMp(prev => Math.min(maxMp, prev + item.value));
        break;
      case 'heal_full':
        setPlayerHp(maxHp);
        setIsPoisoned(false);
        setPoisonDamage(0);
        break;
      case 'mp_full':
        setWizardMp(maxMp);
        break;
      case 'defense':
        // Shield Potion: -50% damage taken for next 5 enemy hits
        setShieldHits(prev => prev + 5);
        break;
      case 'rage':
        // Rage Potion: +100% outgoing damage for next 5 hits, costs 20% HP
        setRageHits(prev => prev + 5);
        setPlayerHp(prev => Math.max(1, prev - Math.floor(maxHp * 0.2)));
        break;
      case 'speed':
        // Speed Potion: bonus speed damage for next 5 hits
        setSpeedHits(prev => prev + 5);
        break;
      case 'double_xp':
        setXpMultiplier(prev => Math.max(prev, 2));
        break;
      case 'gold_boost':
        setGoldMultiplier(prev => Math.max(prev, 2));
        break;
      // 'revive' is handled by early-return above (passive auto-consume on death)

      default:
        break;
    }
  }, [inventory, maxHpWithBoost, activeUpgrades.mp_boost]);


  // Enemy turn logic - with failsafe to prevent stuck state
  // UPDATED: Uses setPhaseSafe and scheduleTimeout for terminal state safety
  const triggerEnemyTurn = useCallback(() => {
    // FAILSAFE: If no abilities, skip enemy turn entirely
    if (!enemy.specialAbilities || enemy.specialAbilities.length === 0) {
      console.log('[RPGBattle] No enemy abilities, skipping enemy turn');
      return;
    }
    
    // Don't start enemy turn if game is over
    if (phaseRef.current === 'victory' || phaseRef.current === 'defeat') {
      console.log('[RPGBattle] Enemy turn blocked - game already over');
      return;
    }
    
    console.log('[RPGBattle] Starting enemy turn');
    setPhaseSafe('enemy_turn', 'triggerEnemyTurn');
    setIsPlayerTurn(false);
    
    // Pick a random ability
    const ability = enemy.specialAbilities[Math.floor(Math.random() * enemy.specialAbilities.length)];
    setEnemyAbilityMessage(`${enemy.name} uses ${ability.name}!`);
    // Wind-up telegraph so an incoming ability reads as dangerous.
    setEnemyTelegraph(true);

    scheduleTimeout(() => {
      // Check terminal state before proceeding
      if (phaseRef.current === 'victory' || phaseRef.current === 'defeat') return;

      setEnemyTelegraph(false);
      setEnemyAttacking(true);
      

      
      scheduleTimeout(() => {
        // Check terminal state before proceeding
        if (phaseRef.current === 'victory' || phaseRef.current === 'defeat') return;
        
        setEnemyAttacking(false);
        
        // Apply ability effects
        switch (ability.effect) {
          case 'poison':
            setIsPoisoned(true);
            setPoisonDamage(ability.damage);
            takePlayerDamage(Math.floor(ability.damage / 2));
            break;
          case 'debuff':
            setIsDebuffed(true);
            setDebuffTurns(3);
            if (ability.damage > 0) {
              takePlayerDamage(ability.damage);
            }
            break;
          case 'silence':
            // Disable magic temporarily (handled in UI)
            setWizardMp(prev => Math.max(0, prev - 20));
            break;
          default:
            takePlayerDamage(ability.damage);
        }
        
        setHeroTakingDamage(true);
        triggerScreenShake('heavy');
        
        scheduleTimeout(() => {
          // Check terminal state before returning to reading
          if (phaseRef.current === 'victory' || phaseRef.current === 'defeat') return;
          
          setHeroTakingDamage(false);
          setEnemyAbilityMessage(null);
          console.log('[RPGBattle] Enemy turn complete, returning to reading');
          setPhaseSafe('reading', 'enemy turn complete');
          setIsPlayerTurn(true);
        }, 600);
      }, 400);
    }, 1000);
  }, [enemy, setPhaseSafe, scheduleTimeout]);
  
  // FAILSAFE: Force return to reading if stuck in enemy_turn for too long
  // UPDATED: Uses setPhaseSafe to respect terminal states
  useEffect(() => {
    if (phase === 'enemy_turn') {
      const failsafe = scheduleTimeout(() => {
        // Check terminal state before forcing
        if (phaseRef.current === 'victory' || phaseRef.current === 'defeat') {
          console.log('[RPGBattle] Failsafe skipped - game already over');
          return;
        }
        console.warn('[RPGBattle] Enemy turn failsafe triggered - forcing return to reading');
        setEnemyAbilityMessage(null);
        setEnemyAttacking(false);
        setHeroTakingDamage(false);
        setPhaseSafe('reading', 'failsafe');
        setIsPlayerTurn(true);
      }, 6000); // 6 second failsafe
      return () => clearTimeout(failsafe);
    }
  }, [phase, scheduleTimeout, setPhaseSafe]);

  // Handle first-attempt miss (called immediately when miss is finalized, for accuracy tracking)
  // This counts the miss toward wordsRead immediately, before user decides Try Again or Continue
  const handleMiss = useCallback((spokenWord: string, wordIndex: number) => {
    const globalIndex = batchStartIndex + wordIndex;
    
    // Only count if not already counted
    if (!countedWordIndicesRef.current.has(globalIndex)) {
      countedWordIndicesRef.current.add(globalIndex);
      wordsReadRef.current += 1;
      setWordsRead(prev => prev + 1);
      // Reset streak on first miss (accuracy rigor)
      streakRef.current = 0;
      setStreak(0);
      console.log('[RPGBattle] handleMiss: Counted miss immediately', { globalIndex, spokenWord });
    }
  }, [batchStartIndex]);

  // Handle word result from RPGWordReader
  // wordIndex is 0-4 within the current batch
  const handleWordResult = useCallback((correct: boolean, spokenWord: string, wordIndex: number, responseTimeMs?: number) => {
    // Calculate the global index in the full words array
    const globalIndex = batchStartIndex + wordIndex;
    const word = words[globalIndex] || "";
    
    // Phoneme tracking: decompose word and accumulate per-phoneme accuracy
    try {
      const pronunciations = getIPAPronunciation(word);
      const phonemes = pronunciations[0] || [];
      for (const phoneme of phonemes) {
        if (!phonemeAccumulatorRef.current[phoneme]) {
          phonemeAccumulatorRef.current[phoneme] = { correct: 0, total: 0 };
        }
        phonemeAccumulatorRef.current[phoneme].total++;
        if (correct) {
          phonemeAccumulatorRef.current[phoneme].correct++;
        }
      }
    } catch (e) {
      console.warn('[RPGBattle] Phoneme tracking error (non-blocking):', e);
    }
    
    console.log('[RPGBattle] handleWordResult:', { 
      batchStart: batchStartIndex, 
      wordIndex, 
      globalIndex, 
      expectedWord: word,
      spokenWord, 
      correct 
    });
    
    // Track this word for attack display
    setLastSpokenGlobalIndex(globalIndex);
    
    // Only increment wordsRead if NOT already counted by onMiss
    // This prevents double-counting when user clicks "Continue" after a miss
    if (!countedWordIndicesRef.current.has(globalIndex)) {
      countedWordIndicesRef.current.add(globalIndex);
      wordsReadRef.current += 1;
      setWordsRead(prev => prev + 1);
    }
    setCurrentWordResult(correct);

    // Apply poison damage if poisoned
    if (isPoisoned && poisonDamage > 0) {
      takePlayerDamage(2);
    }

    // Reduce debuff turns
    if (isDebuffed && debuffTurns > 0) {
      setDebuffTurns(prev => {
        const newTurns = prev - 1;
        if (newTurns <= 0) setIsDebuffed(false);
        return newTurns;
      });
    }

    if (correct) {
      // Trigger verb animation if word matches a known verb (no-op otherwise).
      if (shouldShowWordCue(word, shownWordCues.current)) {
        setTriggerVerb({ word, nonce: Date.now() });
      }
      const newStreak = streakRef.current + 1;
      streakRef.current = newStreak;
      setStreak(newStreak);

      // --- GAME FEEL: streak heat + ultimate charge ---
      // Light tick confirms the word landed before the attack even animates.
      haptic('light');

      // Refill the decay meter — the streak is only safe while reading continues.
      lastCorrectAtRef.current = Date.now();

      // BLOCK BEAT: a correct word inside the enemy's wind-up parries the blow.
      if (blockWindowRef.current) {
        blockedRef.current = true;
        blockWindowRef.current = false;
        setShowBlockSpark(true);
        // Once a child has proved they can block, the loud prompt retires.
        bumpBlockSuccess();
        haptic('success');
        battleSounds.streakTierCue(1320);
        setTimeout(() => setShowBlockSpark(false), 600);
      }



      const tier = streakTier(newStreak);
      if (tier > prevStreakTierRef.current) {
        // Rising pitch ladder: each tier is the same cue, a step higher.
        battleSounds.streakTierCue(streakHeat(newStreak).pitch);
        haptic('success');
      }
      prevStreakTierRef.current = tier;

      // Reading well is what buys the spectacle.
      if (!ultFiring) {
        const gained = ultimateChargeForWord(word.length || 5, newStreak);
        const nextCharge = Math.min(ULTIMATE_MAX, ultChargeRef.current + gained);
        ultChargeRef.current = nextCharge;
        setUltCharge(nextCharge);
        if (nextCharge >= ULTIMATE_MAX && !ultReadyAnnouncedRef.current) {
          ultReadyAnnouncedRef.current = true;
          battleSounds.ultimateReady();
          haptic('success');
          setShowUltReadyBanner(true);
          setTimeout(() => setShowUltReadyBanner(false), 2200);
        }

      }

      correctWordsRef.current += 1;
      pendingWordsQuestRef.current += 1;
      if (pendingWordsQuestRef.current >= WORDS_QUEST_BATCH) flushWordsQuest();

      setCorrectWords(prev => prev + 1);

      // Pet companion: charge up and fire when ready
      triggerPetTick();

      // Power word detection - show loot drop overlay
      handlePowerWordCheck(word);
      if (newStreak > longestStreakRef.current) {
        longestStreakRef.current = newStreak;
        setLongestStreak(newStreak);
      }

      // Calculate session accuracy for damage multiplier
      const currentCorrect = correctWordsRef.current;
      const currentWordsRead = wordsReadRef.current;
      const sessionAccuracy = currentWordsRead > 0 ? currentCorrect / currentWordsRead : 1.0;
      
      // Calculate damage using patent-critical formula: word length + speed + streak + accuracy
      const damageResult = calculateDamage(word.length || 5, newStreak, responseTimeMs, sessionAccuracy);
      let baseDamage = Math.floor(damageResult.damage * enemy.wordDamageMultiplier);
      
      // MASTERY BONUS: Check cross-session DB data + current-battle words
      const cleanedWord = word.toLowerCase().replace(/[^a-z]/g, '');
      const dbCount = knownWordsRef.current[cleanedWord] ?? 0;
      const sessionCount = collectedPowerWords.filter(w => w === cleanedWord).length;
      const totalCount = dbCount + sessionCount;
      
      if (totalCount >= 3) {
        // Mastered word — 1.5x damage
        baseDamage = Math.floor(baseDamage * 1.5);
        setWordMasteryBonus({ word: cleanedWord, multiplier: 1.5 });
        setComboAnnouncement(getStoredTheme() === 'agent' ? '🎯 INTEL DECODED! ×1.5' : '⭐ WORD MASTERED! ×1.5');
        setComboPowerLevel('ultra');
        setTimeout(() => { setComboAnnouncement(null); setWordMasteryBonus(null); }, 1200);
      } else if (totalCount >= 1) {
        // Previously seen — 1.2x damage
        baseDamage = Math.floor(baseDamage * 1.2);
        setWordMasteryBonus({ word: cleanedWord, multiplier: 1.2 });
        setTimeout(() => setWordMasteryBonus(null), 800);
      }
      
      // Update speed bonus HUD indicator
      if (responseTimeMs !== undefined) {
        setSpeedBonusFlash({ tier: damageResult.speedTier, timeMs: responseTimeMs });
        setTimeout(() => setSpeedBonusFlash(null), 1200);
      }
      
      // Update accuracy tier HUD
      setAccuracyTier({ multiplier: damageResult.accuracyMultiplier, percent: Math.round(sessionAccuracy * 100) });
      
      // ELARA-SPECIFIC: 5-word charge system for plasma barrage (3x damage)
      let actualDamage = baseDamage;
      let isElaraBarrage = false;
      
      if (selectedCharacter === 'elara' || selectedCharacter === 'cipher') {
        const newChargeCount = elaraChargeRef.current + 1;
        elaraChargeRef.current = newChargeCount;
        setElaraChargeCount(newChargeCount);
        
        if (newChargeCount < 5) {
          // Charging - no damage yet, just count
          actualDamage = 0;
          setDamageAmount(0);
          
          // Show charging indicator
          const isAgentTheme = getStoredTheme() === 'agent';
          setComboAnnouncement(isAgentTheme ? `💻 COMPILING ${newChargeCount}/5` : `⚡ CHARGING ${newChargeCount}/5`);
          setComboPowerLevel('power');
          setTimeout(() => setComboAnnouncement(null), 600);
        } else {
          // 5th word - PLASMA BARRAGE! 3x damage
          actualDamage = baseDamage * 3;
          isElaraBarrage = true;
          elaraChargeRef.current = 0;
          setElaraChargeCount(0);
          setDamageAmount(actualDamage);
          
          // Epic announcement
          const isAgentTheme = getStoredTheme() === 'agent';
          setComboAnnouncement(isAgentTheme ? '💻 DATA BURST DEPLOYED! ×3 💻' : '⚡ PLASMA BARRAGE! ×3 ⚡');
          setComboPowerLevel('ultra');
          battleSounds.lightningCrack();
          battleSounds.comboSuccess();
          setTimeout(() => setComboAnnouncement(null), 1000);
        }
      } else {
        // Normal characters - deal damage every word
        setDamageAmount(baseDamage);
      }
      
      // BOSS BREAK payoff: the staggered window doubles the next real hit.
      if (freeHitRef.current && actualDamage > 0) {
        freeHitRef.current = false;
        actualDamage *= 2;
        setDamageAmount(actualDamage);
        setComboAnnouncement('💢 BREAK HIT! ×2 💢');
        setComboPowerLevel('ultra');
        setTimeout(() => setComboAnnouncement(null), 900);
      }

      setTotalDamage(prev => prev + actualDamage);

      
      // Calculate and trigger gold/XP rewards
      // Apply Lucky Coin / Double XP potion multipliers on top of permanent upgrades
      const goldBoostFromUpgrade = activeUpgrades.gold_boost || 0;
      const xpBoostFromUpgrade = activeUpgrades.xp_boost || 0;
      const goldBoostTotal = goldBoostFromUpgrade + (goldMultiplier > 1 ? 100 : 0);
      const xpBoostTotal = xpBoostFromUpgrade + (xpMultiplier > 1 ? 100 : 0);
      const goldAmount = calculateGoldEarned({ 
        wordCorrect: true, 
        streak: newStreak, 
        wordLength: word.length || 5,
        goldBoostPercent: goldBoostTotal,
      });
      const xpAmount = calculateXpEarned({ 
        wordCorrect: true, 
        streak: newStreak,
        xpBoostPercent: xpBoostTotal,
      });
      
      // Trigger coin drop animation
      if (goldAmount > 0 || xpAmount > 0) {
        setPendingGold(goldAmount);
        setPendingXp(xpAmount);
        setShowCoinDrop(true);
      }
      
      // Only show attack animation if damage is dealt (Elara charges don't attack until 5th word)
      if (actualDamage > 0) {
        // Attack animation sequence with spell effect
        setHeroAttacking(true);
        
        // Trigger spell effect based on attack type (lightning for Elara barrage)
        setActiveSpell(attackType);
        setShowSpellEffect(true);
        
        // Play elemental sound effect
        if (!isElaraBarrage) {
          switch (attackType) {
            case 'fire':
              battleSounds.fireWhoosh();
              break;
            case 'ice':
              battleSounds.iceShimmer();
              break;
            case 'lightning':
              battleSounds.lightningCrack();
              break;
            case 'slash':
              battleSounds.rockCrumble();
              break;
          }
        }

        // ANTICIPATION + STRIKE beats. The 300ms swing below owns the impact
        // frame, so this only adds the wind-up and the travelling projectile —
        // damage timing and combat math are untouched.
        playAttack({
          intensity: intensityForDamage(actualDamage, enemy.maxHp, { isCritical: isElaraBarrage || damageResult.isCritical }),
          element: attackType === 'slash' ? 'physical' : attackType,
          impactVisuals: false,
        });

        setTimeout(() => {
          setHeroAttacking(false);
          setEnemyTakingDamage(true);
          setShowDamageNumber(true);
          setEnemyHp(prev => Math.max(0, prev - actualDamage));
          triggerScreenShake(intensityForDamage(actualDamage, enemy.maxHp, { isCritical: isElaraBarrage || damageResult.isCritical }));
          
          // Add floating damage for big hits (Elara barrage or speed crits)
          if (isElaraBarrage || damageResult.isCritical) {
            setFloatingDamages(prev => [...prev, {
              id: Date.now(),
              damage: actualDamage,
              x: 30 + Math.random() * 10,
              y: 30 + Math.random() * 10,
              isPlayer: false,
              isCritical: true
            }]);
          }
          
          setTimeout(() => {
            setEnemyTakingDamage(false);
            setShowDamageNumber(false);
          }, 600);
        }, 300);
      }

      // Vary attack type based on streak (for non-Elara)
      if (selectedCharacter !== 'elara' && selectedCharacter !== 'cipher' && !hasManualSpellRef.current) {
        const types: ('fire' | 'ice' | 'lightning' | 'slash')[] = ['slash', 'fire', 'ice', 'lightning'];
        setAttackType(types[Math.min(Math.floor(newStreak / 3), types.length - 1)]);
      }
    } else {
      setStreak(0);
      streakRef.current = 0;
      // GAME FEEL: losing the streak has to be felt, not just displayed.
      prevStreakTierRef.current = 0;
      haptic('error');

      // Enemy always counter-attacks on miss — but it telegraphs first, and a
      // correct read inside the wind-up blocks most of the blow.
      const damage = Math.floor(enemy.attack * 0.5);
      setEnemyAbilityMessage(`${enemy.name} winds up!`);
      blockedRef.current = false;
      blockWindowRef.current = true;
      setEnemyTelegraph(true);

      setTimeout(() => {
        setEnemyTelegraph(false);
        blockWindowRef.current = false;
        setEnemyAttacking(true);
        const blocked = blockedRef.current;
        const landed = blocked ? Math.max(1, Math.floor(damage * 0.25)) : damage;

        // Floating damage reflects what actually landed after the block check.
        setFloatingDamages(prev => [...prev, {
          id: Date.now(),
          damage: landed,
          x: 70 + Math.random() * 10,
          y: 60 + Math.random() * 10,
          isPlayer: true
        }]);

        // Incoming strike reads as a telegraph, so the block window is fair.
        playEnemyAttack({
          intensity: blocked ? 'normal' : 'heavy',
          impactVisuals: false,
        });

        setTimeout(() => {
          setEnemyAttacking(false);
          setHeroTakingDamage(true);
          takePlayerDamage(landed);
          triggerScreenShake(blocked ? 'normal' : 'heavy');
          setEnemyAbilityMessage(blocked ? 'BLOCKED!' : `${enemy.name} strikes back!`);

          setTimeout(() => {
            setHeroTakingDamage(false);
            setEnemyAbilityMessage(null);
            blockedRef.current = false;
          }, 400);
        }, 300);
      }, 1100);

    }

    // Only advance batch when we finish the current batch (wordIndex reaches end)
    // The batch size is 5, so when wordIndex === 4, we've finished the batch
    const batchSize = 5;
    if (wordIndex >= batchSize - 1) {
      if (lastBatchAdvanceGlobalIndexRef.current === globalIndex) {
        console.log('[RPGBattle] Skipping duplicate batch advance for global index:', globalIndex);
        return;
      }
      lastBatchAdvanceGlobalIndexRef.current = globalIndex;
      // Move to next batch
      setBatchStartIndex(prev => prev + batchSize);
      console.log('[RPGBattle] Advancing to next batch:', batchStartIndex + batchSize);
    }

    // Clear result after animation
    setTimeout(() => {
      setCurrentWordResult(null);
    }, 800);
  }, [words, batchStartIndex, enemy, calculateDamage, isPoisoned, poisonDamage, isDebuffed, debuffTurns, attackType, selectedCharacter]);
  
  // Handle coin collection complete
  const handleCoinCollectionComplete = useCallback(() => {
    setGoldEarned(prev => prev + pendingGold);
    setXpEarned(prev => prev + pendingXp);
    setShowCoinDrop(false);
    setPendingGold(0);
    setPendingXp(0);
  }, [pendingGold, pendingXp]);
  
  // Handle retry success - heal player HP by 12.5% of enemy attack
  const handleRetrySuccess = useCallback((wordIndex: number) => {
    const healAmount = Math.floor(enemy.attack * 0.125);
    if (healAmount > 0) {
      setPlayerHp(prev => Math.min(maxHpWithBoost, prev + healAmount));
      
      // Show floating heal number (green with heart)
      setFloatingDamages(prev => [...prev, {
        id: Date.now(),
        damage: healAmount,
        x: 70 + Math.random() * 10,
        y: 50 + Math.random() * 10,
        isPlayer: true,
        isCritical: true // Makes it green/positive
      }]);
      
      // Play healing sound
      battleSounds.healingChime();
      
      console.log('[RPGBattle] Retry success - healed', healAmount, 'HP');
    }

    // Retry success advances the child to the next word without full combat
    // rewards. If it was the last word in this 5-word batch, parent state must
    // advance too; otherwise the reader resets while the battle keeps serving
    // the old batch and appears stuck.
    const globalIndex = batchStartIndex + wordIndex;
    const batchSize = 5;
    if (wordIndex >= batchSize - 1 && lastBatchAdvanceGlobalIndexRef.current !== globalIndex) {
      lastBatchAdvanceGlobalIndexRef.current = globalIndex;
      setBatchStartIndex(prev => prev + batchSize);
      console.log('[RPGBattle] Advancing to next batch after retry success:', batchStartIndex + batchSize);
    }
  }, [enemy.attack, maxHpWithBoost, batchStartIndex]);
  
  // Handle spell effect complete
  const handleSpellComplete = useCallback(() => {
    setShowSpellEffect(false);
    setActiveSpell(null);
  }, []);

  // Check for phase transitions - handle multi-enemy
  // CRITICAL: Uses triggerVictory/triggerDefeat for terminal states
  useEffect(() => {
    // Enemy death check
    if (enemyHp <= 0 && phase !== 'victory' && phase !== 'defeat' && phase !== 'enemy_transition') {
      // Check if there are more enemies
      if (currentEnemyIndex < enemyQueue.length - 1) {
        // Transition to next enemy
        console.log('[RPGBattle] Enemy HP useEffect: transitioning to next enemy');
        setDefeatedEnemy(enemy);
        setPhaseSafe('enemy_transition', 'enemy HP useEffect');
      } else {
        triggerVictory('Enemy HP reached 0 (useEffect)');
      }
    }
    
    // Player death check
    if (playerHp <= 0 && phase !== 'defeat' && phase !== 'victory') {
      triggerDefeat('Player HP reached 0');
    }
  }, [enemyHp, playerHp, phase, currentEnemyIndex, enemyQueue.length, enemy, triggerVictory, triggerDefeat, setPhaseSafe]);

  // Handle enemy transition complete
  const handleTransitionComplete = useCallback(() => {
    const nextIndex = currentEnemyIndex + 1;
    setCurrentEnemyIndex(nextIndex);
    const nextEnemyType = enemyQueue[nextIndex];
    const theme = getStoredTheme();
    const nextEnemy = theme === 'agent'
      ? (nextEnemyType === 'boss' || nextEnemyType === 'final_boss' ? getAgentBossForWorld(worldNumber) : getAgentEnemy(nextEnemyType))
      : getEnemyForBattle(nextEnemyType);
    setEnemyHp(nextEnemy.maxHp);
    // Reset random mini-game triggers for the new enemy
    setTriggeredMiniGames(new Set());
    setTriggeredThresholds(new Set()); // Reset HP-based thresholds for new enemy
    setLastMiniGameCheck(0);
    setLastAttackCheck(0); // Reset attack check for new enemy
    setDefeatedEnemy(null);
    hasManualSpellRef.current = false;
    setPhase('intro');
    setDialogueIndex(0);
    setCurrentSpeaker('enemy');
  }, [currentEnemyIndex, enemyQueue]);

  // Track battle start time for duration calculation
  const battleStartTime = useRef(Date.now());
  
  // CRITICAL: Update student_reading_stats using shared atomic utility
  
  // Handle battle end - also saves reading session for teacher visibility
  const handleBattleEnd = useCallback(async (victory: boolean) => {
    const baseXp = victory ? 
      Math.floor(100 + correctWords * 5 + longestStreak * 10 + totalDamage * 0.5) :
      Math.floor(correctWords * 2);
    // Apply upgrade + pet multipliers to final rewards
    const xpMult = 1 + ((activeUpgrades.xp_boost || 0) + petXpBonusPct) / 100;
    const goldMult = 1 + ((activeUpgrades.gold_boost || 0) + petGoldBonusPct) / 100;
    const finalXpEarned = Math.floor(baseXp * xpMult);
    const finalGoldEarned = Math.floor(goldEarned * goldMult);
    
    // Calculate battle duration and WPM
    const durationSeconds = Math.max(1, (Date.now() - battleStartTime.current) / 1000);
    const wpm = Math.round((wordsRead / durationSeconds) * 60);
    // CRITICAL: Cap accuracy at 100% to fix data corruption bug
    const accuracyPercent = wordsRead > 0 ? Math.min(100, Math.round((correctWords / wordsRead) * 100)) : 0;
    
    // DEBUG: Log final accuracy breakdown
    console.log('[RPGBattle] 📊 FINAL ACCURACY DEBUG:', {
      correctWords,
      wordsRead,
      accuracy: accuracyPercent,
      longestStreak,
      totalDamage,
      formula: `${correctWords}/${wordsRead} = ${wordsRead > 0 ? (correctWords/wordsRead*100).toFixed(1) : 0}%`,
    });
    
    // Save to reading_sessions for teacher visibility
    if (studentId && wordsRead > 0) {
      try {
        const { error } = await supabase.from('reading_sessions').insert({
          student_id: studentId,
          passage_text: story.passage_text?.slice(0, 500) || story.title,
          words_read: wordsRead,
          duration_seconds: Math.round(durationSeconds),
          wpm: wpm,
          accuracy_percent: accuracyPercent,
          fluency_score: Math.min(100, Math.round(accuracyPercent * 0.7 + Math.min(wpm, 150) * 0.3)),
          wcpm: Math.round(correctWords / (durationSeconds / 60)),
          fluency_level: accuracyPercent >= 95 ? 'independent' : accuracyPercent >= 90 ? 'instructional' : 'frustration',
          reading_mode: battleMode === 'tug_of_war' ? 'tug_of_war' : battleMode === 'balloon' ? 'balloon_battle' : 'rpg_battle',
          grade_mode: gradeMode || 'k5',
        });
        
        if (error) {
          console.error('[RPGBattle] Failed to save reading session:', error);
        } else {
          console.log('[RPGBattle] Reading session saved for teacher visibility');
        }
        
        // ALSO save to aura_records for ML training pipeline
        await saveToAuraRecords({
          studentId,
          sessionId: `rpg_battle_${story.title}_${Date.now()}`,
          wpm,
          wcpm: Math.round(correctWords / (durationSeconds / 60)),
          accuracy: accuracyPercent,
          wordsRead,
          durationSeconds: Math.round(durationSeconds),
          pauseCount: 0,
          phonemeScores: Object.fromEntries(
            Object.entries(phonemeAccumulatorRef.current).map(
              ([phoneme, { correct, total }]) => [phoneme, total > 0 ? Math.round((correct / total) * 100) : 0]
            )
          ),
          includeSpeakingData: true,
        });
        console.log('[RPGBattle] ML training data saved to aura_records');

        // Trigger Q-learning update so the adaptive loop closes in real-time
        const phonemePerformance = Object.entries(phonemeAccumulatorRef.current).flatMap(
          ([phoneme, { correct, total }]) => {
            const results = [];
            for (let i = 0; i < total; i++) {
              results.push({ phoneme, correct: i < correct, word: '' });
            }
            return results;
          }
        );

        if (phonemePerformance.length > 0) {
          const masteredPhonemes = Object.entries(phonemeAccumulatorRef.current)
            .filter(([_, { correct, total }]) => total > 0 && (correct / total) >= 0.85)
            .map(([p]) => p);
          const strugglingPhonemes = Object.entries(phonemeAccumulatorRef.current)
            .filter(([_, { correct, total }]) => total > 0 && (correct / total) < 0.70)
            .map(([p]) => p);

          await triggerQLearningUpdate(
            studentId,
            phonemePerformance,
            masteredPhonemes,
            strugglingPhonemes,
            worldNumber || 1
          );
          console.log('[RPGBattle] Q-learning updated with', phonemePerformance.length, 'phoneme observations');
        }
        
        // CRITICAL: Sync to main student_reading_stats table (atomic RPC)
        await updateSharedReadingStats(studentId, { wordsRead, xpEarned: finalXpEarned });
      } catch (err) {
        console.error('[RPGBattle] Error saving reading data:', err);
      }
    }

    const finalStats: BattleStats = {
      wordsRead,
      correctWords,
      longestStreak,
      damageDealt: totalDamage,
      xpEarned: finalXpEarned,
      goldEarned: finalGoldEarned,
    };

    // Show Victory Arena for boss/final victories as a reward
    const isBossVictory = victory && (enemyType === 'boss' || enemyType === 'final_boss');
    if (isBossVictory) {
      setPendingBattleStats(finalStats);
      setShowVictoryArena(true);
      return;
    }

    onComplete(victory, finalStats);
  }, [correctWords, longestStreak, totalDamage, wordsRead, onComplete, studentId, story, battleMode, saveToAuraRecords, triggerQLearningUpdate, goldEarned, enemyType, activeUpgrades.xp_boost, activeUpgrades.gold_boost, petXpBonusPct, petGoldBonusPct]);

  // Get current batch of words for reading - MEMOIZED for stable reference
  // batchStartIndex only changes when we complete a full batch, keeping this stable
  const currentWordBatch = useMemo(() => {
    // If we've read all words, show a message batch instead of empty
    if (batchStartIndex >= words.length) {
      // Return empty - UI will handle showing "all words read" message
      return [];
    }
    return words.slice(batchStartIndex, batchStartIndex + 5);
  }, [words, batchStartIndex]);
  
  // Check if all words have been read
  const allWordsRead = batchStartIndex >= words.length && words.length > 0;
  
  // Calculate accuracy for victory check
  const currentAccuracy = wordsRead > 0 ? (correctWords / wordsRead) : 0;
  
  // VICTORY CONDITIONS:
  // 1. Enemy HP reaches 0 at any point = Victory
  // 2. All words read + accuracy >= 80% = Victory (regardless of enemy HP)
  // 3. All words read + accuracy < 80% = Defeat (try again)
  // CRITICAL: Uses triggerVictory/triggerDefeat to prevent race conditions
  useEffect(() => {
    // Don't do anything if already in terminal state
    if (phaseRef.current === 'victory' || phaseRef.current === 'defeat') return;
    
    // Also skip if transitioning
    if (phase === 'enemy_transition') return;
    
    // Check victory by enemy death - from ANY phase
    if (enemyHp <= 0) {
      if (isFinalEnemy) {
        triggerVictory('Enemy HP = 0 (main useEffect)');
      } else {
        console.log('[RPGBattle] Enemy defeated, transitioning to next enemy');
        setDefeatedEnemy(enemy);
        setPhaseSafe('enemy_transition', 'allWordsRead useEffect');
      }
      return;
    }
    
    // Check victory/defeat by completing all words - 80%+ accuracy = win, <80% = defeat
    if (allWordsRead) {
      console.log('[RPGBattle] All words read! Checking accuracy:', { correctWords, wordsRead, accuracy: currentAccuracy });
      if (currentAccuracy >= 0.8) {
        triggerVictory(`All words read with ${Math.round(currentAccuracy * 100)}% accuracy`);
      } else {
        triggerDefeat(`All words read with only ${Math.round(currentAccuracy * 100)}% accuracy (need 80%)`);
      }
    }
  }, [allWordsRead, currentAccuracy, phase, enemyHp, isFinalEnemy, enemy, correctWords, wordsRead, triggerVictory, triggerDefeat, setPhaseSafe]);

  // NOTE: these effects must stay ABOVE the early returns below — React
  // requires a stable hook order across renders.
  // New enemy = fresh stagger thresholds (multi-enemy battles reuse this component).
  useEffect(() => {
    bossBreaksFiredRef.current = new Set();
    freeHitRef.current = false;
    setBossBreakLabel(null);
    setBossPhase(1);
    setBossPhaseLabel(null);
    bossPhasesFiredRef.current = new Set();
    finalBlowFiredRef.current = false;
  }, [enemy.name, enemy.type, enemy.id]);

  /**
   * BOSS BREAK MOMENTS — at 66% and 33% health the fight stops dead: full
   * hit-stop, stagger, and a free-hit window where the next correct word hits
   * for double. Turns a flat HP drain into two memorable spikes.
   */
  useEffect(() => {
    if (!isBossType(enemy.type)) return;
    if (enemyHp <= 0) return;
    const pct = enemy.maxHp > 0 ? (enemyHp / enemy.maxHp) * 100 : 100;
    const thresholds = [66, 33];
    for (const t of thresholds) {
      if (pct <= t && !bossBreaksFiredRef.current.has(t)) {
        bossBreaksFiredRef.current.add(t);
        freeHitRef.current = true;
        setBossBreakLabel('STAGGERED! Next word hits DOUBLE');
        triggerScreenShake('break');
        setEnemyTakingDamage(true);
        setTimeout(() => setEnemyTakingDamage(false), 700);
        setTimeout(() => setBossBreakLabel(null), 2200);
        break;
      }
    }
  }, [enemyHp, enemy.type, enemy.maxHp, triggerScreenShake]);

  /**
   * BOSS PHASE GATES — the Magolor moment, now DATA-DRIVEN.
   *
   * Thresholds, colours, mechanic names and taunts all come from the boss's
   * own catalog entry, so no two bosses transform the same way. Each named
   * mechanic maps to its own choreography shape (barrage / pull / shatter /
   * nova / lock-on). Pure presentation layered over the existing HP drain —
   * no damage math, no victory logic, no reward path is touched.
   */
  useEffect(() => {
    if (!isBossType(enemy.type)) return;
    if (enemyHp <= 0) return;
    const ratio = enemy.maxHp > 0 ? enemyHp / enemy.maxHp : 1;
    const spectacle = getBossSpectacle(enemy.id);

    spectacle.phases.forEach((ph, i) => {
      // The catalog can list more than two phases; the arena palette only has
      // three tiers, so anything past the second gate reads as the final one.
      const phaseNo = (i === 0 ? 2 : 3) as 2 | 3;
      if (ratio > ph.hpThreshold) return;
      if (bossPhasesFiredRef.current.has(phaseNo)) return;
      bossPhasesFiredRef.current.add(phaseNo);

      const hue = hexToHslTriplet(ph.mechanicColor) ?? ELEMENT_HUES.shadow;
      setBossPhase(phaseNo);
      // The banner itself is rendered by <RPGBossSpectacle/>; the arena only
      // owns the palette shift so the two don't stack on screen.
      setBossPhaseLabel(null);

      // The transformation stinger, then the boss's own signature set piece.
      playBossTransform({ hue });
      playBossMechanic(ph.mechanicName, {
        hue,
        onImpact: () => triggerScreenShake(phaseNo >= 3 ? 'ultimate' : 'crit'),
      });
      cameraBossDrift(1400);
      setTimeout(() => setBossPhaseLabel(null), 2800);
    });
  }, [enemyHp, enemy.type, enemy.id, enemy.maxHp, enemy.name, triggerScreenShake]);

  /**
   * FINAL BLOW CINEMATIC — freeze, white-out, disintegration, embers, in the
   * boss's OWN colour. Fires once when a boss dies, purely over the top of the
   * existing victory flow (which continues on its own schedule underneath).
   */
  useEffect(() => {
    if (phase !== 'victory') return;
    if (!isBossType(enemy.type)) return;
    if (finalBlowFiredRef.current) return;
    finalBlowFiredRef.current = true;
    const spectacle = getBossSpectacle(enemy.id);
    const cancel = playFinalBlow({
      hue: hexToHslTriplet(spectacle.entranceColor) ?? ELEMENT_HUES.holy,
      onFreeze: () => triggerScreenShake('ultimate'),
    });
    return cancel;
  }, [phase, enemy.type, enemy.id, triggerScreenShake]);



  // RPG v2 Phase 4: Fire Battle Highlight card on boss defeat (once per battle).

  useEffect(() => {
    if (phase !== 'victory') return;
    if (highlightFiredRef.current) return;
    if (!isBossType(enemy.type)) return;
    highlightFiredRef.current = true;
    const capturedName = enemy.name;
    const capturedWorld = worldNumber;
    const capturedDamage = totalDamage;
    const capturedTurns = wordsRead;
    const capturedStreak = longestStreak;
    const capturedCorrect = correctWords;
    void generateHighlight({
      enemyId: `w${capturedWorld}-${enemy.type}`,
      enemyName: capturedName,
      worldNumber: capturedWorld,
      damageDealt: capturedDamage,
      turnsTaken: capturedTurns,
      perfectBlocks: 0,
      stats: { longestStreak: capturedStreak, correctWords: capturedCorrect },
    }).then((res) => {
      setHighlightPayload({
        enemyName: capturedName,
        worldNumber: capturedWorld,
        damageDealt: capturedDamage,
        turnsTaken: capturedTurns,
        perfectBlocks: 0,
        shareableSlug: res?.slug ?? null,
      });
      setTimeout(() => setHighlightOpen(true), 2000);
    });
  }, [phase, enemy.type, enemy.name, worldNumber, totalDamage, wordsRead, longestStreak, correctWords]);

  // If character select is shown for Classic mode, render it instead of battle
  if (showCharacterSelect && battleMode === 'classic') {
    return (
      <RPGCharacterSelect onSelect={handleCharacterSelect} />
    );
  }

  // Victory Arena reward screen (after boss victories)
  if (showVictoryArena && pendingBattleStats) {
    const worldNames = ['Enchanted Forest', 'Crystal Caverns', 'Shadow Realm', 'Sky Kingdom', 'Ink Depths', 'Void Nexus', 'Goblin Peaks', 'Lava Forge', 'Crystal Citadel', 'Star Haven', 'Ancient Library', 'The Vault'];
    return (
      <RPGVictoryArena
        worldNumber={worldNumber}
        worldName={worldNames[Math.min(worldNumber - 1, worldNames.length - 1)] || `World ${worldNumber}`}
        playerName={playerCharacter?.name || 'Champion'}
        onComplete={(bonusGold, bonusXp) => {
          const boostedStats = {
            ...pendingBattleStats,
            xpEarned: pendingBattleStats.xpEarned + bonusXp,
            goldEarned: (pendingBattleStats.goldEarned || 0) + bonusGold,
          };
          setShowVictoryArena(false);
          onComplete(true, boostedStats);
        }}
        onSkip={() => {
          setShowVictoryArena(false);
          onComplete(true, pendingBattleStats);
        }}
      />
    );
  }

  // Route PvP and Co-op through connection chooser → lobby → online/local
  if (battleMode === 'pvp' || battleMode === 'coop') {
    // Step 1: Connection chooser (local vs online)
    if (showConnectionChooser) {
      return (
        <RPGConnectionChooser
          battleMode={battleMode as 'pvp' | 'coop'}
          onSelect={(mode) => {
            setConnectionMode(mode);
            setShowConnectionChooser(false);
            setOnlineRoomId(null);
            setIsOnlineHost(false);
            setOnlineRoomSnapshot(null);
            if (mode === 'online') {
              setShowLobby(true);
            }
          }}
          onBack={onBack}
        />
      );
    }

    // Step 2: Online lobby (create/join room)
    if (showLobby && connectionMode === 'online') {
      return (
        <RPGMultiplayerLobby
          battleMode={battleMode as 'pvp' | 'coop'}
          studentId={studentId}
          storyPassage={story.passage_text}
          storyTitle={story.title}
          worldNumber={worldNumber}
          gradeMode={gradeMode || 'k5'}
          enemyType={enemyType}
          onRoomReady={({ roomId, isHost, snapshot }: MultiplayerRoomReadyPayload) => {
            setOnlineRoomId(roomId);
            setIsOnlineHost(isHost);
            setOnlineRoomSnapshot(snapshot ?? null);
            setShowLobby(false);
          }}
          onBack={() => {
            setShowLobby(false);
            setShowConnectionChooser(true);
            setOnlineRoomSnapshot(null);
          }}
        />
      );
    }

    // Step 3a: Online battle
    if (connectionMode === 'online' && onlineRoomId) {
      if (battleMode === 'pvp') {
        return (
          <RPGOnlinePvPBattle
            story={story}
            studentId={studentId}
            roomId={onlineRoomId}
            isHost={isOnlineHost}
            initialRoomSnapshot={onlineRoomSnapshot}
            worldNumber={worldNumber}
            onBack={onBack}
            onComplete={onComplete}
          />
        );
      }
      return (
        <RPGOnlineCoopBattle
          story={story}
          studentId={studentId}
          roomId={onlineRoomId}
          isHost={isOnlineHost}
          initialRoomSnapshot={onlineRoomSnapshot}
          worldNumber={worldNumber}
          onBack={onBack}
          onComplete={onComplete}
        />
      );
    }

    // Step 3b: Local battle (existing components)
    if (battleMode === 'pvp') {
      return <RPGPvPBattle story={story} studentId={studentId} worldNumber={worldNumber} gradeMode={gradeMode} onBack={onBack} onComplete={onComplete} />;
    }
    return <RPGCoopBattle story={story} studentId={studentId} worldNumber={worldNumber} gradeMode={gradeMode} onBack={onBack} onComplete={onComplete} />;
  }


  // GAME FEEL: the live impact profile drives shake amplitude, rotation and
  // camera punch. `impactNonce` re-keys the animation so back-to-back hits
  // restart the shake instead of swallowing it.
  const baseImpactProfile = getImpactProfile(impactIntensity);
  const fullEffects = presentationMode === 'full' && !prefersReducedMotion();
  const impactProfile = fullEffects ? baseImpactProfile : { ...baseImpactProfile, shakeX: [0, 0, 0], shakeRotate: [0, 0, 0], shakeDuration: 0.18, zoom: presentationMode === 'classroom' && !prefersReducedMotion() ? 1.005 : 1, flashOpacity: 0, hitStopMs: 0 };
  const heat = streakHeat(streak);
  const ultReady = ultCharge >= ULTIMATE_MAX;

  return (
    <motion.div 
      className="fixed inset-x-0 top-0 h-[100dvh] z-50 overflow-hidden"

      animate={screenShake ? {
        x: impactProfile.shakeX,
        y: `${camera.y}%`,
        rotate: impactProfile.shakeRotate,
        // Camera rig multiplies into the shake punch so a charge-then-hit
        // reads as one continuous move instead of two fighting animations.
        scale: [camera.scale, impactProfile.zoom * camera.scale, camera.scale],
      } : { x: `${camera.x}%`, y: `${camera.y}%`, rotate: 0, scale: camera.scale }}
      transition={{
        duration: screenShake ? impactProfile.shakeDuration : camera.duration,
        ease: 'easeOut',
      }}
      style={{
        // Hit-stop: freeze VISUALS only for a few frames on contact. Speech
        // recognition, timers and game logic are untouched by this.
        animationPlayState: hitStop && fullEffects ? 'paused' : 'running',
        // A crit drains the colour out of everything except the damage number,
        // so the number is the only thing left to look at.
        filter: hitStop && fullEffects
          ? (impactIntensity === 'crit' || impactIntensity === 'ultimate' || impactIntensity === 'break')
            ? 'saturate(0.2) contrast(1.35)'
            : 'contrast(1.12) saturate(1.15)'
          // Boss phase palette shift: the world drains as the boss transforms.
          : bossPhase >= 3
            ? 'saturate(0.55) contrast(1.25) brightness(0.92)'
            : bossPhase >= 2
              ? 'saturate(0.78) contrast(1.12)'
              : undefined,
        transition: 'filter 700ms ease-out',


      }}
    >
      {/* SPECTACLE ENGINE — pooled canvas particles, beams and shockwaves.
          Sits above the arena art, below the reading UI, and never takes
          pointer events. Disables itself under reduced motion. */}
      <RPGSpectacleCanvas key={presentationMode} zIndex={57} />
      {/* Boss entrance title card + per-phase mechanic banner (boss enemies only). */}
      <RPGBossSpectacle enemy={enemy as any} currentHp={enemyHp} maxHp={enemy.maxHp} />

      {/* Impact flash — one-frame blowout on contact (suppressed under reduced motion) */}

      <AnimatePresence>
        {fullEffects && impactFlash > 0 && (
          <motion.div
            key={impactNonce}
            className="pointer-events-none absolute inset-0 z-[60] bg-primary-foreground"
            initial={{ opacity: impactFlash }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
          />
        )}
      </AnimatePresence>

      {/* Streak heat — the whole screen takes on the streak's temperature */}
      {fullEffects && heat.tier > 0 && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-[55]"
          animate={{ opacity: [0.25, 0.5, 0.25] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          style={{ boxShadow: `inset 0 0 ${40 + heat.tier * 40}px ${heat.glow}` }}
        />
      )}

      {/* Boss break banner — the free-hit window announces itself loudly */}
      <AnimatePresence>
        {bossBreakLabel && (
          <motion.div
            className="pointer-events-none absolute inset-x-0 top-1/3 z-[58] flex justify-center"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
          >
            <span className="rounded-lg border-2 border-destructive bg-destructive/85 px-5 py-2 text-lg font-black uppercase tracking-widest text-destructive-foreground shadow-lg">
              {bossBreakLabel}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BOSS PHASE — the arena itself turns against the child. Phase 2 drains
          the palette; phase 3 adds a pulsing danger vignette. */}
      {bossPhase >= 2 && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-[54]"
          initial={{ opacity: 0 }}
          animate={{ opacity: bossPhase >= 3 ? [0.35, 0.6, 0.35] : 0.3 }}
          transition={bossPhase >= 3 ? { repeat: Infinity, duration: 1.1 } : { duration: 0.8 }}
          style={{
            boxShadow: `inset 0 0 ${bossPhase >= 3 ? 180 : 110}px hsl(var(--destructive) / 0.75)`,
            background:
              bossPhase >= 3
                ? 'radial-gradient(circle at 50% 45%, transparent 45%, hsl(var(--destructive) / 0.28) 100%)'
                : undefined,
          }}
        />
      )}

      {/* Boss phase banner — the transformation announces itself */}
      <AnimatePresence>
        {bossPhaseLabel && (
          <motion.div
            className="pointer-events-none absolute inset-x-0 top-1/4 z-[59] flex justify-center"
            initial={{ opacity: 0, scale: 0.5, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.6 }}
            transition={{ type: 'spring', stiffness: 260, damping: 16 }}
          >
            <span className="rounded-xl border-2 border-primary bg-background/90 px-6 py-3 text-xl font-black uppercase tracking-widest text-primary shadow-xl">
              {bossPhaseLabel}
            </span>
          </motion.div>
        )}
      </AnimatePresence>


      {/* Enemy telegraph — the arena reddens while a blow is being wound up. */}
      <AnimatePresence>
        {enemyTelegraph && (
          <motion.div
            className="pointer-events-none absolute inset-0 z-[54]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.15, 0.45, 0.15] }}
            exit={{ opacity: 0 }}
            transition={{ repeat: Infinity, duration: 0.55 }}
            style={{ boxShadow: 'inset 0 0 120px hsl(var(--destructive))' }}
          />
        )}
      </AnimatePresence>

      {/* Block prompt — training wheels until the child has landed a few blocks. */}
      <AnimatePresence>
        {enemyTelegraph && blockTraining && (
          <motion.div
            className="pointer-events-none absolute inset-x-0 top-[22%] z-[58] flex justify-center px-4"
            initial={{ opacity: 0, y: -12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: [1, 1.06, 1] }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ scale: { repeat: Infinity, duration: 0.45 } }}
          >
            <span className="rounded-xl border-2 border-destructive bg-destructive/90 px-6 py-3 text-center text-xl font-black uppercase tracking-wider text-destructive-foreground shadow-2xl md:text-2xl">
              Read fast to block!
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ultimate ready callout — one per battle. */}
      <AnimatePresence>
        {showUltReadyBanner && (
          <motion.div
            className="pointer-events-none absolute inset-x-0 top-[34%] z-[58] flex justify-center px-4"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
          >
            <span className="rounded-xl border-2 border-primary bg-primary/90 px-6 py-3 text-center text-xl font-black uppercase tracking-wider text-primary-foreground shadow-2xl md:text-2xl">
              Ultimate ready — tap it!
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* First-battle combat tour. */}
      <RPGCombatCoachMarks open={combatCoachOpen} onClose={() => setCombatCoachOpen(false)} />



      {/* Block spark — the payoff for reading inside the wind-up. */}
      <AnimatePresence>
        {showBlockSpark && (
          <motion.div
            className="pointer-events-none absolute inset-x-0 top-1/2 z-[59] flex justify-center"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.3 }}
          >
            <span className="rounded-lg border-2 border-primary bg-primary/85 px-5 py-2 text-lg font-black uppercase tracking-widest text-primary-foreground shadow-lg">
              Blocked!
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating damage numbers — crits get their own visual language. */}
      <div className="pointer-events-none absolute inset-0 z-[57]">
        <AnimatePresence>
          {floatingDamages.map((fd) => (
            <motion.div
              key={fd.id}
              className="absolute"
              style={{ left: `${fd.x}%`, top: `${fd.y}%` }}
              initial={{ opacity: 0, scale: fd.isCritical ? 0.4 : 0.8, y: 0, rotate: fd.isCritical ? -14 : 0 }}
              animate={
                fd.isCritical
                  ? { opacity: [0, 1, 1, 0], scale: [0.4, 1.5, 1.2, 1.1], y: [0, -18, -26, -40], rotate: -14 }
                  : { opacity: [0, 1, 0], scale: 1, y: [0, -30, -55] }
              }
              exit={{ opacity: 0 }}
              transition={{ duration: fd.isCritical ? 1 : 0.8, ease: 'easeOut' }}
            >
              {fd.isCritical && (
                <>
                  {/* Radial impact lines burst out of the contact point. */}
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                    <motion.span
                      key={deg}
                      className="absolute left-1/2 top-1/2 h-[2px] w-10 origin-left bg-accent"
                      style={{ transform: `rotate(${deg}deg)` }}
                      initial={{ scaleX: 0, opacity: 0.9 }}
                      animate={{ scaleX: [0, 1, 0.2], opacity: [0.9, 0.7, 0] }}
                      transition={{ duration: 0.42, ease: 'easeOut' }}
                    />
                  ))}
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-black uppercase tracking-widest text-accent">
                    Critical
                  </span>
                </>
              )}
              <span
                className={
                  fd.isCritical
                    ? 'text-5xl font-black text-accent'
                    : fd.isPlayer
                      ? 'text-2xl font-black text-destructive'
                      : 'text-2xl font-black text-foreground'
                }
                style={{ textShadow: '3px 3px 0 rgba(0,0,0,0.85), -1px -1px 0 rgba(0,0,0,0.85)' }}
              >
                -{fd.damage}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Battle Background */}

      <RPGBattleBackground enemyType={currentEnemyType} worldNumber={worldNumber} />


      {/* Enemy Transition Overlay */}
      <RPGEnemyTransition
        isActive={phase === 'enemy_transition'}
        defeatedEnemy={defeatedEnemy}
        nextEnemy={currentEnemyIndex < enemyQueue.length - 1 ? (() => { const t = getStoredTheme(); const ne = enemyQueue[currentEnemyIndex + 1]; return t === 'agent' ? (ne === 'boss' || ne === 'final_boss' ? getAgentBossForWorld(worldNumber) : getAgentEnemy(ne)) : getEnemyForBattle(ne); })() : null}
        onTransitionComplete={handleTransitionComplete}
        theme={getStoredTheme() || 'classic'}
      />

      {/* Spell Effects Overlay */}
      {activeSpell === 'data_burst' ? (
        <RPGDataBurstEffect
          isActive={showSpellEffect}
          onComplete={handleSpellComplete}
        />
      ) : (
        <RPGSpellEffects
          spellType={activeSpell}
          isActive={showSpellEffect}
          onComplete={handleSpellComplete}
        />
      )}
      
      {/* Coin Drop Animation */}
      {showCoinDrop && (
        <RPGCoinDrop
          goldAmount={pendingGold}
          xpAmount={pendingXp}
          onCollectionComplete={handleCoinCollectionComplete}
        />
      )}
      
      {/* Gold/XP Display */}
      <div className="absolute top-20 left-4 z-30 flex flex-col gap-2">
        <div className="flex items-center gap-2 bg-amber-900/80 px-3 py-1.5 rounded-lg border border-amber-500">
          <Coins className="h-4 w-4 text-amber-300" />
          <span className="text-amber-300 text-sm font-bold">{goldEarned}</span>
        </div>
        <div className="flex items-center gap-2 bg-blue-900/80 px-3 py-1.5 rounded-lg border border-blue-500">
          <Star className="h-4 w-4 text-blue-300" />
          <span className="text-blue-300 text-sm font-bold">{xpEarned} XP</span>
        </div>
      </div>

      {/* Word Barrage Overlay */}
      <AnimatePresence>
        {phase === 'barrage' && (
          <RPGWordBarrage
            words={barrageWords}
            onComplete={handleBarrageComplete}
            onWordHit={handleBarrageWordHit}
          />
        )}
        {phase === 'fireball_barrage' && (
          <RPGFireballBarrage
            words={barrageWords}
            onComplete={handleBarrageComplete}
            onWordHit={handleBarrageWordHit}
          />
        )}
        {phase === 'asteroid_barrage' && (
          <RPGAsteroidBarrage
            words={barrageWords}
            onComplete={handleBarrageComplete}
            onWordHit={handleBarrageWordHit}
          />
        )}
        {phase === 'beast_swarm' && (
          <RPGBeastSwarm
            words={barrageWords}
            onComplete={handleBarrageComplete}
            onWordHit={handleBarrageWordHit}
          />
        )}
        {phase === 'ice_crystal_barrage' && (
          <RPGIceCrystalBarrage
            words={barrageWords}
            onComplete={handleBarrageComplete}
            onWordHit={handleBarrageWordHit}
          />
        )}
        {phase === 'ghostly_whispers' && (
          <RPGGhostlyWhispers
            words={barrageWords}
            onComplete={handleBarrageComplete}
            onWordHit={handleBarrageWordHit}
          />
        )}
        {phase === 'rolling_boulders' && (
          <RPGRollingBoulders
            words={barrageWords}
            onComplete={handleBarrageComplete}
            onWordHit={handleBarrageWordHit}
          />
        )}
        {/* NEW MINI-GAMES */}
        {phase === 'word_shield' && (
          <RPGWordShield
            words={barrageWords}
            onComplete={handleWordShieldComplete}
          />
        )}
        {phase === 'spell_combo' && (
          <RPGSpellCombo
            words={barrageWords}
            onComplete={handleSpellComboComplete}
          />
        )}
        {/* REPLACED: Word Blitz was causing crashes - now using Word Shield */}
        {phase === 'dodge_words' && (
          <RPGWordShield
            words={barrageWords}
            onComplete={(shieldStrength, damage) => {
              // Similar handling to word shield
              const reducedDamage = Math.floor(20 * (1 - shieldStrength / 100));
              if (reducedDamage > 0) {
                takePlayerDamage(reducedDamage);
              }
              if (shieldStrength > 50) {
                const newHp = Math.max(0, enemyHpRef.current - damage);
                enemyHpRef.current = newHp; // Sync ref FIRST for returnToReading
                setEnemyHp(newHp);
                setTotalDamage(prev => prev + damage);
              }
              // FIX: Track both correctWords AND wordsRead to prevent accuracy inflation
              const wordsCorrect = Math.round((shieldStrength / 100) * barrageWords.length);
              setCorrectWords(prev => prev + wordsCorrect);
              setWordsRead(prev => prev + barrageWords.length);
              setBatchStartIndex(prev => prev + barrageWords.length);
              returnToReading();
            }}
          />
        )}
        {phase === 'rhyme_chain' && (
          <RPGWordCannon
            words={barrageWords}
            onComplete={handleRhymeChainComplete}
            onDamage={handleMiniGameDamage}
          />
        )}
        {phase === 'speed_typist' && (
          <RPGSpeedTypist
            words={barrageWords}
            onComplete={handleSpeedTypistComplete}
            onDamage={handleMiniGameDamage}
          />
        )}
        {phase === 'tug_of_war' && (
          <RPGTugOfWar
            words={barrageWords}
            heroName={playerCharacter.name}
            enemyName={enemy.name}
            gradeMode={gradeMode}
            onComplete={handleTugOfWarComplete}
            onExit={onBack}
          />
        )}
        {phase === 'goblin_horde' && (
          <RPGGoblinHorde
            words={barrageWords}
            enemyName={enemy.name}
            onComplete={handleGoblinHordeComplete}
          />
        )}
        {phase === 'balloon_battle' && battleMode === 'balloon' && (
          <RPGBalloonBattle
            words={barrageWords}
            heroName={playerCharacter.name}
            enemyName={enemy.name}
            studentId={studentId}
            storyTitle={story.title}
            gradeMode={gradeMode}
            onComplete={handleBalloonBattleComplete}
          />
        )}
        {phase === 'fireball_defense' && (
          <RPGFireballDefense
            words={barrageWords}
            onComplete={handleFireballDefenseComplete}
          />
        )}
        {/* Quick Block for random enemy attacks */}
        {phase === 'quick_block' && (
          <RPGQuickBlock
            words={quickBlockWords}
            onComplete={handleQuickBlockComplete}
          />
        )}
        {/* NEW 6 MINI-GAMES */}
        {phase === 'word_echo' && (
          <RPGWordEcho
            words={barrageWords}
            onComplete={(completed, failed) => {
              const newHp = Math.max(0, enemyHpRef.current - completed * 12);
              enemyHpRef.current = newHp;
              setCorrectWords(prev => prev + completed);
              setWordsRead(prev => prev + completed + failed);
              setTotalDamage(prev => prev + completed * 12);
              setEnemyHp(newHp);
              setBatchStartIndex(prev => prev + barrageWords.length);
              returnToReading();
            }}
            onWordHit={(damage) => takePlayerDamage(damage)}
          />
        )}
        {phase === 'wind_chase' && (
          <RPGWindChase
            words={barrageWords}
            onComplete={(caught, missed) => {
              const newHp = Math.max(0, enemyHpRef.current - caught * 10);
              enemyHpRef.current = newHp;
              setCorrectWords(prev => prev + caught);
              setWordsRead(prev => prev + caught + missed);
              setTotalDamage(prev => prev + caught * 10);
              setEnemyHp(newHp);
              setBatchStartIndex(prev => prev + barrageWords.length);
              returnToReading();
            }}
            onWordHit={(damage) => takePlayerDamage(damage)}
          />
        )}
        {phase === 'ink_splash' && (
          <RPGInkSplash
            words={barrageWords}
            onComplete={(revealed, failed) => {
              const newHp = Math.max(0, enemyHpRef.current - revealed * 15);
              enemyHpRef.current = newHp;
              setCorrectWords(prev => prev + revealed);
              setWordsRead(prev => prev + revealed + failed);
              setTotalDamage(prev => prev + revealed * 15);
              setEnemyHp(newHp);
              setBatchStartIndex(prev => prev + barrageWords.length);
              returnToReading();
            }}
            onWordHit={(damage) => takePlayerDamage(damage)}
          />
        )}
        {phase === 'crystal_prison' && (
          <RPGCrystalPrison
            words={barrageWords}
            onComplete={(freed, frozen) => {
              const newHp = Math.max(0, enemyHpRef.current - freed * 14);
              enemyHpRef.current = newHp;
              setCorrectWords(prev => prev + freed);
              setWordsRead(prev => prev + freed + frozen);
              setTotalDamage(prev => prev + freed * 14);
              setEnemyHp(newHp);
              setBatchStartIndex(prev => prev + barrageWords.length);
              returnToReading();
            }}
            onWordHit={(damage) => takePlayerDamage(damage)}
          />
        )}
        {/* phase === 'lightning_storm' retired — defensive trigger remap routes to 'word_shield' */}
        {phase === 'void_pull' && (
          <RPGVoidPull
            words={barrageWords}
            onComplete={(saved, consumed) => {
              const newHp = Math.max(0, enemyHpRef.current - saved * 16);
              enemyHpRef.current = newHp;
              setCorrectWords(prev => prev + saved);
              setWordsRead(prev => prev + saved + consumed);
              setTotalDamage(prev => prev + saved * 16);
              setEnemyHp(newHp);
              setBatchStartIndex(prev => prev + barrageWords.length);
              returnToReading();
            }}
            onWordHit={(damage) => takePlayerDamage(damage)}
          />
        )}
        {/* GROG'S SIGNATURE: Ground Ripple - word mountains roll toward heroes */}
        {phase === 'ground_ripple' && (
          <RPGGroundRipple
            words={barrageWords}
            onComplete={handleGroundRippleComplete}
            onWordHit={handleMiniGameDamage}
          />
        )}
        {/* CRYSTAL SPIDER'S SIGNATURE: Web Trap - speak words to free them */}
        {phase === 'web_trap' && (
          <RPGWebTrap
            words={barrageWords}
            onComplete={handleWebTrapComplete}
            onDamage={handleMiniGameDamage}
          />
        )}
        {phase === 'word_ninja' && (
          <RPGWordNinja
            words={barrageWords}
            onComplete={(completed, failed) => {
              const bonusDamage = completed * 3;
              const playerDamage = failed * 3;
              if (bonusDamage > 0) {
                setEnemyHp(prev => Math.max(0, prev - bonusDamage));
                setTotalDamage(prev => prev + bonusDamage);
              }
              if (playerDamage > 0) handleMiniGameDamage(playerDamage);
              returnToReading();
            }}
            onDamage={handleMiniGameDamage}
          />
        )}
        {/* LITERACY FEATURES */}
        {phase === 'vocab_shield' && vocabShieldData && (
          <RPGVocabShield
            vocabWord={vocabShieldData}
            enemyName={enemy.name}
            onComplete={handleVocabShieldComplete}
          />
        )}
        {phase === 'context_clue' && contextClueData && (
          <RPGContextClue
            clue={contextClueData}
            enemyName={enemy.name}
            onComplete={handleContextClueComplete}
          />
        )}
        {phase === 'boss_gate' && (
          <ComprehensionQuiz
            isOpen={true}
            storyTitle={story.title}
            storyText={story.passage_text || ''}
            variant="boss_gate"
            enemyName={enemy.name}
            onComplete={handleBossGateComplete}
            onSkip={() => {
              setBossGateTriggered(false);
              returnToReading();
            }}
          />
        )}
      </AnimatePresence>

      {/* Power Word Loot Drop */}
      <RPGWordPowerUp powerWord={activePowerWord} />

      {/* Enemy Ability Message */}
      <AnimatePresence>
        {enemyAbilityMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-1/3 left-1/2 -translate-x-1/2 z-40"
          >
            <div className="bg-red-900/90 border-2 border-red-500 px-6 py-3 rounded-lg
              shadow-[0_0_30px_rgba(239,68,68,0.5)]">
              <span className="text-white font-bold text-lg">{enemyAbilityMessage}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Status Effects Display */}
      <AnimatePresence>
        {(isPoisoned || isDebuffed) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-24 left-4 z-30 flex flex-col gap-2"
          >
            {isPoisoned && (
              <div className="flex items-center gap-2 bg-green-900/80 px-3 py-1.5 rounded-lg border border-green-500">
                <span className="text-lg">☠️</span>
                <span className="text-green-300 text-sm font-medium">Poisoned</span>
              </div>
            )}
            {isDebuffed && (
              <div className="flex items-center gap-2 bg-purple-900/80 px-3 py-1.5 rounded-lg border border-purple-500">
                <AlertTriangle className="h-4 w-4 text-purple-300" />
                <span className="text-purple-300 text-sm font-medium">Weakened ({debuffTurns})</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Battle Layout */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Top Bar */}
        <div className="flex items-center justify-between p-3 bg-black/40 backdrop-blur-sm border-b border-white/10">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onBack}
            className="text-white/70 hover:text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retreat
          </Button>
          <div className="flex items-center gap-4 text-white/80">
            <span className="text-sm font-medium truncate max-w-[200px]">{story.title}</span>
            {streak > 0 && (
              <div className="flex flex-col items-center gap-1">
                <motion.div
                  className="flex items-center gap-1"
                  animate={{ scale: heat.tier > 0 ? [1, 1.14, 1] : [1, 1.06, 1] }}
                  transition={{ repeat: Infinity, duration: heat.tier > 1 ? 0.34 : 0.5 }}
                  style={{ color: heat.tier > 0 ? heat.glow : undefined, textShadow: heat.tier > 1 ? `0 0 12px ${heat.glow}` : undefined }}
                >
                  <Flame className="h-4 w-4" />
                  <span className="font-bold">x{streak}</span>
                  {heat.label && (
                    <span className="hidden sm:inline text-[10px] font-black tracking-widest uppercase ml-1">
                      {heat.label}
                    </span>
                  )}
                </motion.div>
                {/* Streak decay meter — the streak is visibly at risk. */}
                <div ref={decayBarRef} className="h-1 w-20 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full transition-[background-color] duration-300"
                    style={{
                      width: 'var(--streak-decay, 100%)',
                      backgroundColor: heat.tier > 0 ? heat.glow : 'hsl(var(--primary))',
                    }}
                  />
                </div>
              </div>
            )}

            {/* Extra Effects Toggle — accessibility/photosensitivity switch. */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                const next = nextPresentationMode(presentationMode);
                setPresentationMode(next);
                setPresentationModeState(next);
                cameraReset();
              }}
              aria-pressed={effectsEnabled}
              aria-label={`Effects: ${presentationMode}. Switch to ${nextPresentationMode(presentationMode)}`}
              title={`Effects: ${presentationMode}. Switch to ${nextPresentationMode(presentationMode)}`}
              className="text-white/70 hover:text-white hover:bg-white/10 p-2"
            >
              {effectsEnabled ? (
                <Sparkles className="h-4 w-4" />
              ) : (
                <SparklesIconOff className="h-4 w-4" />
              )}
            </Button>

            {/* Sound Toggle */}

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="text-white/70 hover:text-white hover:bg-white/10 p-2"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Battle Arena - Center Section */}
        <div className="flex-1 flex items-center justify-center px-4 py-2">
          <div className="w-full max-w-5xl flex items-end justify-between gap-2 md:gap-8">
            {/* Enemy (Left Side) */}
            <motion.div
              className="flex-1 flex justify-center items-end"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <motion.div
                key={verbTransform?.id ?? 'rpg-enemy-base'}
                className="relative"
                style={{ transformOrigin: 'center center' }}
                animate={verbTransform?.descriptor.kind === 'transform' ? verbTransform.descriptor.animate : undefined}
              >
                <RPGCharacter
                  character={enemy}
                  currentHp={enemyHp}
                  isEnemy
                  isAttacking={enemyAttacking}
                  isTakingDamage={enemyTakingDamage}
                  damageNumber={damageAmount}
                  showDamage={showDamageNumber}
                  usePremiumSprites={true}
                />
                <VerbAnimationLayer
                  calm={presentationMode !== 'full'}
                  descriptor={presentationMode === 'full' && verbEmoji?.descriptor.kind === 'emoji' ? verbEmoji.descriptor : null}
                  id={verbEmoji?.id ?? null}
                  anchor={{ x: 60, y: 75 }}
                />
              </motion.div>
            </motion.div>

            {/* VS Indicator */}
            <motion.div
              className="text-2xl md:text-4xl font-black text-white/30 shrink-0"
              animate={{ 
                scale: phase === 'reading' ? [1, 1.1, 1] : 1,
                opacity: phase === 'reading' ? [0.3, 0.5, 0.3] : 0.3,
              }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              ⚔
            </motion.div>

            {/* Heroes (Right Side) */}
            <motion.div
              className="flex-1 flex justify-center items-end gap-2 md:gap-4"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {/* Main player character - with health bar */}
              <RPGCharacter
                character={playerCharacter}
                currentHp={playerHp}
                isAttacking={heroAttacking}
                isTakingDamage={heroTakingDamage}
                isDefending={currentCommand === 'defend'}
                currentStreak={streak}
                usePremiumSprites={true}
                showHealthBar={true}
                skinVariant={playerInventory.getEquippedSkin(selectedCharacter || 'valor') || undefined}
              />
              {/* Companion - NO health bar; also picks up its own equipped skin */}
              {companionCharacter && (
                <RPGCharacter
                  character={companion}
                  currentHp={companion.maxHp}
                  usePremiumSprites={true}
                  showHealthBar={false}
                  skinVariant={playerInventory.getEquippedSkin(companionCharacter) || undefined}
                />
              )}
              {/* Pet battle companion */}
              {equippedPet && equippedPetData && (
                <PetBattleCompanion
                  pet={equippedPetData}
                  petName={equippedPet.pet_name}
                  level={equippedPet.level}
                  charge={petCharge}
                  maxCharge={equippedPetData.attack.chargeWords}
                  attacking={petAttacking}
                />
              )}
            </motion.div>
          </div>
        </div>

        {/* Bottom UI Section */}
        <div className="bg-black/50 backdrop-blur-sm border-t border-white/10 overflow-y-auto max-h-[60vh] md:max-h-none">
          <div className="max-w-5xl mx-auto p-2 md:p-4">
            <AnimatePresence mode="wait">
              {/* Intro Dialogue */}
              {phase === 'intro' && (
                <motion.div
                  key="intro"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="w-full"
                >
                  <RPGDialogueBox
                    speakerName={
                      currentSpeaker === 'hero' ? playerCharacter.name :
                      currentSpeaker === 'wizard' ? companion.name :
                      enemy.name
                    }
                    speakerColor={
                      currentSpeaker === 'hero' ? playerCharacter.color :
                      currentSpeaker === 'wizard' ? companion.color :
                      enemy.color
                    }
                    dialogue={getCurrentDialogue()}
                    onComplete={handleDialogueComplete}
                  />
                </motion.div>
              )}

              {/* Reading Phase */}
              {phase === 'reading' && (
                <motion.div
                  key="reading"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-1 md:grid-cols-[200px_1fr_200px] gap-2 md:gap-4"
                >
                  {/* Command Menu - compact row on mobile, full panel on desktop */}
                  <div className="order-2 md:order-none space-y-2">
                    {/* ULTIMATE METER — earned by reading, spent on spectacle */}
                    <motion.button
                      type="button"
                      onClick={fireUltimate}
                      disabled={!ultReady || ultFiring}
                      aria-label={ultReady ? 'Unleash ultimate attack' : `Ultimate charging: ${ultCharge} percent`}
                      className="w-full rounded-lg border-2 px-3 py-2 text-left transition-colors disabled:cursor-default"
                      style={{
                        borderColor: ultReady ? 'hsl(var(--primary))' : 'hsl(var(--border))',
                        background: ultReady ? 'hsl(var(--primary) / 0.18)' : 'hsl(var(--muted) / 0.35)',
                      }}
                      animate={ultReady ? { scale: [1, 1.03, 1] } : { scale: 1 }}
                      transition={{ repeat: ultReady ? Infinity : 0, duration: 0.7 }}
                    >
                      <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-widest text-foreground">
                        <span className="flex items-center gap-1">
                          <Zap className="h-3 w-3" />
                          {ultReady ? 'Ultimate Ready!' : 'Ultimate'}
                        </span>
                        <span className="tabular-nums">{ultCharge}%</span>
                      </div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-background/60">
                        <motion.div
                          className="h-full rounded-full bg-primary"
                          animate={{ width: `${ultCharge}%` }}
                          transition={{ duration: 0.25 }}
                        />
                      </div>
                    </motion.button>

                    <RPGCommandMenu
                      onSelectCommand={handleCommand}
                      onCastSpell={handleCastSpell}
                      onUseItem={handleUseItem}
                      isPlayerTurn={isPlayerTurn}
                      currentCommand={currentCommand}
                      disabled={currentWordResult !== null}
                      currentMp={wizardMp}
                      inventory={inventory}
                      selectedCharacter={selectedCharacter}
                      extraSpells={purchasedPowerSpells}
                    />
                  </div>


                   {/* Center: Voice Reading - Fixed height to prevent layout shifts */}
                    <div className="relative min-h-[120px] md:min-h-[200px] space-y-4 overflow-hidden order-1 md:order-none">
                    {presentationMode === 'classroom' && verbEmoji?.descriptor.kind === 'emoji' && <p className="text-center text-sm text-primary-foreground" role="status">{triggerVerb?.word} <span aria-hidden>{verbEmoji.descriptor.emoji}</span></p>}
                    {currentCommand === 'read' && currentWordBatch.length > 0 && (
                      <>
                        {/* Elara charge indicator */}
                        {(selectedCharacter === 'elara' || selectedCharacter === 'cipher') && elaraChargeCount > 0 && elaraChargeCount < 5 && (
                          <motion.div 
                            className="bg-gradient-to-r from-purple-900/90 to-indigo-900/90 border-2 border-purple-400 rounded-lg px-4 py-2 mb-2"
                            animate={{ scale: [1, 1.02, 1] }}
                            transition={{ repeat: Infinity, duration: 0.5 }}
                          >
                            <div className="flex items-center justify-center gap-3">
                              <span className="text-purple-300 font-bold">⚡ CHARGING</span>
                              <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map(i => (
                                  <div 
                                    key={i}
                                    className={`w-6 h-6 rounded-full border-2 ${
                                      i <= elaraChargeCount 
                                        ? 'bg-purple-400 border-purple-300 shadow-[0_0_8px_rgba(192,132,252,0.8)]' 
                                        : 'bg-slate-700 border-slate-500'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-purple-200 text-sm">({elaraChargeCount}/5)</span>
                            </div>
                          </motion.div>
                        )}
                        <RPGWordReader
                          words={currentWordBatch}
                          onResult={handleWordResult}
                          onRetrySuccess={handleRetrySuccess}
                          onMiss={handleMiss}
                          disabled={!isPlayerTurn || phase !== 'reading'}
                          streak={streak}
                          batchSize={5}
                          enableEchoRetry={selectedCharacter !== 'elara' && selectedCharacter !== 'cipher'}
                          mode={selectedCharacter === 'elara' || selectedCharacter === 'cipher' ? 'fast' : 'normal'}
                        />
                        
                        {/* Speed & Accuracy Bonus HUD — patent-visible mechanics */}
                        <AnimatePresence>
                          {speedBonusFlash && (
                            <motion.div
                              initial={{ opacity: 0, y: 10, scale: 0.8 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -10, scale: 0.8 }}
                              className={`flex items-center justify-center gap-2 py-1 px-3 rounded-lg text-sm font-bold ${
                                speedBonusFlash.tier === 'fast'
                                  ? 'bg-yellow-500/30 text-yellow-300 border border-yellow-500/50'
                                  : speedBonusFlash.tier === 'normal'
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                  : 'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                              }`}
                            >
                              {speedBonusFlash.tier === 'fast' && <span>⚡ SPEED BONUS!</span>}
                              {speedBonusFlash.tier === 'normal' && <span>✓ Good pace</span>}
                              {speedBonusFlash.tier === 'slow' && <span>🐌 Too slow</span>}
                              <span className="text-xs opacity-75">
                                {(speedBonusFlash.timeMs / 1000).toFixed(1)}s
                              </span>
                            </motion.div>
                          )}
                        </AnimatePresence>
                        
                        {/* Accuracy tier indicator */}
                        {accuracyTier.percent > 0 && wordsRead >= 3 && (
                          <div className="flex items-center justify-center gap-2 text-xs">
                            <span className={`px-2 py-0.5 rounded ${
                              accuracyTier.multiplier >= 1.2
                                ? 'bg-yellow-500/20 text-yellow-300'
                                : accuracyTier.multiplier >= 1.1
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : 'bg-slate-500/20 text-slate-400'
                            }`}>
                              {accuracyTier.multiplier >= 1.2 ? '🎯 ' : accuracyTier.multiplier >= 1.1 ? '✨ ' : ''}
                              Accuracy: {accuracyTier.percent}%
                              {accuracyTier.multiplier > 1.0 && ` (×${accuracyTier.multiplier.toFixed(1)})`}
                            </span>
                          </div>
                        )}
                      </>
                    )}
                    
                    {/* All words read message */}
                    {currentCommand === 'read' && allWordsRead && currentWordResult === null && (
                      <div className="bg-gradient-to-r from-amber-900/80 to-yellow-900/80 border-2 border-amber-500 rounded-xl p-6 text-center">
                        <div className="text-2xl mb-2">📚✨</div>
                        <p className="text-lg font-bold text-amber-300">All words read!</p>
                        <p className="text-sm text-amber-200/80 mt-1">Keep attacking with spells or items!</p>
                      </div>
                    )}

                  </div>

                  {/* Party Stats - compact on mobile, full on desktop */}
                  <div className="order-3 md:order-none">
                    <RPGPartyStats
                      members={[
                        { 
                          name: playerCharacter.name, 
                          currentHp: playerHp, 
                          maxHp: maxHpWithBoost, 
                          isDefending: currentCommand === 'defend',
                          currentMp: (selectedCharacter === 'elara' || selectedCharacter === 'cipher') ? wizardMp : undefined,
                          maxMp: (selectedCharacter === 'elara' || selectedCharacter === 'cipher') ? (50 + (activeUpgrades.mp_boost || 0)) : undefined,
                        },
                      ]}
                      streak={streak}
                      longestStreak={longestStreak}
                      showCombo={currentWordResult === true}
                    />
                  </div>
                </motion.div>
              )}

              {/* Enemy Turn Phase */}
              {phase === 'enemy_turn' && (
                <motion.div
                  key="enemy_turn"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-8"
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 0.5 }}
                    className="text-2xl font-bold text-red-400"
                  >
                    {enemy.name}'s Turn!
                  </motion.div>
                </motion.div>
              )}

              {/* Victory Screen */}
              {phase === 'victory' && (() => {
                const isAgentVictory = getStoredTheme() === 'agent';
                return (
                <motion.div
                  key="victory"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 space-y-6"
                >
                  <motion.div
                    animate={{ rotate: [0, -10, 10, -10, 0], scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="flex justify-center gap-2"
                  >
                    {isAgentVictory
                      ? <span className="text-6xl">🎯</span>
                      : <Trophy className="h-16 w-16 text-yellow-400" />}
                  </motion.div>
                  <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500">
                    {isAgentVictory ? 'MISSION COMPLETE' : 'VICTORY!'}
                  </h2>
                  <p className="text-slate-300">
                    {isAgentVictory
                      ? <>Target <span className="text-red-400 font-bold">{enemy.name}</span> neutralized.</>
                      : <>You defeated <span className="text-red-400 font-bold">{enemy.name}</span>!</>}
                  </p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-xl mx-auto">
                    <div className="bg-slate-800/60 rounded-lg p-4 border border-slate-700">
                      <p className="text-3xl font-bold text-white">{correctWords}</p>
                      <p className="text-xs text-slate-400">Words Read</p>
                    </div>
                    <div className="bg-slate-800/60 rounded-lg p-4 border border-slate-700">
                      <p className="text-3xl font-bold text-orange-400">{longestStreak}</p>
                      <p className="text-xs text-slate-400">Best Streak</p>
                    </div>
                    <div className="bg-slate-800/60 rounded-lg p-4 border border-slate-700">
                      <p className="text-3xl font-bold text-red-400">{Math.min(totalDamage, enemy.maxHp)}</p>
                      <p className="text-xs text-slate-400">Damage</p>
                    </div>
                    <div className="bg-slate-800/60 rounded-lg p-4 border border-slate-700">
                      <p className="text-3xl font-bold text-yellow-400 flex items-center justify-center gap-1">
                        <Star className="h-5 w-5" />
                        {Math.floor(
                          (100 + correctWords * 5 + longestStreak * 10 + totalDamage * 0.5) *
                          (1 + ((activeUpgrades.xp_boost || 0) + petXpBonusPct) / 100)
                        )}
                      </p>
                      <p className="text-xs text-slate-400">XP Earned</p>
                    </div>
                  </div>

                  <Button 
                    onClick={() => handleBattleEnd(true)} 
                    size="lg"
                    className="bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 
                      text-black font-bold px-12 shadow-lg shadow-yellow-500/30"
                  >
                    Continue
                  </Button>
                </motion.div>
                );
              })()}

              {/* Defeat Screen */}
              {phase === 'defeat' && (() => {
                const isAgentDefeat = getStoredTheme() === 'agent';
                return (
                <motion.div
                  key="defeat"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-8 space-y-6"
                >
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    {isAgentDefeat
                      ? <span className="text-6xl block">⚠️</span>
                      : <Skull className="h-16 w-16 text-red-500 mx-auto" />}
                  </motion.div>
                  <h2 className="text-4xl font-black text-red-500">
                    {isAgentDefeat ? 'MISSION FAILED' : 'DEFEAT'}
                  </h2>
                  <p className="text-slate-300">
                    {isAgentDefeat
                      ? <>{enemy.name} compromised the operation...</>
                      : <>{enemy.name} was too powerful...</>}
                  </p>
                  <div className="flex justify-center gap-4">
                    <Button variant="outline" onClick={onBack} className="border-slate-600 text-slate-300">
                      {isAgentDefeat ? 'Return to HQ' : 'Return to Map'}
                    </Button>
                    <Button 
                      onClick={() => window.location.reload()}
                      className="bg-gradient-to-r from-red-500 to-rose-600"
                    >
                      {isAgentDefeat ? 'Retry Mission' : 'Try Again'}
                    </Button>
                  </div>
                </motion.div>
                );
              })()}
            </AnimatePresence>
          </div>
        </div>
      </div>
      <RPGHighlightCard
        open={highlightOpen}
        payload={highlightPayload}
        onClose={() => setHighlightOpen(false)}
      />
    </motion.div>
  );
};
