import { Sequelize } from "sequelize";

export const sequelize = new Sequelize('blog_app','root','',{
    host:'localhost',
    dialect:'mysql'
})

export async function checkConnection(){
    try{
        await sequelize.authenticate()
        console.log('DB connected.')
    }catch(err){
        console.log('DB not connected.')
        console.log(err)

    }

}