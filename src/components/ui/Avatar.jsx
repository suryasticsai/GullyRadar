import { avatarInitials } from '../../utils/icons.js';

const SIZES = { sm: 22, '': 28, lg: 44, xl: 72 };

export default function Avatar({ name, photo = '', size = '' }) {
  const px = SIZES[size] ?? 28;
  if (photo) return <img className={`avatar-img ${size}`} src={photo} alt={name || 'Rider'} />;
  return (
    <div className="user-avatar" style={{ width: px, height: px, fontSize: Math.max(10, Math.round(px * 0.34)) }}>
      {avatarInitials(name)}
    </div>
  );
}
