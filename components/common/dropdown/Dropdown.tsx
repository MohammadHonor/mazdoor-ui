import React from 'react';

import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface DropdownProps {
  readonly options: {
    id: string;
    options: string[];
  };
  readonly defaultValue?: string;
  onChange: (key: string, value: string) => void;
}

export default React.memo(function Dropdown({ options, defaultValue, onChange }: DropdownProps) {
  const unique_key = options?.id;
  const getOptionList = (value: string | undefined) => {
    if (value) {
      console.log(`Selected value for ${unique_key}: ${value}`);
    }
  };
  return (
    <Select
      key={unique_key}
      defaultValue={defaultValue}
      onValueChange={(value: string) => onChange(unique_key, value)}
      onOpenChange={() => getOptionList(defaultValue)}
    >
      <SelectTrigger className="h-10 w-full rounded-md">
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper">
        <SelectGroup>
          {options?.options?.map((option, index) => (
            <SelectItem key={`${option}-${index}`} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
});
