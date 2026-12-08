import { useState } from 'react';
import { Briefcase, MapPin, Phone, StarIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { CallingModal } from '@/components/common/callingModal/CallingModal';

interface User {
  id: number;
  username: string;
  gender: string;
  // location: string;
  profession: string;
  sub_profession: string[];
  // rating: number;
  // experience: number;
  job_completed: number;
  rate: number;
  salary: number;
  phone_number: string;
  is_active: boolean;
  is_varified: number;
}

interface ProfileCardProps {
  readonly userList: User[];
}

export function ProfileCard({ userList }: ProfileCardProps) {
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const handleCallingButton = (data: User) => {
    setSelectedUser(data);
    setOpenModal(!openModal);
  };
  return (
    <>
      {userList.map((data: User) => (
        <div
          className="profile-card flex w-72 flex-col justify-center gap-2 rounded-md border border-gray-300 p-4"
          key={`key-${data.id}`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex size-14 items-center justify-center rounded-full border bg-blue-300 text-white">
                <span className="text-xl font-bold">{data.username.slice(0, 2).toUpperCase()}</span>
                {/* <img
                  src="/images/profile.png"
                  alt="P"
                  /> */}
              </div>
              <div className="flex w-22 flex-col">
                <span className="font-bold">{data.username.slice(0, 8)}</span>
                <span className="text-sm">{data.profession.slice(0, 12)}</span>
              </div>
            </div>
            <div className="flex items-center rounded-full bg-blue-300 p-1 pr-1.5 pl-1.5 text-sm text-white">
              {data.is_active ? 'Available' : 'Unavailable'}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            {data.sub_profession.map((value: string, index: number) => (
              <span className="rounded border pr-1 pl-1" key={index}>
                {value}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between p-1 text-sm">
            {['5 km', data.rate, '5 years'].map((value: number | string, index: number) => (
              <div key={index} className="flex items-center gap-1">
                {index === 0 && <MapPin className="size-4" />}
                {index === 1 && <StarIcon className="size-4" />}
                {index === 2 && <Briefcase className="size-4" />}
                <span>{`${value}`}</span>
              </div>
            ))}
          </div>

          <hr />

          <div className="flex items-center justify-between gap-2 text-sm">
            <span>{`Rate:₹${data.salary}/day`}</span>
            <Button
              variant={'ghost'}
              className="flex h-14 w-14 items-center justify-center rounded border"
              onClick={() => handleCallingButton(data)}
            >
              <Phone />
            </Button>

            <Button variant={'ghost'} className="flex h-14 items-center justify-center rounded border p-2">
              {data.is_active ? (
                <>
                  Hire <br />
                  now
                </>
              ) : (
                <>
                  Book <br />
                  tomorrow
                </>
              )}
            </Button>
          </div>
        </div>
      ))}
      {selectedUser && (
        <CallingModal openModal={openModal} setOpenModal={setOpenModal} username={selectedUser?.username} />
      )}
    </>
  );
}
