export const Card = ({ children, className = '', glow = false }) => {
  return (
    <div className={`glass p-6 rounded-xl ${glow ? 'hover:glow-primary transition-all' : ''} ${className}`}>
      {children}
    </div>
  );
};

export const CardHeader = ({ title, icon: Icon, action }) => {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        {Icon && <Icon className="w-5 h-5 text-brand-primary" />}
        <h3 className="text-lg font-semibold text-brand-on-surface">{title}</h3>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
};
