export interface Loan {
  id: string;
  amount: string;
  maturityDate: string;
  status: LoanStatusType;
  applicant: LoanApplicant;
  createdAt: string;
}

export interface LoanApplicant {
  name: string;
  email: string;
  telephone: string;
  totalLoan: string;
}
type LoanStatusType =
  | LoanStatus.ACTIVE
  | LoanStatus.PENDING
  | LoanStatus.CLOSED;
const enum LoanStatus {
  ACTIVE = 'active',
  PENDING = 'pending',
  CLOSED = 'closed',
}
export function sanitizeLoanResponse(loans: Loan[]): Loan[] {
  return loans.map((loan) => ({
    ...loan,
    applicant: {
      ...loan.applicant,
      totalLoan: undefined, // remove totalLoan field
    },
  }));
}