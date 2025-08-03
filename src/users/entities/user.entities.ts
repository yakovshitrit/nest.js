import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum UserRole {
  COMMANDER = 'commander', 
  SOLDIER = 'soldier',     
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  password: string;

  @Column({
    type: 'enum',
    enum: UserRole,
  })
  role: UserRole;
}
