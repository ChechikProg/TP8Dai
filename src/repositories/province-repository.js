import { Client } from 'pg';
import DBConfig from '../configs/db-config.js';
import LogHelper from '../helpers/log-helper.js';

export default class ProvinceRepository {

  getAllAsync = async () => {
    const client = new Client(DBConfig);
    try {
      await client.connect();
      const result = await client.query('SELECT * FROM provinces ORDER BY id');
      return result.rows;
    } catch (error) {
      LogHelper.logError(error);
      throw error; // Re-lanzamos para que el controller devuelva 500
    } finally {
      await client.end(); // Se ejecuta siempre, haya error o no
    }
  }

  getByIdAsync = async (id) => {
    const client = new Client(DBConfig);
    try {
      await client.connect();
      const result = await client.query('SELECT * FROM provinces WHERE id=$1', [id]);
      // Retorna el objeto si existe, o null si no hay filas
      return result.rows.length > 0 ? result.rows[0] : null;
    } catch (error) {
      LogHelper.logError(error);
      throw error;
    } finally {
      await client.end();
    }
  }

  createAsync = async (province) => {
    const client = new Client(DBConfig);
    try {
      await client.connect();
      const sql = `
        INSERT INTO provinces (name, full_name, latitude, longitude, display_order)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
      `;
      const values = [
        province.name,
        province.full_name,
        province.latitude,
        province.longitude,
        province.display_order,
      ];
      const result = await client.query(sql, values);
      return result.rows[0]; // Devuelve la fila recién insertada con su nuevo id
    } catch (error) {
      LogHelper.logError(error);
      throw error;
    } finally {
      await client.end();
    }
  }

  updateAsync = async (province) => {
    const client = new Client(DBConfig);
    try {
      await client.connect();
      const sql = `
        UPDATE provinces
        SET name=$1, full_name=$2, latitude=$3, longitude=$4, display_order=$5
        WHERE id=$6
        RETURNING *
      `;
      const values = [
        province.name,
        province.full_name,
        province.latitude,
        province.longitude,
        province.display_order,
        province.id,
      ];
      const result = await client.query(sql, values);
      // Si no hubo filas afectadas, el id no existía → retorna null
      return result.rows.length > 0 ? result.rows[0] : null;
    } catch (error) {
      LogHelper.logError(error);
      throw error;
    } finally {
      await client.end();
    }
  }

  deleteByIdAsync = async (id) => {
    const client = new Client(DBConfig);
    try {
      await client.connect();
      const result = await client.query(
        'DELETE FROM provinces WHERE id=$1 RETURNING *',
        [id]
      );
      // Si no hubo filas afectadas, el id no existía → retorna null
      return result.rows.length > 0 ? result.rows[0] : null;
    } catch (error) {
      LogHelper.logError(error);
      throw error;
    } finally {
      await client.end();
    }
  }
}
