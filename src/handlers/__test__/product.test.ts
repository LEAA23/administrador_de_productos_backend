import request from "supertest";
import app from "../../server";

describe("POST /api/products", () => {
    it("should display validation errors", async () => {
        const response = await request(app).post("/api/products").send({});

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toHaveLength(4);

        expect(response.status).not.toBe(404);
        expect(response.body.errors).not.toHaveLength(3);
    });

    it("should validate that the price is grather than 0", async () => {
        const response = await request(app).post("/api/products/").send({
            name: "papas",
            price: 0
        });

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toHaveLength(1);

        expect(response.status).not.toBe(201);
        expect(response.body.errors).not.toHaveLength(2); 
    });

    it("should validate that the price is a number and greather than 0", async () => {
        const response = await request(app).post("/api/products/").send({
            name: "papas",
            price: "hola"
        });

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toHaveLength(2);

        expect(response.status).not.toBe(201);
        expect(response.body.errors).not.toHaveLength(5); 
    });

    it("should create a new product", async () => {
        const response = await request(app).post("/api/products/").send({
            name: "Pepsi Test",
            price: 45
        });

        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty("data");

        expect(response.status).not.toBe(404);
        expect(response.body).not.toHaveProperty("errors");

    })
});

describe("GET /api/products", () => {
    it("should check if /api/products url actually exists", async () => {
        const response = await request(app).get("/api/products");
        expect(response.status).not.toBe(404);
    });

    it("Get a JSON response with the products", async () => {
        const response = await request(app).get("/api/products");

        expect(response.headers["content-type"]).toMatch(/json/);
        expect(response.body).toHaveProperty("data");
        expect(response.status).toBe(200);

        expect(response.status).not.toHaveProperty("errors");
    });
});

describe("GET /api/products/:id", () => {
    it("should return 400 response for a non-existing product", async() => {
        const response = await request(app).get("/api/products/10");

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("error");

        expect(response.status).not.toBe(200);
    });

    it("should validate that the id parameter is a number", async () => {
        const response = await request(app).get("/api/products/hola");

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors[0].msg).toBe("Id no valido");
    });

    it("Get a JSON response for a single product", async () => {
        const response = await request(app).get("/api/products/1");

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty("data");

        expect(response.status).not.toBe(400);
    })
});

describe("PUT /api/products/:id", () => {
    it("Should display validation errror messages when updating a product", async () => {
        const response = await request(app).put("/api/products/1").send({});

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toHaveLength(4);
    });

    it("Should display a validation error message when the name field is empty", async () => {
        const response = await request(app).put("/api/products/1").send({
            name: "",
            price: 20
        });

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toHaveLength(1);
        expect(response.body.errors[0].msg).toBe("El nombre del producto no puede ir vacio");
    });

    it("Should display validation errror messages when the price is negative", async () => {
        const response = await request(app).put("/api/products/1").send({
            name: "Agua",
            availability: true,
            price: -300
        });

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toHaveLength(1);
        expect(response.body.errors[0].msg).toBe("El precio debe ser mayor a 0")

    })

    it("Should check that the id is valid", async () => {
        const response = await request(app).put("/api/products/1").send({
            name: "Papitas test",
            price: 100
        });

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty("data");

        expect(response.status).not.toBe(400);
        expect(response.body).not.toHaveProperty("error");
        expect(response.body.error).not.toBe("Producto no encontrado")
    });

    it("Should update an existing product with valid data", async () => {
        const response = await request(app).put("/api/products/1").send({
            name: "Galletas",
            price: 20,
            availability: true
        });

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty("data");

        expect(response.status).not.toBe(400);
        expect(response.body).not.toHaveProperty("error");
    });

});

describe("DELETE /api/products/:id", () => {
    it("Should validate that the id is valid", async () => {
        const response = await request(app).delete("/api/products/hola");

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toHaveLength(1);
        expect(response.body.errors[0].msg).toBe("Id no valido");
    });

    it("Should validate if id exists", async () => {
        const response = await request(app).delete("/api/products/2000");

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("error");
        expect(response.body.error).toBe("Producto no encontrado");
    });

    it("Should delete an exixsting product",async () => {
        const response = await request(app).delete("/api/products/1");

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty("data");
        expect(response.body.data).toBe("Producto eliminado");
        
    })
});