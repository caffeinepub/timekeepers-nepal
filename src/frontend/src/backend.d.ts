import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    movement: string;
    featured: boolean;
    inStock: boolean;
    glassType: string;
    caseSize: string;
    name: string;
    description: string;
    strapMaterial: string;
    waterResistance: string;
    category: string;
    priceNPR: bigint;
}
export interface backendInterface {
    getFeaturedProducts(): Promise<Array<Product>>;
    getProductById(id: bigint): Promise<Product | null>;
    getProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    init(): Promise<void>;
    submitContactMessage(name: string, email: string, phone: string, message: string): Promise<bigint>;
    subscribeNewsletter(email: string): Promise<boolean>;
}
