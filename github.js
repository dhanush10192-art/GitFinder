

class GitHub{
    constructor(user){
        this.client_id = "Ov23li851NSZHv8QRvmP",
        this.client_secret = "f897ee19e4d8d96943605447a2222ea6856bc34b"
    }
    //https://api.github.com/users/dhanush10192-art
    //Get Users
    async getUser(users){
        const profileresponce =await fetch(`https://api.github.com/users/${users}?client_id${this.client_id}&client_secret${this.client_secret}`)

        const profile = await profileresponce.json();

        return profile
    }

}

