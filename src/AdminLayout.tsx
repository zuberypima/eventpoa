import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, FileImage, Settings, LogOut, Award, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const AdminLayout: React.FC = () => {
    const { t, i18n } = useTranslation();

    const toggleLanguage = () => {
        const nextLng = i18n.language === 'en' ? 'sw' : 'en';
        i18n.changeLanguage(nextLng);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col">
                <div className="h-20 flex items-center px-6 border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="bg-gradient-to-br from-indigo-500 to-violet-600 p-2 rounded-xl shadow-lg">
                            <Award className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-white font-black tracking-tight leading-none">{t('brand')}</h1>
                            <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest mt-1">{t('admin.admin_studio')}</span>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-8 space-y-2">
                    <NavLink
                        to="/admin"
                        end
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive ? 'bg-indigo-600 text-white' : 'hover:bg-white/5 hover:text-white'
                            }`
                        }
                    >
                        <LayoutDashboard className="w-5 h-5" /> {t('admin.dashboard')}
                    </NavLink>
                    <NavLink
                        to="/admin/templates"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive ? 'bg-indigo-600 text-white' : 'hover:bg-white/5 hover:text-white'
                            }`
                        }
                    >
                        <FileImage className="w-5 h-5" /> {t('admin.templates')}
                    </NavLink>
                </nav>

                <div className="p-4 border-t border-white/5">
                    <NavLink
                        to="/admin/settings"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all mb-2 ${isActive ? 'bg-slate-800 text-white' : 'hover:bg-white/5 hover:text-white'
                            }`
                        }
                    >
                        <Settings className="w-5 h-5" /> {t('admin.settings')}
                    </NavLink>
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-slate-400 hover:bg-white/5 hover:text-red-400 transition-all">
                        <LogOut className="w-5 h-5" /> {t('admin.sign_out')}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
                    <h2 className="text-xl font-black text-slate-800">{t('admin.admin_dashboard')}</h2>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleLanguage}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:bg-slate-100"
                            style={{ border: '1px solid rgba(0,0,0,0.08)', color: 'rgba(0,0,0,0.5)' }}
                        >
                            <Languages className="w-3.5 h-3.5" />
                            {i18n.language === 'en' ? 'SW' : 'EN'}
                        </button>
                        <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white shadow-sm overflow-hidden mix-blend-multiply">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=AdminUser&backgroundColor=f8fafc" alt="Admin user" />
                        </div>
                    </div>
                </header>
                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
