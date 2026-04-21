import { Router } from 'express';
import { RawMaterial } from '../models';
import { authMiddleware, roleMiddleware } from '../middleware';

const router = Router();

router.use(authMiddleware);

// Get all materials
router.get('/', async (req, res) => {
  try {
    const materials = await RawMaterial.findAll();
    res.json(materials);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch' });
  }
});

// Create material
router.post('/', roleMiddleware(['Admin', 'Production', 'Warehouse']), async (req, res) => {
  try {
    const material = await RawMaterial.create(req.body);
    res.status(201).json(material);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create' });
  }
});

// Update material
router.put('/:id', roleMiddleware(['Admin', 'Production']), async (req, res) => {
  try {
    const { id } = req.params;
    await RawMaterial.update(req.body, { where: { id } });
    const updated = await RawMaterial.findByPk(id);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update' });
  }
});

// Delete material
router.delete('/:id', roleMiddleware(['Admin']), async (req, res) => {
  try {
    const { id } = req.params;
    await RawMaterial.destroy({ where: { id } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete' });
  }
});

export default router;
