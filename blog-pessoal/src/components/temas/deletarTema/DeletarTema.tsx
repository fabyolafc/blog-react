import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Tema from '../../../models/Tema';
import { buscaId, deleteId } from '../../../services/Service';
import { useAuth } from '../../../hooks/useAuth';
import { notify } from '../../../utils/notify';
import ConfirmCard from '../../ui/ConfirmCard';

function DeletarTema() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { token, header } = useAuth();
  const [tema, setTema] = useState<Tema>();
  const [apagando, setApagando] = useState(false);

  useEffect(() => {
    if (id !== undefined && token !== '') {
      buscaId(`/temas/${id}`, setTema, header).catch(() => notify.error('Tema não encontrado.'));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, token]);

  async function sim() {
    setApagando(true);
    try {
      await deleteId(`/temas/${id}`, header);
      notify.success('Tema apagado.');
      navigate('/temas');
    } catch (error) {
      notify.error('Não foi possível apagar. Pode haver postagens usando este tema.');
      setApagando(false);
    }
  }

  return (
    <ConfirmCard
      titulo="Tirar este post-it do mural?"
      tipo="o tema"
      nome={tema?.descricao}
      carregando={apagando}
      onConfirm={sim}
      onCancel={() => navigate('/temas')}
    />
  );
}

export default DeletarTema;
