import React, { useState, useEffect } from 'react';
import { useLocalStorage } from '@/hooks/'
import css from "./ColorBoxLifeCycle.module.css";


export function ColorBoxLifeCycleHooksUseLocalStorage({ colorBoxes }) {
    //! 1.0.Ініціалізація state "activeButtonIdx" з localStorage
    // todo: var.2
    const [activeButtonIdx, setActiveButtonIdx] = useState(() =>
        JSON.parse(localStorage.getItem("activeButtonIdx")) ?? null
    );

    //! 2.Кастомний хук для роботи з localStorage
    const [selectedButtonsIdx, setSelectedButtonsIdx] = useLocalStorage("selectedIdx", []);

    useEffect(() => {
        console.log("3️⃣❗️.componentDidUpdate --> useEffect3: [activeButtonIdx]");

        localStorage.setItem("activeButtonIdx", JSON.stringify(activeButtonIdx));
    }, [activeButtonIdx])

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


    console.log("0️⃣❗️.render - ColorBoxLifeCycleHooks");
    //! Формуємо масив обраних елементів(кольорів) не зберігаючи його в state:
    const selectedColors = selectedButtonsIdx.map(idx => colorBoxes[idx]);

    //! Рахуємо кількість обраних кольорів:
    const numberOfColors = selectedButtonsIdx.length;


    console.log("-----------------ColorBoxLifeCycleHooks-----------------");
    console.log("🔘🆔Активна кнопка:", activeButtonIdx);
    console.log("ℹ️Індекси обраних кнопок:", selectedButtonsIdx);
    console.log("Ⓜ️Масив обраних елементів(кольорів):", selectedColors);
    console.log("🔢Кількість обраних кольорів:", numberOfColors);
    console.log("--------------------------------------------------------");


    return (
        <div className={css.parentContainer}>
            ColorBoxLifeCycleHooksUseLocalStorage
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
