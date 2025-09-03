import { IsBoolean, IsOptional, IsString, IsInt, IsNotEmpty } from 'class-validator';

export class CreateProjectOptionDto {
  @IsNotEmpty()
  @IsBoolean()
  authEnabled!: boolean;

  @IsOptional()
  @IsString()
  jwtExpiresIn?: string;

  @IsNotEmpty()
  @IsBoolean()
  cacheEnabled!: boolean;

  @IsOptional()
  @IsInt()
  cacheTtl?: number;
}