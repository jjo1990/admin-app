import { useState } from "react";

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import type { SortingState } from "@tanstack/react-table";

import type { Product } from "../types";

interface Props {
  products: Product[];
  role: "ADMIN" | "EMPLOYEE";
  onEdit?: (product: Product) => void;
  onDelete?: (id: number) => void;
}

const columnHelper = createColumnHelper<Product>();

export const ProductsTable = ({ products, role, onEdit, onDelete }: Props) => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");

  const columns = [
    columnHelper.accessor("nombre", {
      header: "Nombre",
      cell: (info) => info.getValue(),
    }),

    columnHelper.accessor("categorias", {
      header: "Categoría",
      cell: (info) => {
        const cats = info.getValue();
        return cats.length > 0 ? cats.map((c) => c.nombre).join(", ") : "—";
      },
    }),

    columnHelper.accessor("precio_base", {
      header: "Precio",
      cell: (info) => `$${info.getValue()}`,
    }),

    columnHelper.accessor("stock_cantidad", {
      header: "Stock",
      cell: (info) => info.getValue(),
    }),

    columnHelper.accessor("disponible", {
      header: "Disponible",
      cell: (info) =>
        info.getValue() ? (
          <span className="text-green-600">Sí</span>
        ) : (
          <span className="text-red-600">No</span>
        ),
    }),

    columnHelper.display({
      id: "actions",
      header: "Acciones",

      cell: ({ row }) =>
        role === "ADMIN" ? (
          <div className="flex gap-2">
            <button
              onClick={() => onEdit?.(row.original)}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg text-sm"
            >
              Editar
            </button>

            <button
              onClick={() => onDelete?.(row.original.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
            >
              Eliminar
            </button>
          </div>
        ) : (
          <span className="text-gray-400">Solo lectura</span>
        ),
    }),
  ];

  const table = useReactTable({
    data: products,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <div className="mb-4">
        <input
          type="text"
          placeholder="Buscar producto..."
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-2 w-full"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="p-4 text-left cursor-pointer"
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <div className="flex items-center gap-2">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {{
                        asc: "↑",
                        desc: "↓",
                      }[header.column.getIsSorted() as string] ?? null}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-t hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="p-4">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-4">
        <button
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          className="bg-gray-200 px-4 py-2 rounded-lg disabled:opacity-50"
        >
          Anterior
        </button>

        <span>Página {table.getState().pagination.pageIndex + 1}</span>

        <button
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          className="bg-gray-200 px-4 py-2 rounded-lg disabled:opacity-50"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
};
