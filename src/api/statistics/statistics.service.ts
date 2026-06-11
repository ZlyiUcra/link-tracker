import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infra/prisma/prisma.service';
import { UAParser } from 'ua-parser-js';
import { lookup } from 'geoip-country';
import { formatName } from '../../common/utils';

@Injectable()
export class StatisticsService {
  private readonly parser: UAParser;

  constructor(private readonly prismaService: PrismaService) {
    this.parser = new UAParser();
  }

  async getBrowserStats(id: string) {
    const clicks = await this.getClicks(id);
    const stats = clicks.reduce<Record<string, number>>((acc, click) => {
      const { browser } = this.getBrowserByUserAgent(click.userAgent);

      acc[browser] = (acc[browser] ?? 0) + 1;
      return acc;
    }, {});

    return stats;
  }

  async getCountryStats(id: string) {
    const clicks = await this.getClicks(id);
    const stats = clicks.reduce<Record<string, number>>((acc, click) => {
      const { country } = this.getCountryByIp(click.ipAddress);

      acc[country] = (acc[country] ?? 0) + 1;
      return acc;
    }, {});

    return stats;
  }

  private async getClicks(linkId: string) {
    const clicks = await this.prismaService.click.findMany({
      where: {
        linkId,
      },
    });
    return clicks;
  }
  private getBrowserByUserAgent(userAgent: string) {
    this.parser.setUA(userAgent);

    const result = this.parser.getResult();
    return { browser: formatName(result.browser.name ?? '') };
  }
  private getCountryByIp(ip: string) {
    const geo = lookup(ip);
    return { country: formatName(geo?.name ?? '') };
  }
}
