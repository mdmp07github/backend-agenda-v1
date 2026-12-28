import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class VerificarCodigoAuthDto {

  @ApiProperty({
    description: 'Correo electrónico asociado a la verificación',
    example: 'juan.perez@example.com',
    maxLength: 50
  })
  @MaxLength(50, { message: 'El campo "Email" debe tener máximo 50 carácteres.' })
  @IsString({ message: 'El campo "Email" debe ser de tipo string.' })
  @IsNotEmpty({ message: 'El campo "Email" no debe estar vacio.' })
  usu_usu_eml: string;

  @ApiProperty({
    description: 'Código de verificación enviado al usuario',
    example: '123456',
    maxLength: 21
  })
  @MaxLength(21, { message: 'El campo "Código" debe tener máximo 21 carácteres.' })
  @IsString({ message: 'El campo "Código" debe ser de tipo string.' })
  @IsNotEmpty({ message: 'El campo "Código" no debe estar vacio.' })
  usu_usu_cod: string;
}