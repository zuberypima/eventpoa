import React, { useState, useEffect } from 'react';
import { Plus, Image as ImageIcon, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from './lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { SavedTemplate } from './templateTypes';
import { useTranslation } from 'react-i18next';

export const TemplateList: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [templates, setTemplates] = useState<SavedTemplate[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTemplates = async () => {
            try {
                const q = query(collection(db, 'templates'), orderBy('createdAt', 'desc'));
                const snapshot = await getDocs(q);
                const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as SavedTemplate));
                setTemplates(data);
            } catch (error) {
                console.error('Error fetching templates:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchTemplates();
    }, []);

    return (
        <div className="max-w-6xl mx-auto space-y-10">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black text-white">{t('admin.templates_title')}</h1>
                    <p className="mt-1 font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>{t('admin.templates_subtitle')}</p>
                </div>
                <button
                    onClick={() => navigate('/admin/templates/new')}
                    className="btn-primary px-6 py-3 rounded-2xl font-bold flex items-center gap-2 text-sm"
                >
                    <Plus className="w-4 h-4" /> {t('admin.new_template')}
                </button>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {loading ? (
                    <div className="col-span-full py-24 flex flex-col items-center gap-4" style={{ color: 'rgba(255,255,255,0.3)' }}>
                        <Loader2 className="w-8 h-8 animate-spin" />
                        <p className="font-medium text-sm">{t('admin.loading_templates')}</p>
                    </div>
                ) : templates.length === 0 ? (
                    <div className="col-span-full py-24 text-center rounded-3xl" style={{ border: '2px dashed rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}>
                        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                            <ImageIcon className="w-7 h-7" style={{ color: 'rgba(255,255,255,0.2)' }} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">{t('admin.no_templates')}</h3>
                        <p className="text-sm max-w-xs mx-auto" style={{ color: 'rgba(255,255,255,0.35)' }}>
                            {t('admin.no_templates_desc')}
                        </p>
                    </div>
                ) : (
                    templates.map((tpl) => (
                        <div
                            key={tpl.id}
                            className="glass rounded-3xl p-4 group hover:-translate-y-1 transition-all duration-300"
                            style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.3)' }}
                        >
                            <div className="aspect-[3/4] rounded-2xl mb-4 overflow-hidden relative" style={{ background: 'rgba(255,255,255,0.04)' }}>
                                {tpl.backgroundUrl ? (
                                    <img src={tpl.backgroundUrl} alt={tpl.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center" style={{ color: 'rgba(255,255,255,0.15)' }}>
                                        <ImageIcon className="w-8 h-8 mb-2" />
                                    </div>
                                )}
                                <div className="absolute top-3 left-3 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider" style={{ background: 'rgba(0,0,0,0.6)', color: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(8px)' }}>
                                    {tpl.category}
                                </div>
                            </div>
                            <div className="px-1">
                                <h3 className="font-bold text-white text-base">{tpl.name}</h3>
                                <div className="flex items-center justify-between mt-2">
                                    <span className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.3)' }}>{t('admin.dynamic_fields', { count: tpl.fields.length })}</span>
                                    <button
                                        onClick={() => navigate(`/admin/templates/edit/${tpl.id}`)}
                                        className="text-sm font-bold transition-colors"
                                        style={{ color: '#f59e0b' }}
                                        onMouseEnter={e => (e.currentTarget.style.color = '#fbbf24')}
                                        onMouseLeave={e => (e.currentTarget.style.color = '#f59e0b')}
                                    >
                                        {t('admin.edit')}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
