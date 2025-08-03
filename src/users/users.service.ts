import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from './entities/user.entities'; 
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService, 
  ) {}

  async findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  async findByName(name: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { name } });
  }

 async create(createUserDto: CreateUserDto): Promise<{ token: string; user: Omit<User, 'password'> }> {
  const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

  const user = this.usersRepository.create({
    name: createUserDto.name,
    password: hashedPassword,
    role: createUserDto.role,
  });

  const saved = await this.usersRepository.save(user);

  const { password, ...userWithoutPassword } = saved;

  // יצירת טוקן עם שם, תפקיד ומזהה
  const token = this.jwtService.sign({
    id: saved.id,
    name: saved.name,
    role: saved.role,
  });

  return {
    token,
    user: userWithoutPassword,
  };
}

}
