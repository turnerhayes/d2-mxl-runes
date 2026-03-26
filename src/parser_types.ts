export class ParseError extends Error {
}

export const CharacterClass = {
    Amazon: "Amazon",
    Assassin: "Assassin",
    Barbarian: "Barbarian",
    Druid: "Druid",
    Necromancer: "Necromancer",
    Sorceress: "Sorceress",
    Paladin: "Paladin",
} as const;

export type CharacterClass = typeof CharacterClass[keyof typeof CharacterClass];

export const AllCharacterClasses: CharacterClass[] = [
    CharacterClass.Amazon,
    CharacterClass.Assassin,
    CharacterClass.Barbarian,
    CharacterClass.Druid,
    CharacterClass.Necromancer,
    CharacterClass.Sorceress,
];

export const DamageElement = {
    Cold: "Cold",
    Lightning: "Lightning",
    Fire: "Fire",
    Poison: "Poison",
    Magic: "Magic",
    PhysicalMagic: "Physical/Magic",
} as const;

export type DamageElement = typeof DamageElement[keyof typeof DamageElement];
export type DamageElementWithoutPhysical = typeof DamageElement.Cold | typeof DamageElement.Lightning | typeof DamageElement.Fire | typeof DamageElement.Poison | typeof DamageElement.Magic;

export const Stat = {
    Strength: "Strength",
    Dexterity: "Dexterity",
    Vitality: "Vitality",
    Energy: "Energy",
} as const;

export type Stat = typeof Stat[keyof typeof Stat];

export const Attribute = {
    Life: "Life",
    Mana: "Mana",
    Stamina: "Stamina",
} as const;

export type Attribute = typeof Attribute[keyof typeof Attribute];

