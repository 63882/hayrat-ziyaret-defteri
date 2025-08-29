
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import * as XLSX from 'xlsx';

interface BagisTeslim {
  id: number;
  adSoyad: string;
  tarih: string;
  verilenMiktar: number;
  aciklama: string;
}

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

export default function BagisTeslimPage() {
  const [showMenu, setShowMenu] = useState(false);
  const [bagisTeslimleri, setBagisTeslimleri] = useState<BagisTeslim[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('bagisTeslimleri');
      return stored ? JSON.parse(stored) : [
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
    }
    return [];
  });

  const [ziyaretciListesi, setZiyaretciListesi] = useState<string[]>([]);
  const [ziyaretYapanListesi, setZiyaretYapanListesi] = useState<string[]>([]);

  // Ziyaretçileri ve ziyaret yapanları localStorage'dan yükle
  useEffect(() => {
    const updateListeler = () => {
      if (typeof window !== 'undefined') {
        // Ziyaretçiler listesi
        const stored = localStorage.getItem('ziyaretciler');
        const ziyaretciler: Ziyaretci[] = stored ? JSON.parse(stored) : [];
        const adSoyadlar = ziyaretciler.map(z => z.adSoyad);
        setZiyaretciListesi(adSoyadlar);

        // Ziyaret takviminden ziyaret yapanları al
        const ziyaretKayitlari = localStorage.getItem('ziyaretKayitlari');
        if (ziyaretKayitlari) {
          const kayitlar = JSON.parse(ziyaretKayitlari);
          const tumZiyaretYapanlar = new Set<string>();

          kayitlar.forEach((kayit: any) => {
            if (kayit.ziyaretciKisi) {
              const ziyaretciler = kayit.ziyaretciKisi.split(', ').map((z: string) => z.trim());
              ziyaretciler.forEach((z: string) => tumZiyaretYapanlar.add(z));
            }
          });

          setZiyaretYapanListesi(Array.from(tumZiyaretYapanlar).sort());
        }
      }
    };

    updateListeler();

    // Storage değişikliklerini dinle
    const handleStorageChange = () => {
      updateListeler();
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('storage', handleStorageChange);
      window.addEventListener('focus', handleStorageChange);

      return () => {
        window.removeEventListener('storage', handleStorageChange);
        window.removeEventListener('focus', handleStorageChange);
      };
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('bagisTeslimleri', JSON.stringify(bagisTeslimleri));
    }
  }, [bagisTeslimleri]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    adSoyad: '',
    tarih: '',
    verilenMiktar: 0,
    aciklama: ''
  });

  const [manuelAdSoyad, setManuelAdSoyad] = useState('');

  const kisiBasinaToplam = bagisTeslimleri.reduce((acc, teslim) => {
    if (!acc[teslim.adSoyad]) {
      acc[teslim.adSoyad] = 0;
    }
    acc[teslim.adSoyad] += teslim.verilenMiktar;
    return acc;
  }, {} as { [key: string]: number });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const finalAdSoyad = manuelAdSoyad.trim() || formData.adSoyad;

    if (editingId) {
      // Güncelleme
      setBagisTeslimleri(bagisTeslimleri.map(teslim =>
        teslim.id === editingId
          ? { ...teslim, ...formData, adSoyad: finalAdSoyad, id: editingId }
          : teslim
      ));
    } else {
      // Yeni ekleme
      const newTeslim: BagisTeslim = {
        id: Date.now(),
        ...formData,
        adSoyad: finalAdSoyad
      };
      setBagisTeslimleri([...bagisTeslimleri, newTeslim]);
    }
    setFormData({
      adSoyad: '',
      tarih: '',
      verilenMiktar: 0,
      aciklama: ''
    });
    setManuelAdSoyad('');
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (teslim: BagisTeslim) => {
    setFormData({
      adSoyad: teslim.adSoyad,
      tarih: teslim.tarih,
      verilenMiktar: teslim.verilenMiktar,
      aciklama: teslim.aciklama
    });

    // Eğer mevcut ad soyad listede yoksa manuel alana koy
    if (!ziyaretYapanListesi.includes(teslim.adSoyad)) {
      setManuelAdSoyad(teslim.adSoyad);
      setFormData(prev => ({ ...prev, adSoyad: '' }));
    } else {
      setManuelAdSoyad('');
    }

    setEditingId(teslim.id);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Bu teslim kaydını silmek istediğinizden emin misiniz?')) {
      setBagisTeslimleri(bagisTeslimleri.filter(teslim => teslim.id !== id));
    }
  };

  const formatTarih = (tarih: string) => {
    return new Date(tarih).toLocaleDateString('tr-TR');
  };

  const toplamTeslim = bagisTeslimleri.reduce((toplam, teslim) => toplam + teslim.verilenMiktar, 0);

  const menuItems = [
    { name: 'Ana Sayfa', path: '/', icon: 'ri-home-line' },
    { name: 'Ziyaretçi Bilgileri', path: '/ziyaretciler', icon: 'ri-user-line' },
    { name: 'Ziyaret Takvimi', path: '/ziyaret-takvimi', icon: 'ri-calendar-line' },
    { name: 'Bağış Teslim', path: '/bagis-teslim', icon: 'ri-hand-coin-line' },
    { name: 'Yıllık Takvim', path: '/yillik-takvim', icon: 'ri-calendar-2-line' },
    { name: 'Aylık Bağış Takibi', path: '/aylik-bagis', icon: 'ri-line-chart-line' }
  ];

  const exportToExcel = () => {
    const excelData = bagisTeslimleri.map(teslim => ({
      'Ad Soyad': teslim.adSoyad,
      'Tarih': formatTarih(teslim.tarih),
      'Verilen Miktar': `${teslim.verilenMiktar.toLocaleString('tr-TR')} ₺`,
      'Açıklama': teslim.aciklama
    }));

    const ws = XLSX.utils.json_to_sheet(excelData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Bağış Teslim');

    const fileName = `bagis_teslim_${new Date().toISOString().split('T')[0]}.xlsx`;

    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([wbout], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();

    window.URL.revokeObjectURL(url);
  };

  const importFromExcel = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, {
          raw: false,
          defval: '',
          header: 1
        });

        const headers = jsonData[0] as string[];
        const dataRows = jsonData.slice(1);

        console.log('Excel başlıkları:', headers);
        console.log('Excel verileri:', dataRows);

        const newTeslimatlar: BagisTeslim[] = dataRows.map((row: any, index: number) => {
          const rowData: any = {};

          headers.forEach((header, colIndex) => {
            rowData[header] = row[colIndex] || '';
          });

          console.log(`Satır ${index + 1} verisi:`, rowData);

          // Tarih formatını düzgün şekilde parse et
          let formattedDate = '';
          const tarihValue = rowData['Tarih'] || '';

          if (tarihValue) {
            try {
              if (typeof tarihValue === 'number') {
                // Excel tarih numarası
                const excelDate = new Date((tarihValue - 25569) * 86400 * 1000);
                formattedDate = excelDate.toISOString().split('T')[0];
              } else {
                const parsedDate = new Date(tarihValue);
                if (!isNaN(parsedDate.getTime())) {
                  formattedDate = parsedDate.toISOString().split('T')[0];
                }
              }
            } catch (error) {
              console.error('Tarih formatı hatası:', error);
            }
          }

          // Verilen miktarı düzgün şekilde parse et
          let verilenMiktar = 0;
          const miktarValue = rowData['Verilen Miktar'] || rowData['Miktar'] || rowData['Bağış'] || '';

          if (miktarValue !== '') {
            if (typeof miktarValue === 'number') {
              verilenMiktar = miktarValue;
            } else {
              const numStr = String(miktarValue).replace(/[^0-9.,\\-]/g, '').replace(',', '.');
              verilenMiktar = parseFloat(numStr) || 0;
            }
          }

          return {
            id: Date.now() + index + Math.random(),
            adSoyad: String(rowData['Ad Soyad'] || rowData['Ad'] || rowData['İsim'] || '').trim(),
            tarih: formattedDate,
            verilenMiktar: verilenMiktar,
            aciklama: String(rowData['Açıklama'] || rowData['Not'] || '').trim()
          };
        });

        console.log('İşlenmiş veriler:', newTeslimatlar);

        const validTeslimatlar = newTeslimatlar.filter(teslim =>
          teslim.adSoyad && teslim.adSoyad.length > 0
        );

        console.log('Geçerli veriler:', validTeslimatlar);

        if (validTeslimatlar.length > 0) {
          setBagisTeslimleri(prev => [...prev, ...validTeslimatlar]);
          alert(`✅ Başarılı!\n${validTeslimatlar.length} teslim kaydı içeri aktarıldı.\n\nÖrnek veriler:\n${validTeslimatlar.slice(0, 3).map(t => `• ${t.adSoyad} - ${t.verilenMiktar} ₺`).join('\n')}`);
        } else {
          alert(`❌ Veri bulunamadı!\n\nExcel dosyanızın ilk satırında şu başlıklar olmalı:\n• Ad Soyad\n• Tarih\n• Verilen Miktar\n• Açıklama\n\nMevcut başlıklar: ${headers.join(', ')}`);
        }
      } catch (error) {
        console.error('Excel import error:', error);
        alert(`❌ Hata oluştu!\n\nDosya okuma hatası: ${error}\n\nLütfen Excel dosyasının düzgün formatlandığından emin olun.`);
      }
    };
    reader.readAsArrayBuffer(file);
    event.target.value = '';
  };

  return (
    <div className="min-h-screen bg-green-50">
      <div className="bg-white shadow-sm border-b relative sticky top-0 z-50">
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
                <h1 className="text-lg text-gray-800">Bağış Teslim</h1>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={importFromExcel}
                className="hidden"
                id="excel-import-bagis"
              />
              <label
                htmlFor="excel-import-bagis"
                className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap flex items-center space-x-2 md:px-3 md:py-2 cursor-pointer"
              >
                <i className="ri-file-excel-2-line"></i>
                <span className="hidden md:inline">İçeri Aktar</span>
              </label>
              <button
                onClick={exportToExcel}
                className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap flex items-center space-x-2 md:px-3 md:py-2"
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
                <Link href="/bagis-teslim" className="bg-purple-600 text-white px-3 py-2 rounded-md text-sm whitespace-nowrap">
                  Bağış Teslim
                </Link>
                <Link href="/yillik-takvim" className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm whitespace-nowrap">
                  Yıllık Takvim
                </Link>
                <Link href="/aylik-bagis" className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm whitespace-nowrap">
                  Aylık Bağış
                </Link>
              </div>
              <button
                onClick={() => {
                  setEditingId(null);
                  setFormData({
                    adSoyad: '',
                    tarih: '',
                    verilenMiktar: 0,
                    aciklama: ''
                  });
                  setShowForm(true);
                }}
                className="bg-purple-600 text-white p-2 rounded-lg hover:bg-purple-700 transition-colors whitespace-nowrap md:px-4 md:py-2"
              >
                <i className="ri-add-line"></i>
                <span className="hidden md:inline ml-2">Yeni Teslim Ekle</span>
              </button>
            </div>
          </div>
        </div>
        {showMenu && (
          <div className="absolute top-full left-0 right-0 bg-white border-b shadow-lg z-40">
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
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Bağış Teslim</h1>
          <div className="bg-white rounded-lg shadow-sm p-3 flex items-center space-x-3">
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <i className="ri-money-dollar-circle-line text-purple-600 text-sm"></i>
            </div>
            <div>
              <h3 className="text-xs font-medium text-gray-600">Toplam Teslim</h3>
              <p className="text-lg font-bold text-gray-900">{toplamTeslim.toLocaleString('tr-TR')} ₺</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Kişi Bazında Toplam Tutarlar</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {Object.entries(kisiBasinaToplam).map(([kisi, toplam]) => (
              <div key={kisi} className="bg-gray-50 p-3 rounded-lg">
                <div className="text-center">
                  <div className="text-sm font-medium text-gray-700 mb-1">{kisi}</div>
                  <div className="text-lg font-bold text-purple-600">{toplam.toLocaleString('tr-TR')} ₺</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto max-h-96">
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">Ad Soyad</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">Tarih</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">Verilen Miktar</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">Açıklama</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {bagisTeslimleri.map((teslim) => (
                  <tr key={teslim.id} className="hover:bg-purple-50 hover:shadow-sm transition-all duration-200 cursor-pointer border-b border-gray-100">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900 whitespace-nowrap border-r border-gray-100">{teslim.adSoyad}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap border-r border-gray-100">{formatTarih(teslim.tarih)}</td>
                    <td className="px-4 py-3 text-sm font-medium text-purple-600 whitespace-nowrap border-r border-gray-100">{teslim.verilenMiktar.toLocaleString('tr-TR')} ₺</td>
                    <td className="px-4 py-3 text-sm text-gray-600 max-w-xs truncate border-r border-gray-100">{teslim.aciklama}</td>
                    <td className="px-4 py-3">
                      <div className="flex space-x-1">
                        <button
                          onClick={() => handleEdit(teslim)}
                          className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 p-1 rounded transition-colors"
                          title="Düzenle"
                        >
                          <i className="ri-edit-line"></i>
                        </button>
                        <button
                          onClick={() => handleDelete(teslim.id)}
                          className="text-red-600 hover:text-red-800 hover:bg-red-50 p-1 rounded transition-colors"
                          title="Sil"
                        >
                          <i className="ri-delete-bin-line"></i>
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
                    {editingId ? 'Bağış Teslim Bilgilerini Güncelle' : 'Yeni Bağış Teslim Ekle'}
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
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ad Soyad</label>
                    <div className="space-y-2">
                      <div className="relative">
                        <select
                          value={formData.adSoyad}
                          onChange={(e) => {
                            setFormData({ ...formData, adSoyad: e.target.value });
                            if (e.target.value) setManuelAdSoyad(''); // Seçim yapılırsa manuel alanı temizle
                          }}
                          className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none"
                        >
                          <option value="">Listeden seçiniz</option>
                          {ziyaretYapanListesi.map((isim, index) => (
                            <option key={index} value={isim}>
                              {isim}
                            </option>
                          ))}
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                          <i className="ri-arrow-down-s-line text-gray-400"></i>
                        </div>
                      </div>

                      <div className="text-center text-xs text-gray-500">veya</div>

                      <input
                        type="text"
                        placeholder="Manuel ad soyad girin"
                        value={manuelAdSoyad}
                        onChange={(e) => {
                          setManuelAdSoyad(e.target.value);
                          if (e.target.value) setFormData(prev => ({ ...prev, adSoyad: '' })); // Manuel yazılırsa seçimi temizle
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />

                      {!formData.adSoyad && !manuelAdSoyad.trim() && (
                        <p className="text-xs text-red-500">Listeden seçim yapın veya manuel girin</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Teslim Tarihi</label>
                    <input
                      type="date"
                      required
                      value={formData.tarih}
                      onChange={(e) => setFormData({ ...formData, tarih: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Verilen Miktar (₺)</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      required
                      value={formData.verilenMiktar}
                      onChange={(e) => setFormData({ ...formData, verilenMiktar: parseFloat(e.target.value) })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Açıklama</label>
                    <textarea
                      value={formData.aciklama}
                      onChange={(e) => setFormData({ ...formData, aciklama: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      rows={3}
                    />
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <button
                      type="submit"
                      className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 transition-colors whitespace-nowrap"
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
