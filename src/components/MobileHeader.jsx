function MobileHeader({ onMenuToggle }) {
  return (
    <header className="md:hidden fixed top-0 left-0 right-0 z-40 bg-white shadow-sm px-4 py-3">
      <div className="flex items-center justify-between">
        <button
          onClick={onMenuToggle}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6 text-gray-700"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
        <h1 className="text-sm font-bold text-blue-600">
          ဖုန်းပြုပြင်ရေးလုပ်ငန်းစဉ် စနစ်
        </h1>
        <div className="w-10"></div>
      </div>
    </header>
  );
}

export default MobileHeader;
