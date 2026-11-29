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
    return (
        <li className="group flex items-start justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
            <a href={link.url} target="_blank" rel="noreferrer" className="min-w-0 flex-1">
                <p className="font-semibold text-gray-900">{link.title}</p>
                <p className="truncate text-sm text-blue-600">{link.url}</p>
            </a>

            <div className="ml-3 flex shrink-0 gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <button
                    type="button"
                    onClick={() => onEdit(link)}
                    className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                    aria-label="編集"
                >
                    <Icon path={ICONS.pencil} className="size-4" />
                </button>
                <button
                    type="button"
                    onClick={() => onDelete(link)}
                    className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                    aria-label="削除"
                >
                    <Icon path={ICONS.trash} className="size-4" />
                </button>
            </div>
        </li>
    );
}
