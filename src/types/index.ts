export type LoanType = 'loan_against_car' | 'refinance' | 'used_car_loan';

export interface LeadFormData {
  fullName: string;
  phone: string;
  city: string;
  carModel: string;
  carYear: string;
  loanType: LoanType;
  currentLoanStatus: 'none' | 'active';
  currentBank?: string;
  monthlyEMI?: string;
  loanTenure?: string;
  hasBouncedEMI?: boolean;
  employmentType: 'business' | 'job';
  hasITR?: boolean;
}

export interface ServiceDetail {
  id: LoanType;
  title: string;
  titleGu: string;
  description: string;
  descriptionGu: string;
  benefits: string[];
}
