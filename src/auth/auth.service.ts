import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { UserType } from '../types/user.type'
import  jwt from 'jsonwebtoken';
@Injectable()
export class AuthService {
  private staffData = JSON.parse(
    fs.readFileSync(path.join(__dirname, '../staffs.json'), 'utf-8'),
  )
  private readonly JWT_SECRET = process.env.JWT_SECRET || 'secret';

  async ValidateUser(email: string, password: string){
    const user = this.staffData.find((user: UserType)=> user.email === email)
    if (!user) throw new Error('User not found');
    if (user.password !== password) throw new Error('Invalid password');
    const { password: _ , ...result } = user;
    console.log('User validated successfully:', result);
    return result;
  }

  

  async generateToken(user: UserType){
    const payload = { email: user.email, role: user.role, sub: user.id };
    const token  = jwt.sign(payload, this.JWT_SECRET, { expiresIn:'1h' });
    return token;
  }

  async verifyToken(token: string){
    try {
      const decoded = jwt.verify(token, this.JWT_SECRET);
      return decoded;
    } catch (error) {
      throw new Error('Invalid token');
    }
  }
}
