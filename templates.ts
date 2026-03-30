import { Template } from './types';

// ─── BIRTHDAY PHOTO TEMPLATES (auto-generated) ──────────────────────────────
// To add a new birthday background:
//   1. Drop the file into /public/birthday/ named birthday_N.png
//   2. Increment BIRTHDAY_IMAGE_COUNT below — that's it!
const BIRTHDAY_IMAGE_COUNT = 6;

const BDAY_ACCENTS = [
    { accent: '#FFD700', detail: '#FFD700', bg: '#1a0a2e' },  // gold
    { accent: '#F472B6', detail: '#F9A8D4', bg: '#0d1b2a' },  // pink
    { accent: '#FB923C', detail: '#FED7AA', bg: '#1c0a00' },  // orange
    { accent: '#34D399', detail: '#A7F3D0', bg: '#0a1628' },  // teal
    { accent: '#A78BFA', detail: '#DDD6FE', bg: '#1a0a2e' },  // violet
    { accent: '#38BDF8', detail: '#BAE6FD', bg: '#071e35' },  // sky
    { accent: '#F87171', detail: '#FECACA', bg: '#200a0a' },  // red
    { accent: '#FBBF24', detail: '#FDE68A', bg: '#1a1200' },  // amber
];

const BIRTHDAY_PHOTO_TEMPLATES: Template[] = Array.from({ length: BIRTHDAY_IMAGE_COUNT }, (_, i) => {
    const n = i + 1;
    const palette = BDAY_ACCENTS[i % BDAY_ACCENTS.length];
    return {
        id: `bday-photo-${n}`,
        name: `Birthday Style ${n}`,
        category: 'Birthday' as const,
        prompt: `Custom birthday background ${n}.`,
        staticImageUrl: '',
        previewColor: `bg-[${palette.bg}]`,
        icon: 'Camera',
        pattern: 'image' as const,
        bgImageUrl: `/birthday/birthday_${n}.png`,
        baseBackgroundColor: palette.bg,
        baseAccentColor: palette.accent,
        defaultTitleColor: '#FFFFFF',
        defaultDetailColor: palette.detail,
        defaultVOffset: 0,
    };
});

