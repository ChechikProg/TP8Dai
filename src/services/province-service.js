import ProvinceRepository from '../repositories/province-repository.js';
import { validateProvince } from '../helpers/validaciones-helper.js';
import { NotFoundError, ValidationError } from '../helpers/app-errors.js';

const repo = new ProvinceRepository();

export default class ProvinceService {

  getAllAsync = async () => {
    return await repo.getAllAsync();
  }

  getByIdAsync = async (id) => {
    const province = await repo.getByIdAsync(id);
    if (!province) throw new NotFoundError(`No existe una provincia con id ${id}.`);
    return province;
  }

  createAsync = async (province) => {
    const errors = validateProvince(province);
    if (errors.length > 0) throw new ValidationError(errors);
    return await repo.createAsync(province);
  }

  updateAsync = async (province) => {
    const errors = validateProvince(province);
    if (errors.length > 0) throw new ValidationError(errors);

    const updated = await repo.updateAsync(province);
    if (!updated) throw new NotFoundError(`No existe una provincia con id ${province.id}.`);
    return updated;
  }

  deleteByIdAsync = async (id) => {
    const deleted = await repo.deleteByIdAsync(id);
    if (!deleted) throw new NotFoundError(`No existe una provincia con id ${id}.`);
    return deleted;
  }
}
