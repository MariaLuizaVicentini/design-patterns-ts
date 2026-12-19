import { User } from '../../interfaces/user';

const users: User[] = [];

export class MyDatabaseModule {
    static add(user: User): void {
        users.push(user);
    }

    static remove(index: number): void {
        users.splice(index, 1);
    }

    static show(): void {
        for (const user of users) {
            console.log(user);
        }
    }
};
