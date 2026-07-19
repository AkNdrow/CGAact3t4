import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Civilizations', href: '/civilizations' },
];

interface PaginatedCivilizations {
    data: {
        id: number;
        name: string;
        army_type: string;
        expansion?: { name: string };
    }[];
    links: { url: string | null; label: string; active: boolean }[];
}

export default function Index({ civilizations }: { civilizations: PaginatedCivilizations }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Civilizations" />
            
            <div className="py-12 px-4">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">AOE2 Civilizations</h2>
                        <Link href={route('civilizations.create')} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                            Add Civilization
                        </Link>
                    </div>

                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                <tr>
                                    <th className="px-6 py-3">Name</th>
                                    <th className="px-6 py-3">Expansion</th>
                                    <th className="px-6 py-3">Army Type</th>
                                    <th className="px-6 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {civilizations.data.map((civ) => (
                                    <tr key={civ.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{civ.name}</td>
                                        <td className="px-6 py-4">{civ.expansion?.name}</td>
                                        <td className="px-6 py-4">{civ.army_type}</td>
                                        <td className="px-6 py-4 text-right space-x-4">
                                            <Link href={route('civilizations.show', civ.id)} className="text-indigo-600 dark:text-indigo-400 hover:underline">View</Link>
                                            <Link href={route('civilizations.edit', civ.id)} className="text-blue-600 dark:text-blue-400 hover:underline">Edit</Link>
                                            <Link href={route('civilizations.destroy', civ.id)} method="delete" as="button" className="text-red-600 dark:text-red-400 hover:underline">Delete</Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-4 flex gap-2 overflow-x-auto pb-4">
                        {civilizations.links.map((link, i: number) => (
                            <Link 
                                key={i} 
                                href={link.url || '#'}
                                className={`px-4 py-2 border rounded ${link.active ? 'bg-blue-600 text-white border-blue-600' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'} ${!link.url ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
