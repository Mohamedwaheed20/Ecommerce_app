
import * as bcrypt from 'bcrypt';

export const hash = (plaintext: string, saltRounds: number=+(process.env.SALT_ROUNDS as string)): string => {
   
    return bcrypt.hashSync(plaintext, saltRounds);
};

export const compare = (plaintext: string, hash: string): boolean => {
    return bcrypt.compareSync(plaintext, hash);
};
