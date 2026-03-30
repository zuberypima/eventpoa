export interface TemplateField {
    id: string;
    label: string;
    type: 'text' | 'image';
    x: number;
    y: number;
    fontSize: number;
    fontFamily: string;
    color: string;
    align: 'left' | 'center' | 'right';
    isEditable: boolean;
    defaultValue?: string;
    width?: number; // Used for text wrapping or image constraints
    height?: number; // Used for image constraints
}

export interface SavedTemplate {
    id?: string;
    name: string;
    category: string;
    backgroundUrl: string; // The Canva exported image URL
    thumbnailUrl?: string; // Optional thumbnail
    fields: TemplateField[]; // The mapping of coordinates for the user form
    createdAt?: number;
    createdBy?: string;
    isPublished: boolean;
}
