import { Module } from '@nestjs/common';
import { ProjectOptionsService } from './project-options.service';
import { ProjectOptionsController } from './project-options.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    PrismaModule,
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'votre_cle_secrete',
      signOptions: { expiresIn: '60m' },
    }),
  ],
  controllers: [ProjectOptionsController],
  providers: [ProjectOptionsService],
})
export class ProjectOptionsModule {}