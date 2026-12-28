import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class LoginAuthDto {

  @ApiProperty({
    example: 'mauro.miche.perez@outlook.com',
    description: 'Correo electrónico registrado del usuario'
  })
  @MaxLength(50, { message: 'El campo "Email" debe tener máximo 50 carácteres.' })
  @IsString({ message: 'El campo "Email" debe ser de tipo string.' })
  @IsNotEmpty({ message: 'El campo "Email" no debe estar vacio.' })
  usu_usu_eml: string

  @ApiProperty({
    example: 'TuPasswordSegura123',
    description: 'Contraseña de acceso'
  })
  @MaxLength(50, { message: 'El campo "Contraseña" debe tener máximo 50 carácteres.' })
  @IsString({ message: 'El campo "Contraseña" debe ser de tipo string.' })
  @IsNotEmpty({ message: 'El campo "Contraseña" no debe estar vacio.' })
  usu_usu_pwd: string
}