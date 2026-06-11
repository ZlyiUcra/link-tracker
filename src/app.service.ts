import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from './infra/prisma/prisma.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly configService: ConfigService,
  ) {}
  async getLinkByShortCode(code: string) {
    const link = await this.prismaService.link.findUnique({
      where: {
        shortCode: code,
      },
    });
    if (!link) throw new NotFoundException('Link was not found!');
    return link;
  }
  async trackClick(code: string, ipAddress: string, userAgent: string) {
    const link = await this.getLinkByShortCode(code);
    await this.prismaService.click.create({
      data: {
        ipAddress,
        userAgent,
        link: {
          connect: {
            id: link.id,
          },
        },
      },
    });
  }
}
