import { IncomingMessage, ServerResponse } from "http";
import { readProduct, writeProduct } from "../services/product.service";
import { IProduct } from "../types/product.interface";
import { parseBody } from "../utils/parseBody";
import { sendResponse } from "../utils/sendResponse";

export const productController = async (
  req: IncomingMessage,
  res: ServerResponse
) => {
  const url = req.url;
  const method = req.method;

  const urlPart = url?.split("/");
  const id = urlPart && urlPart[1] === "products" ? Number(urlPart[2]) : null;

  if (method === "GET" && url === "/products") {
    try {
      const products = readProduct();
      return sendResponse(
        res,
        true,
        200,
        "Product retrive successfully",
        products
      );
    } catch (error) {
      return sendResponse(res, false, 500, "something went wrong!", error);
    }
  } else if (method === "GET" && url !== null) {
    try {
      const products = readProduct();
      const product = products.find((p: IProduct) => p.id === id);

      return sendResponse(res, true, 200, "Product get successfully", product);
    } catch (error) {
      return sendResponse(res, false, 500, "something went wrong!", error);
    }
  } else if (method === "POST" && url === "/products") {
    try {
      const body = await parseBody(req);
      const products = readProduct();

      const newProduct = {
        id: Date.now(),
        ...body,
      };

      products.push(newProduct);
      writeProduct(products);

      return sendResponse(
        res,
        true,
        201,
        "Products created successfully!",
        newProduct
      );
    } catch (error) {
      return sendResponse(res, false, 500, "something went wrong!", error);
    }
  } else if (method === "PUT" && id !== null) {
    try {
      const body = await parseBody(req);
      const products = readProduct();

      const index = products.findIndex((p: IProduct) => p.id === id);
      if (index < 0) {
        res.writeHead(404, { "content-type": "application/json" });
        res.end(
          JSON.stringify({
            success: false,
            message: "Product not found!",
          })
        );
        return;
      }

      products[index] = { id: products[index].id, ...body };
      writeProduct(products);

      return sendResponse(
        res,
        true,
        200,
        "Products updated successfully!",
        products[index]
      );
    } catch (error) {
      return sendResponse(res, false, 500, "something went wrong!", error);
    }
  }
  // delete
  else if (method === "DELETE" && id !== null) {
    try {
      const products = readProduct();

      const index = products.findIndex((p: IProduct) => p.id === id);
      if (index < 0) {
        res.writeHead(404, { "content-type": "application/json" });
        res.end(
          JSON.stringify({
            success: false,
            message: "Product not found!",
          })
        );
        return;
      }

      products.splice(index, 1);
      writeProduct(products);

      return sendResponse(res, true, 203, "Product deleted successfully");
    } catch (error) {
      return sendResponse(res, false, 500, "something went wrong!", error);
    }
  }
};
