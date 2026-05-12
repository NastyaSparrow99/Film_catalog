import { useState } from "react"

const ThemeContext=createContext()
export function ThemeProvider({children}){ 
    const [theme,setTheme]=useState(()=> localStorage.getItem
    ('theme')|| 'dark')
    useEffect(() => {
        document.documentElement.classList.toggle('dark',theme === 'dark')
  localStorage.setItem('theme', theme); // Записываем ТОЛЬКО при изменении
}, [theme]);
const toggleTheme=()=>setTheme( prev =>(prev === 'dark' ? 'light' : 'dark'))
return (
    <ThemeContext.Provider
    value ={{
        theme,toggleTheme
    }}
    >
        {children}
    </ThemeContext.Provider>
)
}
