import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { KanbanModule } from './kanban/kanban.module';
import { Task } from './kanban/task.entity';
import { Column } from './kanban/column.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'kanban.sqlite',
      entities: [Task, Column],
      synchronize: true, // For development only
    }),
    KanbanModule,
  ],
})
export class AppModule { }
