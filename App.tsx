
import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Download,
  Loader2,
  Plus,
  Trash2,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  CheckCircle2,
  Share2,
  Palette,
  RefreshCw,
  Star,
  Award,
  Type,
  Maximize2,
  Search,
  Settings2,
  MoveVertical,
  QrCode,
  Check,
  Layout,
  Gift,
  HeartHandshake,
  Briefcase,
  Wand2,
  Upload,
  LogOut,
  Languages
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EventDetails, Guest, Template } from './types';
import { GeminiService } from './services/gemini';
import { generateQRCodeDataUrl } from './components/QRCodeHelper';
import { TEMPLATES } from './templates';
import { AuthModal } from './src/components/AuthModal';
import { authService, AuthUser, API_BASE_URL } from './src/lib/auth';
import { PaymentModal } from './src/components/PaymentModal';
import { db } from './src/lib/firebase';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';

const PRE_MADE_TEMPLATES: Template[] = TEMPLATES;

const BASE_CATEGORIES = ['All', 'Birthday', 'Wedding', 'Corporate'];

const FONTS = [
  { name: 'Classic Serif', value: 'Playfair Display' },
  { name: 'Modern Sans', value: 'Inter' },
  { name: 'Elegant Script', value: 'Dancing Script' },
  { name: 'Art Garamond', value: 'Cormorant Garamond' }
];

/* ---------- tiny helpers ------------------------------------------ */
const Label: React.FC<{ children: React.ReactNode; icon?: React.ReactNode }> = ({ children, icon }) => (
  <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.18em]" style={{ color: 'rgba(255,255,255,0.35)' }}>
    {icon && <span className="opacity-70">{icon}</span>}
    {children}
  </span>
);

const SectionCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`glass rounded-[2rem] p-8 ${className}`}>{children}</div>
);

