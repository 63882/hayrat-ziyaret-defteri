
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import * as XLSX from 'xlsx';

interface ZiyaretKaydi {
  id: number;
  adSoyad: string;
  ziyaretciKisi: string;
  ziyaretTarihi: string;
  bagis: number;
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

export default function ZiyaretTakvimiPage() {
  const [showMenu, setShowMenu] = useState(false);
  const [ziyaretKayitlari, setZiyaretKayitlari] = useState<ZiyaretKaydi[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('ziyaretKayitlari');
      return stored ? JSON.parse(stored) : [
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
    }
    return [];
  });

  const [ziyaretciListesi, setZiyaretciListesi] = useState<string[]>([]);

  // Ziyaretçileri localStorage'dan yükle
  useEffect(() => {
    const updateZiyaretciListesi = () => {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('ziyaretciler');
        const ziyaretciler: Ziyaretci[] = stored ? JSON.parse(stored) : [];
        const adSoyadlar = ziyaretciler.map(z => z.adSoyad);
        setZiyaretciListesi(adSoyadlar);
      }
    };

    updateZiyaretciListesi();

    // Storage değişikliklerini dinle
    const handleStorageChange = () => {
      updateZiyaretciListesi();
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
      localStorage.setItem('ziyaretKayitlari', JSON.stringify(ziyaretKayitlari));
    }
  }, [ziyaretKayitlari]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    adSoyad: '',
    ziyaretciKisi: '',
    ziyaretTarihi: '',
    bagis: 0,
    aciklama: ''
  });

  const ziyaretYapanlar = [
    'AHMET HÜSREV KABUK',
    'AHMET ÇAĞLAR', 
    'SALİH YAKUT',
    'M. EMİN KIZILKAYA'
  ];

  const [secilenZiyaretciler, setSecilenZiyaretciler] = useState<string[]>([]);
  const [manuelZiyaretci, setManuelZiyaretci] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const tumZiyaretciler = [...secilenZiyaretciler];
    if (manuelZiyaretci.trim()) {
      tumZiyaretciler.push(manuelZiyaretci.trim());
    }

    const ziyaretciKisiStr = tumZiyaretciler.join(', ');

    if (editingId) {
      // Güncelleme
      setZiyaretKayitlari(ziyaretKayitlari.map(ziyaret =>
        ziyaret.id === editingId
          ? { ...ziyaret, ...formData, ziyaretciKisi: ziyaretciKisiStr, id: editingId }
          : ziyaret
      ));
    } else {
      // Yeni ekleme
      const newZiyaret: ZiyaretKaydi = {
        id: Date.now(),
        ...formData,
        ziyaretciKisi: ziyaretciKisiStr
      };
      setZiyaretKayitlari([...ziyaretKayitlari, newZiyaret]);
    }
    setFormData({
      adSoyad: '',
      ziyaretciKisi: '',
      ziyaretTarihi: '',
      bagis: 0,
      aciklama: ''
    });
    setSecilenZiyaretciler([]);
    setManuelZiyaretci('');
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (ziyaret: ZiyaretKaydi) => {
    setFormData({
      adSoyad: ziyaret.adSoyad,
      ziyaretciKisi: ziyaret.ziyaretciKisi,
      ziyaretTarihi: ziyaret.ziyaretTarihi,
      bagis: ziyaret.bagis,
      aciklama: ziyaret.aciklama
    });

    // Mevcut ziyaretçileri parse et
    const mevcutZiyaretciler = ziyaret.ziyaretciKisi.split(', ').map(z => z.trim());
    const secilenler = mevcutZiyaretciler.filter(z => ziyaretYapanlar.includes(z));
    const manuel = mevcutZiyaretciler.filter(z => !ziyaretYapanlar.includes(z)).join(', ');

    setSecilenZiyaretciler(secilenler);
    setManuelZiyaretci(manuel);
    setEditingId(ziyaret.id);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Bu ziyaret kaydını silmek istediğinizden emin misiniz?')) {
      setZiyaretKayitlari(ziyaretKayitlari.filter(ziyaret => ziyaret.id !== id));
    }
  };

  const formatTarih = (tarih: string) => {
    return new Date(tarih).toLocaleDateString('tr-TR');
  };

  const menuItems = [
    { name: 'Ana Sayfa', path: '/', icon: 'ri-home-line' },
    { name: 'Ziyaretçi Bilgileri', path: '/ziyaretciler', icon: 'ri-user-line' },
    { name: 'Ziyaret Takvimi', path: '/ziyaret-takvimi', icon: 'ri-calendar-line' },
    { name: 'Bağış Teslim', path: '/bagis-teslim', icon: 'ri-hand-coin-line' },
    { name: 'Yıllık Takvim', path: '/yillik-takvim', icon: 'ri-calendar-2-line' },
    { name: 'Aylık Bağış Takibi', path: '/aylik-bagis', icon: 'ri-line-chart-line' }
  ];

  const exportToExcel = () => {
    const excelData = ziyaretKayitlari.map(ziyaret => ({
      'Ad Soyad': ziyaret.adSoyad,
      'Ziyareti Yapan': ziyaret.ziyaretciKisi,
      'Ziyaret Tarihi': formatTarih(ziyaret.ziyaretTarihi),
      'Bağış': `${ziyaret.bagis} ₺`,
      'Açıklama': ziyaret.aciklama
    }));

    const ws = XLSX.utils.json_to_sheet(excelData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Ziyaret Takvimi');

    const fileName = `ziyaret_takvimi_${new Date().toISOString().split('T')[0]}.xlsx`;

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

        const newZiyaretler: ZiyaretKaydi[] = dataRows.map((row: any, index: number) => {
          const rowData: any = {};

          headers.forEach((header, colIndex) => {
            rowData[header] = row[colIndex] || '';
          });

          console.log(`Satır ${index + 1} verisi:`, rowData);

          // Tarih formatını düzgün şekilde parse et
          let formattedDate = '';
          const tarihValue = rowData['Ziyaret Tarihi'] || rowData['Tarih'] || '';

          if (tarihValue) {
            try {
              if (typeof tarihValue === 'number') {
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

          // Bağış miktarını düzgün şekilde parse et
          let bagisAmount = 0;
          const bagisValue = rowData['Bağış'] || rowData['Miktar'] || '';

          if (bagisValue !== '') {
            if (typeof bagisValue === 'number') {
              bagisAmount = bagisValue;
            } else {
              const numStr = String(bagisValue).replace(/[^0-9.,\\-]/g, '').replace(',', '.');
              bagisAmount = parseFloat(numStr) || 0;
            }
          }

          return {
            id: Date.now() + index + Math.random(),
            adSoyad: String(rowData['Ad Soyad'] || rowData['Ad'] || rowData['İsim'] || '').trim(),
            ziyaretciKisi: String(rowData['Ziyareti Yapan'] || rowData['Ziyaretçi'] || '').trim(),
            ziyaretTarihi: formattedDate,
            bagis: bagisAmount,
            aciklama: String(rowData['Açıklama'] || rowData['Not'] || '').trim()
          };
        });

        console.log('İşlenmiş veriler:', newZiyaretler);

        const validZiyaretler = newZiyaretler.filter(ziyaret =>
          ziyaret.adSoyad && ziyaret.adSoyad.length > 0
        );

        console.log('Geçerli veriler:', validZiyaretler);

        if (validZiyaretler.length > 0) {
          setZiyaretKayitlari(prev => [...prev, ...validZiyaretler]);
          alert(`✅ Başarılı!\\n${validZiyaretler.length} ziyaret kaydı içeri aktarıldı.\\n\\nÖrnek veriler:\\n${validZiyaretler.slice(0, 3).map(z => `• ${z.adSoyad} - ${z.bagis} ₺`).join('\\n')}`);
        } else {
          alert(`❌ Veri bulunamadı!\\n\\nExcel dosyanızın ilk satırında şu başlıklar olmalı:\\n• Ad Soyad\\n• Ziyareti Yapan\\n• Ziyaret Tarihi\\n• Bağış\\n\\nMevcut başlıklar: ${headers.join(', ')}`);
        }
      } catch (error) {
        console.error('Excel import error:', error);
        alert(`❌ Hata oluştu!\\n\\nDosya okuma hatası: ${error}\\n\\nLütfen Excel dosyasının düzgün formatlandığından emin olun.`);
      }
    };
    reader.readAsArrayBuffer(file);
    event.target.value = '';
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
                <h1 className="text-lg text-gray-800">Ziyaret Takvimi</h1>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={importFromExcel}
                className="hidden"
                id="excel-import-ziyaret"
              />
              <label
                htmlFor="excel-import-ziyaret"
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
                <Link href="/ziyaret-takvimi" className="bg-green-600 text-white px-3 py-2 rounded-md text-sm whitespace-nowrap">
                  Ziyaret Takvimi
                </Link>
                <Link href="/bagis-teslim" className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm whitespace-nowrap">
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
                    ziyaretciKisi: '',
                    ziyaretTarihi: '',
                    bagis: 0,
                    aciklama: ''
                  });
                  setSecilenZiyaretciler([]);
                  setManuelZiyaretci('');
                  setShowForm(true);
                }}
                className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap md:px-4 md:py-2"
              >
                <i className="ri-add-line"></i>
                <span className="hidden md:inline ml-2">Yeni Ziyaret Ekle</span>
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
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Ziyaret Takvimi</h1>
          <div className="flex items-center space-x-4">
            <div className="bg-white rounded-lg shadow-sm p-3 flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <i className="ri-money-dollar-circle-line text-green-600 text-sm"></i>
              </div>
              <div>
                <h3 className="text-xs font-medium text-gray-600">Toplam Bağış</h3>
                <p className="text-lg font-bold text-gray-900">
                  {ziyaretKayitlari.reduce((toplam, ziyaret) => toplam + ziyaret.bagis, 0).toLocaleString('tr-TR')} ₺
                </p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-3 flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <i className="ri-calendar-check-line text-blue-600 text-sm"></i>
              </div>
              <div>
                <h3 className="text-xs font-medium text-gray-600">Ziyaret Sayısı</h3>
                <p className="text-lg font-bold text-gray-900">{ziyaretKayitlari.length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto max-h-96">
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">Ad Soyad</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">Ziyareti Yapan</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">Ziyaret Tarihi</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">Bağış (₺)</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">Açıklama</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 whitespace-nowrap border-b border-gray-200">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {ziyaretKayitlari.map((ziyaret) => (
                  <tr key={ziyaret.id} className="hover:bg-green-50 hover:shadow-sm transition-all duration-200 cursor-pointer border-b border-gray-100">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900 whitespace-nowrap border-r border-gray-100">{ziyaret.adSoyad}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap border-r border-gray-100">{ziyaret.ziyaretciKisi}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap border-r border-gray-100">{formatTarih(ziyaret.ziyaretTarihi)}</td>
                    <td className="px-4 py-3 text-sm font-medium text-green-600 whitespace-nowrap border-r border-gray-100">{ziyaret.bagis} ₺</td>
                    <td className="px-4 py-3 text-sm text-gray-600 max-w-xs truncate border-r border-gray-100">{ziyaret.aciklama}</td>
                    <td className="px-4 py-3">
                      <div className="flex space-x-1">
                        <button
                          onClick={() => handleEdit(ziyaret)}
                          className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 p-1 rounded transition-colors"
                          title="Düzenle"
                        >
                          <i className="ri-edit-line"></i>
                        </button>
                        <button
                          onClick={() => handleDelete(ziyaret.id)}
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
                    {editingId ? 'Ziyaret Bilgilerini Güncelle' : 'Yeni Ziyaret Ekle'}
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
                    <div className="relative">
                      <select
                        required
                        value={formData.adSoyad}
                        onChange={(e) => setFormData({ ...formData, adSoyad: e.target.value })}
                        className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none"
                      >
                        <option value="">Seçiniz</option>
                        {ziyaretciListesi.map((isim, index) => (
                          <option key={index} value={isim}>{isim}</option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                        <i className="ri-arrow-down-s-line text-gray-400"></i>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ziyareti Yapan Kişi(ler)</label>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-2">Seçeneklerden seçin (çoklu seçim)</label>
                        <div className="grid grid-cols-2 gap-2">
                          {ziyaretYapanlar.map((kisi) => (
                            <label key={kisi} className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                checked={secilenZiyaretciler.includes(kisi)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setSecilenZiyaretciler([...secilenZiyaretciler, kisi]);
                                  } else {
                                    setSecilenZiyaretciler(secilenZiyaretciler.filter(z => z !== kisi));
                                  }
                                }}
                                className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                              />
                              <span className="text-sm text-gray-700">{kisi}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Manuel giriş (diğer kişiler)</label>
                        <input
                          type="text"
                          value={manuelZiyaretci}
                          onChange={(e) => setManuelZiyaretci(e.target.value)}
                          placeholder="Diğer ziyaretçi isimlerini yazın"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>

                      {(secilenZiyaretciler.length > 0 || manuelZiyaretci.trim()) && (
                        <div className="p-2 bg-gray-50 rounded-md">
                          <span className="text-xs font-medium text-gray-600">Seçilen ziyaretçiler: </span>
                          <span className="text-sm text-gray-800">
                            {[...secilenZiyaretciler, ...(manuelZiyaretci.trim() ? [manuelZiyaretci.trim()] : [])].join(', ')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ziyaret Tarihi</label>
                    <input
                      type="date"
                      required
                      value={formData.ziyaretTarihi}
                      onChange={(e) => setFormData({ ...formData, ziyaretTarihi: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bağış (₺)</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      required
                      value={formData.bagis}
                      onChange={(e) => setFormData({ ...formData, bagis: parseFloat(e.target.value) })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Açıklama</label>
                    <textarea
                      value={formData.aciklama}
                      onChange={(e) => setFormData({ ...formData, aciklama: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                      rows={3}
                    />
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <button
                      type="submit"
                      className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors whitespace-nowrap"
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