export const EffectType = {
    Plaintext: "Plaintext",
    SkillLevel: "SkillLevel",
    CastSpeed: "CastSpeed",
    AttackSpeed: "AttackSpeed",
    ChanceToCast: "ChanceToCast",
    EnhancedDamage: "EnhancedDamage",
    EnhancedDefense: "EnhancedDefense",
    FlatMaxDamage: "FlatMaxDamage",
    FlatDamage: "FlatDamage",
    FlatMagicDamageRange: "FlatMagicDamageRange",
    FlatDamageRange: "FlatDamageRange",
    FlatManaBonus: "FlatManaBonus",
    AttackRatingPerCharacterLevel: "AttackRatingPerCharacterLevel",
    MaxDamagePerCharacterLevel: "MaxDamagePerCharacterLevel",
    RegenerateLifePerCharacterLevel: "RegenerateLifePerCharacterLevel",
    WeaponPhysicalDamagePerCharacterLevel: "WeaponPhysicalDamagePerCharacterLevel",
    SpellDamagePerCharacterLevel: "SpellDamagePerCharacterLevel",
    CrushingBlowPerCharacterLevel: "CrushingBlowPerCharacterLevel",
    EnhancedDefensePerCharacterLevel: "EnhancedDefensePerCharacterLevel",
    LifePerCharacterLevel: "LifePerCharacterLevel",
    BonusBloodlustDamage: "BonusBloodlustDamage",
    BonusBloodlustElementalDamage: "BonusBloodlustElementalDamage",
    SlowTarget: "SlowTarget",
    SlowsAttacker: "SlowsAttacker",
    RegenerateMana: "RegenerateMana",
    ResistBonus: "ResistBonus",
    MaxResistBonus: "MaxResistBonus",
    PhysicalDamageReduction: "PhysicalDamageReduction",
    ElementalMagicDamageReduction: "ElementalMagicDamageReduction",
    ManaOnStriking: "ManaOnStriking",
    ManaWhenStruck: "ManaWhenStruck",
    ManaOnMeleeAttack: "ManaOnMeleeAttack",
    ReanimateChance: "ReanimateChance",
    BlockSpeedBonus: "BlockSpeedBonus",
    HitRecoveryBonus: "HitRecoveryBonus",
    ElementalDamageBonus: "ElementalDamageBonus",
    SpellDamageBonus: "SpellDamageBonus",
    ElementalPierceBonus: "ElementalPierceBonus",
    MaxLifeBonus: "MaxLifeBonus",
    MaxManaBonus: "MaxManaBonus",
    RequirementsBonus: "RequirementsBonus",
    AttackRatingBonus: "AttackRatingBonus",
    StatBonus: "StatBonus",
    GoldFindBonus: "GoldFindBonus",
    MagicFindBonus: "MagicFindBonus",
    LightRadiusBonus: "LightRadiusBonus",
    MovementSpeedBonus: "MovementSpeedBonus",
    ElementalAbsorbBonus: "ElementalAbsorbBonus",
    PoisonSkillDurationBonus: "PoisonSkillDurationBonus",
    SkillBonus: "SkillBonus",
    LifeAfterKill: "LifeAfterKill",
    LifeOnStriking: "LifeOnStriking",
    LifeOnMeleeAttack: "LifeOnMeleeAttack",
    ManaAfterKill: "ManaAfterKill",
    CrushingBlowChanceBonus: "CrushingBlowChanceBonus",
    DeadlyStrikeBonus: "DeadlyStrikeBonus",
    DamageToMana: "DamageToMana",
    PhysicalResist: "PhysicalResist",
    AttackerElementalDamage: "AttackerElementalDamage",
    LifeStealPerHit: "LifeStealPerHit",
    ManaStealPerHit: "ManaStealPerHit",
    IdolOfScosglenCooldownBonus: "IdolOfScosglenCooldownBonus",
    MarkOfTheWildBonusDamage: "MarkOfTheWildBonusDamage",
    MarkOfTheWildBonusElementalDamage: "MarkOfTheWildBonusElementalDamage",
    CombatSpeeds: "CombatSpeeds",
    MinionLifeBonus: "MinionLifeBonus",
    MinionDamageBonus: "MinionDamageBonus",
    MinionResistanceBonus: "MinionResistanceBonus",
    MinionAttackRatingBonus: "MinionAttackRatingBonus",
    MaxBlockChance: "MaxBlockChance",
    ExperienceBonus: "ExperienceBonus",
    StunAttack: "StunAttack",
    CannotBeFrozen: "CannotBeFrozen",
    SpellFocus: "SpellFocus",
    DefenseVsMissile: "DefenseVsMissile",
    MaxLifeAndManaBonus: "MaxLifeAndManaBonus",
    DefenseBonus: "DefenseBonus",
    LifeRegenPerSecond: "LifeRegenPerSecond",
    LifeWhenStruck: "LifeWhenStruck",
    PoisonLengthReduction: "PoisonLengthReduction",
    AttackerFlees: "AttackerFlees",
    AvoidDamage: "AvoidDamage",
    AllAttributesBonus: "AllAttributesBonus",
    VendorDiscount: "VendorDiscount",
    BaseBlockChance: "BaseBlockChance",
    WeaponPhysicalDamage: "WeaponPhysicalDamage",
    InnateElementalDamage: "InnateElementalDamage",
    SkillCharges: "SkillCharges",
    FlatElementalDamage: "FlatElementalDamage",
    ZeroTotalDefense: "ZeroTotalDefense",
    DamageToUndead: "DamageToUndead",
    IgnoreTargetDefense: "IgnoreTargetDefense",
    ReducedCooldown: "ReducedCooldown",
    HitCausesFlee: "HitCausesFlee",
    AdditionalStatBonus: "AdditionalStatBonus",
    HitBlindsTarget: "HitBlindsTarget",
    Special: "Special",
    MaxMinionsBonus: "MaxMinionsBonus",
    AttributeBonus: "AttributeBonus",
} as const;

export type EffectType = typeof EffectType[keyof typeof EffectType];

export const TriggerCondition = {
    OnKill: "on Kill",
    OnStriking: "on Striking",
    OnMeleeAttack: "on Melee Attack",
    OnDeathBlow: "on Death Blow",
    OnBlock: "on Block",
    WhenStruck: "when Struck",
} as const;

export type TriggerCondition = typeof TriggerCondition[keyof typeof TriggerCondition];

export type Range = [number, number];

export type RangeOfRanges = [number|Range, number|Range];

export const Unit = {
    Percentage: "Percentage",
    Flat: "Flat",
} as const;

export type Unit = typeof Unit[keyof typeof Unit];

export interface ItemType {
    type: string;
    exceptions?: string[];
}

export interface Effect<T extends EffectType> {
    type: T;
    characterClassLimit?: CharacterClass;
    originalText: string;
}

export interface RangeEffect<T extends EffectType> extends Effect<T> {
    range: Range;
}

export interface RangeOfRangesEffect<T extends EffectType> extends Effect<T> {
    range: RangeOfRanges;
}

export type ScalarOrRangeEffect<T extends EffectType> = Effect<T> & (
    {
        scalar: number;
        range?: never;
    } | {
        scalar?: never;
        range: Range;
    }
);

export type CharacterLevelEffect<T extends EffectType> = Effect<T> & {
    amountPerCharacterLevel: number|Range;
    unit: Unit;
};

export interface PlaintextEffect extends Effect<typeof EffectType.Plaintext> {
    effectText: string;
}

