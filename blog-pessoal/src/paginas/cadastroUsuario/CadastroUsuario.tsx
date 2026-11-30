import React, { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { TokenState } from '../../store/tokens/tokensReducer';
import User from '../../models/User';
import { cadastroUsuario } from '../../services/Service';
import { notify } from '../../utils/notify';
import AuthCover from '../login/AuthCover';
import '../login/Login.css';

const vazio: User = { id: 0, nome: '', usuario: '', foto: '', senha: '' };

function CadastroUsuario() {
    const navigate = useNavigate();
    const token = useSelector<TokenState, TokenState['tokens']>((state) => state.tokens);
    const [carregando, setCarregando] = useState(false);
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [user, setUser] = useState<User>(vazio);
    const [userResult, setUserResult] = useState<User>(vazio);

    // já logado(a): não precisa se cadastrar
    useEffect(() => {
        if (token !== '') navigate('/home');
    }, [token, navigate]);

    useEffect(() => {
        if (userResult.id !== 0) {
            navigate('/login');
        }
    }, [userResult, navigate]);

    function updatedModel(e: ChangeEvent<HTMLInputElement>) {
        setUser({ ...user, [e.target.name]: e.target.value });
    }

    async function onSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (user.senha.length < 8) {
            notify.error('A senha precisa ter no mínimo 8 caracteres.');
            return;
        }
        if (confirmarSenha !== user.senha) {
            notify.error('As senhas não conferem.');
            setConfirmarSenha('');
            return;
        }

        setCarregando(true);
        try {
            await cadastroUsuario('/usuarios/cadastrar', user, setUserResult);
            notify.success('Cadastro feito! Agora é só entrar.');
        } catch (error) {
            notify.error('Não foi possível cadastrar. Esse e-mail já pode estar em uso.');
        } finally {
            setCarregando(false);
        }
    }

    return (
        <div className="auth">
            <AuthCover />

            <section className="auth-form-side">
                <div className="auth-card notebook spiral">
                    <span className="eyebrow">primeira página</span>
                    <h1>Crie a sua conta</h1>
                    <p className="auth-sub">Leva menos de um minuto, prometo.</p>

                    <form onSubmit={onSubmit}>
                        <div className="field">
                            <label htmlFor="nome">Nome</label>
                            <input id="nome" name="nome" placeholder="Como quer ser chamado(a)?" value={user.nome} onChange={updatedModel} required />
                        </div>
                        <div className="field">
                            <label htmlFor="usuario">E-mail</label>
                            <input id="usuario" name="usuario" type="email" placeholder="voce@email.com" autoComplete="email" value={user.usuario} onChange={updatedModel} required />
                        </div>
                        <div className="field">
                            <label htmlFor="foto">Foto (link)</label>
                            <input id="foto" name="foto" type="url" placeholder="https://... (opcional)" value={user.foto} onChange={updatedModel} />
                        </div>
                        <div className="field-row">
                            <div className="field">
                                <label htmlFor="senha">Senha</label>
                                <input id="senha" name="senha" type="password" placeholder="mín. 8 caracteres" autoComplete="new-password" value={user.senha} onChange={updatedModel} required />
                            </div>
                            <div className="field">
                                <label htmlFor="confirmarSenha">Confirmar senha</label>
                                <input id="confirmarSenha" name="confirmarSenha" type="password" placeholder="repita a senha" autoComplete="new-password" value={confirmarSenha} onChange={(e) => setConfirmarSenha(e.target.value)} required />
                            </div>
                        </div>

                        <div className="form-actions">
                            <Link to="/login" className="btn btn-ghost">Cancelar</Link>
                            <button className="btn btn-primary" type="submit" disabled={carregando}>
                                {carregando ? <span className="loading-dots">Cadastrando</span> : 'Cadastrar'}
                            </button>
                        </div>
                    </form>

                    <p className="auth-switch">
                        Já tem uma conta? <Link to="/login">Entrar</Link>
                    </p>
                </div>
            </section>
        </div>
    );
}

export default CadastroUsuario;
