import { Controller, Post, Get, Delete, Body, Param, UseGuards, Req } from '@nestjs/common';
import { CommentsService } from './comments.service.js';
import { CreateCommentDto } from './comment.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller()
export class CommentsController {
    constructor(private readonly commentsService: CommentsService) { }

    @Get('recipes/:recipeId/comments')
    findByRecipe(@Param('recipeId') recipeId: string) {
        return this.commentsService.findByRecipe(recipeId);
    }

    @UseGuards(JwtAuthGuard)
    @Post('recipes/:recipeId/comments')
    create(
        @Param('recipeId') recipeId: string,
        @Body() dto: CreateCommentDto,
        @Req() req: any,
    ) {
        return this.commentsService.create(recipeId, req.user.userId, dto);
    }

    @UseGuards(JwtAuthGuard)
    @Delete('comments/:id')
    remove(@Param('id') id: string, @Req() req: any) {
        return this.commentsService.remove(id, req.user.userId);
    }
}
