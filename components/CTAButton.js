import Link from 'next/link';

const styles = {
  primary: 'bg-accentDark text-white hover:bg-[#4B5944]',
  secondary: 'bg-surface text-ink border border-line hover:bg-sand',
  ghost: 'text-ink hover:text-accentDark',
};

export default function CTAButton({ href, variant = 'primary', children, className = '', ...rest }) {
  const classes = `inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition-colors ${styles[variant]} ${className}`;
  if (href) return <Link href={href} className={classes} {...rest}>{children}</Link>;
  return <button className={classes} {...rest}>{children}</button>;
  primary: 'bg-sage text-white hover:bg-[#5D6E5E]',
  secondary: 'bg-surface text-ink border border-line hover:bg-sageSoft',
  ghost: 'text-ink hover:text-sage',
};

export default function CTAButton({ href, variant = 'primary', children, className = '', ...rest }) {
  const classes = `inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-colors ${styles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
