import { Link } from 'react-router-dom';

export default function Logo({ to = '/', size = 'default', showText = false }) {
  const sizes = {
    small: { height: '32px', fontSize: '1.2rem' },
    default: { height: '40px', fontSize: '1.5rem' },
    large: { height: '50px', fontSize: '2rem' }
  };
  const currentSize = sizes[size] || sizes.default;

  return (
    <Link 
      to={to} 
      className="logo" 
      style={{ 
        textDecoration: 'none', 
        color: 'inherit', 
        display: 'flex', 
        alignItems: 'center', 
        gap: '8px' 
      }}
    >
      <img
        src="/logo.png"
        alt="ВайПрокат"
        style={{
          height: currentSize.height,
          width: 'auto',
          objectFit: 'contain'
        }}
        onError={(e) => {
          // Если картинка не загрузилась — скрываем её и показываем текст
          e.target.style.display = 'none';
          const textSpan = e.target.nextElementSibling;
          if (textSpan) textSpan.style.display = 'inline';
        }}
      />
      
      {/* Текст показывается только если showText=true ИЛИ картинка не загрузилась */}
      <span 
        className="logo__text" 
        style={{ 
          fontSize: currentSize.fontSize, 
          fontWeight: 800, 
          color: 'var(--primary)',
          display: showText ? 'inline' : 'none'
        }}
      >
        ВайПрокат
      </span>
    </Link>
  );
}