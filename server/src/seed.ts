import { PrismaClient, Role, RFQStatus, QuotationStatus, POStatus, InvoiceStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('Password123', 12);

  console.log('Cleaning up database...');
  // Delete in order to avoid FK constraints
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.purchaseOrder.deleteMany();
  await prisma.quotationItem.deleteMany();
  await prisma.quotation.deleteMany();
  await prisma.rFQItem.deleteMany();
  await prisma.rFQ.deleteMany();
  await prisma.user.deleteMany();
  await prisma.vendor.deleteMany();

  console.log('Seeding Users...');
  const users = [
    { email: 'admin@vendorbridge.com', name: 'Admin User', role: Role.ADMIN },
    { email: 'procurement@vendorbridge.com', name: 'Sourcing Expert', role: Role.PROCUREMENT_OFFICER },
    { email: 'manager@vendorbridge.com', name: 'Finance Manager', role: Role.MANAGER },
    { email: 'vendor@vendorbridge.com', name: 'Main Supplier Co.', role: Role.VENDOR },
  ];

  const dbUsers = [];
  for (const user of users) {
    dbUsers.push(await prisma.user.create({ data: { ...user, password } }));
  }

  const adminId = dbUsers[0].id;
  const procOfficerId = dbUsers[1].id;
  const managerId = dbUsers[2].id;

  console.log('Seeding Vendors...');
  const vendors = [
    { name: 'TechSolutions Inc.', contactEmail: 'contact@techsolutions.com', status: 'ACTIVE', performanceScore: 4.8, ranking: 1 },
    { name: 'Global Logistics', contactEmail: 'info@globallogistics.com', status: 'ACTIVE', performanceScore: 4.2, ranking: 2 },
    { name: 'Modern Office', contactEmail: 'sales@modernoffice.net', status: 'ACTIVE', performanceScore: 3.5, ranking: 4 },
  ];

  const dbVendors = [];
  for (const v of vendors) {
    dbVendors.push(await prisma.vendor.create({ data: v }));
  }

  console.log('Seeding RFQs...');
  const rfq1 = await prisma.rFQ.create({
    data: {
      title: 'Q1 Laptop Refresh',
      description: 'Annual laptop replacement for the engineering department',
      deadline: new Date('2026-03-01'),
      status: RFQStatus.CLOSED,
      createdById: procOfficerId,
      items: {
        create: [
          { description: 'MacBook Pro 16"', quantity: 10, unit: 'Units' },
          { description: 'Dell Precision 5000', quantity: 5, unit: 'Units' }
        ]
      }
    }
  });

  const rfq2 = await prisma.rFQ.create({
    data: {
      title: 'Conference Room AV Setup',
      description: 'Major upgrade for the board room video conferencing system',
      deadline: new Date('2026-12-15'),
      status: RFQStatus.PUBLISHED,
      createdById: adminId,
      items: {
        create: [
          { description: '4K Display 85 inch', quantity: 2, unit: 'Units' }
        ]
      }
    }
  });

  console.log('Seeding Quotations & POs...');
  const q1 = await prisma.quotation.create({
    data: {
      rfqId: rfq1.id,
      vendorId: dbVendors[0].id,
      totalPrice: 45000,
      deliveryDate: new Date('2026-03-15'),
      status: QuotationStatus.ACCEPTED,
      items: {
        create: [
          { description: 'MacBook Pro 16"', quantity: 10, unitPrice: 3000, totalPrice: 30000 },
          { description: 'Dell Precision 5000', quantity: 5, unitPrice: 3000, totalPrice: 15000 }
        ]
      }
    }
  });

  const po1 = await prisma.purchaseOrder.create({
    data: {
      poNumber: 'PO-2026-001',
      quotationId: q1.id,
      totalAmount: 45000,
      status: POStatus.APPROVED,
      approvedById: managerId
    }
  });

  await prisma.invoice.create({
    data: {
      invoiceNumber: 'INV-4421',
      poId: po1.id,
      amount: 45000,
      status: InvoiceStatus.PAID,
      dueDate: new Date('2026-04-15'),
      paymentDate: new Date('2026-04-10')
    }
  });

  console.log('Seeding Audit Logs...');
  await prisma.auditLog.create({
    data: {
      action: 'PO_APPROVED',
      targetType: 'PURCHASE_ORDER',
      targetId: po1.id,
      userId: managerId,
      details: { message: 'Approved via Manager Dashboard' }
    }
  });

  console.log('Rich seed data created successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
