import { gql } from 'apollo-server-express';

const activitySchema = gql`
  type Activity {
    id: Int
    title: String
    price: Float
    rating: Float
    specialOffer: Boolean
    currency: String
  }

  type Query {
    activities(search: String): [Activity]
    activity(id: Int!): Activity
  }
`;

export default activitySchema;
