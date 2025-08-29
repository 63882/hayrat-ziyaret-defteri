
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AileTespitPage() {
  const [showMenu, setShowMenu] = useState(false);

  const menuItems = [
    { name: 'Ana Sayfa', path: '/', icon: 'ri-home-line' },
    { name: 'Ziyaretçi Bilgileri', path: '/ziyaretciler', icon: 'ri-user-line' },
    { name: 'Ziyaret Takvimi', path: '/ziyaret-takvimi', icon: 'ri-calendar-line' },
    { name: 'Bağış Teslim', path: '/bagis-teslim', icon: 'ri-hand-coin-line' },
    { name: 'Yıllık Takvim', path: '/yillik-takvim', icon: 'ri-calendar-2-line' },
    { name: 'Aylık Bağış Takibi', path: '/aylik-bagis', icon: 'ri-line-chart-line' },
    { name: 'Aile Tespit Sistemi', path: '/aile-tespit', icon: 'ri-team-line' },
    { name: 'Manevi Program', path: '/manevi-program', icon: 'ri-heart-3-line' }
  ];

  return (
    <div className="min-h-screen bg-purple-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="relative p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <i className="ri-menu-line text-xl"></i>
              </button>
              <div className="flex flex-col">
                <Link href="/giris" className="text-xl font-semibold text-green-600 hover:text-green-700 transition-colors">
                  Hayrat İyilikte Beraberiz
                </Link>
                <h1 className="text-lg text-gray-800">Aile Tespit Sistemi</h1>
              </div>
            </div>
          </div>
        </div>

        {showMenu && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="container mx-auto px-4 py-4">
              <nav className="space-y-2">
                {menuItems.map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    className="flex items-center space-x-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                    onClick={() => setShowMenu(false)}
                  >
                    <i className={`${item.icon} text-lg`}></i>
                    <span>{item.name}</span>
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        )}
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-team-line text-purple-600 text-3xl"></i>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Aile Tespit Sistemi</h2>
              <p className="text-gray-600">İhtiyaç sahibi aileleri tespit edin ve kayıt altına alın</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-user-add-line text-purple-600 text-xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Yeni Aile Kaydı</h3>
                <p className="text-gray-600 text-sm mb-4">İhtiyaç sahibi yeni aileleri sisteme kaydedin</p>
                <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors whitespace-nowrap">
                  Aile Ekle
                </button>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-team-fill text-blue-600 text-xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Aile Listesi</h3>
                <p className="text-gray-600 text-sm mb-4">Kayıtlı aileleri görüntüleyin ve düzenleyin</p>
                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap">
                  Aileleri Görüntüle
                </button>
              </div>

              <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-search-line text-green-600 text-xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Aile Arama</h3>
                <p className="text-gray-600 text-sm mb-4">İsim, adres veya telefon ile aile arayın</p>
                <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap">
                  Arama Yap
                </button>
              </div>

              <div className="bg-orange-50 p-6 rounded-lg border border-orange-200">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-file-list-3-line text-orange-600 text-xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">İhtiyaç Analizi</h3>
                <p className="text-gray-600 text-sm mb-4">Ailelerin ihtiyaç durumlarını analiz edin</p>
                <button className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors whitespace-nowrap">
                  Analiz Et
                </button>
              </div>

              <div className="bg-red-50 p-6 rounded-lg border border-red-200">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-bar-chart-line text-red-600 text-xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Raporlama</h3>
                <p className="text-gray-600 text-sm mb-4">Aile istatistikleri ve raporları görüntüleyin</p>
                <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap">
                  Rapor Oluştur
                </button>
              </div>

              <div className="bg-indigo-50 p-6 rounded-lg border border-indigo-200">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-heart-add-line text-indigo-600 text-xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Yardım Takibi</h3>
                <p className="text-gray-600 text-sm mb-4">Ailelere yapılan yardımları takip edin</p>
                <button className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap">
                  Yardım Takibi
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Son Eklenen Aileler</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <i className="ri-user-line text-purple-600"></i>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Mehmet Özkan Ailesi</h4>
                    <p className="text-sm text-gray-600">Haliliye, Şanlıurfa - 4 kişi</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">Acil</span>
                  <button className="p-2 text-gray-400 hover:text-gray-600">
                    <i className="ri-more-line"></i>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <i className="ri-user-line text-purple-600"></i>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Fatma Yılmaz Ailesi</h4>
                    <p className="text-sm text-gray-600">Eyyübiye, Şanlıurfa - 6 kişi</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">Orta</span>
                  <button className="p-2 text-gray-400 hover:text-gray-600">
                    <i className="ri-more-line"></i>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <i className="ri-user-line text-purple-600"></i>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Ali Demir Ailesi</h4>
                    <p className="text-sm text-gray-600">Karaköprü, Şanlıurfa - 3 kişi</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">Düşük</span>
                  <button className="p-2 text-gray-400 hover:text-gray-600">
                    <i className="ri-more-line"></i>
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <button className="text-purple-600 hover:text-purple-700 font-medium">
                Tüm Aileleri Görüntüle
                <i className="ri-arrow-right-line ml-1"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}