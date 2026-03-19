import { createContext, useContext, useState } from "react";

const ThemContext = createContext<any>(null);

export function ThemProvider({ children }: any) {
    const [theme, setTheme] = useState("light");
    return (
        <ThemContext.Provider value={{ theme, setTheme }} >
            {children}
        </ThemContext.Provider>
    )
}

export function useThem() {
    const ctx = useContext(ThemContext);
    if (!ctx) throw new Error('useApp must be used within AppProvider');
    return ctx;
}