/* **Ordem de criação **

1- Migration para criar tabela (migration)
2- Executar a migration   (migration)
3- Model de category  (migration arquivo)
4- Criar as rotas   (index)
5- Criar o controller(routes)

 */
import * as Yup from 'yup';
import Category from '../models/Category.js';
import Procduts from '../models/Products.js';

class ProductsController {
  //CRIA PRODUTOS
  async store(request, response) {
    //exige nome e preço do produto
    const schema = Yup.object({
      name: Yup.string().required(),
      price: Yup.number().required(),
      category_id: Yup.string().required(),
      offer: Yup.boolean(),
    });
    //valida se o nome e o preço do produto foram informados
    try {
      schema.validateSync(request.body, { abortEarly: false });
    } catch (err) {
      return response.status(400).json({ error: err.errors });
    }

    const { name, price, category_id, offer } = request.body;
    const { filename } = request.file; //aqui é para pegar o arquivo que foi enviado, mas não está sendo usado

    try {
      const newProduct = await Procduts.create({
        name,
        price,
        category_id,
        path: filename,
        offer,
      });

      return response.status(201).json(newProduct);
    } catch (err) {
      console.log('MENSAGEM:', err.message);
      console.log('DETALHE:', err.parent?.message);
      return response.status(500).json({ error: err.message });
    }
  }
  //PARA ADICIONAR BOTAO DE EDITAR PRODUTOS
  async update(request, response) {
    //exige nome e preço do produto
    const schema = Yup.object({
      name: Yup.string(),
      price: Yup.number(),
      category_id: Yup.string(),
      offer: Yup.boolean(),
    });
    //valida se o nome e o preço do produto foram informados
    try {
      schema.validateSync(request.body, { abortEarly: false });
    } catch (err) {
      return response.status(400).json({ error: err.errors });
    }

    const { name, price, category_id, offer } = request.body;
    const { id } = request.params;

    //atualiza a imagem que chega do file
    let path;
    if (request.file) {
      const { filename } = request.file;
      path = filename;
    }

    await Procduts.update(
      {
        name,
        price,
        category_id,
        path,
        offer,
      },
      {
        where: { id },
      },
    );

    return response.status(200).json();
  }

  //METODO PARA LISTAR TODOS OS PRODUTOS
  async index(_request, response) {
    const products = await Procduts.findAll({
      include: {
        model: Category,
        as: 'category',
        attributes: ['id', 'name'],
      },
    });

    return response.status(200).json(products);
  }
}
export default new ProductsController();
