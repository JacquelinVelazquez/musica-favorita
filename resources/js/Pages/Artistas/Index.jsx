import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';

export default function Index({ artistas }) {
    const { flash } = usePage().props;

    const handleDelete = (id, nombre) => {
        if (confirm(`¿Seguro que quieres borrar al artista "${nombre}"? Esto borrará también todas sus canciones.`)) {
            router.delete(route('artistas.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Artistas</h2>}
        >
            <Head title="Artistas" />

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
                                <h3 className="text-lg font-bold">Mis artistas favoritos</h3>
                                <Link
                                    href={route('artistas.create')}
                                    className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
                                >
                                    + Nuevo artista
                                </Link>
                            </div>

                            {artistas.length === 0 ? (
                                <p className="text-gray-500">Aún no tienes artistas registrados.</p>
                            ) : (
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Género</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">País</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Año inicio</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Canciones</th>
                                            <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 bg-white">
                                        {artistas.map((artista) => (
                                            <tr key={artista.id}>
                                                <td className="px-4 py-2 font-medium">{artista.nombre}</td>
                                                <td className="px-4 py-2">{artista.genero}</td>
                                                <td className="px-4 py-2">{artista.pais_origen}</td>
                                                <td className="px-4 py-2">{artista.anio_inicio}</td>
                                                <td className="px-4 py-2">{artista.canciones_count}</td>
                                                <td className="px-4 py-2 text-right space-x-2">
                                                    <Link
                                                        href={route('artistas.show', artista.id)}
                                                        className="text-blue-600 hover:underline"
                                                    >
                                                        Ver
                                                    </Link>
                                                    <Link
                                                        href={route('artistas.edit', artista.id)}
                                                        className="text-yellow-600 hover:underline"
                                                    >
                                                        Editar
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(artista.id, artista.nombre)}
                                                        className="text-red-600 hover:underline"
                                                    >
                                                        Borrar
                                                    </button>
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