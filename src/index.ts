import {
  RaccoonMeadowsVolunteers,
  RaccoonMeadowsActivity,
  raccoonMeadowsVolunteers,
} from './raccoon-meadows-log';

import {
  WolfPointVolunteers,
  WolfPointActivity,
  wolfPointVolunteers,
} from './wolf-point-log';

type CombinedActivity = RaccoonMeadowsActivity | WolfPointActivity;

type Volunteers = {
  id: number;
  name: string;
  activities: CombinedActivity[];
};

/**
 * Takes the list of volunteers of different types and combine them to match the Volunteers type.
 * @param volunteers - union type of an array, either RaccoonMeadowsVolunteers or WolfPointVolunteers
 * @return an object with a volunteer id, name, and activities
 */
function combineVolunteers(
  volunteers: (RaccoonMeadowsVolunteers | WolfPointVolunteers)[]
) {
  return volunteers.map((volunteer) => {
    const id: number = typeof volunteer.id === 'string'
      ? parseInt(volunteer.id, 10)
      : volunteer.id;
    return {
      id: id,
      name: volunteer.name,
      activities: volunteer.activities
    }
  });
}

/**
 * Check if a volunteer’s hours are verified
 *
 * Raccoon Meadows Park verifies hours with the strings 'Yes' or 'No'
 * Wolf Point Park verifies hours with booleans,
 *
 * @param verified - union type of either string or boolean
 * @return boolean - either true or false.
 */
function isVerified(verified: string | boolean) {
  if (typeof verified == 'string') {
    return verified == 'Yes' ? true : false
  } else {
    return verified == true ? true : false
  }
}

/**
 * Takes in a type of CombinedActivity
 *
 * Raccoon Maedows Park tracks hours with an hours property on each item in activities
 * Wolf Point Park tracks hours with a time property on each item in activities
 *
 * @param activity - accepts activities from both raccoon and wolfs.
 * @return number - either in hours or time.
 */
function getHours(activity: CombinedActivity) {
  if ('hours' in activity) {
    return activity.hours
  } else {
    return activity.time
  }
}

/**
 * Takes in a list of volunteers, which is a list of Volunteer typed items.
 * @param volunteers - accepts an array of Volunteers
 * @return an object with a volunteer id, name, and hours
 */
function calculateHours(volunteers: Volunteers[]) {
  return volunteers.map((volunteer) => {
    let hours = 0;

    volunteer.activities.forEach((activity) => {
      let verified = isVerified(activity.verified)
      if (verified) {
        hours += getHours(activity);
      }
    });

    return {
      id: volunteer.id,
      name: volunteer.name,
      hours: hours,
    };
  });
}

/**
 * comparator function
 * @param max - max hour number
 * @param min - min hour number
 * @return number
 */
function byHours(min: { hours: number }, max: { hours: number }) {
  return max.hours - min.hours
}

const combinedVolunteers = combineVolunteers([
  ...raccoonMeadowsVolunteers,
  ...wolfPointVolunteers
]);

let result = calculateHours(combinedVolunteers)
console.log(result.sort(byHours))