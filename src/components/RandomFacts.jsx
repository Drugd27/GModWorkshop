import { useState } from "react";

export default function Facts() {

    const facts = [
        "Garry's Mod to gra będąca modyfikacją do Half-Life 2",
        "Twórcy Garry's Moda stworzyli również Rusta!",
        "Garry's Mod sprzedał 2 razy więcej kopii niż Half-Life 2",
        "Wypróbuj również Rusta!",
        "Garry's Mod w listopadzie tego roku skończył 20 lat!",
        "Garry's Mod pozwala na tworzenie animacji",
        "Osiągnięcie 'Yes, I am the real garry!' jest nie możliwe do zdobycia",
        "Garry's Mod to zabawa na tysiące godzin! (Serio!)",
        "Głównym językiem programowania do robienia addonów jest Lua"
    ];

    const [fact] = useState(
        () => facts[Math.floor(Math.random() * facts.length)]
    );

    return(
        <section className="funfact">
            <h6>Ciekawostka: <p>{fact}</p></h6>    
            
        </section>)
}