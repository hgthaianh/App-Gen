import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    OneToMany,
} from 'typeorm';
import { Recipe } from '../recipes/recipe.entity.js';
import { Like } from '../likes/like.entity.js';
import { Comment } from '../comments/comment.entity.js';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    username: string;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column({ default: '' })
    bio: string;

    @Column({ default: '' })
    avatarUrl: string;

    @CreateDateColumn()
    createdAt: Date;

    @OneToMany(() => Recipe, (recipe) => recipe.author)
    recipes: Recipe[];

    @OneToMany(() => Like, (like) => like.user)
    likes: Like[];

    @OneToMany(() => Comment, (comment) => comment.user)
    comments: Comment[];
}
