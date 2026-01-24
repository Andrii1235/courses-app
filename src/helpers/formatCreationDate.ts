const formatCreationDate = (date: string): string => {
    const [day, month, year] = date.split("/");

    return `${day.padStart(2, "0")}.${month.padStart(2, "0")}.${year}`;
};

export default formatCreationDate;
