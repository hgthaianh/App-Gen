import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Column } from './column.entity';
import { Task } from './task.entity';
import { KanbanController } from './kanban.controller';
import { KanbanService } from './kanban.service';

@Module({
    imports: [TypeOrmModule.forFeature([Column, Task])],
    controllers: [KanbanController],
    providers: [KanbanService],
})
export class KanbanModule { }
