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
