import { useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import Modal from '../Components/Modal';

export default function Login() {
    const [showRegister, setShowRegister] = useState(false);

    const login = useForm({
        name: '',
        password: '',
    });

    const register = useForm({
        name: '',
        password: '',
        password_confirmation: '',
    });

    const submitLogin = (e: FormEvent) => {
        e.preventDefault();
        login.post('/login');
    };

    const submitRegister = (e: FormEvent) => {
        e.preventDefault();
        register.post('/register', {
            onSuccess: () => setShowRegister(false),
        });
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
            <form
                onSubmit={submitLogin}
                className="w-full max-w-sm space-y-4 rounded border bg-white p-6"
            >
                <h1 className="text-xl font-bold">ログイン</h1>

                <div>
                    <label className="block text-sm">名前</label>
                    <input
                        type="text"
                        value={login.data.name}
                        onChange={(e) => login.setData('name', e.target.value)}
                        className="w-full rounded border px-2 py-1"
                    />
                    {login.errors.name && (
                        <p className="text-sm text-red-600">{login.errors.name}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm">パスワード</label>
                    <input
                        type="password"
                        value={login.data.password}
                        onChange={(e) => login.setData('password', e.target.value)}
                        className="w-full rounded border px-2 py-1"
                    />
                    {login.errors.password && (
                        <p className="text-sm text-red-600">{login.errors.password}</p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={login.processing}
                    className="w-full rounded bg-blue-600 py-2 text-white"
                >
                    ログイン
                </button>

                <button
                    type="button"
                    onClick={() => setShowRegister(true)}
                    className="w-full text-sm text-gray-500"
                >
                    新規登録はこちら
                </button>
            </form>

            <Modal show={showRegister} onClose={() => setShowRegister(false)}>
                <form onSubmit={submitRegister} className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-900">新規登録</h2>

                    <div>
                        <label className="block text-sm">名前</label>
                        <input
                            type="text"
                            value={register.data.name}
                            onChange={(e) => register.setData('name', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        />
                        {register.errors.name && (
                            <p className="text-sm text-red-600">{register.errors.name}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm">パスワード</label>
                        <input
                            type="password"
                            value={register.data.password}
                            onChange={(e) => register.setData('password', e.target.value)}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        />
                        {register.errors.password && (
                            <p className="text-sm text-red-600">{register.errors.password}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm">パスワード(確認)</label>
                        <input
                            type="password"
                            value={register.data.password_confirmation}
                            onChange={(e) =>
                                register.setData('password_confirmation', e.target.value)
                            }
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={register.processing}
                        className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white transition-colors hover:bg-indigo-500"
                    >
                        登録
                    </button>
                </form>
            </Modal>
        </div>
    );
}
