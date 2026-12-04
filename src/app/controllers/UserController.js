/*  Controller é usado para controlar acesso do usuarios 

store - cria usuario , dados ou recursos 
index - lista todos os dados  (tras todos os usuarios ou produtos)
show - lista os dados expecificos (traz usuarios e produtos especificos )
update - atualiza dados 
delete - deleta informações e dados 


/* **Ordem de criação **

1- Migration para criar tabela (migration)
2- Executar a migration   (migration)
3- Model de category  (migration arquivo)
4- Criar as rotas   (index)
5- Criar o controller(routes)

 */

import bcrypt from 'bcrypt';
import { v4 } from 'uuid';
import * as Yup from 'yup';
import User from '../models/User.js';

//CRIAR CADASTRO DE USUARIO
class UserController {
  async store(request, response) {
    //exige nome, email e senha do usuario
    const schema = Yup.object({
      name: Yup.string().required(),
      email: Yup.string().email().required(),
      password: Yup.string().min(3).required(),
      admin: Yup.boolean(),
    });
    //valida se o nome, email e senha do usuario foram informado corretamente
    try {
      schema.validateSync(request.body, { abortEarly: false, strict: true });
    } catch (err) {
      return response.status(400).json({ error: err.errors });
    }

    const { name, email, password, admin } = request.body;
    //verifica se o email do usuario ja existe no banco de dados
    const existingUser = await User.findOne({
      where: {
        email,
      },
    });

    if (existingUser) {
      return response
        .status(400)
        .json({ mensagem: ' Este E-mail de usuário já extiste ' });
    }
    //criptografa a senha do usuario para salvar no banco de dados
    const password_hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      id: v4(),
      name,
      email,
      password_hash,
      admin,
    });

    return response.status(201).json({
      id: user.id,
      name: user.name,
      email: user.email,
      admin: user.admin,
    });
  }
}

export default new UserController();
