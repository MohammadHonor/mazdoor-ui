import { PhoneOff } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';

interface CallingModalProps {
  openModal: boolean;
  setOpenModal: (value: boolean) => void;
  username: string | undefined;
}

export const CallingModal: React.FC<CallingModalProps> = ({ openModal, setOpenModal, username }) => {
  const handleOutsideModalClick = () => {
    console.log('outside click');
    // e.preventDefault();
  };
  return (
    <Dialog open={openModal}>
      <DialogContent
        className="flex flex-col items-center gap-2 border border-red-700 [&>button]:hidden"
        onPointerDownOutside={() => handleOutsideModalClick()}
      >
        <div className="flex size-20 items-center justify-center rounded-full border bg-linear-to-r from-sky-500 via-purple-500 to-rose-500 text-2xl font-bold">{`${username?.slice(0, 2).toUpperCase()}`}</div>
        <div className="text-xl font-bold">{`Calling ${username}`}</div>
        <div>{'ringing'}</div>
        <div className="flex items-center gap-10">
          <div className="flex flex-col items-center">
            <Button variant={'default'} className="size-14 rounded-full bg-black text-white">
              Mic
            </Button>
            <span>Mute</span>
          </div>
          <div className="flex flex-col items-center">
            <Button
              variant={'destructive'}
              onClick={() => setOpenModal(false)}
              className="size-14 rounded-full border bg-red-700 text-white"
            >
              <PhoneOff />
            </Button>
            <span>End call</span>
          </div>
        </div>
        <div>{`Allow microphone if your browser asked , Your phone number stays private `}</div>
      </DialogContent>
    </Dialog>
  );
};
