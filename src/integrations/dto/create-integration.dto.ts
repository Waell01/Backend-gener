import { IsNotEmpty, IsString, IsOptional, IsBoolean } from 'class-validator';

export class CreateIntegrationDto {
  @IsNotEmpty()
  @IsString()
  name!: string;

  @IsNotEmpty()
  @IsString()
  type!: string;

  @IsNotEmpty()
  @IsBoolean() // ✨ La propriété est maintenant obligatoire
  isEnabled!: boolean;

  @IsOptional()
  @IsString()
  url?: string;

  @IsOptional()
  @IsString()
  apiKey!: string;
}