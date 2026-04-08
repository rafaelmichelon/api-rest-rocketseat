import { Request,Response } from "express";
import { AppError } from "../utils/AppError";
import { z } from "zod"

class ProductsController{
    index(request:Request,response:Response){
        const { page, limit} = request.query
        response.send(`Página ${page} e limit ${limit}`)
    }

    create(request:Request,response:Response){
        const bodySchema = z.object({
            name:z
            .string({required_error: "Informe o nome do produto"})
            .trim()
            .min(6, {message: "Insira nomes com mais de 6 caracteres"}),
            
            price:z
            .number({required_error: "Informe o preço"})
            .positive()
        })

        const { name,price } = bodySchema.parse(request.body)

        response.status(201).json({name,price,user_id:request.user_id})
        
    }
}

export { ProductsController }