import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Episodio } from './episodio.entity';
import { Serie } from '../series/serie.entity';
import { EpisodiosService } from './episodios.service';
import { EpisodiosController } from './episodios.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Episodio, Serie])],
  controllers: [EpisodiosController],
  providers: [EpisodiosService],
})
export class EpisodiosModule {}
