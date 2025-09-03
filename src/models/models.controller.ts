import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ModelsService } from './models.service';
import { CreateModelDto } from './dto/create-model.dto';
import { UpdateModelDto } from './dto/update-model.dto';
import { Model } from '@prisma/client';

@UseGuards(AuthGuard('jwt'))
@Controller('projects/:projectId/models')
export class ModelsController {
  constructor(private readonly modelsService: ModelsService) {}

  @Post()
  create(
    @Param('projectId') projectId: string,
    @Body() createModelDto: CreateModelDto,
  ): Promise<Model> {
    return this.modelsService.create(projectId, createModelDto);
  }

  @Get()
  findAll(@Param('projectId') projectId: string): Promise<Model[]> {
    return this.modelsService.findAll(projectId);
  }

  @Get(':id')
  findOne(
    @Param('projectId') projectId: string,
    @Param('id') id: string,
  ): Promise<Model> {
    return this.modelsService.findOne(id, projectId);
  }

  @Patch(':id')
  update(
    @Param('projectId') projectId: string,
    @Param('id') id: string,
    @Body() updateModelDto: UpdateModelDto,
  ): Promise<Model> {
    return this.modelsService.update(id, projectId, updateModelDto);
  }

  @Delete(':id')
  remove(
    @Param('projectId') projectId: string,
    @Param('id') id: string,
  ): Promise<Model> {
    return this.modelsService.remove(id, projectId);
  }
}