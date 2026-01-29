import { PhotoIcon, UserCircleIcon } from "@heroicons/react/24/solid";
import { useNavigate } from "react-router-dom";
import { Send, ArrowLeft } from 'lucide-react';

export default function TutorRegister() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl mx-auto h-fit p-6 bg-white rounded-xl shadow-md shadow-gray-300">

        <button
          onClick={() => navigate('/tutor')}
          className="mb-4 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
          >
          <ArrowLeft size={20} />
          Voltar ao Dashboard
        </button>

    <form className="p-8">
      <div className="space-y-12">

        {/* ================= PERFIL ================= */}
        <div className="border-b border-white/10 pb-12">
          <h3 className="text-4xl font-bold text-blue-600 mb-6">
          Cadastro / Perfil do Tutor
        </h3>
          <h4 className="text-xl font-semibold text-blue-700 mb-3">
              Dados Profissionais
            </h4>

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">

            {/* BIO */}
            <div className="col-span-full">
              <label className="block text-sm/6 font-medium text-blue-700">
                Apresentação profissional
              </label>
              <textarea
                rows={3}
                placeholder="Fale brevemente sobre sua experiência e áreas de atuação"
                className="mt-2 block w-full rounded-md bg-gray-100 px-3 py-1.5 text-blue-700 outline-1 outline-white/10 placeholder:text-gray-500 focus:outline-indigo-500"
              />
            </div>

            {/* FOTO */}
            <div className="col-span-full">
              <label className="block text-sm/6 font-medium text-blue-700">
                Foto de Perfil
              </label>
              <div className="mt-2 flex items-center gap-x-3">
                <UserCircleIcon className="size-12 text-gray-500" />
                <input type="file" accept="image/*" className="text-sm text-gray-600" />
              </div>
            </div>

            {/* CURRÍCULO */}
            <div className="col-span-full">
              <label className="block text-sm/6 font-medium text-blue-700">
                Currículo (PDF)
              </label>
              <div className="mt-2 flex justify-center rounded-lg border border-dashed border-blue/25 px-6 py-10">
                <div className="text-center">
                  <PhotoIcon className="mx-auto size-12 text-gray-600" />
                  <input type="file" accept=".pdf" className="mt-4 text-sm text-gray-300" />
                  <p className="text-xs/5 text-gray-400 mt-2">Apenas PDF até 10MB</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ================= DADOS ACADÊMICOS ================= */}
        <div className="border-b border-white/10 pb-12">
          <h2 className="text-base/7 font-semibold text-blue-700">Formação Acadêmica</h2>

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">

            <div className="sm:col-span-3">
              <label className="block text-sm/6 font-medium text-blue-700">
                Graduação
              </label>
              <input
                placeholder="Ex: Licenciatura em Matemática"
                className="mt-2 block w-full rounded-md bg-gray-100 px-3 py-1.5 text-gray-700 outline-white/10"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-sm/6 font-medium text-blue-700">
                Instituição
              </label>
              <input
                placeholder="Universidade / Faculdade"
                className="mt-2 block w-full rounded-md bg-gray-100 px-3 py-1.5 text-gray-700 outline-white/10"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm/6 font-medium text-blue-700">
                Ano de Conclusão
              </label>
              <input
                type="number"
                placeholder="2022"
                className="mt-2 block w-full rounded-md bg-gray-100 px-3 py-1.5 text-gray-700 outline-white/10"
              />
            </div>

            <div className="sm:col-span-4">
              <label className="block text-sm/6 font-medium text-blue-700">
                Pós-graduação (se houver)
              </label>
              <input
                placeholder="Especialização, Mestrado, etc."
                className="mt-2 block w-full rounded-md bg-gray-100 px-3 py-1.5 text-gray-700 outline-white/10"
              />
            </div>

          </div>
        </div>

        {/* ================= ATUAÇÃO ================= */}
        <div className="border-b border-white/10 pb-12">
          <h2 className="text-base/7 font-semibold text-blue-700">Atuação Profissional</h2>

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">

            <div className="sm:col-span-3">
              <label className="block text-sm/6 font-medium text-blue-700">
                Disciplinas que pode lecionar
              </label>
              <input
                placeholder="Ex: Matemática, Física, Química"
                className="mt-2 block w-full rounded-md bg-gray-100 px-3 py-1.5 text-gray-700 outline-white/10"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-sm/6 font-medium text-blue-700">
                Anos de experiência
              </label>
              <input
                type="number"
                placeholder="Ex: 5"
                className="mt-2 block w-full rounded-md bg-gray-100 px-3 py-1.5 text-gray-700 outline-white/10"
              />
            </div> 
           
          </div>
        </div>
      </div>

      {/* ================= BOTÕES ================= */}
      <div className="mt-6 flex items-center justify-end gap-x-6">
        
        <button
          type="submit"
          className="rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-400"
        >
          Salvar Cadastro
        </button>
      </div>
    </form>
    </div>
    </div>
  );
}
