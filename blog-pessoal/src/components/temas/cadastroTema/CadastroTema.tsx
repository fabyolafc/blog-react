import React, { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Tema from '../../../models/Tema';
import { buscaId, post, put } from '../../../services/Service';
import { useAuth } from '../../../hooks/useAuth';
import { notify } from '../../../utils/notify';
import './CadastroTema.css';

function CadastroTema() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const { token, header } = useAuth();
    const [salvando, setSalvando] = useState(false);
    const [tema, setTema] = useState<Tema>({ id: 0, descricao: '' });

    useEffect(() => {
        if (id !== undefined && token !== '') {
            buscaId(`/temas/${id}`, setTema, header).catch(() => notify.error('Tema não encontrado.'));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id, token]);

    function updatedTema(e: ChangeEvent<HTMLInputElement>) {
        setTema({ ...tema, [e.target.name]: e.target.value });
    }

    async function onSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (tema.descricao.trim().length < 3) {
            notify.warn('O tema precisa ter pelo menos 3 caracteres.');
            return;
        }

        setSalvando(true);
        try {
            if (id !== undefined) {
                await put('/temas', tema, setTema, header);
                notify.success('Tema atualizado!');
            } else {
                await post('/temas', tema, setTema, header);
                notify.success('Tema criado!');
            }
            navigate('/temas');
        } catch (error) {
            notify.error('Não foi possível salvar o tema.');
        } finally {
            setSalvando(false);
        }
    }

    return (
        <section className="page">
            <div className="container tema-form-wrap">
                <form onSubmit={onSubmit} className="sticky sticky-yellow tema-form">
                    <span className="pin" aria-hidden="true" />
                    <span className="eyebrow">{id ? 'reescrevendo o post-it' : 'um novo post-it'}</span>
                    <h1>{id ? 'Editar tema' : 'Novo tema'}</h1>

                    <div className="field">
                        <label htmlFor="descricao">Descrição</label>
                        <input
                            id="descricao"
                            name="descricao"
                            placeholder="ex.: livros, tecnologia, viagens..."
                            value={tema.descricao}
                            onChange={updatedTema}
                            autoFocus
                        />
                    </div>

                    <div className="form-actions">
                        <Link to="/temas" className="btn btn-ghost">Cancelar</Link>
                        <button type="submit" className="btn btn-primary" disabled={salvando}>
                            {salvando ? <span className="loading-dots">Salvando</span> : 'Salvar tema'}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}

export default CadastroTema;
