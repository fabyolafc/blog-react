import { toast, ToastOptions } from 'react-toastify';

const options: ToastOptions = {
    position: 'top-right',
    autoClose: 2500,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: false,
    theme: 'colored',
};

export const notify = {
    success: (msg: string) => toast.success(msg, options),
    error: (msg: string) => toast.error(msg, options),
    info: (msg: string) => toast.info(msg, options),
    warn: (msg: string) => toast.warn(msg, options),
};

export function formatDate(data?: string) {
    if (!data) return '';
    const d = new Date(data);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
}

export function formatTime(data?: string) {
    if (!data) return '';
    const d = new Date(data);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

export const FOTO_AUTORA = `${process.env.PUBLIC_URL}/fotoAutora.jpeg`;

/** Tempo estimado de leitura (≈200 palavras por minuto) */
export function tempoLeitura(texto?: string) {
    const palavras = (texto || '').trim().split(/\s+/).filter(Boolean).length;
    const min = Math.max(1, Math.round(palavras / 200));
    return `${min} min de leitura`;
}

/** Remove acentos e deixa minúsculo, para buscas */
export function normalizar(texto?: string) {
    return (texto || '')
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase();
}

// Sinaliza que o logout aconteceu por expiração do token
let sessaoExpirada = false;
export function marcarSessaoExpirada() {
    sessaoExpirada = true;
}
export function consumirSessaoExpirada() {
    const valor = sessaoExpirada;
    sessaoExpirada = false;
    return valor;
}
