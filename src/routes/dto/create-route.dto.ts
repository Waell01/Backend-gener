import { IsNotEmpty, IsString, IsBoolean, IsOptional, IsIn } from 'class-validator';

export class CreateRouteDto {
  @IsNotEmpty()
  @IsString()
  @IsIn(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
  method!: string;

  @IsNotEmpty()
  @IsString()
  path!: string;

  @IsNotEmpty()
  @IsBoolean()
  isProtected!: boolean;

  @IsOptional()
  @IsString()
  modelName?: string;
}