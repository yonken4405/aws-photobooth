function ThemeLogo({
  theme,
  className = '',
  alt,
  classicSrc = '/awscc/it_summit_logo.png',
  summitSrc = '/awscc/it_summit_logo_light.PNG',
  ...props
}) {
  const src = theme === 'summit'
    ? summitSrc
    : classicSrc;

  const resolvedAlt = alt || 'IT Next Summit';

  return <img src={src} alt={resolvedAlt} className={className} {...props} />;
}

export default ThemeLogo;
