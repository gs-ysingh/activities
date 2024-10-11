const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');
const cors = require('cors');  // Import CORS package

// Construct a schema, using GraphQL schema language
const schema = buildSchema(`
  type Activity {
    id: Int
    title: String
    currency: String
    price: Float
    rating: Float
    specialOffer: Boolean
  }

  type Query {
    activities: [Activity]
    searchActivities(keyword: String!): [Activity]
  }
`);


// Sample data for activities
const activities = [
  {
    "id": 25651,
    "title": "German Tour: Parliament Quarter & Reichstag glass dome",
    "price": 14,
    "currency": "$",
    "rating": 4.8,
    "specialOffer": false
  },
  {
    "id": 6960,
    "title": "Skip the Line: Pergamon Museum Berlin Tickets",
    "price": 21,
    "currency": "$",
    "rating": 4.8,
    "specialOffer": false
  },
  {
    "id": 80426,
    "title": "Berlin WelcomeCard: Transport, Discounts & Guide Book",
    "price": 10,
    "currency": "$",
    "rating": 4.6,
    "specialOffer": false
  },
  {
    "id": 23113,
    "title": "Skip the Line: Berlin TV Tower Ticket",
    "price": 143,
    "currency": "$",
    "rating": 4.6,
    "specialOffer": false
  },
  {
    "id": 26093,
    "title": "1-Hour City Tour by Boat with Guaranteed Seating",
    "price": 14,
    "currency": "$",
    "rating": 4.5,
    "specialOffer": false
  },
  {
    "id": 97470,
    "title": "Berlin Hop-on Hop-off Bus Tour: 1- or 2-Day Ticket",
    "price": 210,
    "currency": "$",
    "rating": 4.3,
    "specialOffer": false
  },
  {
    "id": 15647,
    "title": "German Tour: Reichstag with Plenary Chamber & Cuppola",
    "price": 59,
    "currency": "$",
    "rating": 4.8,
    "specialOffer": false
  },
  {
    "id": 26823,
    "title": "Berlin: 2.5-Hour Boat Tour Along the River Spree",
    "price": 41,
    "currency": "$",
    "rating": 4.5,
    "specialOffer": true
  },
  {
    "id": 58351,
    "title": "Museum Pass Berlin: 3-Day Entry to Over 40 Top Museums",
    "price": 14,
    "currency": "$",
    "rating": 4.5,
    "specialOffer": false
  },
  {
    "id": 75009,
    "title": "Reichstag: Rooftop Coffee Break at Käfer",
    "price": 50,
    "currency": "$",
    "rating": 4.6,
    "specialOffer": true
  },
  {
    "id": 19340,
    "title": "Skip the Line: Neues Museum Berlin Tickets",
    "price": 46,
    "currency": "$",
    "rating": 4.9,
    "specialOffer": true
  },
  {
    "id": 13399,
    "title": "German Tour: Reichstag with dome Chamber &",
    "price": 87,
    "currency": "$",
    "rating": 4.8,
    "specialOffer": false
  },
  {
    "id": 86150,
    "title": "Berlin Hop-on Hop-off Bus Tour with Live Commentary",
    "price": 8,
    "currency": "$",
    "rating": 4.3,
    "specialOffer": false
  },
  {
    "id": 40881,
    "title": "Skip the Line: TV Tower Early Bird Tickets",
    "price": 140,
    "currency": "$",
    "rating": 4.5,
    "specialOffer": false
  }
];

const root = {
  activities: () => {
    return activities;
  },
  searchActivities: ({ keyword }) => {
    return activities.filter(activity =>
      activity.title.toLowerCase().includes(keyword.toLowerCase())
    );
  },
};

const app = express();

// Enable CORS for all requests or specify the allowed origin(s)
app.use(cors({ origin: 'http://localhost:3000' }));  // Allow React app

// Use GraphQL middleware
app.use('/graphql', graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: true,
}));

app.listen(4000, () => console.log('GraphQL server running on http://localhost:4000/graphql'));
