import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateProjectOptionDto } from './dto/create-project-option.dto';
import { UpdateProjectOptionDto } from './dto/update-project-option.dto';
import { ProjectOptions } from '@prisma/client';

@Injectable()
export class ProjectOptionsService {
  constructor(private prisma: PrismaService) {}

  // Crée une nouvelle configuration pour un projet
  async create(projectId: string, createProjectOptionDto: CreateProjectOptionDto): Promise<ProjectOptions> {
    try {
      return this.prisma.projectOptions.create({
        data: {
          ...createProjectOptionDto,
          project: {
            connect: {
              id: projectId,
            },
          },
        },
      });
    } catch (error) {
      throw new NotFoundException(`Project with ID "${projectId}" not found or already has options.`);
    }
  }

  // Trouve la configuration d'un projet spécifique
  async findOne(projectId: string): Promise<ProjectOptions> {
    const options = await this.prisma.projectOptions.findUnique({
      where: { projectId },
    });
    if (!options) {
      throw new NotFoundException(`Project options for ID "${projectId}" not found.`);
    }
    return options;
  }

  // Met à jour la configuration
  async update(projectId: string, updateProjectOptionDto: UpdateProjectOptionDto): Promise<ProjectOptions> {
    await this.findOne(projectId); // Vérifie l'existence
    return this.prisma.projectOptions.update({
      where: { projectId },
      data: updateProjectOptionDto,
    });
  }

  // Supprime la configuration (rarement nécessaire pour une relation 1-1)
  async remove(projectId: string): Promise<ProjectOptions> {
    await this.findOne(projectId);
    return this.prisma.projectOptions.delete({
      where: { projectId },
    });
  }
}