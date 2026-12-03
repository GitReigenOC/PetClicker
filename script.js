const pet = {
    hunger: 55,
    happiness: 75,
    health: 100,
    energy: 80,
    interactions: 0,
    hasBeenFed: false,
    foodLevel: 1,
    toyLevel: 1,
    achievements: new Set()
};

const messageSets = {
    pet: [
        "Gaster notices the gentle tap.",
        "For a moment, the void feels less quiet.",
        "A tiny nod from your companion."
    ],
    feed: [
        "Gaster accepts the snack with quiet gratitude.",
        "The crumbs disappear into the darkness.",
        "That was... surprisingly delicious."
    ],
    play: [
        "A strange little game echoes through the void.",
        "Gaster catches the toy without looking.",
        "For a moment, the silence turns playful."
    ],
    love: [
        "Gaster feels your kindness. The void feels warmer.",
        "A little affection goes a long way.",
        "Gaster sends a quiet heart right back."
    ],
    foodUpgrade: [
        "The snacks have become delightfully mysterious.",
        "A little more flavor from beyond the void.",
        "Gaster approves of the improved provisions."
    ],
    toyUpgrade: [
        "The new toy makes an unsettling little noise.",
        "A curious artifact joins playtime.",
        "Gaster examines the toy. It passes."
    ]
};

const messagePositions = Object.fromEntries(
    Object.keys(messageSets).map((action) => [action, 0])
);

const elements = {
    card: document.getElementById("pet-card"),
    message: document.getElementById("pet-message"),
    expression: document.getElementById("pet-expression"),
    count: document.getElementById("click-count"),
    hunger: document.getElementById("pet-hunger"),
    happiness: document.getElementById("pet-happiness"),
    health: document.getElementById("pet-health"),
    energy: document.getElementById("pet-energy"),
    foodUpgrade: document.getElementById("upgrade-food"),
    toyUpgrade: document.getElementById("upgrade-toys"),
    achievements: document.getElementById("achievements"),
    achievementList: document.getElementById("achievements-list")
};

const clamp = (value) => Math.max(0, Math.min(100, value));

function updateText(element, value) {
    const text = String(value);
    if (element.textContent === text) return;

    element.textContent = text;
    element.classList.remove("text-update");
    void element.offsetWidth;
    element.classList.add("text-update");
}

function showMessage(action) {
    const messages = messageSets[action];
    let position = messagePositions[action];
    let message = messages[position];

    while (message === elements.message.textContent) {
        position = (position + 1) % messages.length;
        message = messages[position];
    }

    updateText(elements.message, message);
    messagePositions[action] = (position + 1) % messages.length;
}

function updateAchievements() {
    const earned = [];
    if (pet.interactions > 0) earned.push("First connection");
    if (pet.happiness >= 90) earned.push("A brighter void");
    if (pet.hasBeenFed && pet.health >= 90) earned.push("Well nourished");

    earned.forEach((achievement) => {
        if (pet.achievements.has(achievement)) return;

        pet.achievements.add(achievement);
        const item = document.createElement("li");
        item.textContent = achievement;
        elements.achievementList.append(item);
    });
    elements.achievements.hidden = pet.achievements.size === 0;
}

function updateMeter(name, value) {
    document.getElementById(`${name}-meter`).style.width = `${value}%`;
    document.getElementById(`${name}-meter`).setAttribute("aria-valuenow", value);
}

function updatePetStatus() {
    elements.card.dataset.mood = pet.hunger >= 75 ? "hungry" : pet.happiness >= 85 ? "happy" : "calm";
    updateText(elements.count, pet.interactions);
    updateText(elements.hunger, pet.hunger);
    updateText(elements.happiness, pet.happiness);
    updateText(elements.health, pet.health);
    updateText(elements.energy, pet.energy);
    updateText(elements.foodUpgrade, `Better snacks · Lv. ${pet.foodLevel}`);
    updateText(elements.toyUpgrade, `Stranger toys · Lv. ${pet.toyLevel}`);

    updateMeter("hunger", pet.hunger);
    updateMeter("happiness", pet.happiness);
    updateMeter("health", pet.health);
    updateMeter("energy", pet.energy);
    updateAchievements();
}

function handleAction(action) {
    pet.interactions += 1;

    switch (action) {
        case "pet":
            pet.happiness = clamp(pet.happiness + 4);
            pet.energy = clamp(pet.energy - 2);
            elements.expression.textContent = "( •̀ᴗ•́ )";
            break;
        case "feed":
            pet.hasBeenFed = true;
            pet.hunger = clamp(pet.hunger - (10 + (pet.foodLevel - 1) * 5));
            pet.happiness = clamp(pet.happiness + 5);
            pet.health = clamp(pet.health + 2);
            pet.energy = clamp(pet.energy + 8);
            elements.expression.textContent = "(ᵔᴥᵔ)";
            break;
        case "play":
            pet.happiness = clamp(pet.happiness + 10 + (pet.toyLevel - 1) * 3);
            pet.hunger = clamp(pet.hunger + 5);
            pet.energy = clamp(pet.energy - 16);
            elements.expression.textContent = "(✧ω✧)";
            break;
        case "love":
            pet.happiness = clamp(pet.happiness + 10);
            elements.expression.textContent = "(♥ω♥)";
            break;
        case "foodUpgrade":
            pet.foodLevel += 1;
            break;
        case "toyUpgrade":
            pet.toyLevel += 1;
            break;
        default:
            return;
    }

    showMessage(action);
    updatePetStatus();
}

document.getElementById("pet-button").addEventListener("click", () => handleAction("pet"));
document.getElementById("feed-button").addEventListener("click", () => handleAction("feed"));
document.getElementById("play-button").addEventListener("click", () => handleAction("play"));
document.getElementById("love-button").addEventListener("click", () => handleAction("love"));
document.getElementById("upgrade-food").addEventListener("click", () => handleAction("foodUpgrade"));
document.getElementById("upgrade-toys").addEventListener("click", () => handleAction("toyUpgrade"));

updatePetStatus();
