"use client";

import React from 'react';
 

// --- SVG ICONS ---
const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);
const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
);
const LockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

// Form verileri için arayüzler
interface ProfileData {
    first_name: string;
    last_name: string;
    phone_number: string;
}

interface PasswordData {
    current_password: string;
    new_password: string;
    confirm_password: string;
}

const ProfilePage = () => {
    // Stateler
    const [user, setUser] = React.useState<{ email: string; role: string } | null>(null);
    const [profileData, setProfileData] = React.useState<ProfileData>({ first_name: '', last_name: '', phone_number: '' });
    const [passwordData, setPasswordData] = React.useState<PasswordData>({ current_password: '', new_password: '', confirm_password: '' });
    const [loading, setLoading] = React.useState(true);
    const [message, setMessage] = React.useState<{ type: 'success' | 'error'; text: string } | null>(null);

    // Oturum ve kullanıcı verilerini yükle
    React.useEffect(() => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            try {
                const payload = JSON.parse(atob(token.split('.')[1]));
                if (Date.now() < payload.exp * 1000) {
                    setUser({ email: payload.sub, role: payload.role });
                    // API'den mevcut kullanıcı verilerini çekmek için burada bir çağrı yapılabilir.
                    // Örnek olarak statik veri kullanıyoruz:
                    setProfileData({
                        first_name: "Ömer", // Bu veriler API'den gelmeli
                        last_name: "Uysal", // Bu veriler API'den gelmeli
                        phone_number: "5551234567" // Bu veriler API'den gelmeli
                    });
                } else {
                    window.location.href = '/auth';
                }
            } catch (e) {
                window.location.href = '/auth';
            }
        } else {
            window.location.href = '/auth';
        }
        setLoading(false);
    }, []);
    
    // Form elemanlarındaki değişiklikleri yönet
    const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setProfileData({ ...profileData, [e.target.name]: e.target.value });
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    };

    // Profil güncelleme işlemi
    const handleProfileSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage(null);
        setLoading(true);
        // Burada API'ye profil güncelleme isteği gönderilir.
        console.log("Profil güncelleniyor:", profileData);
        await new Promise(resolve => setTimeout(resolve, 1000)); // API çağrısını simüle et
        setMessage({ type: 'success', text: 'Profiliniz başarıyla güncellendi!' });
        setLoading(false);
    };

    // Şifre değiştirme işlemi
    const handlePasswordSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (passwordData.new_password !== passwordData.confirm_password) {
            setMessage({ type: 'error', text: 'Yeni şifreler eşleşmiyor!' });
            return;
        }
        setMessage(null);
        setLoading(true);
        // Burada API'ye şifre değiştirme isteği gönderilir.
        console.log("Şifre değiştiriliyor.");
        await new Promise(resolve => setTimeout(resolve, 1000)); // API çağrısını simüle et
        setMessage({ type: 'success', text: 'Şifreniz başarıyla değiştirildi!' });
        setPasswordData({ current_password: '', new_password: '', confirm_password: '' });
        setLoading(false);
    };


    if (loading && !user) {
        return <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">Yükleniyor...</div>;
    }
    
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
        
            <main className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Profil Yönetimi</h1>
                    <p className="mt-1 text-gray-600 dark:text-gray-400">Kişisel bilgilerinizi ve şifrenizi buradan güncelleyebilirsiniz.</p>
                </header>

                {message && (
                    <div className={`p-4 mb-6 rounded-md text-sm ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {message.text}
                    </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Profil Bilgileri Kartı */}
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow">
                        <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Kişisel Bilgiler</h2>
                        <form onSubmit={handleProfileSubmit} className="space-y-6">
                             <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3"><UserIcon /></span>
                                <input type="text" name="first_name" value={profileData.first_name} onChange={handleProfileChange} placeholder="Adınız" className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white" />
                            </div>
                             <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3"><UserIcon /></span>
                                <input type="text" name="last_name" value={profileData.last_name} onChange={handleProfileChange} placeholder="Soyadınız" className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white" />
                            </div>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3"><PhoneIcon /></span>
                                <input type="tel" name="phone_number" value={profileData.phone_number} onChange={handleProfileChange} placeholder="Telefon Numaranız" className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white" />
                            </div>
                            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-blue-400 transition-colors">
                                {loading ? 'Güncelleniyor...' : 'Bilgileri Güncelle'}
                            </button>
                        </form>
                    </div>

                    {/* Şifre Değiştirme Kartı */}
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow">
                         <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Şifre Değiştir</h2>
                        <form onSubmit={handlePasswordSubmit} className="space-y-6">
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3"><LockIcon /></span>
                                <input type="password" name="current_password" value={passwordData.current_password} onChange={handlePasswordChange} placeholder="Mevcut Şifre" required className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white" />
                            </div>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3"><LockIcon /></span>
                                <input type="password" name="new_password" value={passwordData.new_password} onChange={handlePasswordChange} placeholder="Yeni Şifre" required className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white" />
                            </div>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3"><LockIcon /></span>
                                <input type="password" name="confirm_password" value={passwordData.confirm_password} onChange={handlePasswordChange} placeholder="Yeni Şifre (Tekrar)" required className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white" />
                            </div>
                             <button type="submit" disabled={loading} className="w-full bg-gray-700 text-white py-2 px-4 rounded-md hover:bg-gray-800 disabled:bg-gray-500 transition-colors">
                                {loading ? 'Değiştiriliyor...' : 'Şifreyi Değiştir'}
                            </button>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ProfilePage;

