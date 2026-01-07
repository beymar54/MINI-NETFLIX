import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Serie } from './serie.entity';
import { CreateSerieDto } from './dto/create-serie.dto';
import { UpdateSerieDto } from './dto/update-serie.dto';

@Injectable()
export class SeriesService {
  constructor(
    @InjectRepository(Serie)
    private serieRepo: Repository<Serie>,
  ) {}

  async create(dto: CreateSerieDto) {
    return await this.serieRepo.save(dto);
  }

  async findAll() {
    return await this.serieRepo.find({
      relations: ['episodios'],
    });
  }

  async findOne(id: number) {
    const serie = await this.serieRepo.findOne({
      where: { id },
      relations: ['episodios'],
    });

    if (!serie) {
      throw new NotFoundException('Serie no encontrada');
    }

    return serie;
  }

  async update(id: number, dto: UpdateSerieDto) {
    const result = await this.serieRepo.update(id, dto);

    if (result.affected === 0) {
      throw new NotFoundException('Serie no encontrada');
    }

    return this.findOne(id);
  }

  async remove(id: number) {
    const result = await this.serieRepo.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException('Serie no encontrada');
    }

    return { message: 'Serie eliminada correctamente' };
  }
}
