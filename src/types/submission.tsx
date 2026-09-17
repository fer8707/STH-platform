export interface Submission {
    id: string;
    authorName: string;
    title: string;
    status: 'pending' | 'under_review' | 'accepted' | 'rejected' | 'corrections_required';
    submittedAt: Date;
    fileUrl: string;
  }