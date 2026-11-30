import React from 'react';
import { FOTO_AUTORA } from '../../utils/notify';
import ThemeToggle from '../../components/ui/ThemeToggle';

/** Lado "capa de livro" das telas de login e cadastro */
function AuthCover() {
    return (
        <aside className="auth-cover">
            <ThemeToggle className="floating" />
            <div className="auth-cover-inner">
                <div className="polaroid">
                    <span className="tape" aria-hidden="true" />
                    <img src={FOTO_AUTORA} alt="Foto de Fabyola Campos" />
                    <span className="polaroid-caption">a autora deste caderno ✿</span>
                </div>

                <h2 className="auth-cover-title">
                    Faby <span>blog</span>
                </h2>
                <p className="auth-cover-text">
                    Um caderno aberto de ideias, leituras, tecnologia e pensamentos do dia a dia.
                </p>

                {/* pilha de livros decorativa */}
                <svg className="books" viewBox="0 0 220 90" aria-hidden="true">
                    <rect x="10" y="62" width="200" height="22" rx="3" fill="#6f8f6a" />
                    <rect x="10" y="62" width="200" height="4" fill="rgba(0,0,0,.12)" />
                    <rect x="26" y="40" width="170" height="22" rx="3" fill="#f3ead8" />
                    <rect x="34" y="47" width="60" height="3" rx="1.5" fill="#8c1c2c" />
                    <rect x="18" y="18" width="150" height="22" rx="3" fill="#c9a46a" />
                    <rect x="26" y="25" width="40" height="3" rx="1.5" fill="#fbf6ec" />
                    <path d="M150 18 v16 l5 -4 l5 4 V18z" fill="#8c1c2c" />
                </svg>
            </div>
        </aside>
    );
}

export default AuthCover;
