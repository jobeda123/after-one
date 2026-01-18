// Badge Component for status indicators
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
}) => {
  const variants = {
    default: 'bg-gray-100 text-gray-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    danger: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base',
  };

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  );
};

// Status Badge specifically for content status
interface StatusBadgeProps {
  status: 'pending' | 'processing' | 'completed' | 'failed';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  const config = {
    pending: { variant: 'warning' as const, label: 'Pending', icon: '⏳' },
    processing: { variant: 'info' as const, label: 'Processing', icon: '⚙️' },
    completed: { variant: 'success' as const, label: 'Completed', icon: '✓' },
    failed: { variant: 'danger' as const, label: 'Failed', icon: '✗' },
  };

  const { variant, label, icon } = config[status];

  return (
    <Badge variant={variant} className={className}>
      <span className="mr-1">{icon}</span>
      {label}
    </Badge>
  );
};
