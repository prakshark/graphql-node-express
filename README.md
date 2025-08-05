# Skeleton server code for graphQL with Node, Express and MongoDB

## Flow :-
- Create the basic node + express server and mongoose schema
- Import the graphQL dependencies
  ```
  import { graphqlHTTP } from "express-graphql";
  import { buildSchema } from "graphql";
  ```
- Build a graphQL Schema structure with type(similar to mongoose schema), query(GET requests to the /graphl route), mutation(POST<PIT<DELETE requests to the /graphql route), using the buildSchema method
  ```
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
  ```
  - Build Resolvers (Controller function to run when a certain query is called for a particular query or mutation at the /graphql endpoint)
    ```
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
    ```
    - Use the graphqlHTTP middleware from the express-graphql module to be used whenever the /graphql endpoint is hit
      ```
      app.use(
          "/graphql",
          graphqlHTTP({
              schema: schema,
              rootValue: root,
              graphiql: true
          })
      );
      ```

    - To make use of the "users" query
      ```
      query {
        users {
          id,
          name,
          email
        }
      }
      ```
    - To make use of the "adduserGQL" query
      ```
      mutation {
        addUserGQL(name: "Jane", email: "jane@example.com") {
          id
          name
          email
        }
      }
      ```
