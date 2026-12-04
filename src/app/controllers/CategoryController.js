/* **Ordem de criação **

1- Migration para criar tabela (migration)
2- Executar a migration   (migration)
3- Model de category  (migration arquivo)
4- Criar as rotas   (index)
5- Criar o controller(routes)

 */
import * as Yup from 'yup';
import Category from '../models/Category.js';

class CategoryController {
  //CRIAR CATEGORIAS
  async store(request, response) {
    //exige nome e preço do produto
    const schema = Yup.object({
      name: Yup.string().required(),
    });
    //valida se o nome da categoria foram informados
    try {
      schema.validateSync(request.body, { abortEarly: false });
    } catch (err) {
      return response.status(400).json({ error: err.errors });
    }

    const { name } = request.body;
    const { filename } = request.file;

    //validação de categorias existentes
    const existingCategory = await Category.findOne({
      where: {
        name,
      },
    });
    if (existingCategory) {
      return response.status(400).json({ error: 'category already exists' });
    }

    //criar categoria
    try {
      const newCategory = await Category.create({
        name,
        path: filename,
      });

      return response.status(201).json(newCategory);
    } catch (err) {
      console.log('MENSAGEM:', err.message);
      console.log('DETALHE:', err.parent?.message);
      return response.status(500).json({ error: err.message });
    }
  }

  //EDITAR CATEGORIA
  async update(request, response) {
    //exige nome da categoria 
    const schema = Yup.object({
      name: Yup.string(),
    });
    //valida se a categoria foi alterada 
    try {
      schema.validateSync(request.body, { abortEarly: false });
    } catch (err) {
      return response.status(400).json({ error: err.errors });
    }

    const { name } = request.body;
    const { id } = request.params;

    let path;
    if (request.file) {
      const { filename } = request.file;
      path = filename;
    }

    //validação de categorias existentes
    const existingCategory = await Category.findOne({
      where: {
        name,
      },
    });

    if (existingCategory) {
      return response.status(400).json({ error: 'category already exists' });
    }

    //criar categoria nova categoria 

    await Category.update(
      {
        name,
        path,
      },
      {
        where: {
          id,
        },
      },
    );

    return response.status(201).json();
  }

  //METODO PARA LISTAR TODAS AS CATEGORIA 
  async index(_request, response) {
    const categories = await Category.findAll();

    return response.status(200).json(categories);
  }
}
export default new CategoryController();
