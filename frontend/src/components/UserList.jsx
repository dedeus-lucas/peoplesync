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

      <h2 className="text-xl font-semibold mb-4">
        Usuários cadastrados
      </h2>

      <div className="space-y-3">

        {users.map(user => (
          <div
            key={user.id}
            className="border border-gray-200 p-4 rounded-lg bg-gray-50 shadow-sm"
          >
            <p className="font-medium text-gray-800">
              {user.fullName}
            </p>

            <p className="text-sm text-gray-500">
              {user.email}
            </p>
          </div>
        ))}

      </div>

    </div>
  );
}

export default UserList;