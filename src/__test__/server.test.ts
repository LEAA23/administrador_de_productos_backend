import request from "supertest";
import app from "../server";
import { autenticateConection } from "../server";
import db from "../config/db";

// describe("GET /api", () => {
//     it("should send back a json response", async () => {
//         const res = await request(app).get('/api/products/');
//         expect(res.status).toBe(200);
//         expect(res.headers["content-type"]).toMatch(/json/);
//         console.log(res.status)
//     })
// });

jest.mock("../config/db")

describe("Connect db", () => {
    it("Shoul dhandle database conection error", async () => {
        jest.spyOn(db, "authenticate").mockRejectedValueOnce( new Error("Hubo un error a conectar con la BD") );

        const consoleSpy = jest.spyOn(console, "log");
        await autenticateConection();

        expect(consoleSpy).toHaveBeenCalledWith(
            expect.stringContaining("Hubo un error al conectar la base de datos")
        )
    })
})
