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
import { IntegrationsService } from './integrations.service';
import { CreateIntegrationDto } from './dto/create-integration.dto';
import { UpdateIntegrationDto } from './dto/update-integration.dto';
import { Integration } from '@prisma/client';

@UseGuards(AuthGuard('jwt'))
@Controller('projects/:projectId/integrations')
export class IntegrationsController {
  constructor(private readonly integrationsService: IntegrationsService) {}

  @Post()
  create(
    @Param('projectId') projectId: string,
    @Body() createIntegrationDto: CreateIntegrationDto,
  ): Promise<Integration> {
    return this.integrationsService.create(projectId, createIntegrationDto);
  }

  @Get()
  findAll(@Param('projectId') projectId: string): Promise<Integration[]> {
    return this.integrationsService.findAll(projectId);
  }

  @Get(':id')
  findOne(
    @Param('projectId') projectId: string,
    @Param('id') id: string,
  ): Promise<Integration> {
    return this.integrationsService.findOne(id, projectId);
  }

  @Patch(':id')
  update(
    @Param('projectId') projectId: string,
    @Param('id') id: string,
    @Body() updateIntegrationDto: UpdateIntegrationDto,
  ): Promise<Integration> {
    return this.integrationsService.update(id, projectId, updateIntegrationDto);
  }

  @Delete(':id')
  remove(
    @Param('projectId') projectId: string,
    @Param('id') id: string,
  ): Promise<Integration> {
    return this.integrationsService.remove(id, projectId);
  }
}