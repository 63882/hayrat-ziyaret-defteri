
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import * as XLSX from 'xlsx';

interface AylikBagis {
  id: number;
  yil: number;
  ay: string;
  degisimYapilanKumbaraSayisi: number;
  toplananMiktar: number;
}

interface ZiyaretKaydi {
  id: number;
  adSoyad: string;
  ziyaretciKisi: string;
  ziyaretTarihi: string;
  bagis: number;
  aciklama: string;
}

export default function AylikBagisPage() {
  const [showMenu, setShowMenu] = useState(false);
  const [aylikBagislar, setAylikBagislar] = useState<AylikBagis[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('aylikBagislar');
      return stored ? JSON.parse(stored) : [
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
    }
    return [];
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('aylikBagislar', JSON.stringify(aylikBagislar));
    }
  }, [aylikBagislar]);

  const [ziyaretKayitlari, setZiyaretKayitlari] = useState<ZiyaretKaydi[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('ziyaretKayitlari');
      if (stored) {
        setZiyaretKayitlari(JSON.parse(stored));
      }
    }
  }, []);

  useEffect(() => {
    const aylikToplamlar: { [key: string]: { toplam: number; ziyaretSayisi: number } } = {};

    ziyaretKayitlari.forEach(kayit => {
      const tarih = new Date(kayit.ziyaretTarihi);
      const yil = tarih.getFullYear();
      const ayIndex = tarih.getMonth();

      const aylar = [
        'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
        'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
      ];

      const ay = aylar[ayIndex];
      const anahtar = `${yil}-${ay}`;

      if (!aylikToplamlar[anahtar]) {
        aylikToplamlar[anahtar] = { toplam: 0, ziyaretSayisi: 0 };
      }

      aylikToplamlar[anahtar].toplam += kayit.bagis;
      aylikToplamlar[anahtar].ziyaretSayisi += 1;
    });

    setAylikBagislar(prev => {
      // Önce otomatik kayıtları temizle
      const manuelKayitlar = prev.filter(item => item.id < 1000000);

      // Yeni otomatik kayıtları oluştur
      const otomatikKayitlar: AylikBagis[] = Object.entries(aylikToplamlar).map(([anahtar, data]) => {
        const [yil, ay] = anahtar.split('-');
        return {
          id: 1000000 + parseInt(yil) * 100 + (aylar.indexOf(ay) + 1), // Benzersiz ID oluştur
          yil: parseInt(yil),
          ay: ay,
          degisimYapilanKumbaraSayisi: data.ziyaretSayisi,
          toplananMiktar: data.toplam
        };
      });

      // Manuel ve otomatik kayıtları birleştir ve sırala
      const tumKayitlar = [...manuelKayitlar, ...otomatikKayitlar];

      return tumKayitlar.sort((a, b) => {
        if (a.yil !== b.yil) return b.yil - a.yil;

        const aylar = [
          'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
          'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
        ];

        return aylar.indexOf(b.ay) - aylar.indexOf(a.ay);
      });
    });
  }, [ziyaretKayitlari]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    yil: new Date().getFullYear(),
    ay: '',
    degisimYapilanKumbaraSayisi: 0,
    toplananMiktar: 0
  });

  const aylar = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      // Güncelleme
      setAylikBagislar(aylikBagislar.map(bagis =>
        bagis.id === editingId
          ? { ...bagis, ...formData, id: editingId }
          : bagis
      ));
    } else {
      // Yeni ekleme
      const newBagis: AylikBagis = {
        id: Date.now(),
        ...formData
      };
      setAylikBagislar([newBagis, ...aylikBagislar]);
    }
    setFormData({
      yil: new Date().getFullYear(),
      ay: '',
      degisimYapilanKumbaraSayisi: 0,
      toplananMiktar: 0
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (bagis: AylikBagis) => {
    if (bagis.id >= 1000000) return; // Otomatik kayıtları düzenleme

    setFormData({
      yil: bagis.yil,
      ay: bagis.ay,
      degisimYapilanKumbaraSayisi: bagis.degisimYapilanKumbaraSayisi,
      toplananMiktar: bagis.toplananMiktar
    });
    setEditingId(bagis.id);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Bu aylık kayıdı silmek istediğinizden emin misiniz?')) {
      setAylikBagislar(aylikBagislar.filter(bagis => bagis.id !== id));
    }
  };

  const toplamKumbara = aylikBagislar.reduce((toplam, bagis) => toplam + bagis.degisimYapilanKumbaraSayisi, 0);
  const toplamMiktar = aylikBagislar.reduce((toplam, bagis) => toplam + bagis.toplananMiktar, 0);

  // Sadece bulunduğumuz yılın verilerini grafiklerde göster
  const currentYear = new Date().getFullYear();
  const grafikVerisi = aylikBagislar
    .filter(bagis => bagis.yil === currentYear) // Sadece mevcut yıl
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
    const excelData = aylikBagislar.map(bagis => ({
      'Yıl': bagis.yil,
      'Ay': bagis.ay,
      'Ziyaret Sayısı': bagis.degisimYapilanKumbaraSayisi,
      'Toplanan Miktar': `${bagis.toplananMiktar.toLocaleString('tr-TR')} ₺`,
      'Ziyaret Başına Ortalama': bagis.degisimYapilanKumbaraSayisi > 0
        ? `${Math.round(bagis.toplananMiktar / bagis.degisimYapilanKumbaraSayisi).toLocaleString('tr-TR')} ₺`
        : '0 ₺',
      'Kaynak': bagis.id >= 1000000 ? 'Ziyaret Takvimi' : 'Manuel'
    }));

    const ws = XLSX.utils.json_to_sheet(excelData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Aylık Bağış');

    const fileName = `aylik_bagis_${new Date().toISOString().split('T')[0]}.xlsx`;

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
                <h1 className="text-lg text-gray-800">Aylık Bağış Takibi</h1>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={exportToExcel}
                className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap md:px-3 md:py-2"
              >
                <i className="ri-file-excel-2-line"></i>
                <span className="hidden md:inline">Excel</span>
              </button>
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
                <Link href="/yillik-takvim" className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm whitespace-nowrap">
                  Yıllık Takvim
                </Link>
                <Link href="/aylik-bagis" className="bg-red-600 text-white px-3 py-2 rounded-md text-sm whitespace-nowrap">
                  Aylık Bağış
                </Link>
              </div>
              <button
                onClick={() => {
                  setEditingId(null);
                  setFormData({
                    yil: new Date().getFullYear(),
                    ay: '',
                    degisimYapilanKumbaraSayisi: 0,
                    toplananMiktar: 0
                  });
                  setShowForm(true);
                }}
                className="bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap md:px-4 md:py-2"
              >
                <i className="ri-add-line"></i>
                <span className="hidden md:inline ml-2">Manuel Kayıt Ekle</span>
              </button>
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
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Aylık Bağış Takibi</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <i className="ri-archive-line text-blue-600 text-xl"></i>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-600">Toplam Ziyaret</h3>
                  <p className="text-2xl font-bold text-gray-900">{toplamKumbara}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <i className="ri-money-dollar-circle-line text-green-600 text-xl"></i>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-600">Toplam Bağış</h3>
                  <p className="text-2xl font-bold text-gray-900">{toplamMiktar.toLocaleString('tr-TR')} ₺</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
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

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto max-h-96">
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">Yıl</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">Ay</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">Ziyaret Sayısı</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">Toplanan Miktar</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">Ziyaret Başına Ortalama</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">Kaynak</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {aylikBagislar.sort((a, b) => {
                  if (a.yil !== b.yil) return b.yil - a.yil;

                  const aylar = [
                    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
                    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
                  ];

                  return aylar.indexOf(b.ay) - aylar.indexOf(a.ay);
                }).map((bagis) => (
                  <tr key={bagis.id} className="hover:bg-red-50 hover:shadow-sm transition-all duration-200 cursor-pointer border-b border-gray-100">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900 whitespace-nowrap border-r border-gray-100">{bagis.yil}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap border-r border-gray-100">{bagis.ay}</td>
                    <td className="px-4 py-3 text-sm text-center text-blue-600 font-medium whitespace-nowrap border-r border-gray-100">{bagis.degisimYapilanKumbaraSayisi}</td>
                    <td className="px-4 py-3 text-sm font-medium text-green-600 whitespace-nowrap border-r border-gray-100">{bagis.toplananMiktar.toLocaleString('tr-TR')} ₺</td>
                    <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap border-r border-gray-100">
                      {bagis.degisimYapilanKumbaraSayisi > 0
                        ? Math.round(bagis.toplananMiktar / bagis.degisimYapilanKumbaraSayisi).toLocaleString('tr-TR') + ' ₺'
                        : '0 ₺'
                      }
                    </td>
                    <td className="px-4 py-3 text-sm whitespace-nowrap border-r border-gray-100">
                      {bagis.id >= 1000000 ? (
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                          Ziyaret Takvimi
                        </span>
                      ) : (
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                          Manuel
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex space-x-1">
                        <button
                          onClick={() => handleEdit(bagis)}
                          className={`text-blue-600 hover:text-blue-800 hover:bg-blue-50 p-1 rounded transition-colors ${bagis.id >= 1000000 ? 'opacity-30 cursor-not-allowed' : ''}`}
                          title={bagis.id >= 1000000 ? 'Otomatik kayıtlar düzenlenemez' : 'Düzenle'}
                          disabled={bagis.id >= 1000000}
                        >
                          <i className="ri-edit-line"></i>
                        </button>
                        <button
                          onClick={() => handleDelete(bagis.id)}
                          className={`text-red-600 hover:text-red-800 hover:bg-red-50 p-1 rounded transition-colors ${bagis.id >= 1000000 ? 'opacity-30 cursor-not-allowed' : ''}`}
                          title={bagis.id >= 1000000 ? 'Otomatik kayıtlar silinemez' : 'Sil'}
                          disabled={bagis.id >= 1000000}
                        >
                          <i className={`ri-delete-bin-line ${bagis.id >= 1000000 ? 'opacity-30' : ''}`}></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-lg w-full">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {editingId ? 'Aylık Kayıt Güncelle' : 'Manuel Aylık Kayıt Ekle'}
                  </h2>
                  <button
                    onClick={() => {
                      setShowForm(false);
                      setEditingId(null);
                    }}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <i className="ri-close-line text-xl"></i>
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Yıl</label>
                      <input
                        type="number"
                        min="2020"
                        max="2030"
                        required
                        value={formData.yil}
                        onChange={(e) => setFormData({ ...formData, yil: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Ay</label>
                      <div className="relative">
                        <select
                          required
                          value={formData.ay}
                          onChange={(e) => setFormData({ ...formData, ay: e.target.value })}
                          className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none"
                        >
                          <option value="">Seçiniz</option>
                          {aylar.map((ay, index) => (
                            <option key={index} value={ay}>{ay}</option>
                          ))}
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                          <i className="ri-arrow-down-s-line text-gray-400"></i>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ziyaret Sayısı</label>
                    <input
                      type="number"
                      min="0"
                      required
                      value={formData.degisimYapilanKumbaraSayisi}
                      onChange={(e) => setFormData({ ...formData, degisimYapilanKumbaraSayisi: parseInt(e.target.value) })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Toplanan Miktar (₺)</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      required
                      value={formData.toplananMiktar}
                      onChange={(e) => setFormData({ ...formData, toplananMiktar: parseFloat(e.target.value) })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <button
                      type="submit"
                      className="bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700 transition-colors whitespace-nowrap"
                    >
                      {editingId ? 'Güncelle' : 'Kaydet'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowForm(false);
                        setEditingId(null);
                      }}
                      className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400 transition-colors whitespace-nowrap"
                    >
                      İptal
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
