import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from 'lucide-react';

function StudentRegister() {
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(true);

  const [form, setForm] = useState({
    // Dados pessoais
    fullName: "",
    socialName: "",
    birthDate: "",
    gender: "",
    maritalStatus: "",
    nationality: "",
    birthplace: "",
    cpf: "",
    rg: "",
    rgUf: "",
    address: "",
    number: "",
    neighborhood: "",
    city: "",
    state: "",
    cep: "",
    mobilePhone: "",
    homePhone: "",
    email: "",

    // Dados familiares
    fatherName: "",
    motherName: "",
    guardianName: "",
    relationship: "",
    guardianCpf: "",
    guardianPhone: "",
    guardianEmail: "",
    guardianAddress: "",

    // Dados acadêmicos
    educationLevel: "",
    grade: "",
    interestArea: "",
  });

  // ================= CARREGAR DADOS SALVOS =================
  useEffect(() => {
    const saved = localStorage.getItem("studentProfile");
    if (saved) {
      setForm(JSON.parse(saved));
      setIsEditing(false);
    }
  }, []);

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ================= SALVAR =================
  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("studentProfile", JSON.stringify(form));
    setIsEditing(false);
    alert("Cadastro salvo com sucesso!");
  };

  return (   

    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 flex items-center justify-center p-4">
      
      <div className="w-full max-w-4xl mx-auto h-fit p-6 bg-white rounded-xl shadow-md shadow-gray-300">

        <button
          onClick={() => navigate('/student')}
          className="mb-4 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
        >
          <ArrowLeft size={20} />
          Voltar ao Dashboard
        </button>

        <h3 className="text-4xl font-bold text-blue-600 mb-6">
          Cadastro / Perfil do Estudante
        </h3>

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* ================= DADOS PESSOAIS ================= */}
          <section>
            <h4 className="text-xl font-semibold text-blue-700 mb-3">
              Dados Pessoais
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Nome completo"
                className="input"
              />

              <input
                type="date"
                name="birthDate"
                value={form.birthDate}
                onChange={handleChange}
                disabled={!isEditing}
                className="input"
              />

              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                disabled={!isEditing}
                className="input"
              >
                <option value="">Sexo / Gênero</option>
                <option>Masculino</option>
                <option>Feminino</option>
                <option>Prefiro não informar</option>
              </select>

              <input
                name="maritalStatus"
                value={form.maritalStatus}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Estado civil"
                className="input"
              />

              <input
                name="nationality"
                value={form.nationality}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Nacionalidade"
                className="input"
              />

              <input
                name="birthplace"
                value={form.birthplace}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Naturalidade (Cidade/UF)"
                className="input"
              />

              <input
                name="cpf"
                value={form.cpf}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="CPF"
                className="input"
              />

              <input
                name="rg"
                value={form.rg}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="RG"
                className="input"
              />

              <input
                name="rgUf"
                value={form.rgUf}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Órgão emissor / UF"
                className="input"
              />

              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Rua"
                className="input"
              />

              <input
                name="number"
                value={form.number}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Número"
                className="input"
              />

              <input
                name="neighborhood"
                value={form.neighborhood}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Bairro"
                className="input"
              />

              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Cidade"
                className="input"
              />

              <input
                name="state"
                value={form.state}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Estado"
                className="input"
              />

              <input
                name="cep"
                value={form.cep}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="CEP"
                className="input"
              />

              <input
                name="mobilePhone"
                value={form.mobilePhone}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Telefone celular"
                className="input"
              />

              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="E-mail pessoal"
                className="input"
              />
            </div>
          </section>

          {/* ================= DADOS FAMILIARES ================= */}
          <section>
            <h4 className="text-xl font-semibold text-blue-700 mb-3">
              Dados Familiares
              
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input name="fatherName" value={form.fatherName} onChange={handleChange} disabled={!isEditing} placeholder="Nome do pai" className="input" />
              <input name="motherName" value={form.motherName} onChange={handleChange} disabled={!isEditing} placeholder="Nome da mãe" className="input" />
              <input name="guardianName" value={form.guardianName} onChange={handleChange} disabled={!isEditing} placeholder="Responsável legal" className="input" />
              <input name="relationship" value={form.relationship} onChange={handleChange} disabled={!isEditing} placeholder="Grau de parentesco" className="input" />
              <input name="guardianCpf" value={form.guardianCpf} onChange={handleChange} disabled={!isEditing} placeholder="CPF do responsável" className="input" />
              <input name="guardianPhone" value={form.guardianPhone} onChange={handleChange} disabled={!isEditing} placeholder="Telefone do responsável" className="input" />
              <input name="guardianEmail" value={form.guardianEmail} onChange={handleChange} disabled={!isEditing} placeholder="E-mail do responsável" className="input" />
            </div>
          </section>

          {/* ================= DADOS ACADÊMICOS ================= */}
          <section>
            <h4 className="text-xl font-semibold text-blue-700 mb-3">
              Dados Acadêmicos
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <select name="educationLevel" value={form.educationLevel} onChange={handleChange} disabled={!isEditing} className="input">
                <option value="">Nível de escolaridade</option>
                <option>Fundamental</option>
                <option>Médio</option>
                <option>Técnico</option>
                <option>Superior</option>
              </select>

              <input name="grade" value={form.grade} onChange={handleChange} disabled={!isEditing} placeholder="Série / Ano / Turma" className="input" />
            </div>
          </section>

          {/* ================= BOTÕES ================= */}

          {!isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="w-full bg-yellow-500 text-white py-3 rounded-lg hover:bg-yellow-600 transition font-semibold shadow-md"
            >
              Editar Cadastro
            </button>
          )}

          <button
            type="button"
            onClick={() => navigate("/anamnese")}
            className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition font-semibold shadow-md"
          >
            Responda este questionário
          </button>

          {isEditing && (
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition font-semibold shadow-md"
            >
              Salvar Cadastro
            </button>
          )}

        </form>
      </div>

      <style>
        {`
          .input {
            padding: 0.5rem;
            width: 100%;
            border-radius: 0.375rem;
            background: #f3f4f6;
            outline: none;
          }
          .input:disabled {
            background: #e5e7eb;
            color: #6b7280;
          }
        `}
      </style>
    </div>
  );
}

export default StudentRegister;
