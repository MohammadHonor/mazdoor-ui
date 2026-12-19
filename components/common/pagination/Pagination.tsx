import { Button } from '@/components/ui/button';

import CustomeButton from '../customeButton/CustomeButton';

interface PaginationProps {
  onPageChange: React.Dispatch<React.SetStateAction<number>>;
}

export const Pagination = ({ onPageChange }: PaginationProps) => {
  const handlePagination = (item: string | number) => {
    if (item === 'Previous') {
      onPageChange((prevPage) => (prevPage > 1 ? prevPage - 1 : prevPage));
    } else if (item === 'Next') {
      onPageChange((prevPage) => prevPage + 1);
    } else {
      onPageChange(Number(item));
    }
  };
  return (
    <div className="flex items-center justify-center gap-2">
      <CustomeButton label="Previous" onClick={handlePagination} />
      {[1, 2, 3].map((item, index) => (
        <Button
          variant="ghost"
          key={`key-${index}`}
          className="h-10 w-32 rounded-md border hover:bg-green-400"
          onClick={() => handlePagination(item)}
        >
          {item}
        </Button>
      ))}
      <CustomeButton label="Next" onClick={handlePagination} />
    </div>
  );
};
