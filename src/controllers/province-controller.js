import { Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import ProvinceService from '../services/province-service.js';
import { NotFoundError, ValidationError } from '../helpers/app-errors.js';

const ProvinceRouter = Router();
const service = new ProvinceService();

// ─────────────────────────────────────────────────────────────
// GET /api/province
// ─────────────────────────────────────────────────────────────
ProvinceRouter.get('/', async (req, res) => {
  try {
    const data = await service.getAllAsync();
    res.status(StatusCodes.OK).json(data);
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: error.message });
  }
});

// ─────────────────────────────────────────────────────────────
// GET /api/province/:id
// → 200 si existe | 404 si no existe
// ─────────────────────────────────────────────────────────────
ProvinceRouter.get('/:id', async (req, res) => {
  try {
    const data = await service.getByIdAsync(req.params.id);
    res.status(StatusCodes.OK).json(data);
  } catch (error) {
    if (error instanceof NotFoundError)
      return res.status(StatusCodes.NOT_FOUND).json({ message: error.message });
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: error.message });
  }
});

// ─────────────────────────────────────────────────────────────
// POST /api/province
// → 201 si se creó | 400 si hay errores de validación
// ─────────────────────────────────────────────────────────────
ProvinceRouter.post('/', async (req, res) => {
  try {
    const data = await service.createAsync(req.body);
    res.status(StatusCodes.CREATED).json(data);
  } catch (error) {
    if (error instanceof ValidationError)
      return res.status(StatusCodes.BAD_REQUEST).json({ errors: error.errors });
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: error.message });
  }
});

// ─────────────────────────────────────────────────────────────
// PUT /api/province
// → 200 si se actualizó | 404 si no existe | 400 si hay errores de validación
// ─────────────────────────────────────────────────────────────
ProvinceRouter.put('/', async (req, res) => {
  try {
    const data = await service.updateAsync(req.body);
    res.status(StatusCodes.CREATED).json(data);
  } catch (error) {
    if (error instanceof NotFoundError)
      return res.status(StatusCodes.NOT_FOUND).json({ message: error.message });
    if (error instanceof ValidationError)
      return res.status(StatusCodes.BAD_REQUEST).json({ errors: error.errors });
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: error.message });
  }
});

// ─────────────────────────────────────────────────────────────
// DELETE /api/province/:id
// → 200 si se eliminó | 404 si no existe
// ─────────────────────────────────────────────────────────────
ProvinceRouter.delete('/:id', async (req, res) => {
  try {
    await service.deleteByIdAsync(req.params.id);
    res.status(StatusCodes.OK).json({ message: 'Provincia eliminada correctamente.' });
  } catch (error) {
    if (error instanceof NotFoundError)
      return res.status(StatusCodes.NOT_FOUND).json({ message: error.message });
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: error.message });
  }
});

export default ProvinceRouter;
