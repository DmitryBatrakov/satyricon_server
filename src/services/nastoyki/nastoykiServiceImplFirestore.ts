 import { db } from "../../config/firebase.ts";
import { Nastoyki, NastoykiDto, NastoykiPrices, NastoykiPricesDto } from "../../model/Nastoyki.ts";
import { NastoykiService } from "./nastoykiService.ts";
import { FieldValue } from "firebase-admin/firestore";

const GLOBAL_PRICES_ID = "global";

export class NastoykiServiceImplFirestore implements NastoykiService {
    private collection = db.collection("nastoyki");
    private priceDoc = db.collection("pricesNastoyki").doc(GLOBAL_PRICES_ID);

    //====================================Nastoyki====================================

    async getAllNastoyki(): Promise<Nastoyki[]> {
        const snapshot = await this.collection.get();
      
        return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Nastoyki));
    }

    async addNastoyki(dto: NastoykiDto): Promise<Nastoyki> {
        const docRef = await this.collection.add({
            ...dto,
            createdAt: FieldValue.serverTimestamp(),
        })

        return {
            id: docRef.id,
            ...dto,
        }
    }

    async updateNastoyki(id: string, dto: NastoykiDto): Promise<Nastoyki> {
        const docRef = this.collection.doc(id);
        const doc = await docRef.get()

        if (!doc.exists) throw new Error("Nastoyka not found ");

        await docRef.update(dto)

        return {id, ...dto}
    }

    async removeNastoyki(id: string): Promise<void> {
       const docRef = this.collection.doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            const err: any = new Error("Nastoyka not found");
            err.status = 404;
            throw err;
        }

        await docRef.delete();

    }

    //===============================Prices===========================

    async getAllPrices(): Promise<NastoykiPrices> {
        const doc = await this.priceDoc.get();
        if (!doc.exists) throw new Error("Prices not set");
        return { id: GLOBAL_PRICES_ID, ...(doc.data() as Omit<NastoykiPrices, "id">) };
    }

    async addNastoykiPrices(dto: NastoykiPricesDto): Promise<NastoykiPrices> {
        await this.priceDoc.set(
            { ...dto, createdAt: FieldValue.serverTimestamp() },
            { merge: false }
        );
        return { id: GLOBAL_PRICES_ID, ...dto };
    }

    async updateAllPrices(dto: Partial<NastoykiPricesDto>): Promise<NastoykiPrices> {
        if (!dto || Object.keys(dto).length === 0) {
            throw new Error("No price fields provided");
        }

        const snap = await this.priceDoc.get();
        if (!snap.exists) throw new Error("Prices not set");

        await this.priceDoc.set(dto, { merge: true }); // не затираем остальные поля
        const after = await this.priceDoc.get();
        return { id: GLOBAL_PRICES_ID, ...(after.data() as Omit<NastoykiPrices, "id">) };
    }
}