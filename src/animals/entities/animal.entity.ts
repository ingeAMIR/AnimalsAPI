import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity({ name: 'animals' })
export class Animal {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 100 })
    nombre: string;

    @Column({ type: 'varchar', length: 100 })
    especie: string;

    @Column({ type: 'varchar', length: 100, nullable: true })
    raza: string;

    @Column({ type: 'int' })
    edad: number;

    @Column({ type: 'float' })
    peso: number;

}
