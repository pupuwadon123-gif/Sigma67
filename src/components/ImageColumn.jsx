const ImageColumn = () => {
  return (
    <aside className="w-40 bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col gap-4">
      <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2 text-center">
        Sponsors
      </h2>
      <div className="h-32 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200 shadow-inner">
        <span className="text-gray-400 font-medium">IMG 1</span>
      </div>
      <div className="h-32 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200 shadow-inner">
        <span className="text-gray-400 font-medium">IMG 2</span>
      </div>
    </aside>
  );
};

export default ImageColumn;