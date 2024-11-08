import { gql } from 'apollo-server-express';

const activitySchema = gql`
  enum SortField {
    PRICE
    RATING
    TITLE
  }

  enum SortOrder {
    ASC
    DESC
  }

  type Activity {
    id: Int
    title: String
    price: Float
    rating: Float
    specialOffer: Boolean
    currency: String
  }

  type ActivityEdge {
    cursor: String
    node: Activity
  }

  type PageInfo {
    startCursor: String
    endCursor: String
    hasNextPage: Boolean
    hasPreviousPage: Boolean
  }

  type ActivityConnection {
    edges: [ActivityEdge]
    pageInfo: PageInfo
  }

  type Query {
    activities(first: Int, after: String, last: Int, before: String, search: String, sortField: SortField, sortOrder: SortOrder): ActivityConnection
    activity(id: Int!): Activity
  }
`;

export default activitySchema;
