export default interface Categoria {
  id: number;
  name: string;
  description: string;
  requiresPrescription: boolean;
  active: boolean;
  unit: number;
}