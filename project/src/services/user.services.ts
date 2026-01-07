export type User = {
    id: string;
    name: string;
    email: string;
    isActivate: boolean;
}

const users: User[] = [];


// Creating User
export async function CreateUser(name:string, email: string): Promise<User> {

    try {
        const user: User = {

        id: Date.now().toString(),
        name,
        email,
        isActivate: true
    }
    users.push(user);
    return user;
        
    } catch (error) {
        throw new Error("Error creating user")
        
    }
    
}

// Reading all users
export async function getUsers(): Promise<User[]> {
    
    try {
        return users;
    } catch (error) {
        throw new Error ("Error fetching users")
    }
    
}

// Read a User
export async function getUserId(id:string): Promise<User | undefined> {

    try {
        return users.find(user => user.id === id);
    } catch (error) {
        throw new Error("Error fetching to User")
    }
    
}

// DElete to use
export async function deleteUse(id:string): Promise<boolean> {
    
    try {
        const index = users.findIndex(user => user.id === id);
        if(index === -1) return false;

        users.splice(index, -1);
        return true;
    } catch (error) {
        throw new Error ("Error Deleting to user")
    }
}