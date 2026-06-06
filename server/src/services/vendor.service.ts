import { VendorRepository } from '../repository/vendor.repository';

const vendorRepository = new VendorRepository();

export class VendorService {
  async getAllVendors() {
    return vendorRepository.findAll();
  }

  async getVendorById(id: string) {
    return vendorRepository.findById(id);
  }

  async createVendor(data: any) {
    return vendorRepository.create(data);
  }

  async updateVendorPerformance(id: string, score: number) {
    const updated = await vendorRepository.update(id, { performanceScore: score });
    await this.updateVendorRankings();
    return updated;
  }

  async updateVendorRankings() {
    const vendors = await vendorRepository.findAll();
    // Sort vendors by performance score descending
    const sorted = vendors.sort((a, b) => b.performanceScore - a.performanceScore);
    
    // Update rankings in database
    for (let i = 0; i < sorted.length; i++) {
      await vendorRepository.update(sorted[i].id, { ranking: i + 1 });
    }
  }
}
