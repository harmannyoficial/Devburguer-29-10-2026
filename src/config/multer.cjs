const multer = require('multer');
const { resolve } = require('node:path');
const { v4 } = require('uuid');

//salvar as imagens na pasta uploads
module.exports = {
  storage: multer.diskStorage({
    destination: resolve(__dirname, '..', '..', 'uploads'),
    filename: (_request, file, callback) => {
      //id para imagens poder se repetir
      const uniqueName = v4().concat(`-${file.originalname}`);
      return callback(null, uniqueName);
    },
  }),
};
