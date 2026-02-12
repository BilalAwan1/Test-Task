import { User, Bell, Trash2, CheckCircle } from "lucide-react";
import { useNotificationStore } from "@/store/useNotificationStore";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";

const Navbar = () => {
  const { notifications, markAsRead, clearAll, unreadCount } = useNotificationStore();
  const count = unreadCount();

  return (
    <header className="sticky top-0 z-50 bg-card shadow-navbar border-b border-border">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">L</span>
          </div>
          <div>
            <h1 className="text-base font-semibold text-foreground leading-tight">Lead Management System</h1>
            <p className="text-xs text-muted-foreground">Manage and track your leads efficiently</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <button className="p-2 rounded-lg hover:bg-accent transition-colors relative">
                <Bell size={18} className="text-muted-foreground" />
                {count > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-destructive text-destructive-foreground rounded-full text-[10px] flex items-center justify-center font-bold">
                    {count}
                  </span>
                )}
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="end">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h4 className="font-semibold text-sm">Notifications</h4>
                {notifications.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearAll}
                    className="h-8 text-xs text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 size={14} className="mr-1" />
                    Clear all
                  </Button>
                )}
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center">
                    <Bell size={24} className="mx-auto text-muted-foreground mb-2 opacity-20" />
                    <p className="text-sm text-muted-foreground">No notifications yet</p>
                  </div>
                ) : (
                  <div className="divide-y divide-border">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-4 hover:bg-accent/50 transition-colors relative group ${
                          !n.isRead ? "bg-accent/20" : ""
                        }`}
                      >
                        <div className="flex gap-3">
                          <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                            n.type === 'success' ? 'bg-green-500' : 
                            n.type === 'warning' ? 'bg-yellow-500' : 
                            n.type === 'error' ? 'bg-red-500' : 'bg-primary'
                          }`} />
                          <div className="flex-1">
                            <p className="text-sm text-foreground mb-1">{n.message}</p>
                            <p className="text-[10px] text-muted-foreground">
                              {formatDistanceToNow(new Date(n.timestamp), { addSuffix: true })}
                            </p>
                          </div>
                          {!n.isRead && (
                            <button
                              onClick={() => markAsRead(n.id)}
                              className="opacity-0 group-hover:opacity-100 p-1 rounded-md hover:bg-accent transition-all text-primary"
                              title="Mark as read"
                            >
                              <CheckCircle size={14} />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </PopoverContent>
          </Popover>
          <button className="w-9 h-9 rounded-full bg-accent flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
            <User size={18} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
