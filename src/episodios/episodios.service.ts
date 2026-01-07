import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Episodio } from './episodio.entity';
import { Serie } from '../series/serie.entity';
import { CreateEpisodioDto } from './dto/create-episodio.dto';

@Injectable()
export class EpisodiosService {
  constructor(
    @InjectRepository(Episodio)
    private episodioRepo: Repository<Episodio>,
    @InjectRepository(Serie)
    private serieRepo: Repository<Serie>,
  ) {}

  async create(dto: CreateEpisodioDto) {
    const serie = await this.serieRepo.findOne({
      where: { id: dto.serieId },
    });

    if (!serie) {
      throw new NotFoundException('Serie no encontrada');
    }

    return await this.episodioRepo.save({
      titulo: dto.titulo,
      duracion: dto.duracion,
      numeroCapitulo: dto.numeroCapitulo,
      serie,
    });
  }

  async findAll() {
    return await this.episodioRepo.find({
      relations: ['serie'],
    });
  }

  async remove(id: number) {
    const result = await this.episodioRepo.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException('Episodio no encontrado');
    }

    return { message: 'Episodio eliminado' };
  }
}