export type SkillLevelEffect = ScalarOrRangeEffect<typeof EffectType.SkillLevel> & {
    characterClass: CharacterClass|null;
};

export type CastSpeedEffect = ScalarOrRangeEffect<typeof EffectType.CastSpeed>;

export type AttackSpeedEffect = ScalarOrRangeEffect<typeof EffectType.AttackSpeed>;

export interface ChanceToCastEffect extends Effect<typeof EffectType.ChanceToCast> {
    chancePercent: number;
    skill: string;
    skillLevel: number;
    trigger: TriggerCondition;
}

export type EnhancedDamageEffect = ScalarOrRangeEffect<typeof EffectType.EnhancedDamage>;

export type EnhancedDefenseEffect = ScalarOrRangeEffect<typeof EffectType.EnhancedDefense>;

export type FlatMaxDamageEffect = ScalarOrRangeEffect<typeof EffectType.FlatMaxDamage>;

export type AttackRatingPerCharacterLevelEffect = CharacterLevelEffect<typeof EffectType.AttackRatingPerCharacterLevel>;

export type MaxDamagePerCharacterLevelEffect = CharacterLevelEffect<typeof EffectType.MaxDamagePerCharacterLevel>;

export type RegenerateLifePerCharacterLevelEffect = CharacterLevelEffect<typeof EffectType.RegenerateLifePerCharacterLevel>;

export type FlatManaBonusEffect = ScalarOrRangeEffect<typeof EffectType.FlatManaBonus>;

export type BonusBloodlustDamageEffect = ScalarOrRangeEffect<typeof EffectType.BonusBloodlustDamage>;

export type BonusBloodlustElementalDamageEffect = ScalarOrRangeEffect<typeof EffectType.BonusBloodlustElementalDamage>;

export type FlatDamageEffect = RangeOfRangesEffect<typeof EffectType.FlatDamage>;

export type FlatDamageRangeEffect = RangeOfRangesEffect<typeof EffectType.FlatDamageRange>;

export type FlatMagicDamageRangeEffect = RangeOfRangesEffect<typeof EffectType.FlatMagicDamageRange>;

export type SlowTargetEffect = ScalarOrRangeEffect<typeof EffectType.SlowTarget>;

export type SlowsAttackerEffect = ScalarOrRangeEffect<typeof EffectType.SlowsAttacker>;

export type RegenerateManaEffect = ScalarOrRangeEffect<typeof EffectType.RegenerateMana>;

export type ResistBonusEffect = ScalarOrRangeEffect<typeof EffectType.ResistBonus> & {
    element: DamageElement|null;
};

export type MaxResistBonusEffect = ScalarOrRangeEffect<typeof EffectType.MaxResistBonus> & {
    element: DamageElement|null;
};

export type PhysicalDamageReductionEffect = ScalarOrRangeEffect<typeof EffectType.PhysicalDamageReduction>;

export type ElementalMagicDamageReductionDamageReductionEffect = ScalarOrRangeEffect<typeof EffectType.ElementalMagicDamageReduction>;

export type ManaOnStrikingEffect = ScalarOrRangeEffect<typeof EffectType.ManaOnStriking>;

export type ManaWhenStruckEffect = ScalarOrRangeEffect<typeof EffectType.ManaWhenStruck>;

export type ManaOnMeleeAttackEffect = ScalarOrRangeEffect<typeof EffectType.ManaOnMeleeAttack>;

export type ReanimateChanceEffect = ScalarOrRangeEffect<typeof EffectType.ReanimateChance> & {
    monster: string|null;
};

export type BlockSpeedBonusEffect = ScalarOrRangeEffect<typeof EffectType.BlockSpeedBonus>;

export type HitRecoveryBonusEffect = ScalarOrRangeEffect<typeof EffectType.HitRecoveryBonus>;

export type ElementalDamageBonusEffect = RangeEffect<typeof EffectType.ElementalDamageBonus> & (
    {
        element: typeof DamageElement.Cold | typeof DamageElement.Fire | typeof DamageElement.Lightning | typeof DamageElement.Magic;
        durationSeconds?: never;
    } &
    {
        element: typeof DamageElement.Poison;
        durationSeconds: number;
    }
);

export type SpellDamageBonusEffect = ScalarOrRangeEffect<typeof EffectType.SpellDamageBonus> & {
    element: DamageElement|null;
};

export type ElementalPierceBonusEffect = ScalarOrRangeEffect<typeof EffectType.ElementalPierceBonus> & {
    element: DamageElement|null;
};

