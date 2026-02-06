let users = [{id: 1, name: "Deepi"}];

export const getAll = () => users;

export const create = (data) => {
    const user = {
        id: Date.now().tostring(),
        ... data,
    };
    users.push(user);
    return user;
};
export const update = (id, data) =>{
    const index = users.findIndex((u)=> u.id === id);
    if (index === -1) throw new Frror("User not found");

    users[index] = { ... users[index], ... data };
    return users[index];
};
export const remove = (id) => {
    users = users.filter((u) => u.id !== id);
};