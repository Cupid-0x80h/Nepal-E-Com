import { t } from '../lib/i18n';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">NepalECom</h3>
            <p className="text-sm">Your trusted online shopping destination in Nepal</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-primary-400">Home</a></li>
              <li><a href="/products" className="hover:text-primary-400">Products</a></li>
              <li><a href="/about" className="hover:text-primary-400">About Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/products?category=electronics" className="hover:text-primary-400">Electronics</a></li>
              <li><a href="/products?category=clothes" className="hover:text-primary-400">Clothes</a></li>
              <li><a href="/products?category=household" className="hover:text-primary-400">Household</a></li>
              <li><a href="/products?category=beauty" className="hover:text-primary-400">Beauty</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>Email: bhujelupesh@gmail.com</li>
              <li>Phone: +977-1-1234567</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2025 NepalECom. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

