import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Postagem from '../../../models/Postagem';
import { buscaId, deleteId } from '../../../services/Service';
import { useAuth } from '../../../hooks/useAuth';
import { notify } from '../../../utils/notify';
import ConfirmCard from '../../ui/ConfirmCard';

function DeletarPostagem() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { token, header } = useAuth();
  const [post, setPost] = useState<Postagem>();
  const [apagando, setApagando] = useState(false);

  useEffect(() => {
    if (id !== undefined && token !== '') {
      buscaId(`/postagens/${id}`, setPost, header).catch(() => notify.error('Postagem não encontrada.'));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, token]);

  async function sim() {
    setApagando(true);
    try {
      await deleteId(`/postagens/${id}`, header);
      notify.success('Postagem apagada.');
      navigate('/posts');
    } catch (error) {
      notify.error('Não foi possível apagar a postagem.');
      setApagando(false);
    }
  }

  return (
    <ConfirmCard
      titulo="Arrancar esta página?"
      tipo="a postagem"
      nome={post?.titulo}
      carregando={apagando}
      onConfirm={sim}
      onCancel={() => navigate('/posts')}
    />
  );
}

export default DeletarPostagem;
