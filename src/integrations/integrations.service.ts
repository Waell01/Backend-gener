import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateIntegrationDto } from './dto/create-integration.dto';
import { UpdateIntegrationDto } from './dto/update-integration.dto';
import { Integration } from '@prisma/client';

@Injectable()
export class IntegrationsService {
  constructor(private prisma: PrismaService) {}

  async create(projectId: string, createIntegrationDto: CreateIntegrationDto): Promise<Integration> {
    try {
      return this.prisma.integration.create({
        data: {
          ...createIntegrationDto,
          project: {
            connect: {
              id: projectId,
            },
          },
        },
      });
    } catch (error) {
      throw new NotFoundException(`Project with ID "${projectId}" not found.`);
    }
  }

  async findAll(projectId: string): Promise<Integration[]> {
    return this.prisma.integration.findMany({
      where: { projectId },
    });
  }

  async findOne(id: string, projectId: string): Promise<Integration> {
    const integration = await this.prisma.integration.findFirst({
      where: { id, projectId },
    });
    if (!integration) {
      throw new NotFoundException(`Integration with ID "${id}" not found.`);
    }
    return integration;
  }

  async update(id: string, projectId: string, updateIntegrationDto: UpdateIntegrationDto): Promise<Integration> {
    await this.findOne(id, projectId);
    return this.prisma.integration.update({
      where: { id },
      data: updateIntegrationDto,
    });
  }

  async remove(id: string, projectId: string): Promise<Integration> {
    await this.findOne(id, projectId);
    return this.prisma.integration.delete({
      where: { id },
    });
  }
}