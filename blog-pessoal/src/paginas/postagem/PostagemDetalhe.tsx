import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import Postagem from '../../models/Postagem';
import { buscaId } from '../../services/Service';
import { useAuth } from '../../hooks/useAuth';
import { formatDate, formatTime, tempoLeitura } from '../../utils/notify';
import { stickers } from '../../components/postagens/postCard/PostCard';
import './PostagemDetalhe.css';

function PostagemDetalhe() {
    const { id } = useParams<{ id: string }>();
    const { token, userId, header } = useAuth();
    const [post, setPost] = useState<Postagem | null>(null);
    const [estado, setEstado] = useState<'carregando' | 'ok' | 'erro'>('carregando');

    useEffect(() => {
        if (!id || token === '') return;
        setEstado('carregando');
        buscaId(`/postagens/${id}`, setPost, header)
            .then(() => setEstado('ok'))
            .catch(() => setEstado('erro'));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id, token]);

    useEffect(() => {
        if (post?.titulo) document.title = `${post.titulo} · Faby Blog`;
        return () => {
            document.title = 'Faby Blog';
        };
    }, [post?.titulo]);

    if (estado === 'carregando') {
        return (
            <section className="page">
                <div className="empty">
                    <span className="hand loading-dots">Abrindo a página</span>
                </div>
            </section>
        );
    }

    if (estado === 'erro' || !post) {
        return (
            <section className="page">
                <div className="container empty">
                    <span className="hand">Essa página não foi encontrada…</span>
                    <p>Talvez ela tenha sido arrancada do caderno.</p>
                    <Link to="/posts" className="btn btn-primary">Ver todas as postagens</Link>
                </div>
            </section>
        );
    }

    const souAutora = post.usuario?.id !== undefined && String(post.usuario.id) === userId;
    const nome = post.usuario?.nome || 'Anônimo';
    const sticker = stickers[(post.tema?.id ?? 0) % stickers.length];

    return (
        <section className="page">
            <div className="container leitura-wrap">
                <Link to="/posts" className="btn btn-ghost btn-sm voltar">
                    <ArrowBackIcon /> Voltar para as postagens
                </Link>

                <article className="leitura notebook spiral">
                    <span className="tape" aria-hidden="true" />

                    <div className="leitura-meta">
                        {post.tema?.descricao && <span className={`post-tag ${sticker}`}>#{post.tema.descricao}</span>}
                        <span>{tempoLeitura(post.texto)}</span>
                    </div>

                    <h1 className="leitura-titulo">{post.titulo}</h1>

                    <div className="leitura-autor">
                        {post.usuario?.foto ? (
                            <img src={post.usuario.foto} alt="" className="avatar" />
                        ) : (
                            <span className="avatar avatar-fallback">{nome.charAt(0).toUpperCase()}</span>
                        )}
                        <div>
                            <strong>{nome}</strong>
                            <span>
                                {formatDate(post.data)}
                                {formatTime(post.data) && ` · às ${formatTime(post.data)}`}
                            </span>
                        </div>
                    </div>

                    <div className="leitura-texto">{post.texto}</div>

                    <footer className="leitura-fim">
                        <span className="hand">fim ✿</span>
                        {souAutora && (
                            <div className="leitura-acoes">
                                <Link to={`/formularioPostagem/${post.id}`} className="btn btn-outline btn-sm">
                                    <EditIcon /> Editar
                                </Link>
                                <Link to={`/deletarPostagem/${post.id}`} className="btn btn-ghost btn-sm">
                                    <DeleteOutlineIcon /> Apagar
                                </Link>
                            </div>
                        )}
                    </footer>
                </article>
            </div>
        </section>
    );
}

export default PostagemDetalhe;
