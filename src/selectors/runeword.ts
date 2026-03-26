import { createSelector } from "reselect";
import { EffectType, type Runeword, type SkillBonusEffect } from "../parser_types";

export const effectTypesSelector = createSelector(
    (runewords: Runeword[]) => runewords,
    (runewords) => {
        const types = new Set<EffectType>();
        for (const runeword of runewords) {
            for (const effect of runeword.effects) {
                types.add(effect.type);
            }
        }
        return [...types];
    }
);

export const oskillsSelector = createSelector(
    (runewords: Runeword[]) => runewords,
    (runewords) => {
        const oskills = new Set<string>();
        for (const runeword of runewords) {
            for (const effect of runeword.effects) {
                if (effect.type === EffectType.SkillBonus) {
                    oskills.add((effect as SkillBonusEffect).skill);
                }
            }
        }
        return [...oskills];
    }
);
