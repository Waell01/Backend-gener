import { Module } from '@nestjs/common';
import { RoutesService } from './routes.service';
import { RoutesController } from './routes.controller';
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
  controllers: [RoutesController],
  providers: [RoutesService],
})
export class RoutesModule {}