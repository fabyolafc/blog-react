import React from 'react';
import { Link } from 'react-router-dom';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import TabPostagem from '../../components/postagens/tabpostagem/TabPostagem';
import ModalPostagem from '../../components/postagens/modalPostagem/ModalPostagem';
import { useAuth } from '../../hooks/useAuth';
import { FOTO_AUTORA } from '../../utils/notify';
import './Home.css';

function saudacao() {
    const h = new Date().getHours();
    if (h < 12) return 'bom dia';
    if (h < 18) return 'boa tarde';
    return 'boa noite';
}

function Home() {
    useAuth();

    return (
        <>
            <section className="hero">
                <div className="container hero-inner">
                    <div className="hero-text">
                        <span className="hand hero-hello">Olá, {saudacao()}! ✿</span>
                        <h1>
                            Um caderno aberto para <span className="highlight">ideias</span>,{' '}
                            <span className="highlight">leituras</span> e pensamentos.
                        </h1>
                        <p>
                            Pegue um café, escolha uma página e fique à vontade. Aqui você pode ler, escrever e
                            compartilhar o que anda passando pela sua cabeça.
                        </p>
                        <div className="hero-actions">
                            <ModalPostagem />
                            <Link to="/posts" className="btn btn-outline">
                                <MenuBookIcon /> Ver postagens
                            </Link>
                        </div>
                    </div>

                    <div className="hero-art" aria-hidden="true">
                        <div className="hero-book">
                            <div className="hero-page hero-page-left">
                                <span className="hand">capítulo 1</span>
                                <span className="line" />
                                <span className="line" />
                                <span className="line short" />
                                <span className="line" />
                                <span className="line short" />
                            </div>
                            <div className="hero-page hero-page-right">
                                <div className="polaroid hero-polaroid">
                                    <span className="tape" />
                                    <img src={FOTO_AUTORA} alt="" />
                                </div>
                            </div>
                        </div>
                        <div className="sticky-note">
                            livros,<br />café &amp;<br />código ♡
                        </div>
                    </div>
                </div>
            </section>

            <div className="container home-content">
                <TabPostagem />
            </div>
        </>
    );
}

export default Home;
