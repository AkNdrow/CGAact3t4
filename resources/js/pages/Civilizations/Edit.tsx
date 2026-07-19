import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm, Link } from '@inertiajs/react';

interface EditProps {
    civilization: {
        id: number;
        name: string;
        army_type: string;
        expansion_id: number;
        technologies: { id: number }[];
    };
    expansions: { id: number; name: string; release_year: number }[];
    technologies: { id: number; name: string }[];
}

export default function Edit({ civilization, expansions, technologies }: EditProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Civilizations', href: '/civilizations' },
        { title: 'Edit ' + civilization.name, href: `/civilizations/${civilization.id}/edit` },
    ];

    const { data, setData, put, processing, errors } = useForm({
        name: civilization.name,
        army_type: civilization.army_type,
        expansion_id: civilization.expansion_id,
        technologies: civilization.technologies.map((t) => t.id) as number[],
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('civilizations.update', civilization.id));
    };

    const handleTechChange = (id: number) => {
        if (data.technologies.includes(id)) {
            setData('technologies', data.technologies.filter(t => t !== id));
        } else {
            setData('technologies', [...data.technologies, id]);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit ${civilization.name}`} />
            <div className="py-12 px-4 max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">Edit {civilization.name}</h2>
                <form onSubmit={submit} className="bg-white dark:bg-gray-800 p-6 rounded shadow-sm space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                        <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="mt-1 block w-full rounded border-gray-300 dark:bg-gray-900 dark:border-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500" />
                        {errors.name && <div className="text-red-500 text-sm mt-1">{errors.name}</div>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Army Type</label>
                        <select value={data.army_type} onChange={e => setData('army_type', e.target.value)} className="mt-1 block w-full rounded border-gray-300 dark:bg-gray-900 dark:border-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500">
                            <option value="">Select Army Type...</option>
                            <option value="Infantry">Infantry</option>
                            <option value="Archers">Archers</option>
                            <option value="Cavalry">Cavalry</option>
                            <option value="Naval">Naval</option>
                            <option value="Siege">Siege</option>
                        </select>
                        {errors.army_type && <div className="text-red-500 text-sm mt-1">{errors.army_type}</div>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Expansion (1:N)</label>
                        <select value={data.expansion_id} onChange={e => setData('expansion_id', e.target.value)} className="mt-1 block w-full rounded border-gray-300 dark:bg-gray-900 dark:border-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500">
                            <option value="">Select Expansion...</option>
                            {expansions.map((exp) => (
                                <option key={exp.id} value={exp.id}>{exp.name} ({exp.release_year})</option>
                            ))}
                        </select>
                        {errors.expansion_id && <div className="text-red-500 text-sm mt-1">{errors.expansion_id}</div>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Technologies (N:M)</label>
                        <div className="grid grid-cols-2 gap-2 h-48 overflow-y-auto border border-gray-300 dark:border-gray-700 rounded p-2 bg-gray-50 dark:bg-gray-900">
                            {technologies.map((tech) => (
                                <label key={tech.id} className="flex items-center space-x-2 text-gray-700 dark:text-gray-300">
                                    <input 
                                        type="checkbox" 
                                        checked={data.technologies.includes(tech.id)} 
                                        onChange={() => handleTechChange(tech.id)} 
                                        className="rounded border-gray-300 text-blue-600 shadow-sm focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-600"
                                    />
                                    <span>{tech.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end space-x-4">
                        <Link href={route('civilizations.index')} className="px-4 py-2 border rounded text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition">Cancel</Link>
                        <button type="submit" disabled={processing} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition disabled:opacity-50">
                            Update
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
