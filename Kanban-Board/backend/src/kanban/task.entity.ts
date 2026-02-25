import { Entity, Column as OrmColumn, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Column } from './column.entity';

@Entity()
export class Task {
    @PrimaryGeneratedColumn()
    id: number;

    @OrmColumn()
    content: string;

    @OrmColumn({ default: 0 })
    order: number;

    @ManyToOne(() => Column, (column) => column.tasks, { onDelete: 'CASCADE' })
    column: Column;
}
