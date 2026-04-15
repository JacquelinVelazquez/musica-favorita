import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Show({ artista }) {
    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">{artista.nombre}</h2>}
        >
            <Head title={artista.nombre} />

            <div className="py-12">
                <div className="mx-auto max-w-3xl sm:px-6 lg:px-8 space-y-6">

                    <div className="bg-white shadow-sm sm:rounded-lg p-6">
                        <h3 className="text-2xl font-bold mb-4">{artista.nombre}</h3>
                        <dl className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <dt className="font-medium text-gray-500">Género</dt>
                                <dd>{artista.genero}</dd>
                            </div>
                            <div>
                                <dt className="font-medium text-gray-500">País de origen</dt>
                                <dd>{artista.pais_origen}</dd>
                            </div>
                            <div>
                                <dt className="font-medium text-gray-500">Año de inicio</dt>
                                <dd>{artista.anio_inicio}</dd>
                            </div>
                        </dl>
                        {artista.bio && (
                            <div className="mt-4">
                                <dt className="font-medium text-gray-500 text-sm">Bio</dt>
                                <dd className="mt-1 text-gray-800">{artista.bio}</dd>
                            </div>
                        )}
                    </div>

                    <div className="bg-white shadow-sm sm:rounded-lg p-6">
                        <h4 className="text-lg font-bold mb-4">Canciones ({artista.canciones?.length || 0})</h4>
                        {artista.canciones?.length === 0 ? (
                            <p className="text-gray-500">Este artista aún no tiene canciones registradas.</p>
                        ) : (
                            <ul className="divide-y divide-gray-200">
                                {artista.canciones?.map((c) => (
                                    <li key={c.id} className="py-2 flex justify-between">
                                        <span>
                                            <strong>{c.titulo}</strong>
                                            {c.album && <span className="text-gray-500"> — {c.album}</span>}
                                            <span className="text-gray-400"> ({c.anio})</span>
                                        </span>
                                        <span className="text-yellow-500">{'★'.repeat(c.rating_personal)}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="flex justify-end">
                        <Link href={route('artistas.index')} className="text-indigo-600 hover:underline">
                            ← Volver a la lista
                        </Link>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}