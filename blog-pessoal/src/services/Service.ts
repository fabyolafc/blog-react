import axios from 'axios';
import store from '../store/store';
import { addId, addToken } from '../store/tokens/actions';
import { marcarSessaoExpirada } from '../utils/notify';

export const api = axios.create({
    baseURL: 'https://bloggpessoal-backend.onrender.com'
})

// Se o token expirar (401/403 numa requisição autenticada), encerra a sessão
api.interceptors.response.use(
    (resposta) => resposta,
    (erro) => {
        const status = erro?.response?.status;
        const autenticada = Boolean(erro?.config?.headers?.Authorization);
        if (autenticada && (status === 401 || status === 403) && store.getState().tokens !== '') {
            marcarSessaoExpirada();
            store.dispatch(addToken(''));
            store.dispatch(addId(''));
        }
        return Promise.reject(erro);
    }
)

export const cadastroUsuario = async (url: any, dados: any, setDado: any) => {
    const resposta = await api.post(url, dados)
    setDado(resposta.data)
}

export const login = async (url: any, dados: any, setDado: any) => {
    const resposta = await api.post(url, dados)
    setDado(resposta.data)
}

export const busca = async (url: any, setDado: any, header: any) => {
    const resposta = await api.get(url, header)
    setDado(resposta.data)
}

export const buscaId = async (url: any, setDado: any, header: any) => {
    const resposta = await api.get(url, header)
    setDado(resposta.data)
}

export const post = async (url: any, dados: any, setDado: any, header: any) => {
    const resposta = await api.post(url, dados, header)
    setDado(resposta.data)
}

export const put = async (url: any, dados: any, setDado: any, header: any) => {
    const resposta = await api.put(url, dados, header)
    setDado(resposta.data)
}

export const deleteId = async (url: any, header: any) => {
    await api.delete(url, header)
}