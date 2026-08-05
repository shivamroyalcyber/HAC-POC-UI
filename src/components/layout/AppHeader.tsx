import { ThemeToggle } from '@/components/layout/ThemeToggle';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="flex h-16 items-center justify-between gap-4 px-4 md:px-6">
        <div className="flex min-w-0 items-center gap-4">
          <img
            src="/logo.jpg"
            alt="Hassan Allam Holding"
            className="h-10 w-auto object-contain"
          />
          <div className="min-w-0 border-l pl-4">
            <h1 className="truncate text-base font-semibold tracking-tight md:text-lg">
              HAC BOQ Extraction Platform
            </h1>
            <p className="hidden text-xs text-muted-foreground sm:block">
              Enterprise document extraction and analysis
            </p>
          </div>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
