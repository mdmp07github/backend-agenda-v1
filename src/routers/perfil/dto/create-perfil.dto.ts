import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreatePerfilDto {

  @ApiProperty({
    description: 'Correo del personal asociado al perfil',
    example: 'example@example.com',
    maxLength: 50
  })
  @IsNotEmpty({ message: 'El campo personal es obligatorio.' })
  @IsString({ message: 'La personal debe ser una cadena de texto.' })
  @MaxLength(50, { message: 'La personal no puede exceder los 50 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  prf_prf_prs!: string;

  @ApiProperty({
    description: 'Código de vista',
    example: 'vst',
    maxLength: 3
  })
  @IsNotEmpty({ message: 'El campo vista es obligatorio.' })
  @IsString({ message: 'La vista debe ser una cadena de texto.' })
  @MaxLength(3, { message: 'La vista no puede exceder los 3 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  prf_prf_vst!: string;

  @ApiProperty({
    description: 'Código de autorización',
    example: 'A-C-S',
    maxLength: 3
  })
  @IsNotEmpty({ message: 'El campo autorización es obligatorio.' })
  @IsString({ message: 'La autorización debe ser una cadena de texto.' })
  @MaxLength(3, { message: 'La autorización no puede exceder los 3 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  prf_prf_aut!: string;

  @ApiProperty({
    description: 'Número de vista',
    example: '001',
    maxLength: 3
  })
  @IsNotEmpty({ message: 'El campo número es obligatorio.' })
  @IsString({ message: 'El número debe ser una cadena de texto.' })
  @MaxLength(3, { message: 'El número no puede exceder los 3 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  prf_prf_num!: string;

  @ApiProperty({
    description: 'Código del componente',
    example: 'btn',
    maxLength: 3
  })
  @IsNotEmpty({ message: 'El campo componente es obligatorio.' })
  @IsString({ message: 'El componente debe ser una cadena de texto.' })
  @MaxLength(3, { message: 'El componente no puede exceder los 3 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  prf_prf_cmp!: string;

  @ApiProperty({
    description: 'Código del proceso',
    example: 'upd',
    maxLength: 3
  })
  @IsNotEmpty({ message: 'El campo proceso es obligatorio.' })
  @IsString({ message: 'El proceso debe ser una cadena de texto.' })
  @MaxLength(3, { message: 'El proceso no puede exceder los 3 caracteres.' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : "")
  prf_prf_pcs!: string;
}