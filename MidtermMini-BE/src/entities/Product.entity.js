const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'Product',
    tableName: 'products',
    columns: {
        ProductId: {
            primary: true,
            type: 'varchar',
            length: 36
        },
        Name: {
            type: 'varchar',
            length: 255,
            nullable: false
        },
        Category: {
            type: 'varchar',
            length: 100,
            nullable: false
        },
        Price: {
            type: 'decimal',
            precision: 10,
            scale: 2,
            nullable: false
        },
        Image: {
            type: 'text',
            nullable: true
        },
        Stock: {
            type: 'int',
            default: 0,
            nullable: false
        }
    }
});
