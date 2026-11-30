import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { TokenState } from '../store/tokens/tokensReducer';
import { consumirSessaoExpirada, notify } from '../utils/notify';

/**
 * Retorna o token e o id do usuário logado.
 * Se não houver token (e redirect = true), redireciona para o login.
 */
export function useAuth(redirect: boolean = true) {
    const navigate = useNavigate();
    const token = useSelector<TokenState, TokenState['tokens']>((state) => state.tokens);
    const userId = useSelector<TokenState, TokenState['id']>((state) => state.id);

    useEffect(() => {
        if (redirect && token === '') {
            if (consumirSessaoExpirada()) {
                notify.warn('Sua sessão expirou. Entre novamente, por favor.');
            } else {
                notify.error('Você precisa estar logado(a)');
            }
            navigate('/login');
        }
    }, [token, navigate, redirect]);

    return { token, userId, header: { headers: { Authorization: token } } };
}
