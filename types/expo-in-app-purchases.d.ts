declare module "expo-in-app-purchases" {
  export enum IAPResponseCode {
    OK = 0,
    USER_CANCELED = 1,
    ERROR = 2,
    DEFERRED = 3,
  }

  export interface InAppPurchase {
    productId: string;
    acknowledged: boolean;
    purchaseToken?: string;
    transactionReceipt?: string;
    orderId?: string;
  }

  export interface IAPProduct {
    productId: string;
    title: string;
    description: string;
    price: string;
    priceAmountMicros: number;
    subscriptionPeriod?: string;
    platform?: string;
  }

  export interface PurchaseResult {
    responseCode: IAPResponseCode;
    results?: InAppPurchase[];
  }

  export interface ProductsResult {
    responseCode: IAPResponseCode;
    results?: IAPProduct[];
  }

  export function connectAsync(): Promise<void>;
  export function disconnectAsync(): Promise<void>;
  export function getProductsAsync(itemList: string[]): Promise<ProductsResult>;
  export function purchaseItemAsync(itemId: string): Promise<PurchaseResult>;
  export function getPurchaseHistoryAsync(): Promise<PurchaseResult>;
  export function finishTransactionAsync(purchase: InAppPurchase, consume: boolean): Promise<void>;
}
