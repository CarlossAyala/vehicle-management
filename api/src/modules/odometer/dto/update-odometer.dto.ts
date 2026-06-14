import { PartialType } from '@nestjs/mapped-types';
import { CreateOdometerDto } from './create-odometer.dto';

export class UpdateOdometerDto extends PartialType(CreateOdometerDto) {}
