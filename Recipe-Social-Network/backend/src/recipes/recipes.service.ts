import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recipe } from './recipe.entity.js';
import { CreateRecipeDto, UpdateRecipeDto } from './recipe.dto.js';

@Injectable()
export class RecipesService {
    constructor(
        @InjectRepository(Recipe)
        private recipesRepo: Repository<Recipe>,
    ) { }

    async findAll(): Promise<Recipe[]> {
        return this.recipesRepo.find({
            relations: ['author', 'likes', 'comments'],
            order: { createdAt: 'DESC' },
        });
    }

    async findOne(id: string): Promise<Recipe> {
        const recipe = await this.recipesRepo.findOne({
            where: { id },
            relations: ['author', 'likes', 'likes.user', 'comments', 'comments.user'],
        });
        if (!recipe) {
            throw new NotFoundException('Recipe not found');
        }
        return recipe;
    }

    async create(dto: CreateRecipeDto, userId: string): Promise<Recipe> {
        const recipe = this.recipesRepo.create({
            ...dto,
            author: { id: userId } as any,
        });
        return this.recipesRepo.save(recipe);
    }

    async update(id: string, dto: UpdateRecipeDto, userId: string): Promise<Recipe> {
        const recipe = await this.findOne(id);
        if (recipe.author.id !== userId) {
            throw new ForbiddenException('You can only edit your own recipes');
        }
        Object.assign(recipe, dto);
        return this.recipesRepo.save(recipe);
    }

    async remove(id: string, userId: string): Promise<void> {
        const recipe = await this.findOne(id);
        if (recipe.author.id !== userId) {
            throw new ForbiddenException('You can only delete your own recipes');
        }
        await this.recipesRepo.remove(recipe);
    }

    async findByUser(userId: string): Promise<Recipe[]> {
        return this.recipesRepo.find({
            where: { author: { id: userId } },
            relations: ['author', 'likes', 'comments'],
            order: { createdAt: 'DESC' },
        });
    }
}
