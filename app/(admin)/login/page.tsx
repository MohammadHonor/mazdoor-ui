'use client';

import { useState } from 'react';

import { Login } from '@/components/auth/Login';
import { AdminContentLayout } from '@/components/common/admin-panel/AdminContentLayout';

export default function Page() {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  return (
    <AdminContentLayout title="Mazdoor">
      <Login openModal={isOpen} setOpenModal={() => setIsOpen} />
    </AdminContentLayout>
  );
}
