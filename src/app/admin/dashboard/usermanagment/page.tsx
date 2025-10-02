"use client";
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios'; 
import { RefreshCw, Search, UserPlus, Pencil, Trash2, Ban, UserCheck, UserX } from 'lucide-react';

// API'nin temel URL'si
const BASE_API_URL = 'http://localhost:8000/api/v1/admin';

// TypeScript tür tanımlamaları
interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  is_active: boolean;
  is_admin: boolean;
}

interface UserFormState {
  first_name: string;
  last_name: string;
  email: string;
  password?: string;
}

// HATA DÜZELTİLDİ: Axios'tan doğrudan tip alınamadığı için, 
// ihtiyacımız olan 'response' ve 'message' özelliklerini içeren yerel bir tip tanımlandı.
interface AxiosHttpError {
  response?: {
    status: number;
    data?: { detail: string; };
  };
  message: string;
}

// HATA DÜZELTİLDİ: isAxiosError fonksiyonu, yerleşik yardımcı fonksiyon yerine
// Axios hata objelerinde mutlaka bulunması beklenen 'response' objesini kontrol eden
// bir yapısal kontrole dönüştürüldü.
const isAxiosError = (error: unknown): error is AxiosHttpError => {
  // Geriye dönük uyumluluk ve yapısal kontrol
  return (error as any).response !== undefined;
};

