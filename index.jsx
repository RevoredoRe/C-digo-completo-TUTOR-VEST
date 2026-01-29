import React, { useState } from 'react';
import { Users, Star, Calendar } from 'lucide-react';
import Card from '../../components/common/Card';
import Header from '../../components/common/Header';
import { useNavigate } from 'react-router-dom';
import { students } from '../../data/mockData';

const TutorDashboard = () => {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const navigate = useNavigate();
  const handleLogout = () => {
    navigate('/');
  };

  return (
    <>
    <Header userType="tutor" onLogout={handleLogout} />

    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Dashboard do Tutor</h2>
        <p className="text-gray-600">Carlos Eduardo - Especialista em Exatas</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card
          title="Alunos Ativos"
          value="12"
          subtitle="estudantes"
          icon={Users}
          color="blue"
        />
        <Card
          title="Avaliação Média"
          value="4.8★"
          subtitle="de 5.0"
          icon={Star}
          color="green"
        />
        <Card
          title="Consultorias Hoje"
          value="3"
          subtitle="agendadas"
          icon={Calendar}
          color="purple"
        />
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Meus Alunos</h3>
        <div className="space-y-4">
          {students.map(student => (
            <div
              key={student.id}
              className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition"
              onClick={() => setSelectedStudent(student)}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800 text-lg">{student.nome}</h4>
                  <p className="text-sm text-gray-600">{student.ano} - {student.metaVestibular}</p>
                  <div className="mt-2 flex gap-4">
                    <span className="text-sm text-gray-600">
                      <strong>Progresso:</strong> {student.progresso}%
                    </span>
                    <span className="text-sm text-gray-600">
                      <strong>Horas/dia:</strong> {student.horasEstudo}h
                    </span>
                  </div>
                  <div className="mt-2">
                    <span className="text-sm text-gray-600">
                      <strong>Dificuldade:</strong> {student.disciplinaDificuldade}
                    </span>
                  </div>
                </div>
                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm font-semibold">
                  Ver Detalhes
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">{selectedStudent.nome}</h3>
            <div className="space-y-3">
              <p><strong>Dificuldade:</strong> {selectedStudent.disciplinaDificuldade}</p>
              <p><strong>Horas de Estudo:</strong> {selectedStudent.horasEstudo}h/dia</p>
              <p><strong>Progresso:</strong> {selectedStudent.progresso}%</p>
            </div>
            <button
              onClick={() => setSelectedStudent(null)}
              className="mt-6 bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700 font-semibold"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
    </>
  );
};

export default TutorDashboard;