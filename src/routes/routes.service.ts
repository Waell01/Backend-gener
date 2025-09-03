import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateRouteDto } from './dto/create-route.dto';
import { UpdateRouteDto } from './dto/update-route.dto';
import { Route } from '@prisma/client';

@Injectable()
export class RoutesService {
  constructor(private prisma: PrismaService) {}

  async create(projectId: string, createRouteDto: CreateRouteDto): Promise<Route> {
    try {
      return this.prisma.route.create({
        data: {
          ...createRouteDto,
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

  async findAll(projectId: string): Promise<Route[]> {
    return this.prisma.route.findMany({
      where: { projectId },
    });
  }

  async findOne(id: string, projectId: string): Promise<Route> {
    const route = await this.prisma.route.findFirst({
      where: { id, projectId },
    });
    if (!route) {
      throw new NotFoundException(`Route with ID "${id}" not found.`);
    }
    return route;
  }

  async update(id: string, projectId: string, updateRouteDto: UpdateRouteDto): Promise<Route> {
    await this.findOne(id, projectId);
    return this.prisma.route.update({
      where: { id },
      data: updateRouteDto,
    });
  }

  async remove(id: string, projectId: string): Promise<Route> {
    await this.findOne(id, projectId);
    return this.prisma.route.delete({
      where: { id },
    });
  }
}