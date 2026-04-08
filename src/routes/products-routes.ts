import { Router } from "express";
import { myMiddleware } from "../middlewares/myMiddleware";
import { ProductsController } from "../controllers/ProductsController";

const productsRoutes = Router()
productsRoutes.use(myMiddleware)

const productsController = new ProductsController()

productsRoutes.get("/", productsController.index)

productsRoutes.post("/", productsController.create)

export { productsRoutes }