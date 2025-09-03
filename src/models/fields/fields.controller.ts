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
import { FieldsService } from './fields.service';
import { CreateFieldDto } from './dto/create-field.dto';
import { UpdateFieldDto } from './dto/update-field.dto';
import { Field } from '@prisma/client';

@UseGuards(AuthGuard('jwt'))
@Controller('projects/:projectId/models/:modelId/fields')
export class FieldsController {
  constructor(private readonly fieldsService: FieldsService) {}

  @Post()
  create(
    @Param('modelId') modelId: string,
    @Body() createFieldDto: CreateFieldDto,
  ): Promise<Field> {
    return this.fieldsService.create(modelId, createFieldDto);
  }

  @Get()
  findAll(@Param('modelId') modelId: string): Promise<Field[]> {
    return this.fieldsService.findAll(modelId);
  }

  @Get(':id')
  findOne(
    @Param('modelId') modelId: string,
    @Param('id') id: string,
  ): Promise<Field> {
    return this.fieldsService.findOne(id, modelId);
  }

  @Patch(':id')
  update(
    @Param('modelId') modelId: string,
    @Param('id') id: string,
    @Body() updateFieldDto: UpdateFieldDto,
  ): Promise<Field> {
    return this.fieldsService.update(id, modelId, updateFieldDto);
  }

  @Delete(':id')
  remove(
    @Param('modelId') modelId: string,
    @Param('id') id: string,
  ): Promise<Field> {
    return this.fieldsService.remove(id, modelId);
  }
}