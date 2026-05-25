import { CheckCircle, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import type { Toast } from '../types';

const ICONS: Record<Toast['type'], React.ElementType> = {
  success: CheckCircle,
  error:   AlertCircle,
  info:    Info,
  warning: AlertTriangle,
};

const COLORS: Record<Toast['type'], string> = {
  success: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  error:   'text-red-400 bg-red-500/10 border-red-500/20',
  info:    'text-blue-400 bg-blue-500/10 border-blue-500/20',
  warning: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
};

export default function ToastContainer() {
  const { toasts, removeToast } = useAdmin();

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 max-w-sm">
      {toasts.map((toast) => {
        const Icon = ICONS[toast.type];
        return (
          <div
            key={toast.id}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-xl shadow-lg text-sm font-medium transition-all animate-slideIn ${COLORS[toast.type]}`}
          >
            <Icon className="w-4 h-4 flex-shrink-0" />
            <span className="flex-1">{toast.message}</span>
            <button onClick={() => removeToast(toast.id)} className="opacity-60 hover:opacity-100 transition-opacity">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
