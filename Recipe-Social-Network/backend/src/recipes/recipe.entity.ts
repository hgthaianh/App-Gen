import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    ManyToOne,
    OneToMany,
} from 'typeorm';
import { User } from '../users/user.entity.js';
import { Like } from '../likes/like.entity.js';
import { Comment } from '../comments/comment.entity.js';

@Entity('recipes')
export class Recipe {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column('text')
    description: string;

    @Column('text')
    ingredients: string;

    @Column('text')
    instructions: string;

    @Column({ default: '' })
    imageUrl: string;

    @CreateDateColumn()
    createdAt: Date;

    @ManyToOne(() => User, (user) => user.recipes, { eager: true, onDelete: 'CASCADE' })
    author: User;

    @OneToMany(() => Like, (like) => like.recipe)
    likes: Like[];

    @OneToMany(() => Comment, (comment) => comment.recipe)
    comments: Comment[];
}
