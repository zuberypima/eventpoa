import React, { useState, useRef, useEffect } from 'react';
import { Stage, Layer, Text as KonvaText, Image as KonvaImage, Transformer } from 'react-konva';
import { Upload, Plus, Save, Type, Image as ImageIcon, Trash2, ArrowLeft, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { TemplateField, SavedTemplate } from './templateTypes';
import { db, storage } from './lib/firebase';
import { collection, addDoc, doc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useTranslation } from 'react-i18next';

export const TemplateEditor: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [templateConfig, setTemplateConfig] = useState<Partial<SavedTemplate>>({
        name: 'Untitled Template',
        category: 'Birthday',
        fields: [],
        isPublished: false,
    });

    const [bgImage, setBgImage] = useState<HTMLImageElement | null>(null);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const [isUploading, setIsUploading] = useState(false);

    const stageRef = useRef<any>(null);
    const trRef = useRef<any>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Load Background Image
    useEffect(() => {
        if (templateConfig.backgroundUrl) {
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.src = templateConfig.backgroundUrl;
            img.onload = () => setBgImage(img);
        }
    }, [templateConfig.backgroundUrl]);

    // Handle Transformer attach
    useEffect(() => {
        if (selectedId && trRef.current && stageRef.current) {
            const node = stageRef.current.findOne(`#${selectedId}`);
            if (node) {
                trRef.current.nodes([node]);
                trRef.current.getLayer().batchDraw();
            }
        } else if (trRef.current) {
            trRef.current.nodes([]);
        }
    }, [selectedId, templateConfig.fields]);

    const checkDeselect = (e: any) => {
        const clickedOnEmpty = e.target === e.target.getStage() || e.target.attrs.id === 'bg-image';
        if (clickedOnEmpty) setSelectedId(null);
    };

    const handleDragEnd = (e: any) => {
        const id = e.target.id();
        const items = templateConfig.fields?.slice() || [];
        const item = items.find((i) => i.id === id);
        if (item) {
            item.x = e.target.x();
            item.y = e.target.y();
            setTemplateConfig({ ...templateConfig, fields: items });
        }
    };

    const handleTransformEnd = (e: any) => {
        const node = e.target;
        const scaleX = node.scaleX();
        const id = node.id();

        // Reset scale to 1 to avoid distortion text rendering, and update font size instead
        node.scaleX(1);
        node.scaleY(1);

        const items = templateConfig.fields?.slice() || [];
        const item = items.find((i) => i.id === id);
        if (item) {
            item.x = node.x();
            item.y = node.y();
            item.fontSize = Math.max(12, item.fontSize * scaleX);
            setTemplateConfig({ ...templateConfig, fields: items });
        }
    };

    const addTextField = () => {
        const newField: TemplateField = {
            id: `text_${Date.now()}`,
            label: 'New Text Field',
            type: 'text',
            x: 300,
            y: 400,
            fontSize: 48,
            fontFamily: 'Inter',
            color: '#000000',
            align: 'center',
            isEditable: true,
            defaultValue: 'Sample Text'
        };
        setTemplateConfig({ ...templateConfig, fields: [...(templateConfig.fields || []), newField] });
        setSelectedId(newField.id);
    };

    const handleBackgroundUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        try {
            // Upload to Firebase Storage
            const storageRef = ref(storage, `templates/${Date.now()}_${file.name}`);
            const snapshot = await uploadBytes(storageRef, file);
            const downloadUrl = await getDownloadURL(snapshot.ref);

            setTemplateConfig({ ...templateConfig, backgroundUrl: downloadUrl });
        } catch (error) {
            console.error("Error uploading background:", error);
            alert("Failed to upload background image.");
        } finally {
            setIsUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const handleSaveTemplate = async () => {
        if (!templateConfig.backgroundUrl) {
            alert("Please upload a background image first.");
            return;
        }

        setIsSaving(true);
        try {
            const templateData = {
                ...templateConfig,
                createdAt: Date.now(),
                isPublished: true, // Auto-publishing for this beta
            };

            if (templateConfig.id) {
                // Update existing
                const docRef = doc(db, "templates", templateConfig.id);
                await updateDoc(docRef, templateData);
            } else {
                // Create new
                const docRef = await addDoc(collection(db, "templates"), templateData);
                setTemplateConfig({ ...templateConfig, id: docRef.id });
                alert("Template Blueprint Saved Successfully!");
                navigate('/admin/templates');
            }
        } catch (error) {
            console.error("Error saving template:", error);
            alert("Failed to save template blueprint.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="flex h-full -m-8"> {/* Negative margin to expand full height inside layout */}

            {/* LEFT SIDEBAR - PROPERTIES */}
            <div className="w-80 bg-white border-r border-slate-200 flex flex-col h-full z-10">
                <div className="p-6 border-b border-slate-100 flex items-center gap-4">
                    <button onClick={() => navigate('/admin/templates')} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                        <ArrowLeft className="w-5 h-5 text-slate-600" />
                    </button>
                    <div className="flex-1">
                        <input type="text" value={templateConfig.name} onChange={e => setTemplateConfig({ ...templateConfig, name: e.target.value })} className="font-black text-lg bg-transparent border-none outline-none w-full truncate" />
                    </div>
                </div>

                <div className="p-6 border-b border-slate-100 space-y-4">
                    <input type="file" ref={fileInputRef} onChange={handleBackgroundUpload} accept="image/*" className="hidden" />
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUploading}
                        className="w-full bg-slate-100 text-slate-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors disabled:opacity-50"
                    >
                        {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                        {isUploading ? t('admin.uploading') : t('admin.upload_bg')}
                    </button>
                    <button onClick={addTextField} className="w-full bg-indigo-50 text-indigo-600 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-100 transition-colors">
                        <Type className="w-4 h-4" /> {t('admin.add_text_field')}
                    </button>
                </div>

                {/* Selected Element Properties */}
                <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
                    {!selectedId ? (
                        <p className="text-slate-400 text-center font-medium mt-10">{t('admin.select_element')}</p>
                    ) : (
                        <div className="space-y-6">
                            <h3 className="font-black text-slate-800 uppercase tracking-widest text-xs">{t('admin.field_properties')}</h3>
                            {templateConfig.fields?.filter(f => f.id === selectedId).map(field => (
                                <div key={field.id} className="space-y-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500">{t('admin.label_user_form')}</label>
                                        <input type="text" value={field.label} onChange={e => {
                                            const newFields = templateConfig.fields!.map(f => f.id === field.id ? { ...f, label: e.target.value } : f);
                                            setTemplateConfig({ ...templateConfig, fields: newFields });
                                        }} className="w-full p-2 border border-slate-200 rounded-lg outline-none focus:border-indigo-500" />
                                    </div>
                                    {/* Visual Properties */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <label className="text-xs font-bold text-slate-500">{t('admin.color')}</label>
                                            <input type="color" value={field.color} onChange={e => {
                                                const newFields = templateConfig.fields!.map(f => f.id === field.id ? { ...f, color: e.target.value } : f);
                                                setTemplateConfig({ ...templateConfig, fields: newFields });
                                            }} className="w-full h-10 p-0 border-0 rounded-lg outline-none cursor-pointer" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-bold text-slate-500">{t('admin.font_size')}</label>
                                            <input type="number" value={Math.round(field.fontSize)} onChange={e => {
                                                const newFields = templateConfig.fields!.map(f => f.id === field.id ? { ...f, fontSize: parseInt(e.target.value) } : f);
                                                setTemplateConfig({ ...templateConfig, fields: newFields });
                                            }} className="w-full p-2 border border-slate-200 rounded-lg outline-none focus:border-indigo-500" />
                                        </div>
                                    </div>
                                    {/* Delete Button */}
                                    <button onClick={() => {
                                        setTemplateConfig({ ...templateConfig, fields: templateConfig.fields!.filter(f => f.id !== field.id) });
                                        setSelectedId(null);
                                    }} className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 font-bold transition-colors mt-6">
                                        <Trash2 className="w-4 h-4" /> {t('admin.delete_field')}
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="p-6 border-t border-slate-200 bg-white">
                    <button
                        onClick={handleSaveTemplate}
                        disabled={isSaving}
                        className="w-full bg-slate-900 text-white py-4 rounded-xl font-black shadow-xl hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                        {isSaving ? t('admin.saving_blueprint') : t('admin.save_blueprint')}
                    </button>
                </div>
            </div>

            {/* CANVAS EDITOR */}
            <div className="flex-1 bg-slate-100 flex items-center justify-center overflow-auto p-10 relative">
                <div className="bg-white rounded-xl shadow-2xl relative" style={{ width: 600, height: 800 }}>
                    {/* Note: In reality Canva templates are 1200x1600. We render at 600x800 for the editor viewport scale */}
                    <Stage width={600} height={800} onMouseDown={checkDeselect} onTouchStart={checkDeselect} ref={stageRef}>
                        <Layer>
                            {/* Background Image / Placeholder */}
                            {bgImage ? (
                                <KonvaImage image={bgImage} id="bg-image" width={600} height={800} />
                            ) : (
                                <KonvaText text={t('admin.no_bg')} fontSize={24} fill="#ccc" align="center" width={600} y={380} />
                            )}

                            {/* Draggable Text Fields */}
                            {templateConfig.fields?.map((field) => (
                                <KonvaText
                                    key={field.id}
                                    id={field.id}
                                    text={field.defaultValue || field.label}
                                    x={field.x / 2} // Scaling coords for half-size editor
                                    y={field.y / 2}
                                    fontSize={field.fontSize / 2}
                                    fontFamily={field.fontFamily}
                                    fill={field.color}
                                    draggable
                                    onClick={() => setSelectedId(field.id)}
                                    onTap={() => setSelectedId(field.id)}
                                    onDragEnd={handleDragEnd}
                                    onTransformEnd={handleTransformEnd}
                                />
                            ))}

                            <Transformer
                                ref={trRef}
                                boundBoxFunc={(oldBox, newBox) => newBox.width < 5 || newBox.height < 5 ? oldBox : newBox}
                            />
                        </Layer>
                    </Stage>
                </div>
                {/* Visual Scale Helper */}
                <div className="absolute bottom-6 right-6 px-4 py-2 bg-slate-900/60 text-white backdrop-blur-md rounded-lg text-xs font-bold font-mono shadow-xl z-50">
                    50% Scale (600x800)
                </div>
            </div>
        </div>
    );
};
