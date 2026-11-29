import React, { useEffect } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import './Modal.css';

interface ModalProps {
    open: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
}

function Modal({ open, onClose, title, children }: ModalProps) {
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div
                className="modal-sheet notebook spiral"
                role="dialog"
                aria-modal="true"
                aria-label={title}
                onClick={(e) => e.stopPropagation()}
            >
                <span className="tape" aria-hidden="true" />
                <button className="modal-close" onClick={onClose} aria-label="Fechar">
                    <CloseIcon />
                </button>
                {children}
            </div>
        </div>
    );
}

export default Modal;
