import { SearchIcon } from 'lucide-react';

import { Input } from '@/components/ui/input';

interface CustomSearchProps {
  readonly value: string;
  readonly onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export default function CustomSearch({ value, onChange }: CustomSearchProps) {
  return (
    <div className="relative flex items-center">
      <SearchIcon className="text-muted-foreground pointer-events-none absolute left-3 h-4 w-4" />
      <Input placeholder="Search by skill or name..." className="h-10 w-full pl-9" value={value} onChange={onChange} />
    </div>
  );
}
