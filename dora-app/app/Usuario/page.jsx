
import Nav from "../Components/Nav";

export default function User() {
    return (
        <div className="min-h-screen bg-slate-100">
            <Nav />

            <main className="mx-auto max-w-7xl px-6 py-10">

                <h1 className="mb-10 text-center text-3xl font-bold text-slate-800">
                    Tela de Usuário
                </h1>

                <div className="grid grid-cols-1 gap-10 md:grid-cols-3">

                    {/* Cartão de perfil */}
                    <div className="flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-md md:col-span-1">

                        <img
                            src=""
                            alt="Foto do usuário"
                            className="mb-5 h-36 w-36 rounded-full border-4 border-blue-100 bg-slate-200 object-cover"
                        />

                        <h1 className="mb-3 text-2xl font-bold text-slate-800">
                            Nome da pessoa
                        </h1>

                        <p className="text-sm leading-relaxed text-slate-500">
                            Descrição da BIO. Aqui você pode escrever um pouco
                            sobre o usuário, seus interesses e suas atividades.
                        </p>

                    </div>

                    {/* Área de tarefas */}
                    <div className="rounded-2xl bg-white p-8 shadow-md md:col-span-2">

                        <h2 className="mb-6 text-2xl font-bold text-slate-800">
                            Minhas tarefas
                        </h2>

                        <div className="flex flex-col gap-4 sm:flex-row">

                            <input
                                type="text"
                                placeholder="Digite uma nova tarefa..."
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                            <button className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700 active:scale-95">
                                Adicionar tarefa
                            </button>

                        </div>

                        <div className="mt-10 rounded-xl border-2 border-dashed border-slate-200 p-8 text-center">

                            <p className="text-slate-400">
                                Suas tarefas aparecerão aqui.
                            </p>

                        </div>

                    </div>

                </div>
            </main>
        </div>
    );
}
