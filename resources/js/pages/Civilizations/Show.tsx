import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

interface ShowProps {
    civilization: {
        id: number;
        name: string;
        army_type: string;
        expansion?: { name: string; release_year: number };
        technologies: { id: number; name: string; description: string }[];
    };
}

export default function Show({ civilization }: ShowProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Civilizations', href: '/civilizations' },
        { title: civilization.name, href: `/civilizations/${civilization.id}` },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={civilization.name} />
            <div className="py-12 px-4 max-w-4xl mx-auto">
                <div className="bg-white dark:bg-gray-800 p-8 rounded shadow-sm">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">{civilization.name}</h2>
                            <p className="text-gray-600 dark:text-gray-400">Army Type: <span className="font-medium text-gray-900 dark:text-gray-200">{civilization.army_type}</span></p>
                        </div>
                        <div className="space-x-4 flex">
                            <Link href={route('civilizations.edit', civilization.id)} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">Edit</Link>
                            <Link href={route('civilizations.index')} className="px-4 py-2 border rounded text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition">Back</Link>
                        </div>
                    </div>

                    <div className="mb-8">
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">Expansion (1:N Relationship)</h3>
                        <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded shadow-sm">
                            <p className="font-medium text-lg text-gray-900 dark:text-white">{civilization.expansion?.name}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Released: {civilization.expansion?.release_year}</p>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">Technologies (N:M Relationship)</h3>
                        {civilization.technologies.length > 0 ? (
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {civilization.technologies.map((tech) => (
                                    <li key={tech.id} className="bg-gray-50 dark:bg-gray-900 p-4 rounded shadow-sm">
                                        <h4 className="font-medium text-gray-900 dark:text-white">{tech.name}</h4>
                                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{tech.description}</p>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-500 dark:text-gray-400 italic">No specific technologies mapped.</p>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
