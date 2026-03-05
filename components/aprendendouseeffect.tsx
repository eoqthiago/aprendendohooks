"use client"

import { useEffect, useState } from "react";



export function AprendendoUseEffectComp() {
    const [msg, setMsg] = useState("Carregando...");

    useEffect(() => {
        setMsg("rodou uma vez")
    },[]);

    return (
        <div className="flex gap-2 min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <p>{msg}</p>
        </div>
    );
}