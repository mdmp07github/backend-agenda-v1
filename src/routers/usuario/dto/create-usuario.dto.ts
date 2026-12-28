import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateUsuarioDto {

  @ApiProperty({
    description: 'Nombres del usuario',
    example: 'Juan Carlos',
    maxLength: 50
  })
  @MaxLength(50, { message: 'El campo "Nombres" debe tener máximo 50 carácteres.' })
  @IsString({ message: 'El campo "Nombres" debe ser de tipo string.' })
  @IsNotEmpty({ message: 'El campo "Nombres" no debe estar vacio.' })
  usu_usu_urn?: string;

  @ApiProperty({
    description: 'Apellidos del usuario',
    example: 'Pérez Gómez',
    maxLength: 50
  })
  @MaxLength(50, { message: 'El campo "Apellidos" debe tener máximo 50 carácteres.' })
  @IsString({ message: 'El campo "Apellidos" debe ser de tipo string.' })
  @IsNotEmpty({ message: 'El campo "Apellidos" no debe estar vacio.' })
  usu_usu_ura?: string;

  @ApiProperty({
    description: 'Correo electrónico del usuario',
    example: 'juan.perez@example.com',
    maxLength: 50
  })
  @MaxLength(50, { message: 'El campo "Email" debe tener máximo 50 carácteres.' })
  @IsString({ message: 'El campo "Email" debe ser de tipo string.' })
  @IsNotEmpty({ message: 'El campo "Email" no debe estar vacio.' })
  usu_usu_eml?: string;

  @ApiProperty({
    description: 'Contraseña de acceso del usuario',
    example: 'Password123*',
    maxLength: 50
  })
  @MaxLength(50, { message: 'El campo "Contraseña" debe tener máximo 50 carácteres.' })
  @IsString({ message: 'El campo "Contraseña" debe ser de tipo string.' })
  @IsNotEmpty({ message: 'El campo "Contraseña" no debe estar vacio.' })
  usu_usu_pwd?: string;

  @ApiPropertyOptional({
    description: 'Tipo de documento de identidad',
    example: '1',
    maxLength: 1
  })
  @MaxLength(1, { message: 'El campo "Tipo de Documento" debe tener máximo 1 carácter.' })
  @IsString({ message: 'El campo "Tipo de Documento" debe ser de tipo string.' })
  usu_usu_tdd?: string;

  @ApiPropertyOptional({
    description: 'Número de documento de identidad',
    example: '12345678',
    maxLength: 15
  })
  @MaxLength(15, { message: 'El campo "Número de Documento" debe tener máximo 15 carácteres.' })
  @IsString({ message: 'El campo "Número de Documento" debe ser de tipo string.' })
  usu_usu_ndd?: string;

  @ApiPropertyOptional({
    description: 'Género o sexo del usuario',
    example: 'M',
    maxLength: 1
  })
  @MaxLength(1, { message: 'El campo "Sexo" debe tener máximo 1 carácter.' })
  @IsString({ message: 'El campo "Sexo" debe ser de tipo string.' })
  usu_usu_sex?: string;

  @ApiPropertyOptional({
    description: 'Número de teléfono de contacto',
    example: '+51987654321',
    maxLength: 12
  })
  @MaxLength(12, { message: 'El campo "Telefono" debe tener máximo 12 carácteres.' })
  @IsString({ message: 'El campo "Telefono" debe ser de tipo string.' })
  usu_usu_tel?: string;

  @ApiPropertyOptional({
    description: 'Fecha de nacimiento del usuario',
    example: '1990-05-15',
    maxLength: 10
  })
  @MaxLength(10, { message: 'El campo "Fecha de nacimiento" debe tener máximo 10 carácteres.' })
  @IsString({ message: 'El campo "Fecha de nacimiento" debe ser de tipo string.' })
  usu_usu_fnc?: string;

  @ApiPropertyOptional({
    description: 'Código de estado civil',
    example: '1'
  })
  @IsString({ message: 'El campo "Estado civil" debe ser de tipo string.' })
  usu_cod_esc?: string;

  @ApiPropertyOptional({
    description: 'Código de departamento de residencia',
    example: '15'
  })
  @IsString({ message: 'El campo "Departamento" debe ser de tipo string.' })
  usu_cod_dpt?: string;

  @ApiPropertyOptional({
    description: 'Código de provincia de residencia',
    example: '01'
  })
  @IsString({ message: 'El campo "Provincia" debe ser de tipo string.' })
  usu_cod_pvc?: string;

  @ApiPropertyOptional({
    description: 'Código de distrito de residencia',
    example: '01'
  })
  @IsString({ message: 'El campo "Distrito" debe ser de tipo string.' })
  usu_cod_dis?: string;

  @ApiPropertyOptional({
    description: 'Dirección domiciliaria',
    example: 'Av. Principal 123, Urb. Los Pinos',
    maxLength: 150
  })
  @MaxLength(150, { message: 'El campo "Dirección" debe tener máximo 150 carácteres.' })
  @IsString({ message: 'El campo "Dirección" debe ser de tipo string.' })
  usu_usu_dir?: string;

  @ApiProperty({
    description: 'Indica si cuenta con autorización (ej. términos y condiciones)',
    example: 'A-C-S',
    maxLength: 13
  })
  @MaxLength(13, { message: 'El campo "Autorización" debe tener máximo 13 carácteres.' })
  @IsString({ message: 'El campo "Autorización" debe ser de tipo string.' })
  @IsNotEmpty({ message: 'El campo "Autorización" no debe estar vacio.' })
  usu_usu_aut?: string;

  @ApiProperty({
    description: 'Estado de activación del usuario',
    example: 'S-N',
    maxLength: 1
  })
  @MaxLength(1, { message: 'El campo "Activación" debe tener máximo 1 carácter.' })
  @IsString({ message: 'El campo "Activación" debe ser de tipo string.' })
  @IsNotEmpty({ message: 'El campo "Activación" no debe estar vacio.' })
  usu_usu_act?: string;

  @ApiProperty({
    description: 'Estado de confirmación de cuenta',
    example: 'S-N',
    maxLength: 1
  })
  @MaxLength(1, { message: 'El campo "Confirmación" debe tener máximo 1 carácter.' })
  @IsString({ message: 'El campo "Confirmación" debe ser de tipo string.' })
  @IsNotEmpty({ message: 'El campo "Confirmación" no debe estar vacio.' })
  usu_usu_cof?: string;

  @ApiPropertyOptional({
    description: 'Código de validación o verificación',
    example: 'ABC123XYZ',
    maxLength: 21
  })
  @MaxLength(21, { message: 'El campo "Código" debe tener máximo 21 carácteres.' })
  @IsString({ message: 'El campo "Código" debe ser de tipo string.' })
  usu_usu_cod?: string;

  @ApiPropertyOptional({
    description: 'Tipo de plan asignado al usuario',
    example: 'f',
    maxLength: 1
  })
  @MaxLength(1, { message: 'El campo "Plan" debe tener máximo 1 carácteres.' })
  @IsString({ message: 'El campo "Plan" debe ser de tipo string.' })
  usu_usu_pln?: string;
}