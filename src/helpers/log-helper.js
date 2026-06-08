import 'dotenv/config';
import fs from 'fs';

class LogHelper {
  constructor() {
    this.filePath            = process.env.LOG_FILE_PATH;
    this.fileName            = process.env.LOG_FILE_NAME;
    this.logToFileEnabled    = process.env.LOG_TO_FILE_ENABLED?.toLowerCase() === 'true';
    this.logToConsoleEnabled = process.env.LOG_TO_CONSOLE_ENABLED?.toLowerCase() === 'true';
  }

  /**
   * Registra un error en consola y/o en archivo de log,
   * según la configuración del .env.
   * @param {Error} errorObject
   */
  logError = (errorObject) => {
    const timestamp = new Date().toISOString();
    const msg = `${timestamp}: error - ${errorObject.message}\nStack Trace:\n${errorObject.stack}\n\n`;

    if (this.logToConsoleEnabled) {
      console.error(msg);
    }

    if (this.logToFileEnabled) {
      // Crea la carpeta si no existe
      if (!fs.existsSync(this.filePath)) {
        fs.mkdirSync(this.filePath, { recursive: true });
      }
      fs.appendFileSync(this.filePath + this.fileName, msg);
    }
  }
}

// Exportamos una única instancia (patrón Singleton)
export default new LogHelper();
