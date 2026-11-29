import type { ReactNode } from 'react';
import Header from '../Components/Header';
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
        <div className="flex min-h-screen flex-col bg-gray-50">
            <Header />
            <div className="flex flex-1">
                <Sidebar categories={categories} currentCategoryId={currentCategoryId} />
                <main className="flex-1 p-6">{children}</main>
            </div>
        </div>
    );
}
