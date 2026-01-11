import React from 'react'

import Link from 'next/link'
import Image from 'next/image'
import { NavI } from '@/app/admin/_components/nav-menu'
import { UserNavI } from '@/app/admin/_components/user-menu'
type LayoutProps = {
  children: React.ReactNode
}




const AdminLayout = ({ children }: LayoutProps) => {
  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background">
        <div className="flex h-16 items-center px-6 lg:px-10">

          {/* LOGO */}
          <div className="flex items-center gap-3 mr-6">
            <Link href="/dashboard" className="flex items-center gap-2">
              <Image
                src="/public/next.svg" // ganti logo kamu
                alt="Family Finance"
                width={32}
                height={32}
              />
              <span className="font-semibold text-lg tracking-tight leading-none">
                IWallet App<br/>
                <small className="text-xs">by Lemonsprites</small>
              </span>
            </Link>
          </div>

          {/* NAV */}
          <div className="flex-1 flex justify-center">
            <NavI />
          </div>

          {/* USER */}
          <div className="ml-6 flex items-center">
            <UserNavI />
          </div>
        </div>
      </header>
      {children}
    </>
  )
}

export default AdminLayout