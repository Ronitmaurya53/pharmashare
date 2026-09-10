import React from 'react'
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'

const DisplayTable = ({ data, column }) => {
  const table = useReactTable({
    data,
    columns: column,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className="p-2 sm:p-4 w-full">
      
      {/* 1. Premium Card Container */}
      <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-200 overflow-hidden">
        
        {/* 2. Responsive Scroll Wrapper (Mobile-Friendly) */}
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
          
          <table className='w-full text-left border-collapse'>
            
            {/* 3. Sleek Header Style */}
            <thead className='bg-slate-50 border-b border-slate-200'>
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {/* Serial Number Header */}
                  <th className='px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap'>
                    Sr. No.
                  </th>
                  
                  {/* Dynamic Headers */}
                  {headerGroup.headers.map(header => (
                    <th key={header.id} className='px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap'>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            
            {/* 4. Clean Rows with Hover Effect */}
            <tbody className='divide-y divide-slate-100'>
              {table.getRowModel().rows.map((row, index) => (
                <tr 
                  key={row.id} 
                  className='hover:bg-slate-50/70 transition-colors duration-200 group'
                >
                  
                  {/* Premium Serial Number Badge */}
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <span className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md text-xs font-semibold group-hover:bg-white group-hover:shadow-sm transition-all">
                        {index + 1 < 10 ? `0${index + 1}` : index + 1}
                    </span>
                  </td>
                  
                  {/* Dynamic Cells */}
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id} className='px-6 py-4 text-sm text-slate-700 whitespace-nowrap'>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                  
                </tr>
              ))}
            </tbody>
            
          </table>
          
        </div>
      </div>
      
    </div>
  )
}

export default DisplayTable