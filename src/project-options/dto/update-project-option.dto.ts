import { PartialType } from '@nestjs/mapped-types';
import { CreateProjectOptionDto } from './create-project-option.dto';

export class UpdateProjectOptionDto extends PartialType(CreateProjectOptionDto) {}