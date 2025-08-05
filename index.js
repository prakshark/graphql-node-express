import express from "express";
import { graphqlHTTP } from "express-graphql";
import { buildSchema } from "graphql";
import UserGQL from "./user.model.js";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// GraphQL Schema: type, Query(GET requests), Mutation(POST, DELETE, PUT requests)
const schema = buildSchema(`
    type UserGQL {
        id: ID!
        name: String!
        email: String!
    }

    type Query {
        users: [UserGQL]
    }

    type Mutation {
        addUserGQL(name: String!, email: String): UserGQL
    }
`);

// Resolvers
const root = {
    users: async () => {
        const users = await UserGQL.find();
        return users.map(u => ({
            id: u._id.toString(),
            name: u.name,
            email: u.email
        }));
    },
    addUserGQL: async ({ name, email }) => {
        const newUser = new UserGQL({ name, email });
        const savedUser = await newUser.save(); 
        return {
            id: savedUser._id.toString(),
            name: savedUser.name,
            email: savedUser.email
        };
    }
};

app.use(
    "/graphql",
    graphqlHTTP({
        schema: schema,
        rootValue: root,
        graphiql: true
    })
);

// Connect DB first, then start server
const uri = process.env.MONGODB_URI;

mongoose.connect(uri)
    .then(() => {
        console.log("MongoDB connected");
        app.listen(4000, () => console.log("Server running on port 4000"));
    })
    .catch(err => console.error(err));

// To make use of "users" query:
// query {
//   users {
//     id,
//     name,
//     email
//   }
// }

// To make use of "addUserGQL" query :-
// mutation {
//   addUserGQL(name: "Jane", email: "jane@example.com") {
//     id
//     name
//     email
//   }
// }

