import { validate, version } from "uuid";
import { getLoanById } from "../db"

export async function getLoan(id: string) {
    if (
        typeof id !== "string" ||
        !validate(id.trim()) ||
        version(id.trim()) !== 4
    ) {
        throw new Error("Invalid id");
    }

    const loan = await getLoanById(id)

    if (!loan) {
        throw new Error("Not Found")
    }

    return loan
}