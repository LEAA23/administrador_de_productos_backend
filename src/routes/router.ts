import express from "express";
import { body, param } from "express-validator";
import { createProduct, deleteProduct, getProductById, getProducts, updateProduct } from "../handlers/product";
import { handleInputErrors } from "../middleware";



const router = express.Router();
/**
 * @swagger
 * components:
 *      schemas:
 *          Product:
 *              type: object
 *              properties: 
 *                  id:
 *                      type: number
 *                      description: The product ID
 *                      example: 1
 *                  name: 
 *                      type: string
 *                      description: The product name
 *                      example: Laptop
 *                  price:
 *                      type: number
 *                      description: The product price
 *                      example: 300
 *                  availability:
 *                      type: boolean
 *                      description: The product availability
 *                      example: true
 */

/** 
 * @swagger
 * /api/products:
 *      get:
 *          summary: Get a list of products
 *          tags:
 *              - Products
 *          description: Return a list of products
 *          responses:
 *              200:
 *                  description: Successfull response
 *                  content:
 *                      application/json:
 *                          schema:
 *                              type: array
*                              items:
*                                   $ref: '#/components/schemas/Product'
 * 
*/
router.get("/", getProducts);

/**
 * @swagger
 * /api/products/{id}:
 *      get:
 *          summary: Get a product by its ID
 *          tags:
 *              - Products
 *          description: Return a product based on his unique ID
 *          parameters:
 *            - in: path
 *              name: id
 *              description: Th eID of the product to retieve
 *              required: true
 *              schema:
 *                  type: integer
 *          responses:
 *              200:
 *                  description: Succesfull response
 *                  content:
 *                      application/json:
 *                          schema:
 *                               $ref: '#/components/schemas/Product'
 *              400: 
 *                  description: Bad Request - Invalid ID
 */
router.get("/:id",
    param("id").isInt().withMessage("Id no valido"),
    handleInputErrors, 
    getProductById
);

/**
 * @swagger
 * /api/products:
 *      post:
 *          summary: Create a new product
 *          tags: 
 *              - Products
 *          description: Create a new product with the data provided
 *          requestBody:
 *              required: true
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: object
 *                          properties:
 *                              name: 
 *                                  type: string
 *                                  example: Laptop
 *                              price:
 *                                  type: number
 *                                  example: 300
 *          responses:
 *              201:
 *                  description: Product created succesfully
 *              400:
 *                  description: Bad Request - Invald inpit data
 *                                  
 *              
 */
router.post("/",
    //Vaidacion
    body("name").notEmpty().withMessage("El nombre del producto no puede ir vacio"),
    body("price")
        .isNumeric().withMessage("Valor no valido")
        .notEmpty().withMessage("El precio del producto no puede ir vacio")
        .custom( value => value > 0).withMessage("El Precio debe ser mayor a 0"),
    handleInputErrors,
    createProduct
);


/**
 * @swagger
 * /api/products/{id}:
 *      put:
 *          summary: Updates a product with the user input
 *          tags:
 *              - Products
 *          description: Returns the updated product
 *          parameters:
 *              - in: path
 *                name: id
 *                description: The product ID
 *                required: true
 *                schema:
 *                      type: integer
 *          requestBody:
 *              required: true
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: object
 *                          properties:
 *                              name: 
 *                                  type: string
 *                                  example: Laptop
 *                              price:
 *                                  type: number
 *                                  example: 200
 *                              availability:
 *                                  type: boolean
 *                                  example: true
 *          responses:
 *              200:
 *                  description: The product was updated successfully
 *                  content:
 *                      application/json:
 *                          schema:
 *                              $ref: '#/components/schemas/Product'
 *              400: 
 *                  description: Bad Request - Invalid data
 *                              
*/
router.put("/:id",
    param("id").isInt().withMessage("Id no valido"),
    body("name").notEmpty().withMessage("El nombre del producto no puede ir vacio"),
    body("price")
        .isNumeric().withMessage("Valor no valido")
        .notEmpty().withMessage("El precio del producto no puede ir vacio")
        .custom(value => value > 0).withMessage("El precio debe ser mayor a 0"),
    handleInputErrors, 
    updateProduct
);

/**
 * @swagger
 * /api/products/{id}:
 *      delete:
 *          summary: Deletes an existing product
 *          tags:
 *              - Products
 *          description: Returns a message of delete validation
 *          parameters:
 *              - in: path
 *                name: id
 *                description: The product ID
 *                required: true
 *                schema:
 *                  type: integer
 *          responses:
 *              200:
 *                  description: The product has been deleted successfully
 *                  content:
 *                      text-plain:
 *                          schema:
 *                              type: string
 *              400:
 *                  description: Bad request - Invalid data or inexisting ID
 */
router.delete("/:id",    
    param("id").isInt().withMessage("Id no valido"),
    handleInputErrors,
    deleteProduct
);

export default router;