import React from 'react';
import { useNavigate } from "react-router-dom";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";

const Header = ({ userType, onLogout }) => {
  const navigate = useNavigate();

  // 1. Normaliza o userType para garantir que espaços ou maiúsculas não quebrem a lógica
  // Se userType for undefined, define como string vazia para evitar erro
  const typeKey = userType ? userType.toLowerCase().trim() : "";

  const profileRoutes = {
    tutor: "/tutor-register",
    student: "/student-register",
    parental: "/parental-register",
    // Adicione variações comuns caso seu backend envie em português
    estudante: "/student-register", 
    aluno: "/student-register"
  };

  const profilePath = profileRoutes[typeKey];

  // LOG DE DEBUG: Abra o console (F12) para ver o que está chegando
  // console.log("User Type recebido:", userType, "| Chave gerada:", typeKey, "| Rota destino:", profilePath);

  const handleProfileClick = () => {
    if (profilePath) {
      navigate(profilePath);
    } else {
      console.error(`Rota não encontrada para o perfil: ${userType}`);
      alert("Erro: Perfil de usuário não identificado para navegação.");
    }
  };

  return (
    <nav className="bg-blue-900 text-white p-4 shadow-lg relative z-50"> {/* Adicionado z-50 aqui */}
      <div className="container mx-auto flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">GGE Plataforma</h1>
          <p className="text-sm text-blue-200">Sistema de Tutoria</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm capitalize bg-blue-800 px-4 py-2 rounded">
            {userType || "Visitante"}
          </span>

          <Menu as="div" className="relative inline-block text-left">
            <MenuButton className="bg-blue-700 px-4 py-2 rounded hover:bg-blue-800 transition text-sm font-semibold">
              Menu
            </MenuButton>

            <MenuItems className="absolute right-0 mt-2 w-48 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none z-50">
              <div className="py-1">
                <MenuItem>
                  {({ active }) => (
                    <button
                      onClick={handleProfileClick} // Usamos a função protegida
                      className={`${
                        active ? "bg-gray-100" : ""
                      } w-full text-left px-4 py-2 text-sm text-gray-700`}
                    >
                      Perfil
                    </button>
                  )}
                </MenuItem>

                <MenuItem>
                  {({ active }) => (
                    <button
                      onClick={onLogout}
                      className={`${
                        active ? "bg-gray-100" : ""
                      } w-full text-left px-4 py-2 text-sm text-red-600`}
                    >
                      Sair
                    </button>
                  )}
                </MenuItem>
              </div>
            </MenuItems>
          </Menu>
        </div>
      </div>
    </nav>
  );
};

export default Header;