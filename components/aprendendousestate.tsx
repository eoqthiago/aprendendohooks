"use client"

import { useState } from "react";


export function AprendendoUseStateComp () {
    let [valor, setValor] = useState(0);

    return (
        <div>
            <p>{valor}</p>
            <button onClick={() => setValor(valor + 1)}>troque o valor</button>
        </div>
    );
}