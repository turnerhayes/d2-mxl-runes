import { parseToken, TokenPrefix, type SearchToken } from "./components/Search";
import { EffectType, type CharacterClass, type Runeword, type SkillBonusEffect } from "./parser_types";

export interface SearchRunewordsOptions {
    characterClass?: CharacterClass;
    effectTypes?: EffectType[];
    oskills?: boolean|string[];
}

export const searchRunewordsTokens = (runewords: Runeword[], tokens: SearchToken[]): Runeword[] => {
    let results = [...runewords];
    for (const token of tokens) {
        const { prefix, value } = parseToken(token);
        if (prefix === TokenPrefix.OSkill) {
            results = results.filter((runeword) => {
                return runeword.effects.some((effect) => {
                    if (effect.type === EffectType.SkillBonus) {
                        const skillBonusEffect = effect as SkillBonusEffect;
                        if (value == undefined) {
                            return true;
                        }
                        else {
                            return skillBonusEffect.skill === value;
                        }
                    }
                    return false;
                });
            });
            console.log(`Filtered by OSkill:${value}`, results);
        } else if (prefix === TokenPrefix.EffectType) {
            results = results.filter((runeword) => {
                return runeword.effects.some((effect) => effect.type === value);
            });
            console.log(`Filtered by EffectType:${value}`, results);
        }
    }
    return results;
}

export const searchRunewords = (runewords: Runeword[], options: SearchRunewordsOptions): Runeword[] => {
    return runewords.filter((runeword) => {
        if (options.characterClass !== undefined) {
            if (runeword.classRestriction != undefined && runeword.classRestriction !== options.characterClass) {
                return false;
            }
        }

        if (options.effectTypes !== undefined && options.effectTypes.length > 0) {
            const runewordEffectTypes = new Set(runeword.effects.map((effect) => effect.type));
            for (const effectType of options.effectTypes) {
                if (!runewordEffectTypes.has(effectType)) {
                    return false;
                }
            }
        }

        if (options.oskills != undefined) {
            return runeword.effects.some((effect) => {
                if (effect.type === EffectType.SkillBonus) {
                    const skillBonusEffect = effect as SkillBonusEffect;
                    if (options.oskills === true) {
                        return true;
                    }
                    else if (options.oskills === false) {
                        return false;
                    }
                    else if (Array.isArray(options.oskills)) {
                        return options.oskills.includes(skillBonusEffect.skill);
                    }
                }
            });
        }

        return true;
    });
};