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
        <li className="flex items-start justify-between rounded border bg-white p-3">
            <a href={link.url} target="_blank" rel="noreferrer" className="min-w-0 flex-1">
                <p className="font-bold">{link.title}</p>
                <p className="truncate text-sm text-blue-600">{link.url}</p>
            </a>

            <div className="ml-3 flex shrink-0 gap-2 text-sm text-gray-500">
                <button type="button" onClick={() => onEdit(link)}>
                    編集
                </button>
                <button type="button" onClick={() => onDelete(link)}>
                    削除
                </button>
            </div>
        </li>
    );
}
