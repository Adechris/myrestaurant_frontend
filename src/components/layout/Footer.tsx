import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-dark text-white/80 mt-24">
      <div className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <div className="font-display font-bold text-2xl text-primary flex items-center gap-2">🔥 QuickBite</div>
          <p className="mt-3 text-sm text-white/60">
            Good food. Fast delivery. Zero stress. Lagos' friendliest kitchen.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/menu" className="hover:text-primary">Menu</Link></li>
            <li><Link to="/reserve" className="hover:text-primary">Reserve a table</Link></li>
            <li><Link to="/catering" className="hover:text-primary">Catering</Link></li>
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Visit</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li>📍 Lagos, Nigeria</li>
            <li>🕐 Mon–Sun · 8AM – 10PM</li>
            <li>📞 +234 801 234 5678</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Order fast</h4>
          <a
            href="https://wa.me/2348012345678"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp inline-flex px-4 py-2 rounded-full text-sm"
          >
            💬 WhatsApp us
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 text-xs text-white/50 flex justify-between">
          <span>© {new Date().getFullYear()} QuickBite. All rights reserved.</span>
          <Link to="/admin" className="hover:text-primary">Staff login</Link>
        </div>
      </div>
    </footer>
  );
}
