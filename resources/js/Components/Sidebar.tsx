import { Link, router } from '@inertiajs/react';
import { useState, type FormEvent, type SVGProps } from 'react';
import Modal from './Modal';

type CategoryListItem = {
    id: number;
    name: string;
};

type Props = {
    categories: CategoryListItem[];
    currentCategoryId?: number;
};

function Icon({ path, ...props }: SVGProps<SVGSVGElement> & { path: string }) {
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

const ICONS = {
    plus: 'M12 5v14M5 12h14',
    pencil: 'M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z',
    trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
    logout: 'M15 17l5-5-5-5M20 12H9M13 5H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7',
};

export default function Sidebar({ categories, currentCategoryId }: Props) {
    const [showCreate, setShowCreate] = useState(false);
    const [editing, setEditing] = useState<CategoryListItem | null>(null);
    const [name, setName] = useState('');

    const openCreate = () => {
        setName('');
        setShowCreate(true);
    };

    const openEdit = (category: CategoryListItem) => {
        setName(category.name);
        setEditing(category);
    };

    const submitCreate = (e: FormEvent) => {
        e.preventDefault();
        router.post('/categories', { name }, { onSuccess: () => setShowCreate(false) });
    };

    const submitEdit = (e: FormEvent) => {
        e.preventDefault();

        if (!editing) {
            return;
        }

        router.patch(`/categories/${editing.id}`, { name }, { onSuccess: () => setEditing(null) });
    };

    const destroy = (category: CategoryListItem) => {
        if (confirm(`「${category.name}」を削除しますか?`)) {
            router.delete(`/categories/${category.id}`);
        }
    };

    const logout = () => {
        router.post('/logout');
    };

    return (
        <aside className="flex w-64 flex-col border-r border-gray-800 bg-gray-900 text-gray-300">
            <div className="flex-1 overflow-y-auto px-3 py-4">
                <div className="mb-4 flex items-center justify-between border-b border-gray-800 pb-2">
                    <h2 className="text-xl font-semibold tracking-wider text-gray-200 uppercase">
                        Categories
                    </h2>
                    <button
                        type="button"
                        onClick={openCreate}
                        className="rounded-md p-1 transition-colors hover:bg-gray-600"
                        aria-label="カテゴリーを追加"
                    >
                        <Icon path={ICONS.plus} className="size-6 text-white" />
                    </button>
                </div>

                <ul className="space-y-0.5">
                    {categories.map((category) => {
                        const isActive = currentCategoryId === category.id;

                        return (
                            <li key={category.id} className="group relative">
                                <Link
                                    href={`/categories/${category.id}`}
                                    className={`block truncate rounded-lg px-3 py-2 pr-14 text-lg transition-colors ${
                                        isActive
                                            ? 'bg-gray-800 font-medium text-white'
                                            : 'text-gray-400 hover:bg-gray-800/60 hover:text-white'
                                    }`}
                                >
                                    {category.name}
                                </Link>
                                <span className="absolute top-1/2 right-2 flex -translate-y-1/2 gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                                    <button
                                        type="button"
                                        onClick={() => openEdit(category)}
                                        className="rounded-md p-1 text-gray-500 hover:bg-gray-700 hover:text-white"
                                        aria-label="編集"
                                    >
                                        <Icon path={ICONS.pencil} className="size-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => destroy(category)}
                                        className="rounded-md p-1 text-gray-500 hover:bg-gray-700 hover:text-white"
                                        aria-label="削除"
                                    >
                                        <Icon path={ICONS.trash} className="size-3.5" />
                                    </button>
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>

            <div className="border-t border-gray-800 p-3">
                <button
                    type="button"
                    onClick={logout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-400 transition-colors hover:bg-gray-800 hover:text-white"
                >
                    <Icon path={ICONS.logout} className="size-4" />
                    ログアウト
                </button>
            </div>

            <Modal show={showCreate} onClose={() => setShowCreate(false)}>
                <form onSubmit={submitCreate} className="space-y-3">
                    <h3 className="font-bold text-gray-900">カテゴリーを作成</h3>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                        autoFocus
                    />
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-blue-600 py-2 font-medium text-white transition-colors hover:bg-blue-700"
                    >
                        作成
                    </button>
                </form>
            </Modal>

            <Modal show={editing !== null} onClose={() => setEditing(null)}>
                <form onSubmit={submitEdit} className="space-y-3">
                    <h3 className="font-bold text-gray-900">カテゴリー名を変更</h3>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                        autoFocus
                    />
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-blue-600 py-2 font-medium text-white transition-colors hover:bg-blue-700"
                    >
                        保存
                    </button>
                </form>
            </Modal>
        </aside>
    );
}
