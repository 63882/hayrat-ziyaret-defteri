
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import * as XLSX from 'xlsx';

interface Ziyaretci {
  id: number;
  adSoyad: string;
  telefon: string;
  meslek: string;
  referans: string;
  bolge: string;
  acikAdres: string;
  kumbaraSayisi: number;
  toplamBakiye: number;
  aciklama: string;
}

interface ZiyaretKaydi {
  id: number;
  adSoyad: string;
  ziyaretciKisi: string;
  ziyaretTarihi: string;
  bagis: number;
  aciklama: string;
}

interface BagisTeslim {
  id: number;
  adSoyad: string;
  tarih: string;
  verilenMiktar: number;
  aciklama: string;
}

interface AylikBagis {
  id: number;
  yil: number;
  ay: string;
  degisimYapilanKumbaraSayisi: number;
  toplananMiktar: number;
}

export default function HomePage() {
  const [showMenu, setShowMenu] = useState(false);
  const [istatistikler, setIstatistikler] = useState({
    ziyaretciSayisi: 0,
    toplamBagis: 0,
    ziyaretTakvimiToplami: 0,
    bagisTeslimToplami: 0,
    toplamKumbaraSayisi: 0
  });

  const [aylikBagislar, setAylikBagislar] = useState<AylikBagis[]>([]);
  const [ziyaretKayitlari, setZiyaretKayitlari] = useState<ZiyaretKaydi[]>([]);

  useEffect(() => {
    const updateIstatistikler = () => {
      if (typeof window !== 'undefined') {
        // Ziyaretciler
        const ziyaretcilerStr = localStorage.getItem('ziyaretciler');
        const ziyaretciler: Ziyaretci[] = ziyaretcilerStr ? JSON.parse(ziyaretcilerStr) : [
          {
            id: 1,
            adSoyad: 'Ahmet Yılmaz',
            telefon: '0532 123 45 67',
            meslek: 'Öğretmen',
            referans: 'Mehmet Demir',
            bolge: 'Çankaya',
            acikAdres: 'Kızılay Mahallesi, Atatürk Bulvarı No: 25/7',
            kumbaraSayisi: 3,
            toplamBakiye: 0,
            aciklama: 'Düzenli bağışçı'
          },
          {
            id: 2,
            adSoyad: 'Fatma Özkan',
            telefon: '0545 987 65 43',
            meslek: 'Hemşire',
            referans: 'Ayşe Kaya',
            bolge: 'Keçiören',
            acikAdres: 'Aktepe Mahallesi, Barış Sokak No: 12/A',
            kumbaraSayisi: 2,
            toplamBakiye: 0,
            aciklama: 'Yeni üye'
          }
        ];

        // Ziyaret Kayıtları
        const ziyaretKayitlariStr = localStorage.getItem('ziyaretKayitlari');
        const kayitlar: ZiyaretKaydi[] = ziyaretKayitlariStr ? JSON.parse(ziyaretKayitlariStr) : [
          {
            id: 1,
            adSoyad: 'Ahmet Yılmaz',
            ziyaretciKisi: 'Mehmet Demir',
            ziyaretTarihi: '2024-01-15',
            bagis: 150,
            aciklama: 'Aylık ziyaret'
          },
          {
            id: 2,
            adSoyad: 'Fatma Özkan',
            ziyaretciKisi: 'Ayşe Kaya',
            ziyaretTarihi: '2024-01-20',
            bagis: 200,
            aciklama: 'İlk ziyaret'
          }
        ];

        setZiyaretKayitlari(kayitlar);

        // Bağış Teslimleri
        const bagisTeslimStr = localStorage.getItem('bagisTeslimleri');
        const bagisTeslimleri: BagisTeslim[] = bagisTeslimStr ? JSON.parse(bagisTeslimStr) : [
          {
            id: 1,
            adSoyad: 'Ahmet Yılmaz',
            tarih: '2024-01-25',
            verilenMiktar: 500,
            aciklama: 'Aylık teslim'
          },
          {
            id: 2,
            adSoyad: 'Fatma Özkan',
            tarih: '2024-01-30',
            verilenMiktar: 350,
            aciklama: 'İlk teslim'
          },
          {
            id: 3,
            adSoyad: 'Ahmet Yılmaz',
            tarih: '2024-02-15',
            verilenMiktar: 750,
            aciklama: 'Şubat teslimi'
          },
          {
            id: 4,
            adSoyad: 'Mehmet Demir',
            tarih: '2024-01-20',
            verilenMiktar: 400,
            aciklama: 'İlk teslim'
          }
        ];

        // Aylık bağışları yükle
        const aylikBagisStr = localStorage.getItem('aylikBagislar');
        const aylikData: AylikBagis[] = aylikBagisStr ? JSON.parse(aylikBagisStr) : [
          {
            id: 1,
            yil: 2024,
            ay: 'Ocak',
            degisimYapilanKumbaraSayisi: 5,
            toplananMiktar: 1270
          },
          {
            id: 2,
            yil: 2023,
            ay: 'Aralık',
            degisimYapilanKumbaraSayisi: 4,
            toplananMiktar: 980
          },
          {
            id: 3,
            yil: 2023,
            ay: 'Kasım',
            degisimYapilanKumbaraSayisi: 6,
            toplananMiktar: 1540
          }
        ];

        setAylikBagislar(aylikData);

        const ziyaretciSayisi = ziyaretciler.length;
        const toplamKumbaraSayisi = ziyaretciler.reduce((toplam, ziyaretci) => toplam + ziyaretci.kumbaraSayisi, 0);
        const ziyaretTakvimiToplami = kayitlar.reduce((toplam, kayit) => toplam + kayit.bagis, 0);
        const toplamBagis = ziyaretTakvimiToplami;
        const bagisTeslimToplami = bagisTeslimleri.reduce((toplam, teslim) => toplam + teslim.verilenMiktar, 0);

        setIstatistikler({
          ziyaretciSayisi,
          toplamBagis,
          ziyaretTakvimiToplami,
          bagisTeslimToplami,
          toplamKumbaraSayisi
        });
      }
    };

    updateIstatistikler();

    // LocalStorage değişikliklerini dinle
    const handleStorageChange = () => {
      updateIstatistikler();
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('storage', handleStorageChange);
      window.addEventListener('focus', handleStorageChange);

      // Sayfa yüklendiğinde bir kez daha kontrol et
      const interval = setInterval(updateIstatistikler, 1000);

      return () => {
        window.removeEventListener('storage', handleStorageChange);
        window.removeEventListener('focus', handleStorageChange);
        clearInterval(interval);
      };
    }
  }, []);

  // Sadece bulunduğumuz yılın verilerini grafiklerde göster
  const currentYear = new Date().getFullYear();
  const grafikVerisi = aylikBagislar
    .filter(bagis => bagis.yil === currentYear)
    .sort((a, b) => {
      const aylar = [
        'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
        'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
      ];

      return aylar.indexOf(a.ay) - aylar.indexOf(b.ay);
    })
    .map(bagis => ({
      name: `${bagis.ay} ${bagis.yil}`,
      bagis: bagis.toplananMiktar,
      ziyaret: bagis.degisimYapilanKumbaraSayisi
    }));

  const menuItems = [
    { name: 'Ana Sayfa', path: '/', icon: 'ri-home-line' },
    { name: 'Ziyaretçi Bilgileri', path: '/ziyaretciler', icon: 'ri-user-line' },
    { name: 'Ziyaret Takvimi', path: '/ziyaret-takvimi', icon: 'ri-calendar-line' },
    { name: 'Bağış Teslim', path: '/bagis-teslim', icon: 'ri-hand-coin-line' },
    { name: 'Yıllık Takvim', path: '/yillik-takvim', icon: 'ri-calendar-2-line' },
    { name: 'Aylık Bağış Takibi', path: '/aylik-bagis', icon: 'ri-line-chart-line' }
  ];

  const exportToExcel = () => {
    const excelData = [
      {
        'Metrik': 'Ziyaretçi Sayısı',
        'Değer': istatistikler.ziyaretciSayisi
      },
      {
        'Metrik': 'Toplam Kumbara Sayısı',
        'Değer': istatistikler.toplamKumbaraSayisi
      },
      {
        'Metrik': 'Toplam Bağış',
        'Değer': `${istatistikler.toplamBagis} ₺`
      },
      {
        'Metrik': 'Ziyaret Takvimi Toplamı',
        'Değer': `${istatistikler.ziyaretTakvimiToplami} ₺`
      },
      {
        'Metrik': 'Bağış Teslim Toplamı',
        'Değer': `${istatistikler.bagisTeslimToplami} ₺`
      }
    ];

    const ws = XLSX.utils.json_to_sheet(excelData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'İstatistikler');

    const fileName = `istatistikler_${new Date().toISOString().split('T')[0]}.xlsx`;

    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([wbout], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();

    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-green-50">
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
                <h1 className="text-lg text-gray-800">Ziyaret Defteri</h1>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-1">
              <Link href="/" className="px-3 py-2 text-white bg-blue-600 rounded-md transition-colors whitespace-nowrap">
                Ana Sayfa
              </Link>
              <Link href="/ziyaretciler" className="px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors whitespace-nowrap">
                Ziyaretçiler
              </Link>
              <Link href="/ziyaret-takvimi" className="px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors whitespace-nowrap">
                Ziyaret Takvimi
              </Link>
              <Link href="/bagis-teslim" className="px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors whitespace-nowrap">
                Bağış Teslim
              </Link>
              <Link href="/yillik-takvim" className="px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors whitespace-nowrap">
                Yıllık Takvim
              </Link>
              <Link href="/aylik-bagis" className="px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors whitespace-nowrap">
                Aylık Bağış
              </Link>
            </nav>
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
        <div className="mb-6 flex justify-end">
          <button
            onClick={exportToExcel}
            className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap flex items-center space-x-2 md:px-4 md:py-2"
          >
            <i className="ri-file-excel-2-line"></i>
            <span className="hidden md:inline">Excel'e Aktar</span>
          </button>
        </div>

        <div className="flex gap-6">
          <div className="w-1/2">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Menü</h2>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/ziyaretciler" className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <i className="ri-user-line text-blue-600 text-lg"></i>
                  </div>
                  <h3 className="text-sm font-medium text-gray-900 text-center">Ziyaretçi Bilgileri</h3>
                </div>
              </Link>

              <Link href="/ziyaret-takvimi" className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <i className="ri-calendar-line text-green-600 text-lg"></i>
                  </div>
                  <h3 className="text-sm font-medium text-gray-900 text-center">Ziyaret Takvimi</h3>
                </div>
              </Link>

              <Link href="/bagis-teslim" className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <i className="ri-hand-coin-line text-purple-600 text-lg"></i>
                  </div>
                  <h3 className="text-sm font-medium text-gray-900 text-center">Bağış Teslim</h3>
                </div>
              </Link>

              <Link href="/yillik-takvim" className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <i className="ri-calendar-2-line text-orange-600 text-lg"></i>
                  </div>
                  <h3 className="text-sm font-medium text-gray-900 text-center">Yıllık Takvim</h3>
                </div>
              </Link>

              <Link href="/aylik-bagis" className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow col-span-2">
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <i className="ri-line-chart-line text-red-600 text-lg"></i>
                  </div>
                  <h3 className="text-sm font-medium text-gray-900 text-center">Aylık Bağış Takibi</h3>
                </div>
              </Link>
            </div>
          </div>

          <div className="w-1/2">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">İstatistikler</h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <i className="ri-user-3-line text-blue-600 text-xl"></i>
                  </div>
                  <h3 className="text-sm font-medium text-gray-600 text-center">Ziyaretçi Sayısı</h3>
                  <p className="text-xl font-bold text-gray-900">{istatistikler.ziyaretciSayisi}</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <i className="ri-archive-line text-green-600 text-xl"></i>
                  </div>
                  <h3 className="text-sm font-medium text-gray-600 text-center">Kumbara Sayısı</h3>
                  <p className="text-xl font-bold text-gray-900">{istatistikler.toplamKumbaraSayisi}</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <i className="ri-money-dollar-circle-line text-purple-600 text-xl"></i>
                  </div>
                  <h3 className="text-sm font-medium text-gray-600 text-center">Toplam Bağış</h3>
                  <p className="text-xl font-bold text-gray-900">{istatistikler.toplamBagis} ₺</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <i className="ri-calendar-check-line text-red-600 text-xl"></i>
                  </div>
                  <h3 className="text-sm font-medium text-gray-600 text-center">Ziyaret Toplamı</h3>
                  <p className="text-xl font-bold text-gray-900">{istatistikler.ziyaretTakvimiToplami} ₺</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
              <div className="flex flex-col items-center space-y-2 mb-3">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <i className="ri-hand-coin-line text-orange-600 text-xl"></i>
                </div>
                <h3 className="text-sm font-medium text-gray-600 text-center">Teslim Toplamı</h3>
                <p className="text-xl font-bold text-gray-900">{istatistikler.bagisTeslimToplami} ₺</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">{currentYear} Yılı Aylık Bağış Trendi</h3>
            {grafikVerisi.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={grafikVerisi}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(value, name) => [
                      name === 'bagis' ? `${value} ₺` : value,
                      name === 'bagis' ? 'Bağış Miktarı' : 'Ziyaret Sayısı'
                    ]}
                    labelStyle={{ color: '#374151' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="bagis"
                    stroke="#dc2626"
                    strokeWidth={3}
                    dot={{ fill: '#dc2626', strokeWidth: 2, r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[300px] text-gray-500">
                <div className="text-center">
                  <i className="ri-line-chart-line text-4xl mb-2"></i>
                  <p>{currentYear} yılı için henüz veri yok</p>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">{currentYear} Yılı Ziyaret Sayıları</h3>
            {grafikVerisi.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={grafikVerisi}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(value) => [value, 'Ziyaret Sayısı']}
                    labelStyle={{ color: '#374151' }}
                  />
                  <Bar
                    dataKey="ziyaret"
                    fill="#3b82f6"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[300px] text-gray-500">
                <div className="text-center">
                  <i className="ri-bar-chart-line text-4xl mb-2"></i>
                  <p>{currentYear} yılı için henüz veri yok</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
