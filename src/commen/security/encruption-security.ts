import * as cryptojs from 'crypto-js';



export const encryptData = (plaintext: string,secretKey: string) => {
        return  cryptojs.AES.encrypt(JSON.stringify(plaintext), secretKey).toString();
    
}

export const decryptData = (ciphertext: string, secretKey: string) => {
    const bytes = cryptojs.AES.decrypt(ciphertext, secretKey);
    return JSON.parse(bytes.toString(cryptojs.enc.Utf8));
};
