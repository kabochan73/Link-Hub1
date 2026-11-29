import { Link } from '@inertiajs/react';

export default function Welcome() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center">
            <h1 className="text-4xl font-bold text-gray-800">LinkHub</h1>
            <p className="mt-4 max-w-md text-gray-600">
                増えすぎたブックマークを、カテゴリーごとにまとめて管理。
                <br />
                Chromeのブックマークから、カテゴリーページ経由で目的のリンクへ。
            </p>

            <div className="mt-8 flex gap-4">
                <Link href="/login" className="rounded bg-blue-600 px-6 py-2 text-white">
                    ログイン
                </Link>
                <Link
                    href="/login"
                    className="rounded border border-gray-300 px-6 py-2 text-gray-700"
                >
                    新規登録
                </Link>
            </div>
        </div>
    );
}
