

function ParentalRegister() {
  

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 flex items-center justify-center p-4">
        <div className="w-full
 max-w-lg mx-auto h-fit p-5 bg-white rounded-xl shadow-md shadow-gray-300">
            <div className="mb-3">
                <h3 className="block text-5xl font-bold text-blue-600 mb-1">Criar conta</h3>
            </div>
            <div>
                <label className="block mb-1 font-semibold text-sm">Nome Completo</label>
                <input className="p-2 outline-none focus:ring-blue-600 transition-all w-full
 rounded bg-gray-100 mb-2" type="text" placeholder="Nome completo" />
            </div>
            <div >
                <label className="block mb-1 font-semibold text-sm">Email</label>
                <input className="p-2 outline-none focus:ring-blue-600 transition-all w-full
 rounded bg-gray-100 mb-2" type="text" placeholder="Email" />
            </div>
            <div >
                <label className="block mb-1 font-semibold text-sm">Email do aluno</label>
                <input className="p-2 outline-none focus:ring-blue-600 transition-all w-full
 rounded bg-gray-100 mb-2" type="text" placeholder="Email" />
            </div>
            <div>
                <label className="block mb-1 font-semibold text-sm">Senha</label>
                <input className="p-2 outline-none focus:ring-blue-600 transition-all w-full
 rounded bg-gray-100 mb-2" type="password" placeholder="Senha" />
            </div>
            <button className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-3 font-semibold shadow-md">Criar conta</button>
        </div>
      
    </div>
  );
}
export default ParentalRegister;