// Reusable price table — dark mode aware

interface TableRow {
  name: string
  material: string
  price: string
}

interface PriceTableProps {
  heading: string
  columnLabel: string   // e.g. "Ring Name", "Necklace Name"
  rows: TableRow[]
}

function PriceTable({ heading, columnLabel, rows }: PriceTableProps) {
  return (
    <>
      <h2 className="text-center text-[#5c2d36] dark:text-rose-300 text-xl font-bold mt-10 mb-5">
        {heading}
      </h2>

      <div className="flex justify-center mb-8 px-3">
        <div className="w-full max-w-[700px] bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse min-w-[300px]">
              <thead className="bg-[#8b3a4a] dark:bg-gray-900 text-white">
                <tr>
                  <th className="p-3 text-center text-sm font-semibold">{columnLabel}</th>
                  <th className="p-3 text-center text-sm font-semibold">Material</th>
                  <th className="p-3 text-center text-sm font-semibold">Price</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={row.name}
                    className={`${
                      i % 2 === 0
                        ? 'bg-[#f8e8ec] dark:bg-gray-800'
                        : 'bg-white dark:bg-gray-750'
                    } hover:bg-[#f3d9df] dark:hover:bg-gray-700 transition-colors duration-150`}
                  >
                    <td className="p-3 border-t border-[#d8b6bd] dark:border-gray-700 text-center text-sm text-[#2b2b2b] dark:text-gray-200">{row.name}</td>
                    <td className="p-3 border-t border-[#d8b6bd] dark:border-gray-700 text-center text-sm text-[#2b2b2b] dark:text-gray-200">{row.material}</td>
                    <td className="p-3 border-t border-[#d8b6bd] dark:border-gray-700 text-center text-sm font-bold text-[#8b3a4a] dark:text-[#c89b3c]">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}

export default PriceTable
