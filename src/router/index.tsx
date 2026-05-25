import { createBrowserRouter, Navigate } from "react-router-dom";

import { AdminLayout } from "../shared/layouts/AdminLayout";
import { ProtectedRoute } from "../shared/components/ProtectedRoute";
import { LoginPage } from "../features/auth/pages/LoginPage";

import { ProductsPage } from "../features/products/pages/ProductsPage";
import { IngredientsPage } from "../features/ingredients/pages/IngredientsPage";
import { CategoriesPage } from "../features/categories/pages/CategoriesPage";
import { OrdersPage } from "../features/orders/pages/OrdersPage";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="/products" replace />,
          },
          {
            path: "/products",
            element: <ProductsPage />,
          },
          {
            path: "/ingredients",
            element: <IngredientsPage />,
          },
          {
            path: "/categories",
            element: <CategoriesPage />,
          },
          {
            path: "/orders",
            element: <OrdersPage />,
          },
        ],
      },
    ],
  },
]);
