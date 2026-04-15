import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Show({ cancion }) {
    const formatDuracion = (segs) => {
        const m = Math.floor(segs / 60);
        const s = segs % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">{cancion.titulo}</h2>}
        >
            <Head title={cancion.titulo} />

            <div className="py-12">
                <div className="mx-auto max-w-2xl sm:px-6 lg:px-8 space-y-6">

                    <div className="bg-white shadow-sm sm:rounded-lg p-6">
                        <h3 className="text-2xl font-bold mb-2">{cancion.titulo}</h3>
                        <p className="text-gray-600 mb-4">por <Link href={route('artistas.show', cancion.artista.id)} className="text-indigo-600 hover:underline">{cancion.artista.nombre}</Link></p>

                        <dl className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <dt className="font-medium text-gray-500">Álbum</dt>
                                <dd>{cancion.album || '—'}</dd>
                            </div>
                            <div>
                                <dt className="font-medium text-gray-500">Año</dt>
                                <dd>{cancion.anio}</dd>
                            </div>
                            <div>
                                <dt className="font-medium text-gray-500">Duración</dt>
                                <dd>{formatDuracion(cancion.duracion_segundos)}</dd>
                            </div>
                            <div>
                                <dt className="font-medium text-gray-500">Mi rating</dt>
                                <dd className="text-yellow-500">{'★'.repeat(cancion.rating_personal)}</dd>
                            </div>
                        </dl>

                        {cancion.link_youtube && (
                            <div className="mt-4">
                                <a href={cancion.link_youtube} target="_blank" rel="noopener noreferrer" className="text-red-600 hover:underline">
                                    ▶ Ver en YouTube
                                </a>
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end">
                        <Link href={route('canciones.index')} className="text-indigo-600 hover:underline">
                            ← Volver a la lista
                        </Link>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}