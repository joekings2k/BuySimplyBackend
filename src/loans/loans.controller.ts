import { Controller, Delete, Get, Param, Query, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwtAuth.gaurd';
import { LoansService } from './loans.service';
import { RolesGuard } from '../common/guards/roles.gaurd';
import { Roles } from '../common/decorators/roles.decorators';
import { UserRoleEnum } from '../types/user.type';
import { sanitizeLoanResponse } from '../types/loan.type';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('loans')
export class LoansController {
  constructor(private loanService: LoansService) {}

  @Get()
  @Roles(UserRoleEnum.STAFF)
  async getLoans( @Req() req, @Query('status') status?: string ) {
    const user = req.user;
    const loans = status
      ? await this.loanService.getLoansByStatus(status)
      : await this.loanService.getAllLoans();

  
    if (user.role === UserRoleEnum.STAFF) {
      return sanitizeLoanResponse(loans);
    }

    return loans;
  }

  @Get(':userEmail/get')
  getUserLoans(@Param('userEmail') email: string, @Req() req) {
    const role = req.user.role;
    const loans = this.loanService.findByUser(email);
    if (role == UserRoleEnum.STAFF) {
      return sanitizeLoanResponse(loans);
    }
    return { loans };
  }

  @Get('expired')
  async getExpiredLoans(@Req() req) {
    const role = req.user.role;
    const loans = this.loanService.findExpired();
    if (role == UserRoleEnum.STAFF) {
      return sanitizeLoanResponse(loans);
    }
    return { message: 'List of expired loans', loans };
  }

  @Delete(':loanId/delete')
  @Roles(UserRoleEnum.SUPERADMIN)
  deleteLoan(@Param('loanId') id: string, @Req() req) {
    const role = req.user.role;

    return this.loanService.deleteLoan(id, role);
  }
}
