import React, { useCallback, useState } from 'react';
import CreateIcon from '@mui/icons-material/Create';
import Modal from '../../ui/Modal';
import CadastroPost from '../cadastroPost/CadastroPost';

interface ModalPostagemProps {
  className?: string;
}

function ModalPostagem({ className = 'btn btn-primary' }: ModalPostagemProps) {
  const [open, setOpen] = useState(false);
  const fechar = useCallback(() => setOpen(false), []);

  return (
    <>
      <button className={className} onClick={() => setOpen(true)}>
        <CreateIcon /> Nova postagem
      </button>
      <Modal open={open} onClose={fechar} title="Nova postagem">
        <CadastroPost onDone={fechar} />
      </Modal>
    </>
  );
}

export default ModalPostagem;
