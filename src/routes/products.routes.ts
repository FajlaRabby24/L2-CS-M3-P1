import { IncomingMessage, ServerResponse } from "http";
import { productController } from "../controllers/products.controller";

export const productRoute = (req: IncomingMessage, res: ServerResponse) => {
  //   console.log(req.url);
  //   console.log(req.method);

  const url = req.url;
  const method = req.method;

  if (method === "GET" && url === "/") {
    // console.log("Eita root route");
    // res.writeHead(200, { "content-type": "text/plain" });
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ message: "eita json" }));
  } else if (url?.startsWith("/products")) {
    // console.log(req);
    productController(req, res);
  } else {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ message: "vai akhane kichu nai" }));
  }
};
