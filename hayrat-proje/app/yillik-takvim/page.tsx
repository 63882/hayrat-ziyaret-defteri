
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface ZiyaretKaydi {
  id: number;
  adSoyad: string;
  ziyaretciKisi: string;
  ziyaretTarihi: string;
  bagis: number;
  aciklama: string;
}

export default function YillikTakvimPage() {
  const [showMenu, setShowMenu] = useState(false);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [ziyaretKayitlari, setZiyaretKayitlari] = useState<ZiyaretKaydi[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('ziyaretKayitlari');
      if (stored) {
        setZiyaretKayitlari(JSON.parse(stored));
      }
    }
  }, []);

  const menuItems = [
    { name: 'Ana Sayfa', path: '/', icon: 'ri-home-line' },
    { name: 'Ziyaretçi Bilgileri', path: '/ziyaretciler', icon: 'ri-user-line' },
    { name: 'Ziyaret Takvimi', path: '/ziyaret-takvimi', icon: 'ri-calendar-line' },
    { name: 'Bağış Teslim', path: '/bagis-teslim', icon: 'ri-hand-coin-line' },
    { name: 'Yıllık Takvim', path: '/yillik-takvim', icon: 'ri-calendar-2-line' },
    { name: 'Aylık Bağış Takibi', path: '/aylik-bagis', icon: 'ri-line-chart-line' }
  ];

  const aylar = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];

  const yillikZiyaretler = ziyaretKayitlari.filter(ziyaret => {
    const ziyaretYili = new Date(ziyaret.ziyaretTarihi).getFullYear();
    return ziyaretYili === selectedYear;
  });

  const aylikZiyaretler: { [ay: string]: { [kisi: string]: number[] } } = {};

  yillikZiyaretler.forEach(ziyaret => {
    const tarih = new Date(ziyaret.ziyaretTarihi);
    const ay = aylar[tarih.getMonth()];
    const gun = tarih.getDate();

    if (!aylikZiyaretler[ay]) {
      aylikZiyaretler[ay] = {};
    }

    if (!aylikZiyaretler[ay][ziyaret.adSoyad]) {
      aylikZiyaretler[ay][ziyaret.adSoyad] = [];
    }

    aylikZiyaretler[ay][ziyaret.adSoyad].push(gun);
  });

  const tumKisiler = Array.from(new Set(yillikZiyaretler.map(z => z.adSoyad))).sort();

  const availableYears = Array.from(new Set(ziyaretKayitlari.map(z => new Date(z.ziyaretTarihi).getFullYear()))).sort((a, b) => b - a);

  return (
    <div className="min-h-screen bg-green-50">
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <i className="ri-menu-line text-xl"></i>
              </button>
              <div className="flex flex-col">
                <Link href="/giris" className="text-xl font-semibold text-green-600 hover:text-green-700 transition-colors">
                  Hayrat İyilikte Beraberiz
                </Link>
                <h1 className="text-lg text-gray-800">Yıllık Takvim</h1>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="hidden md:flex bg-gray-100 rounded-lg p-1">
                <Link href="/" className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm whitespace-nowrap">
                  Ana Sayfa
                </Link>
                <Link href="/ziyaretciler" className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm whitespace-nowrap">
                  Ziyaretçiler
                </Link>
                <Link href="/ziyaret-takvimi" className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm whitespace-nowrap">
                  Ziyaret Takvimi
                </Link>
                <Link href="/bagis-teslim" className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm whitespace-nowrap">
                  Bağış Teslim
                </Link>
                <Link href="/yillik-takvim" className="bg-orange-600 text-white px-3 py-2 rounded-md text-sm whitespace-nowrap">
                  Yıllık Takvim
                </Link>
                <Link href="/aylik-bagis" className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm whitespace-nowrap">
                  Aylık Bağış
                </Link>
              </div>
              <div className="relative">
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                  className="bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 appearance-none focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {availableYears.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <i className="ri-arrow-down-s-line text-gray-400"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        {showMenu && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="container mx-auto px-4 py-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {menuItems.map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setShowMenu(false)}
                    className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <i className={`${item.icon} text-gray-600`}></i>
                    <span className="text-gray-700">{item.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <div className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">{selectedYear} Yıllık Takvim</h1>

        {tumKisiler.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <i className="ri-calendar-line text-4xl text-gray-400 mb-4"></i>
            <h3 className="text-lg font-medium text-gray-600 mb-2">Henüz {selectedYear} yılında ziyaret kaydı yok</h3>
            <p className="text-gray-500">Ziyaret Takvimi sayfasından yeni ziyaret kayıtları ekleyebilirsiniz.</p>
            <Link
              href="/ziyaret-takvimi"
              className="inline-flex items-center space-x-2 mt-4 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
            >
              <i className="ri-add-line"></i>
              <span>Ziyaret Ekle</span>
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200 sticky left-0 bg-gray-50 z-10">
                      Ad Soyad
                    </th>
                    {aylar.map((ay) => (
                      <th key={ay} className="px-4 py-3 text-center text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200 min-w-[100px]">
                        {ay}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {tumKisiler.map((kisi, index) => (
                    <tr key={kisi} className="hover:bg-orange-50 hover:shadow-sm transition-all duration-200 cursor-pointer border-b border-gray-100">
                      <td className="px-4 py-3 text-sm font-medium text-gray-900 whitespace-nowrap border-r border-gray-100 sticky left-0 bg-white z-10">
                        {kisi}
                      </td>
                      {aylar.map((ay) => (
                        <td key={ay} className="px-4 py-3 text-center border-r border-gray-100">
                          {aylikZiyaretler[ay] && aylikZiyaretler[ay][kisi] ? (
                            <div className="flex flex-wrap gap-1 justify-center">
                              {aylikZiyaretler[ay][kisi].sort((a, b) => a - b).map((gun, gunIndex) => (
                                <span
                                  key={gunIndex}
                                  className="inline-flex items-center justify-center w-6 h-6 bg-orange-100 text-orange-800 text-xs font-medium rounded-full"
                                >
                                  {gun}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span className="text-gray-300">-</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="mt-6 bg-white rounded-lg shadow-sm p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">{selectedYear} Yılı Özet</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-orange-50 p-4 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <i className="ri-user-line text-orange-600 text-lg"></i>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-600">Ziyaret Edilen Kişi</h4>
                  <p className="text-xl font-bold text-gray-900">{tumKisiler.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <i className="ri-calendar-check-line text-orange-600 text-lg"></i>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-600">Toplam Ziyaret</h4>
                  <p className="text-xl font-bold text-gray-900">{yillikZiyaretler.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <i className="ri-money-dollar-circle-line text-orange-600 text-lg"></i>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-600">Toplam Bağış</h4>
                  <p className="text-xl font-bold text-gray-900">
                    {yillikZiyaretler.reduce((toplam, ziyaret) => toplam + ziyaret.bagis, 0).toLocaleString('tr-TR')} ₺
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
