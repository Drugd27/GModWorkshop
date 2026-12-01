import { useEffect, useState } from "react";

export default function Introduction() {

   const [nick, setNick] = useState(() => {
        return localStorage.getItem("nicknames") || "";
    });

    const [inputNick, setInputNick] = useState("");

    useEffect(() => {
        if (nick) {
            localStorage.setItem("nicknames", nick);
        }
    }, [nick]);

    function showNick(e) {
        e.preventDefault();

        if (inputNick.trim()) {
            setNick(inputNick.trim());
            setInputNick("");
        }
    }

    return (
        <form onSubmit={showNick} className="greetingForm">
            <input
                className="nickInput"
                type="text"
                placeholder="Tu wpisz swój nick"
                value={inputNick}
                onChange={(e) => setInputNick(e.target.value)}
            />

            <button className="nickButton" type="submit">Przedstaw się</button>

            <p>
                {nick
                    ? `Witaj ponownie, ${nick}!`
                    : "Nie przedstawiłeś się jeszcze..."}
            </p>
        </form>
    );
}