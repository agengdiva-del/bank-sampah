import React from 'react';
import { Bell, CheckCheck, X } from 'lucide-react';
import { NotificationItem } from '../types';

interface NotificationsSheetProps {
  isOpen: boolean;
  notifications: NotificationItem[];
  onClose: () => void;
  onMarkAllRead: () => void;
}

export const NotificationsSheet: React.FC<NotificationsSheetProps> = ({
  isOpen,
  notifications,
  onClose,
  onMarkAllRead,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 space-y-4 shadow-xl max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#137A3D]" />
            <h2 className="text-[17px] font-bold text-[#122619]">Notifikasi BSA</h2>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-[12px] font-semibold text-[#137A3D] hover:bg-[#EDF5EF] px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1"
            >
              <CheckCheck className="w-4 h-4" />
              Tandai Dibaca
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup notifikasi"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full hover:bg-[#F1F5F2]"
            >
              <X className="w-5 h-5 text-[#4E6957]" />
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          {notifications.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl p-3.5 border transition-colors ${
                item.read
                  ? 'bg-white border-[#E6EEE8]'
                  : 'bg-[#EDF5EF] border-[#CBE2D2]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[14px] font-bold text-[#122619]">{item.title}</p>
                <span className="text-[11px] font-medium text-[#5A7261] shrink-0">
                  {item.timeAgo}
                </span>
              </div>
              <p className="text-[13px] text-[#35503E] mt-1 leading-snug">{item.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
