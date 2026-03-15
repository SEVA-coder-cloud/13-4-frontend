const toggleUserState = (allUsers, userName) => {
    return new Promise(resolve => {
        const updatedUsers = allUsers.map(user =>
            user.name === userName ?
            {
                ...user,
                active: !user.active
            } :
            user
        );

        resolve(updatedUsers);
    });
};

const logger = updatedUsers => console.table(updatedUsers);

toggleUserState(users, 'Mango').then(logger);
toggleUserState(users, 'Lux').then(logger);