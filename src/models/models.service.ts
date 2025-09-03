import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateModelDto } from './dto/create-model.dto';
import { UpdateModelDto } from './dto/update-model.dto';
import { Model } from '@prisma/client';

@Injectable()
export class ModelsService {
  constructor(private prisma: PrismaService) {}

  async create(projectId: string, createModelDto: CreateModelDto): Promise<Model> {
    try {
      return this.prisma.model.create({
        data: {
          ...createModelDto,
          project: {
            connect: {
              id: projectId,
            },
          },
        },
      });
    } catch (error) {
      // Gérer l'erreur si le projectId n'existe pas
      throw new NotFoundException(`Project with ID "${projectId}" not found.`);
    }
  }

  async findAll(projectId: string): Promise<Model[]> {
    return this.prisma.model.findMany({
      where: { projectId },
    });
  }

  async findOne(id: string, projectId: string): Promise<Model> {
    const model = await this.prisma.model.findFirst({
      where: { id, projectId },
    });
    if (!model) {
      throw new NotFoundException(`Model with ID "${id}" not found in project "${projectId}".`);
    }
    return model;
  }

  async update(id: string, projectId: string, updateModelDto: UpdateModelDto): Promise<Model> {
    await this.findOne(id, projectId); // Valider l'existence du modèle et de sa relation
    return this.prisma.model.update({
      where: { id },
      data: updateModelDto,
    });
  }

  async remove(id: string, projectId: string): Promise<Model> {
    await this.findOne(id, projectId); // Valider l'existence du modèle et de sa relation
    return this.prisma.model.delete({
      where: { id },
    });
  }
}