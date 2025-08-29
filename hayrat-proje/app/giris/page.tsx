
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function GirisPage() {
  const [showWelcome, setShowWelcome] = useState(false);

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: 'url(https://readdy.ai/api/search-image?query=Historic%20Sanliurfa%20Turkey%20ancient%20stone%20architecture%20traditional%20Middle%20Eastern%20buildings%20warm%20golden%20sunlight%20Mesopotamian%20heritage%20historical%20cityscape%20ancient%20columns%20arches%20cultural%20landmark%20UNESCO%20world%20heritage%20site%20warm%20desert%20tones%20atmospheric%20lighting%20architectural%20details&width=1920&height=1080&seq=1&orientation=landscape)'
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div className="max-w-md w-full relative z-10">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-8 text-center">
          <div className="mb-8">
            <div className="w-32 h-20 mx-auto mb-4 bg-white rounded-lg p-2 shadow-sm">
              <img 
                src="https://static.readdy.ai/image/c679a125e0714ad865514eab319027fb/ec2891b0205c1652c04012643f41268f.jfif" 
                alt="İyilikte Beraberiz Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Hayrat</h1>
            <p className="text-lg text-green-600 font-semibold mb-6">İyilikte Beraberiz</p>
          </div>

          <div className="space-y-4 mb-6">
            <Link
              href="/"
              className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2 whitespace-nowrap"
              onClick={() => setShowWelcome(true)}
            >
              <i className="ri-book-open-line text-xl"></i>
              <span>Ziyaret Defteri</span>
            </Link>

            <Link
              href="/aile-tespit"
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2 whitespace-nowrap"
            >
              <i className="ri-team-line text-xl"></i>
              <span>Aile Tespit Sistemi</span>
            </Link>

            <Link
              href="/manevi-program"
              className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-orange-700 hover:to-red-700 transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2 whitespace-nowrap"
            >
              <i className="ri-heart-3-line text-xl"></i>
              <span>Manevi Program</span>
            </Link>
          </div>
        </div>

        <div className="mt-6 text-center">
          <div className="inline-flex items-center space-x-4 text-sm text-white">
            <div className="flex items-center space-x-1">
              <i className="ri-shield-check-line text-green-400"></i>
              <span>Güvenli</span>
            </div>
            <div className="flex items-center space-x-1">
              <i className="ri-speed-line text-blue-400"></i>
              <span>Hızlı</span>
            </div>
            <div className="flex items-center space-x-1">
              <i className="ri-user-heart-line text-purple-400"></i>
              <span>Kullanıcı Dostu</span>
            </div>
          </div>
        </div>
      </div>

      {showWelcome && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full text-center animate-pulse">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-check-line text-green-600 text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Yönlendiriliyorsunuz...</h3>
            <p className="text-gray-600 text-sm">Lütfen bekleyiniz</p>
          </div>
        </div>
      )}
    </div>
  );
}