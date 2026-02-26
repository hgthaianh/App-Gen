import { IsString, IsOptional } from 'class-validator';

export class CreateRecipeDto {
    @IsString()
    title: string;

    @IsString()
    description: string;

    @IsString()
    ingredients: string;

    @IsString()
    instructions: string;

    @IsOptional()
    @IsString()
    imageUrl?: string;
}

export class UpdateRecipeDto {
    @IsOptional()
    @IsString()
    title?: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsString()
    ingredients?: string;

    @IsOptional()
    @IsString()
    instructions?: string;

    @IsOptional()
    @IsString()
    imageUrl?: string;
}
