import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          {/* Column 1 - Brand */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3">CozyFlame</h3>
            <p className="text-sm text-gray-400">
              Premium flame-effect diffusers and essential oils for your wellness.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/product/starter-bundle" className="hover:text-orange-400 transition-colors">
                  Shop Bundles
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-orange-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-orange-400 transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Contact */}
          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:support@cozyflame.com" className="hover:text-orange-400 transition-colors">
                  support@cozyflame.com
                </a>
              </li>
              <li className="text-gray-400">
                Free shipping on orders $50+
              </li>
              <li className="text-gray-400">
                30-day money-back guarantee
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-400">
          <p>© {currentYear} CozyFlame. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
