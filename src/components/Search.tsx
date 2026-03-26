import { Fragment, useCallback, useContext, useMemo, useState } from "react";
import styles from "./Search.module.css";
import classNames from "classnames";
import { effectTypesSelector, oskillsSelector } from "../selectors/runeword";
import { RunewordContext } from "./RunewordContext";
import { EffectType } from "../parser_types";


export const TokenPrefix = {
    OSkill: "OSkill",
    EffectType: "EffectType",
} as const;

export type TokenPrefix = typeof TokenPrefix[keyof typeof TokenPrefix];

export type SearchToken = TokenPrefix | `${TokenPrefix}:${string}`;

export const parseToken = (token: SearchToken): { prefix: TokenPrefix; value?: string } => {
    const [prefix, value] = token.split(":") as [TokenPrefix, string?];
    return { prefix, value };
}

export const serializeTokens = (tokens: SearchToken[]) => {
    return tokens.map(
        (token) => `(${token})`
    ).join(" ");
}

const effectTypeNameToDisplayName = (effectType: EffectType) => {
    return effectType.split(/(?=[A-Z])/).join(" ");
};

export const deserializeTokens = (query: string): SearchToken[] => {
    const tokens: SearchToken[] = [];
    let currentToken = "";
    let inParens = false;
    for (let i = 0; i < query.length; i++) {
        const char = query[i];
        if (char === "(") {
            inParens = true;
            currentToken = "";
        } else if (char === ")") {
            inParens = false;
            tokens.push(currentToken as SearchToken);
            currentToken = "";
        } else if (char === " " && !inParens) {
            if (currentToken.trim() !== "") {
                tokens.push(currentToken.trim() as SearchToken);
                currentToken = "";
            }
        } else {
            currentToken += char;
        }
    }
    if (currentToken.trim() !== "") {
        tokens.push(currentToken.trim() as SearchToken);
    }
    return tokens;
}

const TokenChip = (
    {
        token,
        index,
        onRemove,
    }: {
        token: SearchToken;
        index: number;
        onRemove?: (index: number) => void;
    }
) => {
    const handleRemove = useCallback(() => {
        onRemove?.(index);
    }, [onRemove, index]);

    return (
        <div className={classNames(
            styles.tokenChip,
        )}>
            {token}
            {<button
                className={styles.removeButton}
                onClick={handleRemove}
            >
                ✖
            </button>}
        </div>
    );
}

