import { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import './App.css';
import type { EffectType, Runeword } from '../parser_types';
import { RunewordDisplay } from './RunewordDisplay';
import { RunewordContext } from './RunewordContext';
import { searchRunewords, searchRunewordsTokens, type SearchRunewordsOptions } from '../search_runewords';
import { deserializeTokens, Search, serializeTokens, type SearchToken, type TokenPrefix } from './Search';


function getSearchTokensFromQuery(query: string): SearchToken[] {
  const queryParams = new URLSearchParams(query);
  const tokensParam = queryParams.get("q");
  return tokensParam ? deserializeTokens(tokensParam) : [];
}

function tokensToSearchOptions(tokens: SearchToken[]): SearchRunewordsOptions {
    const options: SearchRunewordsOptions = {};
    for (const token of tokens) {
      const [prefix, value] = token.split(":") as [TokenPrefix, string?];
      if (prefix === "OSkill") {
        if (value == undefined) {
          if (!options.oskills) {
            options.oskills = true;
          }
        }
        else {
          if (!Array.isArray(options.oskills)) {
              options.oskills = [];
          }
          options.oskills.push(value);
        }
      } else if (prefix === "EffectType") {
          if (!options.effectTypes) {
              options.effectTypes = [];
          }
          options.effectTypes.push(value as EffectType);
      }
    }
    return options;
}

function App() {
  const initialSearchTokens = useMemo(() => getSearchTokensFromQuery(window.location.search), []);
  const [searchTokens, setSearchTokens] = useState(initialSearchTokens);
  const [visibleRunewords, setVisibleRunewords] = useState<Runeword[]>([]);
  const allRunewords = useContext(RunewordContext);

  const handleSearch = useCallback((tokens: SearchToken[]) => {
    const params = new URLSearchParams();
    setSearchTokens(tokens);
    if (tokens.length > 0) {
      params.set("q", serializeTokens(tokens));
    }
    window.history.pushState({}, "", `${window.location.pathname}?${params.toString()}`);
    setVisibleRunewords(searchRunewordsTokens(allRunewords, tokens));
  }, [
    setVisibleRunewords,
  ]);

  useEffect(() => {
    if (searchTokens.length === 0) {
      setVisibleRunewords([]);
      return;
    }
    setVisibleRunewords(searchRunewordsTokens(allRunewords, searchTokens));
  }, []);

  return (
    <main>
      <Search
        initialTokens={initialSearchTokens}
        onSearch={handleSearch}
      />
      <div className="runeword-search-results">
        <ul className="runeword-list">
          {visibleRunewords.map((runeword) => (
            <li key={runeword.name}>
              <RunewordDisplay runeword={runeword} />
            </li>
          ))}
        </ul>
      </div>

    </main>
  );
}

export default App;
