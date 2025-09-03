import { IsNotEmpty, IsString, IsBoolean, IsOptional } from 'class-validator';

export class CreateFieldDto {
  @IsNotEmpty()
  @IsString()
  name!: string;

  @IsNotEmpty()
  @IsString()
  type!: string; // Ex: String, Int, Boolean

  @IsOptional()
  @IsBoolean()
  required!: boolean;

  @IsOptional()
  @IsBoolean()
  isUnique!: boolean;
}