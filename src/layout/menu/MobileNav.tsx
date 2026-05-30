import React from 'react'
import { Link } from '@tanstack/react-router'
import { ModelsIcon, KeyIcon, UsageIcon, ChatIcon, AccountIcon } from './icons'

const navItems = [
  { label: 'Models', to: '/models', icon: ModelsIcon },
  { label: 'API keys', to: '/api-keys', icon: KeyIcon },
  { label: 'Chat', to: '/chat', icon: ChatIcon },
  { label: 'Usage', to: '/usage', icon: UsageIcon },
  { label: 'Account', to: '/account', icon: AccountIcon },
]

export const MobileNav: React.FC = () => (
  <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#121212] border-t border-white/8 flex items-center justify-around px-2 h-16">
    {navItems.map((item) => (
      <Link
        key={item.to}
        to={item.to}
        className="flex flex-col items-center gap-1 px-3 py-1 text-[#A3A3A3] transition-colors hover:text-[#FAFAFA]"
        activeProps={{ className: 'text-[#5462FD]' }}
      >
        <item.icon size={20} />
        <span className="text-[10px] font-medium">{item.label}</span>
      </Link>
    ))}
  </nav>
)
