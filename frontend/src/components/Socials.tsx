import Icon from './Icon';
import { SOCIALS } from '@/lib/format';
import type { Settings } from '@/lib/types';

export default function Socials({ settings }: { settings: Settings }) {
  const items = SOCIALS.filter(([key]) => settings[key]?.trim());
  if (!items.length) return null;
  return (
    <div className="socials">
      {items.map(([key, icon, label]) => (
        <a key={key} href={settings[key]} target="_blank" rel="noopener" aria-label={label} title={label}
           style={icon === 'whatsapp' ? { background: 'var(--orange)', color: 'var(--ink)' } : undefined}>
          <Icon name={icon} size={22} />
        </a>
      ))}
    </div>
  );
}
