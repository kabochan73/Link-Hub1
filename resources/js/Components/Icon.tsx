import type { SVGProps } from 'react';

export const ICONS = {
    plus: 'M12 5v14M5 12h14',
    pencil: 'M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z',
    trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
    logout: 'M15 17l5-5-5-5M20 12H9M13 5H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7',
    link: 'M9 17H7A5 5 0 0 1 7 7h2M15 7h2a5 5 0 0 1 0 10h-2M8 12h8',
    bookmark: 'M6 4a1 1 0 0 0-1 1v15l7-3 7 3V5a1 1 0 0 0-1-1H6z',
    folder: 'M4 7a2 2 0 0 1 2-2h3.5l1.5 2H18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7z',
    close: 'M6 6l12 12M18 6L6 18',
};

export default function Icon({ path, ...props }: SVGProps<SVGSVGElement> & { path: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <path d={path} />
        </svg>
    );
}
