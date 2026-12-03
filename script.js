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
        "✂✌ ☝☹⚐✞☜👎 ☟✌☠👎 ☝✋✞☜💧 ✌ ❄✋☠✡📪 ✌🏱🏱☼⚐✞✋☠☝ ☠⚐👎.✂📪",
        " ✂❄☟☜ ✞⚐✋👎 ☞☜☜☹💧 ✌ ☹✋❄❄☹☜ ☹☜💧💧 ☜💣🏱❄✡.✂📪",
        "I see you through the screen"
    ],
    feed: [
        "✂☝✌💧❄☜☼ ✌👍👍☜🏱❄💧 ❄☟☜ 💧☠✌👍😐 🕈✋❄☟ 💧⚐☹☜💣☠ ☝☼✌❄✋❄🕆👎☜.✂📪",
        "✂✌ ☞☜🕈 👍☼🕆💣👌💧 👎✋💧✌🏱🏱☜✌☼ ✋☠❄⚐ ❄☟☜ 👎✌☼😐☠☜💧💧.✂📪",
        "✂❄☟✌❄ 🕈✌💧... 💧🕆☼🏱☼✋💧✋☠☝☹✡ 👎☜☹✋👍✋⚐🕆💧.✂📪"
    ],
    play: [
        "✌ 💧❄☼✌☠☝☜ ☹✋❄❄☹☜ ☝✌💣☜ ☜👍☟⚐☜💧 ❄☟☼⚐🕆☝☟ ❄☟☜ ✞⚐✋👎.✂📪",
        "✂☝✌💧❄☜☼ 👍✌❄👍☟☜💧 ❄☟☜ ❄⚐✡ 🕈✋❄☟⚐🕆❄ ☹⚐⚐😐✋☠☝.✂📪",
        " ✂☞⚐☼ ✌ 💣⚐💣☜☠❄📪 ❄☟☜ 💧✋☹☜☠👍☜ ❄🕆☼☠💧 🏱☹✌✡☞🕆☹.✂📪"
    ],
    foodUpgrade: [
        "✂❄☟☜ 💧☠✌👍😐💧 ☟✌✞☜ 👌☜👍⚐💣☜ 👎☜☹✋☝☟❄☞🕆☹☹✡ 💣✡💧❄☜☼✋⚐🕆💧.✂📪",
        "✂✌ ☹✋❄❄☹☜ 💣⚐☼☜ ☞☹✌✞⚐☼ ☞☼⚐💣 👌☜✡⚐☠👎 ❄☟☜ ✞⚐✋👎.✂📪",
        " ✂☝✌💧❄☜☼ ✌🏱🏱☼⚐✞☜💧 ⚐☞ ❄☟☜ ✋💣🏱☼⚐✞☜👎 🏱☼⚐✞✋💧✋⚐☠💧.✂📪"
    ],
    toyUpgrade: [
        "✂❄☟☜ ☠☜🕈 ❄⚐✡ 💣✌😐☜💧 ✌☠ 🕆☠💧☜❄❄☹✋☠☝ ☹✋❄❄☹☜ ☠⚐✋💧☜.✂📪",
        "✂✌ 👍🕆☼✋⚐🕆💧 ✌☼❄✋☞✌👍❄ ☺⚐✋☠💧 🏱☹✌✡❄✋💣☜",
        "✂☝✌💧❄☜☼ ☜✠✌💣✋☠☜💧 ❄☟☜ ❄⚐✡. ✋❄ 🏱✌💧💧☜💧"
    ]
};

const messagePositions = Object.fromEntries(
    Object.keys(messageSets).map((action) => [action, 0])
);

const elements = {
    message: document.getElementById("pet-message"),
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
            break;
        case "feed":
            pet.hasBeenFed = true;
            pet.hunger = clamp(pet.hunger + (18 + (pet.foodLevel - 1) * 5));
            pet.happiness = clamp(pet.happiness + 5);
            pet.health = clamp(pet.health + 2);
            pet.energy = clamp(pet.energy + 8);
            break;
        case "play":
            if (pet.energy < 16) {
                showMessage("play");
                updatePetStatus();
                return;
            }
            pet.happiness = clamp(pet.happiness + 10 + (pet.toyLevel - 1) * 3);
            pet.hunger = clamp(pet.hunger - 9);
            pet.energy = clamp(pet.energy - 16);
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
document.getElementById("upgrade-food").addEventListener("click", () => handleAction("foodUpgrade"));
document.getElementById("upgrade-toys").addEventListener("click", () => handleAction("toyUpgrade"));

updatePetStatus();
