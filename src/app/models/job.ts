export interface Job {
  id?: number;
  title: string;
  description: string;
  category: string;
  budget: number;
  location: string;
  deadline: string;
  clientId: number;
  status: 'OPEN' | 'CLOSED';
}