import activities from '../data/activities.js';

const activityResolvers = {
    Query: {
        activities: (_, { search }) => {
            if (search) {
                return activities.filter(activity =>
                    activity.title.toLowerCase().includes(search.toLowerCase())
                );
            }
            return activities;
        },
        activity: (_, { id }) => {
            return activities.find(activity => activity.id === id);
        }
    }
};

export default activityResolvers;
  