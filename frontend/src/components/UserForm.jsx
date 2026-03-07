import { useState } from "react";
import { createUser } from "../services/api";

function UserForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await createUser(form);

    alert("Usuário cadastrado!");

    setForm({
      fullName: "",
      email: "",
      password: ""
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Cadastrar Usuário</h2>

      <input
        name="fullName"
        placeholder="Nome completo"
        value={form.fullName}
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />

      <input
        name="password"
        type="password"
        placeholder="Senha"
        value={form.password}
        onChange={handleChange}
      />

      <button type="submit">Cadastrar</button>
    </form>
  );
}

export default UserForm;