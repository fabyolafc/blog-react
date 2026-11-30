import React, { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Tema from '../../../models/Tema';
import Postagem from '../../../models/Postagem';
import { busca, buscaId, post, put } from '../../../services/Service';
import { useAuth } from '../../../hooks/useAuth';
import { notify } from '../../../utils/notify';
import './CadastroPost.css';

function lerRascunho(chave: string): Partial<Postagem> | null {
    try {
        const salvo = localStorage.getItem(chave);
        if (!salvo) return null;
        const { titulo = '', texto = '', tema = null } = JSON.parse(salvo);
        return titulo || texto ? { titulo, texto, tema } : null;
    } catch (e) {
        return null;
    }
}

const MIN_TITULO = 5;
const MIN_TEXTO = 10;

function Contador({ valor, minimo }: { valor: string; minimo: number }) {
    const n = valor.trim().length;
    const ok = n >= minimo;
    return (
        <span className={`hint contador ${ok ? 'ok' : ''}`}>
            {n} caracteres {ok ? '✓' : `· mínimo ${minimo}`}
        </span>
    );
}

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

    const chaveRascunho = `fabyblog:rascunho:${userId}`;
    const [postagem, setPostagem] = useState<Postagem>(() => {
        const base: Postagem = { id: 0, titulo: '', texto: '', data: '', tema: null, usuario: null };
        return editando ? base : { ...base, ...lerRascunho(chaveRascunho) };
    });
    const [temRascunho, setTemRascunho] = useState(() => !editando && lerRascunho(chaveRascunho) !== null);

    // rascunho automático (apenas para postagens novas)
    useEffect(() => {
        if (editando) return;
        const { titulo, texto, tema } = postagem;
        try {
            if (titulo || texto) {
                localStorage.setItem(chaveRascunho, JSON.stringify({ titulo, texto, tema }));
                setTemRascunho(true);
            } else {
                localStorage.removeItem(chaveRascunho);
                setTemRascunho(false);
            }
        } catch (e) {
            // sem localStorage: segue sem rascunho
        }
    }, [postagem, editando, chaveRascunho]);

    function descartarRascunho() {
        setPostagem({ ...postagem, titulo: '', texto: '', tema: null });
    }

    useEffect(() => {
        if (token === '') return;
        busca('/temas', (lista: Tema[]) => {
            setTemas(lista);
            // tema do rascunho pode ter sido apagado
            setPostagem((atual) =>
                atual.tema && !lista.some((t) => t.id === atual.tema?.id) ? { ...atual, tema: null } : atual
            );
        }, header).catch(() => setTemas([]));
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

        if (postagem.titulo.trim().length < MIN_TITULO) {
            notify.warn(`O título precisa ter pelo menos ${MIN_TITULO} caracteres.`);
            return;
        }
        if (postagem.texto.trim().length < MIN_TEXTO) {
            notify.warn(`O texto precisa ter pelo menos ${MIN_TEXTO} caracteres.`);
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
                await post('/postagens', dados, () => undefined, header);
                try {
                    localStorage.removeItem(chaveRascunho);
                } catch (e) {
                    // ignora
                }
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

            {temRascunho && (
                <div className="rascunho">
                    <span>📝 Rascunho salvo automaticamente neste navegador.</span>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={descartarRascunho}>
                        Descartar
                    </button>
                </div>
            )}

            <div className="field">
                <label htmlFor="titulo">Título</label>
                <input id="titulo" name="titulo" placeholder="Dê um nome à sua ideia" value={postagem.titulo} onChange={updated} />
                <Contador valor={postagem.titulo} minimo={MIN_TITULO} />
            </div>

            <div className="field">
                <label htmlFor="texto">Texto</label>
                <textarea id="texto" name="texto" placeholder="Escreva aqui o que está pensando..." value={postagem.texto} onChange={updated} />
                <Contador valor={postagem.texto} minimo={MIN_TEXTO} />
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
