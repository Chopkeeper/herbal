import { Router } from 'express';
import { PurchaseOrder } from '../models/PurchaseOrder';
import { authMiddleware, roleMiddleware } from '../middleware';

const router = Router();

router.use(authMiddleware);

// Get all POs
router.get('/', async (req, res) => {
  try {
    const pos = await PurchaseOrder.findAll();
    res.json(pos);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch' });
  }
});

// Create PO
router.post('/', roleMiddleware(['Admin', 'Purchasing']), async (req, res) => {
  try {
    const po = await PurchaseOrder.create(req.body);
    res.status(201).json(po);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create PO' });
  }
});

// Update PO Status
router.put('/:id/status', roleMiddleware(['Admin', 'Purchasing', 'Warehouse']), async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await PurchaseOrder.update({ status }, { where: { id } });
    const updated = await PurchaseOrder.findByPk(id);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update PO status' });
  }
});

export default router;
