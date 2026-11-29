import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import Tema from '../../../models/Tema';
import { busca } from '../../../services/Service';
import { useAuth } from '../../../hooks/useAuth';
import './ListaTema.css';

const cores = ['sticky-yellow', 'sticky-pink', 'sticky-green', 'sticky-blue'];

function ListaTema() {
  const { token, header } = useAuth();
  const [temas, setTemas] = useState<Tema[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    if (token === '') return;
    setCarregando(true);
    busca('/temas', setTemas, header)
      .catch(() => setTemas([]))
      .finally(() => setCarregando(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return (
    <section className="page">
      <div className="container">
        <div className="page-header">
          <div>
            <span className="eyebrow">o mural de assuntos</span>
            <h1>Temas</h1>
          </div>
          <Link to="/formularioTema" className="btn btn-primary">
            <AddIcon /> Novo tema
          </Link>
        </div>

        {carregando ? (
          <div className="empty">
            <span className="hand loading-dots">Organizando o mural</span>
          </div>
        ) : temas.length === 0 ? (
          <div className="empty">
            <span className="hand">O mural está vazio…</span>
            <p>Crie um tema para organizar as suas postagens.</p>
            <Link to="/formularioTema" className="btn btn-primary">
              <AddIcon /> Criar tema
            </Link>
          </div>
        ) : (
          <div className="sticky-board">
            {temas.map((tema, i) => (
              <article
                key={tema.id}
                className={`sticky ${cores[tema.id % cores.length]}`}
                style={{ ['--tilt' as any]: `${[-2, 1.5, -1, 2][i % 4]}deg` }}
              >
                <span className="pin" aria-hidden="true" />
                <span className="sticky-label">tema</span>
                <h2 className="sticky-title">{tema.descricao}</h2>
                <div className="sticky-actions">
                  <Link to={`/formularioTema/${tema.id}`} className="icon-btn" aria-label="Editar tema" title="Editar">
                    <EditIcon />
                  </Link>
                  <Link to={`/deletarTema/${tema.id}`} className="icon-btn icon-btn-danger" aria-label="Apagar tema" title="Apagar">
                    <DeleteOutlineIcon />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default ListaTema;
