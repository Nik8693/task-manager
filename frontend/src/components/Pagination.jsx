import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ meta, onPageChange }) {
  if (!meta || meta.last_page <= 1) return null;

  const { current_page, last_page, total } = meta;

  const pages = [];
  for (let i = 1; i <= last_page; i += 1) {
    pages.push(i);
  }

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#e3e3e0]">
      <p className="text-sm text-[#706f6c]">
        Page <span className="font-medium text-[#1b1b18]">{current_page}</span> of{' '}
        <span className="font-medium text-[#1b1b18]">{last_page}</span> ({total} total tasks)
      </p>

      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onPageChange(current_page - 1)}
          disabled={current_page <= 1}
          className="inline-flex items-center gap-1 rounded-lg border border-[#e3e3e0] px-3 py-1.5 text-sm font-medium hover:bg-[#f4f4f0] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
          Prev
        </button>

        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`h-8 min-w-8 px-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              page === current_page
                ? 'bg-[#1b1b18] text-white'
                : 'border border-[#e3e3e0] hover:bg-[#f4f4f0]'
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => onPageChange(current_page + 1)}
          disabled={current_page >= last_page}
          className="inline-flex items-center gap-1 rounded-lg border border-[#e3e3e0] px-3 py-1.5 text-sm font-medium hover:bg-[#f4f4f0] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
