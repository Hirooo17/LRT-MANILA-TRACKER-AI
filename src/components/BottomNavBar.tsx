import React from 'react';
import { TabType } from '../types';
import { navItems } from '../data';

interface BottomNavBarProps {
  currentTab: TabType;
  onChangeTab: (tab: TabType) => void;
}

export function BottomNavBar({ currentTab, onChangeTab }: BottomNavBarProps) {
  return (
    <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around border-t border-outline-variant bg-surface px-3 py-2 pb-safe shadow-[0_-4px_16px_rgba(0,0,0,0.08)] md:hidden">
      {navItems.map((item) => {
        const isActive = currentTab === item.id;
        const Icon = item.icon;
        
        return (
          <button
            key={item.id}
            onClick={() => onChangeTab(item.id)}
            className={`flex min-w-[64px] flex-col items-center justify-center rounded-lg px-3 py-1 transition-transform duration-200 active:scale-95 ${
              isActive 
                ? 'bg-secondary-container text-on-secondary-container rounded-full' 
                : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            <Icon size={24} className="mb-1" strokeWidth={isActive ? 2.5 : 2} />
            <span className={`font-label-sm ${isActive ? 'font-bold' : ''}`}>
              {item.id === 'home' ? 'Home' : item.id === 'map' ? 'Map' : item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
