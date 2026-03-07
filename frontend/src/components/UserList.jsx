import { useEffect, useState } from "react";
import { getUsers } from "../services/api";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function loadUsers() {
      const data = await getUsers();
      setUsers(data);
    }

    loadUsers();
  }, []);

  return (
    <div>
      <h2>Usuários cadastrados</h2>

      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.fullName} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;