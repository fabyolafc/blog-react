import React from 'react';
import { Link } from 'react-router-dom';
import EditIcon from '@mui/icons-material/Edit';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import Postagem from '../../../models/Postagem';
import { formatDate, formatTime } from '../../../utils/notify';
import './PostCard.css';

const stickers = ['sticky-yellow', 'sticky-pink', 'sticky-green', 'sticky-blue'];

interface PostCardProps {
    post: Postagem;
    autorNome?: string;
    autorFoto?: string;
    index?: number;
}

function PostCard({ post, autorNome, autorFoto, index = 0 }: PostCardProps) {
    const nome = autorNome || post.usuario?.nome || 'Anônimo';
    const foto = autorFoto || post.usuario?.foto;
    const sticker = stickers[(post.tema?.id ?? index) % stickers.length];

    return (
        <article className="post-card" style={{ ['--tilt' as any]: `${index % 2 === 0 ? -0.6 : 0.6}deg` }}>
            <span className="tape" aria-hidden="true" />

            <header className="post-card-head">
                {post.tema?.descricao && (
                    <span className={`post-tag ${sticker}`}>#{post.tema.descricao}</span>
                )}
                <time className="post-date" dateTime={post.data}>
                    {formatDate(post.data)}
                </time>
            </header>

            <h3 className="post-title">{post.titulo}</h3>
            <p className="post-text">{post.texto}</p>

            <footer className="post-card-foot">
                <div className="post-author">
                    {foto ? (
                        <img src={foto} alt="" className="avatar" onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')} />
                    ) : (
                        <span className="avatar avatar-fallback">{nome.charAt(0).toUpperCase()}</span>
                    )}
                    <div>
                        <strong>{nome}</strong>
                        <span>{formatTime(post.data) && `às ${formatTime(post.data)}`}</span>
                    </div>
                </div>

                <div className="post-actions">
                    <Link to={`/formularioPostagem/${post.id}`} className="icon-btn" aria-label="Editar postagem" title="Editar">
                        <EditIcon />
                    </Link>
                    <Link to={`/deletarPostagem/${post.id}`} className="icon-btn icon-btn-danger" aria-label="Apagar postagem" title="Apagar">
                        <DeleteOutlineIcon />
                    </Link>
                </div>
            </footer>
        </article>
    );
}

export default PostCard;
