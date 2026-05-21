const statusStyles = {
  success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  error: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  warning: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  info: 'bg-brand-primary/10 text-brand-primary border-brand-primary/20',
  default: 'bg-white/5 text-brand-on-surface-variant border-white/10'
};

export const Badge = ({ children, variant = 'default', className = '', pulse = false }) => {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${statusStyles[variant]} ${className}`}>
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${variant === 'success' ? 'bg-emerald-400' : variant === 'error' ? 'bg-rose-400' : 'bg-brand-primary'}`}></span>
          <span className={`relative inline-flex rounded-full h-2 w-2 ${variant === 'success' ? 'bg-emerald-500' : variant === 'error' ? 'bg-rose-500' : 'bg-brand-primary'}`}></span>
        </span>
      )}
      {children}
    </span>
  );
};
