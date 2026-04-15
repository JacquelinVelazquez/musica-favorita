import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Create({ artistas }) {
    const { data, setData, post, processing, errors } = useForm({
        artista_id: '',
        titulo: '',
        album: '',
        anio: '',
        duracion_segundos: '',
        link_youtube: '',
        rating_personal: 3,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('canciones.store'));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Nueva canción</h2>}
        >
            <Head title="Nueva canción" />

            <div className="py-12">
                <div className="mx-auto max-w-2xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <form onSubmit={submit} className="p-6 space-y-4">

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Artista</label>
                                <select
                                    value={data.artista_id}
                                    onChange={(e) => setData('artista_id', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                >
                                    <option value="">-- Selecciona un artista --</option>
                                    {artistas.map((a) => (
                                        <option key={a.id} value={a.id}>{a.nombre}</option>
                                    ))}
                                </select>
                                {errors.artista_id && <p className="text-red-600 text-sm">{errors.artista_id}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Título</label>
                                <input type="text" value={data.titulo} onChange={(e) => setData('titulo', e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                                {errors.titulo && <p className="text-red-600 text-sm">{errors.titulo}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Álbum (opcional)</label>
                                <input type="text" value={data.album} onChange={(e) => setData('album', e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                                {errors.album && <p className="text-red-600 text-sm">{errors.album}</p>}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Año</label>
                                    <input type="number" value={data.anio} onChange={(e) => setData('anio', e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                                    {errors.anio && <p className="text-red-600 text-sm">{errors.anio}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Duración (segundos)</label>
                                    <input type="number" value={data.duracion_segundos} onChange={(e) => setData('duracion_segundos', e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" placeholder="ej: 210" />
                                    {errors.duracion_segundos && <p className="text-red-600 text-sm">{errors.duracion_segundos}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Link de YouTube (opcional)</label>
                                <input type="url" value={data.link_youtube} onChange={(e) => setData('link_youtube', e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" placeholder="https://youtube.com/watch?v=..." />
                                {errors.link_youtube && <p className="text-red-600 text-sm">{errors.link_youtube}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Mi rating (1-5)</label>
                                <select value={data.rating_personal} onChange={(e) => setData('rating_personal', parseInt(e.target.value))} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                                    <option value={1}>★ (1)</option>
                                    <option value={2}>★★ (2)</option>
                                    <option value={3}>★★★ (3)</option>
                                    <option value={4}>★★★★ (4)</option>
                                    <option value={5}>★★★★★ (5)</option>
                                </select>
                                {errors.rating_personal && <p className="text-red-600 text-sm">{errors.rating_personal}</p>}
                            </div>

                            <div className="flex justify-end space-x-2 pt-4">
                                <Link href={route('canciones.index')} className="rounded bg-gray-200 px-4 py-2 text-gray-800 hover:bg-gray-300">Cancelar</Link>
                                <button type="submit" disabled={processing} className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 disabled:opacity-50">Guardar</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}