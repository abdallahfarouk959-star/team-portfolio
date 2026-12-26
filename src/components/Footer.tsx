import fullLogo from '../assets/logo/ao-full.svg';

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
        <img src={fullLogo} className="h-auto w-32" alt="AO Nexus" />
        <p className="text-center font-mono text-xs uppercase tracking-widest text-muted">
          &copy; 2026 AO Nexus. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
