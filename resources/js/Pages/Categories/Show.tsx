import { router } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import LinkCard from '../../Components/LinkCard';
import Modal from '../../Components/Modal';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';

type CategoryListItem = {
    id: number;
    name: string;
};

type LinkItem = {
    id: number;
    title: string;
    url: string;
};

type CategoryWithLinks = CategoryListItem & {
    links: LinkItem[];
};

type Props = {
    categories: CategoryListItem[];
    category: CategoryWithLinks | null;
};

export default function Show({ categories, category }: Props) {
    const [showCreate, setShowCreate] = useState(false);
    const [editing, setEditing] = useState<LinkItem | null>(null);
    const [title, setTitle] = useState('');
    const [url, setUrl] = useState('');

    const openCreate = () => {
        setTitle('');
        setUrl('');
        setShowCreate(true);
    };

    const openEdit = (link: LinkItem) => {
        setTitle(link.title);
        setUrl(link.url);
        setEditing(link);
    };

    const submitCreate = (e: FormEvent) => {
        e.preventDefault();

        if (!category) {
            return;
        }

        router.post(
            `/categories/${category.id}/links`,
            { title, url },
            { onSuccess: () => setShowCreate(false) },
        );
    };

    const submitEdit = (e: FormEvent) => {
        e.preventDefault();

        if (!editing) {
            return;
        }

        router.patch(
            `/links/${editing.id}`,
            { title, url },
            { onSuccess: () => setEditing(null) },
        );
    };

    const destroy = (link: LinkItem) => {
        if (confirm(`「${link.title}」を削除しますか?`)) {
            router.delete(`/links/${link.id}`);
        }
    };

    return (
        <AuthenticatedLayout categories={categories} currentCategoryId={category?.id}>
            {!category ? (
                <p className="text-gray-500">カテゴリーを作成しましょう</p>
            ) : (
                <>
                    <div className="mb-4 flex items-center justify-between">
                        <h1 className="text-xl font-bold">{category.name}</h1>
                        <button type="button" onClick={openCreate} className="text-sm text-blue-600">
                            + リンクを追加
                        </button>
                    </div>

                    {category.links.length === 0 ? (
                        <p className="text-gray-500">リンクを登録しましょう</p>
                    ) : (
                        <ul className="space-y-2">
                            {category.links.map((link) => (
                                <LinkCard
                                    key={link.id}
                                    link={link}
                                    onEdit={openEdit}
                                    onDelete={destroy}
                                />
                            ))}
                        </ul>
                    )}
                </>
            )}

            <Modal show={showCreate} onClose={() => setShowCreate(false)}>
                <form onSubmit={submitCreate} className="space-y-3">
                    <h3 className="font-bold">リンクを追加</h3>
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="タイトル"
                        className="w-full rounded border px-2 py-1"
                        autoFocus
                    />
                    <input
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://..."
                        className="w-full rounded border px-2 py-1"
                    />
                    <button type="submit" className="w-full rounded bg-blue-600 py-2 text-white">
                        追加
                    </button>
                </form>
            </Modal>

            <Modal show={editing !== null} onClose={() => setEditing(null)}>
                <form onSubmit={submitEdit} className="space-y-3">
                    <h3 className="font-bold">リンクを編集</h3>
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="タイトル"
                        className="w-full rounded border px-2 py-1"
                        autoFocus
                    />
                    <input
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://..."
                        className="w-full rounded border px-2 py-1"
                    />
                    <button type="submit" className="w-full rounded bg-blue-600 py-2 text-white">
                        保存
                    </button>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