export type MaxLifeBonusEffect = ScalarOrRangeEffect<typeof EffectType.MaxLifeBonus>;

export type MaxManaBonusEffect = ScalarOrRangeEffect<typeof EffectType.MaxManaBonus>;

export type AttributeBonusEffect = ScalarOrRangeEffect<typeof EffectType.AttributeBonus> & {
    attribute: Attribute;
    unit: Unit;
};

export type RequirementsBonusEffect = ScalarOrRangeEffect<typeof EffectType.RequirementsBonus>;

export type AttackRatingBonusEffect = ScalarOrRangeEffect<typeof EffectType.AttackRatingBonus>;

export type StatBonusEffect = ScalarOrRangeEffect<typeof EffectType.StatBonus> & {
    stat: Stat;
    unit: Unit;
};

export type GoldFindBonusEffect = ScalarOrRangeEffect<typeof EffectType.GoldFindBonus>;

export type MagicFindBonusEffect = ScalarOrRangeEffect<typeof EffectType.MagicFindBonus>;

export type LightRadiusBonusEffect = ScalarOrRangeEffect<typeof EffectType.LightRadiusBonus>;

export type MovementSpeedBonusEffect = ScalarOrRangeEffect<typeof EffectType.MovementSpeedBonus>;

export type ElementalAbsorbBonusEffect = ScalarOrRangeEffect<typeof EffectType.ElementalAbsorbBonus> & {
    element: DamageElement;
    unit: Unit;
};

export type PoisonSkillDurationBonusEffect = ScalarOrRangeEffect<typeof EffectType.PoisonSkillDurationBonus>;

export type SkillBonusEffect = ScalarOrRangeEffect<typeof EffectType.SkillBonus> & {
    skill: string;
    classRestriction: CharacterClass|null
};

export type LifeAfterKillEffect = ScalarOrRangeEffect<typeof EffectType.LifeAfterKill>;

export type ManaAfterKillEffect = ScalarOrRangeEffect<typeof EffectType.ManaAfterKill>;

export type LifeOnStrikingEffect = ScalarOrRangeEffect<typeof EffectType.LifeOnStriking>;

export type LifeOnMeleeAttackEffect = ScalarOrRangeEffect<typeof EffectType.LifeOnMeleeAttack>;

export type CrushingBlowChanceBonusEffect = ScalarOrRangeEffect<typeof EffectType.CrushingBlowChanceBonus>;

export type DeadlyStrikeBonusEffect = ScalarOrRangeEffect<typeof EffectType.DeadlyStrikeBonus>;

export type DamageToManaEffect = ScalarOrRangeEffect<typeof EffectType.DamageToMana>;

export type PhysicalResistEffect = ScalarOrRangeEffect<typeof EffectType.PhysicalResist>;

export type AttackerElementalDamageEffect = ScalarOrRangeEffect<typeof EffectType.AttackerElementalDamage> & (
    {
        element: typeof DamageElement.Cold | typeof DamageElement.Fire | typeof DamageElement.Lightning | typeof DamageElement.Magic;
        duration?: never;
    } | {
        element: typeof DamageElement.Poison;
        duration: number;
    }
);

export type IdolOfScosglenCooldownBonusEffect = ScalarOrRangeEffect<typeof EffectType.IdolOfScosglenCooldownBonus>;

export type LifeStealPerHitEffect = ScalarOrRangeEffect<typeof EffectType.LifeStealPerHit>;

export type ManaStealPerHitEffect = ScalarOrRangeEffect<typeof EffectType.ManaStealPerHit>;

export type MarkOfTheWildBonusDamageEffect = ScalarOrRangeEffect<typeof EffectType.MarkOfTheWildBonusDamage>;

export type MarkOfTheWildBonusElementalDamageEffect = ScalarOrRangeEffect<typeof EffectType.MarkOfTheWildBonusElementalDamage>;

export type CombatSpeedsEffect = ScalarOrRangeEffect<typeof EffectType.CombatSpeeds>;

export type MaxBlockChanceEffect = ScalarOrRangeEffect<typeof EffectType.MaxBlockChance>;

export interface SpecialEffect extends Effect<typeof EffectType.Special> {
    text: string;
    subEffects?: Effect<typeof EffectType[keyof typeof EffectType]>[];
}

export type WeaponPhysicalDamagePerCharacterLevelEffect = CharacterLevelEffect<typeof EffectType.WeaponPhysicalDamagePerCharacterLevel>;

export type MinionLifeBonusEffect = ScalarOrRangeEffect<typeof EffectType.MinionLifeBonus>;

export type MinionDamageBonusEffect = ScalarOrRangeEffect<typeof EffectType.MinionDamageBonus>;

