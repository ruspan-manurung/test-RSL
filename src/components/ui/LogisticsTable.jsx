export default function LogisticsTable({ items }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="px-4 py-3 border-b text-sm font-semibold text-gray-700">
        Daftar Kebutuhan Logistik
      </div>

      <div className="max-h-[280px] overflow-y-auto">
        <table className="w-full table-fixed text-sm">
          <thead className="sticky top-0 bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-2 text-left w-[45%]">Nama Barang</th>
              <th className="px-4 py-2 text-center w-[20%]">Target</th>
              <th className="px-4 py-2 text-center w-[20%]">Terkumpul</th>
              <th className="px-4 py-2 text-right w-[15%]">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {items.map((n, i) => {
              const fulfilled = n.fulfilled >= n.target;
              return (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{n.item}</td>
                  <td className="px-4 py-3 text-center text-gray-500">
                    {n.target}
                  </td>
                  <td className="px-4 py-3 text-center font-semibold">
                    {n.fulfilled}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full
                        ${
                          fulfilled
                            ? "bg-gray-200 text-gray-700"
                            : "bg-gray-100 text-gray-600"
                        }
                      `}
                    >
                      {fulfilled
                        ? "Terpenuhi"
                        : `Kurang ${n.target - n.fulfilled}`}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
