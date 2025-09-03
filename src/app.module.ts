import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './prisma/prisma.service';
import { UsersService } from './users/users.service';
import { PrismaModule } from './prisma/prisma.module';
import { ProjectsModule } from './projects/projects.module';
import { ModelsModule } from './models/models.module';
import { FieldsModule } from './models/fields/fields.module';
import { RoutesModule } from './routes/routes.module';
import { IntegrationsModule } from './integrations/integrations.module';

@Module({
  imports: [AuthModule, PrismaModule,ProjectsModule,ModelsModule,FieldsModule,RoutesModule,IntegrationsModule],
  controllers: [AppController],
  providers: [AppService, PrismaService, UsersService],
})
export class AppModule {}
