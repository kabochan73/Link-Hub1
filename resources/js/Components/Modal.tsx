import type { ReactNode } from 'react';
import Icon, { ICONS } from './Icon';

type Props = {
    show: boolean;
    onClose: () => void;
    children: ReactNode;
};

export default function Modal({ show, onClose, children }: Props) {
    if (!show) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="absolute inset-0" onClick={onClose} />
            <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute top-4 right-4 rounded-md p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
                    aria-label="閉じる"
                >
                    <Icon path={ICONS.close} className="size-5" />
                </button>
                {children}
            </div>
        </div>
    );
}
