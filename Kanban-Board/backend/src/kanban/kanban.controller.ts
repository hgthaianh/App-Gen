import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { KanbanService } from './kanban.service';

@Controller('kanban')
export class KanbanController {
    constructor(private readonly kanbanService: KanbanService) { }

    @Get('data')
    async getBoardData() {
        return this.kanbanService.getBoardData();
    }

    @Post('columns')
    async createColumn(@Body() body: { title: string }) {
        return this.kanbanService.createColumn(body.title);
    }

    @Post('columns/:id/tasks')
    async createTask(@Param('id') columnId: string, @Body() body: { content: string }) {
        return this.kanbanService.createTask(Number(columnId), body.content);
    }

    @Put('tasks/:id/move')
    async moveTask(
        @Param('id') taskId: string,
        @Body() body: { targetColumnId: number; newOrder: number }
    ) {
        return this.kanbanService.moveTask(Number(taskId), body.targetColumnId, body.newOrder);
    }

    @Delete('columns/:id')
    async deleteColumn(@Param('id') id: string) {
        return this.kanbanService.deleteColumn(Number(id));
    }

    @Delete('tasks/:id')
    async deleteTask(@Param('id') id: string) {
        return this.kanbanService.deleteTask(Number(id));
    }
}
