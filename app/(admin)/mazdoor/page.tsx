'use client';

import { useCallback, useEffect, useState } from 'react';
import { options } from '@/utils/helper';
import axios from 'axios';
import { MapPin } from 'lucide-react';
import { useSession } from 'next-auth/react';

import { API_BASE_URL } from '@/lib/config';
import { ROUTES } from '@/lib/routes';
import { AdminContentLayout } from '@/components/common/admin-panel/AdminContentLayout';
import CustomeButton from '@/components/common/customeButton/CustomeButton';
import CustomSearch from '@/components/common/customSearch/CustomSearch';
import Dropdown from '@/components/common/dropdown/Dropdown';
import { Pagination } from '@/components/common/pagination/Pagination';
import { ProfileCard } from '@/components/common/profileCard/ProfileCard';

interface SearchFiltersParams {
  skills: string | null;
  is_active: boolean | null;
  location: string | null;
  sortBy: string | null;
  page: number | null;
  size: number | null;
}

export default function MAzdoor() {
  const [userList, setUserList] = useState<[]>([]);
  const [userName, setUserName] = useState<string>('');
  const [pageNumber, setPageNumber] = useState<number>(1);
  const skills = options.skills;

  const location = options.location;
  const availability = options.availability;
  const sortBy = options.sortBy;
  const [activeButton, setActiveButton] = useState<'Workers' | 'Employers'>('Workers');
  const [searchBy, setSearchBy] = useState<SearchFiltersParams>({
    skills: null,
    is_active: null,
    location: null,
    sortBy: null,
    page: null,
    size: null,
  });
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status !== 'authenticated' || !session?.access_token) return;
    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        console.log('session', session);
        const response = await axios({
          method: 'GET',
          url: `${API_BASE_URL}${ROUTES.USER_LIST}`,
          params: {
            name: userName || null,
            skills: searchBy.skills?.toUpperCase(),
            is_active: searchBy.is_active,
            location: searchBy.location,
            sortBy: searchBy.sortBy,
            page: pageNumber,
          },
          headers: {
            Authorization: `Bearer ${session?.access_token}`,
          },
          signal: controller.signal,
        });

        if (response.data) {
          setUserList(response.data);
        }
      } catch (error) {
        setUserList([]);
        console.log(error);
      }
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [userName, searchBy, session, status, pageNumber]);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserName(e.target.value);
  };

  const handledropdownChange = useCallback((key: string, value: string | null | boolean) => {
    setSearchBy((prev) => {
      if (value === 'Available') {
        value = true;
      }
      if (value === 'Unavailable') {
        value = false;
      }
      if (value === 'Any availability') {
        value = null;
      }
      return {
        ...prev,
        [key]: value,
      };
    });
  }, []);

  const handleButton = (label: string) => {
    if (label === 'Workers') {
      setActiveButton('Workers');
    } else {
      setActiveButton('Employers');
    }
  };
  return (
    <AdminContentLayout title="MAZDOOR">
      <div className="flex w-full flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-bold">Find near you</span>
            <div className="flex items-center gap-2">
              <MapPin className="size-4" />
              <span>{`Kushinagar UP . showing results ${searchBy.location}`}</span>
            </div>
          </div>
          <div className="justifiy-center flex items-center gap-3 rounded-md border p-1.5">
            <CustomeButton label="Workers" isActive={activeButton === 'Workers'} onClick={handleButton} />
            <CustomeButton label="Employers" isActive={activeButton === 'Employers'} onClick={handleButton} />
          </div>
        </div>
        <CustomSearch value={userName} onChange={handleOnChange} />
        <Dropdown options={skills} defaultValue={skills.options[0]} onChange={handledropdownChange} />
        <Dropdown options={location} defaultValue={location.options[0]} onChange={handledropdownChange} />
        <Dropdown options={availability} defaultValue={availability.options[0]} onChange={handledropdownChange} />

        <div className="flex items-center justify-between">
          <div>
            <span>{`${userList.length} found near you`}</span>
          </div>
          <div className="justifiy-center flex items-center">
            <span>Sort by</span>
            <Dropdown options={sortBy} defaultValue={sortBy.options[0]} onChange={handledropdownChange} />
          </div>
        </div>
        <div className="flex flex-wrap gap-4">
          <ProfileCard userList={userList} />
          {userList.length === 0 && (
            <div className="flex h-[50vh] w-full items-center justify-center">
              <span className="text-lg font-semibold">No data found</span>
            </div>
          )}
        </div>
        <Pagination onPageChange={setPageNumber} />
      </div>
    </AdminContentLayout>
  );
}