export const TEMPLATES: Template[] = [
    // BIRTHDAY - 35+ Templates
    {
        id: "bday-sunny-calendar", name: "Sunny Calendar", category: "Birthday",
        prompt: "Programmatic: Warm cream paper with golden suns, handwritten calendar style, cheerful birthday aesthetic.",
        staticImageUrl: "", previewColor: "bg-[#FEF9EF]", icon: "Sun", pattern: "calendar-sunny",
        baseBackgroundColor: "#FEF9EF", baseAccentColor: "#F59E0B",
        defaultTitleColor: "#92400E", defaultDetailColor: "#78350F", defaultVOffset: 0
    },
    ...BIRTHDAY_PHOTO_TEMPLATES,
    {
        id: "bday-photo-elegant", name: "Elegant Balloons (Photo)", category: "Birthday",
        prompt: "Elegant birthday balloons and confetti background, dark theme, vertical portrait, photorealistic.", staticImageUrl: "",
        previewColor: "bg-[#1f1e24]", icon: "Camera", pattern: "image", bgImageUrl: "/birthday/bday_bg.png",
        baseBackgroundColor: "#1f1e24", baseAccentColor: "#D4AF37",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#CCCCCC", defaultVOffset: 0
    },
    {
        id: "bday-midnight-artistry", name: "Midnight Artistry", category: "Birthday",
        prompt: "Programmatic: Deep teal with black brush stroke and gold stars.", staticImageUrl: "",
        previewColor: "bg-[#003B46]", icon: "Moon", pattern: "stars",
        baseBackgroundColor: "#003B46", baseAccentColor: "#FACC15",
        defaultTitleColor: "#EAB308", defaultDetailColor: "#FACC15", defaultVOffset: 0
    },
    {
        id: "bday-neon-nights", name: "Neon Nights", category: "Birthday",
        prompt: "Programmatic: Dark purple background with bright cyan geometric shapes.", staticImageUrl: "",
        previewColor: "bg-[#2E0249]", icon: "Zap", pattern: "geometric",
        baseBackgroundColor: "#2E0249", baseAccentColor: "#00E5FF",
        defaultTitleColor: "#FF007F", defaultDetailColor: "#00E5FF", defaultVOffset: -20
    },
    {
        id: "bday-golden-confetti", name: "Golden Confetti", category: "Birthday",
        prompt: "Programmatic: White background with scattered gold confetti.", staticImageUrl: "",
        previewColor: "bg-[#FFFCE8]", icon: "Gift", pattern: "confetti",
        baseBackgroundColor: "#FFFCE8", baseAccentColor: "#D4AF37",
        defaultTitleColor: "#1A1A1A", defaultDetailColor: "#4A4A4A", defaultVOffset: 10
    },
    {
        id: "bday-cotton-candy", name: "Cotton Candy", category: "Birthday",
        prompt: "Programmatic: Soft pink and light blue gradient lines.", staticImageUrl: "",
        previewColor: "bg-[#FFD1DC]", icon: "Cloud", pattern: "gradient-lines",
        baseBackgroundColor: "#FFD1DC", baseAccentColor: "#AEC6CF",
        defaultTitleColor: "#C71585", defaultDetailColor: "#6050DC", defaultVOffset: 0
    },
    {
        id: "bday-ruby-glamour", name: "Ruby Glamour", category: "Birthday",
        prompt: "Programmatic: Deep red solid with light gold stars.", staticImageUrl: "",
        previewColor: "bg-[#7A0016]", icon: "Star", pattern: "stars",
        baseBackgroundColor: "#7A0016", baseAccentColor: "#F5D061",
        defaultTitleColor: "#FFEBB2", defaultDetailColor: "#FFFFFF", defaultVOffset: 0
    },
    {
        id: "bday-ocean-breeze", name: "Ocean Breeze", category: "Birthday",
        prompt: "Programmatic: Turquoise background with gentle white waves.", staticImageUrl: "",
        previewColor: "bg-[#48D1CC]", icon: "Waves", pattern: "waves",
        baseBackgroundColor: "#48D1CC", baseAccentColor: "#FFFFFF",
        defaultTitleColor: "#004B49", defaultDetailColor: "#006B68", defaultVOffset: 30
    },
    {
        id: "bday-monochrome-edge", name: "Monochrome Edge", category: "Birthday",
        prompt: "Programmatic: Black and white geometric sharp edges.", staticImageUrl: "",
        previewColor: "bg-[#1C1C1C]", icon: "Box", pattern: "geometric",
        baseBackgroundColor: "#1C1C1C", baseAccentColor: "#E0E0E0",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#B0B0B0", defaultVOffset: -10
    },
    {
        id: "bday-pastel-dream", name: "Pastel Dream", category: "Birthday",
        prompt: "Programmatic: Mint green with colorful pastel confetti.", staticImageUrl: "",
        previewColor: "bg-[#AAFFC3]", icon: "Wand2", pattern: "confetti",
        baseBackgroundColor: "#AAFFC3", baseAccentColor: "#FFB3BA",
        defaultTitleColor: "#2F4F4F", defaultDetailColor: "#556B2F", defaultVOffset: 15
    },
    {
        id: "bday-royal-purple", name: "Royal Purple", category: "Birthday",
        prompt: "Programmatic: Velvet purple solid with gold borders.", staticImageUrl: "",
        previewColor: "bg-[#4B0082]", icon: "Crown", pattern: "borders",
        baseBackgroundColor: "#4B0082", baseAccentColor: "#FFD700",
        defaultTitleColor: "#FFD700", defaultDetailColor: "#E6E6FA", defaultVOffset: 40
    },
    {
        id: "bday-sunset-vibe", name: "Sunset Vibe", category: "Birthday",
        prompt: "Programmatic: Orange and purple gradient lines.", staticImageUrl: "",
        previewColor: "bg-[#FF7E67]", icon: "Sun", pattern: "gradient-lines",
        baseBackgroundColor: "#FF7E67", baseAccentColor: "#7B1FA2",
        defaultTitleColor: "#4A0000", defaultDetailColor: "#311B92", defaultVOffset: 0
    },
    {
        id: "bday-emerald-city", name: "Emerald City", category: "Birthday",
        prompt: "Programmatic: Brilliant green with silver stars.", staticImageUrl: "",
        previewColor: "bg-[#097969]", icon: "Sparkles", pattern: "stars",
        baseBackgroundColor: "#097969", baseAccentColor: "#C0C0C0",
        defaultTitleColor: "#F0FFF0", defaultDetailColor: "#E0EEE0", defaultVOffset: 20
    },
    {
        id: "bday-sunny-celebration", name: "Sunny Celebration", category: "Birthday",
        prompt: "Programmatic: Bright yellow with soft orange waves.", staticImageUrl: "",
        previewColor: "bg-[#FFEA00]", icon: "SunDim", pattern: "waves",
        baseBackgroundColor: "#FFEA00", baseAccentColor: "#FF8C00",
        defaultTitleColor: "#B8860B", defaultDetailColor: "#D2691E", defaultVOffset: 0
    },
    {
        id: "bday-midnight-blue", name: "Midnight Blue", category: "Birthday",
        prompt: "Programmatic: Very dark blue with silver confetti.", staticImageUrl: "",
        previewColor: "bg-[#000033]", icon: "Moon", pattern: "confetti",
        baseBackgroundColor: "#000033", baseAccentColor: "#E0E0E0",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#B0C4DE", defaultVOffset: 10
    },
    {
        id: "bday-rose-geometric", name: "Rose Geometric", category: "Birthday",
        prompt: "Programmatic: Rose pink with dark red geometric shapes.", staticImageUrl: "",
        previewColor: "bg-[#FFC0CB]", icon: "Triangle", pattern: "geometric",
        baseBackgroundColor: "#FFC0CB", baseAccentColor: "#8B0000",
        defaultTitleColor: "#8B0000", defaultDetailColor: "#A52A2A", defaultVOffset: -5
    },
    {
        id: "bday-classic-cream", name: "Classic Cream", category: "Birthday",
        prompt: "Programmatic: Simple cream color with subtle brown borders.", staticImageUrl: "",
        previewColor: "bg-[#F5F5DC]", icon: "Square", pattern: "borders",
        baseBackgroundColor: "#F5F5DC", baseAccentColor: "#8B4513",
        defaultTitleColor: "#5C4033", defaultDetailColor: "#8B4513", defaultVOffset: 45
    },
    {
        id: "bday-vibrant-lime", name: "Vibrant Lime", category: "Birthday",
        prompt: "Programmatic: Lime green with cyan gradient lines.", staticImageUrl: "",
        previewColor: "bg-[#32CD32]", icon: "Activity", pattern: "gradient-lines",
        baseBackgroundColor: "#32CD32", baseAccentColor: "#00FFFF",
        defaultTitleColor: "#006400", defaultDetailColor: "#008B8B", defaultVOffset: 0
    },
    {
        id: "bday-stary-pink", name: "Starry Pink", category: "Birthday",
        prompt: "Programmatic: Light pink with white stars.", staticImageUrl: "",
        previewColor: "bg-[#FFB6C1]", icon: "Star", pattern: "stars",
        baseBackgroundColor: "#FFB6C1", baseAccentColor: "#FFFFFF",
        defaultTitleColor: "#FF1493", defaultDetailColor: "#DB7093", defaultVOffset: 5
    },
    {
        id: "bday-silver-waves", name: "Silver Waves", category: "Birthday",
        prompt: "Programmatic: Silver gray background with white waves.", staticImageUrl: "",
        previewColor: "bg-[#C0C0C0]", icon: "Waves", pattern: "waves",
        baseBackgroundColor: "#C0C0C0", baseAccentColor: "#F8F8FF",
        defaultTitleColor: "#2F4F4F", defaultDetailColor: "#696969", defaultVOffset: 25
    },
    {
        id: "bday-electric-indigo", name: "Electric Indigo", category: "Birthday",
        prompt: "Programmatic: Indigo background with pink confetti.", staticImageUrl: "",
        previewColor: "bg-[#4B0082]", icon: "Sparkles", pattern: "confetti",
        baseBackgroundColor: "#4B0082", baseAccentColor: "#FF00FF",
        defaultTitleColor: "#E6E6FA", defaultDetailColor: "#DDA0DD", defaultVOffset: 12
    },
    {
        id: "bday-golden-geometric", name: "Golden Geometric", category: "Birthday",
        prompt: "Programmatic: Solid gold with black geometric patterns.", staticImageUrl: "",
        previewColor: "bg-[#FFD700]", icon: "Hexagon", pattern: "geometric",
        baseBackgroundColor: "#FFD700", baseAccentColor: "#000000",
        defaultTitleColor: "#000000", defaultDetailColor: "#333333", defaultVOffset: -15
    },
    {
        id: "bday-cherry-borders", name: "Cherry Borders", category: "Birthday",
        prompt: "Programmatic: Cherry red with white borders.", staticImageUrl: "",
        previewColor: "bg-[#DE3163]", icon: "Square", pattern: "borders",
        baseBackgroundColor: "#DE3163", baseAccentColor: "#FFFFFF",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#FFC0CB", defaultVOffset: 50
    },
    {
        id: "bday-aurora-lines", name: "Aurora Lines", category: "Birthday",
        prompt: "Programmatic: Dark background with green to purple gradient lines.", staticImageUrl: "",
        previewColor: "bg-[#112211]", icon: "Zap", pattern: "gradient-lines",
        baseBackgroundColor: "#112211", baseAccentColor: "#00FF00",
        defaultTitleColor: "#CCFFCC", defaultDetailColor: "#E6E6FA", defaultVOffset: 0
    },
    {
        id: "bday-sapphire-stars", name: "Sapphire Stars", category: "Birthday",
        prompt: "Programmatic: Sapphire blue with gold stars.", staticImageUrl: "",
        previewColor: "bg-[#0F52BA]", icon: "Star", pattern: "stars",
        baseBackgroundColor: "#0F52BA", baseAccentColor: "#FFD700",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#FFD700", defaultVOffset: 10
    },
    {
        id: "bday-coral-waves", name: "Coral Waves", category: "Birthday",
        prompt: "Programmatic: Coral pink with peach waves.", staticImageUrl: "",
        previewColor: "bg-[#FF7F50]", icon: "Waves", pattern: "waves",
        baseBackgroundColor: "#FF7F50", baseAccentColor: "#FFDAB9",
        defaultTitleColor: "#8B0000", defaultDetailColor: "#A0522D", defaultVOffset: 30
    },
    {
        id: "bday-black-confetti", name: "Black Confetti", category: "Birthday",
        prompt: "Programmatic: Jet black with silver and gold confetti.", staticImageUrl: "",
        previewColor: "bg-[#000000]", icon: "Sparkles", pattern: "confetti",
        baseBackgroundColor: "#0A0A0A", baseAccentColor: "#C0C0C0",
        defaultTitleColor: "#FFD700", defaultDetailColor: "#E0E0E0", defaultVOffset: 15
    },
    {
        id: "bday-teal-geometric", name: "Teal Geometric", category: "Birthday",
        prompt: "Programmatic: Teal solid with navy geometric accents.", staticImageUrl: "",
        previewColor: "bg-[#008080]", icon: "Box", pattern: "geometric",
        baseBackgroundColor: "#008080", baseAccentColor: "#000080",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#E0FFFF", defaultVOffset: -5
    },
    {
        id: "bday-lavender-borders", name: "Lavender Borders", category: "Birthday",
        prompt: "Programmatic: Soft lavender with deep purple borders.", staticImageUrl: "",
        previewColor: "bg-[#E6E6FA]", icon: "Square", pattern: "borders",
        baseBackgroundColor: "#E6E6FA", baseAccentColor: "#4B0082",
        defaultTitleColor: "#4B0082", defaultDetailColor: "#800080", defaultVOffset: 45
    },
    {
        id: "bday-sunset-lines", name: "Sunset Lines", category: "Birthday",
        prompt: "Programmatic: Warm orange with red gradient lines.", staticImageUrl: "",
        previewColor: "bg-[#FFA500]", icon: "Sun", pattern: "gradient-lines",
        baseBackgroundColor: "#FFA500", baseAccentColor: "#FF0000",
        defaultTitleColor: "#8B0000", defaultDetailColor: "#B22222", defaultVOffset: 0
    },
    {
        id: "bday-platinum-stars", name: "Platinum Stars", category: "Birthday",
        prompt: "Programmatic: Platinum gray with white stars.", staticImageUrl: "",
        previewColor: "bg-[#E5E4E2]", icon: "Star", pattern: "stars",
        baseBackgroundColor: "#E5E4E2", baseAccentColor: "#FFFFFF",
        defaultTitleColor: "#2F4F4F", defaultDetailColor: "#696969", defaultVOffset: 0
    },
    {
        id: "bday-aqua-waves", name: "Aqua Waves", category: "Birthday",
        prompt: "Programmatic: Aqua blue with light blue waves.", staticImageUrl: "",
        previewColor: "bg-[#00FFFF]", icon: "Waves", pattern: "waves",
        baseBackgroundColor: "#00FFFF", baseAccentColor: "#ADD8E6",
        defaultTitleColor: "#00008B", defaultDetailColor: "#0000CD", defaultVOffset: 25
    },
    {
        id: "bday-magenta-confetti", name: "Magenta Confetti", category: "Birthday",
        prompt: "Programmatic: Bright magenta with yellow confetti.", staticImageUrl: "",
        previewColor: "bg-[#FF00FF]", icon: "Sparkles", pattern: "confetti",
        baseBackgroundColor: "#FF00FF", baseAccentColor: "#FFFF00",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#FFFFE0", defaultVOffset: 12
    },
    {
        id: "bday-slate-geometric", name: "Slate Geometric", category: "Birthday",
        prompt: "Programmatic: Slate gray with black geometric elements.", staticImageUrl: "",
        previewColor: "bg-[#708090]", icon: "Hexagon", pattern: "geometric",
        baseBackgroundColor: "#708090", baseAccentColor: "#000000",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#D3D3D3", defaultVOffset: -10
    },
    {
        id: "bday-mint-borders", name: "Mint Borders", category: "Birthday",
        prompt: "Programmatic: Mint green with dark green borders.", staticImageUrl: "",
        previewColor: "bg-[#98FF98]", icon: "Square", pattern: "borders",
        baseBackgroundColor: "#98FF98", baseAccentColor: "#006400",
        defaultTitleColor: "#004d00", defaultDetailColor: "#008000", defaultVOffset: 45
    },
    {
        id: "bday-crimson-lines", name: "Crimson Lines", category: "Birthday",
        prompt: "Programmatic: Crimson red with orange gradient lines.", staticImageUrl: "",
        previewColor: "bg-[#DC143C]", icon: "Activity", pattern: "gradient-lines",
        baseBackgroundColor: "#DC143C", baseAccentColor: "#FFA500",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#FFDAB9", defaultVOffset: 0
    },
    {
        id: "bday-navy-stars", name: "Navy Stars", category: "Birthday",
        prompt: "Programmatic: Navy blue with silver stars.", staticImageUrl: "",
        previewColor: "bg-[#000080]", icon: "Star", pattern: "stars",
        baseBackgroundColor: "#000080", baseAccentColor: "#C0C0C0",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#E6E6FA", defaultVOffset: 5
    },

    // WEDDING - 35 Templates
    {
        id: "wed-floral-elegance", name: "Floral Watercolor (Photo)", category: "Wedding",
        prompt: "Soft elegant watercolor floral wedding background with cream and blush roses, light theme.", staticImageUrl: "",
        previewColor: "bg-[#fdfaf5]", icon: "Camera", pattern: "image", bgImageUrl: "/wedding/wed_bg.png",
        baseBackgroundColor: "#fdfaf5", baseAccentColor: "#D4AF37",
        defaultTitleColor: "#4A0E18", defaultDetailColor: "#863644", defaultVOffset: 50
    },
    {
        id: "wed-minimalist-royal", name: "Minimalist Royal", category: "Wedding",
        prompt: "Programmatic: Cream background with elegant gold thin borders and serif accents.", staticImageUrl: "",
        previewColor: "bg-[#FDFCF0]", icon: "Flower2", pattern: "borders",
        baseBackgroundColor: "#FDFCF0", baseAccentColor: "#D4AF37",
        defaultTitleColor: "#1E293B", defaultDetailColor: "#64748B", defaultVOffset: 50
    },
    {
        id: "wed-ivory-lace", name: "Ivory Lace", category: "Wedding",
        prompt: "Programmatic: Ivory white with soft champagne waves.", staticImageUrl: "",
        previewColor: "bg-[#FFFFF0]", icon: "Heart", pattern: "waves",
        baseBackgroundColor: "#FFFFF0", baseAccentColor: "#F7E7CE",
        defaultTitleColor: "#5C4033", defaultDetailColor: "#8B7355", defaultVOffset: 30
    },
    {
        id: "wed-rose-gold", name: "Rose Gold Bliss", category: "Wedding",
        prompt: "Programmatic: Soft rose pink with metallic rose gold borders.", staticImageUrl: "",
        previewColor: "bg-[#F4C2C2]", icon: "Diamond", pattern: "borders",
        baseBackgroundColor: "#F4C2C2", baseAccentColor: "#B76E79",
        defaultTitleColor: "#4A0E18", defaultDetailColor: "#863644", defaultVOffset: 45
    },
    {
        id: "wed-sapphire-elegance", name: "Sapphire Elegance", category: "Wedding",
        prompt: "Programmatic: Deep sapphire blue with silver stars.", staticImageUrl: "",
        previewColor: "bg-[#002366]", icon: "Star", pattern: "stars",
        baseBackgroundColor: "#002366", baseAccentColor: "#C0C0C0",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#E0E0E0", defaultVOffset: 10
    },
    {
        id: "wed-pearl-geometric", name: "Pearl Geometric", category: "Wedding",
        prompt: "Programmatic: Pearl white with subtle grey geometric lines.", staticImageUrl: "",
        previewColor: "bg-[#EAE0C8]", icon: "Box", pattern: "geometric",
        baseBackgroundColor: "#FDFDFD", baseAccentColor: "#D3D3D3",
        defaultTitleColor: "#2F4F4F", defaultDetailColor: "#696969", defaultVOffset: -10
    },
    {
        id: "wed-champagne-toast", name: "Champagne Toast", category: "Wedding",
        prompt: "Programmatic: Champagne color with gold confetti.", staticImageUrl: "",
        previewColor: "bg-[#F7E7CE]", icon: "Briefcase", pattern: "confetti",
        baseBackgroundColor: "#F7E7CE", baseAccentColor: "#FFD700",
        defaultTitleColor: "#5C4033", defaultDetailColor: "#8B4513", defaultVOffset: 15
    },
    {
        id: "wed-blush-gradient", name: "Blush Gradient", category: "Wedding",
        prompt: "Programmatic: Pale blush pink with soft white gradient lines.", staticImageUrl: "",
        previewColor: "bg-[#FFE4E1]", icon: "Zap", pattern: "gradient-lines",
        baseBackgroundColor: "#FFE4E1", baseAccentColor: "#FFFFFF",
        defaultTitleColor: "#8B3A3A", defaultDetailColor: "#CD5C5C", defaultVOffset: 0
    },
    {
        id: "wed-emerald-green", name: "Emerald Serenity", category: "Wedding",
        prompt: "Programmatic: Forest emerald green with gold borders.", staticImageUrl: "",
        previewColor: "bg-[#043927]", icon: "Square", pattern: "borders",
        baseBackgroundColor: "#043927", baseAccentColor: "#D4AF37",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#E8F5E9", defaultVOffset: 55
    },
    {
        id: "wed-silver-lining", name: "Silver Lining", category: "Wedding",
        prompt: "Programmatic: Light silver with white waves.", staticImageUrl: "",
        previewColor: "bg-[#E0E0E0]", icon: "Waves", pattern: "waves",
        baseBackgroundColor: "#E0E0E0", baseAccentColor: "#FFFFFF",
        defaultTitleColor: "#1A1A1A", defaultDetailColor: "#4A4A4A", defaultVOffset: 25
    },
    {
        id: "wed-navy-gold", name: "Navy & Gold", category: "Wedding",
        prompt: "Programmatic: Navy blue solid with scattered gold confetti.", staticImageUrl: "",
        previewColor: "bg-[#000040]", icon: "Sparkles", pattern: "confetti",
        baseBackgroundColor: "#000040", baseAccentColor: "#FFC000",
        defaultTitleColor: "#FFDF00", defaultDetailColor: "#F0E68C", defaultVOffset: 10
    },
    {
        id: "wed-peach-blossom", name: "Peach Blossom", category: "Wedding",
        prompt: "Programmatic: Soft peach with coral geometric shapes.", staticImageUrl: "",
        previewColor: "bg-[#FFDAB9]", icon: "Triangle", pattern: "geometric",
        baseBackgroundColor: "#FFDAB9", baseAccentColor: "#FF7F50",
        defaultTitleColor: "#8B4513", defaultDetailColor: "#A0522D", defaultVOffset: -5
    },
    {
        id: "wed-lilac-dreams", name: "Lilac Dreams", category: "Wedding",
        prompt: "Programmatic: Pale lilac with deep purple gradient lines.", staticImageUrl: "",
        previewColor: "bg-[#C8A2C8]", icon: "Activity", pattern: "gradient-lines",
        baseBackgroundColor: "#C8A2C8", baseAccentColor: "#800080",
        defaultTitleColor: "#4B0082", defaultDetailColor: "#483D8B", defaultVOffset: 0
    },
    {
        id: "wed-crystal-starlight", name: "Crystal Starlight", category: "Wedding",
        prompt: "Programmatic: Icy blue with silver stars.", staticImageUrl: "",
        previewColor: "bg-[#A7D8DE]", icon: "Star", pattern: "stars",
        baseBackgroundColor: "#A7D8DE", baseAccentColor: "#F5F5F5",
        defaultTitleColor: "#003366", defaultDetailColor: "#004C99", defaultVOffset: 10
    },
    {
        id: "wed-classic-black", name: "Classic Black Tie", category: "Wedding",
        prompt: "Programmatic: Matte black with stark white borders.", staticImageUrl: "",
        previewColor: "bg-[#111111]", icon: "Square", pattern: "borders",
        baseBackgroundColor: "#111111", baseAccentColor: "#FFFFFF",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#CCCCCC", defaultVOffset: 50
    },
    {
        id: "wed-dusty-blue", name: "Dusty Blue", category: "Wedding",
        prompt: "Programmatic: Dusty slate blue with cream waves.", staticImageUrl: "",
        previewColor: "bg-[#7A98AB]", icon: "Waves", pattern: "waves",
        baseBackgroundColor: "#7A98AB", baseAccentColor: "#FFFDD0",
        defaultTitleColor: "#2F4F4F", defaultDetailColor: "#F0FFFF", defaultVOffset: 25
    },
    {
        id: "wed-golden-hour", name: "Golden Hour", category: "Wedding",
        prompt: "Programmatic: Bright gold solid with white confetti.", staticImageUrl: "",
        previewColor: "bg-[#FFD700]", icon: "Sparkles", pattern: "confetti",
        baseBackgroundColor: "#FFD700", baseAccentColor: "#FFFFFF",
        defaultTitleColor: "#000000", defaultDetailColor: "#333333", defaultVOffset: 12
    },
    {
        id: "wed-terracotta-warmth", name: "Terracotta Warmth", category: "Wedding",
        prompt: "Programmatic: Warm terracotta with light pink geometric patterns.", staticImageUrl: "",
        previewColor: "bg-[#E2725B]", icon: "Hexagon", pattern: "geometric",
        baseBackgroundColor: "#E2725B", baseAccentColor: "#FFB6C1",
        defaultTitleColor: "#5C4033", defaultDetailColor: "#FFE4E1", defaultVOffset: -10
    },
    {
        id: "wed-sage-green", name: "Sage Serenity", category: "Wedding",
        prompt: "Programmatic: Sage green with olive gradient lines.", staticImageUrl: "",
        previewColor: "bg-[#9DC183]", icon: "Zap", pattern: "gradient-lines",
        baseBackgroundColor: "#9DC183", baseAccentColor: "#808000",
        defaultTitleColor: "#355E3B", defaultDetailColor: "#556B2F", defaultVOffset: 0
    },
    {
        id: "wed-burgundy-romance", name: "Burgundy Romance", category: "Wedding",
        prompt: "Programmatic: Deep burgundy red with gold stars.", staticImageUrl: "",
        previewColor: "bg-[#800020]", icon: "Star", pattern: "stars",
        baseBackgroundColor: "#800020", baseAccentColor: "#FFD700",
        defaultTitleColor: "#FFDAB9", defaultDetailColor: "#FFE4B5", defaultVOffset: 5
    },
    {
        id: "wed-white-marble", name: "White Marble", category: "Wedding",
        prompt: "Programmatic: Pure white with pale grey borders.", staticImageUrl: "",
        previewColor: "bg-[#FFFFFF]", icon: "Square", pattern: "borders",
        baseBackgroundColor: "#FFFFFF", baseAccentColor: "#D3D3D3",
        defaultTitleColor: "#333333", defaultDetailColor: "#666666", defaultVOffset: 45
    },
    {
        id: "wed-orchid-whisper", name: "Orchid Whisper", category: "Wedding",
        prompt: "Programmatic: Light orchid purple with white waves.", staticImageUrl: "",
        previewColor: "bg-[#DA70D6]", icon: "Waves", pattern: "waves",
        baseBackgroundColor: "#DA70D6", baseAccentColor: "#FFFFFF",
        defaultTitleColor: "#4B0082", defaultDetailColor: "#8A2BE2", defaultVOffset: 30
    },
    {
        id: "wed-midnight-gold", name: "Midnight Gold", category: "Wedding",
        prompt: "Programmatic: Dark night blue with gold confetti.", staticImageUrl: "",
        previewColor: "bg-[#001F3F]", icon: "Sparkles", pattern: "confetti",
        baseBackgroundColor: "#001F3F", baseAccentColor: "#FFD700",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#FFD700", defaultVOffset: 15
    },
    {
        id: "wed-taupe-chic", name: "Taupe Chic", category: "Wedding",
        prompt: "Programmatic: Warm taupe grey with black geometric accents.", staticImageUrl: "",
        previewColor: "bg-[#483C32]", icon: "Box", pattern: "geometric",
        baseBackgroundColor: "#483C32", baseAccentColor: "#000000",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#D3D3D3", defaultVOffset: -5
    },
    {
        id: "wed-copper-glow", name: "Copper Glow", category: "Wedding",
        prompt: "Programmatic: Copper orange with dark brown gradient lines.", staticImageUrl: "",
        previewColor: "bg-[#B87333]", icon: "Activity", pattern: "gradient-lines",
        baseBackgroundColor: "#B87333", baseAccentColor: "#5C4033",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#FFDAB9", defaultVOffset: 0
    },
    {
        id: "wed-sky-blue", name: "Sky Blue Promise", category: "Wedding",
        prompt: "Programmatic: Light sky blue with silver stars.", staticImageUrl: "",
        previewColor: "bg-[#87CEEB]", icon: "Star", pattern: "stars",
        baseBackgroundColor: "#87CEEB", baseAccentColor: "#C0C0C0",
        defaultTitleColor: "#00008B", defaultDetailColor: "#0000CD", defaultVOffset: 10
    },
    {
        id: "wed-vintage-lace", name: "Vintage Lace", category: "Wedding",
        prompt: "Programmatic: Vintage cream with soft brown borders.", staticImageUrl: "",
        previewColor: "bg-[#FFFDD0]", icon: "Square", pattern: "borders",
        baseBackgroundColor: "#FFFDD0", baseAccentColor: "#D2B48C",
        defaultTitleColor: "#5C4033", defaultDetailColor: "#8B4513", defaultVOffset: 50
    },
    {
        id: "wed-plum-velvet", name: "Plum Velvet", category: "Wedding",
        prompt: "Programmatic: Rich plum purple with soft pink waves.", staticImageUrl: "",
        previewColor: "bg-[#8E4585]", icon: "Waves", pattern: "waves",
        baseBackgroundColor: "#8E4585", baseAccentColor: "#FFC0CB",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#FFE4E1", defaultVOffset: 25
    },
    {
        id: "wed-icy-silver", name: "Icy Silver", category: "Wedding",
        prompt: "Programmatic: Very pale silver with white confetti.", staticImageUrl: "",
        previewColor: "bg-[#F0F8FF]", icon: "Sparkles", pattern: "confetti",
        baseBackgroundColor: "#F0F8FF", baseAccentColor: "#FFFFFF",
        defaultTitleColor: "#2F4F4F", defaultDetailColor: "#708090", defaultVOffset: 12
    },
    {
        id: "wed-mustard-seed", name: "Mustard Seed", category: "Wedding",
        prompt: "Programmatic: Mustard yellow with dark grey geometric lines.", staticImageUrl: "",
        previewColor: "bg-[#FFDB58]", icon: "Triangle", pattern: "geometric",
        baseBackgroundColor: "#FFDB58", baseAccentColor: "#696969",
        defaultTitleColor: "#333333", defaultDetailColor: "#4F4F4F", defaultVOffset: -10
    },
    {
        id: "wed-mint-frost", name: "Mint Frost", category: "Wedding",
        prompt: "Programmatic: Pale mint green with silver gradient lines.", staticImageUrl: "",
        previewColor: "bg-[#F5FFFA]", icon: "Zap", pattern: "gradient-lines",
        baseBackgroundColor: "#F5FFFA", baseAccentColor: "#C0C0C0",
        defaultTitleColor: "#2E8B57", defaultDetailColor: "#3CB371", defaultVOffset: 0
    },
    {
        id: "wed-deep-teal", name: "Deep Teal Elegance", category: "Wedding",
        prompt: "Programmatic: Dark teal green with gold stars.", staticImageUrl: "",
        previewColor: "bg-[#004B49]", icon: "Star", pattern: "stars",
        baseBackgroundColor: "#004B49", baseAccentColor: "#FFD700",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#FAFAD2", defaultVOffset: 5
    },
    {
        id: "wed-salmon-blush", name: "Salmon Blush", category: "Wedding",
        prompt: "Programmatic: Salmon pink with soft white borders.", staticImageUrl: "",
        previewColor: "bg-[#FA8072]", icon: "Square", pattern: "borders",
        baseBackgroundColor: "#FA8072", baseAccentColor: "#FFFFFF",
        defaultTitleColor: "#8B0000", defaultDetailColor: "#A52A2A", defaultVOffset: 45
    },
    {
        id: "wed-cobalt-dreams", name: "Cobalt Dreams", category: "Wedding",
        prompt: "Programmatic: Vivid cobalt blue with silver waves.", staticImageUrl: "",
        previewColor: "bg-[#0047AB]", icon: "Waves", pattern: "waves",
        baseBackgroundColor: "#0047AB", baseAccentColor: "#C0C0C0",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#F0F8FF", defaultVOffset: 30
    },
    {
        id: "wed-golden-autumn", name: "Golden Autumn", category: "Wedding",
        prompt: "Programmatic: Autumn gold with bronze confetti.", staticImageUrl: "",
        previewColor: "bg-[#DAA520]", icon: "Sparkles", pattern: "confetti",
        baseBackgroundColor: "#DAA520", baseAccentColor: "#CD7F32",
        defaultTitleColor: "#4B0082", defaultDetailColor: "#800080", defaultVOffset: 15
    },
    {
        id: "wed-slate-modern", name: "Slate Modern", category: "Wedding",
        prompt: "Programmatic: Light slate grey with bold black geometric borders.", staticImageUrl: "",
        previewColor: "bg-[#778899]", icon: "Hexagon", pattern: "geometric",
        baseBackgroundColor: "#778899", baseAccentColor: "#000000",
        defaultTitleColor: "#000000", defaultDetailColor: "#2F4F4F", defaultVOffset: -5
    },


    // CORPORATE - 20 Templates (rounding out to > 90 total)
    {
        id: "corp-abstract-geo", name: "Abstract Geo (Photo)", category: "Corporate",
        prompt: "Modern corporate abstract geometric background, dark blue and gold, sleek.", staticImageUrl: "",
        previewColor: "bg-[#0b1221]", icon: "Camera", pattern: "image", bgImageUrl: "/corporate/corp_bg.png",
        baseBackgroundColor: "#0b1221", baseAccentColor: "#D4AF37",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#D4AF37", defaultVOffset: 0
    },
    {
        id: "corp-oceanic-modern", name: "Oceanic Modern", category: "Corporate",
        prompt: "Programmatic: Deep sea gradient with geometric abstract light lines.", staticImageUrl: "",
        previewColor: "bg-[#0F172A]", icon: "Briefcase", pattern: "gradient-lines",
        baseBackgroundColor: "#0F172A", baseAccentColor: "#38BDF8",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#94A3B8", defaultVOffset: 0
    },
    {
        id: "corp-executive-grey", name: "Executive Grey", category: "Corporate",
        prompt: "Programmatic: Professional charcoal grey with silver borders.", staticImageUrl: "",
        previewColor: "bg-[#333333]", icon: "Square", pattern: "borders",
        baseBackgroundColor: "#333333", baseAccentColor: "#C0C0C0",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#D3D3D3", defaultVOffset: 40
    },
    {
        id: "corp-tech-blue", name: "Tech Blue", category: "Corporate",
        prompt: "Programmatic: Bright tech blue with subtle white geometric grid.", staticImageUrl: "",
        previewColor: "bg-[#0057B7]", icon: "Box", pattern: "geometric",
        baseBackgroundColor: "#0057B7", baseAccentColor: "#FFFFFF",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#E0E0E0", defaultVOffset: -10
    },
    {
        id: "corp-innovator-green", name: "Innovator Green", category: "Corporate",
        prompt: "Programmatic: Dark forest green with lime green gradient lines.", staticImageUrl: "",
        previewColor: "bg-[#1E4D2B]", icon: "Zap", pattern: "gradient-lines",
        baseBackgroundColor: "#1E4D2B", baseAccentColor: "#32CD32",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#98FB98", defaultVOffset: 0
    },
    {
        id: "corp-summit-white", name: "Summit White", category: "Corporate",
        prompt: "Programmatic: Clean white with professional navy blue borders.", staticImageUrl: "",
        previewColor: "bg-[#F8F9FA]", icon: "Square", pattern: "borders",
        baseBackgroundColor: "#F8F9FA", baseAccentColor: "#000080",
        defaultTitleColor: "#000080", defaultDetailColor: "#333333", defaultVOffset: 50
    },
    {
        id: "corp-future-purple", name: "Future Purple", category: "Corporate",
        prompt: "Programmatic: Dark purple with bright magenta geometric shapes.", staticImageUrl: "",
        previewColor: "bg-[#281E5D]", icon: "Triangle", pattern: "geometric",
        baseBackgroundColor: "#281E5D", baseAccentColor: "#FF00FF",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#E6E6FA", defaultVOffset: -5
    },
    {
        id: "corp-golden-standard", name: "Golden Standard", category: "Corporate",
        prompt: "Programmatic: Solid black with elegant gold waves.", staticImageUrl: "",
        previewColor: "bg-[#000000]", icon: "Waves", pattern: "waves",
        baseBackgroundColor: "#0A0A0A", baseAccentColor: "#D4AF37",
        defaultTitleColor: "#D4AF37", defaultDetailColor: "#C0C0C0", defaultVOffset: 20
    },
    {
        id: "corp-steel-city", name: "Steel City", category: "Corporate",
        prompt: "Programmatic: Steel blue background with white confetti.", staticImageUrl: "",
        previewColor: "bg-[#4682B4]", icon: "Sparkles", pattern: "confetti",
        baseBackgroundColor: "#4682B4", baseAccentColor: "#FFFFFF",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#E0FFFF", defaultVOffset: 15
    },
    {
        id: "corp-crimson-biz", name: "Crimson Business", category: "Corporate",
        prompt: "Programmatic: Dark crimson with sleek silver borders.", staticImageUrl: "",
        previewColor: "bg-[#8B0000]", icon: "Square", pattern: "borders",
        baseBackgroundColor: "#8B0000", baseAccentColor: "#C0C0C0",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#FFC0CB", defaultVOffset: 45
    },
    {
        id: "corp-cyan-network", name: "Cyan Network", category: "Corporate",
        prompt: "Programmatic: Deep navy with bright cyan gradient lines.", staticImageUrl: "",
        previewColor: "bg-[#00008B]", icon: "Activity", pattern: "gradient-lines",
        baseBackgroundColor: "#00008B", baseAccentColor: "#00FFFF",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#E0FFFF", defaultVOffset: 0
    },
    {
        id: "corp-amber-alert", name: "Amber Strategy", category: "Corporate",
        prompt: "Programmatic: Dark grey with amber geometric designs.", staticImageUrl: "",
        previewColor: "bg-[#2F4F4F]", icon: "Hexagon", pattern: "geometric",
        baseBackgroundColor: "#2F4F4F", baseAccentColor: "#FFBF00",
        defaultTitleColor: "#FFBF00", defaultDetailColor: "#FFFFFF", defaultVOffset: -10
    },
    {
        id: "corp-ivory-tower", name: "Ivory Tower", category: "Corporate",
        prompt: "Programmatic: Ivory background with professional blue waves.", staticImageUrl: "",
        previewColor: "bg-[#FFFFF0]", icon: "Waves", pattern: "waves",
        baseBackgroundColor: "#FFFFF0", baseAccentColor: "#0000CD",
        defaultTitleColor: "#000080", defaultDetailColor: "#333333", defaultVOffset: 25
    },
    {
        id: "corp-ruby-gala", name: "Ruby Gala", category: "Corporate",
        prompt: "Programmatic: Rich ruby red with gold confetti.", staticImageUrl: "",
        previewColor: "bg-[#E0115F]", icon: "Sparkles", pattern: "confetti",
        baseBackgroundColor: "#E0115F", baseAccentColor: "#FFD700",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#FFDAB9", defaultVOffset: 12
    },
    {
        id: "corp-slate-professional", name: "Slate Professional", category: "Corporate",
        prompt: "Programmatic: Slate grey with thin white borders.", staticImageUrl: "",
        previewColor: "bg-[#708090]", icon: "Square", pattern: "borders",
        baseBackgroundColor: "#708090", baseAccentColor: "#FFFFFF",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#D3D3D3", defaultVOffset: 50
    },
    {
        id: "corp-azure-data", name: "Azure Data", category: "Corporate",
        prompt: "Programmatic: Azure blue with dark blue gradient lines.", staticImageUrl: "",
        previewColor: "bg-[#007FFF]", icon: "Zap", pattern: "gradient-lines",
        baseBackgroundColor: "#007FFF", baseAccentColor: "#00008B",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#E6E6FA", defaultVOffset: 0
    },
    {
        id: "corp-olive-branch", name: "Olive Branch", category: "Corporate",
        prompt: "Programmatic: Olive green with dark grey geometric patterns.", staticImageUrl: "",
        previewColor: "bg-[#808000]", icon: "Box", pattern: "geometric",
        baseBackgroundColor: "#808000", baseAccentColor: "#2F4F4F",
        defaultTitleColor: "#FFFFFF", defaultDetailColor: "#F5F5DC", defaultVOffset: -5
    },
    {
        id: "corp-magenta-impact", name: "Magenta Impact", category: "Corporate",
        prompt: "Programmatic: Dark background with bright magenta waves.", staticImageUrl: "",
        previewColor: "bg-[#1A1A1A]", icon: "Waves", pattern: "waves",
        baseBackgroundColor: "#1A1A1A", baseAccentColor: "#FF00FF",
        defaultTitleColor: "#FF00FF", defaultDetailColor: "#FFFFFF", defaultVOffset: 30
    },
    {
        id: "corp-gold-standard-2", name: "Gold Standard II", category: "Corporate",
        prompt: "Programmatic: Solid gold with black borders.", staticImageUrl: "",
        previewColor: "bg-[#CFB53B]", icon: "Square", pattern: "borders",
        baseBackgroundColor: "#CFB53B", baseAccentColor: "#000000",
        defaultTitleColor: "#000000", defaultDetailColor: "#333333", defaultVOffset: 45
    },
    {
        id: "corp-neon-metrics", name: "Neon Metrics", category: "Corporate",
        prompt: "Programmatic: Black with neon green gradient lines.", staticImageUrl: "",
        previewColor: "bg-[#050505]", icon: "Activity", pattern: "gradient-lines",
        baseBackgroundColor: "#050505", baseAccentColor: "#39FF14",
        defaultTitleColor: "#39FF14", defaultDetailColor: "#FFFFFF", defaultVOffset: 0
    },
    {
        id: "corp-ice-corporate", name: "Ice Corporate", category: "Corporate",
        prompt: "Programmatic: Ice blue with silver geometric accents.", staticImageUrl: "",
        previewColor: "bg-[#ADD8E6]", icon: "Hexagon", pattern: "geometric",
        baseBackgroundColor: "#ADD8E6", baseAccentColor: "#C0C0C0",
        defaultTitleColor: "#000080", defaultDetailColor: "#4169E1", defaultVOffset: -10
    }
];
