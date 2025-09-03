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
import { ProjectOptionsService } from './project-options.service';
import { CreateProjectOptionDto } from './dto/create-project-option.dto';
import { UpdateProjectOptionDto } from './dto/update-project-option.dto';
import { ProjectOptions } from '@prisma/client';

@UseGuards(AuthGuard('jwt'))
@Controller('projects/:projectId/options')
export class ProjectOptionsController {
  constructor(private readonly projectOptionsService: ProjectOptionsService) {}

  @Post()
  create(
    @Param('projectId') projectId: string,
    @Body() createProjectOptionDto: CreateProjectOptionDto,
  ): Promise<ProjectOptions> {
    return this.projectOptionsService.create(projectId, createProjectOptionDto);
  }

  @Get()
  findOne(@Param('projectId') projectId: string): Promise<ProjectOptions> {
    return this.projectOptionsService.findOne(projectId);
  }

  @Patch()
  update(
    @Param('projectId') projectId: string,
    @Body() updateProjectOptionDto: UpdateProjectOptionDto,
  ): Promise<ProjectOptions> {
    return this.projectOptionsService.update(projectId, updateProjectOptionDto);
  }

  @Delete()
  remove(@Param('projectId') projectId: string): Promise<ProjectOptions> {
    return this.projectOptionsService.remove(projectId);
  }
}