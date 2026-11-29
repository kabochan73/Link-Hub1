import type { ReactNode } from 'react';
import Sidebar from '../Components/Sidebar';

type CategoryListItem = {
    id: number;
    name: string;
};

type Props = {
    categories: CategoryListItem[];
    currentCategoryId?: number;
    children: ReactNode;
};

export default function AuthenticatedLayout({ categories, currentCategoryId, children }: Props) {
    return (
        <div className="flex min-h-screen bg-gray-200">
            <Sidebar categories={categories} currentCategoryId={currentCategoryId} />
            <main className="flex-1 p-6">{children}</main>
        </div>
    );
}
