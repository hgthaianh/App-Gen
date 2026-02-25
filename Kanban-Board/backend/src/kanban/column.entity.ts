import { Entity, Column as OrmColumn, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Task } from './task.entity';

@Entity()
export class Column {
    @PrimaryGeneratedColumn()
    id: number;

    @OrmColumn()
    title: string;

    @OrmColumn({ default: 0 })
    order: number;

    @OneToMany(() => Task, (task) => task.column)
    tasks: Task[];
}
