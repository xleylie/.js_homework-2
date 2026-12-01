const clamp =(value, min =0, max=10)=> Math.min(max, Math.max(min,value));
const face= (mood) => (mood>=7 ? '😸' : mood >= 4 ? '😐' : '😿');

function sleep(hours){
    if(hours<=0) return;
    console.log(`Zzz...`);
    sleep(hours-1);
}

function createPet(name){
    let mood=5;
    let satiety=7;
    let turns=0;
    let status=false;

    const getStatus=()=>`${name}: сытость ${satiety}, настроение ${mood} ${face(mood)}`;

    function pet(command, hours){
        if(command==='name'){return name};
        if(command==='turns'){return turns};
        if(status){return `${name} ушёл и не вернётся 😿`};
        
        let message;
        switch (command){
            case 'status':
                return getStatus();
            case 'feed':
                satiety=clamp(satiety+2);
                message='Ням! 🍗';
                break;
            case 'play':
                mood=clamp(mood+2);
                message = 'Ура! ⚽';
                break;
            case 'sleep':
                sleep(hours);
                mood=clamp(mood+1);
                message = 'Выспался! 😴';
                break;
            default:
                return 'Не понимаю 🤨';
        }
        turns++;
        satiety=clamp(satiety-1);
        if(satiety===0){
            status=true;
            return `${name}: Питомец обиделся и ушёл 😿`;
        }
        return `${message}${getStatus()}`;
    }
    return pet;
}

function stats(...pets){
    console.log(`Итог`);
    pets.forEach((pet) =>{console.log(`${pet(`name`)} прожил ходов ${pet(`turns`)}`);});
}

function askCommand(currentName){
    const answer = prompt(
    `Сейчас с тобой ${currentName}.
    feed / play / sleep / status / switch (сменить питомца) / 0 — выход`)??'0';
    return answer.trim().toLowerCase();
}

function runGame(){
    const pets=[createPet(`Лионель`), createPet(`Луна`)];
    let index=0;
    let command='';

    while(command!==`0`){
        const current =pets[index];
        command= askCommand(current(`name`));

        if(command==='0'){break};

        if(command==='switch'){
            index= index===0? 1:0;
            console.log(`Играем с ${pets[index]('name')}`);
        } else if (command==='sleep'){
            const hours=clamp(Number(prompt('Сколько часов спать? (1-5)','3'))|| 1,1,5);
            console.log(current('sleep',hours));
        }else{
            console.log(current(command));
        }
    }
    console.log('Пока!👋');
    stats(...pets)
}

document.getElementById('button').addEventListener('click', runGame);