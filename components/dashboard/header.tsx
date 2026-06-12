import { Menu, Bell, User, LogOut } from 'lucide-react'

interface DashboardHeaderProps {
  sidebarOpen: boolean
  onSidebarToggle: (open: boolean) => void
}

export function DashboardHeader({ sidebarOpen, onSidebarToggle }: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-card/95 backdrop-blur-sm">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Left - Menu Toggle */}
        <button
          onClick={() => onSidebarToggle(!sidebarOpen)}
          className="p-2 hover:bg-muted rounded-lg transition-colors md:hidden"
        >
          <Menu className="w-5 h-5 text-foreground" />
        </button>

        {/* Right - User Actions */}
        <div className="flex items-center gap-4 ml-auto">
          {/* Notifications */}
          <button className="relative p-2 hover:bg-muted rounded-lg transition-colors group">
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
          </button>

          {/* User Menu */}
          <div className="flex items-center gap-3 pl-4 border-l border-border/50">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-foreground">Admin User</p>
              <p className="text-xs text-muted-foreground">Facility Manager</p>
            </div>
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
