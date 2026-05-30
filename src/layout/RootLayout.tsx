import React from 'react'
import { Outlet } from '@tanstack/react-router'
import { Sidebar } from './menu/Sidebar'
import { MobileNav } from './menu/MobileNav'
import { CoinIcon } from './menu/icons'
import { Confirmation } from '@ui-kit'

export const RootLayout: React.FC = () => (
  <div className="flex h-screen bg-[#121212] text-[#FAFAFA] overflow-hidden">
    <div className="hidden lg:block">
      <Sidebar />
    </div>

    <div className="flex-1 flex flex-col min-w-0">
      <header className="hidden lg:flex items-center justify-end gap-3 px-8 py-4 border-b border-white/8">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-sm text-[#FAFAFA]">
          <CoinIcon size={16} className="text-[#A3A3A3]" />
          $145,20
        </div>
        <div className="w-8 h-8 rounded-full bg-[#5462FD] flex items-center justify-center text-xs font-semibold text-white select-none">
          RG
        </div>
      </header>

      <main className="flex-1 min-h-0 pb-16 lg:pb-0 overflow-hidden flex flex-col">
        <Outlet />
      </main>
    </div>

    <div className="lg:hidden">
      <MobileNav />
    </div>

    <Confirmation />
  </div>
)
