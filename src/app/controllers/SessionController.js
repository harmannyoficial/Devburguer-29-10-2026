/* **Ordem de criação **

1- Migration para criar tabela (migration)
2- Executar a migration   (migration)
3- Model de category  (migration arquivo)
4- Criar as rotas   (index)
5- Criar o controller(routes)

 */

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as Yup from "yup";
import authconfig from "../../config/auth.js";
import User from "../models/User.js";

//CONTROLE DE ACESSO DO USUARIO JÁ CADASTRADO NO BANCO DE DADOS
class SessionController {
  //exige email e senha do usuario
  async store(request, response) {
    const schema = Yup.object({
      email: Yup.string().email().required(),
      password: Yup.string().min(6).required(),
    });
    // mensagem que se repete
    const errorMessage = () => {
      return response.status(400).json({ error: "email ou senha incorreto" });
    };

    //Confere se email e senha estao corretos
    const isValid = await schema.isValid(request.body, { strict: true });
    if (!isValid) {
      return errorMessage();
    }

    //valida se existe o email e a senha do usuario
    const { email, password } = request.body;
    const existingUser = await User.findOne({
      where: {
        email,
      },
    });
    if (!existingUser) {
      return errorMessage();
    }

    //compara a senha do usuario
    const ispasswordCorrect = await bcrypt.compare(
      password,
      existingUser.password_hash,
    );
    //se a senha estiver incorreta pertmite acesso
    if (!ispasswordCorrect) {
      return errorMessage();
    }
    //gera o token de acesso do usuario
    const token = jwt.sign(
      {
        id: existingUser.id,
        admin: existingUser.admin,
        name: existingUser.name,
      },
      authconfig.secret,
      {
        expiresIn: authconfig.expiresin,
      },
    );

    return response.status(200).json({
      id: existingUser.id,
      name: existingUser.name,
      email: existingUser.email,
      admin: existingUser.admin,
      token,
    });
  }
}

export default new SessionController();
