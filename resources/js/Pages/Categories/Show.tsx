import { Link } from '@inertiajs/react';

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
    return (
        <div className="flex min-h-screen bg-gray-50">
            <aside className="w-56 border-r bg-white p-4">
                <h2 className="mb-2 text-sm font-bold text-gray-500">カテゴリー</h2>
                <ul className="space-y-1">
                    {categories.map((c) => (
                        <li key={c.id}>
                            <Link
                                href={`/categories/${c.id}`}
                                className={`block rounded px-2 py-1 ${
                                    category?.id === c.id ? 'bg-blue-100' : ''
                                }`}
                            >
                                {c.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </aside>

            <main className="flex-1 p-6">
                {!category ? (
                    <p className="text-gray-500">カテゴリーを作成しましょう</p>
                ) : (
                    <>
                        <h1 className="mb-4 text-xl font-bold">{category.name}</h1>
                        {category.links.length === 0 ? (
                            <p className="text-gray-500">リンクを登録しましょう</p>
                        ) : (
                            <ul className="space-y-2">
                                {category.links.map((link) => (
                                    <li key={link.id} className="rounded border bg-white p-3">
                                        <p className="font-bold">{link.title}</p>
                                        <a href={link.url} className="text-sm text-blue-600">
                                            {link.url}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </>
                )}
            </main>
        </div>
    );
}
