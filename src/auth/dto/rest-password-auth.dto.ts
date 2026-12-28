import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class RestablecerPasswordAuthDto {

  @ApiProperty({
    description: 'Correo electrónico asociado a la cuenta',
    example: 'juan.perez@example.com',
    maxLength: 50
  })
  @MaxLength(50, { message: 'El campo "Email" debe tener máximo 50 carácteres.' })
  @IsString({ message: 'El campo "Email" debe ser de tipo string.' })
  @IsNotEmpty({ message: 'El campo "Email" no debe estar vacio.' })
  usu_usu_eml: string;

  @ApiProperty({
    description: 'Nueva contraseña para la cuenta',
    example: 'NuevaPassword123*',
    maxLength: 50
  })
  @MaxLength(50, { message: 'El campo "Contraseña" debe tener máximo 50 carácteres.' })
  @IsString({ message: 'El campo "Contraseña" debe ser de tipo string.' })
  @IsNotEmpty({ message: 'El campo "Contraseña" no debe estar vacio.' })
  usu_usu_pwd: string;
}