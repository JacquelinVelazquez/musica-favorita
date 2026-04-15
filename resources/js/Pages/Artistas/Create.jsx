import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        nombre: '',
        genero: '',
        pais_origen: '',
        anio_inicio: '',
        bio: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('artistas.store'));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Nuevo artista</h2>}
        >
            <Head title="Nuevo artista" />

            <div className="py-12">
                <div className="mx-auto max-w-2xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <form onSubmit={submit} className="p-6 space-y-4">

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Nombre</label>
                                <input
                                    type="text"
                                    value={data.nombre}
                                    onChange={(e) => setData('nombre', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                />
                                {errors.nombre && <p className="text-red-600 text-sm">{errors.nombre}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Género</label>
                                <input
                                    type="text"
                                    value={data.genero}
                                    onChange={(e) => setData('genero', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                    placeholder="Rock, Pop, Reggaetón, etc."
                                />
                                {errors.genero && <p className="text-red-600 text-sm">{errors.genero}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">País de origen</label>
                                <input
                                    type="text"
                                    value={data.pais_origen}
                                    onChange={(e) => setData('pais_origen', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                />
                                {errors.pais_origen && <p className="text-red-600 text-sm">{errors.pais_origen}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Año de inicio de carrera</label>
                                <input
                                    type="number"
                                    value={data.anio_inicio}
                                    onChange={(e) => setData('anio_inicio', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                />
                                {errors.anio_inicio && <p className="text-red-600 text-sm">{errors.anio_inicio}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Bio (opcional)</label>
                                <textarea
                                    value={data.bio}
                                    onChange={(e) => setData('bio', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                    rows="3"
                                />
                                {errors.bio && <p className="text-red-600 text-sm">{errors.bio}</p>}
                            </div>

                            <div className="flex justify-end space-x-2 pt-4">
                                <Link
                                    href={route('artistas.index')}
                                    className="rounded bg-gray-200 px-4 py-2 text-gray-800 hover:bg-gray-300"
                                >
                                    Cancelar
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 disabled:opacity-50"
                                >
                                    Guardar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}