import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Animal } from './entities/animal.entity';
import { CreateAnimalDto } from './dtos/create-animal.dto';
import { UpdateAnimalDto } from './dtos/update-animal.dto';

@Injectable()
export class AnimalsService {
    constructor(
        @InjectRepository(Animal)
        private readonly animalRepository: Repository<Animal>,
    ) { }

    // 1. Crear un nuevo animal
    async create(createAnimalDto: CreateAnimalDto): Promise<Animal> {
        const animal = this.animalRepository.create(createAnimalDto);
        return await this.animalRepository.save(animal);
    }

    // 2. Obtener todos los animales
    async findAll(): Promise<Animal[]> {
        return await this.animalRepository.find({
            order: { id: 'ASC' },
        });
    }

    // 3. Obtener un animal por su ID
    async findOne(id: number): Promise<Animal> {
        const animal = await this.animalRepository.findOneBy({ id });
        if (!animal) {
            throw new NotFoundException(`Animal con ID ${id} no fue encontrado`);
        }
        return animal;
    }

    // 4. Actualizar un animal
    async update(id: number, updateAnimalDto: UpdateAnimalDto): Promise<Animal> {
        const animal = await this.animalRepository.preload({
            id,
            ...updateAnimalDto,
        });

        if (!animal) {
            throw new NotFoundException(`Animal con ID ${id} no fue encontrado para actualizar`);
        }

        return await this.animalRepository.save(animal);
    }

    // 5. Eliminar un animal
    async remove(id: number): Promise<{ message: string }> {
        const animal = await this.findOne(id);
        await this.animalRepository.remove(animal);
        return { message: `Animal con ID ${id} ha sido eliminado con éxito` };
    }
}