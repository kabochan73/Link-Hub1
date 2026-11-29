import type { ReactNode } from 'react';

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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div
                className="absolute inset-0"
                onClick={onClose}
            />
            <div className="relative w-full max-w-sm rounded bg-white p-6 shadow">
                {children}
            </div>
        </div>
    );
}
