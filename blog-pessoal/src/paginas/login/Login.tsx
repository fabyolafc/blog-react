import React, { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { TokenState } from '../../store/tokens/tokensReducer';
import { login } from '../../services/Service';
import UserLogin from '../../models/UserLogin';
import { addId, addToken } from '../../store/tokens/actions';
import { notify } from '../../utils/notify';
import AuthCover from './AuthCover';
import './Login.css';

const vazio: UserLogin = { id: 0, nome: '', usuario: '', foto: '', senha: '', token: '' };

function Login() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const tokenAtual = useSelector<TokenState, TokenState['tokens']>((state) => state.tokens);
    const [carregando, setCarregando] = useState(false);
    const [userLogin, setUserLogin] = useState<UserLogin>(vazio);
    const [respUserLogin, setRespUserLogin] = useState<UserLogin>(vazio);

    function updatedModel(e: ChangeEvent<HTMLInputElement>) {
        setUserLogin({ ...userLogin, [e.target.name]: e.target.value });
    }

    // já logado(a) (sessão salva): vai direto para o início
    useEffect(() => {
        if (tokenAtual !== '' && respUserLogin.token === '') navigate('/home');
    }, [tokenAtual, respUserLogin.token, navigate]);

    useEffect(() => {
        if (respUserLogin.token !== '') {
            dispatch(addToken(respUserLogin.token));
            dispatch(addId(respUserLogin.id.toString()));
            navigate('/home');
        }
    }, [respUserLogin.token, respUserLogin.id, dispatch, navigate]);

    async function onSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setCarregando(true);
        try {
            await login('/usuarios/logar', userLogin, setRespUserLogin);
            notify.success('Que bom te ver por aqui!');
        } catch (error) {
            notify.error('Usuário ou senha incorretos.');
        } finally {
            setCarregando(false);
        }
    }

    return (
        <div className="auth">
            <AuthCover />

            <section className="auth-form-side">
                <div className="auth-card notebook spiral">
                    <span className="eyebrow">bem-vindo(a) de volta</span>
                    <h1>Abra o seu caderno</h1>
                    <p className="auth-sub">Entre para ler e escrever novas páginas.</p>

                    <form onSubmit={onSubmit}>
                        <div className="field">
                            <label htmlFor="usuario">E-mail</label>
                            <input
                                id="usuario"
                                name="usuario"
                                type="email"
                                placeholder="voce@email.com"
                                autoComplete="email"
                                value={userLogin.usuario}
                                onChange={updatedModel}
                                required
                            />
                        </div>
                        <div className="field">
                            <label htmlFor="senha">Senha</label>
                            <input
                                id="senha"
                                name="senha"
                                type="password"
                                placeholder="••••••••"
                                autoComplete="current-password"
                                value={userLogin.senha}
                                onChange={updatedModel}
                                required
                            />
                        </div>

                        <button className="btn btn-primary btn-block" type="submit" disabled={carregando}>
                            {carregando ? <span className="loading-dots">Entrando</span> : 'Entrar'}
                        </button>
                        {carregando && (
                            <p className="auth-wait">O servidor pode levar até 1 minuto para acordar ☕</p>
                        )}
                    </form>

                    <p className="auth-switch">
                        Ainda não tem uma conta? <Link to="/cadastrousuario">Cadastre-se</Link>
                    </p>
                </div>
            </section>
        </div>
    );
}

export default Login;
