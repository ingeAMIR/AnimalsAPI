import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    ParseIntPipe,
    HttpCode,
    HttpStatus,
} from '@nestjs/common';
import { AnimalsService } from './animals.service';
import { CreateAnimalDto } from './dtos/create-animal.dto';
import { UpdateAnimalDto } from './dtos/update-animal.dto';

@Controller('animals')
export class AnimalsController {
    constructor(private readonly animalsService: AnimalsService) { }

    // 1. POST /animals -> Crear un animal
    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() createAnimalDto: CreateAnimalDto) {
        return this.animalsService.create(createAnimalDto);
    }

    // 2. GET /animals -> Obtener todos los animales
    @Get()
    findAll() {
        return this.animalsService.findAll();
    }

    // 3. GET /animals/:id -> Obtener un animal por su ID
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.animalsService.findOne(id);
    }

    // 4. PATCH /animals/:id -> Actualizar un animal por su ID
    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateAnimalDto: UpdateAnimalDto,
    ) {
        return this.animalsService.update(id, updateAnimalDto);
    }

    // 5. DELETE /animals/:id -> Eliminar un animal por su ID
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.animalsService.remove(id);
    }
}