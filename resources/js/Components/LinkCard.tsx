import type { MouseEvent } from 'react';
import Icon, { ICONS } from './Icon';

type LinkItem = {
    id: number;
    title: string;
    url: string;
};

type Props = {
    link: LinkItem;
    onEdit: (link: LinkItem) => void;
    onDelete: (link: LinkItem) => void;
};

export default function LinkCard({ link, onEdit, onDelete }: Props) {
    const handleEdit = (e: MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onEdit(link);
    };

    const handleDelete = (e: MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onDelete(link);
    };

    return (
        <li>
            <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start justify-between rounded-lg border border-gray-200 bg-white m-1 py-6 px-4 shadow-sm transition-shadow hover:shadow-md"
            >
                <div className="min-w-0 flex-1">
                    <p className="text-3xl font-bold pb-4 text-gray-900">{link.title}</p>
                    <p className="truncate text-base text-blue-600">{link.url}</p>
                </div>

                <div className="ml-3 flex shrink-0 gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                    <button
                        type="button"
                        onClick={handleEdit}
                        className="rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                        aria-label="編集"
                    >
                        <Icon path={ICONS.pencil} className="size-5" />
                    </button>
                    <button
                        type="button"
                        onClick={handleDelete}
                        className="rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                        aria-label="削除"
                    >
                        <Icon path={ICONS.trash} className="size-5" />
                    </button>
                </div>
            </a>
        </li>
    );
}
