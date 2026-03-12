// GIGA-BRAIN CIVILIZATION MOD

// === CIVILIZED HUMANS ===
elements.civilized_human = {
    color: "#f2c38b",
    category: "life",
    behavior: behaviors.WANDER,
    state: "solid",
    
    properties: {
        wood: 0,
        food: 5,
        role: "worker",
        leader: false
    },

    tick: function(pixel){

        if(!pixel.food) pixel.food = 5;
        if(!pixel.wood) pixel.wood = 0;

        // Hunger
        pixel.food -= 0.01;
        if(pixel.food <= 0){
            deletePixel(pixel.x,pixel.y);
            return;
        }

        // Scan nearby for resources
        for(let dx=-1; dx<=1; dx++){
            for(let dy=-1; dy<=1; dy++){
                let x = pixel.x + dx;
                let y = pixel.y + dy;
                if(!isEmpty(x,y,true)){
                    let target = pixelMap[x][y];

                    // Eat plants
                    if(target.element === "plant"){
                        deletePixel(x,y);
                        pixel.food += 3;
                    }

                    // Gather wood
                    if(target.element === "tree"){
                        deletePixel(x,y);
                        pixel.wood += 2;
                    }
                }
            }
        }

        // Build house if enough wood
        if(pixel.wood >= 6){
            let bx = pixel.x + (Math.random()<0.5?-1:1);
            let by = pixel.y;
            if(isEmpty(bx,by)){
                createPixel("house",bx,by);
                pixel.wood -= 6;
            }
        }

        // Farm planting
        if(Math.random() < 0.003){
            let fx = pixel.x;
            let fy = pixel.y + 1;
            if(isEmpty(fx,fy)){
                createPixel("farm",fx,fy);
            }
        }

        // Roads (move faster along roads)
        for(let dx=-1; dx<=1; dx++){
            for(let dy=-1; dy<=1; dy++){
                let nx = pixel.x + dx;
                let ny = pixel.y + dy;
                if(!isEmpty(nx,ny,true)){
                    if(pixelMap[nx][ny].element === "road"){
                        tryMove(pixel,nx,ny);
                    }
                }
            }
        }

        // Reproduction
        if(Math.random() < 0.001){
            let nx = pixel.x + (Math.random()<0.5?-1:1);
            let ny = pixel.y;
            if(isEmpty(nx,ny)){
                createPixel("civilized_human",nx,ny);
            }
        }

        // Become a leader
        if(!pixel.leader && Math.random()<0.0002){
            pixel.leader = true;
            pixel.color = "#ffd700";
        }

    }
};

// === HOUSES ===
elements.house = {
    color: "#8b5a2b",
    behavior: behaviors.WALL,
    category: "structures",
    state: "solid"
};

// === FARMS ===
elements.farm = {
    color: "#7fbf3f",
    category: "structures",
    behavior: [
        "XX|CR:plant%2|XX",
        "XX|XX|XX",
        "XX|XX|XX"
    ]
};

// === ROADS ===
elements.road = {
    color: "#b2b2b2",
    category: "structures",
    behavior: behaviors.WALL,
    state: "solid"
};
