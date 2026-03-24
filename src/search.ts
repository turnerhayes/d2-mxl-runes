import { EffectType, AllCharacterClasses, Runeword, Effect, SkillBonusEffect } from "./parser_types";


export function getFormData(): FormData {
    const searchForm = document.getElementById("search-form") as HTMLFormElement;
    return new FormData(searchForm);
}

function createEffectTypeField(effectType: EffectType|null = null): HTMLElement {
    const effectTypesFieldTemplate = document.getElementById("effect-type-field-template") as HTMLTemplateElement;

    const effectTypesField = effectTypesFieldTemplate.content.cloneNode(true) as HTMLElement;
    
    const effectTypeSelectEl = effectTypesField.querySelector(".effect-type-select") as HTMLSelectElement;

    const emptyOption = document.createElement("option");
    emptyOption.value = "";
    emptyOption.textContent = "-- Select Effect Type --";
    effectTypeSelectEl.appendChild(emptyOption);
    for (const effectTypeOption of Object.values<EffectType>(EffectType)) {
        if (effectTypeOption === EffectType.Plaintext) {
            continue;
        }
        const option = document.createElement("option");
        option.value = effectTypeOption;
        option.textContent = effectTypeOption.split(/(?=[A-Z])/).join(" ");
        if (effectType === effectTypeOption) {
            option.selected = true;
        }
        effectTypeSelectEl.appendChild(option);
    }

    effectTypeSelectEl.addEventListener("change", handleEffectTypeChange);

    return effectTypesField;
}

function createClassSelectField(): HTMLElement {
    const classSelectTemplate = document.getElementById("effect-field-additions--class");
    if (classSelectTemplate == null) {
        throw new Error("Class select template not found");
    }

    const classSelect = classSelectTemplate.cloneNode(true) as HTMLElement;

    const selectField = classSelect.getElementsByTagName("select")[0] as HTMLSelectElement|undefined;
    if (selectField == undefined) {
        throw new Error("Select field not found in class select template");
    }
    selectField.name = "class-restriction";

    for (const characterClass of AllCharacterClasses) {
        const option = document.createElement("option");
        option.value = characterClass;
        option.textContent = characterClass;
        selectField.appendChild(option);
    }

    return classSelect;
}

function createOskillField(parsed: Runeword[]): HTMLElement {
    const oskillFieldTemplate = document.getElementById("oskill-field-template") as HTMLTemplateElement|undefined;
    if (oskillFieldTemplate == null) {
        throw new Error("Oskill field template not found");
    }
    const field = oskillFieldTemplate.content.cloneNode(true) as HTMLElement;

    const oskillSelectEl = field.querySelector("select[name='oskill']") as HTMLSelectElement|undefined;
    if (oskillSelectEl == undefined) {
        throw new Error("Oskill select element not found in template");
    }

    const skills = new Set<string>();
    for (const runeword of parsed) {
        const oskills = runeword.effects.filter((effect): effect is SkillBonusEffect => effect.type === EffectType.SkillBonus);
        if (oskills.length === 0) {
            continue;
        }
        for (const oskill of oskills) {
            skills.add(oskill.skill);
        }
    }
    for (const oskill of skills) {
        const option = document.createElement("option");
        option.value = oskill;
        option.textContent = `${oskill}`;
        oskillSelectEl.appendChild(option);
    }
    
    return field;
}

function addConjunctionSelect(
    parent: HTMLElement,
    name: string,
    containerEl: keyof HTMLElementTagNameMap|undefined = undefined
): void {
    const conjunctionSelect = document.createElement("select");
    conjunctionSelect.name = name;
    const andOption = document.createElement("option");
    andOption.value = "and";
    andOption.textContent = "AND";
    conjunctionSelect.appendChild(andOption);
    const orOption = document.createElement("option");
    orOption.value = "or";
    orOption.textContent = "OR";
    conjunctionSelect.appendChild(orOption);
    if (containerEl !== undefined) {
        const container = document.createElement(containerEl);
        container.appendChild(conjunctionSelect);
        parent.appendChild(container);
    }
    else {
        parent.appendChild(conjunctionSelect);
    }
}

function handleEffectTypeChange(event: Event): void {
    const effectContainer = (event.target as HTMLElement).closest(".effect-type-field");
    const additionalFieldsContainer = effectContainer?.querySelector(".effect-type-additional-fields");
    if (additionalFieldsContainer == null) {
        throw new Error("Additional fields container not found");
    }
    const select = event.target as HTMLSelectElement;
    const effectType = select.value as EffectType|"";
    additionalFieldsContainer.innerHTML = "";
    if (effectType === "") {
        return;
    }
}

export function renderSearchForm(parsed: Runeword[], formData: FormData|null = null): void {
    const formContainer = document.querySelector("#search-form > fieldset");

    if (formContainer == null) {
        throw new Error("Form container not found");
    }

    const effectTypesFieldset = document.getElementById("effect-types-fieldset");

    if (effectTypesFieldset == null) {
        throw new Error("Effect types fieldset not found");
    }

    effectTypesFieldset.innerHTML = "";

    const effectTypesList = document.createElement("ol");
    effectTypesList.classList.add("effect-types-list");
    
    const addEffectTypeButton = document.createElement("button");
    addEffectTypeButton.type = "button";
    addEffectTypeButton.textContent = "+ Add Effect Type";
    addEffectTypeButton.addEventListener("click", () => {
        const formData = getFormData();
        const effectTypes = formData.getAll("effect-type") as (EffectType|"")[];
        const hasEmpty = effectTypes.some((et) => et === "");
        if (hasEmpty) {
            return;
        }
        const hasEffectType = effectTypes.some((et) => et !== "");
        if (hasEffectType) {
            addConjunctionSelect(effectTypesList, `effect-types-conjunction-${effectTypes.length - 1}`, "li");
        }
        const li = document.createElement("li");
        li.appendChild(createEffectTypeField());
        effectTypesList.appendChild(li);
    });
    effectTypesFieldset.appendChild(addEffectTypeButton);

    effectTypesFieldset.appendChild(effectTypesList);

    const effectTypes = formData != null ? formData.getAll("effect-type") as EffectType[] : [];

    if (effectTypes.length === 0) {
        const li = document.createElement("li");
        li.appendChild(createEffectTypeField());
        effectTypesList.appendChild(li);
    }
    else {
        for (const effectType of effectTypes) {
            const field = createEffectTypeField(effectType);

            const li = document.createElement("li");
            li.appendChild(field);
            effectTypesList.appendChild(li);
        }
    }

    const oskillFieldset = document.getElementById("oskill-fieldset");

    if (oskillFieldset == null) {
        throw new Error("Oskill fieldset not found");
    }

    oskillFieldset.innerHTML = "";

    const oskillField = createOskillField(parsed);
    oskillFieldset.appendChild(oskillField);
}