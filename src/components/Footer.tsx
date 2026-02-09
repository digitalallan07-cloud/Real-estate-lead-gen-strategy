'use client';

const footerLinks = [
  { label: 'Objective', href: '#objective' },
  { label: 'Audience', href: '#audience' },
  { label: 'Budget', href: '#budget' },
  { label: 'Strategy', href: '#strategy' },
  { label: 'Outcomes', href: '#outcomes' },
  { label: 'Creatives', href: '#creatives' },
  { label: 'Analytics', href: '#analytics' },
  { label: 'Optimization', href: '#optimization' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-6">
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
        <p className="text-center text-xs text-gray-600">
          &copy; 2026 Allan Rufus — Performance Marketing Media Plan & Strategy
        </p>
      </div>
    </footer>
  );
}
