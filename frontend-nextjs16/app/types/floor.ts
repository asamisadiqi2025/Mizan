export interface Floor {
  id: string;
  name: string;
  floorPosition: string | null;
  displayOrder: number;
  description: string | null;

  createdAt: string;
  updatedAt: string;
}