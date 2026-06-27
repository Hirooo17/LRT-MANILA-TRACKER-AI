import React from 'react';
import { Bell, Search, TrainTrack } from 'lucide-react';

export function TopAppBar(props: { title?: string; description?: string }) {
  const { title = 'Dashboard', description = 'Operations overview' } = props;
  
  return (
    <header className="fixed left-0 top-0 z-40 flex h-16 w-full items-center justify-between border-b border-outline-variant bg-surface/95 px-edge-margin backdrop-blur md:sticky md:left-auto md:px-xl">
      <div className="flex min-w-0 items-center gap-sm">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-on-primary md:hidden">
          <TrainTrack size={24} />
        </div>
        <div className="min-w-0">
          <h1 className="truncate font-title-md text-on-surface md:font-headline-lg-mobile">{title}</h1>
          <p className="hidden font-label-md text-on-surface-variant sm:block">{description}</p>
        </div>
      </div>
      <div className="flex items-center gap-sm">
        <label className="hidden h-10 w-72 items-center gap-sm rounded-lg border border-outline-variant bg-surface-container-lowest px-sm lg:flex">
          <Search size={18} className="text-on-surface-variant" />
          <input
            className="w-full bg-transparent font-label-md text-on-surface outline-none placeholder:text-outline"
            placeholder="Search community reports"
            type="search"
          />
        </label>
        <button aria-label="Notifications" className="flex h-10 w-10 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary">
          <Bell size={20} />
        </button>
      </div>
    </header>
  );
}
