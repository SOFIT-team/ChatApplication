import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem('darkMode') === 'enabled';
    });

    useEffect(() => {
        if (darkMode) {
            document.body.classList.add('darkmode');
            localStorage.setItem('darkMode', 'enabled');
        } else {
            document.body.classList.remove('darkmode');
            localStorage.setItem('darkMode', 'disabled');
        }
    }, [darkMode]);

    const toggleTheme = () => setDarkMode(prev => !prev);

    return (
        <ThemeContext.Provider value={{ darkMode, setDarkMode, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) throw new Error('useTheme must be used within a ThemeProvider');
    return context;
}

export default ThemeContext;
