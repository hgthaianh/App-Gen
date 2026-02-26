import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { RecipesModule } from './recipes/recipes.module.js';
import { LikesModule } from './likes/likes.module.js';
import { CommentsModule } from './comments/comments.module.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'recipe_social_network',
      autoLoadEntities: true,
      synchronize: true,
    }),
    AuthModule,
    UsersModule,
    RecipesModule,
    LikesModule,
    CommentsModule,
  ],
})
export class AppModule { }
