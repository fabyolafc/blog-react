import React, { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Tema from '../../../models/Tema';
import Postagem from '../../../models/Postagem';
import { busca, buscaId, post, put } from '../../../services/Service';
import { useAuth } from '../../../hooks/useAuth';
import { notify } from '../../../utils/notify';
import './CadastroPost.css';

interface CadastroPostProps {
    /** quando usado dentro do modal: fecha o modal ao terminar */
    onDone?: () => void;
}

function CadastroPost({ onDone }: CadastroPostProps) {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const { token, userId, header } = useAuth(!onDone);
    const [temas, setTemas] = useState<Tema[]>([]);
    const [salvando, setSalvando] = useState(false);
    const editando = id !== undefined && !onDone;

    const [postagem, setPostagem] = useState<Postagem>({
        id: 0,
        titulo: '',
        texto: '',
        data: '',
        tema: null,
        usuario: null,
    });

    useEffect(() => {
        if (token === '') return;
        busca('/temas', setTemas, header).catch(() => setTemas([]));
        if (editando) {
            buscaId(`/postagens/${id}`, setPostagem, header).catch(() =>
                notify.error('Não foi possível carregar a postagem.')
            );
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id, token]);

    function updated(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setPostagem({ ...postagem, [e.target.name]: e.target.value });
    }

    function selecionarTema(e: ChangeEvent<HTMLSelectElement>) {
        const tema = temas.find((t) => t.id === Number(e.target.value)) || null;
        setPostagem({ ...postagem, tema });
    }

    async function onSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (postagem.titulo.trim().length < 5) {
            notify.warn('O título precisa ter pelo menos 5 caracteres.');
            return;
        }
        if (postagem.texto.trim().length < 10) {
            notify.warn('O texto precisa ter pelo menos 10 caracteres.');
            return;
        }
        if (!postagem.tema) {
            notify.warn('Escolha um tema para a postagem.');
            return;
        }

        const dados: Postagem = {
            ...postagem,
            usuario: { id: +userId, nome: '', usuario: '', senha: '', foto: '' },
        };

        setSalvando(true);
        try {
            if (editando) {
                await put('/postagens', dados, setPostagem, header);
                notify.success('Postagem atualizada!');
            } else {
                await post('/postagens', dados, setPostagem, header);
                notify.success('Nova página escrita com sucesso!');
            }
            if (onDone) onDone();
            navigate('/posts');
        } catch (error) {
            notify.error('Não foi possível salvar a postagem.');
        } finally {
            setSalvando(false);
        }
    }

    const formulario = (
        <form onSubmit={onSubmit} className="post-form">
            <span className="eyebrow">{editando ? 'reescrevendo uma página' : 'página em branco'}</span>
            <h2 className="post-form-title">{editando ? 'Editar postagem' : 'Nova postagem'}</h2>

            <div className="field">
                <label htmlFor="titulo">Título</label>
                <input id="titulo" name="titulo" placeholder="Dê um nome à sua ideia" value={postagem.titulo} onChange={updated} />
                <span className="hint">Mínimo de 5 caracteres</span>
            </div>

            <div className="field">
                <label htmlFor="texto">Texto</label>
                <textarea id="texto" name="texto" placeholder="Escreva aqui o que está pensando..." value={postagem.texto} onChange={updated} />
                <span className="hint">Mínimo de 10 caracteres</span>
            </div>

            <div className="field">
                <label htmlFor="tema">Tema</label>
                <select id="tema" value={postagem.tema?.id ?? ''} onChange={selecionarTema}>
                    <option value="" disabled>
                        {temas.length ? 'Escolha um tema' : 'Nenhum tema cadastrado'}
                    </option>
                    {temas.map((t) => (
                        <option key={t.id} value={t.id}>
                            {t.descricao}
                        </option>
                    ))}
                </select>
                {temas.length === 0 && (
                    <span className="hint">
                        Crie um tema primeiro em <Link to="/formularioTema" onClick={onDone}>Novo tema</Link>.
                    </span>
                )}
            </div>

            <div className="form-actions">
                {onDone ? (
                    <button type="button" className="btn btn-ghost" onClick={onDone}>Cancelar</button>
                ) : (
                    <Link to="/posts" className="btn btn-ghost">Cancelar</Link>
                )}
                <button type="submit" className="btn btn-primary" disabled={salvando}>
                    {salvando ? <span className="loading-dots">Salvando</span> : editando ? 'Salvar alterações' : 'Publicar'}
                </button>
            </div>
        </form>
    );

    if (onDone) return formulario;

    return (
        <section className="page">
            <div className="container form-page">
                <div className="notebook spiral">
                    <span className="tape" aria-hidden="true" />
                    {formulario}
                </div>
            </div>
        </section>
    );
}

export default CadastroPost;
