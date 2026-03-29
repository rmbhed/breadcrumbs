import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RecipeSourceModule } from './recipe-source/recipe-source.module';
import { RecipeModule } from './recipe/recipe.module';
import { HouseholdMemberModule } from './household-member/household-member.module';
import { IngredientModule } from './ingredient/ingredient.module';
import { RecipeIngredientModule } from './recipe-ingredient/recipe-ingredient.module';
import { DinnerLogModule } from './dinner-log/dinner-log.module';
import { EaterRatingModule } from './eater-rating/eater-rating.module';
import { DigestReportModule } from './digest-report/digest-report.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get('DB_USER'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true,
        autoLoadEntities: true,
        ssl: configService.get('DB_SSL') === 'true' ? {
          rejectUnauthorized: false,
        } : false,
      }),
      inject: [ConfigService],
    }),
    RecipeSourceModule,
    RecipeModule,
    HouseholdMemberModule,
    IngredientModule,
    RecipeIngredientModule,
    DinnerLogModule,
    EaterRatingModule,
    DigestReportModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
