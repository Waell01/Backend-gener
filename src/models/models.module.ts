import { Module } from '@nestjs/common';
import { ModelsService } from './models.service';
import { ModelsController } from './models.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    PrismaModule,
    PassportModule,
    // Importez ici JwtModule pour que le JwtAuthGuard fonctionne dans ce module
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'votre_cle_secrete',
      signOptions: { expiresIn: '60m' },
    }),
  ],
  controllers: [ModelsController],
  providers: [ModelsService],
})
export class ModelsModule {}