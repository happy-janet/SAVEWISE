import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';

type User = {
  id: string;
  name?: string;
  organization?: string;
  email: string;
  passwordHash: string;
};

@Injectable()
export class AuthService {
  private users = new Map<string, User>();

  constructor(private jwtService: JwtService) {}

  async register(payload: { name?: string; organization?: string; email: string; password: string }) {
    const { email, password, name, organization } = payload;
    const key = email.toLowerCase();
    if (this.users.has(key)) {
      throw new BadRequestException('Email already registered');
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    const user: User = {
      id: (Math.random() * 1e9).toFixed(0),
      name,
      organization,
      email: key,
      passwordHash,
    };

    this.users.set(key, user);

    const token = this.createToken(user);
    return { user: { id: user.id, name: user.name, email: user.email, organization: user.organization }, token };
  }

  async validateUser(email: string, password: string) {
    const user = this.users.get(email.toLowerCase());
    if (!user) return null;
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return null;
    return { id: user.id, email: user.email, name: user.name, organization: user.organization };
  }

  async login(payload: { email: string; password: string }) {
    const user = await this.validateUser(payload.email, payload.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const token = this.createToken(user as any);
    return { user, token };
  }

  private createToken(user: { id: string; email: string }) {
    const jwt = this.jwtService.sign({ sub: user.id, email: user.email });
    return jwt;
  }
}
