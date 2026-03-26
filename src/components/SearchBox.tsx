import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { RunewordContext } from "./RunewordContext";
import { AllCharacterClasses, CharacterClass, EffectType, type SkillBonusEffect } from "../parser_types";
import { effectTypesSelector } from "../selectors/runeword";

const effectTypeNameToDisplayName = (effectType: EffectType) => {
    return effectType.split(/(?=[A-Z])/).join(" ");
};

const getFormDataFromQueryParams = (): FormData => {
    const searchParams = new URLSearchParams(window.location.search);
    const formData = new FormData();
    for (const [key, value] of searchParams.entries()) {
        formData.append(key, value);
    }
    return formData;
};

const EffectTypeSelect = (
    {
        selectedEffectTypes = [],
    }: {
        selectedEffectTypes?: EffectType[];
    }
) => {
    const runewords = useContext(RunewordContext);

    const effectTypes = effectTypesSelector(runewords);

    return (
        <div className="effect-type-select">
            <label htmlFor="effect-type-select">Only show runewords with the following effect types:</label>
            <select id="effect-type-select" name="effect-type" multiple>
                {[...effectTypes].map((effectType) => (
                    <option
                        key={effectType}
                        value={effectType}
                        selected={selectedEffectTypes.includes(effectType)}
                    >
                        {effectTypeNameToDisplayName(effectType)}
                    </option>
                ))}
            </select>
        </div>
    );
};

const OSkillSelect = (
    {
        selectedOSkills = [],
    }: {
        selectedOSkills?: string[];
    }
) => {
    const runewords = useContext(RunewordContext);

    const skills = new Set<string>();
    for (const runeword of runewords) {
        const oskills = runeword.effects.filter(
            (effect): effect is SkillBonusEffect => 
                effect.type === EffectType.SkillBonus);
        if (oskills.length === 0) {
            continue;
        }
        for (const oskill of oskills) {
            skills.add(oskill.skill);
        }
    }

    return (
        <div className="oskill-select">
            <label htmlFor="oskill-select">Only show runewords with the following Oskills:</label>
            <select id="oskill-select" name="oskill" multiple>
                {[...skills].map((skill) => (
                    <option
                        key={skill}
                        value={skill}
                        selected={selectedOSkills.includes(skill)}
                    >
                        {skill}
                    </option>
                ))}
            </select>
        </div>
    );
};

export const SearchBox = (
    {
        onSearch,
    }: {
        onSearch: (formData: FormData) => void;
    }
) => {
    const [currentSearch, setCurrentSearch] = useState(getFormDataFromQueryParams());

    useEffect(() => {
        if ([...currentSearch.entries()].length > 0) {
            onSearch(currentSearch);
        }
    }, []);

    const selectedEffectTypes = useMemo(() => {
        const effectTypes = currentSearch.getAll("effect-type") as EffectType[];
        return effectTypes;
    }, [currentSearch]);

    const selectedOSkills = useMemo(() => {
        const oskills = currentSearch.getAll("oskill") as string[];
        return oskills;
    }, [currentSearch]);

    const selectedClass = useMemo(() => {
        const characterClass = currentSearch.get("class") as string;
        if (characterClass === "") {
            return null;
        }
        return characterClass as CharacterClass;
    }, [currentSearch]);

    const handleFormSubmit = useCallback((event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        setCurrentSearch(formData);
        onSearch(formData);
    }, [onSearch]);

    return (
        <div className="search-box">
            <h2>Search</h2>
            <form id="search-form" onSubmit={handleFormSubmit}>
                <fieldset>
                    <legend>Character</legend>
                    <label htmlFor="character-class-select">Class:</label>
                    <select id="character-class-select" name="class">
                        <option value="">Any</option>
                        {AllCharacterClasses.map((characterClass) => (
                            <option
                                key={characterClass}
                                value={characterClass}
                                selected={selectedClass === characterClass}
                            >
                                {characterClass}
                            </option>
                        ))}
                    </select>
                </fieldset>
                <fieldset>
                    <legend>Effect Types</legend>
                    <div id="effect-types-fieldset">
                        <EffectTypeSelect
                            selectedEffectTypes={selectedEffectTypes}
                        />
                    </div>
                </fieldset>
                <fieldset>
                    <legend>Skills</legend>
                    <OSkillSelect
                        selectedOSkills={selectedOSkills}
                    />
                </fieldset>
                <div>
                    <button type="submit">Search</button>
                </div>
            </form>
        </div>
    );
};
