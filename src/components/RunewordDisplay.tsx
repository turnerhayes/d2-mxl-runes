import classNames from "classnames";
import { EffectType, type Runeword } from "../parser_types";

import styles from "./RunewordDisplay.module.css";


const RUNE_FILES: {[runeName: string]: string} = {
    "Vez": "https://docs.median-xl.com/images/runes/xisVex.jpg",
    "Lo": "https://docs.median-xl.com/images/runes/invrLo.jpg",
    "Zod": "https://docs.median-xl.com/images/runes/invrZod.jpg",
    "Stone": "https://docs.median-xl.com/images/runes/phys-rune.jpg",
    "Fire": "https://docs.median-xl.com/images/runes/fire-rune.jpg",
    "Zol": "https://docs.median-xl.com/images/runes/xisSol.jpg",
    "Eld": "https://docs.median-xl.com/images/runes/invrEld.jpg",
    "Sur": "https://docs.median-xl.com/images/runes/invrSur.jpg",
    "Cham": "https://docs.median-xl.com/images/runes/invrCham.jpg",
    "Ohm": "https://docs.median-xl.com/images/runes/invrOhm.jpg",
    "Eth": "https://docs.median-xl.com/images/runes/invrEth.jpg",
    "Ith": "https://docs.median-xl.com/images/runes/invrIth.jpg",
    "Shael": "https://docs.median-xl.com/images/runes/invrShae.jpg",
    "Ort": "https://docs.median-xl.com/images/runes/invrOrt.jpg",
    "Fal": "https://docs.median-xl.com/images/runes/invrFal.jpg",
    "Taha": "https://docs.median-xl.com/images/runes/r-d-02.jpg",
    "Jah": "https://docs.median-xl.com/images/runes/invrJo.jpg",
    "Qor": "https://docs.median-xl.com/images/runes/r-d-11.jpg",
    "Ber": "https://docs.median-xl.com/images/runes/invrBer.jpg",
    "Ist": "https://docs.median-xl.com/images/runes/invrIst.jpg",
    "Ahmn": "https://docs.median-xl.com/images/runes/xisAmn.jpg",
    "Vex": "https://docs.median-xl.com/images/runes/invrVex.jpg",
    "Gur": "https://docs.median-xl.com/images/runes/xisGul.jpg",
    "Um": "https://docs.median-xl.com/images/runes/invrUm.jpg",
    "Tir": "https://docs.median-xl.com/images/runes/invrTir.jpg",
    "Gul": "https://docs.median-xl.com/images/runes/invrGul.jpg",
    "Tyr": "https://docs.median-xl.com/images/runes/xisTir.jpg",
    "Ral": "https://docs.median-xl.com/images/runes/invrRal.jpg",
    "El": "https://docs.median-xl.com/images/runes/invrEl.jpg",
    "Dol": "https://docs.median-xl.com/images/runes/invrDol.jpg",
    "Light": "https://docs.median-xl.com/images/runes/ltng-rune.jpg",
    "Phul": "https://docs.median-xl.com/images/runes/xisPul.jpg",
    "Lew": "https://docs.median-xl.com/images/runes/xisLem.jpg",
    "Ghal": "https://docs.median-xl.com/images/runes/r-d-05.jpg",
    "Poison": "https://docs.median-xl.com/images/runes/pois-rune.jpg",
    "Nif": "https://docs.median-xl.com/images/runes/xisNef.jpg",
    "Zur": "https://docs.median-xl.com/images/runes/xisSur.jpg",
    "Hem": "https://docs.median-xl.com/images/runes/xisHel.jpg",
    "Arcane": "https://docs.median-xl.com/images/runes/magic-rune.jpg",
    "Un": "https://docs.median-xl.com/images/runes/xisUm.jpg",
    "Pul": "https://docs.median-xl.com/images/runes/invrPul.jpg",
    "Mhal": "https://docs.median-xl.com/images/runes/xisMal.jpg",
    "Elq": "https://docs.median-xl.com/images/runes/xisEld.jpg",
    "Nef": "https://docs.median-xl.com/images/runes/invrNef.jpg",
    "Ice": "https://docs.median-xl.com/images/runes/cold-rune.jpg",
    "Iu": "https://docs.median-xl.com/images/runes/xisIo.jpg",
    "Mal": "https://docs.median-xl.com/images/runes/invrMal.jpg",
    "Thul": "https://docs.median-xl.com/images/runes/invrThul.jpg",
    "Rhal": "https://docs.median-xl.com/images/runes/xisRal.jpg",
    "Hel": "https://docs.median-xl.com/images/runes/invrHel.jpg",
    "Tal": "https://docs.median-xl.com/images/runes/invrTal.jpg",
    "Xith": "https://docs.median-xl.com/images/runes/xisIth.jpg",
    "Xeth": "https://docs.median-xl.com/images/runes/xisEth.jpg",
    "Loz": "https://docs.median-xl.com/images/runes/xisLo.jpg",
    "Ol": "https://docs.median-xl.com/images/runes/xisEl.jpg",
    "Lem": "https://docs.median-xl.com/images/runes/invrLem.jpg",
    "Amn": "https://docs.median-xl.com/images/runes/invrAmn.jpg",
    "Yst": "https://docs.median-xl.com/images/runes/xisIst.jpg",
    "Sol": "https://docs.median-xl.com/images/runes/invrSol.jpg",
    "Ko": "https://docs.median-xl.com/images/runes/invrKo.jpg",
    "Xod": "https://docs.median-xl.com/images/runes/xisZod.jpg",
    "Bur": "https://docs.median-xl.com/images/runes/xisBer.jpg",
    "Shaen": "https://docs.median-xl.com/images/runes/xisShael.jpg",
    "Ohn": "https://docs.median-xl.com/images/runes/xisOhm.jpg",
    "Ka": "https://docs.median-xl.com/images/runes/xisKo.jpg",
    "Iah": "https://docs.median-xl.com/images/runes/xisJah.jpg",
    "Io": "https://docs.median-xl.com/images/runes/invrIo.jpg",
    "Doj": "https://docs.median-xl.com/images/runes/xisDol.jpg",
    "Fel": "https://docs.median-xl.com/images/runes/xisFal.jpg",
    "Lux": "https://docs.median-xl.com/images/runes/xisLum.jpg",
    "Lum": "https://docs.median-xl.com/images/runes/invrLum.jpg",
    "Thal": "https://docs.median-xl.com/images/runes/xisTal.jpg",
    "Yham": "https://docs.median-xl.com/images/runes/xisCham.jpg",
    "Tuul": "https://docs.median-xl.com/images/runes/xisThul.jpg",
    "Urt": "https://docs.median-xl.com/images/runes/xisOrt.jpg",
};

export const RunewordDisplay = (
    {
        runeword,
        highlightEffectIndexes = [],
    }: {
        runeword: Runeword;
        highlightEffectIndexes?: number[];
    }
) => {
    return (
        <div>
            <h2>{runeword.name}{runeword.classRestriction && ` (${runeword.classRestriction})`}</h2>
            <div>
                Runes: {runeword.runes.join(", ")}
                {runeword.runes.map((rune, index) => (
                    <img
                        key={index}
                        src={RUNE_FILES[rune]}
                        alt={rune}
                        className="rune-image"
                    />
                ))}
            </div>
            <div>
                Types: {runeword.itemTypes.map((type) => type.type + (type.exceptions ? ` (except ${type.exceptions.join(", ")})` : "")).join(", ")}
            </div>
            <div>
                <ul className={styles.runewordEffectList}>
                    {runeword.effects.map((effect, index) => (
                        <li
                            key={index}
                            className={classNames(
                                {
                                    [styles.specialEffect]: effect.type === EffectType.Special,
                                    [styles.highlightedEffect]: highlightEffectIndexes.includes(index)
                                }
                            )}
                        >
                            {effect.originalText}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}