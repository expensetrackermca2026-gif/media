import { useState } from 'react';
import { User, Lock, Moon, Sun, Phone, Bell, Shield, CheckCircle2 } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function Settings() {
  const { adminUser, theme, toggleTheme, addToast } = useAdmin();
  const [whatsappNum, setWhatsappNum] = useState('8762097098');
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [displayName, setDisplayName] = useState(adminUser?.name ?? 'Sathish Admin');
  const [notifs, setNotifs] = useState({ newOrders: true, lowStock: true, customerMsg: false });

  const handleSaveProfile = () => {
    addToast('Profile settings saved!', 'success');
  };

  const handleChangePwd = () => {
    if (!currentPwd || !newPwd || !confirmPwd) { addToast('Please fill all fields.', 'error'); return; }
    if (newPwd !== confirmPwd) { addToast('Passwords do not match.', 'error'); return; }
    if (newPwd.length < 6) { addToast('Password must be at least 6 characters.', 'error'); return; }
    addToast('Password updated successfully!', 'success');
    setCurrentPwd(''); setNewPwd(''); setConfirmPwd('');
  };

  const handleSaveWhatsApp = () => {
    addToast(`WhatsApp number updated to ${whatsappNum}`, 'success');
  };

  return (
    <div className="p-6 space-y-5 max-w-2xl">
      <div>
        <h2 className="text-xl font-bold text-white">Settings</h2>
        <p className="text-slate-500 text-sm">Manage your admin panel configuration</p>
      </div>

      {/* Profile */}
      <div className="rounded-2xl border border-white/8 p-5 space-y-4" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="flex items-center gap-3 pb-3 border-b border-white/6">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
            <User className="w-4.5 h-4.5 text-amber-400" style={{ width: 18, height: 18 }} />
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm">Admin Profile</h3>
            <p className="text-slate-500 text-xs">Update your admin account details</p>
          </div>
        </div>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Display Name</label>
            <input value={displayName} onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-amber-500/50 transition-all" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Email Address</label>
            <input value={adminUser?.email ?? ''} disabled
              className="w-full px-3 py-2.5 rounded-xl bg-white/3 border border-white/8 text-slate-500 text-sm cursor-not-allowed" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Role</label>
            <input value={adminUser?.role ?? 'Super Admin'} disabled
              className="w-full px-3 py-2.5 rounded-xl bg-white/3 border border-white/8 text-slate-500 text-sm cursor-not-allowed" />
          </div>
          <button onClick={handleSaveProfile}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-semibold hover:from-amber-500 hover:to-amber-400 transition-all">
            Save Profile
          </button>
        </div>
      </div>

      {/* Change password */}
      <div className="rounded-2xl border border-white/8 p-5 space-y-4" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="flex items-center gap-3 pb-3 border-b border-white/6">
          <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
            <Lock className="w-4.5 h-4.5 text-indigo-400" style={{ width: 18, height: 18 }} />
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm">Change Password</h3>
            <p className="text-slate-500 text-xs">Use a strong password for security</p>
          </div>
        </div>
        <div className="space-y-3">
          {[
            { label: 'Current Password', value: currentPwd, setter: setCurrentPwd },
            { label: 'New Password', value: newPwd, setter: setNewPwd },
            { label: 'Confirm New Password', value: confirmPwd, setter: setConfirmPwd },
          ].map(({ label, value, setter }) => (
            <div key={label}>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">{label}</label>
              <input type="password" value={value} onChange={(e) => setter(e.target.value)} placeholder="••••••••"
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all" />
            </div>
          ))}
          <button onClick={handleChangePwd}
            className="px-4 py-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-semibold hover:bg-indigo-500/15 transition-all flex items-center gap-2">
            <Shield className="w-4 h-4" /> Update Password
          </button>
        </div>
      </div>

      {/* WhatsApp */}
      <div className="rounded-2xl border border-white/8 p-5 space-y-4" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="flex items-center gap-3 pb-3 border-b border-white/6">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <Phone className="w-4.5 h-4.5 text-emerald-400" style={{ width: 18, height: 18 }} />
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm">WhatsApp Business</h3>
            <p className="text-slate-500 text-xs">Order notifications phone number</p>
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">WhatsApp Number</label>
          <div className="flex gap-2">
            <div className="flex items-center px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 text-sm">+91</div>
            <input value={whatsappNum} onChange={(e) => setWhatsappNum(e.target.value)}
              className="flex-1 px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-emerald-500/50 transition-all font-mono" />
          </div>
        </div>
        <button onClick={handleSaveWhatsApp}
          className="px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold hover:bg-emerald-500/15 transition-all flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> Save Number
        </button>
      </div>

      {/* Theme */}
      <div className="rounded-2xl border border-white/8 p-5 space-y-4" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="flex items-center gap-3 pb-3 border-b border-white/6">
          <div className="w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
            {theme === 'dark' ? <Moon className="w-4.5 h-4.5 text-violet-400" style={{ width: 18, height: 18 }} /> : <Sun className="w-4.5 h-4.5 text-amber-400" style={{ width: 18, height: 18 }} />}
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm">Appearance</h3>
            <p className="text-slate-500 text-xs">Choose your preferred theme</p>
          </div>
        </div>
        <div className="flex gap-3">
          {(['dark', 'light'] as const).map((t) => (
            <button key={t} onClick={() => theme !== t && toggleTheme()}
              className={`flex-1 py-3 rounded-xl border text-sm font-medium transition-all flex items-center justify-center gap-2 ${theme === t ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'text-slate-400 border-white/8 hover:border-white/15'}`}>
              {t === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              {t.charAt(0).toUpperCase() + t.slice(1)} Mode
            </button>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div className="rounded-2xl border border-white/8 p-5 space-y-4" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="flex items-center gap-3 pb-3 border-b border-white/6">
          <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
            <Bell className="w-4.5 h-4.5 text-rose-400" style={{ width: 18, height: 18 }} />
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm">Notification Preferences</h3>
            <p className="text-slate-500 text-xs">Choose what triggers alerts</p>
          </div>
        </div>
        <div className="space-y-3">
          {(Object.entries(notifs) as [keyof typeof notifs, boolean][]).map(([key, val]) => {
            const labels: Record<keyof typeof notifs, string> = {
              newOrders: 'New Order Alerts',
              lowStock: 'Low Stock Warnings',
              customerMsg: 'Customer Messages',
            };
            return (
              <div key={key} className="flex items-center justify-between py-2">
                <span className="text-slate-300 text-sm">{labels[key]}</span>
                <button onClick={() => setNotifs({ ...notifs, [key]: !val })}
                  className={`w-10 h-5.5 rounded-full relative transition-all ${val ? 'bg-amber-500' : 'bg-white/10'}`}
                  style={{ height: 22 }}>
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${val ? 'left-5' : 'left-0.5'}`} />
                </button>
              </div>
            );
          })}
        </div>
        <button onClick={() => addToast('Notification preferences saved!', 'success')}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-semibold hover:from-amber-500 hover:to-amber-400 transition-all">
          Save Preferences
        </button>
      </div>

      {/* Version info */}
      <div className="text-center text-slate-600 text-xs pb-4">
        <p>Sathish Media Admin Panel v2.0</p>
        <p className="mt-0.5">© 2025 Sathish Media Production House. All rights reserved.</p>
      </div>
    </div>
  );
}
