import { Body, Controller, Get, NotFoundException, Post } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { estimateInputSchema, type EstimateInput } from "@duct/validation";
import { QUOTE_REQUIRED_MESSAGE } from "@duct/shared-types";
import { PrismaService } from "../database/prisma.service";
import { Public } from "../auth/roles";
import { ZodPipe } from "../common/zod.pipe";
import { calculateEstimate, type RuleLike } from "../pricing/pricing.engine";

@ApiTags("public")
@Public()
@Controller()
export class QuotesController {
  constructor(private readonly prisma: PrismaService) {}

  private async rulesFor(serviceId: string): Promise<RuleLike[]> {
    const rows = await this.prisma.pricingRule.findMany({ where: { serviceId, isActive: true } });
    return rows.map((r) => ({
      id: r.id,
      serviceId: r.serviceId,
      propertyType: r.propertyType,
      method: r.method,
      unitPriceAed: Number(r.unitPriceAed),
      minimumAed: r.minimumAed === null ? null : Number(r.minimumAed),
      isAddOn: r.isAddOn,
      label: r.label,
      isActive: r.isActive,
    }));
  }

  @Get("pricing/rules")
  async publicRules() {
    const rules = await this.prisma.pricingRule.findMany({ where: { isActive: true, isAddOn: true }, select: { id: true, serviceId: true, label: true } });
    return { addOns: rules };
  }

  @Post("quotes/estimate")
  async estimate(@Body(new ZodPipe(estimateInputSchema)) input: EstimateInput) {
    const service = await this.prisma.service.findFirst({ where: { slug: input.serviceSlug, isActive: true } });
    if (!service) throw new NotFoundException("Service not found");
    const rules = await this.rulesFor(service.id);
    if (rules.length === 0) return { mode: "QUOTE_REQUIRED", message: QUOTE_REQUIRED_MESSAGE };
    return calculateEstimate(input, service.id, rules);
  }
}
