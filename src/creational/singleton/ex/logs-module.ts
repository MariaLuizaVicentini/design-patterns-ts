import { Logs } from './logs-interface';

const logRecords: Logs[] = [];

export class LogRecorder {
    add(log: Logs): void {
        logRecords.push(log);
    }

    remove(index: number): void {
        logRecords.splice(index, 1);
    }

    allRemove(): void {
        logRecords.length = 0;
    }

    show(): void {
        for (const log of logRecords) {
            console.log(log);
        }
    }
}
