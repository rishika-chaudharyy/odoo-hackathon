import { Request, Response } from 'express';
import { VendorService } from '../services/vendor.service';

const vendorService = new VendorService();

export class VendorController {
  static async getAll(req: Request, res: Response) {
    try {
      const vendors = await vendorService.getAllVendors();
      res.json({ success: true, data: vendors });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getOne(req: Request, res: Response) {
    try {
      const vendor = await vendorService.getVendorById(req.params.id as string);
      if (!vendor) return res.status(404).json({ success: false, message: 'Vendor not found' });
      res.json({ success: true, data: vendor });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const vendor = await vendorService.createVendor(req.body);
      res.status(201).json({ success: true, data: vendor });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
}
