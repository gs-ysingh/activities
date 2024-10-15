import activityResolvers from './activityResolver.js';

const resolvers = {
  Query: {
    ...activityResolvers.Query
  }
};

export default resolvers;
