"use client";

import { createContext, useContext } from "react";

type User = { name: string; email: string };
const UserContext = createContext<User | null>(null);

export function AprendendoUseContextComp() {
  const usuario = useContext(UserContext);

  return (
    <UserContext.Provider value={{ name: "Thiago", email: "th@gmail.com" }}>
      <p>nome: {usuario?.name}</p>
    </UserContext.Provider>
  );
}