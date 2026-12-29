import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateImagenDto {

  @ApiProperty({
    description: 'Número del vehículo',
    example: '123',
    maxLength: 50
  })
  @IsString({ message: 'El número de vehículo debe ser una cadena de texto.' })
  @MaxLength(5, { message: 'El número de vehículo no puede exceder los 5 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  img_img_num?: string;

  @ApiProperty({
    description: 'Número de la placa del vehículo',
    example: 'ABC123',
    maxLength: 10
  })
  @IsString({ message: 'El número de placa debe ser una cadena de texto.' })
  @MaxLength(10, { message: 'El número de placa no puede exceder los 10 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  img_img_plc?: string;

  @ApiProperty({
    description: 'Descripción de la imagen',
    example: 'Imagen del vehículo',
    maxLength: 100
  })
  @IsNotEmpty({ message: 'El campo imagen es obligatorio.' })
  @IsString({ message: 'La imagen debe ser una cadena de texto.' })
  @MaxLength(100, { message: 'La imagen no puede exceder los 100 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  img_img_des!: string;

  @ApiProperty({
    description: 'Tamaño de la imagen',
    example: '36',
    maxLength: 25
  })
  @IsNotEmpty({ message: 'El campo tamaño de imagen es obligatorio.' })
  @IsString({ message: 'El tamaño de imagen debe ser una cadena de texto.' })
  @MaxLength(25, { message: 'El tamaño de imagen no puede exceder los 25 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  img_img_tam!: string;

  @ApiProperty({
    description: 'Tipo de la imagen',
    example: 'image/jpeg',
    maxLength: 20
  })
  @IsNotEmpty({ message: 'El campo tipo de imagen es obligatorio.' })
  @IsString({ message: 'El tipo de imagen debe ser una cadena de texto.' })
  @MaxLength(20, { message: 'El tipo de imagen no puede exceder los 20 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  img_img_tip!: string;

  @ApiProperty({
    description: 'Usuario del conductor del vehículo',
    example: 'correo@example.com',
    maxLength: 50
  })
  @IsString({ message: 'El usuario debe ser una cadena de texto.' })
  @MaxLength(50, { message: 'El usuario no puede exceder los 50 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  img_img_usu?: string;
}
