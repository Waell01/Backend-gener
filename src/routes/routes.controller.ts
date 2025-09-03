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
import { RoutesService } from './routes.service';
import { CreateRouteDto } from './dto/create-route.dto';
import { UpdateRouteDto } from './dto/update-route.dto';
import { Route } from '@prisma/client';

@UseGuards(AuthGuard('jwt'))
@Controller('projects/:projectId/routes')
export class RoutesController {
  constructor(private readonly routesService: RoutesService) {}

  @Post()
  create(
    @Param('projectId') projectId: string,
    @Body() createRouteDto: CreateRouteDto,
  ): Promise<Route> {
    return this.routesService.create(projectId, createRouteDto);
  }

  @Get()
  findAll(@Param('projectId') projectId: string): Promise<Route[]> {
    return this.routesService.findAll(projectId);
  }

  @Get(':id')
  findOne(
    @Param('projectId') projectId: string,
    @Param('id') id: string,
  ): Promise<Route> {
    return this.routesService.findOne(id, projectId);
  }

  @Patch(':id')
  update(
    @Param('projectId') projectId: string,
    @Param('id') id: string,
    @Body() updateRouteDto: UpdateRouteDto,
  ): Promise<Route> {
    return this.routesService.update(id, projectId, updateRouteDto);
  }

  @Delete(':id')
  remove(
    @Param('projectId') projectId: string,
    @Param('id') id: string,
  ): Promise<Route> {
    return this.routesService.remove(id, projectId);
  }
}