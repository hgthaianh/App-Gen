import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comment } from './comment.entity.js';
import { CreateCommentDto } from './comment.dto.js';

@Injectable()
export class CommentsService {
    constructor(
        @InjectRepository(Comment)
        private commentsRepo: Repository<Comment>,
    ) { }

    async create(recipeId: string, userId: string, dto: CreateCommentDto): Promise<Comment> {
        const comment = this.commentsRepo.create({
            content: dto.content,
            recipe: { id: recipeId } as any,
            user: { id: userId } as any,
        });
        return this.commentsRepo.save(comment);
    }

    async findByRecipe(recipeId: string): Promise<Comment[]> {
        return this.commentsRepo.find({
            where: { recipe: { id: recipeId } },
            relations: ['user'],
            order: { createdAt: 'DESC' },
        });
    }

    async remove(id: string, userId: string): Promise<void> {
        const comment = await this.commentsRepo.findOne({
            where: { id },
            relations: ['user'],
        });
        if (!comment) {
            throw new NotFoundException('Comment not found');
        }
        if (comment.user.id !== userId) {
            throw new ForbiddenException('You can only delete your own comments');
        }
        await this.commentsRepo.remove(comment);
    }
}