// The main React functional component
const UserManagement: React.FC = () => {
  // useState hooks for state management
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [shouldRefetch, setShouldRefetch] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Function to fetch users from the API
  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    setStatusMessage('');
    try {
      // Axios generic kullanılarak tip güvenliği sağlandı: response.data'nın User[] olacağı belirtildi.
      const response = await axios.get<User[]>(`${BASE_API_URL}/users`, {
        params: { search: searchTerm }
      });
      setUsers(response.data); // Tip güvenli olduğu için 'as User[]' kaldırıldı.
    } catch (err) {
      if (isAxiosError(err)) {
        // Hata durumunda, response kontrolü yapılıyor
        if (err.response?.status === 403) {
          setError('Erişim Reddedildi: Yöneticilik yetkiniz yok.');
        } else {
          // Eğer detay mesajı varsa onu kullan, yoksa genel hata mesajını kullan
          setError(`Hata: ${err.response?.data?.detail || err.message}`);
        }
      } else {
        setError('Bilinmeyen bir hata oluştu.');
      }
    } finally {
      setLoading(false);
    }
  }, [searchTerm]);

  // Fetch data when the component loads or dependencies change
  useEffect(() => {
    const handler = setTimeout(() => {
      fetchUsers();
    }, 500); // Arama için debounce süresi

    return () => clearTimeout(handler);
  }, [searchTerm, shouldRefetch, fetchUsers]);

  // Automatically clear messages
  useEffect(() => {
    if (statusMessage || error) {
      const timer = setTimeout(() => {
        setStatusMessage('');
        setError('');
      }, 5000); // 5 saniye sonra temizle
      return () => clearTimeout(timer);
    }
  }, [statusMessage, error]);

  // Functions for CRUD (Create, Read, Update, Delete) operations
  const handleCreateOrUpdateUser = async (formData: UserFormState) => {
    try {
      if (selectedUser) {
        // Kullanıcı güncelleme
        await axios.patch(`${BASE_API_URL}/users/${selectedUser.id}`, formData);
        setStatusMessage('Kullanıcı başarıyla güncellendi.');
      } else {
        // Yeni kullanıcı oluşturma
        await axios.post(`${BASE_API_URL}/users`, formData);
        setStatusMessage('Yeni kullanıcı başarıyla oluşturuldu.');
      }
      setIsModalOpen(false);
      setSelectedUser(null);
      setShouldRefetch(prev => !prev);
    } catch (err) {
      if (isAxiosError(err)) {
        setError(`Hata: ${err.response?.data?.detail || err.message}`);
      } else {
        setError('İşlem sırasında bir hata oluştu.');
      }
    }
  };

  const handleDeleteUser = async (userId: number) => {
    // Custom modal yerine geçici olarak window.confirm kullanılıyor
    if (window.confirm('Bu kullanıcıyı kalıcı olarak silmek istediğinizden emin misiniz?')) {
      try {
        await axios.delete(`${BASE_API_URL}/users/${userId}`);
        setStatusMessage('Kullanıcı başarıyla silindi.');
        setShouldRefetch(prev => !prev);
      } catch (err) {
        if (isAxiosError(err)) {
          setError(`Hata: ${err.response?.data?.detail || err.message}`);
        } else {
          setError('Silme işlemi sırasında bir hata oluştu.');
        }
      }
    }
  };

  const handleToggleRole = async (userId: number, currentRole: 'admin' | 'customer') => {
    const newRole = currentRole === 'admin' ? 'customer' : 'admin';
    const confirmMsg = `${newRole === 'admin' ? 'Yönetici' : 'Müşteri'} rolüne geçirmek istediğinizden emin misiniz?`;
    if (window.confirm(confirmMsg)) {
      try {
        await axios.patch(`${BASE_API_URL}/users/${userId}/role`, { is_admin: newRole === 'admin' });
        setStatusMessage('Kullanıcı rolü başarıyla güncellendi.');
        setShouldRefetch(prev => !prev);
      } catch (err) {
        if (isAxiosError(err)) {
          setError(`Hata: ${err.response?.data?.detail || err.message}`);
        } else {
          setError('Rol güncelleme sırasında bir hata oluştu.');
        }
      }
    }
  };
  
  const handleToggleStatus = async (userId: number, currentStatus: boolean) => {
    const newStatus = !currentStatus;
    const confirmMsg = `Kullanıcı hesabını ${newStatus ? 'aktif' : 'pasif'} yapmak istediğinizden emin misiniz?`;
    if (window.confirm(confirmMsg)) {
      try {
        await axios.patch(`${BASE_API_URL}/users/${userId}/status`, { is_active: newStatus });
        setStatusMessage('Kullanıcı durumu başarıyla güncellendi.');
        setShouldRefetch(prev => !prev);
      } catch (err) {
        if (isAxiosError(err)) {
          setError(`Hata: ${err.response?.data?.detail || err.message}`);
        } else {
          setError('Durum güncelleme sırasında bir hata oluştu.');
        }
      }
    }
  };

  // JSX: The component's visual interface
  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100 font-sans">
      <h1 className="text-3xl font-bold mb-6 text-indigo-600 dark:text-indigo-400">Kullanıcı Yönetimi</h1>
      
      {/* Mesaj ve Hata Bildirimleri */}
      {statusMessage && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg relative mb-4 shadow-md" role="alert">
          {statusMessage}
        </div>
      )}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-4 shadow-md" role="alert">
          {error}
        </div>
      )}

      {/* Kontrol paneli ve arama çubuğu */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-8 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg space-y-4 md:space-y-0">
        <div className="relative w-full md:w-1/2">
          <input
            type="text"
            placeholder="Kullanıcı ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100 transition duration-150 ease-in-out"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => {
              setSelectedUser(null);
              setIsModalOpen(true);
            }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center shadow-md transition duration-150 ease-in-out transform hover:scale-105"
          >
            <UserPlus size={20} className="mr-2" /> Yeni Kullanıcı
          </button>
          <button
            onClick={() => setShouldRefetch(prev => !prev)}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg flex items-center shadow-md dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition duration-150 ease-in-out"
            title="Yenile"
          >
            <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* Kullanıcılar tablosu */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl overflow-hidden">
        {loading ? (
          <div className="p-6 text-center text-gray-500 dark:text-gray-400 flex items-center justify-center space-x-2">
            <RefreshCw size={20} className="animate-spin" />
            <span>Kullanıcılar yükleniyor...</span>
          </div>
        ) : users.length === 0 ? (
          <div className="p-6 text-center text-gray-500 dark:text-gray-400">Aradığınız kriterlere uygun hiç kullanıcı bulunamadı.</div>
        ) : (
          <table className="min-w-full table-auto text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-300">
              <tr>
                <th scope="col" className="px-6 py-3">Adı Soyadı</th>
                <th scope="col" className="px-6 py-3 hidden sm:table-cell">E-posta</th>
                <th scope="col" className="px-6 py-3">Durum</th>
                <th scope="col" className="px-6 py-3 hidden sm:table-cell">Rol</th>
                <th scope="col" className="px-6 py-3 text-center">İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-indigo-50 dark:hover:bg-gray-600 transition duration-150 ease-in-out">
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                    {user.first_name} {user.last_name}
                  </td>
                  <td className="px-6 py-4 hidden sm:table-cell">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${user.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {user.is_active ? 'Aktif' : 'Pasif'}
                    </span>
                  </td>
                  <td className="px-6 py-4 hidden sm:table-cell">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${user.is_admin ? 'bg-indigo-100 text-indigo-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {user.is_admin ? 'Yönetici' : 'Müşteri'}
                    </span>
                  </td>
                  <td className="px-6 py-4 space-x-2 flex justify-center">
                    {/* İşlem butonları */}
                    <button onClick={() => { setSelectedUser(user); setIsModalOpen(true); }} className="text-blue-500 hover:text-blue-700 transition duration-150 ease-in-out p-1 rounded-md hover:bg-blue-100 dark:hover:bg-gray-700" title="Düzenle"><Pencil size={18} /></button>
                    <button onClick={() => handleDeleteUser(user.id)} className="text-red-500 hover:text-red-700 transition duration-150 ease-in-out p-1 rounded-md hover:bg-red-100 dark:hover:bg-gray-700" title="Sil"><Trash2 size={18} /></button>
                    <button onClick={() => handleToggleRole(user.id, user.is_admin ? 'admin' : 'customer')} className="text-purple-500 hover:text-purple-700 transition duration-150 ease-in-out p-1 rounded-md hover:bg-purple-100 dark:hover:bg-gray-700" title={user.is_admin ? 'Müşteri Yap' : 'Yönetici Yap'}>
                      {user.is_admin ? <UserX size={18} /> : <UserCheck size={18} />}
                    </button>
                    <button onClick={() => handleToggleStatus(user.id, user.is_active)} className="text-orange-500 hover:text-orange-700 transition duration-150 ease-in-out p-1 rounded-md hover:bg-orange-100 dark:hover:bg-gray-700" title={user.is_active ? 'Pasif Yap' : 'Aktif Yap'}>
                      <Ban size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add/update user modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-70 overflow-y-auto h-full w-full flex items-center justify-center z-50 transition-opacity duration-300">
          <div className="relative p-6 border w-11/12 max-w-lg shadow-2xl rounded-xl bg-white dark:bg-gray-800 transform transition-transform duration-300 scale-100">
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white border-b pb-3">{selectedUser ? 'Kullanıcıyı Düzenle' : 'Yeni Kullanıcı Oluştur'}</h3>
            {/* Form */}
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const data: UserFormState = {
                first_name: formData.get('first_name') as string,
                last_name: formData.get('last_name') as string,
                email: formData.get('email') as string,
              };
              if (!selectedUser) {
                data.password = formData.get('password') as string;
              }
              handleCreateOrUpdateUser(data);
            }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Adı</label>
                  <input type="text" name="first_name" defaultValue={selectedUser?.first_name} className="w-full px-3 py-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:ring-indigo-500 focus:border-indigo-500" required />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Soyadı</label>
                  <input type="text" name="last_name" defaultValue={selectedUser?.last_name} className="w-full px-3 py-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:ring-indigo-500 focus:border-indigo-500" required />
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">E-posta</label>
                <input type="email" name="email" defaultValue={selectedUser?.email} className="w-full px-3 py-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:ring-indigo-500 focus:border-indigo-500" required />
              </div>
              {!selectedUser && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Şifre</label>
                  <input type="password" name="password" className="w-full px-3 py-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:ring-indigo-500 focus:border-indigo-500" required />
                </div>
              )}
              <div className="flex justify-end space-x-3 pt-4 border-t">
                <button type="button" onClick={() => setIsModalOpen(false)} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold px-4 py-2 rounded-lg transition duration-150 ease-in-out dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600">
                  İptal
                </button>
                <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg transition duration-150 ease-in-out shadow-md">
                  Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
