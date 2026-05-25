import { useState } from 'react';
import { Upload, Link, X, ImageIcon } from 'lucide-react';

interface Props {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

export default function ImageUpload({ value, onChange, label = 'Image' }: Props) {
  const [mode, setMode] = useState<'url' | 'file'>('url');
  const [urlInput, setUrlInput] = useState(value.startsWith('data:') ? '' : value);
  const [error, setError] = useState('');

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { setError('Please select a valid image file.'); return; }
    if (file.size > 5 * 1024 * 1024) { setError('File size must be under 5MB.'); return; }
    setError('');
    const reader = new FileReader();
    reader.onload = (ev) => { if (ev.target?.result) onChange(ev.target.result as string); };
    reader.readAsDataURL(file);
  };

  const handleUrlChange = (url: string) => {
    setUrlInput(url);
    onChange(url);
  };

  const clearImage = () => {
    onChange('');
    setUrlInput('');
  };

  return (
    <div>
      <label className="block text-xs font-medium text-slate-300 mb-1.5">{label}</label>

      {/* Mode tabs */}
      <div className="flex gap-2 mb-3">
        {(['url', 'file'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
              mode === m
                ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                : 'text-slate-500 border-white/8 hover:text-slate-300'
            }`}
          >
            {m === 'url' ? <Link className="w-3.5 h-3.5" /> : <Upload className="w-3.5 h-3.5" />}
            {m === 'url' ? 'URL' : 'Upload'}
          </button>
        ))}
      </div>

      {mode === 'url' && (
        <input
          type="url"
          value={urlInput}
          onChange={(e) => handleUrlChange(e.target.value)}
          placeholder="https://example.com/image.jpg"
          className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all"
        />
      )}

      {mode === 'file' && (
        <label className="flex flex-col items-center justify-center w-full h-24 rounded-xl border-2 border-dashed border-white/10 hover:border-amber-500/30 cursor-pointer bg-white/3 hover:bg-white/5 transition-all">
          <Upload className="w-5 h-5 text-slate-500 mb-1" />
          <span className="text-slate-500 text-xs">Click to upload (max 5MB)</span>
          <input type="file" className="hidden" accept="image/*" onChange={handleFile} />
        </label>
      )}

      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}

      {/* Preview */}
      {value && (
        <div className="mt-3 relative inline-block">
          <img
            src={value}
            alt="Preview"
            className="w-24 h-20 object-cover rounded-xl border border-white/10"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/placeholder/400/300';
            }}
          />
          <button
            type="button"
            onClick={clearImage}
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-400 transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {!value && (
        <div className="mt-3 w-24 h-20 rounded-xl border border-dashed border-white/10 flex items-center justify-center">
          <ImageIcon className="w-6 h-6 text-slate-700" />
        </div>
      )}
    </div>
  );
}
