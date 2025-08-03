import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // שולף את הטוקן מה־Authorization header
      ignoreExpiration: false, // לא לאפשר טוקנים שפג תוקפם
      secretOrKey: 'SECRET_KEY', // חייב להתאים ל־JwtModule
    });
  }

  async validate(payload: any) {
    // הפונקציה הזו רצה אוטומטית אם הטוקן תקין
    // כאן מחליטים מה מחזירים – זה ייכנס ל־req.user
    return { userId: payload.sub, name: payload.name, role: payload.role };
  }
}
