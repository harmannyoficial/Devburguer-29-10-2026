import Sequelize, { Model } from 'sequelize';

//define as tabelhas de produtos no banco de dados
class Products extends Model {
  static init(sequelize) {
    super.init(
      {
        name: Sequelize.STRING,
        price: Sequelize.INTEGER,
        path: Sequelize.STRING,
        offer: Sequelize.BOOLEAN,
        url: {
          type: Sequelize.VIRTUAL,
          get() {
            return `http://localhost:3001/products-file/${this.path}`;
          },
        },
      },
      { sequelize, tableName: 'products' },
    );

    return this;
  }
  static associate(models) {
    this.belongsTo(models.Category, {
      foreignKey: 'category_id',
      as: 'category',
    });
  }
}

//não percisa estanciar NEW Products poruq eo index ja esta fazendo isso
export default Products;
