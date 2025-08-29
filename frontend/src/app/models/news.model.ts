export interface News {
    id?: number;
    title: string;
    description: string;
    category: string;
    date: Date | string;
    createdAt?: Date;
    updatedAt?: Date;
    imageData?: string;
}
