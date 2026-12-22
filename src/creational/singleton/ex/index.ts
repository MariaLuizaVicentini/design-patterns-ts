import { LogsSingleton } from './logs-singleton';

const myFistLog = LogsSingleton.instance;

myFistLog.add({
    msg: 'Mod users',
    createdAt: new Date(),
});

myFistLog.add({
    msg: 'Mod agenda',
    createdAt: new Date(),
});

myFistLog.add({
    msg: 'Mod emails',
    createdAt: new Date(),
});

myFistLog.show();

const mySecondLog = LogsSingleton.instance;

mySecondLog.add({
    msg: 'Mod resposta rapida',
    createdAt: new Date(),
});

mySecondLog.add({
    msg: 'Mod lista de arquivos',
    createdAt: new Date(),
});

mySecondLog.add({
    msg: 'Mod audio',
    createdAt: new Date(),
});

mySecondLog.show();

console.log(`As instâncias são as mesmas? ${mySecondLog == myFistLog}`);
