module.exports = (sequelize, DataTypes) => {
  const OrderItem = sequelize.define("OrderItem", {
    quantity: { type: DataTypes.INTEGER, allowNull: false },
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    orderId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'Orders', // This references the table name for Category model
        key: 'id', // This references the id column of the Category model
      },
    },
    productId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'Products', // This references the table name for Category model
        key: 'id', // This references the id column of the Category model
      },
    },

  });
  return OrderItem;
};
