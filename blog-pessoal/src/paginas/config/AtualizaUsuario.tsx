import React, { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { buscaId, put } from '../../services/Service';
import { useAuth } from '../../hooks/useAuth';
import { notify } from '../../utils/notify';
import User from '../../models/User';

interface AtualizaUsuarioProps {
    onSaved?: (user: User) => void;
    onCancel?: () => void;
}

function AtualizaUsuario({ onSaved, onCancel }: AtualizaUsuarioProps) {
    const { token, userId, header } = useAuth(false);
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [salvando, setSalvando] = useState(false);
    const [user, setUser] = useState<User>({ id: 0, nome: '', usuario: '', senha: '', foto: '' });

    useEffect(() => {
        if (!userId || token === '') return;
        buscaId(`/usuarios/${userId}`, (dados: User) => setUser({ ...dados, senha: '' }), header).catch(() =>
            notify.error('Não foi possível carregar seus dados.')
        );
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [userId, token]);

    function updatedModel(e: ChangeEvent<HTMLInputElement>) {
        setUser({ ...user, [e.target.name]: e.target.value });
    }

    async function onSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (user.senha.length < 8) {
            notify.warn('A senha precisa ter no mínimo 8 caracteres.');
            return;
        }
        if (confirmarSenha !== user.senha) {
            notify.warn('As senhas devem ser iguais.');
            return;
        }

        setSalvando(true);
        try {
            const dados = { ...user, postagem: null };
            let salvo: User = dados;
            await put('/usuarios/atualizar', dados, (r: User) => (salvo = r), header);
            notify.success('Perfil atualizado!');
            setConfirmarSenha('');
            setUser({ ...salvo, senha: '' });
            if (onSaved) onSaved(salvo);
        } catch (error) {
            notify.error('Não foi possível atualizar o perfil.');
        } finally {
            setSalvando(false);
        }
    }

    return (
        <form onSubmit={onSubmit}>
            <span className="eyebrow">atualizando a ficha</span>
            <h2 className="post-form-title">Editar perfil</h2>

            <div className="field">
                <label htmlFor="nome">Nome</label>
                <input id="nome" name="nome" value={user.nome} onChange={updatedModel} required />
            </div>
            <div className="field">
                <label htmlFor="email">E-mail</label>
                <input id="email" value={user.usuario} disabled />
                <span className="hint">O e-mail não pode ser alterado.</span>
            </div>
            <div className="field">
                <label htmlFor="foto">Foto (link)</label>
                <input id="foto" name="foto" type="url" placeholder="https://..." value={user.foto || ''} onChange={updatedModel} />
            </div>
            <div className="field-row">
                <div className="field">
                    <label htmlFor="senha">Nova senha</label>
                    <input id="senha" name="senha" type="password" placeholder="mín. 8 caracteres" autoComplete="new-password" value={user.senha} onChange={updatedModel} required />
                </div>
                <div className="field">
                    <label htmlFor="confirmarSenha">Confirmar senha</label>
                    <input id="confirmarSenha" type="password" autoComplete="new-password" value={confirmarSenha} onChange={(e) => setConfirmarSenha(e.target.value)} required />
                </div>
            </div>

            <div className="form-actions">
                {onCancel && (
                    <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancelar</button>
                )}
                <button type="submit" className="btn btn-primary" disabled={salvando}>
                    {salvando ? <span className="loading-dots">Salvando</span> : 'Salvar alterações'}
                </button>
            </div>
        </form>
    );
}

export default AtualizaUsuario;
