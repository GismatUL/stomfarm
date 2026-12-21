import Link from 'next/link';
import Icon from './Icon';

type Props = {
  eyebrow?: string;
  title: string;
  text?: string;
  more?: { href: string; label: string };
  dark?: boolean;
  as?: 'h1' | 'h2';
};

export default function SectionHead({ eyebrow, title, text, more, dark, as = 'h2' }: Props) {
  const H = as;
  const head = (
    <div className="head">
      {eyebrow && <p className={`eb${dark ? ' on-dark' : ''}`}>{eyebrow}</p>}
      <H className={`d h2`} style={dark ? { color: '#fff' } : undefined}>{title}</H>
      {text && <p className="lead">{text}</p>}
    </div>
  );
  return (
    <div className="head-row">
      {head}
      {more && (
        <Link href={more.href} className={`more${dark ? ' on-dark' : ''}`}>
          {more.label} <Icon name="arrow" size={18} strokeWidth={2} />
        </Link>
      )}
    </div>
  );
}
