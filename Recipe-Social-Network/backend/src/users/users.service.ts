import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity.js';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepo: Repository<User>,
    ) { }

    async findByEmail(email: string): Promise<User | null> {
        return this.usersRepo.findOne({ where: { email } });
    }

    async findByUsername(username: string): Promise<User | null> {
        return this.usersRepo.findOne({ where: { username } });
    }

    async findById(id: string): Promise<User | null> {
        return this.usersRepo.findOne({ where: { id } });
    }

    async create(data: Partial<User>): Promise<User> {
        const user = this.usersRepo.create(data);
        return this.usersRepo.save(user);
    }
}
