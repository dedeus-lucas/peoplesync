import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="w-full max-w-2xl bg-white shadow-xl rounded-xl p-8">

        <h1 className="text-4xl font-bold text-blue-600 mb-6 text-center">
          PeopleSync
        </h1>

        <UserForm />

        <div className="mt-8">
          <UserList />
        </div>

      </div>

    </div>
  );
}

export default App;