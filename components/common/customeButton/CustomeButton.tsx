import { getIconComponent } from '@/utils/helper';

import { Button } from '@/components/ui/button';

interface CustomeButtonProps {
  readonly label: string;
  readonly isActive?: boolean;
  readonly onClick: (label: string) => void;
}

export default function CustomeButton({ label, isActive, onClick }: CustomeButtonProps) {
  const IconComponent = getIconComponent(label);
  const iconPosition = label === 'Next' ? 'right' : 'left';
  return (
    <Button
      variant="ghost"
      className="flex w-28 items-center gap-1 rounded-md border border-gray-400"
      disabled={isActive}
      onClick={() => onClick?.(label)}
    >
      {iconPosition === 'left' && <IconComponent data-testid={label} className="size-3" />}
      <span>{label}</span>
      {iconPosition === 'right' && <IconComponent className="size-3" />}
    </Button>
  );
}
