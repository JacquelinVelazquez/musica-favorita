import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';

export default function Index({ canciones }) {
    const { flash } = usePage().props;

    const handleDelete = (id, titulo) => {
        if (confirm(`¿Borrar la canción "${titulo}"?`)) {
            router.delete(route('canciones.destroy', id));
        }
    };

    const formatDuracion = (segs) => {
        const m = Math.floor(segs / 60);
        const s = segs % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Canciones</h2>}
        >
            <Head title="Canciones" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">

                            {flash?.success && (
                                <div className="mb-4 rounded bg-green-100 p-3 text-green-800">
                                    {flash.success}
                                </div>
                            )}

                            <div className="mb-4 flex justify-between items-center">
                                <h3 className="text-lg font-bold">Mis canciones favoritas</h3>
                                <Link
                                    href={route('canciones.create')}
                                    className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
                                >
                                    + Nueva canción
                                </Link>
                            </div>

                            {canciones.length === 0 ? (
                                <p className="text-gray-500">Aún no tienes canciones registradas. Crea primero un artista.</p>
                            ) : (
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Título</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Artista</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Álbum</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Año</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Duración</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
                                            <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 bg-white">
                                        {canciones.map((c) => (
                                            <tr key={c.id}>
                                                <td className="px-4 py-2 font-medium">{c.titulo}</td>
                                                <td className="px-4 py-2">{c.artista?.nombre}</td>
                                                <td className="px-4 py-2">{c.album || '—'}</td>
                                                <td className="px-4 py-2">{c.anio}</td>
                                                <td className="px-4 py-2">{formatDuracion(c.duracion_segundos)}</td>
                                                <td className="px-4 py-2 text-yellow-500">{'★'.repeat(c.rating_personal)}</td>
                                                <td className="px-4 py-2 text-right space-x-2">
                                                    <Link href={route('canciones.show', c.id)} className="text-blue-600 hover:underline">Ver</Link>
                                                    <Link href={route('canciones.edit', c.id)} className="text-yellow-600 hover:underline">Editar</Link>
                                                    <button onClick={() => handleDelete(c.id, c.titulo)} className="text-red-600 hover:underline">Borrar</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}