import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Column } from './column.entity';
import { Task } from './task.entity';

@Injectable()
export class KanbanService {
    constructor(
        @InjectRepository(Column) private columnsRepo: Repository<Column>,
        @InjectRepository(Task) private tasksRepo: Repository<Task>,
    ) { }

    async getBoardData(): Promise<Column[]> {
        return this.columnsRepo.find({
            relations: ['tasks'],
            order: {
                order: 'ASC',
                tasks: {
                    order: 'ASC',
                },
            },
        });
    }

    async createColumn(title: string): Promise<Column> {
        const count = await this.columnsRepo.count();
        const col = this.columnsRepo.create({ title, order: count });
        return this.columnsRepo.save(col);
    }

    async createTask(columnId: number, content: string): Promise<Task> {
        const column = await this.columnsRepo.findOne({ where: { id: columnId }, relations: ['tasks'] });
        if (!column) throw new Error('Column not found');
        const task = this.tasksRepo.create({
            content,
            column,
            order: column.tasks.length,
        });
        return this.tasksRepo.save(task);
    }

    async moveTask(taskId: number, targetColumnId: number, newOrder: number): Promise<void> {
        const task = await this.tasksRepo.findOne({ where: { id: taskId }, relations: ['column'] });
        const targetColumn = await this.columnsRepo.findOne({ where: { id: targetColumnId }, relations: ['tasks'] });
        if (!task || !targetColumn) return;

        if (task.column.id === targetColumnId) {
            // Reordering in exact same column
            const tasks = targetColumn.tasks.sort((a, b) => a.order - b.order);
            tasks.splice(task.order, 1);
            tasks.splice(newOrder, 0, task);
            for (let i = 0; i < tasks.length; i++) {
                tasks[i].order = i;
                await this.tasksRepo.save(tasks[i]);
            }
        } else {
            // Moving to different column
            task.column = targetColumn;
            task.order = newOrder;
            await this.tasksRepo.save(task);
            // Need to recount target column if we want strict ordering, doing simple save for MVP
        }
    }

    async deleteColumn(id: number): Promise<void> {
        await this.columnsRepo.delete(id);
    }

    async deleteTask(id: number): Promise<void> {
        await this.tasksRepo.delete(id);
    }
}
