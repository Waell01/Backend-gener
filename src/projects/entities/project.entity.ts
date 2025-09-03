/*import { Project as PrismaProject } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class ProjectEntity implements PrismaProject {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  name!: string;

  @ApiProperty({ nullable: true })
  description!: string | null;

  @ApiProperty()
  userId!: string;

  @ApiProperty()
  createdAt!: Date;

  @ApiProperty()
  updatedAt!: Date;
}*/
// src/projects/entities/project.entity.ts

import { Project as PrismaProject } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class ProjectEntity implements PrismaProject {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  name!: string;

  @ApiProperty({ nullable: true })
  description!: string | null;

  // Ajout des nouveaux champs qui correspondent à votre schéma
  @ApiProperty()
  template!: string;

  @ApiProperty()
  database!: string;

  @ApiProperty()
  auth!: string;
  
  @ApiProperty()
  userId!: string;

  @ApiProperty()
  createdAt!: Date;

  @ApiProperty()
  updatedAt!: Date;
}