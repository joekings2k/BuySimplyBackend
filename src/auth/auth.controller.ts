import { Body, Controller, Post, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from '../common/guards/jwtAuth.gaurd';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login( @Body() body:{email: string, password: string} ) {
    const { email, password } = body;
    console.log('Login attempt for email:', email);
    const user = await this.authService.ValidateUser(email, password);
    const token = await this.authService.generateToken(user);
    console.log(token)
    return { token, user,message: 'Login successful' };
  }

  @UseGuards(JwtAuthGuard)
  @Post("logout")
  async logout(){
    return {message: 'Logout successful remove token from client'};// Stateless logout
  }

}
