const getCourseDuration = (durationInMinutes: number | undefined): string => {
    if (!durationInMinutes) return "";

    const hours = Math.floor(durationInMinutes / 60);
    const minutes = durationInMinutes % 60;

    const hoursString = hours.toString().padStart(2, "0");
    const minutesString = minutes.toString().padStart(2, "0");

    const suffix = hours === 1 ? "hour" : "hours";

    return `${hoursString}:${minutesString} ${suffix}`;
};

export default getCourseDuration;
