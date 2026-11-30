import React, { useEffect, useState } from 'react';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import './ThemeToggle.css';

const CHAVE = 'fabyblog:tema';
type Tema = 'light' | 'dark';

function temaInicial(): Tema {
    const atual = document.documentElement.getAttribute('data-theme');
    return atual === 'dark' ? 'dark' : 'light';
}

interface ThemeToggleProps {
    className?: string;
}

function ThemeToggle({ className = '' }: ThemeToggleProps) {
    const [tema, setTema] = useState<Tema>(temaInicial);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', tema);
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', tema === 'dark' ? '#1c1714' : '#8c1c2c');
        try {
            localStorage.setItem(CHAVE, tema);
        } catch (e) {
            // ignora
        }
    }, [tema]);

    const escuro = tema === 'dark';

    return (
        <button
            type="button"
            className={`theme-toggle ${className}`}
            onClick={() => setTema(escuro ? 'light' : 'dark')}
            aria-label={escuro ? 'Ativar modo claro' : 'Ativar modo noturno'}
            title={escuro ? 'Modo claro' : 'Modo noturno (leitura)'}
        >
            {escuro ? <LightModeIcon /> : <DarkModeIcon />}
        </button>
    );
}

export default ThemeToggle;
