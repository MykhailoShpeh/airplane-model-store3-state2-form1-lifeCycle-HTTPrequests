import { useState, useEffect, useRef } from "react";

//? useRef() — це один з основних React-хуків, який дозволяє зберігати значення між рендерами компонента, не викликаючи повторного рендеру при його зміні.
//? Найчастіше useRef використовують для:
//?    1. Зберігання будь-яких значень, які повинні зберігатися між рендерами, але не повинні впливати на відображення JSX.
//?    2. Отримання доступу до DOM-елементів.
//?    3. Зберігання ідентифікаторів таймерів(setInterval, setTimeout).
//?    4. Зберігання попереднього значення state або props.

export const AppUseRef = () => {
    console.log(
        '%c Вивчаємо хук useReff ',
        'color: white; background-color: #D33F49',
    );

    // -------------------------------------------------------------------------------
    // console.log(
    //     '%c--------- 0.Використання: const myRef = useRef(initialValue --------- ',
    //     'color: #D33F49',
    // );
    // //todo: 0.Використання: const myRef = useRef(initialValue);
    // const myRef = useRef(0);

    // //todo: Результатом виклику useRef() буде об'єкт із властивістю 'current' та значенням 0:
    // console.log("myRef:", myRef); //! myRef: {current: 0}
    // console.log("1-myRef.current:", myRef.current); //! myRef.current: 0

    // //todo: Можна змінити значення властивості 'current' на інше:
    // myRef.current = 19;
    // console.log("2-myRef.current:", myRef.current); //! myRef.current: 19

    // //! Головна особливість хука useRef():
    // //! зміна myRef.current сама собою НЕ ВИКЛИКАЄ повторний рендер компонента.




    // -------------------------------------------------------------------------------
    // console.log(
    //     '%c--------- 1.Зберігання будь-яких значень між рендерами --------- \n-------------- Відмінність useRef() від useState() -------------',
    //     'color: #D33F49',
    // );
    // //todo: 1.Зберігання будь-яких значень між рендерами
    // //todo: Відмінність useRef() від useState()
    // const [countState, setCountState] = useState(0);
    // const countRef = useRef(0);
    // console.log("🔄 Компонент відрендерився");
    // console.log("💲countState:", countState);
    // console.log("♻️countRef:", countRef.current);

    // //* Натискаємо «Збільшити useState»
    // //* Викликається повторний рендер
    // //*     - countState збільшується на 1.
    // //*     - React знову виконує функцію компонента.
    // //*     - JSX оновлюється.
    // //*     - На екрані з'являється нове значення. 
    // const incrementState = () => {
    //     setCountState(prev => prev + 1);
    // };

    // //! Натискаємо «Збільшити useRef»
    // //! Повторного рендеру немає
    // //!     - countRef.current збільшується на 1.
    // //!     - Значення зберігається в об'єкті ref.
    // //!     - React не виконує повторного рендеру.
    // //!     - На екрані залишається колишнє значення.
    // const incrementRef = () => {
    //     countRef.current += 1;
    //     console.log("♻️♻️countRef__incrementRef:", countRef.current);
    // };




// -------------------------------------------------------------------------------
    console.log(
        '%c--------- 2.Отримання доступу до DOM-елементів --------- ',
        'color: #D33F49',
    );
    //todo: 2.Отримання доступу до DOM-елементів
    //! Створюємо ref
    const inputRef = useRef(null);

    //! Встановлюємо фокус на input.
    //! inputRef.current - Посилання на DOM-елемент.
    //! .focus() – стандартний JavaScript - метод DOM, який встановлює фокус на елемент.
    const handleFocus = () => {
        inputRef.current.focus();
        //! Інші корисні DOM-методи:
        // inputRef.current.blur();
        // inputRef.current.select();
        // inputRef.current.scrollIntoView();
        console.log("♻️♻️inputRef.current_handleFocus:", inputRef.current);
    };

    console.log("♻️inputRef.current:", inputRef.current);

    return (
        <div style={{ maxWidth: "50%", display: "grid", margin: "0 auto" }}>
            <h1 style={{ color: "darkgrey", textAlign: "center" }} >
                <p style={{ color: "darkred" }}></p>
                Вивчаємо хук useReff
            </h1>
            <br />

            {/* //todo: 1.Зберігання будь-яких значень між рендерами */}
            {/* //todo: Відмінність useRef() від useState() */}
            {/* <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <br />
                <p style={{ color: "darkred" }}>1.Зберігання будь-яких значень між рендерами</p>
                <p style={{ color: "darkred" }}>Відмінність useRef() від useState()</p>
                <h2>useState: {countState}</h2>
                <button onClick={incrementState}>
                    Збільшити  <b>useState</b>
                </button>
                <br />
                <h2>useRef: {countRef.current}</h2>
                <button onClick={incrementRef}>
                    Збільшити  <b>useRef</b>
                </button>
                <br />
            </div> */}




            {/* //todo: 2.Отримання доступу до DOM-елементів */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <br />
                <p style={{ color: "darkred" }}>2.Отримання доступу до DOM-елементів</p>
                <input
                    //! Після того як React створить DOM-елемент input
                    //! і приєднає його до DOM, React автоматично запише
                    //! посилання на цей DOM-елемент inputRef.current.
                    //! Умовно: inputRef.current = HTMLInputElement;
                    ref={inputRef}
                    type="text"
                    placeholder="Введіть своє ім'я"
                />
                <br />
                <button onClick={handleFocus}>
                    Встановити фокус
                </button>
            </div>
        </div>
    );
};
