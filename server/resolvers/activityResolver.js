import activities from '../data/activities.js';

const activityResolvers = {
    Query: {
        activities: (_, { first = 10, after, last = 10, before, search, sortField, sortOrder }) => {
            let filteredActivities = search 
                ? activities.filter(activity => 
                    activity.title.toLowerCase().includes(search.toLowerCase())
                  ) 
                : activities;

            // Sort activities based on sortField and sortOrder
            if (sortField && sortOrder) {
                filteredActivities = filteredActivities.sort((a, b) => {
                    const fieldA = a[sortField.toLowerCase()];
                    const fieldB = b[sortField.toLowerCase()];

                    if (fieldA < fieldB) return sortOrder === 'ASC' ? -1 : 1;
                    if (fieldA > fieldB) return sortOrder === 'ASC' ? 1 : -1;
                    return 0;
                });
            }

            let startIndex = 0;

            if (after) {
                startIndex = filteredActivities.findIndex(activity => activity.id.toString() === after) + 1;
            } else if (before) {
                startIndex = filteredActivities.findIndex(activity => activity.id.toString() === before) - last;
                startIndex = Math.max(startIndex, 0);
            }

            const endIndex = startIndex + (first || last);
            const slicedActivities = filteredActivities.slice(startIndex, endIndex);

            const edges = slicedActivities.map(activity => ({
                cursor: activity.id.toString(),
                node: activity
            }));

            const hasNextPage = endIndex < filteredActivities.length;
            const endCursor = edges.length > 0 ? edges[edges.length - 1].cursor : null;
            const hasPreviousPage = startIndex > 0;
            const startCursor = edges.length > 0 ? edges[0].cursor : null;

            return {
                edges,
                pageInfo: {
                    hasNextPage,
                    startCursor,
                    endCursor,
                    hasPreviousPage
                }
            };
        },
        activity: (_, { id }) => {
            return activities.find(activity => activity.id === id);
        }
    }
};

export default activityResolvers;