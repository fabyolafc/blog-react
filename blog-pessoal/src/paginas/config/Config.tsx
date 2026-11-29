import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import AtualizaUsuario from './AtualizaUsuario';
import './Config.css';

function Config() {
    const navigate = useNavigate();
    useAuth();

    return (
        <section className="page">
            <div className="container config-wrap">
                <div className="page-header">
                    <div>
                        <span className="eyebrow">ajustes do caderno</span>
                        <h1>Configurações</h1>
                    </div>
                </div>
                <div className="notebook spiral">
                    <span className="tape" aria-hidden="true" />
                    <AtualizaUsuario onSaved={() => navigate('/perfil')} onCancel={() => navigate('/perfil')} />
                </div>
            </div>
        </section>
    );
}

export default Config;
