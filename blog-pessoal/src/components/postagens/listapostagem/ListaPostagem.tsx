import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import Postagem from '../../../models/Postagem';
import { busca } from '../../../services/Service';
import { useAuth } from '../../../hooks/useAuth';
import PostCard from '../postCard/PostCard';
import '../postCard/PostCard.css';

interface ListaPostagemProps {
  /** quando true, mostra só a grade (usado dentro da Home) */
  embedded?: boolean;
}

function ListaPostagem({ embedded = false }: ListaPostagemProps) {
  const { token, header } = useAuth(!embedded);
  const [posts, setPosts] = useState<Postagem[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [filtro, setFiltro] = useState<string>('todos');

  useEffect(() => {
    if (token === '') return;
    setCarregando(true);
    busca('/postagens', setPosts, header)
      .catch(() => setPosts([]))
      .finally(() => setCarregando(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const temas = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tema?.descricao && set.add(p.tema.descricao));
    return Array.from(set);
  }, [posts]);

  const visiveis = useMemo(() => {
    const ordenados = [...posts].sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime());
    return filtro === 'todos' ? ordenados : ordenados.filter((p) => p.tema?.descricao === filtro);
  }, [posts, filtro]);

  const conteudo = (
    <>
      {temas.length > 0 && (
        <div className="chips" role="group" aria-label="Filtrar por tema">
          <button className={`chip ${filtro === 'todos' ? 'active' : ''}`} onClick={() => setFiltro('todos')}>
            Todos
          </button>
          {temas.map((t) => (
            <button key={t} className={`chip ${filtro === t ? 'active' : ''}`} onClick={() => setFiltro(t)}>
              #{t}
            </button>
          ))}
        </div>
      )}

      {carregando ? (
        <div className="empty">
          <span className="hand loading-dots">Folheando o caderno</span>
        </div>
      ) : visiveis.length === 0 ? (
        <div className="empty">
          <span className="hand">Nenhuma página escrita ainda…</span>
          <p>Que tal começar a primeira?</p>
          <Link to="/formularioPostagem" className="btn btn-primary">
            <AddIcon /> Escrever postagem
          </Link>
        </div>
      ) : (
        <div className="post-grid">
          {visiveis.map((post, i) => (
            <PostCard key={post.id} post={post} index={i} />
          ))}
        </div>
      )}
    </>
  );

  if (embedded) return conteudo;

  return (
    <section className="page">
      <div className="container">
        <div className="page-header">
          <div>
            <span className="eyebrow">todas as páginas</span>
            <h1>Postagens</h1>
          </div>
          <Link to="/formularioPostagem" className="btn btn-primary">
            <AddIcon /> Nova postagem
          </Link>
        </div>
        {conteudo}
      </div>
    </section>
  );
}

export default ListaPostagem;
