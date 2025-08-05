import express from "express";
import { graphqlHTTP } from "express-graphql";
import { buildSchema } from "graphql";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// "express-graphql" is a middleware used with express to add a graphql endpoint at the top of existing express server
// "graphql" is the core library

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// graphQL Schema: design of queries tht will be asked at the /graphhql API endpoint
const schema = buildSchema(`
    type Query {
        hello: String,
        hi: String
    } 
`)

// Create resolver: how the queries will be resolved
const root = {
    hello: () => {
        return "Hi GraphQL";
    },
    hi: () => {
        return "Hi 2 graphQL";
    }
}

// Connect graphQL to express :-
app.use("/graphql", graphqlHTTP({
    schema: schema, // query structures
    rootValue: root, // resolution structures
    graphiql: true // GUI for testing graphql queries
}));

app.listen(4000, () => {
    console.log(`Server listening at port 4000`);
})