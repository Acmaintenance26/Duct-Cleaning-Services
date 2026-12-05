import { Controller, Get, NotFoundException, Param, Query } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { paginationSchema } from "@duct/validation";
import { PrismaService } from "../database/prisma.service";
import { Public } from "../auth/roles";

@ApiTags("public")
@Public()
@Controller()
export class CatalogController {
  constructor(private readonly prisma: PrismaService) {}

  @Get("services")
  services() {
    return this.prisma.service.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" }, include: { category: true } });
  }

  @Get("services/:slug")
  async service(@Param("slug") slug: string) {
    const s = await this.prisma.service.findFirst({ where: { slug, isActive: true } });
    if (!s) throw new NotFoundException();
    return s;
  }

  @Get("locations")
  locations() {
    return this.prisma.location.findMany({ where: { isActive: true }, orderBy: { name: "asc" } });
  }

  @Get("locations/:slug")
  async location(@Param("slug") slug: string) {
    const l = await this.prisma.location.findFirst({ where: { slug, isActive: true } });
    if (!l) throw new NotFoundException();
    return l;
  }

  @Get("reviews")
  reviews() {
    return this.prisma.review.findMany({ where: { isApproved: true }, orderBy: { createdAt: "desc" }, take: 50 });
  }

  @Get("blog")
  async blog(@Query() q: unknown) {
    const { page, limit } = paginationSchema.parse(q);
    const where = { status: "PUBLISHED" as const };
    const [data, total] = await Promise.all([
      this.prisma.blogPost.findMany({ where, orderBy: { publishedAt: "desc" }, skip: (page - 1) * limit, take: limit, select: { slug: true, title: true, excerpt: true, publishedAt: true } }),
      this.prisma.blogPost.count({ where }),
    ]);
    return { data, meta: { page, limit, total } };
  }

  @Get("blog/:slug")
  async post(@Param("slug") slug: string) {
    const p = await this.prisma.blogPost.findFirst({ where: { slug, status: "PUBLISHED" } });
    if (!p) throw new NotFoundException();
    return p;
  }
}
