import { useState } from "react";
import { createUser } from "../services/api";

function UserForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: ""
  });

  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await createUser(form);

    // toast visual
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);

    // avisa lista para atualizar
    window.dispatchEvent(new Event("userCreated"));

    setForm({
      fullName: "",
      email: "",
      password: ""
    });
  }

  return (
    <div>

      {success && (
        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-md">
          Usuário cadastrado com sucesso!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">

        <h2 className="text-xl font-semibold">
          Cadastrar Usuário
        </h2>

        <div className="grid gap-3 md:grid-cols-3">

          <input
            name="fullName"
            placeholder="Nome completo"
            value={form.fullName}
            onChange={handleChange}
            className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            name="password"
            type="password"
            placeholder="Senha"
            value={form.password}
            onChange={handleChange}
            className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Cadastrar
        </button>

      </form>

    </div>
  );
}

export default UserForm;