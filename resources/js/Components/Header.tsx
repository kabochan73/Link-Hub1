import Icon, { ICONS } from './Icon';

export default function Header() {
    return (
        <header className="flex items-center gap-2 border-b border-gray-600 bg-gray-900 px-6 py-4">
            <Icon path={ICONS.bookmark} className="size-6 text-indigo-400" />
            <span className="text-2xl font-bold tracking-tight text-white">LinkHub</span>
        </header>
    );
}
