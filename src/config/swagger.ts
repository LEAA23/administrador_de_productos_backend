import { format } from "node:path";
import swaggerJSDoc from "swagger-jsdoc";
import { SwaggerUiOptions } from "swagger-ui-express";

const options: swaggerJSDoc.Options = {
    definition: {
        openapi: "3.0.0",
        tags: [
            {
                name: "Products",
                description: "API operations related to products"
            }
        ],
        info: {
            title: "REST API Node.js / Express / Typescript",
            version: "1.0.0",
            description: "API docs for products"
        },
       
    },
    apis: [
        "./src/routes/router.ts"
    ]
}

const swaggerSpec = swaggerJSDoc(options);

const swaggerUiOptions : SwaggerUiOptions = {
    customCss: `
        .topbar-wrapper .link {
            content: url("https://i.pinimg.com/236x/cd/b2/8e/cdb28edeae996c16dc75c20cb541beab.jpg");
            height: 80px;
            width: auto;
        }
    `,
    customSiteTitle: "Documentation REST API - EXPRESS - TYPESCRIPT"
}
export default swaggerSpec;
export {
    swaggerUiOptions
}