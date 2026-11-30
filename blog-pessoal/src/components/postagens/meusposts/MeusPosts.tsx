import React, { useState, useEffect } from 'react';
import Postagem from '../../../models/Postagem';
import User from '../../../models/User';
import { buscaId } from '../../../services/Service';
import { useAuth } from '../../../hooks/useAuth';
import PostCard from '../postCard/PostCard';
import ModalPostagem from '../modalPostagem/ModalPostagem';
import '../postCard/PostCard.css';

type UserComPosts = Omit<User, 'postagem'> & { postagem?: Postagem[] | null };

function MeusPosts() {
  const { token, userId, header } = useAuth(false);
  const [user, setUser] = useState<UserComPosts | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    if (!userId || token === '') return;
    setCarregando(true);
    buscaId(`/usuarios/${userId}`, setUser, header)
      .catch(() => setUser(null))
      .finally(() => setCarregando(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, token]);

  const posts = [...(user?.postagem || [])].sort(
    (a, b) => new Date(b.data).getTime() - new Date(a.data).getTime()
  );

  if (carregando) {
    return (
      <div className="empty">
        <span className="hand loading-dots">Procurando suas páginas</span>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="empty">
        <span className="hand">Seu caderno ainda está em branco</span>
        <p>Escreva a sua primeira postagem!</p>
        <ModalPostagem />
      </div>
    );
  }

  return (
    <div className="post-grid">
      {posts.map((post, i) => (
        <PostCard key={post.id} post={post} index={i} autorNome={user?.nome} autorFoto={user?.foto} souAutora />
      ))}
    </div>
  );
}

export default MeusPosts;
