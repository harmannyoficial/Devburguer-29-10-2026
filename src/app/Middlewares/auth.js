import jwt from 'jsonwebtoken';
import authConfig from '../../config/auth.js';

const authMiddlewares = (request, response, next) => {
  console.log(request.headers);
  const authToken = request.headers.authorization;
  if (!authToken) {
    return response.status(401).json({ erro: 'token not provided' });
  }
  const token = authToken.split(' ')[1];

  try {
    jwt.verify(token, authConfig.secret, (error, decoded) => {
      if (error) {
        throw Error();
      }

      request.userId = decoded.id;
      request.userIsAdmin = decoded.admin;
      request.userName = decoded.name;
    });
  } catch (_erro) {
    return response.status(401).json({ erro: 'token invalid' });
  }

  return next();
};

export default authMiddlewares;
