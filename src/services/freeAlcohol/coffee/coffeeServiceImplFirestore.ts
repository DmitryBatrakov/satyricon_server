import { FieldValue } from "firebase-admin/firestore";
import { db } from "../../../config/firebase.ts";
import { Coffee, CoffeeDto } from "../../../model/FreeAlcohol.ts";
import { CoffeeService } from "./coffeeService.ts";


export class CoffeeServiceImplFirestore implements CoffeeService {
    private collection = db.collection("coffee");

    async getAllCoffee(): Promise<Coffee[]> {
        const snapshot = await this.collection.get();

        return snapshot.docs.map((doc) => ({id: doc.id, ...doc.data()} as Coffee))
    }

    async addCoffee(dto: CoffeeDto): Promise<Coffee> {
        const docRef = await this.collection.add({
            ...dto,
            createdAt: FieldValue.serverTimestamp()
        })

        return { id: docRef.id, ...dto}
    }

    async updateCoffee(id: string, dto: CoffeeDto): Promise<Coffee> {
        const docRef = this.collection.doc(id);
        const doc = await docRef.get();

        if (!doc.exists) throw new Error("Coffee not found");

        await docRef.update(dto)

        return { id, ...dto}
    }

    async removeCoffee(id: string): Promise<void> {
        const docRef = this.collection.doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            const err: any = new Error("Coffee not found");
            err.status = 404;
            throw err;
        }

        await docRef.delete();
    }
}