import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateVehiculoDto {

  @ApiProperty({
    description: 'Número del vehículo',
    example: '123',
    maxLength: 50
  })
  @IsNotEmpty({ message: 'El campo número de vehículo es obligatorio.' })
  @IsString({ message: 'El número de vehículo debe ser una cadena de texto.' })
  @MaxLength(5, { message: 'El número de vehículo no puede exceder los 5 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  vhl_vhl_num: string;

  @ApiProperty({
    description: 'Número de la placa del vehículo',
    example: 'ABC123',
    maxLength: 10
  })
  @IsNotEmpty({ message: 'El campo número de placa es obligatorio.' })
  @IsString({ message: 'El número de placa debe ser una cadena de texto.' })
  @MaxLength(10, { message: 'El número de placa no puede exceder los 10 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  vhl_vhl_plc: string;

  @ApiProperty({
    description: 'Nombre del conductor del vehículo',
    example: 'Juan Pérez',
    maxLength: 50
  })
  @IsNotEmpty({ message: 'El campo nombre del conductor es obligatorio.' })
  @IsString({ message: 'El nombre del conductor debe ser una cadena de texto.' })
  @MaxLength(50, { message: 'El nombre del conductor no puede exceder los 50 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  vhl_vhl_cdt: string;

  @ApiProperty({
    description: 'Teléfono del conductor del vehículo',
    example: '999999999',
    maxLength: 20
  })
  @IsNotEmpty({ message: 'El campo teléfono del conductor es obligatorio.' })
  @IsString({ message: 'El teléfono del conductor debe ser una cadena de texto.' })
  @MaxLength(20, { message: 'El teléfono del conductor no puede exceder los 20 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  vhl_vhl_tlf: string;
}
