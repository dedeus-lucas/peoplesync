import { useState } from "react";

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

  function handleSubmit(e) {
    e.preventDefault();
    console.log(form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Cadastrar Usuário</h2>

      <input
        name="fullName"
        placeholder="Nome completo"
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />

      <input
        name="password"
        type="password"
        placeholder="Senha"
        onChange={handleChange}
      />

      <button type="submit">Cadastrar</button>
    </form>
  );
}

export default UserForm;