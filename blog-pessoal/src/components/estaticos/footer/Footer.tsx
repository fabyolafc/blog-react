import React from 'react';
import { useSelector } from 'react-redux';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import { TokenState } from '../../../store/tokens/tokensReducer';
import './Footer.css';

const redes = [
    { href: 'https://www.instagram.com/fabyolacampos/', label: 'Instagram', icon: <InstagramIcon /> },
    { href: 'https://www.linkedin.com/in/fabyola-campos/', label: 'LinkedIn', icon: <LinkedInIcon /> },
    { href: 'https://github.com/fabyolafc', label: 'GitHub', icon: <GitHubIcon /> },
    { href: 'https://m.facebook.com/fabyola.campos.54', label: 'Facebook', icon: <FacebookIcon /> },
];

function Footer() {
    const token = useSelector<TokenState, TokenState['tokens']>((state) => state.tokens);

    if (token === '') return null;

    return (
        <footer className="footer">
            <div className="container footer-inner">
                <div className="footer-quote">
                    <p className="hand">“Um leitor vive mil vidas antes de morrer.”</p>
                    <span>— George R. R. Martin</span>
                </div>

                <div className="footer-social">
                    <span className="footer-label">Vamos conversar?</span>
                    <div className="footer-icons">
                        {redes.map((r) => (
                            <a key={r.label} href={r.href} target="_blank" rel="noreferrer" aria-label={r.label}>
                                {r.icon}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                © {new Date().getFullYear()} · Feito com café e páginas viradas por{' '}
                <a href="https://github.com/fabyolafc" target="_blank" rel="noreferrer">Fabyola Campos</a>
            </div>
        </footer>
    );
}

export default Footer;
