
export interface Proposal {
  id?: number;
  title: string;
  description: string;
  amount: number;
  studentId: number;
  clientId: number;
  jobId?: number;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED';
}
