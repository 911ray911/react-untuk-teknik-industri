function ExportButtons({ schedule, makespan,
  metadata }) {
  return (
    <div className="flex gap-3 mt-4">
      <button onClick={()=>
          exportToExcel(schedule,makespan,metadata)}
        className="flex items-center gap-2
        px-4 py-2 bg-green-600 text-white
        rounded-lg hover:bg-green-700">
        <span>Unduh Excel</span>
      </button>
      <button onClick={()=>
          exportToPDF(schedule,makespan)}
        className="flex items-center gap-2
        px-4 py-2 bg-red-600 text-white
        rounded-lg hover:bg-red-700">
        <span>Unduh PDF</span>
      </button>
      <button onClick={()=>{
          navigator.clipboard.writeText(
            JSON.stringify({schedule,makespan},
              null,2));}}
        className="flex items-center gap-2
        px-4 py-2 bg-gray-600 text-white
        rounded-lg hover:bg-gray-700">
        <span>Copy JSON</span>
      </button>
    </div>);}
