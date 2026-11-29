import { Link, router } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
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
        <aside className="flex w-56 flex-col border-r bg-white p-4">
            <div className="mb-2 flex items-center justify-between">
                <h2 className="text-sm font-bold text-gray-500">カテゴリー</h2>
                <button type="button" onClick={openCreate} className="text-sm text-blue-600">
                    + 追加
                </button>
            </div>

            <ul className="flex-1 space-y-1">
                {categories.map((category) => (
                    <li
                        key={category.id}
                        className={`group flex items-center justify-between rounded px-2 py-1 ${
                            currentCategoryId === category.id ? 'bg-blue-100' : ''
                        }`}
                    >
                        <Link href={`/categories/${category.id}`} className="flex-1 truncate">
                            {category.name}
                        </Link>
                        <span className="hidden gap-1 text-xs text-gray-400 group-hover:flex">
                            <button type="button" onClick={() => openEdit(category)}>
                                編集
                            </button>
                            <button type="button" onClick={() => destroy(category)}>
                                削除
                            </button>
                        </span>
                    </li>
                ))}
            </ul>

            <button type="button" onClick={logout} className="mt-4 text-left text-sm text-gray-500">
                ログアウト
            </button>

            <Modal show={showCreate} onClose={() => setShowCreate(false)}>
                <form onSubmit={submitCreate} className="space-y-3">
                    <h3 className="font-bold">カテゴリーを作成</h3>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded border px-2 py-1"
                        autoFocus
                    />
                    <button type="submit" className="w-full rounded bg-blue-600 py-2 text-white">
                        作成
                    </button>
                </form>
            </Modal>

            <Modal show={editing !== null} onClose={() => setEditing(null)}>
                <form onSubmit={submitEdit} className="space-y-3">
                    <h3 className="font-bold">カテゴリー名を変更</h3>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded border px-2 py-1"
                        autoFocus
                    />
                    <button type="submit" className="w-full rounded bg-blue-600 py-2 text-white">
                        保存
                    </button>
                </form>
            </Modal>
        </aside>
    );
}
