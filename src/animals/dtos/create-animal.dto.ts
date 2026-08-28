import { IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, Min } from 'class-validator';

export class CreateAnimalDto {
    @IsString({ message: 'El nombre debe ser un texto' })
    @IsNotEmpty({ message: 'El nombre es obligatorio' })
    nombre: string;

    @IsString({ message: 'La especie debe ser un texto' })
    @IsNotEmpty({ message: 'La especie es obligatoria' })
    especie: string;

    @IsString({ message: 'La raza debe ser un texto' })
    @IsOptional()
    raza?: string;

    @IsNumber({}, { message: 'La edad debe ser un número' })
    @Min(0, { message: 'La edad no puede ser negativa' })
    edad: number;

    @IsNumber({}, { message: 'El peso debe ser un número' })
    @IsPositive({ message: 'El peso debe ser mayor a 0' })
    peso: number;
}