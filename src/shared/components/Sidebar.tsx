import { NavLink, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";

const links = [
  { to: "/products", label: "Productos" },
  { to: "/ingredients", label: "Ingredientes" },
  { to: "/categories", label: "Categorías" },
  { to: "/orders", label: "Pedidos" },
];

export const Sidebar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-6 flex flex-col min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-blue-600 mb-4">
          Admin App
        </h1>

        {user && (
          <div className="bg-gray-50 rounded-xl p-3 text-sm">
            <p className="font-medium text-gray-800 truncate">
              {user.nombre} {user.apellido}
            </p>
            <p className="text-gray-400 truncate">
              {user.email}
            </p>
            <div className="flex flex-wrap gap-1 mt-2">
              {user.roles.map((rol) => (
                <span
                  key={rol}
                  className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full"
                >
                  {rol}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <nav className="flex flex-col gap-2 flex-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `px-4 py-3 rounded-xl font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        className="mt-auto bg-red-50 hover:bg-red-100 text-red-600 px-4 py-3 rounded-xl font-medium transition"
      >
        Cerrar sesión
      </button>
    </aside>
  );
};
