import { Request, Response } from "express";
import Product from "../models/Product.model";

export const createProduct = async (req : Request, res : Response) => {

    // const product = new Product(req.body);
    // const saveProduct = await product.save();
    const product = await Product.create(req.body);
    res.status(201).json({data: product});

}

export const updateProduct = async(req: Request, res: Response) => {
    const id = Number(req.params.id);
    const product = await Product.findByPk(id);

    if(!product) {
        return res.status(400).json({ error: "Producto no encontrado" });
    }

    //Actualizar
    await product.update(req.body);
    await product.save();

    res.json({data : product});
    
}

export const getProductById = async(req : Request, res: Response) => {
    const id = Number(req.params.id);
    const product = await Product.findByPk(id);
    //Validar que el prodcuto exista
    if(!product) {
        return res.status(400).json({ error: "Producto no encontrado" });
    }

    res.json({data: product});
}

export const getProducts = async( req: Request, res: Response) => {
    const products = await Product.findAll({
        order: [
            ["price", "DESC"]
        ]
    });
    res.json({data: products});
}

export const deleteProduct = async(req: Request, res: Response) => {
    const id = Number(req.params.id);
    const product = await Product.findByPk(id);
    if(!product) {
        return res.status(400).json({error : "Producto no encontrado"});
    }

    await product.destroy();
    res.json({data: "Producto eliminado"});
}