import CryptoJS from "crypto-js";

const FRONTEND_KEY =
   "frontend_secret_key_123";

const BACKEND_KEY =
   "backend_secret_key_123";



// FRONTEND ENCRYPT
export const encryptFrontend = (
   text : string
) =>
{
   return CryptoJS.AES.encrypt(
      text,
      FRONTEND_KEY
   ).toString();
}



// FRONTEND DECRYPT
export const decryptFrontend = (
   cipher : string
) =>
{
   const bytes =
      CryptoJS.AES.decrypt(
         cipher,
         FRONTEND_KEY
      );

   return bytes.toString(
      CryptoJS.enc.Utf8
   );
}



// BACKEND ENCRYPT
export const encryptBackend = (
   text : string
) =>
{
   return CryptoJS.AES.encrypt(
      text,
      BACKEND_KEY
   ).toString();
}



// BACKEND DECRYPT
export const decryptBackend = (
   cipher : string
) =>
{
   const bytes =
      CryptoJS.AES.decrypt(
         cipher,
         BACKEND_KEY
      );

   return bytes.toString(
      CryptoJS.enc.Utf8
   );
}