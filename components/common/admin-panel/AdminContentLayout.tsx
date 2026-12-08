'use client';

import { useEffect, useState } from 'react';

import { Navbar } from '@/components/common/admin-panel/Navbar';

import { Footer } from './Footer';

interface AdminContentLayoutProps {
  title: string;
  children: React.ReactNode;
}

export const AdminContentLayout = ({ title, children }: Readonly<AdminContentLayoutProps>) => {
  const [navbarHeight, setNavbarHeight] = useState(0);
  useEffect(() => {
    const height = document.querySelector('header');
    if (height) {
      // console.log(height.offsetHeight);
      setNavbarHeight(height.offsetHeight);
    }
  }, []);
  return (
    <div className={`relative`} style={{ minHeight: `calc(100vh - ${navbarHeight})` }}>
      <div className="fixed top-0 z-50 w-full">
        <Navbar title={title} />
      </div>
      <div className={`px-16 pt-20`}>{children}</div>
      <Footer />
    </div>
  );
};
