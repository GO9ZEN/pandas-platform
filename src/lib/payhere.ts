import crypto from "crypto";

export function generatePayhereHash(
  merchantId: string,
  orderId: string,
  amount: string,
  currency: string,
  secret: string,
) {
  const hash = crypto
    .createHash("md5")
    .update(
      merchantId +
        orderId +
        amount +
        currency +
        crypto.createHash("md5").update(secret).digest("hex").toUpperCase(),
    )
    .digest("hex")
    .toUpperCase();
  return hash;
}
