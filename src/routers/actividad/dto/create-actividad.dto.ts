import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateActividadDto {

  @ApiProperty({
    description: 'Número del vehículo',
    example: '123',
    maxLength: 50
  })
  @IsString({ message: 'El número de vehículo debe ser una cadena de texto.' })
  @MaxLength(5, { message: 'El número de vehículo no puede exceder los 5 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  atd_atd_num?: string;

  @ApiProperty({
    description: 'Número de la placa del vehículo',
    example: 'ABC123',
    maxLength: 10
  })
  @IsString({ message: 'El número de placa debe ser una cadena de texto.' })
  @MaxLength(10, { message: 'El número de placa no puede exceder los 10 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  atd_atd_plc?: string;

  @ApiProperty({
    description: 'Descripción de la actividad',
    example: 'Descripción de la actividad realizada',
    maxLength: 250
  })
  @IsNotEmpty({ message: 'El campo descripción es obligatorio.' })
  @IsString({ message: 'La descripción debe ser una cadena de texto.' })
  @MaxLength(250, { message: 'La descripción no puede exceder los 250 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  atd_atd_des!: string;

  @ApiProperty({
    description: 'Fecha y hora de la actividad',
    example: '202610010900',
    maxLength: 12
  })
  @IsNotEmpty({ message: 'El campo fecha y hora es obligatorio.' })
  @IsString({ message: 'La fecha y hora deben ser una cadena de texto.' })
  @MaxLength(12, { message: 'La fecha y hora no puede exceder los 12 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  atd_atd_fyh!: string;

  @ApiProperty({
    description: 'Deuda de la actividad',
    example: '1000',
    maxLength: 12
  })
  @IsString({ message: 'La deuda debe ser una cadena de texto.' })
  @MaxLength(12, { message: 'La deuda no puede exceder los 12 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  atd_atd_deu?: string;

  @ApiProperty({
    description: 'Estado de la actividad',
    example: 'A',
    maxLength: 1
  })
  @IsNotEmpty({ message: 'El campo estado es obligatorio.' })
  @IsString({ message: 'El estado debe ser una cadena de texto.' })
  @MaxLength(1, { message: 'El estado no puede exceder los 1 caracter.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  atd_atd_std!: string;

  @ApiProperty({
    description: 'Usuario del conductor del vehículo',
    example: 'correo@example.com',
    maxLength: 50
  })
  @IsString({ message: 'El usuario debe ser una cadena de texto.' })
  @MaxLength(50, { message: 'El usuario no puede exceder los 50 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  atd_atd_usu?: string;
}
