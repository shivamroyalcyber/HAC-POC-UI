import {
  Download,
  MessageSquare,
  Upload,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import type { AppTab } from '@/types/navigation';
import { APP_TAB_LABELS } from '@/types/navigation';

const NAV_ITEMS: Array<{ tab: AppTab; icon: typeof Upload }> = [
  { tab: 'upload', icon: Upload },
  { tab: 'results', icon: Download },
  { tab: 'chat', icon: MessageSquare },
];

interface AppSidebarProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

export function AppSidebar({ activeTab, onTabChange }: AppSidebarProps) {
  return (
    <>
      <nav
        className="hidden w-60 shrink-0 border-r bg-card md:block"
        aria-label="Main navigation"
      >
        <div className="flex flex-col gap-1 p-4">
          {NAV_ITEMS.map(({ tab, icon: Icon }) => {
            const isActive = activeTab === tab;

            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab)}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {APP_TAB_LABELS[tab]}
              </button>
            );
          })}
        </div>
      </nav>

      <nav
        className="flex border-b bg-card md:hidden"
        role="tablist"
        aria-label="Main navigation"
      >
        {NAV_ITEMS.map(({ tab, icon: Icon }) => {
          const isActive = activeTab === tab;

          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab)}
              className={cn(
                'flex flex-1 flex-col items-center gap-1 px-2 py-3 text-xs font-medium transition-colors',
                isActive
                  ? 'border-b-2 border-primary text-primary'
                  : 'text-muted-foreground',
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="truncate">{APP_TAB_LABELS[tab]}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
