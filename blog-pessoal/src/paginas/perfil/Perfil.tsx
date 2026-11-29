import React, { useCallback, useEffect, useState } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import User from '../../models/User';
import { buscaId } from '../../services/Service';
import { useAuth } from '../../hooks/useAuth';
import MeusPosts from '../../components/postagens/meusposts/MeusPosts';
import ModalPostagem from '../../components/postagens/modalPostagem/ModalPostagem';
import Modal from '../../components/ui/Modal';
import AtualizaUsuario from '../config/AtualizaUsuario';
import './Perfil.css';

function Perfil() {
  const { token, userId, header } = useAuth();
  const [user, setUser] = useState<User>({ id: 0, nome: '', usuario: '', senha: '', foto: '' });
  const [editando, setEditando] = useState(false);
  const fechar = useCallback(() => setEditando(false), []);

  useEffect(() => {
    if (!userId || token === '') return;
    buscaId(`/usuarios/${userId}`, setUser, header).catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, token]);

  const inicial = (user.nome || '?').charAt(0).toUpperCase();

  return (
    <section className="page">
      <div className="container">
        <div className="profile-card notebook">
          <span className="tape" aria-hidden="true" />
          <div className="profile-avatar">
            {user.foto ? <img src={user.foto} alt={user.nome} /> : <span>{inicial}</span>}
          </div>
          <div className="profile-info">
            <span className="eyebrow">este caderno pertence a</span>
            <h1>{user.nome || <span className="loading-dots">Carregando</span>}</h1>
            <p>{user.usuario}</p>
          </div>
          <div className="profile-actions">
            <button className="btn btn-outline" onClick={() => setEditando(true)}>
              <EditIcon /> Editar perfil
            </button>
            <ModalPostagem />
          </div>
        </div>

        <div className="page-header profile-posts-header">
          <div>
            <span className="eyebrow">escritas por mim</span>
            <h2>Minhas postagens</h2>
          </div>
        </div>
        <MeusPosts />
      </div>

      <Modal open={editando} onClose={fechar} title="Editar perfil">
        <AtualizaUsuario
          onCancel={fechar}
          onSaved={(u) => {
            setUser({ ...user, ...u });
            fechar();
          }}
        />
      </Modal>
    </section>
  );
}

export default Perfil;
