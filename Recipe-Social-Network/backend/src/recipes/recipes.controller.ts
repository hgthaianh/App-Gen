import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Body,
    Param,
    UseGuards,
    Req,
} from '@nestjs/common';
import { RecipesService } from './recipes.service.js';
import { CreateRecipeDto, UpdateRecipeDto } from './recipe.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('recipes')
export class RecipesController {
    constructor(private readonly recipesService: RecipesService) { }

    @Get()
    findAll() {
        return this.recipesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.recipesService.findOne(id);
    }

    @UseGuards(JwtAuthGuard)
    @Post()
    create(@Body() dto: CreateRecipeDto, @Req() req: any) {
        return this.recipesService.create(dto, req.user.userId);
    }

    @UseGuards(JwtAuthGuard)
    @Put(':id')
    update(@Param('id') id: string, @Body() dto: UpdateRecipeDto, @Req() req: any) {
        return this.recipesService.update(id, dto, req.user.userId);
    }

    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    remove(@Param('id') id: string, @Req() req: any) {
        return this.recipesService.remove(id, req.user.userId);
    }

    @Get('user/:userId')
    findByUser(@Param('userId') userId: string) {
        return this.recipesService.findByUser(userId);
    }
}
