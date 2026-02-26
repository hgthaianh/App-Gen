import { Controller, Post, Delete, Get, Param, UseGuards, Req } from '@nestjs/common';
import { LikesService } from './likes.service.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('recipes/:recipeId/likes')
export class LikesController {
    constructor(private readonly likesService: LikesService) { }

    @Get()
    getLikes(@Param('recipeId') recipeId: string) {
        return this.likesService.getLikes(recipeId);
    }

    @UseGuards(JwtAuthGuard)
    @Post()
    like(@Param('recipeId') recipeId: string, @Req() req: any) {
        return this.likesService.like(recipeId, req.user.userId);
    }

    @UseGuards(JwtAuthGuard)
    @Delete()
    unlike(@Param('recipeId') recipeId: string, @Req() req: any) {
        return this.likesService.unlike(recipeId, req.user.userId);
    }
}
