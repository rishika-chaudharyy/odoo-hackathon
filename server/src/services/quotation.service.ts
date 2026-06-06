import { QuotationRepository } from '../repository/quotation.repository';
import { QuotationStatus } from '@prisma/client';

const quotationRepository = new QuotationRepository();

export class QuotationService {
  async submitQuotation(data: any) {
    // Check if vendor already submitted for this RFQ
    const existing = await quotationRepository.findByRfq(data.rfqId);
    if (existing.some(q => q.vendorId === data.vendorId)) {
      throw new Error('Quotation already submitted for this RFQ');
    }
    return quotationRepository.create(data);
  }

  async getQuotationsByRfq(rfqId: string) {
    return quotationRepository.findByRfq(rfqId);
  }

  async updateQuotationStatus(id: string, status: QuotationStatus) {
    return quotationRepository.updateStatus(id, status);
  }
}
