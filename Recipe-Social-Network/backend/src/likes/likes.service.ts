import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Like } from './like.entity.js';

@Injectable()
export class LikesService {
    constructor(
        @InjectRepository(Like)
        private likesRepo: Repository<Like>,
    ) { }

    async like(recipeId: string, userId: string): Promise<Like> {
        const existing = await this.likesRepo.findOne({
            where: { recipe: { id: recipeId }, user: { id: userId } },
        });
        if (existing) {
            throw new ConflictException('You already liked this recipe');
        }
        const like = this.likesRepo.create({
            recipe: { id: recipeId } as any,
            user: { id: userId } as any,
        });
        return this.likesRepo.save(like);
    }

    async unlike(recipeId: string, userId: string): Promise<void> {
        const like = await this.likesRepo.findOne({
            where: { recipe: { id: recipeId }, user: { id: userId } },
        });
        if (like) {
            await this.likesRepo.remove(like);
        }
    }

    async getLikes(recipeId: string): Promise<Like[]> {
        return this.likesRepo.find({
            where: { recipe: { id: recipeId } },
            relations: ['user'],
        });
    }

    async getCount(recipeId: string): Promise<number> {
        return this.likesRepo.count({
            where: { recipe: { id: recipeId } },
        });
    }
}
