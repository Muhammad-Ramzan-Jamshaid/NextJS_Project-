import mongoose, {Schema , Document} from 'mongoose';



export interface Message extends Document{

    content : string ,
    createdAt : Date ,
}

const messageSchema : Schema<Message> = new Schema(
    {
        content :{
            type: String,
            required : true
        },
        createdAt :{
            type: Date,
            default : Date.now
        }
    },
)
    export interface User extends Document{
      username: string,
      email: string, 
      password: string,
      varifyCode: string,
      VarifyCodeExpire: Date,
      isAcceptingMessages: boolean,
      messages: Message[]
    }

    const UserSchema : Schema<User> = new Schema(
       {
          username:{
            type: String,
            required: [true, "user name is required"],
            unique: true
          },
            email:{ 
              type: String,
              required: [true, "email is required"],
              unique: true,
              match:[/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "enter a valid email address"] 
            },
            password:{
              type: String,
              required: [true, "password is required"]
            },
            varifyCode:{
              type: String,
                required: [true, "varify code is required"]
            },
            VarifyCodeExpire:{
              type: Date,
                required: [true, "varify code expire date is required"]
            },
            isAcceptingMessages:{
              type: Boolean,
                default: true
            },
            messages:[messageSchema]
       }
    )

    const UserModel = (mongoose.models.User as mongoose.Model<User>) 
    || mongoose.model<User>('User', UserSchema);

    export default UserModel;
