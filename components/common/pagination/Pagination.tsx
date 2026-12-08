import { Button } from '@/components/ui/button';

import CustomeButton from '../customeButton/CustomeButton';

export const Pagination = () => {
  const handlePagination = () => {};
  return (
    <div className="flex items-center justify-center gap-2">
      <CustomeButton label="Previous" onClick={handlePagination} />
      {[1, 2, 3].map((item, index) => (
        <Button variant="ghost" key={`key-${index}`} className="h-10 w-32 rounded-md border hover:bg-green-400">
          {item}
        </Button>
      ))}
      <CustomeButton label="Next" onClick={handlePagination} />
    </div>
  );
};
