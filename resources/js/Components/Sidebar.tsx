import { Link, router } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import Header from './Header';
import Icon, { ICONS } from './Icon';
import Modal from './Modal';

type CategoryListItem = {
    id: number;
    name: string;
};

type Props = {
    categories: CategoryListItem[];
    currentCategoryId?: number;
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
            <Header />

            <div className="flex items-center justify-between border-b border-gray-600 px-6 py-3">
                <h2 className="text-xl font-semibold tracking-wider text-gray-200 uppercase">
                    Categories
                </h2>
                <button
                    type="button"
                    onClick={openCreate}
                    className="flex size-7 items-center justify-center rounded-full bg-indigo-600 text-white transition-colors hover:bg-indigo-500"
                    aria-label="カテゴリーを追加"
                >
                    <Icon path={ICONS.plus} className="size-4" />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-4">
                <ul className="space-y-0.5">
                    {categories.map((category) => {
                        const isActive = currentCategoryId === category.id;

                        return (
                            <li key={category.id} className="group relative">
                                <Link
                                    href={`/categories/${category.id}`}
                                    className={`flex items-center gap-2 rounded-lg px-3 py-2 pr-14 text-lg transition-colors ${
                                        isActive
                                            ? 'bg-indigo-600 font-medium text-white'
                                            : 'text-gray-400 hover:bg-gray-800/60 hover:text-white'
                                    }`}
                                >
                                    <Icon path={ICONS.folder} className="size-4 shrink-0" />
                                    <span className="truncate">{category.name}</span>
                                </Link>
                                <span className="absolute top-1/2 right-2 flex -translate-y-1/2 gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                                    <button
                                        type="button"
                                        onClick={() => openEdit(category)}
                                        className="rounded-md p-1 text-gray-300 hover:bg-gray-700 hover:text-white"
                                        aria-label="編集"
                                    >
                                        <Icon path={ICONS.pencil} className="size-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => destroy(category)}
                                        className="rounded-md p-1 text-gray-300 hover:bg-gray-700 hover:text-white"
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

            <div className="border-t border-gray-600 p-3">
                <button
                    type="button"
                    onClick={logout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-lg text-gray-400 transition-colors hover:bg-gray-800 hover:text-white"
                >
                    <Icon path={ICONS.logout} className="size-4" />
                    Logout
                </button>
            </div>

            <Modal show={showCreate} onClose={() => setShowCreate(false)}>
                <form onSubmit={submitCreate} className="space-y-3">
                    <h3 className="font-bold text-gray-900">カテゴリーを作成</h3>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        autoFocus
                    />
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white transition-colors hover:bg-indigo-500"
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
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        autoFocus
                    />
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white transition-colors hover:bg-indigo-500"
                    >
                        保存
                    </button>
                </form>
            </Modal>
        </aside>
    );
}
