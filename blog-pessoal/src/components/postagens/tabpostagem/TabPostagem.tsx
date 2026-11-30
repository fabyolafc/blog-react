import React, { useState } from 'react';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import ListaPostagem from '../listapostagem/ListaPostagem';
import { FOTO_AUTORA } from '../../../utils/notify';
import './TabPostagem.css';

const abas = [
  { id: 'posts', label: 'Últimas postagens' },
  { id: 'sobre', label: 'Sobre mim' },
];

const gostos = ['📚 Livros', '☕ Café', '💻 Tecnologia', '✍️ Escrever', '🌿 Plantas'];

function TabPostagem() {
  const [aba, setAba] = useState('posts');

  return (
    <section className="tabs-section">
      <div className="notebook-tabs" role="tablist">
        {abas.map((a) => (
          <button
            key={a.id}
            role="tab"
            aria-selected={aba === a.id}
            className={`notebook-tab ${aba === a.id ? 'active' : ''}`}
            onClick={() => setAba(a.id)}
          >
            {a.label}
          </button>
        ))}
      </div>

      <div className="tab-panel" role="tabpanel">
        {aba === 'posts' ? (
          <ListaPostagem embedded />
        ) : (
          <div className="about">
            <div className="about-photo">
              <div className="polaroid about-polaroid">
                <span className="tape" aria-hidden="true" />
                <img src={FOTO_AUTORA} alt="Fabyola Campos" />
                <span className="polaroid-caption">Fabyola ♡</span>
              </div>
            </div>

            <div className="about-text notebook">
              <span className="eyebrow">querido diário,</span>
              <h2>
                Olá, me chamo <span className="highlight">Fabyola</span>!
              </h2>
              <p>
                Sou dedicada e esforçada, sempre em busca de crescimento. Apaixonada por tecnologia, busco
                constantemente evoluir e me aprimorar. Tenho um apreço especial por novas experiências e encaro
                cada desafio como uma oportunidade de aprendizado.
              </p>
              <p>
                Acredito que o conhecimento é a chave para o sucesso — e boa parte dele mora nas páginas de um
                bom livro. Estou pronta para os desafios que a tecnologia e a vida me reservam, sempre em busca
                de superar expectativas e alcançar novos patamares.
              </p>
              <ul className="about-likes">
                {gostos.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
              <a
                className="btn btn-primary about-portfolio"
                href="https://fabyola.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WorkOutlineIcon fontSize="small" /> Conheça meu portfólio
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default TabPostagem;