const AddTokenControl = (
    {
        onAddToken,
    }: {
        onAddToken: (token: SearchToken) => void;
    }
) => {
    const [selectedTokenType, setSelectedTokenType] = useState<TokenPrefix|null>(null);
    const [selectedTokenValue, setSelectedTokenValue] = useState<string>("");
    const runewords = useContext(RunewordContext);

    const effectTypes = useMemo(() => {
        const effectTypes = effectTypesSelector(runewords);
        effectTypes.sort((a, b) => a.localeCompare(b));
        const plaintextIndex = effectTypes.findIndex((type) => type === EffectType.Plaintext);
        if (plaintextIndex > 0) {
            effectTypes.splice(plaintextIndex, 1);
        }
        const skillBonusIndex = effectTypes.findIndex((type) => type === EffectType.SkillBonus);
        if (skillBonusIndex > 0) {
            effectTypes.splice(skillBonusIndex, 1);
        }
        return effectTypes;
    }, [runewords]);

    const oskills = useMemo(() => {
        const oskills = oskillsSelector(runewords);
        oskills.sort((a, b) => a.localeCompare(b));
        return oskills;
    }, [runewords]);

    const tokenIsValid = useMemo(() => {
        if (selectedTokenType == null) {
            return false;
        }
        if (selectedTokenType === TokenPrefix.OSkill) {
            return true;
        }
        else if (selectedTokenType === TokenPrefix.EffectType) {
            return selectedTokenValue !== "";
        }
        return false;
    }, [selectedTokenType, selectedTokenValue]);

    const handleClickOskill = useCallback(() => {
        setSelectedTokenType((prev) => prev === TokenPrefix.OSkill ? null : TokenPrefix.OSkill);
    }, []);

    const handleClickEffectType = useCallback(() => {
        setSelectedTokenType((prev) => prev === TokenPrefix.EffectType ? null : TokenPrefix.EffectType);
    }, []);

    const handleAddTokenClick = useCallback(() => {
        if (selectedTokenType == null) {
            return;
        }
        
        let token: SearchToken = selectedTokenType;
        if (selectedTokenValue !== "") {
            token += `:${selectedTokenValue}`;
        }
        onAddToken(token as SearchToken);
    }, [selectedTokenType, selectedTokenValue, onAddToken]);

    const handleOskillChange = useCallback((event: React.ChangeEvent<HTMLSelectElement>) => {
        const value = event.target.value;
        setSelectedTokenValue(value);
    }, []);

    const handleEffectTypeChange = useCallback((event: React.ChangeEvent<HTMLSelectElement>) => {
        const value = event.target.value;
        setSelectedTokenValue(value);
    }, []);

    return (
        <div>
            Add token:

            <div className={styles.addTokenButtonsContainer}>
                <label htmlFor="add-oskill">
                    <input
                        type="radio"
                        id="add-oskill"
                        name="token-type"
                        checked={selectedTokenType === TokenPrefix.OSkill}
                        onClick={handleClickOskill}
                    />
                    OSkill
                </label>
                <label htmlFor="add-effect-type">
                    <input
                        type="radio"
                        id="add-effect-type"
                        name="token-type"
                        checked={selectedTokenType === TokenPrefix.EffectType}
                        onClick={handleClickEffectType}
                    />
                    Effect type
                </label>
            </div>
            <div className={styles.tokenOptionsContainer}>
                {selectedTokenType === TokenPrefix.OSkill && (
                    <div>
                        <label htmlFor="add-oskill-token-select">
                            OSkill: 
                        </label>
                        <select
                            id="add-oskill-token-select"
                            value={selectedTokenValue}
                            onChange={handleOskillChange}
                        >
                            <option value="">Any</option>
                            {oskills.map((oskill) => (
                                <option key={oskill} value={oskill}>
                                    {oskill}
                                </option>
                            ))}
                        </select>
                    </div>
                )}
                {selectedTokenType === TokenPrefix.EffectType && (
                    <div>
                        <label htmlFor="add-effect-type-token-select">
                            Effect Type:
                        </label>
                        <select
                            id="add-effect-type-token-select"
                            value={selectedTokenValue}
                            onChange={handleEffectTypeChange}
                        >
                            <option value="">-- Select Effect Type --</option>
                            {effectTypes.map((type) => (
                                <option key={type} value={type}>
                                    {effectTypeNameToDisplayName(type)}
                                </option>
                            ))}
                        </select>
                    </div>
                )}
            </div>
            <div className={classNames(
                {
                    [styles.hidden]: selectedTokenType == null,
                }
            )}>
                <button
                    onClick={handleAddTokenClick}
                    disabled={!tokenIsValid}
                >
                    Add Token
                </button>
            </div>
        </div>
    );
};

export const Search = (
    {
        onSearch,
        initialTokens,
    }: {
        onSearch: (tokens: SearchToken[]) => void;
        initialTokens: SearchToken[];
    }
) => {
    const [searchTokens, setSearchTokens] = useState<SearchToken[]>(initialTokens);

    const handleSearch = useCallback(() => {
        onSearch(searchTokens);
    }, [searchTokens]);

    const handleRemoveToken = useCallback((index: number) => {
        setSearchTokens((tokens) => {
            const newTokens = [...tokens];
            newTokens.splice(index, 1);
            return newTokens;
        });
    }, []);

    const handleAddToken = useCallback((token: SearchToken) => {
        setSearchTokens((tokens) => [...tokens, token]);
    }, []);

    return (
        <div className={styles.searchContainer}>
            <h2>Search</h2>
            <div className={styles.tokensContainer}>
                {searchTokens.map((token, index) => (
                    <Fragment key={index}>
                        {
                            index > 0 && <span
                                key={`conjunction-${index}`}
                                className={styles.conjunction}
                            >
                                AND
                            </span>
                        }
                        <TokenChip
                            token={token}
                            index={index}
                            onRemove={handleRemoveToken}
                        />
                    </Fragment>
                ))}
            </div>
            <AddTokenControl
                onAddToken={handleAddToken}
            />
            <div>
                <button onClick={handleSearch}>Search</button>
            </div>
        </div>
    );
};
