
'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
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

type SortKey = keyof Ziyaretci;
type SortDirection = 'asc' | 'desc';

export default function ZiyaretcilerPage() {
  const [showMenu, setShowMenu] = useState(false);
  const [ziyaretciler, setZiyaretciler] = useState<Ziyaretci[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('ziyaretciler');
      return stored ? JSON.parse(stored) : [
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
    }
    return [];
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('ziyaretciler', JSON.stringify(ziyaretciler));
    }
  }, [ziyaretciler]);

  const [filterText, setFilterText] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('adSoyad');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const [ziyaretKayitlari] = useState<ZiyaretKaydi[]>(() => {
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

  useEffect(() => {
    const updateBakiyeler = () => {
      setZiyaretciler(prev => prev.map(ziyaretci => {
        const toplamBagis = ziyaretKayitlari
          .filter(kayit => kayit.adSoyad === ziyaretci.adSoyad)
          .reduce((toplam, kayit) => toplam + kayit.bagis, 0);

        return {
          ...ziyaretci,
          toplamBakiye: toplamBagis
        };
      }));
    };

    updateBakiyeler();

    const handleStorageChange = () => {
      updateBakiyeler();
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('storage', handleStorageChange);
      window.addEventListener('focus', handleStorageChange);

      return () => {
        window.removeEventListener('storage', handleStorageChange);
        window.removeEventListener('focus', handleStorageChange);
      };
    }
  }, [ziyaretKayitlari]);

  const filteredAndSortedZiyaretciler = useMemo(() => {
    let filtered = ziyaretciler;

    if (filterText) {
      filtered = ziyaretciler.filter(ziyaretci => 
        ziyaretci.adSoyad.toLowerCase().includes(filterText.toLowerCase()) ||
        ziyaretci.telefon.includes(filterText) ||
        ziyaretci.meslek.toLowerCase().includes(filterText.toLowerCase()) ||
        ziyaretci.referans.toLowerCase().includes(filterText.toLowerCase()) ||
        ziyaretci.bolge.toLowerCase().includes(filterText.toLowerCase()) ||
        ziyaretci.acikAdres.toLowerCase().includes(filterText.toLowerCase()) ||
        ziyaretci.aciklama.toLowerCase().includes(filterText.toLowerCase())
      );
    }

    return filtered.sort((a, b) => {
      let aValue = a[sortKey];
      let bValue = b[sortKey];

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
      }

      aValue = String(aValue).toLowerCase();
      bValue = String(bValue).toLowerCase();

      if (sortDirection === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });
  }, [ziyaretciler, filterText, sortKey, sortDirection]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (key: SortKey) => {
    if (sortKey !== key) return 'ri-arrow-up-down-line';
    return sortDirection === 'asc' ? 'ri-arrow-up-line' : 'ri-arrow-down-line';
  };

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    adSoyad: '',
    telefon: '',
    meslek: '',
    referans: '',
    bolge: '',
    acikAdres: '',
    kumbaraSayisi: 0,
    toplamBakiye: 0,
    aciklama: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setZiyaretciler(ziyaretciler.map(ziyaretci => 
        ziyaretci.id === editingId 
          ? { ...ziyaretci, ...formData, id: editingId }
          : ziyaretci
      ));
    } else {
      const newZiyaretci: Ziyaretci = {
        id: Date.now(),
        ...formData,
        toplamBakiye: 0
      };
      setZiyaretciler([...ziyaretciler, newZiyaretci]);
    }
    setFormData({
      adSoyad: '',
      telefon: '',
      meslek: '',
      referans: '',
      bolge: '',
      acikAdres: '',
      kumbaraSayisi: 0,
      toplamBakiye: 0,
      aciklama: ''
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (ziyaretci: Ziyaretci) => {
    setFormData({
      adSoyad: ziyaretci.adSoyad,
      telefon: ziyaretci.telefon,
      meslek: ziyaretci.meslek,
      referans: ziyaretci.referans,
      bolge: ziyaretci.bolge,
      acikAdres: ziyaretci.acikAdres,
      kumbaraSayisi: ziyaretci.kumbaraSayisi,
      toplamBakiye: ziyaretci.toplamBakiye,
      aciklama: ziyaretci.aciklama
    });
    setEditingId(ziyaretci.id);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Bu ziyaretçiyi silmek istediğinizden emin misiniz?')) {
      setZiyaretciler(ziyaretciler.filter(ziyaretci => ziyaretci.id !== id));
    }
  };

  const menuItems = [
    { name: 'Ana Sayfa', path: '/', icon: 'ri-home-line' },
    { name: 'Ziyaretçi Bilgileri', path: '/ziyaretciler', icon: 'ri-user-line' },
    { name: 'Ziyaret Takvimi', path: '/ziyaret-takvimi', icon: 'ri-calendar-line' },
    { name: 'Bağış Teslim', path: '/bagis-teslim', icon: 'ri-hand-coin-line' },
    { name: 'Yıllık Takvim', path: '/yillik-takvim', icon: 'ri-calendar-2-line' },
    { name: 'Aylık Bağış', path: '/aylik-bagis', icon: 'ri-line-chart-line' }
  ];

  const exportToExcel = () => {
    const excelData = filteredAndSortedZiyaretciler.map(ziyaretci => ({
      'Ad Soyad': ziyaretci.adSoyad,
      'Telefon': ziyaretci.telefon,
      'Meslek': ziyaretci.meslek,
      'Referans': ziyaretci.referans,
      'Bölge': ziyaretci.bolge,
      'Açık Adres': ziyaretci.acikAdres,
      'Kumbara Sayısı': ziyaretci.kumbaraSayisi,
      'Toplam Bağış': `${ziyaretci.toplamBakiye} ₺`,
      'Açıklama': ziyaretci.aciklama
    }));

    const ws = XLSX.utils.json_to_sheet(excelData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Ziyaretçiler');

    const fileName = `ziyaretciler_${new Date().toISOString().split('T')[0]}.xlsx`;
    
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

        const newZiyaretciler: Ziyaretci[] = dataRows.map((row: any, index: number) => {
          const rowData: any = {};
          
          headers.forEach((header, colIndex) => {
            rowData[header] = row[colIndex] || '';
          });

          console.log(`Satır ${index + 1} verisi:`, rowData);

          let kumbaraSayisi = 0;
          const kumbaraValue = rowData['Kumbara Sayısı'] || rowData['Kumbara'] || rowData['kumbara'] || '';
          
          if (kumbaraValue !== '') {
            if (typeof kumbaraValue === 'number') {
              kumbaraSayisi = Math.round(kumbaraValue);
            } else {
              const numStr = String(kumbaraValue).replace(/[^0-9]/g, '');
              kumbaraSayisi = parseInt(numStr) || 0;
            }
          }

          let telefon = String(rowData['Telefon'] || '').trim();
          if (telefon && !isNaN(Number(telefon.replace(/\D/g, '')))) {
            const cleanPhone = telefon.replace(/\D/g, '');
            if (cleanPhone.length === 10) {
              telefon = `0${cleanPhone.substring(0,3)} ${cleanPhone.substring(3,6)} ${cleanPhone.substring(6,8)} ${cleanPhone.substring(8,10)}`;
            } else if (cleanPhone.length === 11) {
              telefon = `${cleanPhone.substring(0,4)} ${cleanPhone.substring(4,7)} ${cleanPhone.substring(7,9)} ${cleanPhone.substring(9,11)}`;
            }
          }

          return {
            id: Date.now() + index + Math.random(),
            adSoyad: String(rowData['Ad Soyad'] || rowData['Ad'] || rowData['İsim'] || '').trim(),
            telefon: telefon,
            meslek: String(rowData['Meslek'] || rowData['İş'] || '').trim(),
            referans: String(rowData['Referans'] || rowData['Tanıdık'] || '').trim(),
            bolge: String(rowData['Bölge'] || rowData['Semt'] || rowData['İlçe'] || '').trim(),
            acikAdres: String(rowData['Açık Adres'] || rowData['Adres'] || '').trim(),
            kumbaraSayisi: kumbaraSayisi,
            toplamBakiye: 0,
            aciklama: String(rowData['Açıklama'] || rowData['Not'] || '').trim()
          };
        });

        console.log('İşlenen veriler:', newZiyaretciler);

        const validZiyaretciler = newZiyaretciler.filter(ziyaretci => 
          ziyaretci.adSoyad && ziyaretci.adSoyad.length > 0
        );

        console.log('Geçerli veriler:', validZiyaretciler);

        if (validZiyaretciler.length > 0) {
          setZiyaretciler(prev => [...prev, ...validZiyaretciler]);
          alert(`✅ Başarılı!\n${validZiyaretciler.length} ziyaretçi içeri aktarıldı.\n\nÖrnek veriler:\n${validZiyaretciler.slice(0, 3).map(z => `• ${z.adSoyad} - ${z.telefon}`).join('\n')}`);
        } else {
          alert(`❌ Veri bulunamadı!\n\nExcel dosyanızın ilk satırında şu başlıklar olmalı:\n• Ad Soyad\n• Telefon\n• Meslek\n• Bölge\n• Kumbara Sayısı\n\nMevcut başlıklar: ${headers.join(', ')}`);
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
                <h1 className="text-lg text-gray-800">Ziyaretçi Bilgileri</h1>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-1">
              <Link href="/" className="px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors whitespace-nowrap">
                Ana Sayfa
              </Link>
              <Link href="/ziyaretciler" className="px-3 py-2 text-white bg-blue-600 rounded-md transition-colors whitespace-nowrap">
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
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Ziyaretçi Bilgileri</h1>
          <div className="flex items-center space-x-3">
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={importFromExcel}
              className="hidden"
              id="excel-import"
            />
            <label
              htmlFor="excel-import"
              className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap flex items-center space-x-2 md:px-4 md:py-2 cursor-pointer"
            >
              <i className="ri-file-excel-2-line"></i>
              <span className="hidden md:inline">Excel'den İçeri Aktar</span>
            </label>
            <button
              onClick={exportToExcel}
              className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap flex items-center space-x-2 md:px-4 md:py-2"
            >
              <i className="ri-file-excel-2-line"></i>
              <span className="hidden md:inline">Excel'e Aktar</span>
            </button>
            <button
              onClick={() => {
                setEditingId(null);
                setFormData({
                  adSoyad: '',
                  telefon: '',
                  meslek: '',
                  referans: '',
                  bolge: '',
                  acikAdres: '',
                  kumbaraSayisi: 0,
                  toplamBakiye: 0,
                  aciklama: ''
                });
                setShowForm(true);
              }}
              className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap md:px-4 md:py-2"
            >
              <i className="ri-add-line"></i>
              <span className="hidden md:inline ml-2">Yeni Ziyaretçi Ekle</span>
            </button>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            <input
              type="text"
              placeholder="Ad soyad, telefon, meslek veya bölge ile ara..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4 ml-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <i className="ri-user-line text-blue-600 text-lg"></i>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-600">Toplam Ziyaretçi</h3>
                <p className="text-xl font-bold text-gray-900">{filteredAndSortedZiyaretciler.length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto max-h-96">
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr>
                  <th 
                    className="px-4 py-3 text-left text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-100 border-b border-gray-200"
                    onClick={() => handleSort('adSoyad')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Ad Soyad</span>
                      <i className={`${getSortIcon('adSoyad')} text-gray-400`}></i>
                    </div>
                  </th>
                  <th 
                    className="px-4 py-3 text-left text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-100 border-b border-gray-200"
                    onClick={() => handleSort('telefon')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Telefon</span>
                      <i className={`${getSortIcon('telefon')} text-gray-400`}></i>
                    </div>
                  </th>
                  <th 
                    className="px-4 py-3 text-left text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-100 border-b border-gray-200"
                    onClick={() => handleSort('meslek')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Meslek</span>
                      <i className={`${getSortIcon('meslek')} text-gray-400`}></i>
                    </div>
                  </th>
                  <th 
                    className="px-4 py-3 text-left text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-100 border-b border-gray-200"
                    onClick={() => handleSort('bolge')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Bölge</span>
                      <i className={`${getSortIcon('bolge')} text-gray-400`}></i>
                    </div>
                  </th>
                  <th 
                    className="px-4 py-3 text-left text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-100 border-b border-gray-200"
                    onClick={() => handleSort('referans')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Referans</span>
                      <i className={`${getSortIcon('referans')} text-gray-400`}></i>
                    </div>
                  </th>
                  <th 
                    className="px-4 py-3 text-left text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-100 border-b border-gray-200"
                    onClick={() => handleSort('kumbaraSayisi')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Kumbara</span>
                      <i className={`${getSortIcon('kumbaraSayisi')} text-gray-400`}></i>
                    </div>
                  </th>
                  <th 
                    className="px-4 py-3 text-left text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-100 border-b border-gray-200"
                    onClick={() => handleSort('toplamBakiye')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Toplam Bağış</span>
                      <i className={`${getSortIcon('toplamBakiye')} text-gray-400`}></i>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-b border-gray-200">Açıklama</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-b border-gray-200">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredAndSortedZiyaretciler.map((ziyaretci) => (
                  <tr key={ziyaretci.id} className="hover:bg-blue-50 hover:shadow-sm transition-all duration-200 cursor-pointer border-b border-gray-100">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900 border-r border-gray-100">{ziyaretci.adSoyad}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 border-r border-gray-100">{ziyaretci.telefon}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 border-r border-gray-100">{ziyaretci.meslek}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 border-r border-gray-100">{ziyaretci.bolge}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 border-r border-gray-100">{ziyaretci.referans}</td>
                    <td className="px-4 py-3 text-sm text-center font-medium text-blue-600 border-r border-gray-100">{ziyaretci.kumbaraSayisi}</td>
                    <td className="px-4 py-3 text-sm font-medium text-green-600 border-r border-gray-100">{ziyaretci.toplamBakiye} ₺</td>
                    <td className="px-4 py-3 text-sm text-gray-600 max-w-xs truncate border-r border-gray-100">{ziyaretci.acikAdres}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 max-w-xs truncate border-r border-gray-100">{ziyaretci.aciklama}</td>
                    <td className="px-4 py-3">
                      <div className="flex space-x-1">
                        <button
                          onClick={() => handleEdit(ziyaretci)}
                          className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 p-1 rounded transition-colors"
                          title="Düzenle"
                        >
                          <i className="ri-edit-line"></i>
                        </button>
                        <button
                          onClick={() => handleDelete(ziyaretci.id)}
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

        {filteredAndSortedZiyaretciler.length === 0 && (
          <div className="text-center py-8">
            <i className="ri-user-line text-4xl text-gray-400 mb-2"></i>
            <p className="text-gray-500">
              {filterText ? 'Arama kriterlerine uygun ziyaretçi bulunamadı' : 'Henüz ziyaretçi eklenmemiş'}
            </p>
          </div>
        )}

        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {editingId ? 'Ziyaretçi Bilgilerini Güncelle' : 'Yeni Ziyaretçi Ekle'}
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
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Ad Soyad</label>
                      <input
                        type="text"
                        required
                        value={formData.adSoyad}
                        onChange={(e) => setFormData({ ...formData, adSoyad: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Telefon</label>
                      <input
                        type="tel"
                        required
                        value={formData.telefon}
                        onChange={(e) => setFormData({ ...formData, telefon: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Meslek</label>
                      <input
                        type="text"
                        required
                        value={formData.meslek}
                        onChange={(e) => setFormData({ ...formData, meslek: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Referans</label>
                      <input
                        type="text"
                        value={formData.referans}
                        onChange={(e) => setFormData({ ...formData, referans: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bölge</label>
                    <input
                      type="text"
                      required
                      value={formData.bolge}
                      onChange={(e) => setFormData({ ...formData, bolge: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Açık Adres</label>
                    <textarea
                      required
                      value={formData.acikAdres}
                      onChange={(e) => setFormData({ ...formData, acikAdres: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Kumbara Sayısı</label>
                      <input
                        type="number"
                        min="0"
                        required
                        value={formData.kumbaraSayisi}
                        onChange={(e) => setFormData({ ...formData, kumbaraSayisi: parseInt(e.target.value) || 0 })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Başlangıç Bakiye (₺)</label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={formData.toplamBakiye}
                        onChange={(e) => setFormData({ ...formData, toplamBakiye: parseFloat(e.target.value) || 0 })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Otomatik hesaplanır"
                        disabled
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Açıklama</label>
                    <textarea
                      value={formData.aciklama}
                      onChange={(e) => setFormData({ ...formData, aciklama: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={3}
                    />
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors whitespace-nowrap"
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
      </main>
    </div>
  );
}
