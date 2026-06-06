import { Request, Response } from 'express';
import { QuotationService } from '../services/quotation.service';

const quotationService = new QuotationService();

export class QuotationController {
  async submit(req: Request, res: Response) {
    try {
      const quotation = await quotationService.submitQuotation(req.body);
      res.status(201).json(quotation);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async getByRfq(req: Request, res: Response) {
    try {
      const quotations = await quotationService.getQuotationsByRfq(req.params.rfqId as string);
      res.json(quotations);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async setStatus(req: Request, res: Response) {
    try {
      const quotation = await quotationService.updateQuotationStatus(req.params.id as string, req.body.status);
      res.json(quotation);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}
