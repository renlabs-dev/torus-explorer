import { useEffect, useState } from "react";

interface PaginationControlsProps {
  currentPage: number;
  hasMore: boolean;
  onPageChange: (page: number) => void;
}

export const PaginationControls = ({
  currentPage,
  hasMore,
  onPageChange
}: PaginationControlsProps) => {
  const [inputValue, setInputValue] = useState((currentPage + 1).toString());

  useEffect(() => {
    setInputValue((currentPage + 1).toString());
  }, [currentPage]);

  const handlePageChange = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const page = parseInt(inputValue);
      if (!isNaN(page) && page > 0) {
        onPageChange(page - 1);
      } else {
        setInputValue((currentPage + 1).toString());
      }
    }
  };

  return (
    <div className={'flex items-center whitespace-nowrap'}>
      <div className="flex items-center">
        <button
          onClick={() => onPageChange(currentPage-1)}
          disabled={currentPage === 0}
          className={'p-1 bg-transparent border-0 hover:text-blue-400'}
        >
          ⟵
        </button>
        <span>page</span>
        <input
          min={1}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handlePageChange}
          className="w-12 mx-1 text-center bg-transparent border border-gray-400 rounded-none focus:outline-none appearance-none"
          style={{ WebkitAppearance: 'none', MozAppearance: 'textfield' }}
        />
        <button
          onClick={() => onPageChange(currentPage+1)}
          disabled={!hasMore}
          className={'p-1 bg-transparent border-0 hover:text-blue-400'}
        >
          ⟶
        </button>
      </div>
    </div>
  );
};
