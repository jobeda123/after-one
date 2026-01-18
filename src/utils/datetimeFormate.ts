// export const getFormattedDate = (dateString: string) => {
//   const options = { year: "numeric", month: "long", day: "numeric" };
//   const date = new Date(dateString);
//   return date.toLocaleDateString(undefined, options);
// };

export const getDump =()=>{

}

export const getContentCreatedDate = (dateString: string) => {
  return new Date(dateString)
    .toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
    .replace(/^(\d+)/, (match) => {
      const day = parseInt(match);
      const suffix =
        day === 1 || day === 21 || day === 31
          ? "st"
          : day === 2 || day === 22
            ? "nd"
            : day === 3 || day === 23
              ? "rd"
              : "th";
      return `${day}${suffix}`;
    });
};
