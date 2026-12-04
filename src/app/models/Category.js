import Sequelize, { Model } from 'sequelize';

//define as tabelhas da Categoria no banco de dados
class Category extends Model {
  static init(sequelize) {
    super.init(
      {
        name: Sequelize.STRING,
        path: Sequelize.STRING,
        url: {
          type: Sequelize.VIRTUAL,
          get() {
            return `http://localhost:3001/products-file/${this.path}`;
          },
        },
      },
      { sequelize, tableName: 'categories' },
    );

    return this;
  }
}

//não percisa estanciar NEW Products por que o index ja esta fazendo isso
export default Category;
