import {
    Entity,
    PrimaryGeneratedColumn,
    CreateDateColumn,
    ManyToOne,
    Unique,
} from 'typeorm';
import { User } from '../users/user.entity.js';
import { Recipe } from '../recipes/recipe.entity.js';

@Entity('likes')
@Unique(['user', 'recipe'])
export class Like {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @CreateDateColumn()
    createdAt: Date;

    @ManyToOne(() => User, (user) => user.likes, { eager: true, onDelete: 'CASCADE' })
    user: User;

    @ManyToOne(() => Recipe, (recipe) => recipe.likes, { onDelete: 'CASCADE' })
    recipe: Recipe;
}