export type MinionResistanceBonusEffect = ScalarOrRangeEffect<typeof EffectType.MinionResistanceBonus>;

export type MinionAttackRatingBonusEffect = ScalarOrRangeEffect<typeof EffectType.MinionAttackRatingBonus>;

export type MaxMinionsBonusEffect = ScalarOrRangeEffect<typeof EffectType.MaxMinionsBonus>;

export type ExperienceBonusEffect = ScalarOrRangeEffect<typeof EffectType.ExperienceBonus>;

export type SpellFocusEffect = ScalarOrRangeEffect<typeof EffectType.SpellFocus> & {
    unit: Unit;
};

export type StunAttackEffect = Effect<typeof EffectType.StunAttack>;

export type CannotBeFrozenEffect = Effect<typeof EffectType.CannotBeFrozen>;

export type ZeroTotalDefenseEffect = Effect<typeof EffectType.ZeroTotalDefense>;

export type IgnoreTargetDefenseEffect = Effect<typeof EffectType.IgnoreTargetDefense>;

export type DefenseVsMissileEffect = ScalarOrRangeEffect<typeof EffectType.DefenseVsMissile>;

export type MaxLifeAndManaBonusEffect = ScalarOrRangeEffect<typeof EffectType.MaxLifeAndManaBonus>;

export type SpellDamagePerCharacterLevelEffect = CharacterLevelEffect<typeof EffectType.SpellDamagePerCharacterLevel> & {
    element: DamageElement|null;
};

export type CrushingBlowPerCharacterLevelEffect = CharacterLevelEffect<typeof EffectType.CrushingBlowPerCharacterLevel>;

export type EnhancedDefensePerCharacterLevelEffect = CharacterLevelEffect<typeof EffectType.EnhancedDefensePerCharacterLevel>;

export type LifePerCharacterLevelEffect = CharacterLevelEffect<typeof EffectType.LifePerCharacterLevel>;

export type DefenseBonusEffect = ScalarOrRangeEffect<typeof EffectType.DefenseBonus> & {
    unit: Unit;
};

export type LifeRegenPerSecondEffect = ScalarOrRangeEffect<typeof EffectType.LifeRegenPerSecond>;

export type LifeWhenStruckEffect = ScalarOrRangeEffect<typeof EffectType.LifeWhenStruck>;

export type PoisonLengthReductionEffect = ScalarOrRangeEffect<typeof EffectType.PoisonLengthReduction>;

export type AttackerFleesEffect = ScalarOrRangeEffect<typeof EffectType.AttackerFlees>;

export type AvoidDamageEffect = ScalarOrRangeEffect<typeof EffectType.AvoidDamage>;

export type AllAttributesBonusEffect = ScalarOrRangeEffect<typeof EffectType.AllAttributesBonus> & {
    unit: Unit;
};

export type VendorDiscountEffect = ScalarOrRangeEffect<typeof EffectType.VendorDiscount>;

export type BaseBlockChanceEffect = ScalarOrRangeEffect<typeof EffectType.BaseBlockChance>;

export type WeaponPhysicalDamageEffect = ScalarOrRangeEffect<typeof EffectType.WeaponPhysicalDamage>;

export type InnateElementalDamageEffect = ScalarOrRangeEffect<typeof EffectType.InnateElementalDamage>;

export type DamageToUndeadEffect = ScalarOrRangeEffect<typeof EffectType.DamageToUndead>;

export type HitCausesFleeEffect = ScalarOrRangeEffect<typeof EffectType.HitCausesFlee>;

export type AdditionalStatBonusEffect = ScalarOrRangeEffect<typeof EffectType.AdditionalStatBonus> & {
    stat: Stat;
    unit: Unit;
};

export type HitBlindsTargetEffect = ScalarOrRangeEffect<typeof EffectType.HitBlindsTarget>;

export type SkillChargesEffect = ScalarOrRangeEffect<typeof EffectType.SkillCharges> & {
    skill: string;
    numCharges: number;
};

export type ReducedCooldownEffect = ScalarOrRangeEffect<typeof EffectType.ReducedCooldown> & {
    skill: string;
    reductionSeconds: Range|number;
};

export type FlatElementalDamageEffect = ScalarOrRangeEffect<typeof EffectType.FlatElementalDamage> & {
    element: DamageElementWithoutPhysical;
};

export interface Runeword {
    name: string;
    flavorText?: string;
    runeword: string;
    itemLevel: number;
    runes: string[];
    itemTypes: ItemType[];
    classRestriction: CharacterClass|null;
    effects: Effect<EffectType>[];
    fullText: string;
}