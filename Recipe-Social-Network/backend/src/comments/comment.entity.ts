import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    ManyToOne,
} from 'typeorm';
import { User } from '../users/user.entity.js';
import { Recipe } from '../recipes/recipe.entity.js';

@Entity('comments')
export class Comment {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('text')
    content: string;

    @CreateDateColumn()
    createdAt: Date;

    @ManyToOne(() => User, (user) => user.comments, { eager: true, onDelete: 'CASCADE' })
    user: User;

    @ManyToOne(() => Recipe, (recipe) => recipe.comments, { onDelete: 'CASCADE' })
    recipe: Recipe;
}
