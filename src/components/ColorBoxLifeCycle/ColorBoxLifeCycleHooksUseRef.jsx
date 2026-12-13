import React, { useState, useEffect, useRef } from 'react';
import css from "./ColorBoxLifeCycle.module.css";


export function ColorBoxLifeCycleHooksUseRef({ colorBoxes }) {
    const [activeButtonIdx, setActiveButtonIdx] = useState(null)
    //todo: 1.1.localStorage - ЗВИЧАЙНА ініціалізація state з localStorage. Масив індексів обраних елементів
    // const [selectedButtonsIdx, setSelectedButtonsIdx] = useState(
    //     JSON.parse(localStorage.getItem("selectedIdx")) ?? []
    // );

    //! 1.2.localStorage - ЛІНИВА ініціалізація state з localStorage. Масив індексів обраних елементів
    //! ----- Переваги ЛІНІВОЇ ініціалізації: -----
    //!     1. Менше звернень до localStorage. Не потрібно повторно читати збережені дані при кожному рендерингу.
    //!     2. Менше зайвих обчислень JSON.parse() виконується для початкового значення, а не при кожному рендерингу.
    //!     3. Більш правильна ініціалізація стану. Початкове значення обчислюється тоді, коли React створює стан.
    //todo: var.1 - варіант з явним поверненням
    // const [selectedButtonsIdx, setSelectedButtonsIdx] = useState(() => {
    //     console.log("✴️Початкове значення selectedButtonsIdx");
    //     return JSON.parse(localStorage.getItem("selectedIdx")) ?? [];
    // });

//todo: var.2 - скрочений варіант з неявним поверненням
    const [selectedButtonsIdx, setSelectedButtonsIdx] = useState(() =>
        JSON.parse(localStorage.getItem("selectedIdx")) ?? []
    );

    //* ♻️useRef
    //! Зберігаємо попередні значення state для імітації componentDidUpdate
    const prevState = useRef({
        selectedButtonsIdx,
        activeButtonIdx
    });
    console.log("♻️useRef_prevState:", prevState);

    //* ♻️♻️useRef
    //! Прапорець для пропуску першого запуску ефекту оновлення
    const isFirstRender = useRef(true);
    console.log("♻️♻️useRef_isFirstRender:", isFirstRender);


    useEffect(() => {
        console.log("1️⃣❗️.componentDidMount --> useEffect1: [], selectedIdx");
        const saved = localStorage.getItem("selectedIdx");
        if (!saved) {
            localStorage.setItem("selectedIdx", JSON.stringify([]));
        };

        //todo: Оновлення state "activeButtonIdx" при наявності значень в localStorage "activeButtonIdx" за допомогою  componentDidMount
        const activeButtonIdx = localStorage.getItem("activeButtonIdx");
        console.log("❇️activeButtonIdx:", activeButtonIdx);

        const parsedActiveButtonIdx = JSON.parse(activeButtonIdx);
        console.log("❇️❇️parsedActiveButtonIdx:", parsedActiveButtonIdx);

        //todo: Оновлення state "activeButtonIdx":
        if (parsedActiveButtonIdx !== null) {
            setActiveButtonIdx(parsedActiveButtonIdx)
        };
    }, [])

    // useEffect(() => {
    //     console.log("2️⃣❗️.componentDidUpdate --> useEffect2: [selectedButtonsIdx]");
    //     localStorage.setItem("selectedIdx", JSON.stringify(selectedButtonsIdx));
    // }, [selectedButtonsIdx])

    // useEffect(() => {
    //     console.log("3️⃣❗️.componentDidUpdate --> useEffect3: [activeButtonIdx]");

    //     localStorage.setItem("activeButtonIdx", JSON.stringify(activeButtonIdx));
    // }, [activeButtonIdx])

    //! (3+4).localStorage - Оновлення(синхронізація) localStorage при кожній зміні state
    useEffect(() => {
        //! (3+4).1.Пропускаємо перший запуск, щоб імітувати componentDidUpdate
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        };

        console.log("2️⃣♻️useRef❗️.componentDidUpdate --> useEffect2+3: [electedButtonsIdx, activeButtonIdx]");

        //todo: Перевірка оновлення компонента як в componentDidUpdate:
        //! (3+4).2.Оновлення localStorage "selectedIdx":
        const prevSelectedButtonsIdx = prevState.current.selectedButtonsIdx;
        const nextSelectedButtonsIdx = selectedButtonsIdx;

        console.log("🔙♻️prevSelectedButtonsIdx:", prevSelectedButtonsIdx);
        console.log("🔜♻️nextSelectedButtonsIdx:", nextSelectedButtonsIdx);

        if (prevSelectedButtonsIdx !== nextSelectedButtonsIdx) {
            console.log("❗️⭕️❗️♻️Оновлено поле localStorage 'activeButtonIdx'");
            localStorage.setItem("selectedIdx", JSON.stringify(nextSelectedButtonsIdx));
        };

        //! (3+4).3.Оновлення localStorage "activeButtonIdx":
        const prevActiveButtonIdx = prevState.current.activeButtonIdx;
        const nextActiveButtonIdx = activeButtonIdx;

        console.log("🔙♻️prevActiveButtonIdx:", prevActiveButtonIdx);
        console.log("🔜♻️nextActiveButtonIdx:", nextActiveButtonIdx);

        if (prevActiveButtonIdx !== nextActiveButtonIdx) {
            console.log("❗️⭕️⭕️❗️♻️Оновлено поле localStorage 'activeButtonIdx'");
            localStorage.setItem("activeButtonIdx", JSON.stringify(nextActiveButtonIdx));
        };

        //! (3+4).4.Зберігаємо актуальні значення для наступного оновлення
        prevState.current = {
            selectedButtonsIdx,
            activeButtonIdx
        };
    }, [selectedButtonsIdx, activeButtonIdx]);


    const setActiveIdx = index => {
        let newSelectedButtonsIdx;

        if (selectedButtonsIdx.includes(index)) {
            const indexElementRemoved = selectedButtonsIdx.find(item => item === index);

            //! Формуємо оновлений масив індексів обраних елементів
            newSelectedButtonsIdx = selectedButtonsIdx.filter(
                item => item !== index)
        } else {
            newSelectedButtonsIdx = [...selectedButtonsIdx, index]
                .sort((a, b) => a - b);

            //! Тут використовується об'єктна форма:
            setActiveButtonIdx(index)
        }

        setSelectedButtonsIdx(newSelectedButtonsIdx);
    };


    console.log("0️⃣❗️.render - ColorBoxLifeCycleHooksUseRef");
    //! Формуємо масив обраних елементів(кольорів) не зберігаючи його в state:
    const selectedColors = selectedButtonsIdx.map(idx => colorBoxes[idx]);

    //! Рахуємо кількість обраних кольорів:
    const numberOfColors = selectedButtonsIdx.length;


    console.log("-----------------ColorBoxLifeCycleHooksUseRef-----------------");
    console.log("🔘🆔Активна кнопка:", activeButtonIdx);
    console.log("ℹ️Індекси обраних кнопок:", selectedButtonsIdx);
    console.log("Ⓜ️Масив обраних елементів(кольорів):", selectedColors);
    console.log("🔢Кількість обраних кольорів:", numberOfColors);
    console.log("--------------------------------------------------------");


    return (
        <div className={css.parentContainer}>
            ColorBoxLifeCycleHooksUseRef
            {/*//! Блок вибору кольорів */}
            <div className={css.colorBoxContainer}>
                <h2 className={css.colorBoxTitle}>Вибір кольорів</h2>
                <p className={css.colorBoxDescription}>
                    Останній <u>обраний</u> колір:&nbsp;&nbsp;
                    <span
                        className={css.colorBoxSelectedColor}
                        style={{
                            backgroundColor:
                                activeButtonIdx !== null
                                    ? colorBoxes[activeButtonIdx].color
                                    : "transparent"
                        }}
                    >
                        {activeButtonIdx !== null
                            ? colorBoxes[activeButtonIdx].label
                            : ""
                        }
                    </span>
                </p>
                <div className={css.colorBox}>
                    {colorBoxes.map(({ label, color }, index) => (
                        <button
                            key={label}
                            className={css.colorBoxButton}
                            style={{ backgroundColor: color }}
                            onClick={() => setActiveIdx(index)}
                        >
                            {selectedButtonsIdx.includes(index) ? "✅On" : "🆓Off"}
                        </button>
                    ))}
                </div>
            </div>

            {/*//! Блок обраних кольорів */}
            <div className={css.selectedColorsContainer}>
                <h2 className={css.colorBoxTitle}>Обрані кольори з localStorage:</h2>
                <p className={css.colorBoxDescription}>
                    Кількість обраних кольорів:
                    <span className={css.colorBoxSelectedColor}>
                        {numberOfColors}
                    </span>
                </p>
                <div className={css.selectedColorsBox}>
                    {selectedColors.map(({ label, color }) => (
                        <div
                            key={label}
                            className={css.selectedColor}
                            style={{ backgroundColor: color }}
                        >
                            {color}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
