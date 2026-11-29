import { router } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import Icon, { ICONS } from '../../Components/Icon';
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
                <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 py-16 text-center">
                    <Icon path={ICONS.link} className="size-8 text-gray-400" />
                    <p className="mt-3 text-gray-500">カテゴリーを作成しましょう</p>
                </div>
            ) : (
                <>
                    <div className="mb-6 flex items-center justify-between">
                        <h1 className="text-5xl font-bold text-gray-900">{category.name}</h1>
                        <button
                            type="button"
                            onClick={openCreate}
                            className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-500"
                        >
                            <Icon path={ICONS.plus} className="size-4" />
                            リンクを追加
                        </button>
                    </div>

                    {category.links.length === 0 ? (
                        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 py-16 text-center">
                            <Icon path={ICONS.link} className="size-8 text-gray-400" />
                            <p className="mt-3 text-gray-500">リンクを登録しましょう</p>
                        </div>
                    ) : (
                        <ul className="grid grid-cols-2 gap-3">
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
                    <h3 className="font-bold text-gray-900">リンクを追加</h3>
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="タイトル"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        autoFocus
                    />
                    <input
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://..."
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    />
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white transition-colors hover:bg-indigo-500"
                    >
                        追加
                    </button>
                </form>
            </Modal>

            <Modal show={editing !== null} onClose={() => setEditing(null)}>
                <form onSubmit={submitEdit} className="space-y-3">
                    <h3 className="font-bold text-gray-900">リンクを編集</h3>
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="タイトル"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        autoFocus
                    />
                    <input
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://..."
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    />
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white transition-colors hover:bg-indigo-500"
                    >
                        保存
                    </button>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
