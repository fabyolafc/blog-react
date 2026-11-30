import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { TokenState } from '../../store/tokens/tokensReducer';
import './NaoEncontrada.css';

function NaoEncontrada() {
    const token = useSelector<TokenState, TokenState['tokens']>((state) => state.tokens);
    const destino = token ? '/home' : '/login';

    return (
        <section className="nf">
            <div className="nf-page notebook">
                <span className="tape" aria-hidden="true" />
                <span className="nf-code">404</span>
                <h1>Essa página foi arrancada do caderno</h1>
                <p>O endereço que você tentou abrir não existe ou mudou de lugar.</p>
                <Link to={destino} className="btn btn-primary">
                    {token ? 'Voltar para o início' : 'Ir para o login'}
                </Link>
            </div>
        </section>
    );
}

export default NaoEncontrada;
