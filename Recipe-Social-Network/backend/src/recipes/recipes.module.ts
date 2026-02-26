import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Recipe } from './recipe.entity.js';
import { RecipesService } from './recipes.service.js';
import { RecipesController } from './recipes.controller.js';

@Module({
    imports: [TypeOrmModule.forFeature([Recipe])],
    controllers: [RecipesController],
    providers: [RecipesService],
    exports: [RecipesService],
})
export class RecipesModule { }
