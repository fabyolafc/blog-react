import React from 'react';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import './ConfirmCard.css';

interface ConfirmCardProps {
    titulo: string;
    tipo: string;
    nome?: string;
    carregando?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

function ConfirmCard({ titulo, tipo, nome, carregando, onConfirm, onCancel }: ConfirmCardProps) {
    return (
        <section className="page">
            <div className="container confirm-wrap">
                <div className="confirm-card notebook">
                    <span className="tape" aria-hidden="true" />
                    <div className="confirm-icon"><DeleteOutlineIcon /></div>
                    <h1>{titulo}</h1>
                    <p>
                        Você está prestes a apagar {tipo}{' '}
                        <strong className="highlight">{nome || '...'}</strong>. Isso não pode ser desfeito.
                    </p>
                    <div className="form-actions confirm-actions">
                        <button className="btn btn-ghost" onClick={onCancel}>Não, manter</button>
                        <button className="btn btn-danger" onClick={onConfirm} disabled={carregando}>
                            {carregando ? <span className="loading-dots">Apagando</span> : 'Sim, apagar'}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ConfirmCard;
