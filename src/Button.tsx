interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
 }

export function Button({ onClick, children, variant = 'primary' }: ButtonProps) {
    return (
        <button
            onClick={onClick}
            style={{
                backgroundColor: variant === 'primary' ? '#007bff' : '#6c757d',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                margin: '0 5px',
                borderRadius: '4px'
            }}
        >
            {children}
        </button>
    );
}
