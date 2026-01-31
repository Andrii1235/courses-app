const formatCreationDate = (date: string | undefined): string => {
    if (!date) return "";

    const [day, month, year] = date.split("/");

    return `${day.padStart(2, "0")}.${month.padStart(2, "0")}.${year}`;
};

export default formatCreationDate;
