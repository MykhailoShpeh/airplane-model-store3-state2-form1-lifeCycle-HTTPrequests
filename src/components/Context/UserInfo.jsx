import { useContext } from 'react';
import { UserContext2 } from './UserContext2';


export function UserInfo() {
    const {
        user2,
        handleLogout,
        hadleLogIn,
    } = useContext(UserContext2);

    return (
        <div>

            {user2.isLoggedIn
                ? <div>
                    <p>Ласкаво просимо, {user2.name}!</p>
                    <button onClick={handleLogout}>
                        Вийти
                    </button>
                </div>
                : <button onClick={hadleLogIn}>
                    Увійти
                </button>
            }
        </div>
    );
};