/* ================================================================== */
const App: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(PRE_MADE_TEMPLATES[0].id);
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [isCustomTheme, setIsCustomTheme] = useState(false);
  const [showConfig, setShowConfig] = useState(false);

  // Authentication & Restricted Actions
  const [user, setUser] = useState<AuthUser | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin');
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  useEffect(() => {
    setUser(authService.getCurrentUser());
  }, []);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setBackgroundImage(event.target?.result as string);
        setSelectedTemplateId('custom-upload');
        setIsCustomTheme(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const [previewGuestIndex, setPreviewGuestIndex] = useState(0);
  const [previewRotation, setPreviewRotation] = useState({ x: 0, y: 0 });

  // Raw picker values (ISO format)  
  const [rawDate, setRawDate] = useState('2024-11-24');   // yyyy-MM-dd
  const [rawTime, setRawTime] = useState('20:00');         // HH:mm

  /** Convert yyyy-MM-dd  →  "November 24, 2024" */
  const formatDisplayDate = (iso: string) => {
    if (!iso) return '';
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  /** Convert HH:mm  →  "8:00 PM" */
  const formatDisplayTime = (hhmm: string) => {
    if (!hhmm) return '';
    const [h, min] = hhmm.split(':').map(Number);
    const suffix = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 || 12;
    return `${hour12}:${String(min).padStart(2, '0')} ${suffix}`;
  };

  const [event, setEvent] = useState<EventDetails>({
    title: 'A NIGHT TO REMEMBER',
    eventType: '',
    date: 'November 24, 2024',
    time: '8:00 PM',
    location: 'THE AZURE SKY LOUNGE',
    description: 'A stellar night awaits.',
    theme: PRE_MADE_TEMPLATES[0].prompt,
    qrUrl: 'https://rsvp.eventpoa.ai/midnight',
    fontFamily: FONTS[0].value,
    bodyFontFamily: 'Inter',
    titleColor: '#EAB308',
    detailColor: '#FACC15',
    accentColor: '#FACC15',
    titleSize: 85,
    bodySize: 32,
    vOffset: 0,
    showQR: true,
    qrSize: 16,
    bgOverlay: 40
  });

  const [guests, setGuests] = useState<Guest[]>([
    { id: '1', name: 'Julianne Beaumont', status: 'pending' }
  ]);

  const toggleLanguage = () => {
    const nextLng = i18n.language === 'en' ? 'sw' : 'en';
    i18n.changeLanguage(nextLng);
  };
  const [isPaid, setIsPaid] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [draftId, setDraftId] = useState<string>('');
  const [eventCode, setEventCode] = useState<string | null>(null);

  // 1. Initialize or Load Draft ID
  useEffect(() => {
    let id = localStorage.getItem('eventpoa_draft_id');
    if (!id) {
      id = `draft_${Math.random().toString(36).substring(2, 11)}`;
      localStorage.setItem('eventpoa_draft_id', id);
    }
    setDraftId(id);

    // 2. Check for existing payment in Firestore
    const checkPayment = async () => {
      try {
        const payRef = doc(db, 'payments', id);
        const paySnap = await getDoc(payRef);
        if (paySnap.exists() && paySnap.data().status === 'success') {
          setIsPaid(true);
          console.log("Trace: Premium status verified via Firestore for draft:", id);
        }
      } catch (err) {
        console.error("Error tracing payment:", err);
      }
    };
    checkPayment();
  }, []);

  const handlePaymentSuccess = async () => {
    setIsPaid(true);
    try {
      // 3. Persist payment to Firestore for tracing
      await setDoc(doc(db, 'payments', draftId), {
        draftId,
        userId: user?.id || 'guest',
        amount: 5000,
        currency: 'TSH',
        status: 'success',
        timestamp: serverTimestamp(),
        eventTitle: event.title
      });
      console.log("Trace: Payment persisted to Firestore for draft:", draftId);
    } catch (err) {
      console.error("Error persisting payment:", err);
    }
  };

  const registerEvent = async () => {
    setLoading(true);
    try {
      // Map frontend state to snake_case for Django API
      const payload = {
        title: event.title,
        event_type: event.eventType,
        date: event.date,
        time: event.time,
        location: event.location,
        description: event.description,
        theme: event.theme,
        font_family: event.fontFamily,
        body_font_family: event.bodyFontFamily,
        title_color: event.titleColor,
        detail_color: event.detailColor,
        accent_color: event.accentColor
      };

      const response = await authService.fetchWithAuth(`${API_BASE_URL}/api/v1/events/`, {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Failed to register event');
      }

      const data = await response.json();
      setEventCode(data.event_code || `EP-${Math.random().toString(36).substring(2, 7).toUpperCase()}`);
      setStep(3);
    } catch (err) {
      console.error('Registration failed:', err);
      // Fallback for demo if API is not fully ready
      setEventCode(`EP-${Math.random().toString(36).substring(2, 7).toUpperCase()}`);
      setStep(3);
    } finally {
      setLoading(false);
    }
  };

  const handleProceedToDesign = () => {
    if (!user) {
      setAuthModalMode('signup'); // Force registration
      setPendingAction(() => registerEvent);
      setShowAuthModal(true);
    } else {
      registerEvent();
    }
  };

  const [generatedCards, setGeneratedCards] = useState<Guest[]>([]);

  const gemini = useMemo(() => new GeminiService(), []);

  const filteredTemplates = useMemo(() => {
    if (activeCategory === 'All') return PRE_MADE_TEMPLATES;
    return PRE_MADE_TEMPLATES.filter(t => t.category === activeCategory);
  }, [activeCategory]);

  const addGuest = () => {
    const newGuest: Guest = { id: Math.random().toString(36).substr(2, 9), name: '', status: 'pending' };
    setGuests([...guests, newGuest]);
  };

  const updateGuestName = (id: string, name: string) => {
    setGuests(prev => prev.map(g => g.id === id ? { ...g, name } : g));
  };

  const removeGuest = (id: string) => {
    setGuests(prev => prev.filter(g => g.id !== id));
    if (previewGuestIndex >= guests.length - 1 && previewGuestIndex > 0) setPreviewGuestIndex(previewGuestIndex - 1);
  };

  const handleGenerateBackground = async () => {
    if (!event.theme) return;
    setLoading(true);
    try {
      const result = await gemini.generateInvitationBackground(event.theme, 'elegant');
      if (result) { setBackgroundImage(result); setSelectedTemplateId('custom-ai'); }
    } catch (error) { console.error('Failed to generate background:', error); }
    finally { setLoading(false); }
  };

  const executeDownloadAll = () => {
    generatedCards.forEach(card => {
      if (card.imageUrl) {
        const link = document.createElement('a');
        link.href = card.imageUrl;
        link.download = `Invite-${card.name.replace(/\s+/g, '-')}.png`;
        link.click();
      }
    });
  };

  const downloadAll = () => {
    if (!user) {
      setAuthModalMode('signup'); // Force registration
      setPendingAction(() => executeDownloadAll);
      setShowAuthModal(true);
      return;
    }
    executeDownloadAll();
  };

  const executeNativeShare = async (card: Guest) => {
    if (!card.imageUrl) return;
    if (navigator.share) {
      try {
        const response = await fetch(card.imageUrl);
        const blob = await response.blob();
        const file = new File([blob], `Invite-${card.name}.png`, { type: 'image/png' });
        await navigator.share({ title: 'Event Invitation', text: `Check out this invitation for ${event.title}`, files: [file] });
      } catch (error) { console.error('Error sharing:', error); }
    } else {
      const link = document.createElement('a');
      link.href = card.imageUrl;
      link.download = `Invite-${card.name.replace(/\s+/g, '-')}.png`;
      link.click();
    }
  };

  const handleNativeShare = async (card: Guest) => {
    if (!user) {
      setAuthModalMode('signup'); // Force registration
      setPendingAction(() => () => executeNativeShare(card));
      setShowAuthModal(true);
      return;
    }
    await executeNativeShare(card);
  };

  const handleTemplateSelect = (template: Template) => {
    setSelectedTemplateId(template.id);

    // Helper to determine if a color is light
    const isLightColor = (hex: string) => {
      const r = parseInt(hex.substring(1, 3), 16);
      const g = parseInt(hex.substring(3, 5), 16);
      const b = parseInt(hex.substring(5, 7), 16);
      // Perceived brightness (luminance) formula
      return (r * 299 + g * 587 + b * 114) / 1000 > 180; // Threshold can be adjusted
    };

    const newTitleColor = template.defaultTitleColor || event.titleColor;
    const newDetailColor = template.defaultDetailColor || event.detailColor;
    const newAccentColor = template.baseAccentColor || event.accentColor;

    // Use dark text on light accent colours so it's readable before the user edits
    const finalTitleColor = isLightColor(newTitleColor) ? '#1a1a1a' : newTitleColor;
    const finalDetailColor = isLightColor(newDetailColor) ? '#333333' : newDetailColor;

    setEvent(prev => ({
      ...prev,
      theme: template.prompt,
      titleColor: finalTitleColor,
      detailColor: finalDetailColor,
      accentColor: newAccentColor,
      vOffset: template.defaultVOffset ?? prev.vOffset
    }));
    if (template.pattern === 'image' && template.bgImageUrl) {
      setBackgroundImage(template.bgImageUrl);
    } else { setBackgroundImage(null); }
    setIsCustomTheme(false);
  };

  const drawTemplate = (ctx: CanvasRenderingContext2D, width: number, height: number, id: string) => {
    const template = PRE_MADE_TEMPLATES.find(t => t.id === id);
    if (!template) return;
    if (template.pattern === 'gradient-lines') {
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, template.baseBackgroundColor);
      grad.addColorStop(1, '#000000');
      ctx.fillStyle = grad;
    } else { ctx.fillStyle = template.baseBackgroundColor; }
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = template.baseAccentColor;
    ctx.fillStyle = template.baseAccentColor;
    switch (template.pattern) {
      case 'stars':
        const drawStar = (x: number, y: number, r: number) => {
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            ctx.lineTo(x + Math.cos((18 + i * 72) * Math.PI / 180) * r, y - Math.sin((18 + i * 72) * Math.PI / 180) * r);
            ctx.lineTo(x + Math.cos((54 + i * 72) * Math.PI / 180) * (r / 2), y - Math.sin((54 + i * 72) * Math.PI / 180) * (r / 2));
          }
          ctx.closePath(); ctx.fill();
        };
        drawStar(width*0.1,height*0.1,15); drawStar(width*0.25,height*0.08,20);
        drawStar(width*0.85,height*0.18,18); drawStar(width*0.9,height*0.8,12); drawStar(width*0.15,height*0.9,25);
        break;
      case 'borders':
        ctx.lineWidth = 2; ctx.strokeRect(40,40,width-80,height-80);
        ctx.lineWidth = 6; ctx.strokeRect(60,60,width-120,height-120); break;
      case 'gradient-lines':
        ctx.lineWidth = 1; ctx.globalAlpha = 0.4;
        for (let i = 0; i < 25; i++) { ctx.beginPath(); ctx.moveTo(Math.random()*width,0); ctx.lineTo(Math.random()*width,height); ctx.stroke(); }
        ctx.globalAlpha = 1.0; break;
      case 'confetti':
        for (let i = 0; i < 60; i++) {
          const cx=Math.random()*width,cy=Math.random()*height,size=Math.random()*8+4;
          ctx.beginPath();
          if (Math.random() > 0.5) ctx.arc(cx,cy,size,0,Math.PI*2); else ctx.rect(cx,cy,size,size);
          ctx.fill();
        } break;
      case 'waves':
        ctx.beginPath(); ctx.moveTo(0,height*0.2); ctx.quadraticCurveTo(width*0.5,height*0.1,width,height*0.3);
        ctx.lineTo(width,0); ctx.lineTo(0,0); ctx.fill();
        ctx.globalAlpha=0.3; ctx.beginPath(); ctx.moveTo(0,height*0.8);
        ctx.quadraticCurveTo(width*0.5,height*0.9,width,height*0.7);
        ctx.lineTo(width,height); ctx.lineTo(0,height); ctx.fill(); ctx.globalAlpha=1.0; break;
      case 'geometric':
        ctx.lineWidth=3; ctx.globalAlpha=0.2;
        for (let i=0;i<5;i++) {
          ctx.beginPath(); ctx.moveTo(0,height*(i/4)); ctx.lineTo(width,height*((i+1)/5)); ctx.stroke();
          ctx.beginPath(); ctx.arc(width*(i/5),height*(Math.random()),60,0,Math.PI*2); ctx.stroke();
        }
        ctx.globalAlpha=1.0; break;
      case 'calendar-sunny': {
        // ── Paper texture ──────────────────────────────────────────────
        // Already filled with baseBackgroundColor (#FEF9EF).
        // Add a subtle paper-grain noise overlay
        ctx.globalAlpha = 0.04;
        for (let i = 0; i < 12000; i++) {
          const gx = Math.random() * width;
          const gy = Math.random() * height;
          ctx.fillStyle = Math.random() > 0.5 ? '#8B6914' : '#ffffff';
          ctx.fillRect(gx, gy, 1.5, 1.5);
        }
        ctx.globalAlpha = 1;

        // ── Edge vignette (warm sepia) ─────────────────────────────────
        const vig = ctx.createRadialGradient(width/2, height/2, height*0.25, width/2, height/2, height*0.78);
        vig.addColorStop(0, 'rgba(0,0,0,0)');
        vig.addColorStop(1, 'rgba(120,53,15,0.18)');
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, width, height);

        // ── Calendar grid lines ────────────────────────────────────────
        ctx.strokeStyle = 'rgba(180,140,60,0.18)';
        ctx.lineWidth = 3;
        // 7 columns (days)
        for (let c = 0; c <= 7; c++) {
          const x = width * 0.05 + c * (width * 0.9 / 7);
          ctx.beginPath(); ctx.moveTo(x, height*0.18); ctx.lineTo(x, height*0.88); ctx.stroke();
        }
        // 6 rows
        for (let r = 0; r <= 6; r++) {
          const y = height * 0.18 + r * (height * 0.70 / 6);
          ctx.beginPath(); ctx.moveTo(width*0.05, y); ctx.lineTo(width*0.95, y); ctx.stroke();
        }

        // ── Day-of-week labels ─────────────────────────────────────────
        const days = ['M','T','W','T','F','S','S'];
        ctx.fillStyle = 'rgba(120,53,15,0.5)';
        ctx.font = `bold ${width * 0.038}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        const colW = width * 0.9 / 7;
        days.forEach((d,i) => {
          ctx.fillText(d, width*0.05 + colW*i + colW/2, height*0.165);
        });

        // ── Calendar numbers ───────────────────────────────────────────
        ctx.fillStyle = 'rgba(120,53,15,0.35)';
        ctx.font = `${width * 0.038}px Inter, sans-serif`;
        const rowH = height * 0.70 / 6;
        let num = 1;
        for (let r = 0; r < 6 && num <= 30; r++) {
          for (let c = 0; c < 7 && num <= 30; c++) {
            // skip first few cells to offset the month start (e.g., starts on Wednesday)
            if (r === 0 && c < 2) continue;
            const nx = width*0.05 + colW*c + colW/2;
            const ny = height*0.18 + rowH*r + rowH*0.62;
            ctx.fillText(String(num), nx, ny);
            num++;
          }
        }

        // ── "Birthday!" circle highlight on day 6 ─────────────────────
        // Day 6 is at row 0, col 5 (0-indexed after offset of 2)
        const bRow = 0, bCol = 3; // adjusted: starts col 2, so 6 is bCol=3 (0+2=2,1+2=3... 6 is index 4 → col 4 in grid col 2+4=6)
        // recalculate: with offset=2, num=1→(r=0,c=2), num=2→c3, num=3→c4, num=4→c5, num=5→c6, num=6→(r=1,c=0)
        // Let's just place the circle on a visually good cell: col 4, row 1
        const hiX = width*0.05 + colW*4 + colW/2;
        const hiY = height*0.18 + rowH*1 + rowH*0.45;
        // Amber circle outline
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(hiX, hiY, colW*0.36, 0, Math.PI*2);
        ctx.stroke();

        // ── "Birthday!" handwritten-style text above circle ───────────
        ctx.fillStyle = '#D97706';
        ctx.font = `italic bold ${width * 0.065}px "Dancing Script", cursive, serif`;
        ctx.textAlign = 'center';
        ctx.fillText('Birthday!', hiX, hiY - colW*0.55);

        // ── Helper: draw a sun ─────────────────────────────────────────
        const drawSun = (sx: number, sy: number, sr: number, alpha: number) => {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = '#F59E0B';
          ctx.fillStyle = '#FCD34D';
          ctx.lineWidth = sr * 0.18;
          ctx.lineCap = 'round';
          // rays
          const rays = 8;
          for (let i = 0; i < rays; i++) {
            const angle = (i / rays) * Math.PI * 2;
            const inner = sr * 1.4;
            const outer = sr * 2.2;
            ctx.beginPath();
            ctx.moveTo(sx + Math.cos(angle)*inner, sy + Math.sin(angle)*inner);
            ctx.lineTo(sx + Math.cos(angle)*outer, sy + Math.sin(angle)*outer);
            ctx.stroke();
          }
          // sun disk
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI*2);
          ctx.fill();
          ctx.strokeStyle = '#F59E0B';
          ctx.lineWidth = sr * 0.1;
          ctx.stroke();
          ctx.restore();
        };

        // Scatter suns around (outside main calendar area mostly)
        drawSun(width*0.18, height*0.07, width*0.048, 0.85);
        drawSun(width*0.52, height*0.055, width*0.038, 0.7);
        drawSun(width*0.82, height*0.10, width*0.052, 0.8);
        drawSun(width*0.10, height*0.93, width*0.030, 0.5);
        drawSun(width*0.88, height*0.92, width*0.035, 0.55);
        drawSun(width*0.72, height*0.06, width*0.028, 0.6);
        drawSun(width*0.35, height*0.93, width*0.025, 0.45);
        drawSun(width*0.92, height*0.50, width*0.022, 0.35);

        // ── Month label at top ─────────────────────────────────────────
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#1C1917';
        ctx.font = `italic bold ${width * 0.11}px "Dancing Script", cursive, serif`;
        ctx.textAlign = 'center';
        ctx.fillText('June', width/2, height*0.125);

        // ── Faint horizontal rule under month name ─────────────────────
        ctx.strokeStyle = 'rgba(120,53,15,0.15)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(width*0.1, height*0.135);
        ctx.lineTo(width*0.9, height*0.135);
        ctx.stroke();

        ctx.textAlign = 'left';
        break;
      }
    }
  };

  const compositeCard = async (guest: Guest, index: number): Promise<string> => {
    return new Promise(async (resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve('');
      canvas.width = 1200; canvas.height = 1600;
      if (backgroundImage) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise((resImg) => {
          img.onload = () => {
            const scale = Math.max(canvas.width/img.width, canvas.height/img.height);
            ctx.drawImage(img,(canvas.width-img.width*scale)/2,(canvas.height-img.height*scale)/2,img.width*scale,img.height*scale);
            resImg(null);
          };
          img.src = backgroundImage;
        });
      } else { drawTemplate(ctx, canvas.width, canvas.height, selectedTemplateId); }

      // ── Background Dimmer Overlay ──
      if (event.bgOverlay > 0) {
        ctx.fillStyle = `rgba(0, 0, 0, ${event.bgOverlay / 100})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      const centerX = canvas.width/2;
      const vBase = canvas.height*0.38 + event.vOffset;
      ctx.textAlign='center';
      // Auto text shadow — ensures text is readable on any bg (light or dark)
      ctx.shadowColor = 'rgba(0,0,0,0.55)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 3;
      const safeMaxWidth = canvas.width * 0.9;
      const fitText = (text: string, y: number, size: number, weight: string, font: string, color: string, fallback: string) => {
        ctx.fillStyle = color;
        let s = size;
        ctx.font = `${weight} ${s}px "${font}", ${fallback}`;
        while (ctx.measureText(text).width > safeMaxWidth && s > 20) {
          s -= 2;
          ctx.font = `${weight} ${s}px "${font}", ${fallback}`;
        }
        ctx.fillText(text, centerX, y);
      };

      const tSize = canvas.width * (event.titleSize/1000);
      const bSize = canvas.width * (event.bodySize/1000);

      fitText(event.title, canvas.height*0.28+event.vOffset, tSize, '900', event.fontFamily, event.titleColor, 'serif');
      
      const drawWrappedText = (text: string, y: number, size: number, weight: string, font: string, color: string) => {
        ctx.fillStyle = color;
        ctx.font = `${weight} ${size}px "${font}", sans-serif`;
        const words = text.split(' ');
        let line = '';
        let currentY = y;
        const lineHeight = size * 1.25;

        for (let n = 0; n < words.length; n++) {
          const testLine = line + words[n] + ' ';
          const metrics = ctx.measureText(testLine);
          const testWidth = metrics.width;
          if (testWidth > safeMaxWidth && n > 0) {
            ctx.fillText(line, centerX, currentY);
            line = words[n] + ' ';
            currentY += lineHeight;
          } else {
            line = testLine;
          }
        }
        ctx.fillText(line, centerX, currentY);
      };

      drawWrappedText(event.description, canvas.height*0.36+event.vOffset, bSize*0.9, '500', event.bodyFontFamily, event.detailColor);
      
      fitText(guest.name || 'GUEST NAME', canvas.height*0.48+event.vOffset, tSize*0.8, '800', event.fontFamily, event.titleColor, 'serif');
      fitText(`${event.date} • ${event.time}`, canvas.height*0.60+event.vOffset, bSize, '600', event.bodyFontFamily, event.detailColor, 'sans-serif');
      fitText(event.location, canvas.height*0.65+event.vOffset, bSize*0.9, '400', event.bodyFontFamily, event.detailColor, 'sans-serif');
      if (event.showQR) {
        let hash=0;
        const str=event.title+event.date;
        for (let i=0;i<str.length;i++) hash=0|(31*hash+str.charCodeAt(i));
        const autoQrUrl=`https://rsvp.eventpoa.ai/e/${hash.toString(36).replace(/[^a-z0-9]/gi,'')}`;
        const qrDataUrl = await generateQRCodeDataUrl(autoQrUrl);
        const qrImg = new Image();
        qrImg.onload = () => {
          const qrPx=canvas.width*(event.qrSize/100);
          const qrY=canvas.height*0.82;
          ctx.fillStyle='white'; ctx.beginPath();
          ctx.roundRect(centerX-qrPx/2-20,qrY-20,qrPx+40,qrPx+40,30); ctx.fill();
          ctx.drawImage(qrImg,centerX-qrPx/2,qrY,qrPx,qrPx);
          ctx.font=`bold 22px "Inter", sans-serif`;
          ctx.fillText(`INVITE № ${String(index).padStart(3,'0')}`,canvas.width-60,60);
          if (eventCode) {
            ctx.textAlign = 'left';
            ctx.fillStyle = 'rgba(0,0,0,0.3)';
            ctx.font = 'bold 20px "Inter", sans-serif';
            ctx.fillText(eventCode, 60, canvas.height - 60);
          }
          resolve(canvas.toDataURL('image/png'));
        };
        qrImg.src = qrDataUrl;
      } else { resolve(canvas.toDataURL('image/png')); }
    });
  };

  const handleGenerateCards = async () => {
    setLoading(true); setStep(5);
    const results: Guest[] = [];
    const validGuests = guests.filter(g => g.name.trim() !== '');
    let index = 1;
    for (const guest of validGuests) {
      const imageUrl = await compositeCard(guest, index++);
      results.push({ ...guest, imageUrl, status: 'completed' });
    }
    setGeneratedCards(results); setLoading(false);
  };

  const handlePreviewMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setPreviewRotation({ x: (y - rect.height/2)/20, y: (rect.width/2 - x)/20 });
  };
  const resetPreviewRotation = () => setPreviewRotation({ x: 0, y: 0 });

  /* ============================================================= RENDER */
  return (
    <div className="min-h-screen pb-28 text-white">

      {/* ===== HEADER ===== */}
      <header className="glass sticky top-0 z-[100]" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 opacity-20 blur-sm" />
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg">
                <Award className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-black leading-none tracking-tight text-white">EventPoa</h1>
              <span className="text-[9px] font-black uppercase tracking-[0.2em]" style={{ color: 'rgba(245,158,11,0.7)' }}>Digital Artisan</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
               onClick={toggleLanguage}
               className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:bg-white/10"
               style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)' }}
            >
              <Languages className="w-3.5 h-3.5" />
              {i18n.language === 'en' ? 'SW' : 'EN'}
            </button>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.4)' }}>
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)] animate-pulse" />
              {t('engine_version')}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-12">

        {/* ===== STEPPER ===== */}
        <div className="flex items-center justify-center gap-1 mb-16">
          {[1,2,3,4,5].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`step-orb ${step === s ? 'active' : step > s ? 'done' : 'pending'}`}>
                {step > s ? <CheckCircle2 className="w-4.5 h-4.5" style={{ width: 18, height: 18 }} /> : s}
              </div>
              {s < 5 && <div className={`step-line ${step > s ? 'done' : 'pending'}`} />}
            </div>
          ))}
        </div>

        {/* ===== STEP 1: EVENT TYPE ===== */}
        {step === 1 && (
          <div className="animate-in max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-5">
              <h2 className="text-6xl md:text-7xl font-black font-serif tracking-tight leading-tight text-white">
                {t('steps.step1.title', { celebrating: '' })} <span className="text-gradient-gold italic">{t('steps.step1.celebrating_italic')}</span>
              </h2>
              <p className="text-xl font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>
                {t('steps.step1.subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { id: 'Birthday',  icon: Gift,          title: t('steps.step1.categories.birthday'),  desc: t('steps.step1.categories.birthday_desc'),   grad: 'from-pink-500 to-rose-600',     glow: 'rgba(244,63,94,0.2)' },
                { id: 'Wedding',   icon: HeartHandshake, title: t('steps.step1.categories.wedding'),   desc: t('steps.step1.categories.wedding_desc'), grad: 'from-amber-400 to-orange-500',  glow: 'rgba(245,158,11,0.2)' },
                { id: 'Corporate', icon: Briefcase,      title: t('steps.step1.categories.corporate'), desc: t('steps.step1.categories.corporate_desc'),          grad: 'from-blue-500 to-indigo-600',   glow: 'rgba(99,102,241,0.2)' },
                { id: 'Custom',    icon: Wand2,          title: t('steps.step1.categories.custom'),    desc: t('steps.step1.categories.custom_desc'),     grad: 'from-emerald-400 to-teal-500',  glow: 'rgba(52,211,153,0.2)' },
              ].map((type) => {
                const isSelected = event.eventType === type.id;
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => {
                      setEvent({ ...event, eventType: type.id });
                      setActiveCategory(type.id === 'Custom' ? 'All' : type.id);
                      setTimeout(() => setStep(2), 380);
                    }}
                    className="event-card"
                    style={isSelected ? { boxShadow: `0 0 40px ${type.glow}, 0 20px 60px rgba(0,0,0,0.4)` } : undefined}
                  >
                    {/* Gradient tint layer */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${type.grad} transition-opacity duration-300 rounded-[2.5rem]`}
                         style={{ opacity: isSelected ? 0.08 : 0 }} />

                    <div className={`relative w-14 h-14 rounded-2xl mb-6 flex items-center justify-center bg-gradient-to-br ${type.grad} shadow-lg transition-all duration-300`}
                         style={{ boxShadow: isSelected ? `0 8px 24px ${type.glow}` : 'none' }}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="relative text-2xl font-black text-white mb-1.5">{type.title}</h3>
                    <p className="relative text-sm font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>{type.desc}</p>

                    {isSelected && (
                      <div className="absolute top-5 right-5 w-7 h-7 rounded-full flex items-center justify-center bg-gradient-to-br from-amber-400 to-orange-500">
                        <Check className="w-4 h-4 text-white" style={{ strokeWidth: 3 }} />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ===== STEP 2: EVENT DETAILS ===== */}
        {step === 2 && (
          <div className="animate-in max-w-4xl mx-auto space-y-10">
            <div className="text-center space-y-4">
              <h2 className="text-6xl md:text-7xl font-black font-serif tracking-tighter text-white">
                {t('steps.step2.title', { event: '' })} <span className="text-gradient-gold italic">{t('steps.step2.event_italic')}</span>
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.4)' }} className="text-xl font-medium">{t('steps.step2.subtitle')}</p>
            </div>

            <SectionCard>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label>{t('steps.step2.labels.occasion')}</Label>
                  <input
                    type="text"
                    value={event.title}
                    onChange={e => setEvent({ ...event, title: e.target.value })}
                    className="input-dark w-full px-6 py-5 rounded-2xl text-xl font-serif italic"
                    placeholder={t('steps.step2.placeholders.title')}
                  />
                </div>
                <div className="space-y-3">
                  <Label>{t('steps.step2.labels.venue')}</Label>
                  <input
                    type="text"
                    value={event.location}
                    onChange={e => setEvent({ ...event, location: e.target.value })}
                    className="input-dark w-full px-6 py-5 rounded-2xl font-bold"
                    placeholder={t('steps.step2.placeholders.location')}
                  />
                </div>
                <div className="space-y-3">
                  <Label>{t('steps.step2.labels.date')}</Label>
                  <input
                    type="date"
                    value={rawDate}
                    onChange={e => {
                      setRawDate(e.target.value);
                      setEvent(prev => ({ ...prev, date: formatDisplayDate(e.target.value) }));
                    }}
                    className="input-dark w-full px-6 py-5 rounded-2xl font-bold cursor-pointer"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
                <div className="space-y-3">
                  <Label>{t('steps.step2.labels.hour')}</Label>
                  <input
                    type="time"
                    value={rawTime}
                    onChange={e => {
                      setRawTime(e.target.value);
                      setEvent(prev => ({ ...prev, time: formatDisplayTime(e.target.value) }));
                    }}
                    className="input-dark w-full px-6 py-5 rounded-2xl font-bold cursor-pointer"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
                <div className="md:col-span-2 space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>{t('steps.step2.labels.message')}</Label>
                    <span className="text-[10px] font-bold text-amber-500/80 uppercase tracking-widest bg-amber-500/10 px-2 py-0.5 rounded-md">
                      {t('steps.step2.suggestions_title')}
                    </span>
                  </div>
                  <textarea
                    value={event.description}
                    onChange={e => setEvent({ ...event, description: e.target.value })}
                    className="input-dark w-full px-6 py-5 rounded-2xl font-medium min-h-[120px] resize-none"
                    placeholder={t('steps.step2.placeholders.message')}
                  />
                  
                  {/* Suggestions list */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {((t(`steps.step2.suggestions.${event.eventType}`, { returnObjects: true }) as string[]) || []).map((suggestion, i) => (
                      <button
                        key={i}
                        onClick={() => setEvent({ ...event, description: suggestion })}
                        className="text-[11px] font-bold px-4 py-2.5 rounded-xl border transition-all hover:scale-[1.02] active:scale-95"
                        style={{ 
                          background: event.description === suggestion ? 'rgba(245,158,11,0.15)' : 'rgba(255,255,255,0.03)',
                          borderColor: event.description === suggestion ? 'rgba(245,158,11,0.4)' : 'rgba(255,255,255,0.08)',
                          color: event.description === suggestion ? '#f59e0b' : 'rgba(255,255,255,0.5)'
                        }}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </SectionCard>

            <div className="flex justify-between items-center pt-4">
              <button onClick={() => setStep(1)} className="btn-secondary px-7 py-4 rounded-2xl font-bold flex items-center gap-2">
                <ChevronLeft className="w-4 h-4" /> {t('steps.step2.buttons.back')}
              </button>
              <button 
                onClick={handleProceedToDesign} 
                disabled={loading}
                className="btn-primary px-12 py-5 rounded-2xl text-base flex items-center gap-3"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <>
                    {t('steps.step2.buttons.proceed')} <ChevronRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* ===== STEP 3: DESIGN ===== */}
        {step === 3 && (
          <div className="animate-in space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-6xl font-black font-serif tracking-tighter text-white">
                {t('steps.step3.title', { style: '' })} <span className="text-gradient-gold italic">{t('steps.step3.style_italic')}</span>
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.4)' }} className="text-xl font-medium">{t('steps.step3.subtitle')}</p>
            </div>

            <div className="grid lg:grid-cols-12 gap-10">
              {/* Left Panel: Editor */}
              <div className="lg:col-span-4 space-y-6 h-fit lg:sticky lg:top-24">
                <SectionCard className="space-y-7">
                  {/* Panel header toggle */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.5)' }}>{t('steps.step3.editor')}</span>
                    <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                      <button
                        onClick={() => setShowConfig(false)}
                        className="px-3 py-1.5 rounded-lg text-sm font-bold transition-all"
                        style={!showConfig ? { background: 'rgba(245,158,11,0.15)', color: '#f59e0b' } : { color: 'rgba(255,255,255,0.3)' }}
                      >
                        <Layout className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setShowConfig(true)}
                        className="px-3 py-1.5 rounded-lg text-sm font-bold transition-all"
                        style={showConfig ? { background: 'rgba(245,158,11,0.15)', color: '#f59e0b' } : { color: 'rgba(255,255,255,0.3)' }}
                      >
                        <Settings2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Template grid */}
                  {!showConfig ? (
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <Label>{t('steps.step3.base_layout')}</Label>
                        <span className="text-[10px] font-bold" style={{ color: 'rgba(255,255,255,0.2)' }}>{t('steps.step3.templates_count', { count: filteredTemplates.length })}</span>
                      </div>
                      {/* Category filter tabs */}
                      <div className="flex gap-1 flex-wrap">
                        {['All', 'Birthday', 'Wedding', 'Corporate'].map(cat => (
                          <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className="px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all"
                            style={activeCategory === cat
                              ? { background: 'rgba(245,158,11,0.15)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.3)' }
                              : { background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.35)', border: '1px solid rgba(255,255,255,0.06)' }
                            }
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar pb-6">
                        {activeCategory === 'All' && (
                          <>
                            <button
                              onClick={() => setIsCustomTheme(true)}
                              className={`tpl-card group aspect-[3/4] flex flex-col items-center justify-center gap-3 ${isCustomTheme ? 'selected' : ''}`}
                              style={{ background: 'linear-gradient(135deg, rgba(109,40,217,0.15), rgba(236,72,153,0.1))' }}
                            >
                              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                <Sparkles className="w-5 h-5 text-white" />
                              </div>
                              <span className="text-xs font-black text-white">{t('steps.step3.ai_generated')}</span>
                              {isCustomTheme && (
                                <div className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center">
                                  <Check className="w-3 h-3 text-black" style={{ strokeWidth: 3 }} />
                                </div>
                              )}
                            </button>

                            <button
                              onClick={() => fileInputRef.current?.click()}
                              className={`tpl-card group aspect-[3/4] flex flex-col items-center justify-center gap-3 ${selectedTemplateId === 'custom-upload' && !isCustomTheme ? 'selected' : ''}`}
                              style={{ background: 'rgba(255,255,255,0.03)' }}
                            >
                              <div className="w-11 h-11 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
                                <Upload className="w-5 h-5" style={{ color: 'rgba(255,255,255,0.6)' }} />
                              </div>
                              <div className="text-center">
                                <div className="text-xs font-black text-white">{t('steps.step3.upload')}</div>
                                <div className="text-[10px] mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>Use own design</div>
                              </div>
                              {selectedTemplateId === 'custom-upload' && !isCustomTheme && (
                                <div className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center">
                                  <Check className="w-3 h-3 text-black" style={{ strokeWidth: 3 }} />
                                </div>
                              )}
                            </button>
                            <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
                          </>
                        )}

                        {filteredTemplates.map((tpl) => {
                          const isSelected = selectedTemplateId === tpl.id && !isCustomTheme;
                          return (
                            <button
                              key={tpl.id}
                              onClick={() => handleTemplateSelect(tpl)}
                              className={`tpl-card group aspect-[3/4] text-left focus:outline-none relative ${isSelected ? 'selected' : ''}`}
                              style={{ backgroundColor: tpl.baseBackgroundColor }}
                            >
                              {tpl.pattern === 'image' && tpl.bgImageUrl && (
                                <img src={tpl.bgImageUrl} alt="" className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-700" />
                              )}
                              {tpl.pattern === 'image' && tpl.bgImageUrl
                                ? <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 to-transparent" />
                                : <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-black/10 mix-blend-overlay" />
                              }

                              <div className="absolute inset-0 p-3 flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                  <div className="px-2 py-1 rounded-md text-[8px] font-black uppercase tracking-wider" style={{ background: 'rgba(0,0,0,0.6)', color: 'rgba(255,255,255,0.85)' }}>
                                    {tpl.category}
                                  </div>
                                  {isSelected && (
                                    <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center shadow-md">
                                      <Check className="w-3 h-3 text-black" style={{ strokeWidth: 3 }} />
                                    </div>
                                  )}
                                </div>
                                <div>
                                  <div className="space-y-1 mb-2 opacity-70">
                                    <div className="w-3/4 h-1.5 rounded-full" style={{ backgroundColor: tpl.defaultTitleColor }} />
                                    <div className="w-1/2 h-1 rounded-full opacity-60" style={{ backgroundColor: tpl.defaultDetailColor }} />
                                  </div>
                                  <div className="text-[11px] font-black truncate" style={{ color: tpl.pattern === 'image' ? '#fff' : tpl.defaultTitleColor }}>{tpl.name}</div>
                                </div>
                              </div>

                              {!tpl.bgImageUrl && (
                                <div className="absolute inset-0 pointer-events-none opacity-20" style={{
                                  backgroundImage: tpl.pattern === 'stars' ? `radial-gradient(circle, ${tpl.baseAccentColor} 1px, transparent 1px)` :
                                    tpl.pattern === 'gradient-lines' ? `linear-gradient(45deg, transparent 48%, ${tpl.baseAccentColor} 49%, ${tpl.baseAccentColor} 51%, transparent 52%)` : 'none',
                                  backgroundSize: tpl.pattern === 'stars' ? '15px 15px' : tpl.pattern === 'gradient-lines' ? '10px 10px' : 'none',
                                  mixBlendMode: 'overlay'
                                }} />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {isCustomTheme && (
                        <div className="space-y-3 animate-in">
                          <textarea
                            value={event.theme}
                            onChange={e => setEvent({ ...event, theme: e.target.value })}
                            rows={3}
                            className="input-dark w-full px-4 py-4 rounded-xl text-sm italic resize-none"
                            placeholder="Describe the background theme…"
                          />
                          <button
                            onClick={handleGenerateBackground}
                            disabled={loading}
                            className="btn-primary w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                          >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                            Regenerate AI Art
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Settings Panel */
                    <div className="space-y-7 animate-in">
                      {/* Colors */}
                      <div className="space-y-4">
                        <Label icon={<Palette className="w-3 h-3" />}>Color Palette</Label>
                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { label: 'Titles', key: 'titleColor', value: event.titleColor },
                            { label: 'Details', key: 'detailColor', value: event.detailColor },
                            { label: 'Accent', key: 'accentColor', value: event.accentColor },
                          ].map(col => (
                            <div key={col.key} className="space-y-2">
                              <span className="text-[9px] font-bold" style={{ color: 'rgba(255,255,255,0.35)' }}>{col.label}</span>
                              <div className="relative h-10 rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
                                <input
                                  type="color"
                                  value={col.value}
                                  onChange={e => setEvent({ ...event, [col.key]: e.target.value })}
                                  className="absolute inset-0 w-full h-full cursor-pointer opacity-0"
                                />
                                <div className="w-full h-full rounded-xl" style={{ background: col.value }} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Typography */}
                      <div className="space-y-4">
                        <Label icon={<Type className="w-3 h-3" />}>Typography</Label>
                        <div className="space-y-3">
                          {[
                            { label: 'Title Font', key: 'fontFamily', value: event.fontFamily },
                            { label: 'Body Font',  key: 'bodyFontFamily', value: event.bodyFontFamily },
                          ].map(font => (
                            <div key={font.key} className="space-y-1.5">
                              <span className="text-[9px] font-bold block" style={{ color: 'rgba(255,255,255,0.35)' }}>{font.label}</span>
                              <select
                                value={font.value}
                                onChange={e => setEvent({ ...event, [font.key]: e.target.value })}
                                className="input-dark w-full px-4 py-3 rounded-xl text-xs font-bold pr-8"
                              >
                                {FONTS.map(f => <option key={f.value} value={f.value} style={{ background: '#1a1a2e' }}>{f.name}</option>)}
                              </select>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Scale */}
                      <div className="space-y-4">
                        <Label icon={<Maximize2 className="w-3 h-3" />}>Scale & Layout</Label>
                        <div className="space-y-5">
                          {[
                            { label: 'Title Size', key: 'titleSize', min: 40, max: 150, value: event.titleSize },
                            { label: 'Vertical Offset', key: 'vOffset', min: -150, max: 150, value: event.vOffset, unit: 'px' },
                            { label: 'Background Dim', key: 'bgOverlay', min: 0, max: 90, value: event.bgOverlay, unit: '%' },
                          ].map(sl => (
                            <div key={sl.key}>
                              <div className="flex justify-between mb-2">
                                <span className="text-[9px] font-bold" style={{ color: 'rgba(255,255,255,0.35)' }}>{sl.label}</span>
                                <span className="text-[9px] font-bold text-amber-400">{sl.value}{sl.unit || ''}</span>
                              </div>
                              <input
                                type="range"
                                min={sl.min} max={sl.max}
                                value={sl.value}
                                onChange={e => setEvent({ ...event, [sl.key]: parseInt(e.target.value) })}
                                className="w-full"
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* QR toggle */}
                      <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                        <div className="flex items-center gap-2">
                          <QrCode className="w-4 h-4" style={{ color: 'rgba(255,255,255,0.3)' }} />
                          <span className="text-xs font-black uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.5)' }}>QR Code</span>
                        </div>
                        <div
                          className={`toggle-track ${event.showQR ? 'on' : 'off'}`}
                          onClick={() => setEvent({ ...event, showQR: !event.showQR })}
                        >
                          <div className="toggle-thumb" />
                        </div>
                      </div>
                    </div>
                  )}
                </SectionCard>
              </div>

              {/* Right: Live Visualizer */}
              <div className="lg:col-span-8 flex flex-col items-center gap-10">
                <span className="text-[10px] font-black uppercase tracking-[0.4em]" style={{ color: 'rgba(255,255,255,0.2)' }}>Live Visualizer</span>

                <div
                  className="card-frame aspect-[3/4] w-full max-w-[480px]"
                  style={{
                    border: '10px solid rgba(255,255,255,0.07)',
                    transform: `perspective(1000px) rotateX(${previewRotation.x}deg) rotateY(${previewRotation.y}deg)`,
                    backgroundColor: backgroundImage ? 'transparent' : (PRE_MADE_TEMPLATES.find(t => t.id === selectedTemplateId)?.baseBackgroundColor || '#111')
                  }}
                  onMouseMove={handlePreviewMouseMove}
                  onMouseLeave={resetPreviewRotation}
                >
                  {backgroundImage
                    ? <img src={backgroundImage} className="w-full h-full object-cover" alt="Card Background" />
                    : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <div className="border-[2px] w-[90%] h-[92%] rounded-xl" style={{ borderColor: `${event.accentColor}20` }} />
                      </div>
                    )
                  }
                  
                  {/* Dimmer Overlay for Live Preview */}
                  {event.bgOverlay > 0 && (
                    <div className="absolute inset-0 pointer-events-none transition-colors" style={{ backgroundColor: `rgba(0,0,0,${event.bgOverlay / 100})` }} />
                  )}

                  <div className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center" style={{ transform: `translateY(${event.vOffset/3}px)` }}>
                    <div className="font-black mb-6 leading-tight transition-all"
                         style={{ fontFamily: event.fontFamily, color: event.titleColor, fontSize: `${event.titleSize/2.5}px` }}>
                      {event.title}
                    </div>
                    <div className="text-[9px] uppercase font-black tracking-[0.5em] mb-4 opacity-60 italic"
                         style={{ fontFamily: event.bodyFontFamily, color: event.detailColor }}>
                      {t('steps.step2.subtitle')}
                    </div>
                    <div className="text-[11px] font-medium mb-6 max-w-[80%] leading-relaxed" 
                         style={{ fontFamily: event.bodyFontFamily, color: event.detailColor, opacity: 0.8 }}>
                      {event.description}
                    </div>
                    <div className="space-y-1.5 mt-auto">
                      <div className="font-black" style={{ fontFamily: event.fontFamily, color: event.titleColor, fontSize: `${(event.titleSize*0.8)/2.5}px` }}>
                        GUEST NAME
                      </div>
                      <div className="font-bold opacity-80" style={{ fontFamily: event.bodyFontFamily, color: event.detailColor, fontSize: `${event.bodySize/2}px` }}>
                        {event.date} • {event.time}
                      </div>
                    </div>
                    {eventCode && (
                      <div className="mt-8 pt-4 border-t border-white/10 w-full flex justify-between items-center opacity-40">
                        <span className="text-[8px] font-black tracking-widest uppercase tracking-[0.2em]">Verified Event</span>
                        <span className="text-[10px] font-bold text-amber-500">{eventCode}</span>
                      </div>
                    )}
                    {event.showQR && (
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center mt-8 shadow-xl"
                           style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}>
                        <QrCode className="w-7 h-7 text-white opacity-50" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-between items-center w-full max-w-[480px] pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <button onClick={() => setStep(2)} className="btn-secondary px-7 py-3.5 rounded-2xl font-bold flex items-center gap-2 text-sm">
                    <ChevronLeft className="w-4 h-4" /> {t('steps.step3.buttons.back')}
                  </button>
                  <button onClick={() => setStep(4)} className="btn-primary px-10 py-4 rounded-2xl font-black flex items-center gap-3">
                    {t('steps.step3.buttons.proceed')} <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===== STEP 4: GUEST LIST ===== */}
        {step === 4 && (
          <div className="animate-in space-y-12 max-w-7xl mx-auto">
            <div className="text-center space-y-4">
              <h2 className="text-6xl font-black font-serif tracking-tighter text-white">
                {t('steps.step4.title', { list: '' })} <span className="text-gradient-gold italic">{t('steps.step4.list_italic')}</span>
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.4)' }} className="text-xl font-medium">{t('steps.step4.subtitle')}</p>
            </div>

            <div className="grid lg:grid-cols-12 gap-10">
              {/* Guest list */}
              <div className="lg:col-span-7">
                <SectionCard className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-3xl font-black font-serif text-white">{t('steps.step4.title', { list: '' })}</h3>
                    <button onClick={addGuest} className="btn-primary w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl pulse-ring-amber">
                      <Plus className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="space-y-4 max-h-[440px] overflow-y-auto pr-4 custom-scrollbar">
                    {guests.map((guest, idx) => (
                      <div key={guest.id} className="flex gap-3 animate-in group">
                        <input
                          type="text"
                          value={guest.name}
                          onFocus={() => setPreviewGuestIndex(idx)}
                          onChange={e => updateGuestName(guest.id, e.target.value)}
                          placeholder={t('steps.step4.labels.guest_name')}
                          className={`input-dark flex-1 px-6 py-5 rounded-2xl text-lg font-black transition-all ${previewGuestIndex === idx ? 'border-amber-500/50 bg-white/[0.06]' : ''}`}
                        />
                        <button
                          onClick={() => removeGuest(guest.id)}
                          className="btn-danger w-14 rounded-2xl flex items-center justify-center"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </SectionCard>
              </div>

              {/* Mini preview + Generate */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div
                  className="card-frame aspect-[3/4] w-full"
                  style={{
                    border: '8px solid rgba(255,255,255,0.06)',
                    backgroundColor: backgroundImage ? 'transparent' : (PRE_MADE_TEMPLATES.find(t => t.id === selectedTemplateId)?.baseBackgroundColor || '#111')
                  }}
                >
                  {backgroundImage && <img src={backgroundImage} className="absolute inset-0 w-full h-full object-cover" alt="Card Background" />}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center" style={{ transform: `translateY(${event.vOffset/4}px)` }}>
                    <div className="font-black mb-6 leading-tight" style={{ fontFamily: event.fontFamily, color: event.titleColor, fontSize: `${event.titleSize/2.5}px` }}>
                      {event.title}
                    </div>
                    <div
                      className="font-black mb-4 pb-2 tracking-tight"
                      style={{ fontFamily: event.fontFamily, color: event.titleColor, borderBottom: `3px solid ${event.titleColor}20`, fontSize: `${(event.titleSize*0.9)/2.5}px` }}
                    >
                      {guests[previewGuestIndex]?.name || 'GUEST'}
                    </div>
                    <div className="text-[10px] mb-6 opacity-70 italic line-clamp-2" style={{ fontFamily: event.bodyFontFamily, color: event.detailColor }}>
                      {event.description}
                    </div>
                    <div className="text-lg font-bold mb-1 opacity-80" style={{ fontFamily: event.bodyFontFamily, color: event.detailColor }}>{event.date}</div>
                    <div className="text-base font-medium opacity-60 mb-4" style={{ fontFamily: event.bodyFontFamily, color: event.detailColor }}>{event.location}</div>
                    {eventCode && (
                      <div className="mt-auto pt-4 border-t border-white/10 w-full flex justify-between items-center opacity-40">
                        <span className="text-[8px] font-black tracking-widest uppercase">Event Verified</span>
                        <span className="text-[10px] font-bold text-amber-500">{eventCode}</span>
                      </div>
                    )}
                  </div>
                </div>

                {guests.filter(g => g.name.trim() !== '').length > 5 && !isPaid ? (
                  <button
                    onClick={() => setShowPaymentModal(true)}
                    className="btn-primary w-full py-6 rounded-[1.75rem] font-black text-xl flex flex-col items-center justify-center gap-1 shadow-2xl bg-gradient-to-br from-amber-400 to-orange-600 hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <Star className="w-8 h-8 fill-white shadow-xl" />
                      {t('steps.step4.buttons.unlock')}
                    </div>
                    <span className="text-xs opacity-80 font-bold uppercase tracking-widest">TSH 5,000 / {t('steps.step4.unlimited')}</span>
                  </button>
                ) : (
                  <button
                    onClick={handleGenerateCards}
                    className="btn-primary w-full py-6 rounded-[1.75rem] font-black text-xl flex items-center justify-center gap-4 shadow-2xl"
                  >
                    {loading ? <Loader2 className="w-8 h-8 animate-spin" /> : <Sparkles className="w-8 h-8" />}
                    {t('steps.step4.buttons.proceed')}
                  </button>
                )}

                <button onClick={() => setStep(3)} className="btn-secondary w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 text-sm">
                  <ChevronLeft className="w-4 h-4" /> {t('steps.step4.buttons.back')}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ===== STEP 5: REVEAL ===== */}
        {step === 5 && (
          <div className="animate-in space-y-14">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <h2 className="text-6xl md:text-7xl font-black font-serif tracking-tighter text-white">
                {t('steps.step5.title', { invitations: '' })} <span className="text-gradient-gold italic">{t('steps.step5.invitations_italic')}</span>
              </h2>
              <button onClick={downloadAll} className="btn-primary px-12 py-5 rounded-2xl font-black flex items-center gap-3 text-lg">
                <Download className="w-6 h-6" /> {t('steps.step5.buttons.download_all')}
              </button>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-24 gap-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full" style={{ border: '3px solid rgba(245,158,11,0.15)' }} />
                  <div className="absolute inset-0 w-20 h-20 rounded-full animate-spin" style={{ border: '3px solid transparent', borderTopColor: '#f59e0b' }} />
                </div>
                <p className="font-bold text-lg" style={{ color: 'rgba(255,255,255,0.5)' }}>{t('common.processing')}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {generatedCards.map((card) => (
                  <div key={card.id} className="group relative rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-700 hover:-translate-y-6"
                       style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
                    <div className="aspect-[3/4] overflow-hidden">
                      <img src={card.imageUrl} alt={card.name} className="w-full h-full object-cover transition-transform duration-[2.5s] group-hover:scale-110" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-10">
                      <div className="flex items-center justify-between text-white">
                        <h4 className="text-3xl font-black font-serif leading-none">{card.name}</h4>
                        <button
                          onClick={() => handleNativeShare(card)}
                          className="p-4 rounded-2xl transition-all"
                          style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}
                          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(245,158,11,0.3)')}
                          onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                        >
                          <Share2 className="w-6 h-6" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-center pt-12">
              <button
                onClick={() => { setStep(1); setGeneratedCards([]); }}
                className="btn-secondary px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-[11px]"
              >
                {t('steps.step5.buttons.start_over')}
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Auth Modal overlay for restricted actions */}
      <AuthModal 
        isOpen={showAuthModal} 
        initialMode={authModalMode}
        onClose={() => {
          setShowAuthModal(false);
          setPendingAction(null);
        }} 
        onSuccess={(loggedInUser) => {
          setUser(loggedInUser);
          setShowAuthModal(false);
          if (pendingAction) {
            pendingAction();
            setPendingAction(null);
          }
        }}
      />
      <PaymentModal 
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onSuccess={handlePaymentSuccess}
        amount={5000}
      />
    </div>
  );
};

export default App;
