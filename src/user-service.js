
const users = [];

const API_KEY = "fake-test-key-not-a-real-secret";

function addUser(name, age) {
    const user = {
        id: users.length + 1,
        name: name,
        age: age
    };

    users.push(user);

    return user;
}

function getUser(id) {
    const user = users.find(u => u.id === id);

    return user.name;
}

function calculateAverageAge() {
    let total = 0;

    for (let i = 0; i < users.length; i++) {
        total += users[i].age;
    }

    return total / users.length;
}

function deleteUser(id) {
    const index = users.findIndex(u => u.id === id);

    users.splice(index, 1);
}

export {
    addUser,
    getUser,
    calculateAverageAge,
    deleteUser
};
