/* CONTROLE DE DADOS E CRIAÇÃO DO QUE É 
ENVIADO PARA O MONGO. MONGO É RESPONSAVEL PARA ARMAZENAR 
SOMENTE OS PEDIDOS REALIZADOS  */

import * as Yup from 'yup';

import Category from '../models/Category.js';
import Products from '../models/Products.js';
import Order from '../schemas/Order.js';

class OrderController {
  //CRIAÇÃO DE PEDIDOS
  async store(request, response) {
    //exige nome e preço do produto verificação
    const schema = Yup.object({
      products: Yup.array().of(
        Yup.object({
          id: Yup.number().required(),
          quantity: Yup.number().required(),
        }),
      ),
    });
    //valida se o nome e o preço do produto foram informados
    try {
      schema.validateSync(request.body, { abortEarly: false, strict: true });
    } catch (err) {
      return response.status(400).json({ error: err.errors });
    }
    const { userId, userName } = request;
    const { products } = request.body;

    const productIds = products.map((product) => product.id);

    const findedProduct = await Products.findAll({
      where: {
        id: productIds,
      },
      include: {
        model: Category,
        as: 'category',
        attributes: ['name'],
      },
    });

    const mapedProduct = findedProduct.map((product) => {
      const quantity = products.find((p) => p.id === product.id).quantity;
      const newProduct = {
        id: product.id,
        name: product.name,
        price: product.price,
        url: product.url,
        category: product.category.name,
        quantity,
      };
      return newProduct;
    });

    const order = {
      user: {
        id: userId,
        name: userName,
      },
      products: mapedProduct,
      status: 'Pedido realizado',
    };

    const newOrder = await Order.create(order);

    return response.status(201).json(newOrder);
  }
  //ATUALIZAÇÃO DE PEDIDOS
  async update(request, response) {
    const schema = Yup.object({
      status: Yup.string().required(),
    });

    //valida se teve alterações no pedido
    try {
      schema.validateSync(request.body, { abortEarly: false, strict: true });
    } catch (err) {
      return response.status(400).json({ error: err.errors });
    }
    const { status } = request.body;
    const { id } = request.params;
    try {
      await Order.updateOne({ _id: id }, { status });
    } catch (err) {
      return response.status(400).json({ error: err.menssage });
    }

    return response
      .status(200)
      .json({ menssage: 'status update successfully' });
  }
  //LISTAGEM DE TODOS OS PEDIDOS
  async index(_request, response) {
    const orders = await Order.find();
    return response.status(200).json(orders);
  }
}
export default new OrderController();
