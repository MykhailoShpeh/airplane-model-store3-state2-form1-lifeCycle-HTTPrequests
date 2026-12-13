import { useState, useEffect, useRef } from 'react';
import css from "./Clock.module.css";


export function ClockHooksUseRef() {

  const [time, setTime] = useState(new Date().toLocaleTimeString())

  //! Зберігаємо ID таймера
  const intervalRef = useRef(null);


  //! Аналог componentDidMount() / componentDidUpdate() / componentWillUnmount()
  useEffect(() => {
    console.log('1️⃣❗️❗️❗️ ClockHooks useEffect1');

    //! Створення таймера
    intervalRef.current = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    console.log(`✅Таймер ${intervalRef.current} створено`);

    //! Аналог componentWillUnmount
    return () => {
      console.log('3️⃣❗️❗️❗️ ClockHooks cleanup useEffect');

      //! Видалення таймера
      clearInterval(intervalRef.current)
      console.log(`❌Таймер ${intervalRef.current} видалено`);
    };
  }, [])

  //! Аналог componentDidUpdate()
  useEffect(() => {
    console.log("2️⃣❗️❗️❗️ ClockHooks useEffect2: оновлення часу");
    console.log("🕒 Поточний час:", time);
  }, [time]);

  console.log("0️⃣❗️❗️❗️ ClockHooks render");

  return (
    <div
      className={css.clockFace}
    >
      {time}
    </div>
  );
};
