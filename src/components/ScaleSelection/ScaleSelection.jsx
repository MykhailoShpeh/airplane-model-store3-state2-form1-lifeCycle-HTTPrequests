import { useState, useEffect, useMemo } from "react";

import aircrafts from '@/json/aircrafts.json';

import css from './ScaleSelection.module.css'

export function ScaleSelection({ modelScale: modelScaleProps, onGetModelsSelectedScale }) {

    const [modelScale, setModelScale] = useState(modelScaleProps)

    useEffect(() => {
        setModelScale(modelScaleProps)
    }, [modelScaleProps])

    const modelsSelectedScale = useMemo(() => {
        console.log("Спрацював useMemo в scaleSelection 🧠")

        return modelScale == "all"
            ? aircrafts
            : aircrafts.filter(aircraft => aircraft.model.scale.some(item =>
                item === Number(modelScale)))
    }, [aircrafts, modelScale])

    const handleChangeModelScale = event => {
        //! Деструктуризуємо:
        const { name, value } = event.currentTarget;

        console.log("Значення name:", name);
        console.log("Значення value:", value);

        //! Деструктуризуємо props:
        // const modelsSelectedScale = value == "all"
        //     ? aircrafts
        //     : aircrafts.filter(aircraft => aircraft.model.scale.some(item =>
        //         item === Number(value)))

        setModelScale(value)
        onGetModelsSelectedScale(modelsSelectedScale);
    };

    console.log("-----------------------------------------------");
    console.log("🔴modelScale: ", modelScale)
    // console.log("🔴modelsSelectedScale: ", modelsSelectedScale)
    console.log("-----------------------------------------------");

    return (
        <div className={css.scaleSelectionBox}>
            <h3 className={css.scaleSelectionTitle}>Оберіть масштаб моделі:</h3>
            <label>
                <select
                    className={css.scaleSelectionSelect}
                    name="modelScale"
                    value={modelScale}
                    onChange={handleChangeModelScale}
                >
                    <option className={css.scaleSelectionOption} value="all">Всі</option>
                    <option className={css.scaleSelectionOption} value="200">1:200</option>
                    <option className={css.scaleSelectionOption} value="144">1:144</option>
                    <option className={css.scaleSelectionOption} value="100">1:100</option>
                    <option className={css.scaleSelectionOption} value="72">1:72</option>
                    <option className={css.scaleSelectionOption} value="60">1:60</option>
                    <option className={css.scaleSelectionOption} value="48">1:48</option>
                    <option className={css.scaleSelectionOption} value="32">1:32</option>
                </select>
            </label>
        </div>
    )
}