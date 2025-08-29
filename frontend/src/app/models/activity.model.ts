export interface Activity {
  id?: number;
  title: string;
  description: string;
  date: Date | string;
  image?: Uint8Array | string;
  topics?: string[];
}