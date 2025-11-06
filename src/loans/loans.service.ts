import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { Loan } from '../types/loan.type';
import { UserRoleEnum } from '../types/user.type';
@Injectable()
export class LoansService {
  private loans = [];
  private loanData = JSON.parse(
    fs.readFileSync(path.join(__dirname, '../loans.json'), 'utf-8'),
  );

  getAllLoans() {
    if (this.loans.length === 0) {
      this.loans = this.loanData;
    }
    return this.loans;
  }

  async getLoansByStatus(status: string) {
    const validStatuses = ['pending', 'active'];
    if (!validStatuses.includes(status)) {
      throw new BadRequestException(
        `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
      );
    }

    return this.loans.filter((loan) => loan.status === status);
  }

  findByUser(email: string): Loan[] {
    return this.loans.filter((loan) => loan.applicant.email === email);
  }

  findExpired(): Loan[] {
    const now = new Date();
    return this.loans.filter((loan) => new Date(loan.maturityDate) < now);
  }

  deleteLoan(id: string, role: string): string {
    if (role !== 'superadmin') {
      throw new ForbiddenException('Only superadmin can delete loans');
    }

    const index = this.loans.findIndex((loan) => loan.id === id);
    if (index === -1) throw new NotFoundException('Loan not found');

    this.loans.splice(index, 1);
    return 'Loan deleted successfully';
  }
}
