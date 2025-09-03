import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateFieldDto } from './dto/create-field.dto';
import { UpdateFieldDto } from './dto/update-field.dto';
import { Field } from '@prisma/client';

@Injectable()
export class FieldsService {
  constructor(private prisma: PrismaService) {}

  async create(modelId: string, createFieldDto: CreateFieldDto): Promise<Field> {
    try {
      return this.prisma.field.create({
        data: {
          ...createFieldDto,
          model: {
            connect: {
              id: modelId,
            },
          },
        },
      });
    } catch (error) {
      throw new NotFoundException(`Model with ID "${modelId}" not found.`);
    }
  }

  async findAll(modelId: string): Promise<Field[]> {
    return this.prisma.field.findMany({
      where: { modelId },
    });
  }

  async findOne(id: string, modelId: string): Promise<Field> {
    const field = await this.prisma.field.findFirst({
      where: { id, modelId },
    });
    if (!field) {
      throw new NotFoundException(`Field with ID "${id}" not found in model "${modelId}".`);
    }
    return field;
  }

  async update(id: string, modelId: string, updateFieldDto: UpdateFieldDto): Promise<Field> {
    await this.findOne(id, modelId);
    return this.prisma.field.update({
      where: { id },
      data: updateFieldDto,
    });
  }

  async remove(id: string, modelId: string): Promise<Field> {
    await this.findOne(id, modelId);
    return this.prisma.field.delete({
      where: { id },
    });
  }
}