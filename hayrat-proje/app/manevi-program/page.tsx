
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ManeviProgramPage() {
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
    <div className="min-h-screen bg-orange-50">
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
                <h1 className="text-lg text-gray-800">Manevi Program</h1>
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
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-heart-3-line text-orange-600 text-3xl"></i>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Manevi Program</h2>
              <p className="text-gray-600">Manevi değerleri güçlendiren programları organize edin ve takip edin</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-orange-50 p-6 rounded-lg border border-orange-200">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-calendar-event-line text-orange-600 text-xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Program Planlama</h3>
                <p className="text-gray-600 text-sm mb-4">Yeni manevi programlar planlayın</p>
                <button className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors whitespace-nowrap">
                  Program Ekle
                </button>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-group-line text-blue-600 text-xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Katılımcı Takibi</h3>
                <p className="text-gray-600 text-sm mb-4">Program katılımcılarını yönetin</p>
                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap">
                  Katılımcılar
                </button>
              </div>

              <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-book-open-line text-green-600 text-xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Eğitim İçerikleri</h3>
                <p className="text-gray-600 text-sm mb-4">Manevi eğitim materyalleri</p>
                <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap">
                  İçerikleri Gör
                </button>
              </div>

              <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-bar-chart-box-line text-purple-600 text-xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Program Raporları</h3>
                <p className="text-gray-600 text-sm mb-4">Program istatistikleri ve raporlar</p>
                <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors whitespace-nowrap">
                  Raporlar
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Aktif Programlar</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                      <i className="ri-book-read-line text-orange-600"></i>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Kuran-ı Kerim Dersleri</h4>
                      <p className="text-sm text-gray-600">Her Salı 14:00 - 16:00</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">Aktif</span>
                    <span className="text-sm text-gray-500">25 kişi</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <i className="ri-discuss-line text-blue-600"></i>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Sohbet Halkası</h4>
                      <p className="text-sm text-gray-600">Her Perşembe 19:00 - 21:00</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">Aktif</span>
                    <span className="text-sm text-gray-500">40 kişi</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <i className="ri-parent-line text-purple-600"></i>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Aile Danışmanlığı</h4>
                      <p className="text-sm text-gray-600">Her Cumartesi 10:00 - 12:00</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">Aktif</span>
                    <span className="text-sm text-gray-500">15 kişi</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <i className="ri-heart-2-line text-red-600"></i>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Gençlik Programı</h4>
                      <p className="text-sm text-gray-600">Her Pazar 15:00 - 17:00</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">Planlama</span>
                    <span className="text-sm text-gray-500">12 kişi</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Bu Haftanın Programları</h3>
              <div className="space-y-4">
                <div className="p-4 bg-orange-50 rounded-lg border-l-4 border-orange-600">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-gray-900">Kuran-ı Kerim Dersi</h4>
                    <span className="text-sm text-orange-600 font-medium">Salı</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">14:00 - 16:00</p>
                  <p className="text-xs text-gray-500">Hoca: Mehmet Hoca</p>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-gray-900">Sohbet Halkası</h4>
                    <span className="text-sm text-blue-600 font-medium">Perşembe</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">19:00 - 21:00</p>
                  <p className="text-xs text-gray-500">Konuşmacı: Ahmet Hoca</p>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-600">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-gray-900">Aile Danışmanlığı</h4>
                    <span className="text-sm text-purple-600 font-medium">Cumartesi</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">10:00 - 12:00</p>
                  <p className="text-xs text-gray-500">Danışman: Fatma Hanım</p>
                </div>

                <div className="p-4 bg-red-50 rounded-lg border-l-4 border-red-600">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-gray-900">Gençlik Programı</h4>
                    <span className="text-sm text-red-600 font-medium">Pazar</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">15:00 - 17:00</p>
                  <p className="text-xs text-gray-500">Koordinatör: Ali Hoca</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Bu hafta 4 program planlandı
                  </div>
                  <button className="text-orange-600 hover:text-orange-700 font-medium text-sm">
                    Tüm Programlar
                    <i className="ri-arrow-right-line ml-1"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}